// Read and change admin settings: roster, tickets per agent, dimension weights.
import { requireAdmin } from "../../lib/auth.js";
import { getSettings, saveSettings } from "../../lib/settings.js";
import { DIMENSION_KEYS } from "../../lib/scoring.js";
import { logActivity } from "../../lib/activity.js";
import { json, route, readJsonBody } from "../../lib/http.js";

export const GET = route(async (request) => {
  requireAdmin(request);
  return json({ settings: await getSettings() });
});

// Plain-language entries for the activity trail, only for what really changed.
function changes(body, before, after) {
  const out = [];
  if (before.ticketsPerAgent !== after.ticketsPerAgent) out.push(["Changed tickets per agent", `${before.ticketsPerAgent} to ${after.ticketsPerAgent}`]);
  const w = (s) => DIMENSION_KEYS.map((k) => `${k} ${s.weights[k]}`).join(", ");
  if (w(before) !== w(after)) out.push(["Changed dimension weights", `Now ${w(after)}. Before: ${w(before)}`]);
  if (body.toggle) out.push([after.roster.find((a) => a.name === body.toggle).active ? "Included an agent" : "Paused an agent", body.toggle]);
  for (const a of after.roster) if (!before.roster.some((b) => b.name === a.name)) out.push(["Added an agent", `${a.name}, ${a.team}`]);
  return out;
}

export const POST = route(async (request) => {
  const admin = requireAdmin(request);
  const body = await readJsonBody(request);
  const before = await getSettings();
  const settings = await saveSettings(body, admin);
  for (const [action, detail] of changes(body, before, settings)) await logActivity(admin.email, action, detail);
  return json({ settings });
});
