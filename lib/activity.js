// Activity trail: who triggered what on the admin page, newest first. Entries
// are written by the server from the signed-in session, never by the browser,
// and there is no way to edit or delete one from the site.

import { pushList, listRange, listLength, storageReady } from "./store.js";

const KEY = "qa:activity";
const KEEP = 1000;

// Never blocks the action being recorded: a failed write is only logged.
export async function logActivity(by, action, detail = "") {
  if (!storageReady()) return;
  try {
    await pushList(KEY, { at: new Date().toISOString(), by: String(by || "Unknown"), action, detail: String(detail).slice(0, 400) }, KEEP);
  } catch (err) {
    console.error("Activity trail write failed", err);
  }
}

export async function listActivity({ offset = 0, limit = 25 } = {}) {
  const from = Math.max(0, Math.floor(Number(offset)) || 0);
  const n = Math.min(100, Math.max(1, Math.floor(Number(limit)) || 25));
  const [items, total] = await Promise.all([listRange(KEY, from, from + n - 1), listLength(KEY)]);
  return { items, total, offset: from };
}
