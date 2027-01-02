// Occupations (docs/OCCUPATIONS.md; a9 and Claude, 2027-01-01): every person in an occupation in a cell, every
// occupation an income, one production form, prices cleared by market, one choice law. It replaces the classes'
// claims and positions, the ways following the food mix, the cities' share and their foodshed. Marks: the whole is
// synthesis and its values speculation; sources from memory.
//
//   the table    twelve occupations in four classes (OCC, CLASS): the commons who make (foragers, herders,
//                fishers, farmers, miners, workers), the owners who organize (the aristocracy the land's and,
//                before industry, the mines'; the bourgeoisie the workshops', the factories' and, with industry,
//                the mines'), the learned (the clergy, paid by the tithe; the officials, by the state) and the
//                military (soldiers and officers, by the state). Each cell holds each occupation's share of its
//                people `s`, its income a head `y` (sy/yr), the income it is used to `yS` (its mean over T_STD),
//                the food a head it buys `food` (people fed) and its readers `lit`.
//   production   every producing sector one form. The land's and the mines' are Q = N^ν L^{1−ν}, N nature's
//                term (the people the cell's wild land, pasture, water, fields or deposits keep at subsistence:
//                People.capacity's, coordination and techniques in it), L the sector's people, ν NU_S; the land
//                yields fuel and fibre beside its food (PHI_E, PHI_M a unit of food), the mines ore and fuel
//                (coal, and the woodland) by the worth of each at market. The craft's is Cobb–Douglas in its
//                labour and its energy and materials, Q = (A C)^{1/λ} L (ε/p_E)^{ε/λ} (m/p_M)^{m/λ}, λ = 1 − ε − m
//                (EPS_CR, MAT_CR), A craft's techniques, C coordination by the bourgeoisie. The factory's is the
//                world's industrial economy's output where it stands (People.regional's goods): the seam a later
//                pass takes out, when the engine's energy and capital move into the cells.
//   markets      each of the routes' markets (a cell its own before there are routes) clears food, energy and
//                materials against goods, the numeraire: each good's log price bracketed and solved in turn
//                (regula falsi, Illinois), swept N_SWEEP times, from the last step's; a good no one trades here
//                is worth nothing, and what food is left unmatched is rationed. Within a step the people, the
//                land and the capital stand; spending and intermediate use answer to prices.
//                A famine is a price: the food short, its price rises until what's left is bought, and the
//                lowest incomes go without (Sen's entitlements).
//   incomes      each sector's value added, less the tithe τ (Beliefs.clergy) and the tax T_RATE κ h (the
//                state's capacity and hold): nature's share ν the owners' as far as the exit lets them claim it
//                (Domar's free land: tk, as the classes' was), the organizer's μ (coordination: Lucas's span)
//                the owners', the rest its workers'; the factory's capital's share (AI's work with it) and μ the
//                bourgeoisie's; the strict pole's purse `red` passes the owners' income to the commons; the
//                clergy shares the tithe, the soldiers, officers and officials the state's budgets (the sword's
//                share SW of its revenue, MU_MIL of the sword the officers', the pen the officials'), set from
//                the last step's revenue and spread over its places by their people (the sword's × rivalry).
//   spending     a linear expenditure system (Stone–Geary, standard): food's subsistence first, then the surplus
//                saved S_SAVE and spent B_F on food (its extra saturating toward F_MAX a head, the rest of its budget
//                to goods), B_E + B_EW × the cold on energy, the rest on goods, so the food share falls as incomes
//                rise (Engel's law) and the owners save most because they have the surplus
//                (Kaldor's split as a consequence). The aristocracy's saving builds the land's works
//                (People.stocks), the bourgeoisie's the industrial economy's (People.regional).
//   choice       each share relaxes toward the ideal free distribution, ln s_o → ln t_o at 1 − e^{−BETA_OC dt/T_GEN},
//                t_o ∝ max(p_o, S_SEED ȳ)/R_o (normalized): p_o the occupation's pool a head of the cell as
//                cleared, ȳ the mean income (an occupation with work here and no one at it seeded so), R_o the
//                premium its barriers hold (birth and capital for the owners, reading for the learned, the
//                state's hiring for the soldiers and officers). Each occupation's income a head
//                falls as more enter, so the choice settles where income over premium is equal (Roy's model, and
//                the ideal free distribution across occupations as the spread's is across land).
//   classes      the commons, the owners, the learned, the military: each class's food a head and income into
//                demography (People.step), so famine falls on the poorest and the well-fed grow (Clark's
//                survival of the richest). The military's and a celibate clergy's children are born commoners.
//   minds        techniques from the owners where they organize (ε/μ of a sector's people), the producers' own
//                where not (every forager in a band), S_SELF of a mind each; learning from the learned, the clergy and
//                the officials (the scribes, the literati, the state's academies), each R_CL a lay mind; a
//                reader's minds (1 + R_LIT) an unread one's
//                (People.step, knowledge). Readers: the learned all, the lay the beliefs' (Beliefs.lay), the
//                owners 1 − (1 − r)^LIT_OWN of them.
//   stress       ψ = (1 − e^{−MMP/M0})(1 − e^{−EMP/E0})(1 + K_SFD SFD): the commons' real income (over food's
//                price) against Y_COMF and famine; the owners', learned and officers' income against what
//                they're used to; the soldiers' likewise (Goldstone's political stress indicator; Turchin and
//                Nefedov's secular cycles, read in incomes). Internal war where it is high, as before.
//   industry     the factory adopted where it is cheaper at the place's prices than craft (Allen's high wages and
//                cheap energy), once techniques pass Z_IND and learning Z_UP (People.industry).
import { fastExpNeg } from './fastmath.js';
import { KP } from './polities.js';

export const OCC = ['foragers', 'herders', 'fishers', 'farmers', 'miners', 'workers', 'aristocracy', 'bourgeoisie', 'clergy', 'officials', 'soldiers', 'officers'];
export const NO = 12;
export const FOR = 0, HER = 1, FIS = 2, FAR = 3, MIN = 4, WOR = 5, ARI = 6, BOU = 7, CLE = 8, OFF = 9, SOL = 10, OFR = 11;
export const CLASSES = ['commons', 'owners', 'learned', 'military'];
export const CLASS = Int8Array.of(0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 3);
// Each occupation's way of life (src/engine/peoples.js's slots: foragers, herders, fishers, farmers, the city).
export const WAY_OF = Int8Array.of(0, 1, 2, 3, 3, 4, 3, 4, 4, 4, 4, 4);
const ELITE = [ARI, BOU, CLE, OFF, OFR];
const URBAN = Float64Array.of(0, 0, 0, 0, 0, 1, 0, 1, 0.5, 1, 1, 1);   // the share of each that lives in towns (the city occupations', half the clergy's; the workers' U_CRAFT of the craft's)

/**
 * Coordination's output (batch 3f; a9): Y = A E^μ L^{1−μ} with E the owners' share ε of a sector's people and L
 * the rest, against its best (ε = μ): (ε/μ)^μ ((1 − ε)/(1 − μ))^{1−μ}, ε no lower than S0 μ (the people organize
 * themselves a little: households, villages, guilds).
 */
export function coord(e, mu, s0) {
  if (!(mu > 0)) return 1;
  const x = Math.min(Math.max(e, s0 * mu), 0.999);
  return Math.exp(mu * Math.log(x / mu) + (1 - mu) * Math.log((1 - x) / (1 - mu)));
}

/**
 * One cell's demand at prices (pF, pE, pM; goods 1) for its people's incomes (the linear expenditure system):
 * adds into `d` food, energy and goods bought, and the saving. `has` the goods its market has (bits: 1 energy,
 * 2 goods); what isn't there is spent on what is.
 */
export function spend(n, y, pF, pE, bE, P, has, d) {
  if (!(n > 0) || !(y > 0)) return 0;
  if (y <= pF) { d[0] += n * y / pF; return y / pF; }
  const x = y - pF, sv = has & 2 ? P.S_SAVE * x : 0, r = x - sv;
  const eS = has & 1 ? bE : 0, gS = has & 2 ? 1 - P.B_F - bE : 0, fS = 1 - eS - gS;
  // Food's extra saturates toward F_MAX a head (Engel's law past the linear system: a rich diet's land), what it
  // leaves of food's budget spent on goods; with no goods to buy it stays food's.
  const q = fS * r / pF, A = P.F_MAX - 1, qs = has & 2 && q > 0 ? A * -Math.expm1(-q / A) : q, f = 1 + qs;
  d[0] += n * f; d[1] += n * eS * r / pE; d[2] += n * (gS * r + (q - qs) * pF); d[3] += n * sv;
  return f;
}

export class Occupations {
  /** For a People `pp` (src/engine/people.js). */
  constructor(pp) {
    this.pp = pp;
    const nL = pp.nL;
    this.s = new Float64Array(NO * nL);      // each occupation's share of the cell's people
    this.y = new Float64Array(NO * nL);      // its income a head (sy/yr)
    this.yS = new Float64Array(NO * nL);     // the income it is used to (its mean over T_STD)
    this.food = new Float64Array(NO * nL);   // the food a head it bought (people fed)
    this.lit = new Float64Array(NO * nL);    // its readers' share
    this.pw = new Float64Array(NO * nL);     // its pool over the cell's people at the last clearing (the choice's target)
    this.fC = new Float64Array(5 * nL).fill(1);   // coordination by way (People.capacity: herds, the sea, the fields; the city's for People.placeShares)
    this.psi = new Float64Array(nL); this.mmp = new Float64Array(nL); this.emp = new Float64Array(nL);
    this.u = new Float64Array(nL);           // the townspeople's share of the cell (the city occupations')
    this.fac = pp.ind || new Float32Array(nL);   // the factory's share of the workers' sector, People's `ind` (People.industry)
    this.Q = new Float64Array(8 * nL);       // output: food by the land's four sectors, the mines' ore and fuel, the craft's goods, the land's fuel and fibre's worth
    this.V = new Float64Array(nL);           // value added, all sectors (sy/yr)
    this.rev = new Float64Array(nL);         // the tax it pays (sy/yr)
    this.tithe = new Float64Array(nL);       // the tithe it pays (sy/yr)
    this.save = new Float64Array(2 * nL);    // the aristocracy's and the bourgeoisie's saving (sy/yr)
    this.bud = new Float64Array(3 * nL);     // the state's budgets here: the soldiers', the officers', the officials' (sy/yr)
    this.pF = new Float64Array(nL).fill(1); this.pE = new Float64Array(nL).fill(1); this.pM = new Float64Array(nL).fill(1);   // each cell's market's prices
    this.cls = new Float64Array(4 * 4 * nL); // by class: people, food bought, income, and the owners' saving (People.step's demography)
    this.fam = new Float64Array(nL);         // famine's deaths a year (People.step), for immiseration
    this.tFam = 0;
    this.mk = null;                          // the markets (`group`)
  }

  /**
   * What there is to organize in sector k (coordination, batch 3f; Lucas's span of control): none for foragers, MU's
   * for herds and the sea, the fields' × (1 + K_MU × their works), the mines' MU_MINE, the city's toward MU_IND with
   * industry.
   */
  mu(c, k) {
    const pp = this.pp, P = pp.P;
    if (k === 3) { const H = pp.H; return P.MU[3] * (1 + P.K_MU * Math.min(1, H.irrQ[c] * pp.built(c, 'C') + H.terrPot[c] * pp.built(c, 'T'))); }
    if (k === 4) return P.MU_MINE;
    if (k >= 5) return P.MU[4] + (P.MU_IND - P.MU[4]) * pp.ind[c];
    return P.MU[k];
  }

  /** A newly peopled cell's shares: its land's by its ways' food, the owners and the learned at a trace. */
  seed(c) {
    const pp = this.pp, P = pp.P, s = this.s, o = NO * c, wol = pp.wol, f = 5 * c;
    let t = 0;
    for (let k = 0; k < 4; k++) t += wol[f + k];
    s.fill(0, o, o + NO);
    if (!(t > 0)) { s[o + FOR] = 1; return; }
    for (let k = 0; k < 4; k++) s[o + k] = wol[f + k] / t;
    if (pp.f[c] > 0 || s[o + HER] > 0.05) { s[o + ARI] = P.S_SEED * 10; s[o + CLE] = P.S_SEED * 10; }
    let z = 0; for (let k = 0; k < NO; k++) z += s[o + k];
    for (let k = 0; k < NO; k++) s[o + k] /= z;
  }

  /** The markets: each cell's the routes' market it belongs to, else its own; cells grouped by market (CSR). */
  group() {
    const pp = this.pp, nL = pp.nL, rt = pp.routes, mOf = rt && rt.marketOf && rt.marketOf.length === nL ? rt.marketOf : null;
    const key = mOf ? rt.nm || 0 : -1;
    if (this.mk && this.mk.key === key && this.mk.src === mOf) return this.mk;
    let nm = 0;
    const id = new Int32Array(nL);
    if (mOf) { for (let c = 0; c < nL; c++) { id[c] = mOf[c]; if (mOf[c] + 1 > nm) nm = mOf[c] + 1; } }
    else { for (let c = 0; c < nL; c++) id[c] = c; nm = nL; }
    const off = new Int32Array(nm + 1), idx = new Int32Array(nL);
    for (let c = 0; c < nL; c++) off[id[c] + 1]++;
    for (let m = 0; m < nm; m++) off[m + 1] += off[m];
    const fill = off.slice(0, nm);
    for (let c = 0; c < nL; c++) idx[fill[id[c]]++] = c;
    const lp = new Float64Array(3 * nm);
    // Carried from the last markets: each new market's prices its cells' mean.
    if (this.mk) for (let m = 0; m < nm; m++) { let a = 0, b = 0, q = 0, n = 0; for (let i = off[m]; i < off[m + 1]; i++) { const c = idx[i]; a += Math.log(this.pF[c]); b += Math.log(this.pE[c]); q += Math.log(this.pM[c]); n++; } if (n) { lp[3 * m] = a / n; lp[3 * m + 1] = b / n; lp[3 * m + 2] = q / n; } }
    this.mk = { key, src: mOf, nm, id, off, idx, lp, res: new Float64Array(nm) };
    return this.mk;
  }

  /**
   * The step's economy (People.step, after capacity and before demography): each sector's output from the table,
   * every market cleared, incomes, spending and saving, each class's food and income. `goods` the factories'
   * value added a cell (the last step's industrial economy).
   */
  produce(dt) {
    const pp = this.pp, P = pp.P, nL = pp.nL, N = pp.Ntot, s = this.s, wol = pp.wol, Q = this.Q, H = pp.H;
    const mk = this.group(), nu = P.NU_S;
    this.budgets();
    // The price-free parts: the land's food and its fuel and fibre; the mines' terms; the craft's techniques.
    const kOre = this.kOre || (this.kOre = new Float64Array(nL)), kFuel = this.kFuel || (this.kFuel = new Float64Array(nL)), aCr = this.aCr || (this.aCr = new Float64Array(nL)), bE = this.bE || (this.bE = new Float64Array(nL));
    for (let c = 0; c < nL; c++) {
      const n = N[c], o = NO * c, q = 8 * c;
      if (!(n > 0)) { Q.fill(0, q, q + 8); continue; }
      let t = 0; for (let k = 0; k < NO; k++) t += s[o + k];
      if (!(t > 0.5)) this.seed(c);
      for (let k = 0; k < 4; k++) {
        const K = wol[5 * c + k], L = n * s[o + k];
        Q[q + k] = K > 0 && L > 0 ? Math.exp(nu[k] * Math.log(K) + (1 - nu[k]) * Math.log(L)) : 0;
      }
      Q[q + 7] = Q[q + 1] + Q[q + 3];   // the food that yields fuel and fibre beside it (herds and fields)
      // The mines' terms: ore by the ore map, fuel by coal within reach and the woodland (the unfarmed share's
      // trees), each at the cell's techniques past farming's (e^{θ (z − Z_FARM)}, soft to CAP_CR).
      const z = pp.zc[c], ez = Math.exp(Math.min(50, P.THETA_CR * Math.max(0, z - P.Z_FARM))), A = ez / (1 + (ez - 1) / P.CAP_CR);
      kOre[c] = P.K_ORE * pp.ore[c] * H.area[c] * A;
      kFuel[c] = (P.K_COAL * Math.min(1, pp.coalReach[c] / P.COAL_MIN) + P.K_WOOD * (H.tree ? H.tree[c] : 0.3) * (1 - pp.f[c])) * H.area[c] * A;
      aCr[c] = P.A_CR * A * this.fC[5 * c + 4];
      bE[c] = Math.min(0.4, P.B_E + P.B_EW * Math.max(0, (P.T_WARM - H.Tc[c]) / 20));
    }
    // Each market: Newton in log prices for the goods it has.
    const { nm, off, idx, lp, res } = mk, d = this.dBuf || (this.dBuf = new Float64Array(8)), Z0 = [0, 0, 0];
    let ne = 0, k = 0;
    for (let m = 0; m < nm; m++) {
      const a = off[m], b = off[m + 1];
      if (a === b) continue;
      // What the market has: energy and materials where the land or the mines yield them, goods where anyone makes them.
      // (Energy is traded where there is any, materials where the craft uses them; goods where anyone makes them.)
      let sE = 0, sM = 0, gW = 0, cW = 0, nn = 0;
      for (let i = a; i < b; i++) { const c = idx[i]; if (!(N[c] > 0)) continue; nn += N[c]; sE += kFuel[c] * s[NO * c + MIN] + Q[8 * c + 7]; sM += kOre[c] * s[NO * c + MIN] + Q[8 * c + 7]; cW += s[NO * c + WOR] * (1 - this.fac[c]) * N[c]; gW += s[NO * c + WOR] * N[c] + pp.goods[c]; }
      if (!(nn > 0)) continue;
      const has = (sE > 0 ? 1 : 0) | (gW > 0 ? 2 : 0) | (sE > 0 && sM > 0 && cW > 0 ? 4 : 0), free = [has & 2 ? 1 : 0, has & 1 ? 1 : 0, has & 4 ? 1 : 0];
      const p = [lp[3 * m], lp[3 * m + 1], lp[3 * m + 2]];
      for (let j = 0; j < 3; j++) if (!free[j]) p[j] = 0;
      const ev = (lq, Z) => { Z[0] = 0; Z[1] = 0; Z[2] = 0; d[5] = 0; d[6] = 0; d[7] = 0; for (let i = a; i < b; i++) this.cell(idx[i], lq, has, false, d, Z, bE[idx[i]]); ne++; };
      // Gauss–Seidel over the goods: each one's log price solved with the others held, by regula falsi (Illinois) in
      // a bracket, since each good's excess demand falls in its own price (gross substitutes), swept until all clear.
      ev(p, Z0);
      const sc = [Math.max(1e-9, d[5]), Math.max(1e-9, d[6]), Math.max(1e-9, d[7])];
      const rel = (j, Z) => Z[j] / sc[j];
      let e0 = 0;
      for (let sw = 0; sw < P.N_SWEEP; sw++) {
        e0 = 0;
        for (let j = 0; j < 3; j++) if (free[j]) e0 = Math.max(e0, Math.abs(rel(j, Z0)));
        if (e0 <= P.TOL_MKT) break;
        for (let j = 0; j < 3; j++) {
          if (!free[j]) continue;
          let fa = rel(j, Z0);
          if (Math.abs(fa) <= P.TOL_MKT) continue;
          // The bracket: step the price the way the excess points, doubling, to a sign change or the bound.
          let xa = p[j], xb = xa, fb = fa, st = fa > 0 ? 0.5 : -0.5;
          for (let h = 0; h < 8 && fb * fa > 0; h++) {
            xb = Math.min(P.LP_MAX, Math.max(-P.LP_MAX, xb + st)); p[j] = xb; ev(p, Z0); fb = rel(j, Z0); st *= 2;
            if (Math.abs(xb) >= P.LP_MAX) break;
          }
          if (fb * fa > 0) continue;   // at the bound, still pushing past it: the good is free, or priceless
          let side = 0;
          for (let h = 0; h < 12; h++) {
            let x = (xa * fb - xb * fa) / (fb - fa);
            if (!(x > Math.min(xa, xb) && x < Math.max(xa, xb))) x = 0.5 * (xa + xb);
            p[j] = x; ev(p, Z0);
            const fx = rel(j, Z0);
            if (Math.abs(fx) <= 0.3 * P.TOL_MKT) break;
            if (fx * fb > 0) { xb = x; fb = fx; if (side === -1) fa *= 0.5; side = -1; }
            else { xa = x; fa = fx; if (side === 1) fb *= 0.5; side = 1; }
          }
        }
      }
      k = ne;
      lp[3 * m] = p[0]; lp[3 * m + 1] = p[1]; lp[3 * m + 2] = p[2]; res[m] = e0;
      // What's left unmatched is rationed: every buyer's food × what the market has over what it asked for, so the
      // food eaten is the food made (a price held fixed, or Newton short of its tolerance).
      ev(p, Z0);
      this.fR = d[5] > 0 && Z0[0] + d[5] > 0 ? d[5] / (Z0[0] + d[5]) : 1;
      const pF = Math.exp(p[0]), pE = Math.exp(p[1]), pM = Math.exp(p[2]);
      for (let i = a; i < b; i++) { const c = idx[i]; this.pF[c] = pF; this.pE[c] = pE; this.pM[c] = pM; this.cell(c, p, has, true, d, Z0, bE[c]); }
      this.iters = (this.iters || 0) + k; ne = 0;
    }
  }

  /**
   * One cell at log prices `lp`: its supply and demand of food, energy and materials added into Z (demand less
   * supply), and its supply into d[5..7]; with `write`, its incomes, food, saving and each class's books kept.
   */
  cell(c, lp, has, write, d, Z, bE) {
    const pp = this.pp, P = pp.P, n = pp.Ntot[c];
    if (!(n > 0)) return;
    const s = this.s, o = NO * c, q = 8 * c, Q = this.Q, nu = P.NU_S;
    // (What isn't traded here is worth nothing: fibre with no craft to buy it, ore with no smith.)
    const pF = Math.exp(lp[0]), pE = has & 1 ? Math.exp(lp[1]) : 0, pM = has & 4 ? Math.exp(lp[2]) : 0;
    d[0] = 0; d[1] = 0; d[2] = 0; d[3] = 0;
    // Output and value added by sector.
    const fE = P.PHI_E * pE + P.PHI_M * pM;
    let fS = Q[q] + Q[q + 1] + Q[q + 2] + Q[q + 3] + pp.wol[5 * c + 4], eS = has & 1 ? P.PHI_E * Q[q + 7] : 0, mS = has & 4 ? P.PHI_M * Q[q + 7] : 0;
    // The mines: their people split between ore and fuel by the worth of each (Q = N^ν L^{1−ν} each).
    const Lm = n * s[o + MIN], vm = nu[4], kO = this.kOre[c], kF = this.kFuel[c];
    let Vm = 0;
    const xi = Lm > 0 ? Math.pow(pM, 1 / vm) * kO + Math.pow(pE, 1 / vm) * kF : 0;
    if (xi > 0) {
      const g = Math.pow(Lm / xi, 1 - vm);
      Vm = xi * g; const qO = kO * Math.pow(pM, (1 - vm) / vm) * g, qF = kF * Math.pow(pE, (1 - vm) / vm) * g;
      if (has & 4) mS += qO;
      eS += qF;
      if (write) { Q[q + 4] = qO; Q[q + 5] = qF; }
    } else if (write) { Q[q + 4] = 0; Q[q + 5] = 0; }
    // The craft: Cobb–Douglas in labour, energy and materials at their prices.
    const ind = this.fac[c], Lc = n * s[o + WOR] * (1 - ind), eps = P.EPS_CR, mat = P.MAT_CR, lam = 1 - eps - mat;
    let Qc = 0, Ec = 0, Mc = 0;
    if (Lc > 0 && (has & 4)) {
      Qc = Math.exp(Math.log(this.aCr[c]) / lam + Math.log(Lc) + eps / lam * Math.log(eps / pE) + mat / lam * Math.log(mat / pM));
      Ec = eps * Qc / pE; Mc = mat * Qc / pM;
    }
    if (write) Q[q + 6] = Qc;
    const Vc = lam * Qc, Vf = pp.goods[c], Vs = pF * pp.wol[5 * c + 4];
    // The tithe and the tax off the top, then nature's share to the owners as far as the exit lets them claim it, the
    // organizer's μ to the owners, the rest its workers'.
    const tau = this.tau ? this.tau[c] : 0, tx = this.tx ? this.tx[c] : 0, tk = this.tk ? this.tk[c] : 0, red = this.red ? Math.max(0, this.red[c]) : 0, top = 1 - tau - tx;
    const pool = this.pool || (this.pool = new Float64Array(NO));
    pool.fill(0);
    // (The foragers' shamans take the tithe of the band's food too: their learning is the lore.)
    pool[FOR] = pF * Q[q] * top;
    let base = pF * Q[q];
    const indOwn = ind;   // the mines' owners: the aristocracy's before industry, the bourgeoisie's with it
    for (let k = 1; k < 5; k++) {
      const V = k === 4 ? Vm : (pF + (k === 1 || k === 3 ? fE : 0)) * Q[q + k];
      if (!(V > 0)) continue;
      base += V;
      const v = V * top, rent = nu[k] * v * tk, org = this.mu(c, k) * (1 - nu[k]) * v, own = rent + org;
      pool[k] += v - own;
      if (k < 4) pool[ARI] += own; else { pool[ARI] += own * (1 - indOwn); pool[BOU] += own * indOwn; }
    }
    {
      const vC = Vc * top, vF = Vf * top, mu = this.mu(c, 5), kc = pp.kCap && pp.kCap[c] > 0 ? pp.kCap[c] : P.ALPHA;
      base += Vc + Vf;
      pool[WOR] += vC * (1 - mu) + vF * (1 - kc) * (1 - mu);
      pool[BOU] += vC * mu + vF * (kc + (1 - kc) * mu) + Vs;
    }
    // The strict pole's purse: the owners' income to the commons (alms and transfers).
    if (red > 0) {
      const r = Math.min(0.9, red), ow = pool[ARI] + pool[BOU], give = r * ow;
      let cm = 0; for (let k = 0; k < 6; k++) cm += s[o + k];
      if (cm > 0 && ow > 0) { for (let k = 0; k < 6; k++) pool[k] += give * s[o + k] / cm; pool[ARI] -= give * pool[ARI] / ow; pool[BOU] -= give * pool[BOU] / ow; }
    }
    pool[CLE] += tau * base;
    const bu = this.bud, b3 = 3 * c;
    pool[SOL] += bu[b3]; pool[OFR] += bu[b3 + 1]; pool[OFF] += bu[b3 + 2];
    // An occupation next to no one holds (under S_SEED of the people) shows the choice what its first comers would
    // earn (its pool over S_SEED of them), and its pool meanwhile goes to everyone here, so nothing made goes unspent.
    const y = this.y, fo = this.food, s0 = P.S_SEED, floor = s0 * n, fR = write ? this.fR : 1;
    let yT = 0, spill = 0;
    for (let k = 0; k < NO; k++) { yT += pool[k]; if (write) this.pw[o + k] = pool[k] / n; if (!(s[o + k] >= s0)) { if (write) y[o + k] = pool[k] / floor; spill += pool[k]; } }
    const sp = spill / n;
    for (let k = 0; k < NO; k++) {
      if (!(s[o + k] >= s0)) { if (write) fo[o + k] = sp > 0 ? Math.min(sp / pF, 1) : 0; continue; }
      const nk = n * s[o + k], yk = pool[k] / nk + sp;
      const f = spend(nk, yk, pF, pE, bE, P, has, d);
      if (write) { y[o + k] = yk; fo[o + k] = f * fR; }
    }
    Z[0] += d[0] - fS;
    Z[1] += (has & 1) ? d[1] + Ec - eS : 0;
    Z[2] += (has & 4) ? Mc - mS : 0;
    d[5] += fS; d[6] += eS; d[7] += mS;
    if (write) {
      this.V[c] = yT + (tau + tx) * base; this.tithe[c] = tau * base; this.rev[c] = tx * base;
      // The owners' saving, each's share of their surplus over subsistence (the aristocracy's the land's works, the bourgeoisie's industry's).
      for (let j = 0; j < 2; j++) { const k = j ? BOU : ARI, nk = n * s[o + k], yk = y[o + k]; this.save[2 * c + j] = nk > 0 && yk > pF ? nk * P.S_SAVE * (yk - pF) : 0; }
      // Each class's people, food and income.
      const cl = this.cls, b = 16 * c;
      cl.fill(0, b, b + 16);
      for (let k = 0; k < NO; k++) { const j = CLASS[k], nk = n * s[o + k]; cl[b + 4 * j] += nk; cl[b + 4 * j + 1] += nk * fo[o + k]; cl[b + 4 * j + 2] += nk * y[o + k]; }
      let u = 0; for (let k = 0; k < NO; k++) u += URBAN[k] * s[o + k];
      u -= (1 - P.U_CRAFT) * (1 - (pp.ind ? pp.ind[c] : 0)) * s[o + WOR];   // the craft's outworkers live in the villages
      this.u[c] = u;
    }
  }

  /** The people the land's ways hold in cell c (peoples.js's five slots), from the table: into `out` (people). */
  ways(c, out) {
    const s = this.s, o = NO * c, n = this.pp.Ntot[c];
    out.fill(0);
    for (let k = 0; k < NO; k++) out[WAY_OF[k]] += n * s[o + k];
    return out;
  }

  /** War's toll on the organizers (Polities): the owners' share × kw, the rest ruined into the commons. */
  cull(c, kw) {
    const s = this.s, o = NO * c;
    for (const k of [ARI, BOU]) { const x = s[o + k] * (1 - kw); s[o + k] -= x; s[o + (k === ARI ? FAR : WOR)] += x; }
  }

  /**
   * Each of People's steps, after demography: the clergy's books (Beliefs.clergy), readers, the choice and
   * coordination. The choice relaxes each cell's table toward the ideal free distribution across occupations, the
   * share where each one's income over its premium is equal: its target is each occupation's pool over its premium
   * (its income a head × its share), so one whose income has risen past the rest draws people until it falls back,
   * over T_GEN/BETA_OC years. An occupation with something to work (land, deposits, a craft where the fields feed
   * it) or an income to offer keeps at least S_SEED of the people, the first comers' share.
   */
  step(dt) {
    const pp = this.pp, P = pp.P, nL = pp.nL, N = pp.Ntot, s = this.s, bel = pp.beliefs, wol = pp.wol;
    if (bel) bel.clergy();
    this.tau = bel ? bel.tau : null; this.red = bel ? bel.red : null;
    const read = bel ? bel.read : null;
    const y = this.y, yS = this.yS, lit = this.lit, fC = this.fC;
    const kStd = 1 - fastExpNeg(dt / P.T_STD), kG = 1 - fastExpNeg(P.BETA_OC * dt / P.T_GEN), R = P.R_OC, s0 = P.S_SEED;
    const t = this.tg || (this.tg = new Float64Array(NO));
    for (let c = 0; c < nL; c++) {
      const n = N[c], o = NO * c;
      if (!(n > 0)) continue;
      const r = read ? read[c] : 0, rO = 1 - Math.pow(1 - r, P.LIT_OWN);
      for (let k = 0; k < NO; k++) lit[o + k] = k === CLE || k === OFF ? 1 : k === ARI || k === BOU || k === OFR ? rO : r;
      // The choice's targets, each occupation's pool a head of the cell over its premium (as it was cleared, before
      // demography moved the classes); one with work here but no one at it yet is seeded at the mean income.
      const fld = pp.f[c] > 0 || pp.goods[c] > 0, pw = this.pw;
      let yb = 0;
      for (let k = 0; k < NO; k++) yb += pw[o + k];
      let z = 0;
      for (let k = 0; k < NO; k++) {
        const work = k < 4 ? wol[5 * c + k] > 0 : k === MIN ? fld && this.kOre && this.kOre[c] + this.kFuel[c] > 0 : k === WOR ? fld : false;
        t[k] = pw[o + k] > 0 ? Math.max(pw[o + k], s0 * yb) / R[k] : work ? s0 * yb / R[k] : 0;
        z += t[k];
      }
      if (!(z > 0)) continue;
      let zs = 0;
      for (let k = 0; k < NO; k++) {
        const tk = t[k] / z, x = s[o + k];
        s[o + k] = tk > 0 ? Math.exp((1 - kG) * Math.log(Math.max(x, tk * 1e-6)) + kG * Math.log(tk)) : x * (1 - kG);
        if (tk > 0 && s[o + k] < s0) s[o + k] = s0;
        else if (s[o + k] < 1e-12) s[o + k] = 0;
        zs += s[o + k];
      }
      for (let k = 0; k < NO; k++) s[o + k] /= zs;
      for (let k = 0; k < NO; k++) yS[o + k] = yS[o + k] > 0 ? yS[o + k] + (y[o + k] - yS[o + k]) * kStd : y[o + k];
      // Coordination: the aristocracy over the land's sectors and the mines, the bourgeoisie over the city's.
      const land = s[o + HER] + s[o + FIS] + s[o + FAR] + s[o + MIN], eA = s[o + ARI] / Math.max(1e-12, s[o + ARI] + land), eB = s[o + BOU] / Math.max(1e-12, s[o + BOU] + s[o + WOR]);
      for (let k = 1; k < 4; k++) fC[5 * c + k] = coord(eA, this.mu(c, k), P.S0_MU);
      fC[5 * c + 4] = coord(eB, this.mu(c, 5), P.S0_MU);
    }
  }

  /**
   * Over a states' step (Polities.advance, before cohesion reads ψ): the state's revenue and its budgets for the
   * next steps, the exit's hold on rents, stress, the internal war.
   */
  advance(dt) {
    const pp = this.pp, P = pp.P, nL = pp.nL, pol = pp.pol, N = pp.Ntot, s = this.s, list = pol.list;
    const bel = pp.beliefs, read = bel ? bel.read : null;
    const tx = this.tx || (this.tx = new Float64Array(nL)), tk = this.tk || (this.tk = new Float64Array(nL));
    // The sword's share of each state's revenue (Tilly): SW0 in peace, all of it under war's full pressure over T_SW.
    const kSw = 1 - fastExpNeg(dt / P.T_SW);
    for (const k of pol.live) { const q = list[k], w = q.ra > 0 ? Math.min(1, q.rb / q.ra) : 0; q.wm = q.wm === undefined ? w : q.wm + (w - q.wm) * kSw; q.sw = P.SW0 + (1 - P.SW0) * q.wm; q.rev = 0; q.wS = 0; q.wP = 0; q.O = 0; q.yN = 0; q.lL = 0; }
    // Each state's revenue (the tax its places paid this step) and the weights its budgets are spread by.
    const polId = pol.id, polS = pol.s, polD = pol.d, polEx = pol.ex, polNat = pol.nat, polNorm1 = 1 - (pol.norm || 0), hasCoer = !!pol.coer, rv = pol.rv;
    for (let c = 0; c < nL; c++) {
      if (!(N[c] > 0)) continue;
      const dc = polD[c], pc = KP * c, hc = this.held(c);
      let h = 0, kap = 0, chNat = 0;
      for (let j = 0; j < KP; j++) {
        const k = polId[pc + j];
        if (k < 0) break;
        const sh = polS[pc + j], q = list[k], f = dc > 0 ? Math.min(1, sh / dc) : 0;
        h += sh; kap += f * (q.kap ?? 1);
        if (hasCoer && polNat) chNat += f * (polNat[q.cap] || 0);
        q.rev += hc > 0 ? this.rev[c] * sh / hc : 0;
        q.wS += N[c] * sh * (rv ? rv[c] : 1); q.wP += N[c] * sh;
        const o = NO * c; q.O += N[c] * sh * (s[o + SOL] + s[o + OFR]); q.yN += N[c] * sh;
        const r = read ? read[c] : 0; q.lL += N[c] * sh * (s[o + CLE] + s[o + OFF] + r * (1 - s[o + CLE] - s[o + OFF]));
      }
      if (h > 1) h = 1;
      tx[c] = P.T_RATE * Math.min(1, kap) * h;
      // Domar's exit (as the classes' was): the spare room among its land neighbours, against coercion a state backs.
      const coerC = hasCoer ? P.K_COER * (1 - (polNat ? (polNat[c] || 0) : 0)) * (1 - Math.min(1, chNat)) * polNorm1 : P.K_COER;
      tk[c] = 1 / (1 + (polEx ? polEx[c] : 0) / (P.X_EXIT * (1 + coerC * h)));
    }
    for (const k of pol.live) { const q = list[k]; q.lit = q.yN > 0 ? q.lL / q.yN : 0; q.pos = q.O; }
    // Its budgets' rates for the next steps, a head of its people: the sword's by people × rivalry, the pen's by people.
    for (const k of pol.live) {
      const q = list[k], sw = q.sw ?? P.SW0, r = q.rev > 0 ? q.rev : 0;
      q.bS = q.wS > 0 ? (1 - P.MU_MIL) * sw * r / q.wS : 0; q.bO = q.wS > 0 ? P.MU_MIL * sw * r / q.wS : 0; q.bP = q.wP > 0 ? (1 - sw) * r / q.wP : 0;
    }
    // Stress: the commons' real income against Y_COMF (net of the folk religion's tithe) and famine; the elites'
    // income against what they're used to; the soldiers' likewise (an unpaid army).
    const y = this.y, yS = this.yS, psi = this.psi, mmp = this.mmp, emp = this.emp, tauF = bel ? bel.tauF : 0;
    const tA = Math.max(this.tFam, 1e-9), invM0 = 1 / P.M0, invE0 = 1 / P.E0;
    for (let c = 0; c < nL; c++) {
      const n = N[c], o = NO * c;
      if (!(n > 0)) { psi[c] = 0; continue; }
      let cm = 0, cy = 0, eN = 0, eL = 0;
      for (let k = 0; k < 6; k++) { cm += s[o + k]; cy += s[o + k] * y[o + k]; }
      for (const k of ELITE) { if (!(s[o + k] > 0) || !(y[o + k] > 0)) continue; eN += s[o + k]; eL += s[o + k] * Math.max(0, Math.log(yS[o + k] / y[o + k])); }
      const yc = cm > 0 ? cy / cm / this.pF[c] : 1, fam = this.fam[c] / tA;
      mmp[c] = Math.max(0, Math.log(P.Y_COMF * (1 - tauF) / Math.max(yc, 1e-6))) + P.K_FAM * fam;
      emp[c] = eN > 0 ? eL / eN : 0;
      const sfd = s[o + SOL] > 0 && y[o + SOL] > 0 ? Math.max(0, Math.log(yS[o + SOL] / y[o + SOL])) : 0;
      psi[c] = (1 - fastExpNeg(mmp[c] * invM0)) * (1 - fastExpNeg(emp[c] * invE0)) * (1 + P.K_SFD * sfd);
    }
    this.fam.fill(0); this.tFam = 0;
    // Internal war: deaths and works lost where the stress is, though no border moves.
    const works = pp.works, wk = [...Object.values(pp.wk), ...Object.values(pp.wi)];
    const wIwDt = P.W_IW * dt, wIwwDt = P.W_IWW * dt;
    for (let c = 0; c < nL; c++) {
      if (!(psi[c] > 0) || !(N[c] > 0)) continue;
      N[c] *= fastExpNeg(wIwDt * psi[c]);
      const kw = fastExpNeg(wIwwDt * psi[c]);
      works[c] *= kw;
      for (let k = 0; k < wk.length; k++) wk[k][c] *= kw;
    }
  }

  /**
   * The state's budgets at each place (sy/yr): each state's rates a head, set at its last step, × the people it
   * holds here now (the sword's × rivalry there), so a budget follows the people it pays.
   */
  budgets() {
    const pp = this.pp, pol = pp.pol, N = pp.Ntot, bud = this.bud, nL = pp.nL, rv = pol.rv;
    bud.fill(0);
    if (!pol.list.length) return;
    const id = pol.id, sh = pol.s, list = pol.list;
    for (let c = 0; c < nL; c++) {
      if (!(N[c] > 0)) continue;
      for (let j = 0; j < KP; j++) {
        const k = id[KP * c + j];
        if (k < 0) break;
        const q = list[k];
        if (!(q.bS >= 0)) continue;
        const w = N[c] * sh[KP * c + j], wr = w * (rv ? rv[c] : 1);
        bud[3 * c] += q.bS * wr; bud[3 * c + 1] += q.bO * wr; bud[3 * c + 2] += q.bP * w;
      }
    }
  }

  /** People.step's famine deaths a year at cell c over its step, for immiseration. */
  accrue(c, famine, dt) { this.fam[c] += famine * dt; }

  /** The share of cell c its states hold. */
  held(c) { const pol = this.pp.pol; let h = 0; for (let j = 0; j < KP; j++) { if (pol.id[KP * c + j] < 0) break; h += pol.s[KP * c + j]; } return h; }

  /**
   * Each class's demography after the step's births and deaths (People.step): `Nn` the new people by class; the
   * military's and a celibate clergy's children born commoners. Rescales the table to the classes' new numbers.
   */
  settle(c, Nn, born) {
    const s = this.s, o = NO * c, b = 16 * c, cl = this.cls;
    let T = 0;
    const g = [0, 0, 0, 0];
    for (let j = 0; j < 4; j++) { const Nk = cl[b + 4 * j], x = Nn[j] + (j === 0 ? born : 0); g[j] = Nk > 0 ? x / Nk : 0; T += x; }
    if (!(T > 0)) return;
    let z = 0;
    for (let k = 0; k < NO; k++) { s[o + k] *= g[CLASS[k]]; z += s[o + k]; }
    if (z > 0) for (let k = 0; k < NO; k++) s[o + k] /= z;
    else this.seed(c);
  }

  /** Minds by occupation (People.step): techniques' and learning's, a cell's people-equivalents, into `out` [tech, learn]. */
  minds(c, out) {
    const pp = this.pp, P = pp.P, n = pp.Ntot[c], s = this.s, o = NO * c, lit = this.lit, y = this.y, RL = P.R_LIT;
    const w = k => Math.min(P.S_R_MAX, Math.pow(Math.max(y[o + k] / Math.max(this.pF[c], 1e-9), 1e-3), P.RHO_R)) * (1 + RL * lit[o + k]);
    const land = s[o + HER] + s[o + FIS] + s[o + FAR] + s[o + MIN];
    // A producer's own tinkering counts S_SELF of a mind to techniques, an organizer's attention the whole of one.
    const sf = P.S_SELF;
    let tech = s[o + FOR] * sf * w(FOR);
    // The land's and the mines' sectors organized by the aristocracy as far as ε/μ, the city's by the bourgeoisie.
    const qA = land > 0 ? Math.min(1, s[o + ARI] / (land * Math.max(1e-9, P.MU[3]))) : 0, qB = s[o + WOR] > 0 ? Math.min(1, s[o + BOU] / (s[o + WOR] * Math.max(1e-9, this.mu(c, 5)))) : 0;
    for (const k of [HER, FIS, FAR, MIN]) tech += s[o + k] * (qA * w(ARI) + (1 - qA) * sf * w(k));
    tech += s[o + WOR] * (qB * w(BOU) + (1 - qB) * sf * w(WOR));
    const learn = P.R_CL * (s[o + CLE] * w(CLE) + s[o + OFF] * w(OFF));   // the learned, the church's and the state's (leisure and the library: R_CL a lay mind's)
    out[0] = tech * n; out[1] = learn * n;
    return out;
  }
}
