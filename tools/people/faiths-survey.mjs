// The beliefs on today's Earth, by eye (src/engine/beliefs.js; ROADMAP *Faiths*, leg 1's list): one draw from the
// first people to TO years past industry's start (read as 1760), the beliefs summed every 100 years once any stands,
// and printed at history's dates: how many live and were born, the effective number of founded beliefs, the folk
// religion's share; the largest beliefs with their forms (universal +1 ↔ ethnic −1, mission ↔ quiet, establishment
// ↔ dissent), holders, birthplace, age, the regions they lead in and how many of Culture's hues their holders span
// (the hue axis in eight bins, each holding 5% of them or more); each region's folk share and largest belief; and
// the people in mixed places (no belief, the folk religion among them, over 70%). Leg 2's: the six forms' census, the
// lineages' clades (by first parent), each large belief's seat and its moves, the failed dates, and every schism's
// date, sizes, gap and whether it parted peoples (the two sides' Culture hues) and readers (their lay reading). Leg
// 3's: the last three forms' census and the people's deaths a year (what faith's insurance reads). The estates' leg
// 3's: the people holding a founded belief at the secular pole (its version's faith form below −0.5), the ideologies
// (born secular) live and born and their holders, and the people whose rulers hold a secular belief at court. Leg 4's:
// the claims' census, and the people-weighted redistribution (what the rent and capital's share are paid × 1 − of),
// the plan, its pay's sign (copying's lead, 2χ − 1) and the stress.
// usage: node tools/people/faiths-survey.mjs ['{PEOPLE overrides}'] [draw=0]   env: TO=yr past industry (150), DEBUG=1 the people's checks (the first non-finite number throws, naming its place)
import { planetFields } from './planet.mjs';
import { People } from '../../src/engine/people.js';
import { stream } from '../../src/rng.js';
import { REGIONS } from './earth-score.mjs';
import { FOLK, KB, NF, FC, FY } from '../../src/engine/beliefs.js';

const ov = JSON.parse(process.argv[2] || '{}'), run = +(process.argv[3] || 0), TO = +(process.env.TO || 150);
const pp = new People(await planetFields('earth', 6), ov);
if (process.env.DEBUG) pp.debug = true;   // the people's checks after each phase: the first non-finite number throws
for (const [o, k, n] of [[pp, 'rng', 'people'], [pp, 'seaRng', 'people:sea'], [pp.ids, 'rng', 'people:peoples'], [pp.pol, 'rng', 'people:polities'],
  [pp.pathogens, 'rng', 'people:pathogens'], [pp.beliefs, 'rng', 'people:beliefs'], [pp.beliefs, 'looks', 'people:beliefs:looks']]) o[k] = stream(`earth/${run}`, n);
const H = pp.H, deg = 180 / Math.PI, regOf = new Int16Array(pp.nL), B = pp.beliefs, ids = pp.ids, S = pp.P.TOR;
for (let c = 0; c < pp.nL; c++) { const la = H.lat[c] * deg, lo = H.lon[c] * deg; regOf[c] = REGIONS.findIndex(([, a, b, x, y]) => la >= a && la < b && lo >= x && lo < y); }
const regName = c => (regOf[c] >= 0 ? REGIONS[regOf[c]][0] : `${Math.round(H.lat[c] * deg)}°,${Math.round(H.lon[c] * deg)}°`);
const ev = {};
pp.onEvent = (t, k, s) => { if (!ev[k]) ev[k] = { t, s }; };
pp.seed();
const t0 = performance.now(), tm = {};
if (process.env.PROF) for (const m of ['advance', 'carry', 'send', 'substep', 'births', 'holders', 'tally', 'versions', 'dates']) {
  const f = B[m].bind(B);
  B[m] = (...a) => { const q = performance.now(); const r = f(...a); tm[m] = (tm[m] || 0) + performance.now() - q; return r; };
}

function summary() {
  const nL = pp.nL, N = pp.Ntot, R = REGIONS.length, list = B.list, live = B.live;
  const rN = new Float64Array(R), rF = new Float64Array(R), rB = REGIONS.map(() => new Map());
  const hue = new Map(), lead = new Map();
  let all = 0, mixed = 0, sec = 0;
  for (let c = 0; c < nL; c++) {
    if (!(N[c] > 0)) continue;
    all += N[c];
    for (let j = 0; j < KB && B.id[KB * c + j] >= 0; j++) if (B.x[NF * (KB * c + j) + FY] < -0.5) sec += B.s[KB * c + j] * N[c];
    const f = B.folk(c), r = regOf[c], a = B.lead(c), hb = a >= 0 ? Math.floor(((ids.X[2 * a + 1] % S + S) % S) / S * 8) % 8 : -1;
    let top = f;
    if (r >= 0) { rN[r] += N[c]; rF[r] += f * N[c]; }
    for (let j = 0; j < KB; j++) {
      const k = B.id[KB * c + j];
      if (k < 0) break;
      const v = B.s[KB * c + j] * N[c];
      if (B.s[KB * c + j] > top) top = B.s[KB * c + j];
      if (r >= 0) rB[r].set(k, (rB[r].get(k) || 0) + v);
      if (hb >= 0) { let h = hue.get(k); if (!h) hue.set(k, h = new Float64Array(8)); h[hb] += v; }
    }
    if (top < 0.7) mixed += N[c];
  }
  const regs = REGIONS.map((x, r) => {
    let kb = -1, vb = 0;
    for (const [k, v] of rB[r]) if (v > vb) { vb = v; kb = k; }
    if (kb >= 0 && rN[r] > 0) { const l = lead.get(kb) || []; if (vb / rN[r] > rF[r] / rN[r]) l.push(x[0]); lead.set(kb, l); }
    return { name: x[0], N: rN[r], folk: rN[r] > 0 ? rF[r] / rN[r] : 1, top: kb, topS: rN[r] > 0 ? vb / rN[r] : 0 };
  });
  const top = live.map(k => list[k]).sort((a, b) => b.N - a.N).slice(0, 12).map(q => {
    const k = list.indexOf(q), h = hue.get(k), hs = h ? h.reduce((a, b) => a + b, 0) : 0;
    return { k, born: q.born, at: regName(q.c0), x: Array.from(q.x), N: q.N, par: q.parents, lead: lead.get(k) || [], hues: h ? h.filter(v => v >= 0.05 * hs).length : 0,
      root: root(k), seat: q.seat >= 0 ? regName(q.seat) : '—', moves: q.moves || 0, dates: q.dates || 0, ideo: !!q.ideo };
  });
  // The largest states: their people, κ, rulers' belief, its share at the capital and over the realm.
  const pol = pp.pol, rb = B.rb || new Map(), st = [];
  let rSec = 0;
  if (pol && pol.live) {
    const held = new Map(), rs = new Map();
    for (let c = 0; c < nL; c++) {
      const k = pol.owner(c), b = k >= 0 ? rb.get(k) : undefined;
      if (b === undefined || b < 0 || !(N[c] > 0)) continue;
      const jc = B.slot(pol.list[k].cap, b);
      if ((jc >= 0 ? B.x[NF * (KB * pol.list[k].cap + jc) + FY] : list[b].x[FY]) < -0.5) rSec += N[c];
    }
    for (let c = 0; c < nL; c++) { const k = pol.owner(c); if (k < 0 || !(N[c] > 0)) continue; held.set(k, (held.get(k) || 0) + N[c]); const b = rb.get(k); const v = b === undefined ? 0 : b < 0 ? B.folk(c) : (B.slot(c, b) >= 0 ? B.s[KB * c + B.slot(c, b)] : 0); rs.set(k, (rs.get(k) || 0) + v * N[c]); }
    for (const [k, n] of [...held].sort((a, b) => b[1] - a[1]).slice(0, 8)) {
      const q = pol.list[k], b = rb.get(k), cs = b === undefined ? 0 : b < 0 ? B.folk(q.cap) : (B.slot(q.cap, b) >= 0 ? B.s[KB * q.cap + B.slot(q.cap, b)] : 0);
      st.push(`${regName(q.cap)} ${(n / 1e6).toFixed(0)}M κ${(q.kap ?? 1).toFixed(2)} ${b === undefined ? '?' : b < 0 ? 'folk' : '#' + b} ${(100 * cs).toFixed(0)}%/${(100 * rs.get(k) / n).toFixed(0)}%`);
    }
  }
  // Shocks: the people-weighted mean of each part, and the share of people in places past 0.05 and 0.2.
  let shW = 0, shP = 0, sh05 = 0, sh2 = 0;
  for (let c = 0; c < nL; c++) {
    if (!(N[c] > 0)) continue;
    const w = pp.pol && pp.pol.flux ? pp.P.S_WAR * pp.pol.flux[c] / N[c] : 0, g = pp.pathogens && pp.pathogens.d ? pp.P.S_PLG * Math.max(0, pp.pathogens.d[c] - pp.pathogens.usual[c]) : 0;
    shW += w * N[c]; shP += g * N[c]; if (w + g > 0.05) sh05 += N[c]; if (w + g > 0.2) sh2 += N[c];
  }
  const shock = [shW / all, shP / all, sh05 / all, sh2 / all];
  // The census of the live forms by holders: each axis in five bins from −1 to 1.
  const cen = Array.from({ length: NF }, () => new Float64Array(5));
  let hN = 0;
  for (const k of live) { const q = list[k]; hN += q.N; for (let f = 0; f < NF; f++) cen[f][Math.min(4, Math.floor((q.x[f] + 1) / 2 * 5))] += q.N; }
  const census = cen.map(b => Array.from(b, v => Math.round(100 * v / Math.max(hN, 1))));
  // Clades: the live lineages by their root (first parents followed up), the effective number of them by holders.
  const cl = new Map();
  for (const k of live) { const r = root(k); cl.set(r, (cl.get(r) || 0) + list[k].N); }
  let q2 = 0;
  for (const v of cl.values()) q2 += (v / Math.max(hN, 1)) ** 2;
  let lay = 0, dR = 0;
  for (let c = 0; c < nL; c++) if (N[c] > 0) { lay += N[c] * B.lay(c); dR += N[c] * B.risk(c); }
  // The secular readings' books, people-weighted (the estates' leg 4).
  let rd = 0, pl = 0, dc = 0, ps = 0;
  if (B.red) for (let c = 0; c < pp.nL; c++) { const n = N[c] > 0 ? N[c] : 0; rd += n * B.red[c]; pl += n * B.plan[c]; dc += n * B.dCopy(c); ps += n * (pp.classes ? pp.classes.psi[c] : 0); }
  let iN = 0, iL = 0;
  for (const k of live) if (list[k].ideo) { iN += list[k].N; iL++; }
  const iB = list.reduce((n, q) => n + (q.ideo ? 1 : 0), 0);
  return { books: [rd, pl, dc, ps].map(v => v / Math.max(all, 1)), sec: sec / Math.max(all, 1), rSec: rSec / Math.max(all, 1), iN: iN / Math.max(all, 1), iL, iB, shock, census, st, clades: cl.size, cEff: q2 > 0 ? 1 / q2 : 0, lay: lay / Math.max(all, 1), dR: dR / Math.max(all, 1), t: pp.t, all, live: live.length, born: B.born, nEff: B.nEff, folk: B.folkShare, mixed: all > 0 ? mixed / all : 0, top, regs };
}

function root(k) { let r = k, n = 0; while (B.list[r].parents.length && n++ < 1e4) r = B.list[r].parents[0]; return r; }
// Each schism's two sides as it happens: their Culture hues' gap (on the torus's hue axis) and their lay reading.
const splitsSeen = [];
{
  const f = B.schisms.bind(B);
  B.schisms = () => {
    const n0 = (B.splits || []).length;
    f();
    for (const sp of (B.splits || []).slice(n0)) {
      const acc = { [sp.k]: [0, 0, 0, 0], [sp.k2]: [0, 0, 0, 0] }, tw = 2 * Math.PI / S;
      for (let c = 0; c < pp.nL; c++) {
        if (!(B.T[c] > 0)) continue;
        for (const k of [sp.k, sp.k2]) {
          const j = B.slot(c, k);
          if (j < 0) continue;
          const w = B.s[KB * c + j] * B.T[c], a = B.lead(c);
          if (a >= 0) { acc[k][0] += w * Math.cos(tw * ids.X[2 * a + 1]); acc[k][1] += w * Math.sin(tw * ids.X[2 * a + 1]); }
          acc[k][2] += w * B.lay(c); acc[k][3] += w;
        }
      }
      const h = k => Math.atan2(acc[k][1], acc[k][0]) / tw, dh = Math.abs(((h(sp.k) - h(sp.k2)) % S + 1.5 * S) % S - S / 2);
      splitsSeen.push({ ...sp, dh, c: B.list[sp.k].x[FC], lay: (acc[sp.k][2] + acc[sp.k2][2]) / Math.max(1, acc[sp.k][3] + acc[sp.k2][3]), at: regName(B.list[sp.k2].c0) });
    }
  };
}
const snaps = [];
let tS = -Infinity, tW = null;
let hyC = 0, hyD = 0;
while (pp.t < (ev.industry ? ev.industry.t + TO : 3.5e5) && !ev.dial) {
  const dtS = pp.nextDt();
  pp.step(dtS);
  for (const k of B.live) { const q = B.list[k]; if (q.x[FC] > 0) hyC += q.N * dtS; else hyD += q.N * dtS; }
  if (tW === null) for (let c = 0; c < pp.nL; c++) if (pp.zl[c] >= pp.P.Z_ID0) { tW = pp.t; break; }
  if ((B.live.length || B.born) && pp.t - tS >= 100) { tS = pp.t; snaps.push(summary()); }
}
const ind = ev.industry ? ev.industry.t : pp.t;
const date = t => { const y = Math.round(1760 + t - ind); return y < 0 ? `${-y} BCE` : `${y} CE`; };
console.log(`draw ${run} · ${((performance.now() - t0) / 1e3).toFixed(0)} s · writing (z_L ≥ Z_ID0) ${tW !== null ? date(tW) : '—'} · the first founded belief ${B.first !== null ? date(B.first) : '—'} · industry ${ev.industry ? 'at 1760' : 'none'}` +
  ` · beliefs ${(pp.prof.beliefs / 1e3 || 0).toFixed(1)} s of ${(Object.values(pp.prof).reduce((a, b) => a + b, 0) / 1e3).toFixed(0)} s stepped`);
const f2 = v => (v >= 0 ? '+' : '') + v.toFixed(2);
for (const y of [-2000, -1000, -500, 1, 500, 1000, 1500, 1760, 1870, 1913, 1950, 1760 + TO]) {
  const t = ind + (y - 1760);
  let s = null;
  for (const x of snaps) if (x.t <= t + 50) s = x;
  if (!s) continue;
  console.log(`\n${date(s.t)}: ${(s.all / 1e6).toFixed(0)} M people · ${s.live} beliefs live of ${s.born} born · ${s.nEff.toFixed(1)} effective, in ${s.clades} clades (${s.cEff.toFixed(1)} effective) · folk ${(100 * s.folk).toFixed(0)}% · in mixed places ${(100 * s.mixed).toFixed(0)}% · reading ${(100 * s.lay).toFixed(0)}%`);
  console.log('  states: ' + s.st.join(' · '));
  if (s.t > ind - 300) console.log(`  secular: ${(100 * s.sec).toFixed(0)}% of the people hold a founded belief past −0.5 toward the secular pole, ${(100 * s.iN).toFixed(0)}% an ideology (${s.iL} live of ${s.iB} born); ${(100 * s.rSec).toFixed(0)}% under rulers holding one past −0.5`);
  console.log(`  shock: war ${s.shock[0].toFixed(4)} · plague ${s.shock[1].toFixed(4)} · people past 0.05 ${(100 * s.shock[2]).toFixed(1)}%, past 0.2 ${(100 * s.shock[3]).toFixed(1)}%`);
  console.log(`  forms by holders (−1 … +1, %): universal ${s.census[0].join('/')} · mission ${s.census[1].join('/')} · establishment ${s.census[2].join('/')}`);
  console.log(`                                  central ${s.census[3].join('/')} · canon ${s.census[4].join('/')} · end near ${s.census[5].join('/')}`);
  if (s.census.length > 6) console.log(`                                  strict ${s.census[6].join('/')} · household ${s.census[7].join('/')} · faith ${s.census[8].join('/')} · deaths ${(1000 * s.dR).toFixed(1)}‰/yr`);
  if (s.census.length > 9) console.log(`                                  egalitarian ${s.census[9].join('/')} · redistribution ${(100 * s.books[0]).toFixed(1)}% · plan ${f2(s.books[1])} · copying's lead ${f2(s.books[2])} · stress ${s.books[3].toFixed(3)}`);
  for (const q of s.top) console.log(`  #${String(q.k).padEnd(5)} ${(q.N / 1e6).toFixed(1).padStart(7)} M  [${q.x.map(f2).join(' ')}]  born ${date(q.born).padStart(9)} in ${q.at.padEnd(16)} hues ${q.hues}  ` +
    `${q.ideo ? 'an ideology ' : ''}${q.par.length ? `of #${q.par.join(', #')} ` : ''}${q.root !== q.k ? `(clade #${q.root}) ` : ''}seat ${q.seat}${q.moves ? ` (moved ${q.moves})` : ''}${q.dates ? ` · ${q.dates} dates failed` : ''}${q.lead.length ? ` · leads ${q.lead.join(', ')}` : ''}`);
  console.log('  ' + s.regs.filter(r => r.N > 0.002 * s.all).map(r => `${r.name} ${(100 * r.folk).toFixed(0)}%${r.top >= 0 ? ` #${r.top} ${(100 * r.topS).toFixed(0)}%` : ''}`).join(' · '));
}
// The schisms: how many by era, their sizes (the smaller side's share of the two), and the largest.
const sz = splitsSeen.map(x => Math.min(x.kept, x.left) / (x.kept + x.left)).sort((a, b) => a - b), qq = p => sz.length ? sz[Math.min(sz.length - 1, Math.floor(p * sz.length))].toFixed(2) : '—';
const era = [[-1e9, -500], [-500, 500], [500, 1450], [1450, 1760], [1760, 1e9]].map(([a, b]) => splitsSeen.filter(x => { const y = 1760 + x.t - ind; return y >= a && y < b; }).length);
console.log(`\nschisms: ${splitsSeen.length} (before 500 BCE ${era[0]} · to 500 ${era[1]} · to 1450 ${era[2]} · to 1760 ${era[3]} · after ${era[4]}); the smaller side's share: median ${qq(0.5)}, 90th ${qq(0.9)}`);
// Central against dispersed (the roadmap's sign: central beliefs split rarely and big, dispersed ones often and small):
// the splits by the parent's central pole, a split's size its holders, against the beliefs' holder-years on each side.
{
  const side = [[], []];
  for (const x of splitsSeen) side[x.c > 0 ? 0 : 1].push(x.kept + x.left);
  const med = a => { const b = a.slice().sort((u, v) => u - v); return b.length ? (b[b.length >> 1] / 1e6).toFixed(1) : '—'; };
  console.log(`  by the parent's seat: central (c > 0) ${side[0].length}, median ${med(side[0])} M holders · dispersed ${side[1].length}, median ${med(side[1])} M; holder-years central ${(hyC / 1e12).toFixed(2)} · dispersed ${(hyD / 1e12).toFixed(2)} T`);
}
for (const x of splitsSeen.slice().sort((a, b) => (b.kept + b.left) - (a.kept + a.left)).slice(0, 12))
  console.log(`  ${date(x.t).padStart(9)} #${x.k} → #${x.k2} in ${x.at.padEnd(16)} ${(x.kept / 1e6).toFixed(1)} M kept, ${(x.left / 1e6).toFixed(1)} M left, gap ${x.d.toFixed(2)}, hues ${x.dh.toFixed(2)} apart, reading ${(100 * x.lay).toFixed(0)}%`);
// The four largest beliefs' versions now: their places' projections on the main axis, in ten bins by holders (%).
for (const k of B.live.slice().sort((a, b) => B.list[b].N - B.list[a].N).slice(0, 4)) {
  const xs = [], ws = [];
  for (let c = 0; c < pp.nL; c++) { const j = B.slot(c, k); if (j < 0 || !(B.T[c] > 0)) continue; xs.push(Array.from(B.x.subarray(NF * (KB * c + j), NF * (KB * c + j) + NF))); ws.push(B.s[KB * c + j] * B.T[c]); }
  const W = ws.reduce((a, b) => a + b, 0), mu = Array.from({ length: NF }, (_, f) => xs.reduce((a, x, i) => a + ws[i] * x[f], 0) / W);
  const C = Array.from({ length: NF }, (_, f) => Array.from({ length: NF }, (_, g) => xs.reduce((a, x, i) => a + ws[i] * (x[f] - mu[f]) * (x[g] - mu[g]), 0) / W));
  let v = C.map((r, f) => (f === 0 ? 1 : 0.1));
  for (let it = 0; it < 30; it++) { const u = C.map(r => r.reduce((a, c2, g) => a + c2 * v[g], 0)); const n = Math.hypot(...u) || 1; v = u.map(y => y / n); }
  const pr = xs.map(x => x.reduce((a, y, f) => a + (y - mu[f]) * v[f], 0)), lo = Math.min(...pr), hi = Math.max(...pr), h = new Float64Array(10);
  pr.forEach((y, i) => { h[Math.min(9, Math.floor((y - lo) / Math.max(1e-9, hi - lo) * 10))] += ws[i]; });
  console.log(`#${k} ${(W / 1e6).toFixed(0)} M in ${xs.length} places, main axis [${v.map(f2).join(' ')}] over ${(hi - lo).toFixed(2)}: ${Array.from(h, y => Math.round(100 * y / W)).join(' ')}`);
}
const fd = B.failed || [];
console.log(`failed dates: ${fd.length}` + (fd.length ? `, the largest: ${fd.slice().sort((a, b) => b.lost - a.lost).slice(0, 6).map(x => `${date(x.t)} #${x.k} ${(x.lost / 1e6).toFixed(1)} M`).join(' · ')}` : ''));
if (process.env.PROF) console.log(Object.entries(tm).map(([k, v]) => `${k} ${(v / 1e3).toFixed(1)} s`).join(' · '));
console.log(`\nthe folk corner [${FOLK.map(f2).join(' ')}]`);
