// The Team report as a Slack message: overall QA month on month, the weights in
// use and points earned against each, and a short analysis. Computed on the
// server from published months, so what is posted matches the admin page.
import { allCycles } from "./cycles.js";
import { getSettings } from "./settings.js";
import { DIMENSION_KEYS, weightedTotal } from "./scoring.js";

const DIMS = ["Accuracy & Completeness", "Clarity & Structure", "Empathy & Tone", "Policy & Process", "Effort Reduction"];
const band = (p) => (p >= 90 ? "A Exceptional" : p >= 70 ? "B Adequate" : p >= 60 ? "C Fair" : "D Weak");
const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
const signed = (v, d = 1) => (v > 0 ? "+" : v < 0 ? "-" : "") + Math.abs(v).toFixed(d);
const bar = (pct) => "█".repeat(Math.round(pct / 5)) + "░".repeat(20 - Math.round(pct / 5));
const short = (label) => label.split(" ")[0].slice(0, 3) + " " + label.split(" ")[1];

export async function teamReport(team = "all") {
  const [cycles, settings] = await Promise.all([allCycles(), getSettings()]);
  const w = DIMENSION_KEYS.map((k) => Number(settings.weights?.[k]) || 0);
  const sum = w.reduce((a, b) => a + b, 0) || 1;
  const share = w.map((x) => (x / sum) * 100);
  const months = cycles.sort((a, b) => (a.month < b.month ? -1 : 1)).map((c) => {
    const ts = c.tickets.filter((t) => team === "all" || t.pipeline === team);
    const ranked = ts.filter((t) => t.ranked);
    const base = ranked.length ? ranked : ts;
    if (!base.length) return { label: c.label, month: c.month, stats: null };
    const dims = DIMS.map((_, i) => avg(base.map((t) => t.s[i])));
    const earned = dims.map((a, i) => (share[i] * a) / 5);
    const checked = base.filter((t) => t.notes);
    const agents = {};
    base.forEach((t) => (agents[t.agent] = agents[t.agent] || []).push(weightedTotal(t.s, settings.weights)));
    Object.keys(agents).forEach((k) => (agents[k] = avg(agents[k])));
    return {
      label: c.label, month: c.month,
      stats: {
        dims, earned, lost: earned.map((e, i) => share[i] - e), combined: earned.reduce((a, b) => a + b, 0), n: base.length, agents,
        notes: checked.length ? (checked.filter((t) => t.notes.status === "Complete").length / checked.length) * 100 : null,
      },
    };
  }).filter((m) => m.stats);
  let teams = null;
  if (team === "all" && cycles.length) {
    const last = cycles[cycles.length - 1];
    teams = ["Customer Care", "Account Management"].map((tm) => {
      const ts = last.tickets.filter((x) => x.pipeline === tm), ranked = ts.filter((x) => x.ranked), base = ranked.length ? ranked : ts;
      return [tm, base.length ? avg(base.map((x) => weightedTotal(x.s, settings.weights))) : null];
    });
  }
  return { team, share, equal: w.every((x) => x === w[0]), months, teams };
}

export function teamReportText(r, adminUrl) {
  if (!r.months.length) return "No published QA months yet.";
  const L = r.months[r.months.length - 1], P = r.months[r.months.length - 2];
  const s = L.stats, scope = r.team === "all" ? "Customer Care and Account Management" : r.team;
  const lines = [];
  lines.push(`*CS QA Team report, ${L.label}* (${scope})`);
  lines.push(`Combined QA: *${s.combined.toFixed(1)}%* (${band(s.combined)})` + (P ? `, ${signed(s.combined - P.stats.combined)} pts vs ${P.label}` : "") + `. Target 95%${s.combined < 95 ? `, ${(95 - s.combined).toFixed(1)} pts to go` : ", met"}.`);
  lines.push("");
  lines.push("*QA by month*");
  lines.push("```" + r.months.map((m) => `${short(m.label).padEnd(8)} ${bar(m.stats.combined)} ${m.stats.combined.toFixed(1)}%`).join("\n") + "```");
  lines.push(`*Weights in use* (${r.equal ? "equal" : "custom"}), points earned in ${L.label}:`);
  lines.push("```" + DIMS.map((d, i) => `${d.padEnd(24)} ${s.earned[i].toFixed(1).padStart(4)} of ${r.share[i].toFixed(0).padStart(2)}  (avg ${s.dims[i].toFixed(2)} / 5)`).join("\n") + "```");
  // Remarks: always at least five sentences, split into performance and trends.
  const perf = [], trend = [];
  perf.push(`${r.team === "all" ? "The team" : r.team} scored ${s.combined.toFixed(1)}% across ${s.n} scored tickets, ${s.combined < 95 ? `${(95 - s.combined).toFixed(1)} points short of the 95% target` : "meeting the 95% target"}.`);
  const order = s.dims.map((v, i) => i).sort((x, y) => s.dims[y] - s.dims[x]);
  perf.push(`Strongest dimension: *${DIMS[order[0]]}* (${s.dims[order[0]].toFixed(2)} / 5). Weakest: *${DIMS[order[4]]}* (${s.dims[order[4]].toFixed(2)} / 5).`);
  const lost = s.lost.map((v, i) => i).sort((x, y) => s.lost[y] - s.lost[x]);
  perf.push(`Most points are lost on *${DIMS[lost[0]]}* (${s.lost[lost[0]].toFixed(1)} of ${r.share[lost[0]].toFixed(0)}), then ${DIMS[lost[1]]} (${s.lost[lost[1]].toFixed(1)}), so coaching there lifts the score fastest.`);
  const bands = { A: 0, B: 0, C: 0, D: 0 };
  Object.values(s.agents).forEach((p) => bands[band(p)[0]]++);
  perf.push(`Agents by band: A ${bands.A}, B ${bands.B}, C ${bands.C}, D ${bands.D}${bands.C + bands.D ? `, so ${bands.C + bands.D} need focused coaching to reach B` : ""}.`);
  if (s.notes != null) perf.push(`HubSpot notes were complete on ${s.notes.toFixed(0)}% of scored tickets against a 100% target${s.notes < 50 ? ", the biggest process gap to close" : ""}.`);
  if (r.teams) {
    const [x, y] = r.teams;
    if (x[1] != null && y[1] != null) {
      const hi = x[1] >= y[1] ? x : y, lo = x[1] >= y[1] ? y : x;
      perf.push(`${hi[0]} leads at ${hi[1].toFixed(1)}%, ${(hi[1] - lo[1]).toFixed(1)} points ahead of ${lo[0]} at ${lo[1].toFixed(1)}%.`);
    }
  }
  if (P) {
    trend.push(`The combined score is ${s.combined >= P.stats.combined ? "up" : "down"} ${Math.abs(s.combined - P.stats.combined).toFixed(1)} points since ${P.label} (${P.stats.combined.toFixed(1)}% to ${s.combined.toFixed(1)}%).`);
    const ch = s.dims.map((v, i) => v - P.stats.dims[i]);
    let up = 0, dn = 0; ch.forEach((v, i) => { if (v > ch[up]) up = i; if (v < ch[dn]) dn = i; });
    trend.push(`*${DIMS[up]}* improved most (${signed(ch[up], 2)} / 5)` + (ch[dn] < 0 ? `, while *${DIMS[dn]}* went down (${signed(ch[dn], 2)}) and needs attention.` : ", and no dimension went down."));
    const moves = Object.keys(s.agents).filter((k) => P.stats.agents[k] != null).map((k) => [k, s.agents[k] - P.stats.agents[k]]).sort((x, y) => y[1] - x[1]);
    if (moves.length > 1) trend.push(`Most improved agent: *${moves[0][0]}* (${signed(moves[0][1])} pts).` + (moves[moves.length - 1][1] < 0 ? ` Biggest drop: *${moves[moves.length - 1][0]}* (${signed(moves[moves.length - 1][1])} pts).` : ""));
  } else trend.push("This is the first published month, so trends will show once the next month is scored.");
  if (r.months.length >= 3) {
    const vs = r.months.map((m) => m.stats.combined);
    const rising = vs.every((v, i) => !i || v >= vs[i - 1]), falling = vs.every((v, i) => !i || v <= vs[i - 1]);
    trend.push(`Over ${vs.length} months the score has ${rising ? "risen every month" : falling ? "fallen every month" : "moved up and down"}, from ${vs[0].toFixed(1)}% to ${vs[vs.length - 1].toFixed(1)}%.`);
  }
  if (r.months.some((m) => m.month < "2026-11") && r.months.some((m) => m.month >= "2026-11"))
    trend.push("_Response time stopped counting toward Policy & Process from November 2026, so part of November's Policy rise reflects that rule change._");
  const extra = [1, 2].map((i) => `${DIMS[i]} averages ${s.dims[i].toFixed(2)} / 5 this month.`);
  while (perf.length + trend.length < 5 && extra.length) perf.push(extra.shift());
  lines.push("*Performance*");
  perf.forEach((x) => lines.push("• " + x));
  lines.push("*Trends to note*");
  trend.forEach((x) => lines.push("• " + x));
  if (adminUrl) lines.push(`\n<${adminUrl}|Open the full Team report>`);
  return lines.join("\n");
}
