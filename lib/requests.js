// QA cycle requests. While HubSpot and Claude are not connected in Vercel, the
// "Ping new QA cycle" button records a request for a month instead of scoring
// it on the spot. A request stays open until that month is published after it
// was made, or someone withdraws it.

import { getJson, setJson, mgetJson, del } from "./store.js";
import { isMonth, monthLabel, listCycles } from "./cycles.js";
import { HttpError } from "./http.js";

const key = (month) => `qa:request:${month}`;
const MONTHS_BACK = 12; // the same months the admin page offers

function recentMonths(now = new Date()) {
  return Array.from({ length: MONTHS_BACK }, (_, i) =>
    new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1)).toISOString().slice(0, 7));
}

const isOpen = (r, cycles) => Boolean(r) && !cycles.some((c) => c.month === r.month && String(c.publishedAt) > String(r.at));

export async function openRequests() {
  const [cycles, all] = await Promise.all([listCycles(), mgetJson(recentMonths().map(key))]);
  return all.filter((r) => isOpen(r, cycles)).sort((a, b) => (a.at < b.at ? -1 : 1));
}

export async function requestCycle({ month, admin }) {
  if (!isMonth(month) || !recentMonths().includes(month)) throw new HttpError(400, "Pick a month from the list.");
  const [cycles, current] = await Promise.all([listCycles(), getJson(key(month))]);
  const taken = (r) => new HttpError(409, `${monthLabel(month)} has already been requested${r ? ` by ${r.by}` : ""} and is waiting to be scored.`);
  if (isOpen(current, cycles)) throw taken(current);
  if (current) await del(key(month));
  const record = { month, label: monthLabel(month), by: admin.email, at: new Date().toISOString(), rescore: cycles.some((c) => c.month === month) };
  // nx: if two leads ping at the same moment, only the first one is recorded.
  if (!(await setJson(key(month), record, { nx: true }))) throw taken(await getJson(key(month)));
  return record;
}

export async function withdrawRequest({ month }) {
  if (!isMonth(month)) throw new HttpError(400, "Pick a month.");
  const current = await getJson(key(month));
  if (!current) throw new HttpError(404, "That request is no longer open.");
  await del(key(month));
  return current;
}
