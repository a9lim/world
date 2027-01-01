// Beliefs (Faiths, leg 1; docs/MODEL.md, docs/ROADMAP.md *Faiths*): faiths and, later, ideologies, as shares of
// each place's people, the discrete counterpart to identity (src/engine/peoples.js), which drifts smoothly. Marks:
// the whole is synthesis and its values speculation; the sources from memory.
//
// Leg 1 reads nothing back: the beliefs spread, convert and die among themselves, and the map and the Muller plot
// draw them, but no other layer reads them yet.
//
//   shares      each place keeps its KB largest founded beliefs (id, share, and its own version of their forms:
//               `polities.js`'s shape, neon's), the rest its folk religion, which is the culture itself: religion
//               begins as culture and breaks off from it. Lineages are an unbounded list, each with its parents,
//               so descent is a DAG (Sikhism's kind); a fixed table like the pathogens' would fill and starve them.
//   forms       symmetric axes (a9), each a number x in [−1, 1] read at both poles: universal ↔ ethnic (x_u),
//               mission ↔ quiet (x_m), establishment ↔ dissent (x_e), the three that spread reads (the roadmap's
//               nine arrive by leg). An angle's random walk seen through cos θ (neon: the angle itself would
//               cover each value twice), so a form drawn at birth about its place's is cos(θ̄ + σ N(0, 1)); the
//               versions don't drift yet (leg 2). The folk religion sits at a corner (FOLK: ethnic, quiet, held
//               with the local elites).
//   births      founded beliefs, only where learning is written (z_L ≥ Z_ID0), ramping up over B_WWR past it
//               (1 − e^{−(z_L − Z_ID0)/B_WWR}: a soft gate's tail had founded the first ~600 yr early), at a
//               hazard B_H0 a million people a year × (1 + B_CRIS shock + B_MEET meeting) × (1 + B_URB × the
//               city's share): crisis (wars, a plague's excess dead), unlike peoples or beliefs meeting (cities,
//               crossroads), the Axial Age's affluence as the cities' (Baumard and others 2015). Its founders are
//               max(B_N0, B_FC × its city's people), at most B_SHARE of the place; its forms drawn about the
//               place's (its folk corner and its beliefs by share), its parents the founded ones holding B_PAR of
//               the place or more. Most die at once.
//   conversion  a replicator within each place (neon: a conformist mean would wall off a new faith), each belief's
//               fitness a year f = −K_MIS m⁺ + K_ETH e⁻ (a − ½) − K_SH shock x_e + κh (K_EST [ruler's] e⁺
//               − K_SUP [not the ruler's] (d⁻ + m⁺)/2), m⁺ = (1 + x_m)/2, e⁻ = (1 − x_u)/2, e⁺ = (1 + x_e)/2, d⁻ =
//               (1 − x_e)/2, a its likeness to the place's people (its holders' mean identity against the place's,
//               as `Peoples.sim`; the folk religion's is 1): mission costs a clergy's labour; the ethnic pole holds
//               its own; shocks (wars, a plague's excess dead) discredit the established and favour dissent; a
//               state's rule lifts its own established belief and presses dissenters and proselytizers of another. Exact over a step: s_j ∝ s_j e^{f_j h}.
//   spread      contact: each person takes belief j at rate λ_j = R_SPR (s_j + W_OUT m_j A_j o_j), o_j its exposure
//               from outside (its mean share among the land neighbours, W_MKT × its market's, W_RT × its trade
//               partners', over their weights; the folk religion among the neighbours, taken as one: a written
//               faith travels with merchants and missionaries, a culture's own cults with the people who keep them), m_j = B_M0 + (1 − B_M0)
//               m⁺ (missionaries and merchants), A_j = u⁺ + (1 − u⁺) a (a universal belief is taken by anyone, an
//               ethnic one by those like its holders), so s_j → λ_j/Λ + (s_j − λ_j/Λ) e^{−Λh}, Λ = Σ λ, exact.
//               Migrants carry their shares (`carry`, `send`: Peoples'), so settlers bring their faith.
//   states      a state pulls what it holds toward its rulers' belief (`rulers`: a new state's is its capital's
//               largest founded one if that outweighs the folk religion there, and a written faith at court wins
//               it at B_CONV × its share at the capital while few hold it): each other belief's holders take it at P_STATE × κ × the share held × the
//               rulers' e⁺ m_R A_R (an established belief rides its state, a missionary one sends its clergy, a
//               universal one takes anyone) × the holders' resistance (1 − R_ETH e⁻ a)(1 − R_QUIET q⁻) (the ethnic
//               pole's retention, a quiet belief left alone; the folk religion's 1 − R_FOLK), exact (Ashoka,
//               Vladimir, cuius regio).
//   the end     a lineage holding fewer than N_DEAD people is gone; its holders keep their place's others.
//
// Drawn: the Faiths map (`drawn`: each place's beliefs in four bands, as the States map's, a tessera each by its
// share; the folk religion the Culture map's hue, faint) and Fig. 10 (`mullerOf`, src/engine/peoplefit.js: each
// belief's share of the world over time, a daughter inside its parent's band). The looks are drawn by chance, as
// states' are (a9). Counted: the effective number of founded beliefs (Hill's order 2 over their holders).
import { stream } from '../rng.js';
import { WAYS, wrap } from './peoples.js';
import { KP, ID, coastward } from './polities.js';

export const KB = 5;                  // the founded beliefs a place keeps, largest first (the rest its folk religion)
export const NF = 3;                  // the forms read: universal ↔ ethnic, mission ↔ quiet, establishment ↔ dissent
export const FOLK = [-0.8, -0.8, 0.5]; // the folk religion's forms: ethnic, quiet, held with the local elites

const HUE_N = 240, TONES = [-1, 0, 1], HUE_SIG = 0.09, TONE_SIG = 0.8, LOOK_T = 0.1, HUE_NEAR = 0.3, HUE_L = 0.25, HUE_ALL = 0.3, BANDS = 4;
const HUE = u => 2 * Math.PI * (u - Math.floor(u) - 0.5);
const hueGap = (a, b) => { const d = Math.abs(a - b) % 1; return Math.min(d, 1 - d); };

export class Beliefs {
  constructor(pp) {
    this.pp = pp;
    const nL = pp.nL;
    this.id = new Int32Array(KB * nL).fill(-1);   // each place's founded beliefs, largest first
    this.s = new Float64Array(KB * nL);           // their shares of its people
    this.x = new Float64Array(KB * NF * nL);      // each one's version of its forms here
    this.T = new Float64Array(nL);                // the people as the beliefs hold them (migrants move them between steps)
    this.list = [];                               // every lineage: { born, c0, parents, x, N, peak, peakT, died, hue, tone, band, lon0, X }
    this.live = [];
    this.hist = []; this.tHist = null;            // Fig. 10's record: each belief's holders every DT_HIST years
    this.rng = stream(pp.planet.seed, 'people:beliefs');
    this.looks = stream(pp.planet.seed, 'people:beliefs:looks');
    this.owed = 0; this.first = null; this.nEff = 0; this.topShare = 0; this.folkShare = 1; this.ver = 0; this.born = 0;
    // scratch
    this.lam = new Float64Array(KB + 1); this.f = new Float64Array(KB + 1); this.tmp = new Float64Array(KB + 1);
  }

  /** The belief's slot in place c, or −1. */
  slot(c, k) { const o = KB * c; for (let j = 0; j < KB; j++) { if (this.id[o + j] === k) return j; if (this.id[o + j] < 0) return -1; } return -1; }
  /** The folk religion's share of place c. */
  folk(c) { let s = 1; const o = KB * c; for (let j = 0; j < KB && this.id[o + j] >= 0; j++) s -= this.s[o + j]; return Math.max(0, s); }

  /** Place c's slots sorted by share, largest first, and the empties last. */
  sortSlots(c) {
    const id = this.id, s = this.s, x = this.x, o = KB * c;
    for (let i = 1; i < KB; i++) for (let j = i; j > 0 && (id[o + j - 1] < 0 || (id[o + j] >= 0 && s[o + j] > s[o + j - 1])); j--) {
      if (id[o + j] < 0) break;
      [id[o + j], id[o + j - 1]] = [id[o + j - 1], id[o + j]]; [s[o + j], s[o + j - 1]] = [s[o + j - 1], s[o + j]];
      for (let f = 0; f < NF; f++) { const a = NF * (o + j) + f, b = NF * (o + j - 1) + f; [x[a], x[b]] = [x[b], x[a]]; }
    }
  }
  /** Belief k into place c at share v, its version xs (NF floats at xo), taking the smallest slot if all are held and v is larger; false if it doesn't fit. */
  admit(c, k, v, xs, xo) {
    const id = this.id, s = this.s, x = this.x, o = KB * c;
    let j = 0;
    while (j < KB && id[o + j] >= 0 && id[o + j] !== k) j++;
    if (j === KB) { if (!(v > s[o + KB - 1])) return false; j = KB - 1; }
    id[o + j] = k; s[o + j] = v;
    for (let f = 0; f < NF; f++) x[NF * (o + j) + f] = xs[xo + f];
    return true;
  }

  /**
   * q migrants from a to b, their beliefs with them (Peoples.carry: the spread, the voyages, the flights): b's shares
   * become the mixture by people, each belief's version the mean by its holders.
   */
  carry(a, b, q) {
    const T = this.T, t0 = T[a];
    if (!(t0 > 0) || !(q > 0)) return;
    const m = Math.min(1, q / t0) * t0;
    this.mixIn(a, b, m);
    T[a] -= m; T[b] += m;
  }
  /** q settlers of a's beliefs into b, a's own left as they were (Peoples.send). */
  send(a, b, q) {
    if (!(this.T[a] > 0) || !(q > 0)) return;
    this.mixIn(a, b, q);
    this.T[b] += q;
  }
  mixIn(a, b, m) {
    const id = this.id, s = this.s, x = this.x, oa = KB * a, ob = KB * b, nb = Math.max(0, this.T[b]), f = m / (nb + m);
    if (!(f > 0) || (id[oa] < 0 && id[ob] < 0)) return;
    for (let j = 0; j < KB && id[ob + j] >= 0; j++) s[ob + j] *= 1 - f;
    for (let i = 0; i < KB; i++) {
      const k = id[oa + i];
      if (k < 0) break;
      const add = f * s[oa + i], j = this.slot(b, k);
      if (j >= 0) {
        const w0 = s[ob + j], w = w0 + add;
        for (let e = 0; e < NF; e++) { const p = NF * (ob + j) + e; x[p] = (x[p] * w0 + x[NF * (oa + i) + e] * add) / w; }
        s[ob + j] = w;
      } else if (add > this.pp.P.B_SMIN) this.admit(b, k, add, x, NF * (oa + i));
    }
    this.sortSlots(b);
  }

  /** The step, every DT_BEL years at least (belief moves over generations). */
  step(dt) {
    this.owed += dt;
    if (this.owed < this.pp.P.DT_BEL) return;
    const due = this.owed;
    this.owed = 0;
    this.advance(due);
  }

  advance(dt) {
    const pp = this.pp, P = pp.P, nL = pp.nL, N = pp.Ntot, zl = pp.zl;
    const T = this.T, id = this.id, s = this.s;
    // The people as the step left them; a place emptied keeps nothing.
    let wr = 0;
    for (let c = 0; c < nL; c++) {
      T[c] = N[c];
      if (!(N[c] > 0)) { if (id[KB * c] >= 0) { id.fill(-1, KB * c, KB * c + KB); s.fill(0, KB * c, KB * c + KB); } continue; }
      if (zl[c] >= P.Z_ID0) wr = 1;
    }
    if (!wr && !this.live.length) return;
    this.ver++;
    const li = this.index();
    this.holders(li);
    const n = Math.max(1, Math.ceil(dt / P.H_BEL)), h = dt / n;
    this.rulers(dt);
    for (let k = 0; k < n; k++) this.substep(h, li);
    this.births(dt);
    this.tally();
    this.snapshot();
  }

  /** The live lineages' positions (id → row), rebuilt each step. */
  index() {
    const li = new Map();
    this.live.forEach((k, r) => li.set(k, r));
    return li;
  }

  /** Each live lineage's holders and their mean identity (circular, on identity's torus): what `a` reads. */
  holders(li) {
    const pp = this.pp, ids = pp.ids, S = pp.P.TOR, tw = 2 * Math.PI / S, nL = pp.nL, R = this.live.length;
    const acc = new Float64Array(5 * R), id = this.id, s = this.s, T = this.T;
    for (let c = 0; c < nL; c++) {
      if (!(T[c] > 0) || id[KB * c] < 0) continue;
      const a = this.lead(c);
      if (a < 0) continue;
      const cx = Math.cos(tw * ids.X[2 * a]), sx = Math.sin(tw * ids.X[2 * a]), cy = Math.cos(tw * ids.X[2 * a + 1]), sy = Math.sin(tw * ids.X[2 * a + 1]);
      for (let j = 0; j < KB; j++) {
        const k = id[KB * c + j];
        if (k < 0) break;
        const r = li.get(k), w = s[KB * c + j] * T[c];
        acc[5 * r] += w; acc[5 * r + 1] += w * cx; acc[5 * r + 2] += w * sx; acc[5 * r + 3] += w * cy; acc[5 * r + 4] += w * sy;
      }
    }
    for (let r = 0; r < R; r++) {
      const q = this.list[this.live[r]];
      if (acc[5 * r] > 0) q.X = [(Math.atan2(acc[5 * r + 2], acc[5 * r + 1]) / tw + S) % S, (Math.atan2(acc[5 * r + 4], acc[5 * r + 3]) / tw + S) % S];
    }
  }
  /** Place c's learned identity's slot in Peoples (its city's, else its largest way's), or −1. */
  lead(c) { const ids = this.pp.ids; return ids.T[c] > 0 ? (ids.lead[c] >= 0 ? ids.lead[c] : ids.main(c)) : -1; }
  /** How alike place c's people are to belief k's holders, as Peoples.sim. */
  like(c, k) {
    const q = this.list[k], a = this.lead(c);
    if (a < 0 || !q.X) return 1;
    const ids = this.pp.ids, P = this.pp.P, S = P.TOR, dx = wrap(ids.X[2 * a] - q.X[0], S), dy = wrap(ids.X[2 * a + 1] - q.X[1], S);
    return 1 / (1 + (dx * dx + dy * dy) / (P.D_SIM * P.D_SIM));
  }

  /** Each place's shock a year: its share changing hands in war (S_WAR) and its plagues' excess dead (S_PLG). */
  shock(c) {
    const pp = this.pp, P = pp.P, pol = pp.pol, pg = pp.pathogens, n = pp.Ntot[c];
    let x = 0;
    if (pol && pol.flux && n > 0) x += P.S_WAR * pol.flux[c] / n;
    if (pg && pg.d) x += P.S_PLG * Math.max(0, pg.d[c] - pg.usual[c]);
    return x;
  }

  /**
   * Each state's rulers' belief (−1 the folk religion), kept across steps: a new state's is its capital's largest;
   * over dt its rulers take a founded belief the capital holds at a hazard B_CONV × its share there (× 1 − their own's,
   * where theirs is founded), so a written faith at court can win it while few hold it (Constantine's, Vladimir's)
   * and one firmly held keeps it; a belief gone from the capital leaves its rulers the capital's largest.
   */
  rulers(dt) {
    const pol = this.pp.pol, P = this.pp.P, rb = this.rb || (this.rb = new Map()), r = this.rng, id = this.id, s = this.s;
    if (!pol || !pol.live) return rb;
    const alive = new Set(pol.live);
    for (const k of [...rb.keys()]) if (!alive.has(k)) rb.delete(k);
    for (const k of pol.live) {
      const c = pol.list[k].cap, o = KB * c, fk = this.folk(c);
      let cur = rb.has(k) ? rb.get(k) : null;
      const sCur = cur === null ? -1 : cur < 0 ? fk : (this.slot(c, cur) >= 0 ? s[o + this.slot(c, cur)] : -1);
      if (cur === null || !(sCur > 0)) { cur = id[o] >= 0 && s[o] > fk ? id[o] : -1; rb.set(k, cur); continue; }
      if (!(dt > 0)) continue;
      // Each other founded belief at the capital: the first whose hazard fires (from the folk religion, its share alone).
      for (let j = 0; j < KB; j++) {
        const b = id[o + j];
        if (b < 0) break;
        if (b === cur) continue;
        if (r.uniform() < 1 - Math.exp(-P.B_CONV * s[o + j] * (cur < 0 ? 1 : 1 - sCur) * dt)) { rb.set(k, b); break; }
      }
    }
    return rb;
  }

  /** One substep of h years: contact's exposure, the state's pull, the replicator, each exact. */
  substep(h, li) {
    const pp = this.pp, P = pp.P, nL = pp.nL, E = pp.E, T = this.T, id = this.id, s = this.s, x = this.x, list = this.list;
    const R = this.live.length;
    if (!R) return;
    const rt = pp.routes, pol = pp.pol, rb = this.rb || this.rulers(0);
    // The shares as the substep found them, and each market's by its people (routes: the region's and its partners').
    const s0 = Float64Array.from(s), id0 = Int32Array.from(id);
    // (Row R of each market's is its folk religion's share.)
    let mk = null, mx = null, nm = 0, mo = null, pk = null, pw = null, KPa = 0;
    const R1 = R + 1, folk0 = new Float64Array(nL);
    for (let c = 0; c < nL; c++) { let f = 1; for (let j = 0; j < KB && id0[KB * c + j] >= 0; j++) f -= s0[KB * c + j]; folk0[c] = Math.max(0, f); }
    if (rt && rt.part && rt.marketOf) {
      nm = rt.nm; mo = rt.marketOf; pk = rt.part.k; pw = rt.part.w; KPa = rt.C.K_PART;
      mk = new Float64Array(nm * R1); const mN = new Float64Array(nm);
      for (let c = 0; c < nL; c++) {
        if (!(T[c] > 0)) continue;
        const m = mo[c]; mN[m] += T[c]; mk[m * R1 + R] += folk0[c] * T[c];
        for (let j = 0; j < KB; j++) { const k = id0[KB * c + j]; if (k < 0) break; mk[m * R1 + li.get(k)] += s0[KB * c + j] * T[c]; }
      }
      for (let m = 0; m < nm; m++) if (mN[m] > 0) for (let r = 0; r < R1; r++) mk[m * R1 + r] /= mN[m];
      // Each market's exposure, once: W_MKT × its own shares + W_RT × its partners' by contact (over at least all of it), sparse.
      mx = [];
      for (let m = 0; m < nm; m++) {
        if (!(mN[m] > 0)) { mx.push(null); continue; }
        let pwS = 0;
        for (let i = 0; i < KPa; i++) { if (pk[m * KPa + i] < 0) break; pwS += pw[m * KPa + i]; }
        const pn = P.W_RT / Math.max(1, pwS), row = new Float64Array(R1);
        for (let r = 0; r < R1; r++) row[r] = P.W_MKT * mk[m * R1 + r];
        for (let i = 0; i < KPa; i++) { const p = pk[m * KPa + i]; if (p < 0) break; const wv = pn * pw[m * KPa + i]; for (let r = 0; r < R1; r++) row[r] += wv * mk[p * R1 + r]; }
        const sp = [];
        for (let r = 0; r < R; r++) if (row[r] > 1e-6) sp.push(this.live[r], row[r]);
        mx.push(sp);
      }
    }
    const cand = new Map(), xs = new Float64Array(NF), mF = P.B_M0 + (1 - P.B_M0) * (1 + FOLK[1]) / 2;
    for (let c = 0; c < nL; c++) {
      if (!(T[c] > 0)) continue;
      const o = KB * c;
      // Exposure from outside: the land neighbours' mean shares, the folk religion among them (−1), and the founded
      // beliefs' in its market (W_MKT) and its trade partners' (W_RT, by contact, over at least all of it): a written
      // faith travels with merchants and missionaries, the culture's own cults with the people who keep them (`carry`).
      cand.clear();
      let nn = 0;
      for (let e = E.off[c]; e < E.off[c + 1]; e++) {
        if (E.hop[e]) continue;
        const d = E.nb[e];
        if (!(T[d] > 0)) continue;
        nn++;
        cand.set(-1, (cand.get(-1) || 0) + folk0[d]);
        for (let j = 0; j < KB; j++) { const k = id0[KB * d + j]; if (k < 0) break; cand.set(k, (cand.get(k) || 0) + s0[KB * d + j]); }
      }
      if (nn > 1) for (const [k, v] of cand) cand.set(k, v / nn);
      const sp = mx ? mx[mo[c]] : null;
      if (sp) for (let i = 0; i < sp.length; i += 2) cand.set(sp[i], (cand.get(sp[i]) || 0) + sp[i + 1]);
      // Each one's rate: R_SPR × (its share here + W_OUT × its exposure, over the outside's weight, × its mission × its acceptance).
      const wo = P.W_OUT / Math.max(1e-9, (nn ? 1 : 0) + (sp ? P.W_MKT + P.W_RT : 0));
      let Lam = P.R_SPR * folk0[c];
      const lam = [];
      for (let j = 0; j < KB; j++) { const k = id0[o + j]; if (k < 0) break; const l = P.R_SPR * s0[o + j]; lam.push([k, l]); Lam += l; }
      for (const [k, v] of cand) {
        if (k < 0) { Lam += P.R_SPR * wo * v * mF; continue; }
        const q = list[k], mp = (1 + q.x[1]) / 2, up = (1 + q.x[0]) / 2;
        const l = P.R_SPR * wo * v * (P.B_M0 + (1 - P.B_M0) * mp) * (up + (1 - up) * this.like(c, k));
        if (!(l > 0)) continue;
        const e = lam.find(z => z[0] === k);
        if (e) e[1] += l; else lam.push([k, l]);
        Lam += l;
      }
      if (Lam > 0) {
        const ex = Math.exp(-Lam * h);
        // Each share moves toward λ/Λ (the folk religion's the rest); a newcomer enters at λ/Λ (1 − e^{−Λh}).
        for (let j = 0; j < KB && id[o + j] >= 0; j++) s[o + j] *= ex;
        for (const [k, l] of lam) {
          const add = (l / Lam) * (1 - ex), j = this.slot(c, k);
          if (j >= 0) s[o + j] += add;
          else if (add > P.B_SMIN) { const q = list[k]; for (let f = 0; f < NF; f++) xs[f] = q.x[f]; this.admit(c, k, add, xs, 0); }
        }
      }
      // The state's pull toward its rulers' belief, exact: others' holders take it at p × their resistance.
      const sk = pol ? pol.owner(c) : -1;
      let R0 = -1, kh = 0;
      if (sk >= 0) {
        R0 = rb.get(sk) ?? -1;
        kh = Math.min(1, (pol.list[sk].kap ?? 1) * pol.s[KP * c] / Math.max(pol.d[c], 1e-12));
        if (R0 >= 0) {
          const xR = list[R0].x, p = P.P_STATE * kh * (1 + xR[2]) / 2 * (P.B_M0 + (1 - P.B_M0) * (1 + xR[1]) / 2) * ((1 + xR[0]) / 2 + (1 - xR[0]) / 2 * this.like(c, R0)), fk = this.folk(c);
          let gain = 0;
          for (let j = 0; j < KB && id[o + j] >= 0; j++) {
            const k = id[o + j];
            if (k === R0) continue;
            const xv = list[k].x, lost = s[o + j] * (1 - Math.exp(-p * this.resist(xv[0], xv[1], this.like(c, k)) * h));
            s[o + j] -= lost; gain += lost;
          }
          const lostF = fk * (1 - Math.exp(-p * (1 - P.R_FOLK) * h));
          gain += lostF;
          const j = this.slot(c, R0);
          if (j >= 0) s[o + j] += gain;
          else if (gain > P.B_SMIN) { const q = list[R0]; for (let f = 0; f < NF; f++) xs[f] = q.x[f]; this.admit(c, R0, gain, xs, 0); }
        }
      }
      // The replicator: s_j ∝ s_j e^{f_j h}, the folk religion among them.
      const sh = this.shock(c), f = this.f;
      let nb = 0;
      for (let j = 0; j < KB && id[o + j] >= 0; j++) { f[j] = this.fit(x, NF * (o + j), this.like(c, id[o + j]), sh, kh, id[o + j] === R0); nb = j + 1; }
      const fF = this.fitOf(FOLK[0], FOLK[1], FOLK[2], 1, sh, kh, sk >= 0 && R0 < 0);
      let fmax = fF;
      for (let j = 0; j < nb; j++) if (f[j] > fmax) fmax = f[j];
      let sum = this.folk(c) * Math.exp((fF - fmax) * h);
      for (let j = 0; j < nb; j++) { s[o + j] *= Math.exp((f[j] - fmax) * h); sum += s[o + j]; }
      if (sum > 0) for (let j = 0; j < nb; j++) s[o + j] /= sum;
      // Tidy: the least below B_SMIN let go to the rest, the slots sorted.
      this.sortSlots(c);
      for (let j = KB - 1; j >= 0; j--) if (id[o + j] >= 0 && !(s[o + j] > P.B_SMIN)) { id[o + j] = -1; s[o + j] = 0; }
      let tot = 0;
      for (let j = 0; j < KB && id[o + j] >= 0; j++) tot += s[o + j];
      if (tot > 1) for (let j = 0; j < KB && id[o + j] >= 0; j++) s[o + j] /= tot;
    }
  }
  /** A belief's resistance to a state's pull toward another: the ethnic pole's retention among its own, a quiet belief left alone. */
  resist(xu, xm, a) { const P = this.pp.P; return (1 - P.R_ETH * (1 - xu) / 2 * a) * (1 - P.R_QUIET * (1 - xm) / 2); }
  fit(x, p, a, sh, kh, ruler) { return this.fitOf(x[p], x[p + 1], x[p + 2], a, sh, kh, ruler); }
  /** A belief's fitness a year in a place: mission's cost, the ethnic pole among its own, shocks, a state's rule. */
  fitOf(xu, xm, xe, a, sh, kh, ruler) {
    const P = this.pp.P;
    return -P.K_MIS * (1 + xm) / 2 + P.K_ETH * (1 - xu) / 2 * (a - 0.5) - P.K_SH * sh * xe
      + kh * (ruler ? P.K_EST * (1 + xe) / 2 : -P.K_SUP * ((1 - xe) + (1 + xm)) / 4);
  }

  /** Founded beliefs' births over dt: a Poisson number over the world, each placed by its place's hazard. */
  births(dt) {
    const pp = this.pp, P = pp.P, nL = pp.nL, T = this.T, zl = pp.zl, u = pp.cityShare, E = pp.E;
    const w = this.hz || (this.hz = new Float64Array(nL));
    let W = 0;
    for (let c = 0; c < nL; c++) {
      w[c] = 0;
      if (!(T[c] > 0)) continue;
      if (!(zl[c] >= P.Z_ID0)) continue;
      const g = 1 - Math.exp(-(zl[c] - P.Z_ID0) / P.B_WWR);
      // Meeting: beliefs side by side here (1 − Σ s²), and unlike peoples among the land neighbours.
      let q = this.folk(c) ** 2;
      for (let j = 0; j < KB && this.id[KB * c + j] >= 0; j++) q += this.s[KB * c + j] ** 2;
      let un = 0, nn = 0;
      for (let e = E.off[c]; e < E.off[c + 1]; e++) { const d = E.nb[e]; if (T[d] > 0) { un += 1 - pp.ids.sim(c, d); nn++; } }
      const meet = (1 - q) + (nn ? un / nn : 0);
      w[c] = P.B_H0 * T[c] / 1e6 * g * (1 + P.B_CRIS * this.shock(c) + P.B_MEET * meet) * (1 + P.B_URB * (u ? u[c] : 0));
      W += w[c];
    }
    if (!(W > 0)) return;
    const r = this.rng;
    // Poisson by inversion (the expected count is small).
    let nB = 0, p = Math.exp(-W * dt), F = p, U = r.uniform();
    while (U > F && nB < 64) { nB++; p *= W * dt / nB; F += p; }
    for (let b = 0; b < nB; b++) {
      let v = r.uniform() * W, c = 0;
      while (c < nL - 1 && (v -= w[c]) > 0) c++;
      this.found(c);
    }
  }

  /** A belief founded at c: B_N0 of its people, its forms drawn about the place's, its parents its founded ones of B_PAR or more. */
  found(c) {
    const pp = this.pp, P = pp.P, r = this.rng, o = KB * c, id = this.id, s = this.s, x = this.x;
    const fk = this.folk(c), mean = FOLK.map(v => v * fk), parents = [];
    for (let j = 0; j < KB && id[o + j] >= 0; j++) {
      for (let f = 0; f < NF; f++) mean[f] += s[o + j] * x[NF * (o + j) + f];
      if (s[o + j] >= P.B_PAR) parents.push(id[o + j]);
    }
    const xf = Float64Array.from(mean, m => Math.cos(Math.acos(Math.max(-1, Math.min(1, m))) + P.B_SIG * r.normal()));
    const u = pp.cityShare ? pp.cityShare[c] : 0, k = this.list.length, v = Math.min(P.B_SHARE, Math.max(P.B_N0, P.B_FC * u * this.T[c]) / Math.max(this.T[c], 1));
    const H = pp.H;
    const q = { born: pp.t, c0: c, parents, x: xf, N: v * this.T[c], peak: 0, peakT: pp.t, died: null, hue: null, tone: 0, lon0: H && H.lon ? H.lon[c] : 0, X: null };
    this.list.push(q); this.live.push(k); this.born++;
    const a = this.lead(c);
    if (a >= 0) q.X = [pp.ids.X[2 * a], pp.ids.X[2 * a + 1]];
    for (let j = 0; j < KB && id[o + j] >= 0; j++) s[o + j] *= 1 - v;
    if (!this.admit(c, k, v, xf, 0)) { s[o + KB - 1] = v; id[o + KB - 1] = k; for (let f = 0; f < NF; f++) x[NF * (o + KB - 1) + f] = xf[f]; }
    this.sortSlots(c);
    if (this.first === null) this.first = pp.t;
  }

  /**
   * A look for a belief founded at c, drawn by chance once it holds N_LOOK people (most never do) among HUE_N hues × TONES, as Polities.pick draws states': each at
   * odds e^{−v/LOOK_T}, v the live looked beliefs' Gaussians in hue and tone, each weighed HUE_NEAR e^{−θ/HUE_L} by the arc θ
   * between their origins and HUE_ALL over the number live, so a look near a neighbour's is all but never drawn.
   */
  pick(c) {
    const pp = this.pp, g = pp.planet.grid, cells = pp.cells, a = g && cells ? 3 * cells[c] : -1, list = this.list, r = this.looks;
    const seen = this.live.filter(k => list[k].hue !== null), hs = [], ts = [], ws = [], all = HUE_ALL / Math.max(1, seen.length);
    for (const k of seen) {
      const q = list[k];
      let wv = all;
      if (a >= 0) { const b = 3 * cells[q.c0], dd = g.pos[a] * g.pos[b] + g.pos[a + 1] * g.pos[b + 1] + g.pos[a + 2] * g.pos[b + 2]; wv += HUE_NEAR * Math.exp(-Math.acos(Math.max(-1, Math.min(1, dd))) / HUE_L); }
      hs.push(q.hue); ts.push(q.tone); ws.push(wv);
    }
    const u0 = r.uniform(), nC = TONES.length * HUE_N, p = this.lookP || (this.lookP = new Float64Array(nC));
    let sum = 0;
    for (let i = 0; i < nC; i++) {
      const t = TONES[(i / HUE_N) | 0], u = (u0 + (i % HUE_N) / HUE_N) % 1;
      let v = 0;
      for (let m = 0; m < hs.length; m++) { const xx = hueGap(u, hs[m]) / HUE_SIG, yy = (t - ts[m]) / TONE_SIG; v += ws[m] * Math.exp(-xx * xx - yy * yy); }
      sum += p[i] = Math.exp(-v / LOOK_T);
    }
    let v = r.uniform() * sum, i = 0;
    while (i < nC - 1 && (v -= p[i]) > 0) i++;
    return { u: (u0 + (i % HUE_N) / HUE_N) % 1, t: TONES[(i / HUE_N) | 0] };
  }

  /** Each lineage's holders now, its peak, and its end below N_DEAD; the effective number of founded beliefs. */
  tally() {
    const pp = this.pp, P = pp.P, nL = pp.nL, T = this.T, id = this.id, s = this.s, list = this.list;
    for (const k of this.live) list[k].N = 0;
    let all = 0, folk = 0;
    for (let c = 0; c < nL; c++) {
      if (!(T[c] > 0)) continue;
      all += T[c]; folk += this.folk(c) * T[c];
      for (let j = 0; j < KB; j++) { const k = id[KB * c + j]; if (k < 0) break; list[k].N += s[KB * c + j] * T[c]; }
    }
    const gone = new Set();
    for (const k of this.live) {
      const q = list[k];
      if (q.N > q.peak) { q.peak = q.N; q.peakT = pp.t; }
      if (q.hue === null && q.N >= P.N_LOOK) { const l = this.pick(q.c0); q.hue = l.u; q.tone = l.t; }
      if (q.N < P.N_DEAD) { q.died = pp.t; gone.add(k); }
    }
    if (gone.size) {
      for (let c = 0; c < nL; c++) {
        const o = KB * c;
        let hit = false;
        for (let j = 0; j < KB; j++) if (id[o + j] >= 0 && gone.has(id[o + j])) { id[o + j] = -1; s[o + j] = 0; hit = true; }
        if (hit) this.sortSlots(c);
      }
      this.live = this.live.filter(k => !gone.has(k));
    }
    let held = 0, q2 = 0, top = 0;
    for (const k of this.live) { held += list[k].N; if (list[k].N > top) top = list[k].N; }
    for (const k of this.live) q2 += (list[k].N / held) ** 2;
    this.nEff = held > 0 ? 1 / q2 : 0; this.topShare = all > 0 ? top / all : 0; this.folkShare = all > 0 ? folk / all : 1; this.heldN = held; this.all = all;
  }

  /** Fig. 10's record: every DT_HIST years (DT_HIST_IND with industry), each belief holding HIST_MIN of the world's people or more, the HIST_K largest. */
  snapshot() {
    const pp = this.pp, P = pp.P, t = pp.t, every = pp.econ && pp.econ.on ? P.DT_HIST_IND : P.DT_HIST;
    if (!this.live.length || (this.tHist !== null && t - this.tHist < every)) return;
    this.tHist = t;
    const all = this.all || 1;
    const rows = this.live.map(k => [k, this.list[k].N]).filter(([, n]) => n >= P.HIST_MIN * all).sort((a, b) => b[1] - a[1]).slice(0, P.HIST_K);
    this.hist.push({ t, all, held: this.heldN || 0, k: Int32Array.from(rows, r => r[0]), n: Float32Array.from(rows, r => r[1]) });
    if (this.hist.length > P.HIST_MAX) { const hh = this.hist, half = hh.length >> 1; this.hist = hh.slice(0, half).filter((_, i) => i % 2 === 0).concat(hh.slice(half)); }
  }

  /**
   * Each belief's band on the Faiths map (`drawn`), one of BANDS, kept as `band`: beliefs that meet (in one place, or the
   * largest of two neighbouring places) in different bands where they can be, as Polities.bands parts states. Drawing only.
   */
  bands() {
    const pp = this.pp, E = pp.E, id = this.id, s = this.s, list = this.list, w = new Map(), xb = new Float64Array(BANDS);
    const add = (a, b, v) => { for (const [p, q] of [[a, b], [b, a]]) { let m = w.get(p); if (!m) w.set(p, m = new Map()); m.set(q, (m.get(q) || 0) + v); } };
    for (let c = 0; c < pp.nL; c++) {
      const o = KB * c;
      for (let i = 0; i < KB && id[o + i] >= 0; i++) for (let j = i + 1; j < KB && id[o + j] >= 0; j++) add(id[o + i], id[o + j], Math.min(s[o + i], s[o + j]));
      const a = id[o];
      if (a < 0) continue;
      for (let e = E.off[c]; e < E.off[c + 1]; e++) { const d = E.nb[e], b = id[KB * d]; if (d > c && b >= 0 && b !== a) add(a, b, 1); }
    }
    const weigh = k => { xb.fill(0); for (const [j, v] of w.get(k)) { const bj = list[j].band; if (bj !== undefined) xb[bj] += v; } let b = 0; for (let i = 1; i < BANDS; i++) if (xb[i] < xb[b]) b = i; return b; };
    const order = [...w.keys()].sort((a, b) => a - b);
    for (const k of order) if (list[k].band === undefined) list[k].band = weigh(k);
    for (const k of this.live) if (list[k].band === undefined) list[k].band = 0;
    for (let pass = 0; pass < 8; pass++) {
      let moves = 0;
      for (const k of order) { const q = list[k], b = weigh(k); if (xb[b] < xb[q.band]) { q.band = b; moves++; } }
      if (!moves) break;
    }
  }

  /**
   * The Faiths map's fields, ID floats a cell of the people's grid, in the States map's layout (Polities.drawn): each
   * place's beliefs' looks in their bands (hue its direction, tone its length 1.5 + ½ the tone, × its share) and their
   * shares; the fifth float 1 where people live (the map's edge), the sixth and seventh the folk religion's hue (the
   * Culture map's, as a cosine and sine), whose share is what the bands leave.
   */
  drawn(out = null) {
    const pp = this.pp, n = pp.planet.grid.n, nL = pp.nL, id = this.id, s = this.s, list = this.list, ids = pp.ids, tw = 2 * Math.PI / pp.P.TOR;
    out = out || new Float32Array(ID * n); out.fill(0);
    const LOOK = [0, 2, 8, 12], WT = [7, 10, 11, 14];
    this.bands();
    for (let c = 0; c < nL; c++) {
      if (!(pp.Ntot[c] > 0)) continue;
      const o = ID * pp.cells[c];
      out[o + 4] = 1;
      const a = ids.T[c] > 0 ? ids.main(c) : -1;
      if (a >= 0) { out[o + 5] = Math.cos(tw * ids.X[2 * a + 1]); out[o + 6] = Math.sin(tw * ids.X[2 * a + 1]); }
      // Largest first, each in its band, or the first band left free here (a fifth founded belief goes undrawn).
      let used = 0;
      for (let j = 0; j < KB; j++) {
        const k = id[KB * c + j];
        if (k < 0) break;
        const q = list[k];
        if (q.hue === null) continue;
        let b = q.band | 0;
        if (used & (1 << b)) { b = 0; while (b < BANDS && (used & (1 << b))) b++; if (b === BANDS) continue; }
        used |= 1 << b;
        const wt = s[KB * c + j], h = HUE(q.hue), rr = wt * (1.5 + 0.5 * q.tone);
        out[o + LOOK[b]] = rr * Math.cos(h); out[o + LOOK[b] + 1] = rr * Math.sin(h); out[o + WT[b]] = wt;
      }
    }
    coastward(pp, out, ID, 4);
    return out;
  }

  /** Fig. 10's lineages: each recorded one's hue's angle (0 unlooked), tone, first parent, birth and birthplace's longitude. */
  histBeliefs() {
    const out = {};
    for (const sn of this.hist) for (const k of sn.k) if (!(k in out)) { const q = this.list[k]; out[k] = { h: q.hue === null ? 0 : HUE(q.hue), t: q.tone, par: q.parents.length ? q.parents[0] : -1, born: q.born, lon: q.lon0 }; }
    return out;
  }
}
