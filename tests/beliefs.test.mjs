// Beliefs (src/engine/beliefs.js) on a line of places: migrants carry them and conserve their holders, contact's
// step is its exact relaxation, the replicator exact, a state's pull exact and resisted by the ethnic pole, births
// only past writing; versions' contact exact; a schism only where versions part into two (a cline doesn't); a failed
// date's cost; a seat leaving a city whose rulers hold another faith; faith's insurance changing sign at K_RITE/K_INS;
// affinity's overlap by clade and version, identity's alone before any founded faith and while the graph is stale; who
// reads (print's L0, a canonical, dispersed faith's holders besides, everyone once schooled); ideologies born only
// among the schooled the media reach, at the secular corner with their place's other forms, and industry's leverage on
// the secular pole; the forms read twice (claims' pay and redistribution, the plan's pay and book, internationalism);
// and a seeded run repeats.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Beliefs, KB, NF, FOLK, FU, FN, FS, FY, FC, FK, FQ } from '../src/engine/beliefs.js';
import { KP } from '../src/engine/polities.js';
import { Peoples } from '../src/engine/peoples.js';
import { PEOPLE } from '../src/engine/people.js';

const QUIET = { R_SPR: 0, K_MIS: 0, K_ETH: 0, K_SH: 0, K_EST: 0, K_SUP: 0, P_STATE: 0, B_H0: 0, K_REV: 0, Z_END: 0, R_DATE: 0, V_SIG2: 0, R_VER: 0, K_SEAT: 0, K_SVER: 0, K_END: 0, R_STR: 0, K_INS: 0, K_RITE: 0, K_HH: 0, G_SEL: 0, R_CLO: 0 };

/** A stand-in People: n places on a line, N people each, learning zl, one way of life each; no states unless given. */
function line({ n = 6, N = 1e5, zl = 0, params = {}, seed = 'beliefs' } = {}) {
  const lists = Array.from({ length: n }, (_, c) => [c - 1, c + 1].filter(d => d >= 0 && d < n));
  const off = new Int32Array(n + 1);
  for (let c = 0; c < n; c++) off[c + 1] = off[c] + lists[c].length;
  const E = { off, nb: new Int32Array(off[n]), hop: new Uint8Array(off[n]) };
  for (let c = 0; c < n; c++) lists[c].forEach((d, k) => { E.nb[off[c] + k] = d; });
  const pp = { nL: n, P: { ...PEOPLE, ...params }, E, t: 0, planet: { seed }, Ntot: new Float64Array(n).fill(N), zl: new Float64Array(n).fill(zl), cityShare: null, H: { lon: new Float64Array(n) }, pol: null, pathogens: null, routes: null };
  pp.ids = new Peoples(pp);
  for (let c = 0; c < n; c++) { pp.ids.W[5 * c + 3] = N; pp.ids.T[c] = N; }
  pp.beliefs = new Beliefs(pp);
  pp.beliefs.T.set(pp.Ntot);
  return pp;
}
/** A lineage with forms x (the rest 0), held at share v in each of the places given (a version of its own where given). */
function hold(B, x, at) {
  const k = B.list.length, X = Float64Array.from({ length: NF }, (_, f) => x[f] || 0);
  B.list.push({ born: 0, c0: 0, parents: [], x: X, N: 0, peak: 0, peakT: 0, died: null, hue: null, tone: 0, lon0: 0, X: null });
  B.live.push(k);
  for (const [c, v, xv] of at) B.admit(c, k, v, xv ? Float64Array.from({ length: NF }, (_, f) => xv[f] || 0) : X, 0);
  return k;
}
const ver = (B, c, k, f) => B.x[NF * (KB * c + B.slot(c, k)) + f];
const share = (B, c, k) => { const j = B.slot(c, k); return j >= 0 ? B.s[KB * c + j] : 0; };

test("faith's insurance pays the strict where death is common and the secular where it isn't, crossing at K_RITE/K_INS", () => {
  const P = { ...QUIET, K_INS: 0.3, K_RITE: 0.006 }, pp = line({ params: P }), B = pp.beliefs, x = new Float64Array(2 * NF), cross = P.K_RITE / P.K_INS;
  B.shocks();
  x[FS] = 1; x[FY] = 1;            // strict and of faith: it costs and insures
  x[NF + FS] = 1; x[NF + FY] = -1;  // as strict, but secular: neither
  for (const [rk, sign] of [[2 * cross, 1], [cross / 2, -1], [cross, 0]]) {
    const d = B.fitOf(x, 0, 1, 0, 0, false, 0, rk) - B.fitOf(x, NF, 1, 0, 0, false, 0, rk);
    assert.ok(sign === 0 ? Math.abs(d) < 1e-15 : Math.sign(d) === sign, `at ${rk}/yr: ${d}`);
  }
});

test("affinity: identity's alone before a founded faith and while the graph is stale; co-believers' overlap by clade and version", () => {
  const P = { ...QUIET, W_AFF: 0.5, W_CLADE: 0.5, D_AFF: 0.3 }, pp = line({ params: P }), B = pp.beliefs, W = P.W_AFF;
  B.affinity();
  assert.equal(B.aff(pp.E.off[1], 1, 0, 0.3), 0.3, 'folk everywhere: affinity is likeness');
  const k = hold(B, [1, 0, 0], [[0, 0.6], [1, 0.4]]), e01 = pp.E.off[0];
  const d = hold(B, [0.5, 0, 0], [[2, 0.5]]); B.list[d].root = k; B.list[d].parents = [k];   // a daughter of k
  B.affinity();
  assert.ok(Math.abs(B.aff(e01, 0, 1, 0.3) - (0.3 * (1 - W + W * 0.4 * 0.6) + W * 0.6 * 0.4)) < 1e-6, 'one lineage, one version');
  const g = Math.exp(-(0.5 * 0.5) / NF / (2 * P.D_AFF * P.D_AFF)), e12 = pp.E.off[1] + 1;
  assert.equal(pp.E.nb[e12], 2);
  assert.ok(Math.abs(B.eOv[e12] - 0.4 * 0.5 * P.W_CLADE * g) < 1e-6, "a daughter's kin at W_CLADE, by the versions' likeness");
  pp.E = { ...pp.E };   // the people rebuild their graph
  assert.equal(B.aff(e01, 0, 1, 0.3), 0.3, 'stale: likeness alone');
  assert.equal(B.canon(), null);
});

test('migrants carry their beliefs, and the holders are conserved', () => {
  const pp = line({}), B = pp.beliefs, T = B.T;
  const k = hold(B, [1, 0, 0], [[0, 0.6], [1, 0.1]]), j = hold(B, [-1, 0, 0], [[0, 0.2]]);
  const holders = b => Array.from({ length: pp.nL }, (_, c) => share(B, c, b) * T[c]).reduce((a, v) => a + v, 0);
  const h0k = holders(k), h0j = holders(j), T0 = T[0] + T[1];
  B.carry(0, 1, 3e4);
  assert.ok(Math.abs(holders(k) - h0k) < 1e-6 * h0k && Math.abs(holders(j) - h0j) < 1e-6 * h0j, 'holders conserved by carry');
  assert.ok(Math.abs(T[0] + T[1] - T0) < 1e-6, 'people conserved by carry');
  assert.ok(Math.abs(share(B, 1, k) - (0.1 * 1e5 + 0.6 * 3e4) / 1.3e5) < 1e-12, "b's share the mixture by people");
  // Settlers: b gains q × a's shares; a keeps its own.
  const a0 = share(B, 0, k), hk = holders(k);
  B.send(0, 2, 1e4);
  assert.equal(share(B, 0, k), a0);
  assert.ok(Math.abs(holders(k) - hk - a0 * 1e4) < 1e-6, 'settlers add their holders');
});

test("contact's step is its exact relaxation toward λ/Λ", () => {
  const P = { ...QUIET, R_SPR: 0.05, W_OUT: 0.5, B_M0: 0.5 };
  const pp = line({ params: P }), B = pp.beliefs;
  const x = [1, 0.4, 0, 1];   // universal: taken by anyone; central: its missions at full organization
  const k = hold(B, x, [[2, 0.3], [1, 0.8], [3, 0.5]]);
  const s0 = 0.3, o = (0.8 + 0.5) / 2, m = P.B_M0 + (1 - P.B_M0) * (1 + x[1]) / 2, mF = P.B_M0 + (1 - P.B_M0) * (1 + FOLK[1]) / 2;
  const fo = (0.2 + 0.5) / 2;   // the neighbours' folk religion
  const lk = P.R_SPR * (s0 + P.W_OUT * o * m), lF = P.R_SPR * ((1 - s0) + P.W_OUT * fo * mF), L = lk + lF, h = 7;
  B.substep(h, B.index());
  const want = lk / L + (s0 - lk / L) * Math.exp(-L * h);
  assert.ok(Math.abs(share(B, 2, k) - want) < 1e-12, `${share(B, 2, k)} vs ${want}`);
});

test('the replicator is exact: a belief a year K_MIS fitter gains e^{K_MIS h} on the other', () => {
  const pp = line({ params: { ...QUIET, K_MIS: 0.01 } }), B = pp.beliefs;
  const a = hold(B, [0, 1, 0], [[0, 0.3]]), b = hold(B, [0, -1, 0], [[0, 0.3]]), h = 40;
  const r0 = share(B, 0, b) / share(B, 0, a), f0 = B.folk(0) / share(B, 0, a);
  B.substep(h, B.index());
  assert.ok(Math.abs(share(B, 0, b) / share(B, 0, a) - r0 * Math.exp(0.01 * h)) < 1e-9);
  assert.ok(Math.abs(B.folk(0) / share(B, 0, a) - f0 * Math.exp(0.01 * (1 - (1 + FOLK[1]) / 2) * h)) < 1e-9, 'the folk religion among them');
});

test("a state pulls its people toward its rulers' faith, exactly, and the ethnic pole resists among its own", () => {
  const P = { ...QUIET, P_STATE: 0.03, R_ETH: 0.8, R_QUIET: 0, R_DISP: 0 };
  const pp = line({ params: P }), B = pp.beliefs, n = pp.nL;
  const R = hold(B, [1, 1, 1, 1], [[0, 0.6], [1, 0.2]]);   // universal, missionary, established, central: the rulers'
  const e = hold(B, [-1, 0, 0], [[1, 0.4]]), u = hold(B, [1, 0, 0], [[2, 0.4]]);
  pp.pol = { live: [0], list: [{ cap: 0, kap: 0.5 }], owner: c => (c <= 2 ? 0 : -1), s: new Float64Array(3 * n).fill(1), d: new Float64Array(n).fill(1), flux: null };
  B.rulers(0);
  assert.equal(B.rb.get(0), R, "the capital's largest founded");
  const h = 20, p = P.P_STATE * 0.5;   // κ × held, the rulers' e⁺ m_R A_R c_R all 1
  const e0 = share(B, 1, e), u0 = share(B, 2, u);
  B.substep(h, B.index());
  assert.ok(Math.abs(share(B, 1, e) - e0 * Math.exp(-p * (1 - 0.8) * h)) < 1e-12, 'the ethnic pole among its own keeps 1 − R_ETH');
  assert.ok(Math.abs(share(B, 2, u) - u0 * Math.exp(-p * h)) < 1e-12, 'a universal one has no retention');
  assert.equal(share(B, 4, R), 0, 'no pull outside the state');
});

test('founded beliefs are born only past writing, their forms in [−1, 1]', () => {
  const P = { B_H0: 50, R_SPR: 0 };
  const before = line({ n: 20, N: 1e6, zl: PEOPLE.Z_ID0 - 0.01, params: P });
  for (let y = 0; y < 50; y++) { before.t += 10; before.beliefs.step(10); }
  assert.equal(before.beliefs.born, 0);
  const after = line({ n: 20, N: 1e6, zl: PEOPLE.Z_ID0 + 1, params: P });
  for (let y = 0; y < 5; y++) { after.t += 10; after.beliefs.step(10); }
  assert.ok(after.beliefs.born > 0);
  for (const q of after.beliefs.list) for (let f = 0; f < NF; f++) assert.ok(q.x[f] >= -1 && q.x[f] <= 1);
});

test('a seeded run repeats', () => {
  const run = () => {
    const pp = line({ n: 12, N: 1e6, zl: PEOPLE.Z_ID0 + 1, params: { B_H0: 20 } });
    for (let y = 0; y < 30; y++) { pp.t += 10; pp.beliefs.step(10); }
    return [Array.from(pp.beliefs.id), Array.from(pp.beliefs.s), pp.beliefs.born];
  };
  assert.deepEqual(run(), run());
});

test("versions' contact among holders is its exact relaxation", () => {
  const P = { ...QUIET, R_VER: 0.02, D_VER: 1e9 };
  const pp = line({ n: 3, params: P }), B = pp.beliefs;
  const k = hold(B, [], [[0, 1], [1, 1, [0.5]], [2, 1]]), h = 30;
  B.versions(h, B.index());
  assert.ok(Math.abs(ver(B, 1, k, FU) - 0.5 * Math.exp(-P.R_VER * h)) < 1e-12, 'toward the neighbours at R_VER × their shares');
  assert.ok(Math.abs(ver(B, 0, k, FU) - 0.5 * (1 - Math.exp(-P.R_VER * h))) < 1e-12, 'and they toward it');
});

test('a schism parts regions, not a cline: two parted halves split, the seat keeping the name, and a cline does not', () => {
  const P = { ...QUIET, N_SCH: 1e5, F_SCH: 0.15, D_SCH: 0.45, D_EDGE: 0.2 };
  const two = line({ n: 20, N: 1e6, params: P }), B = two.beliefs;
  const k = hold(B, [], Array.from({ length: 20 }, (_, c) => [c, 0.5, c < 10 ? [-0.8, -0.8] : [0.8, 0.8]]));
  B.list[k].seat = 15; B.list[k].N = 1e7;
  B.schisms();
  assert.equal(B.live.length, 2, 'split in two');
  const k2 = B.live[1];
  assert.deepEqual(B.list[k2].parents, [k]);
  assert.equal(B.slot(15, k) >= 0 && B.slot(3, k2) >= 0, true, "the seat's side keeps the lineage");
  const cl = line({ n: 20, N: 1e6, params: P }), C = cl.beliefs;
  const j = hold(C, [], Array.from({ length: 20 }, (_, c) => { const v = -0.9 + 1.8 * c / 19; return [c, 0.5, [v, v, v, v]]; }));
  C.list[j].N = 1e7;
  C.schisms();
  assert.equal(C.live.length, 1, 'a cline holds');
});

test('a failed date costs its holders F_DATE n⁺² and moves its survivors toward the world long', () => {
  const P = { ...QUIET, R_DATE: 1e6, F_DATE: 0.3, D_DATE: 0.5 };
  const pp = line({ params: P }), B = pp.beliefs, x = []; x[FN] = 1;
  const k = hold(B, x, [[0, 0.5], [1, 0.4]]);
  B.dates(10, B.index());
  assert.ok(Math.abs(share(B, 0, k) - 0.5 * 0.7) < 1e-12 && Math.abs(share(B, 1, k) - 0.4 * 0.7) < 1e-12);
  assert.ok(Math.abs(ver(B, 0, k, FN)) < 1e-12, 'moved D_DATE × n⁺ of the way toward −1');
});

test('a seat leaves a city whose rulers hold another faith, for its holders\' largest place', () => {
  const pp = line({ params: QUIET }), B = pp.beliefs, n = pp.nL;
  const k = hold(B, [], [[1, 0.3], [5, 0.9]]), j = hold(B, [], [[0, 0.9], [1, 0.6]]);
  B.list[k].c0 = 1;
  pp.pol = { live: [0], list: [{ cap: 0, kap: 1 }], owner: c => (c <= 2 ? 0 : -1), s: new Float64Array(3 * n).fill(1), d: new Float64Array(n).fill(1), flux: null };
  B.rulers(0);
  assert.equal(B.rb.get(0), j);
  B.holders(B.index()); B.seats();
  assert.equal(B.list[k].seat, 5);
  assert.equal(B.list[j].seat, 0, 'a seat its rulers hold stays');
});

test('who reads: after print L0 of the lay and a canonical, dispersed faith\'s holders besides; before it none; once schooled everyone', () => {
  const P = { ...QUIET, L0: 0.3, Z_READ: 6, W_READ: 0.3 }, pp = line({ n: 3, zl: 20, params: P }), B = pp.beliefs;
  const folkRd = (1 + FOLK[FK]) / 2 * (1 - FOLK[FC]) / 2;
  assert.ok(Math.abs(B.lay(0) - (P.L0 + (1 - P.L0) * folkRd)) < 1e-9, 'the folk religion reads little');
  const x = []; x[FK] = 1; x[FC] = -1;   // a canon, no seat: every believer reads the book
  hold(B, x, [[1, 1]]);
  assert.ok(Math.abs(B.lay(1) - 1) < 1e-9, 'a canonical, dispersed faith held by all: everyone reads');
  pp.zl[1] = 0;
  assert.ok(B.lay(1) < 1e-6, 'before print, no one');
  pp.pol = { nat: new Float64Array([0, 0.8, 0]) };
  assert.equal(B.lay(1), 0.8, 'schooling, whatever the faith');
});

test('ideologies: born only among the schooled the media reach, at the secular corner with their place\'s other forms; industry pays the secular pole', () => {
  const P = { ...QUIET, B_H0: 50, B_SIG: 0 }, nat = new Float64Array(20);
  const pp = line({ n: 20, N: 1e6, zl: 20, params: P }), B = pp.beliefs;
  for (let y = 0; y < 5; y++) { pp.t += 10; B.step(10); }   // no states, so none schooled: faiths only
  assert.ok(B.born > 0 && B.list.every(q => !q.ideo), 'no ideology without schooling');
  const c = B.list[0].c0, o = KB * c, m = FOLK.map(v => v * B.folk(c));
  for (let j = 0; j < KB && B.id[o + j] >= 0; j++) for (let f = 0; f < NF; f++) m[f] += B.s[o + j] * B.x[NF * (o + j) + f];
  B.found(c, true);
  const q = B.list[B.list.length - 1];
  assert.ok(q.ideo && Math.abs(q.x[FY] + FOLK[FY]) < 1e-9, 'at the secular corner');
  for (let f = 0; f < NF; f++) if (f !== FY) assert.ok(Math.abs(q.x[f] - m[f]) < 1e-9, `form ${f}: the place's`);
  pp.pol = { nat };
  const nI = () => B.list.filter(q => q.ideo).length, n0 = nI();
  B.births(50);
  assert.equal(nI(), n0, 'unschooled: none');
  nat.fill(1);
  const born = B.list.length;
  for (let y = 0; y < 5; y++) B.births(10);
  assert.ok(B.list.slice(born).some(q => q.ideo), 'schooled and reached: ideologies too');
  const x = new Float64Array(2 * NF); x[FY] = 1; x[NF + FY] = -1;
  const d = B.fitOf(x, NF, 1, 0, 0, false, 0, 0, 0.5, 0.7) - B.fitOf(x, 0, 1, 0, 0, false, 0, 0, 0.5, 0.7);
  assert.ok(Math.abs(d - PEOPLE.K_LEV * 0.7) < 1e-12, `leverage ${d}`);
});

test('the forms read twice: a crisis pays the egalitarian pole, copying a secular centre; claims pass by alms and by the state, nothing where the folk religion holds', () => {
  const P = { ...QUIET, K_Q: 0.05, K_PM: 0.01, K_ALM: 0.1, K_RED: 0.3 }, pp = line({ params: P }), B = pp.beliefs, x = new Float64Array(2 * NF);
  B.shocks();
  // Claims' pay, at any point on faith ↔ secular: egalitarian against hierarchical, 2 K_Q × the stress past the world's mean.
  x[FQ] = 1; x[NF + FQ] = -1;
  for (const y of [1, -1]) {
    x[FY] = x[NF + FY] = y;
    const d = B.fitOf(x, 0, 1, 0, 0, false, 0, 0, 0.5, 0, 0.1) - B.fitOf(x, NF, 1, 0, 0, false, 0, 0, 0.5, 0, 0.1);
    assert.ok(Math.abs(d - 2 * P.K_Q * 0.1) < 1e-15, `claims at y ${y}: ${d}`);
  }
  // The plan's: a secular centre against a secular dispersal, 2 K_PM × copying's lead; toward faith, nothing.
  x.fill(0); x[FC] = 1; x[NF + FC] = -1;
  for (const [y, want] of [[-1, 2 * P.K_PM * 0.5], [1, 0]]) {
    x[FY] = x[NF + FY] = y;
    const d = B.fitOf(x, 0, 1, 0, 0, false, 0, 0, 0.5, 0, 0, 0.5) - B.fitOf(x, NF, 1, 0, 0, false, 0, 0, 0.5, 0, 0, 0.5);
    assert.ok(Math.abs(d - want) < 1e-15, `plan at y ${y}: ${d}`);
  }
  // The books: one state at κh 0.5 everywhere. A folk place reads nothing; an egalitarian, central belief held whole,
  // secular (its transfers through the state, its plan) or of faith (its alms, no plan).
  const n = pp.nL, s = new Float64Array(KP * n);
  for (let c = 0; c < n; c++) s[KP * c] = 1;
  pp.pol = { owner: () => 0, d: new Float64Array(n).fill(1), s, list: [{ kap: 0.5, cap: 1 }], nat: new Float64Array(n), live: [0] };
  const sec = [0, 0, 0, 1, 0, 0, 0, 0, -1, 1], fai = [0, 0, 0, 1, 0, 0, 0, 0, 1, 1];
  sec[FU] = 1;
  const k = hold(B, sec, [[1, 1, sec], [2, 1, fai]]);
  B.clergy();
  const yFp = (1 + FOLK[FY]) / 2, yFm = 1 - yFp, qF = FOLK[FQ] * (P.K_ALM * yFp + P.K_RED * yFm * 0.5), pF = yFm * FOLK[FC];
  assert.equal(B.red[0], 0); assert.equal(B.plan[0], 0);
  assert.ok(Math.abs(B.red[1] - (P.K_RED * 0.5 - qF)) < 1e-12 && Math.abs(B.plan[1] - (1 - pF)) < 1e-12, `secular: red ${B.red[1]}, plan ${B.plan[1]}`);
  assert.ok(Math.abs(B.red[2] - (P.K_ALM - qF)) < 1e-12 && Math.abs(B.plan[2] + pF) < 1e-12, `faith: red ${B.red[2]}, plan ${B.plan[2]}`);
  // Internationalism: the rulers' belief's universal pole × y⁻ at their court, against the folk religion's.
  B.rb = new Map([[0, k]]);
  assert.ok(Math.abs(B.intl(0) - (1 - yFm * FOLK[FU])) < 1e-12, `intl ${B.intl(0)}`);
  B.rb.set(0, -1);
  assert.equal(B.intl(0), 0);
});
