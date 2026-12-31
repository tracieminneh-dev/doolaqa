// Monthly QA run: request, start, advance one step, cancel, and read progress.
// Also serves the activity trail (?view=activity).
import { requireAdmin } from "../../lib/auth.js";
import { startRun, stepRun, cancelRun, runStatus } from "../../lib/pipeline.js";
import { openRequests, requestCycle, withdrawRequest } from "../../lib/requests.js";
import { logActivity, listActivity } from "../../lib/activity.js";
import { json, route, readJsonBody, HttpError } from "../../lib/http.js";

export const config = { maxDuration: 300 };

export const GET = route(async (request) => {
  requireAdmin(request);
  const p = new URL(request.url).searchParams;
  if (p.get("view") === "activity") return json(await listActivity({ offset: p.get("offset"), limit: p.get("limit") }));
  const [status, requests] = await Promise.all([runStatus(), openRequests()]);
  return json({ ...status, requests });
});

export const POST = route(async (request) => {
  const admin = requireAdmin(request);
  const body = await readJsonBody(request);
  if (body.action === "step") return json(await stepRun({ runId: body.runId, agent: body.agent }));
  if (body.action === "request") {
    const r = await requestCycle({ month: body.month, admin });
    await logActivity(admin.email, "Pinged a new QA cycle", r.label + (r.rescore ? ", score again" : ""));
    return json({ request: r, requests: await openRequests() });
  }
  if (body.action === "withdraw") {
    const r = await withdrawRequest({ month: body.month });
    await logActivity(admin.email, "Withdrew a QA cycle request", `${r.label}, requested by ${r.by}`);
    return json({ requests: await openRequests() });
  }
  if (body.action === "start") {
    const status = await startRun({ month: body.month, startedBy: admin.email });
    await logActivity(admin.email, "Started a QA cycle", status.run.label);
    return json(status);
  }
  if (body.action === "cancel") {
    const before = await runStatus();
    const status = await cancelRun();
    if (before.run?.status === "running") await logActivity(admin.email, "Cancelled a QA cycle", before.run.label);
    return json(status);
  }
  throw new HttpError(400, "Unknown action.");
});
