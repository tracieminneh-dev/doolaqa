// Team lead sign-off for a month: approve agents' QA results, then send each
// approved agent a Slack DM with the link to their web QA report.
import { requireAdmin } from "../../lib/auth.js";
import { getApprovals, approveAgent, unapproveAgent, sendReport, approveAll, sendAll } from "../../lib/approvals.js";
import { isMonth } from "../../lib/cycles.js";
import { json, route, readJsonBody, HttpError } from "../../lib/http.js";
import { teamReport, teamReportText } from "../../lib/teamreport.js";
import { postToChannel } from "../../lib/slack.js";
import { config as env } from "../../lib/env.js";
import { monthLabel } from "../../lib/cycles.js";
import { logActivity } from "../../lib/activity.js";

export const config = { maxDuration: 300 };

// Records only what changed: a repeated click that did nothing leaves no entry.
async function record({ admin, action, agent, label, before, after }) {
  const names = Object.keys({ ...before, ...after }).sort();
  const by = admin.email;
  if (action === "approve" || action === "approve_all") {
    const fresh = names.filter((n) => after[n] && !before[n]);
    if (fresh.length) await logActivity(by, "Approved QA results", `${label}: ${fresh.join(", ")}`);
  } else if (action === "unapprove") {
    if (before[agent] && !after[agent]) await logActivity(by, "Undid an approval", `${label}: ${agent}`);
  } else {
    const tried = names.filter((n) => after[n]?.report?.at && after[n].report.at !== before[n]?.report?.at);
    const sent = tried.filter((n) => after[n].report.status === "sent");
    const failed = tried.filter((n) => after[n].report.status !== "sent");
    if (sent.length) await logActivity(by, sent.length > 1 ? "Sent QA reports" : "Sent a QA report", `${label}: ${sent.join(", ")}`);
    if (failed.length) await logActivity(by, "QA report not sent", `${label}: ${failed.join(", ")}`);
  }
}

export const GET = route(async (request) => {
  requireAdmin(request);
  const month = new URL(request.url).searchParams.get("month");
  if (!isMonth(month)) throw new HttpError(400, "Pick a month.");
  return json({ month, approvals: await getApprovals(month) });
});

export const POST = route(async (request) => {
  const admin = requireAdmin(request);
  const { month, agent, action = "approve", resend, team } = await readJsonBody(request);
  const origin = new URL(request.url).origin;
  if (action === "team_report") {
    // The Team report covers every published month, so it needs no month.
    const scope = ["all", "Customer Care", "Account Management"].includes(team) ? team : "all";
    const text = teamReportText(await teamReport(scope), origin + "/admin#team-report");
    const what = scope === "all" ? "All teams" : scope;
    let sent;
    try {
      sent = await postToChannel({ channel: env.teamReportChannel(), text });
    } catch (err) {
      // Say why Slack refused, so a lead can fix it (e.g. invite the app).
      await logActivity(admin.email, "Team report not sent to Slack", `${what}: ${err.message}`);
      throw new HttpError(502, err.message);
    }
    await logActivity(admin.email, "Sent the Team report to Slack", what);
    return json({ sent: true, channel: sent.channel, ts: sent.ts, by: admin.email });
  }
  if (!isMonth(month)) throw new HttpError(400, "Pick a month.");
  const label = monthLabel(month);
  const before = await getApprovals(month);
  let result;
  if (action === "approve") result = await approveAgent({ month, agentName: agent, admin });
  else if (action === "unapprove") result = await unapproveAgent({ month, agentName: agent });
  else if (action === "send") result = await sendReport({ month, agentName: agent, admin, resend: Boolean(resend), origin });
  else if (action === "approve_all") result = await approveAll({ month, admin });
  else if (action === "send_all") result = await sendAll({ month, admin, origin });
  else throw new HttpError(400, "Unknown action.");
  const after = await getApprovals(month);
  await record({ admin, action, agent, label, before, after });
  return json({ month, agent: agent || null, result, approvals: after });
});
