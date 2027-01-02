// Classes (batch 3a; docs/MODEL.md, docs/ROADMAP.md): who takes, beside who people are and whom they
// deliver to. Marks: the whole is synthesis and its values speculation; the sources from memory.
//
// Each way of life's people (src/engine/peoples.js, W) are commoners and an elite, the elite named by
// the claim it lives on (a9's axis, orthogonal to the way): the herders' nobility on the herds'
// increase, the fishers' chiefs on the catch, the farmers' aristocracy on the land's rent, and in the
// cities those who hold capital, merchants on the food the city takes in and, with industry, the
// bourgeoisie on capital's share of the place's goods (later the owners of compute and robots).
// Foragers hold no storable surplus, so no elite (Boehm's reverse dominance; Mattison and others on
// inequality's origins). Office is each state's own elite (a9): a stock in the polity table, spread
// across its places by where its take is gathered. The clergy is the one elite named by a belief (the estates'
// leg 1), one per place.
//
// The agrarian economy is a capacity (People.capAt: the people its food keeps), and its people settle
// where food a person is one, so a claim sets how many elite livelihoods it supports. The economy reads
// the classes (batch 3f): the land elites' take (rent and tax alike) is spent in the towns, so a farming
// place's cities are U_SPEND of it (Cantillon's landlords; People.places), the elite's minds count
// R_ELITE-fold and lean to learning as the cities' do (People.step), capital's class saves S_CAP of its
// income and the rest S_WAGE (People.regional). Beside that, stress, and famine's split.
//
//   claims      each way's output, its food by source (People.wol: foraging, herding, the sea's, the
//               fields' as their people work them, People.feed's `gF`: a lord whose peasants died
//               collects less), the city's what it takes in (People.imp) and, with industry, the place's
//               goods: a share θ_w of it the elite's, θ_w = TH_W × 1/(1 + exit/(X_EXIT (1 + K_COER h))),
//               exit the spare room among the place's land neighbours (Polities.ex) and h its states'
//               hold. Domar's hypothesis (1970): free land, free peasants and idle landlords can't all
//               three stand, so open land keeps the take low unless a state backs the landlords
//               (serfdom). K_COER falls as schooling and the media spread (batch 4b, Polities.coer: abolition). The city's elite takes TH_W of its food and capital's share of its goods (ALPHA,
//               and AI's work besides: compute and robots are capital, so their owners take what AI's work
//               earns; People.regional's kCap).
//               Where a state administers the place (its fiscal capacity κ, src/engine/polities.js), K_RENT
//               of the land elites' rent is its tax instead (centralization); its vassals keep theirs. The rent
//               and capital's share × (1 − red), the beliefs' claims (the estates' leg 4, src/engine/beliefs.js
//               `clergy`): alms and the state's transfers where an egalitarian pole is held, rank sanctioned where
//               a hierarchical one is; the organizer's μ is kept.
//   coordination (batch 3f; a9) the elite organizes: a way's output × (ε/μ)^μ ((1 − ε)/(1 − μ))^{1−μ} (Y = A E^μ
//               L^{1−μ} against its best, ε = μ; `coord`), μ what there is to organize (`mu`: near none for
//               herders and fishers, more for fields with works, most for cities and industry; Lucas's span of
//               control), so below μ labour is under-organized and past it the elite doesn't work; its claim is
//               the functional μ of the output beside the rent's θ of the rest. War's toll culls it with the
//               works (src/engine/polities.js).
//   positions   the livelihoods a claim keeps: claim/(C_E ȳ), an elite living at C_E times the income ȳ a person
//               its place is used to, the mean over T_STD years (status is relative, so the elite's share holds as
//               incomes grow, and remembered, so a bad era leaves more elites than places and a good one fewer:
//               relative deprivation, the estates' leg 1). Office is the sword (the estates' leg 2), the
//               military establishment: its positions its share of the state's revenue over C_E × the state's
//               mean, the revenue the food its places deliver to its capitals (People.foodshed's national
//               share: tax where it administers, its vassals' tribute where it doesn't), with industry N_TAX of
//               their goods, and a herders' state's tribute from the settled; its share SW0 in peace and all
//               of it under war's full pressure (its borders' parity, as κ's: Tilly), the rest the pen's, its
//               clerks counted at their positions. The pen's pool is the literate the state can hire (its
//               `lit`, κ's floor in Polities): its places' clergy, its rulers' faith's wholly and the rest's
//               at F_PEN (a conqueror borrows its subjects' pen), and the lay who read (Beliefs.lay).
//   numbers     each way's elite share ε of its people, d ε/dt = (δ − K_CULL ψ) ε − μ (ε − p), p the
//               positions' share of the way's people, μ = 1/T_DOWN above it (elites past their positions
//               fall back over a generation and more) and 1/T_UP below (positions empty fill fast),
//               stepped exactly on each side of p (linear in ε). δ is the elites' growth past the
//               commoners': the cell's deaths past its well-fed floor (demography's density and famine
//               deaths, which the well-fed escape: Clark's survival of the richest, ~2%/yr at the
//               Malthusian ceiling), so famine falls on the commoners and raises the elite's share
//               (Sen's entitlements). Office the same, in people, its δ and ψ its places'.
//   the clergy  (the estates' leg 1; a9's estate) one per place, reading the beliefs held there (src/engine/beliefs.js
//               `clergy`): a tithe τ of the ways' own output (TITHE × (1 + K_TS × each belief's strictness) by its
//               share, the folk religion's at its own forms), paid out of every claim (each × 1 − τ) and what the
//               people keep (immiseration reads y (1 − τ) against Y_COMF net of the folk religion's tithe); its
//               positions τ × the output over C_CL × the income the place is used to. A married clergy (the household
//               pole) grows as the lay elites do, a caste; a celibate one (the cloister) has no births of its own and
//               fills its empty places first from the lay elites past theirs (younger sons), at the rate positions
//               fill, so it takes in their surplus until it is full, and past its places its own overproduction adds
//               to stress (the elites pooled: EMP counts lay, office and clergy over their positions together).
//               Its minds lean to learning (People.step, R_CL), its stores past the folk religion's widen the
//               place's (People.reserve, G_CL), its sanction slows its state's loss of cohesion (Polities, K_SANC).
//   stress      ψ = (1 − e^{−MMP/M0}) (1 − e^{−EMP/E0}) (1 + K_SFD SFD), soft in each: immiseration MMP
//               = ln⁺(Y_COMF/y) + K_FAM × famine, y the place's food and goods a person and famine its
//               deaths' rate; the elites' overproduction EMP = ln⁺ of the place's elite (its ways' and its
//               share of its state's sword and pen) over their positions; the state's fiscal strain SFD = ln⁺
//               of its sword over the sword's positions, an unpaid army (a peace after a long war, a revenue
//               lost: Flanders' mutinies, the janissaries') (Goldstone's political stress indicator; Turchin and
//               Nefedov's secular cycles). It speeds the place's loss of cohesion (Polities, D_PSI ψ),
//               and internal war kills W_IW ψ of its people a year and breaks W_IWW ψ of its works, where
//               no border moves, and culls the elites (K_CULL ψ), which resets the cycle. Where the dial
//               resolves the year, a bad harvest is a famine where it falls (People.realYears), and so a
//               revolt there.
import { WAYS, CITY } from './peoples.js';
import { KP } from './polities.js';
import { fastExpNeg } from './fastmath.js';

/**
 * Coordination's output (batch 3f; a9): Y = A E^μ L^{1−μ} with E the elite's share ε of a way's people and
 * L the rest, against its best (ε = μ): (ε/μ)^μ ((1 − ε)/(1 − μ))^{1−μ}, ε no lower than S0 μ (the people
 * organize themselves a little: households, villages, guilds).
 */
export function coord(e, mu, s0) {
  if (!(mu > 0)) return 1;
  const x = Math.max(e, s0 * mu);
  return Math.exp(mu * Math.log(x / mu) + (1 - mu) * Math.log((1 - x) / (1 - mu)));
}

/** One elite share's exact step over h: dε/dt = (g − μ) ε + μ p, μ by ε's side of p, crossing p once at most. */
export function eliteStep(e, p, g, mUp, mDown, h, eMax = 0.5) {
  const run = (x, m, t) => {
    const a = g - m;
    if (Math.abs(a) < 1e-12) return x + m * p * t;
    const s = -m * p / a;
    return s + (x - s) * Math.exp(Math.max(-50, Math.min(50, a * t)));
  };
  const m = e > p ? mDown : mUp;
  let x = run(e, m, h);
  if ((e - p) * (x - p) < 0) {
    // Crossed p: the time to it on this side, then the other side's law from p for the rest.
    const a = g - m, s = Math.abs(a) < 1e-12 ? null : -m * p / a;
    const tc = s === null ? (p - e) / (m * p || 1e-30) : Math.log((p - s) / (e - s)) / a;
    x = Number.isFinite(tc) && tc > 0 && tc < h ? run(p, e > p ? mUp : mDown, h - tc) : p;
  }
  return Math.min(eMax, Math.max(0, x));
}

export class Classes {
  /** For a People `pp` (src/engine/people.js). */
  constructor(pp) {
    this.pp = pp;
    const nL = pp.nL;
    this.e = new Float64Array(WAYS * nL);     // each way's elite share of its people
    this.pos = new Float64Array(WAYS * nL);   // its positions (people)
    this.claim = new Float64Array(WAYS * nL); // its claim (sy/yr)
    this.psi = new Float64Array(nL);          // stress
    this.take = new Float64Array(nL);         // the land elites' take of the place's food, rent and tax alike (People.places: Cantillon's cities)
    this.eP = new Float64Array(nL);           // the elite's share of the place's people (People.step: ideas by class)
    this.fC = new Float64Array(WAYS * nL).fill(1);   // coordination: each way's output as its elite organizes it (People.capAt, People.regional)
    this.mmp = new Float64Array(nL); this.emp = new Float64Array(nL);
    this.rev = new Float64Array(nL);          // what the place's states take from it (sy/yr)
    this.z = new Float64Array(nL);            // the clergy's share of the place's people (the estates' leg 1)
    this.posC = new Float64Array(nL);         // its positions (people)
    this.tithe = new Float64Array(nL);        // its claim, the tithe (sy/yr)
    this.yR = new Float64Array(nL);           // the income a person the place is used to (its mean over T_STD years: what positions are measured against)
    this.dAcc = new Float64Array(nL); this.fAcc = new Float64Array(nL); this.tAcc = 0;   // the elites' growth past the commoners' and famine's rate, time-summed since the last step (People.step)
  }

  /**
   * What there is to organize at place c in way w (coordination, batch 3f; a9; speculation): μ, the elite's
   * functional share of the way's output (Lucas's span of control, from memory): MU's, the fields' × (1 +
   * K_MU × the land's works there, its canals' and terraces' share), the cities' toward MU_IND with industry.
   */
  mu(c, w) {
    const pp = this.pp, P = pp.P;
    if (w === 3) { const H = pp.H; return P.MU[3] * (1 + P.K_MU * Math.min(1, H.irrQ[c] * pp.built(c, 'C') + H.terrPot[c] * pp.built(c, 'T'))); }
    if (w === CITY) return P.MU[CITY] + (P.MU_IND - P.MU[CITY]) * pp.ind[c];
    return P.MU[w];
  }

  /** People.step's per-cell rates over its step: deaths past the well-fed floor, and famine's. */
  accrue(c, dEx, famine, dt) { this.dAcc[c] += dEx * dt; this.fAcc[c] += famine * dt; }

  /** Over a states' step (Polities.advance, before cohesion reads ψ): claims, positions, stress, numbers, internal war. */
  advance(dt) {
    const pp = this.pp, P = pp.P, nL = pp.nL, pol = pp.pol, ids = pp.ids, W = ids.W, T = ids.T, N = pp.Ntot;
    const K = pp.K, goods = pp.goods, wol = pp.wol, imp = pp.imp, e = this.e, pos = this.pos, claim = this.claim, list = pol.list;
    const tA = Math.max(this.tAcc, 1e-9), TH = P.TH_W;
    // The clergy's books (src/engine/beliefs.js `clergy`): the tithe's rate by place, the cloister's share, the sanction.
    const bel = pp.beliefs;
    if (bel) bel.clergy();
    const tau = bel ? bel.tau : null, clo = bel ? bel.clo : null, tauF = bel ? bel.tauF : 0, read = bel ? bel.read : null, own = bel ? bel.own : null, red = bel ? bel.red : null;
    // The sword's share of each state's revenue (the estates' leg 2; Tilly): SW0 in peace, all of it under war's full
    // pressure (its borders' parity, as κ's, last step's), the rest the pen's. The pressure is its mean over a
    // generation of wars, T_SW: step to step it swings, and a sword paid by it lagged into strain.
    const kSw = 1 - fastExpNeg(dt / P.T_SW);
    for (const k of pol.live) { const q = list[k], w = q.ra > 0 ? Math.min(1, q.rb / q.ra) : 0; q.wm = q.wm === undefined ? w : q.wm + (w - q.wm) * kSw; q.sw = P.SW0 + (1 - P.SW0) * q.wm; }
    const z = this.z, posC = this.posC, tithe = this.tithe, yR = this.yR, kStd = 1 - fastExpNeg(dt / P.T_STD);
    // Office's revenue: each place's food sent to its states' capitals (People.foodshed: the national
    // share of its cities' food, by the share each holds, less the way's loss), and N_TAX of its goods.
    for (const k of pol.live) { const q = list[k]; q.rev = 0; q.yN = 0; q.yY = 0; q.dN = 0; q.dD = 0; q.pN = 0; q.pS = 0; q.lL = 0; }
    // The fields as their people work them (People.feed): the food sent and the claims on the fields are the worked output's.
    const rev = this.rev, u = pp.uSent, dP = pp.dlvP, kP = pp.kP, Kown = pp.Kown, fed = pp.fedR, work = fed ? pp.work : null, gF = fed ? pp.gF : null, Kr = fed ? pp.Kr : K;
    rev.fill(0);
    const take = this.takeBuf || (this.takeBuf = new Float64Array(nL * KP));   // each place's revenue to its KP states (by slot)
    take.fill(0);
    for (let c = 0; c < nL; c++) {
      if (!(N[c] > 0)) continue;
      const sent = u ? u[c] * Kown[c] * (work ? work[c] : 1) : 0;
      for (let j = 0; j < KP; j++) {
        const k = pol.id[KP * c + j];
        if (k < 0) break;
        let r = 0;
        if (u && dP && kP) for (let i = 0; i < KP; i++) if (kP[KP * c + i] === k) r += sent * dP[KP * c + i];
        if (pp.econ.on && pol.d[c] > 0) r += P.N_TAX * pol.take(k) * goods[c] * Math.min(1, pol.s[KP * c + j] / pol.d[c]);
        take[KP * c + j] = r; rev[c] += r; list[k].rev += r;
      }
      // A herders' state's tribute from the place (People.foodshed), to its office alone.
      const kt = pp.tribKk ? pp.tribKk[c] : -1;
      if (kt >= 0 && u && list[kt].died === null) { const r = sent * pp.tribP[c]; rev[c] += r; list[kt].rev += r; }
    }
    // Each place: its ways' claims and positions, its income a person, its stress.
    const psi = this.psi, mmp = this.mmp, emp = this.emp;
    const polId = pol.id, polS = pol.s, polD = pol.d, polEx = pol.ex, polNat = pol.nat, polNorm1 = 1 - (pol.norm || 0), hasCoer = !!pol.coer;
    const invM0 = 1 / P.M0, invE0 = 1 / P.E0;
    for (let c = 0; c < nL; c++) {
      const n = N[c], t = T[c], o = WAYS * c;
      if (!(n > 0) || !(t > 0)) { psi[c] = 0; mmp[c] = 0; emp[c] = 0; this.take[c] = 0; this.eP[c] = 0; z[c] = 0; posC[c] = 0; tithe[c] = 0; yR[c] = 0; for (let w = 0; w < WAYS; w++) { e[o + w] = 0; pos[o + w] = 0; claim[o + w] = 0; } continue; }
      const y = (Kr[c] + goods[c]) / n, g3 = gF ? gF[c] : 1;
      // The income its people are used to, and the tithe's rate: every claim pays it, as do the people.
      const yr = yR[c] > 0 ? yR[c] + (y - yR[c]) * kStd : y, yp = Math.max(yr, 1e-6), tc = tau ? tau[c] : 0, kept = 1 - tc;
      yR[c] = yr;
      const dc = polD[c], invDc = dc > 0 ? 1 / dc : 0, pc = KP * c;
      let h = 0, dr = 0, chNat = 0;
      if (dc > 0) {
        for (let j = 0; j < KP; j++) {
          const k = polId[pc + j];
          if (k < 0) break;
          const sh = polS[pc + j], shD = sh * invDc < 1 ? sh * invDc : 1;
          h += sh;
          const q = list[k];
          dr += shD * (q.kap ?? 1);
          if (hasCoer && polNat) chNat += shD * (polNat[q.cap] || 0);
        }
        if (h > 1) h = 1;
      }
      const coerC = hasCoer ? P.K_COER * (1 - (polNat ? (polNat[c] || 0) : 0)) * (1 - (chNat < 1 ? chNat : 1)) * polNorm1 : P.K_COER;
      const tk = 1 / (1 + (polEx ? polEx[c] : 0) / (P.X_EXIT * (1 + coerC * h)));
      const rent = 1 - P.K_RENT * (dr < 1 ? dr : 1), rq = 1 - (red ? red[c] : 0);
      let E = 0, Pw = 0;
      const food = wol[o] + wol[o + 1] + wol[o + 2] + wol[o + 3] * g3;
      this.take[c] = food > 0 ? TH[3] * tk * rq * wol[o + 3] * g3 / food : 0;
      for (let w = 1; w < WAYS; w++) {
        // (The claims' redistribution, the estates' leg 4: the rent and capital's share × 1 − red, the organizer's μ kept.)
        const out = w === CITY ? (imp ? imp[c] : 0) : w === 3 ? wol[o + 3] * g3 : wol[o + w], mu = this.mu(c, w);
        const cl = ((mu + TH[w] * tk * (w === CITY ? 1 : rent) * (1 - mu) * rq) * out + (w === CITY && pp.econ.on ? (pp.kCap ? pp.kCap[c] : P.ALPHA) * goods[c] * rq : 0)) * kept;
        claim[o + w] = cl; pos[o + w] = cl / (P.C_E * yp);
        const nw = n * W[o + w] / t;
        E += e[o + w] * nw; Pw += pos[o + w];
      }
      // Its share of its states' office, by the revenue it sends each.
      // The clergy: the tithe of the ways' own output (the herds', the catch, the fields' as worked, the goods; foragers
      // store nothing), its positions at C_CL × the income the place is used to.
      const tcl = tc * (wol[o + 1] + wol[o + 2] + wol[o + 3] * g3 + (pp.econ.on ? goods[c] : 0));
      tithe[c] = tcl; posC[c] = tcl / (P.C_CL * yp);
      let Eo = 0, Po = 0, sfd = 0;
      for (let j = 0; j < KP; j++) {
        const k = polId[pc + j];
        if (k < 0) break;
        const q = list[k], f = q.rev > 0 ? take[pc + j] / q.rev : 0;
        Eo += f * ((q.O || 0) + (q.posQ || 0)); Po += f * ((q.pos || 0) + (q.posQ || 0));
        const sh = dc > 0 ? polS[pc + j] * invDc : 0;
        // (Positions held at least a millionth of the office: a state whose revenue had all but gone, its
        // positions a denormal, overflowed the ratio, and the infinite stress made its places' cohesion NaN.)
        if (q.pos > 0 && q.O > q.pos) sfd += sh * Math.log(q.O / Math.max(q.pos, 1e-6 * q.O));
      }
      this.eP[c] = E / n;
      const fam = this.fAcc[c] / tA;
      // (Immiseration reads what the people keep past the tithe, against Y_COMF net of the folk religion's: a place
      // tithing as its folk priests did reads as before, a strict church's costs more.)
      mmp[c] = Math.max(0, Math.log(P.Y_COMF * (1 - tauF) / Math.max(y * kept, 1e-6))) + P.K_FAM * fam;
      const Ec = z[c] * n, Pc = posC[c];
      emp[c] = Pw + Po + Pc > 0 ? Math.max(0, Math.log((E + Eo + Ec) / (Pw + Po + Pc))) : 0;
      psi[c] = (1 - fastExpNeg(mmp[c] * invM0)) * (1 - fastExpNeg(emp[c] * invE0)) * (1 + P.K_SFD * sfd);
      // The states' means over the people they hold: income, the elites' growth, stress, and the pen: the literate a
      // state can hire, its clergy (its rulers' faith's wholly, the rest's at F_PEN) and the lay who read.
      const dEx = this.dAcc[c] / tA, zc = z[c], oc = own ? own[c] : 1, pen = zc * (oc + P.F_PEN * (1 - oc)) + (1 - zc) * (read ? read[c] : 0);
      for (let j = 0; j < KP; j++) {
        const k = polId[pc + j];
        if (k < 0) break;
        const q = list[k], m = polS[pc + j] * n;
        q.yN += m; q.yY += m * yr; q.dN += m; q.dD += m * dEx; q.pN += m; q.pS += m * psi[c];
        q.lL += m * pen;
      }
    }
    // The elites' numbers, each way's share stepped exactly over the step (in steps of at most H_CLS years).
    const nsub = Math.max(1, Math.ceil(dt / P.H_CLS)), hh = dt / nsub, mU = 1 / P.T_UP, mD = 1 / P.T_DOWN;
    const cZero1 = coord(0, P.MU[1], P.S0_MU), cZero2 = coord(0, P.MU[2], P.S0_MU);
    const fC = this.fC, s0mu = P.S0_MU, sur = [0, 0, 0, 0, 0];
    for (let c = 0; c < nL; c++) {
      const n = N[c], t = T[c], o = WAYS * c;
      if (!(n > 0) || !(t > 0)) continue;
      const dEx = this.dAcc[c] / tA, g = dEx - P.K_CULL * psi[c], invT = n / t;
      // The valve: a cloistered clergy fills its empty places first from the lay elites past theirs (younger sons), at
      // the rate positions fill, so the lay surplus it takes in leaves their overproduction; then each steps.
      const pC = Math.min(0.5, posC[c] / n), cc = clo ? clo[c] : 0;
      let S = 0;
      for (let w = 1; w < WAYS; w++) {
        const nw = W[o + w] * invT;
        sur[w] = nw > 1e-9 ? Math.max(0, e[o + w] - Math.min(0.5, pos[o + w] / nw)) * nw : 0; S += sur[w];
      }
      const V = Math.max(0, pC - z[c]) * n;
      if (cc > 0 && S > 0 && V > 0) {
        const m = cc * Math.min(S, V) * (1 - fastExpNeg(dt * mU));
        for (let w = 1; w < WAYS; w++) if (sur[w] > 0) e[o + w] -= m * sur[w] / S / (W[o + w] * invT);
        z[c] += m / n;
      }
      for (let w = 1; w < WAYS; w++) {
        const nw = W[o + w] * invT;
        if (!(nw > 1e-9)) { e[o + w] = 0; continue; }
        const p = Math.min(0.5, pos[o + w] / nw);
        let x = e[o + w];
        for (let s = 0; s < nsub; s++) x = eliteStep(x, p, g, mU, mD, hh);
        e[o + w] = x;
      }
      // The clergy: a married one's own births past the commoners' as the lay elites' (a caste), a celibate one's none.
      { const gc = (1 - cc) * dEx - P.K_CULL * psi[c]; let x = z[c]; for (let s = 0; s < nsub; s++) x = eliteStep(x, pC, gc, mU, mD, hh); z[c] = x; }
      fC[o + 1] = e[o + 1] <= s0mu * P.MU[1] ? cZero1 : coord(e[o + 1], P.MU[1], s0mu);
      fC[o + 2] = e[o + 2] <= s0mu * P.MU[2] ? cZero2 : coord(e[o + 2], P.MU[2], s0mu);
      fC[o + 3] = coord(e[o + 3], this.mu(c, 3), s0mu);
      fC[o + 4] = coord(e[o + 4], this.mu(c, 4), s0mu);
    }
    // The sword (office, the estates' leg 2): each state's, in people, by the same law at its places' means, its
    // positions its share of the revenue over C_E × the income its people are used to; filled at them when founded.
    // The pen's positions the rest, counted filled. The pen's literate share of the state's people (κ's floor).
    for (const k of pol.live) {
      const q = list[k], ym = q.yN > 0 ? q.yY / q.yN : 1, sw = q.sw ?? 1;
      q.pos = sw * q.rev / (P.C_E * Math.max(ym, 1e-6)); q.posQ = (1 - sw) * q.rev / (P.C_E * Math.max(ym, 1e-6));
      q.lit = q.yN > 0 ? q.lL / q.yN : 0;
      if (q.O === undefined) { q.O = q.pos; continue; }
      const g = (q.dN > 0 ? q.dD / q.dN : 0) - P.K_CULL * (q.pN > 0 ? q.pS / q.pN : 0);
      const n = Math.max(q.N, 1);
      let x = q.O / n;
      for (let s = 0; s < nsub; s++) x = eliteStep(x, q.pos / n, g, mU, mD, hh);
      q.O = x * n;
    }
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
    this.dAcc.fill(0); this.fAcc.fill(0); this.tAcc = 0;
  }

  /** The elite's share of a place's people (all its ways), and of its income (its claims' share of its food and goods). */
  shares(c) {
    const pp = this.pp, n = pp.Ntot[c], t = pp.ids.T[c], o = WAYS * c, W = pp.ids.W;
    if (!(n > 0) || !(t > 0)) return { people: 0, income: 0 };
    let E = 0, cl = 0;
    const Kc = pp.fedR ? pp.Kr[c] : pp.K[c];
    for (let w = 1; w < WAYS; w++) { E += this.e[o + w] * n * W[o + w] / t; cl += Math.min(this.claim[o + w], this.e[o + w] * n * W[o + w] / t * this.pp.P.C_E * (Kc + pp.goods[c]) / n); }
    const Y = Kc + pp.goods[c];
    return { people: E / n, income: Y > 0 ? Math.min(1, cl / Y) : 0 };
  }
}
