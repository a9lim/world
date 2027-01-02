// The occupations (src/engine/occupations.js): a market's books, and where the choice settles.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PEOPLE } from '../src/engine/people.js';
import { Occupations, coord, NO, FOR, FIS, FAR, MIN, WOR, ARI, CLE } from '../src/engine/occupations.js';
import { KP } from '../src/engine/polities.js';

/** A People's fields the occupations read, n cells in one market, no states, no beliefs. */
function mock(n, params = {}) {
  const P = { ...PEOPLE, ...params };
  const pol = { live: [], list: [], id: new Int32Array(KP * n).fill(-1), s: new Float64Array(KP * n), d: new Float64Array(n), ex: new Float64Array(n), rv: null };
  const a = () => new Float64Array(n);
  return {
    P, nL: n, pol, Ntot: a(), wol: new Float32Array(5 * n), f: a(), goods: a(), kCap: null, ind: new Float32Array(n), zc: a().fill(P.Z_FARM + 1),
    ore: a().fill(1), coalReach: a().fill(P.COAL_MIN), H: { area: a().fill(1e4), tree: a().fill(0.3), Tc: a().fill(0), irrQ: a(), terrPot: a() },
    built: () => 0, routes: { marketOf: new Int32Array(n), nm: 1 }, beliefs: null,
  };
}

test('a market clears: the food eaten is the food made, energy and materials sold are bought, and every unit made is someone\'s income', () => {
  // Two places in one market: one farms, one herds and forages; each has miners and craftsmen, and a trace of owners.
  const pp = mock(2), o = new Occupations(pp), s = o.s;
  pp.Ntot.set([2e4, 1e4]); pp.f.set([0.5, 0.1]);
  pp.wol.set([2e3, 0, 0, 2.5e4, 0, 6e3, 3e3, 0, 2e3, 0]);
  s.set([0.05, 0, 0, 0.75, 0.04, 0.12, 0.03, 0.01, 0, 0, 0, 0], 0);
  s.set([0.4, 0.3, 0, 0.2, 0.03, 0.05, 0.02, 0, 0, 0, 0, 0], NO);
  o.tk = Float64Array.of(0.5, 0.3);
  o.produce(1);
  const P = pp.P;
  let made = 0, eaten = 0, inc = 0, va = 0;
  for (let c = 0; c < 2; c++) {
    const n = pp.Ntot[c];
    for (let k = 0; k < 4; k++) made += o.Q[8 * c + k];
    for (let k = 0; k < NO; k++) { eaten += n * s[NO * c + k] * o.food[NO * c + k]; inc += n * s[NO * c + k] * o.y[NO * c + k]; }
    va += o.V[c];
  }
  assert.ok(Math.abs(eaten / made - 1) < 1e-9, `food eaten ${eaten} against made ${made}`);
  assert.ok(Math.abs(inc / va - 1) < 1e-9, `incomes ${inc} against value added ${va} (no tax, no tithe)`);
  // Energy and materials at their prices: what's sold is bought, within the markets' tolerance.
  const d = new Float64Array(8), Z = [0, 0, 0], lp = [Math.log(o.pF[0]), Math.log(o.pE[0]), Math.log(o.pM[0])];
  for (let c = 0; c < 2; c++) o.cell(c, lp, 7, false, d, Z, o.bE[c]);
  assert.ok(Math.abs(Z[1]) < P.TOL_MKT * d[6] && Math.abs(Z[2]) < P.TOL_MKT * d[7], `energy ${Z[1]} of ${d[6]}, materials ${Z[2]} of ${d[7]}`);
  assert.ok(o.Q[8 * 0 + 6] > 0 && o.Q[8 * 1 + 4] + o.Q[8 * 1 + 5] > 0, 'the craft and the mines worked');
});

test('the choice settles where each occupation\'s income over its premium is equal (the ideal free distribution)', () => {
  // One place, foragers and fishers and its shamans' tithe: cleared and chosen, step after step.
  const pp = mock(1), o = new Occupations(pp), P = pp.P;
  pp.Ntot[0] = 5e3; pp.wol.set([4e3, 0, 2e3, 0, 0]);
  o.seed(0);
  o.tau = Float64Array.of(0.05);
  pp.beliefs = { clergy() {}, tau: o.tau, red: Float64Array.of(0), read: Float64Array.of(0) };
  for (let k = 0; k < 40; k++) { o.produce(30); o.step(30); }
  o.produce(30);
  const r = k => o.y[k] / P.R_OC[k];
  for (const k of [FIS, CLE]) assert.ok(Math.abs(r(k) / r(FOR) - 1) < 1e-3, `occupation ${k}: ${r(k)} against the foragers' ${r(FOR)}`);
  // No fields, so no farmers, miners or craftsmen; the fishers' organizing keeps the owners at their seed.
  assert.ok(o.s[CLE] > 0 && o.s[FAR] === 0 && o.s[MIN] === 0 && o.s[WOR] === 0 && Math.abs(o.s[ARI] - P.S_SEED) < 1e-3 * P.S_SEED, `the table ${Array.from(o.s).map(x => x.toFixed(5))}`);
});

test('coordination: full at the functional share, the people organizing themselves to S0 of it without an elite', () => {
  const mu = 0.02;
  assert.equal(coord(mu, mu, 0.25), 1);
  assert.ok(Math.abs(coord(0, mu, 0.25) - coord(0.25 * mu, mu, 0.25)) < 1e-15 && coord(0, mu, 0.25) < 1);
});
