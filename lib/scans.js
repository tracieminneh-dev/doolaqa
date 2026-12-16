// Ticket scanner results. Scans are run through Claude (it reads open HubSpot
// tickets via the HubSpot connector) and published as data files listed in
// data/scans.js; the newest one is served to the Ticket scanner page.
import SCANS from "../data/scans.js";

export function latestScan() {
  if (!SCANS.length) return null;
  return [...SCANS].sort((a, b) => (a.scannedAt < b.scannedAt ? -1 : 1))[SCANS.length - 1];
}
