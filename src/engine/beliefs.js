// Beliefs (Faiths, legs 1–3; docs/MODEL.md, docs/ROADMAP.md *Faiths*): faiths and, later, ideologies, as shares of
// each place's people, the discrete counterpart to identity (src/engine/peoples.js), which drifts smoothly. Marks:
// the whole is synthesis and its values speculation; the sources from memory.
//
// Read back through affinity (`affinity`, `aff`, `toRulers`, `ovPlaces`: identity's likeness mixed with the beliefs'
// overlap by their versions' likeness, one kernel with two inputs, so before any founded faith it is identity's alone):
// the metaethnic frontier and a state's core, the kin's welcome and the schooled's resistance (src/engine/polities.js),
// trust in balancing (co-believers at court combine less against one another), co-religionists' trade (the larger of
// the two likenesses, src/engine/routes.js), learning's copying among those who share a canon and its keeping where a
// canon and a cloister are held (src/engine/people.js).
//
//   shares      each place keeps its KB largest founded beliefs (id, share, and its own version of their forms:
//               `polities.js`'s shape, neon's), the rest its folk religion, which is the culture itself: religion
//               begins as culture and breaks off from it. Lineages are an unbounded list, each with its parents,
//               so descent is a DAG (Sikhism's kind); a fixed table like the pathogens' would fill and starve them.
//   forms       symmetric axes (a9), each a number x in [−1, 1] read at both poles, the first named +1: universal ↔
//               ethnic, mission ↔ quiet, establishment ↔ dissent (what spread reads), central ↔ dispersed, canon ↔
//               revelation, end near ↔ world long (what versions read), strict ↔ lax, household ↔ cloister, faith ↔
//               secular (what the read-backs read), egalitarian ↔ hierarchical (claims, the estates' leg 4). An angle
//               seen through cos θ (neon: the angle itself would cover each value twice). The folk religion sits at a
//               corner (FOLK: ethnic, quiet, held with the local elites, dispersed, oral, cyclical, lax, household,
//               faith, the elites' rank), and founded faiths leave it.
//   read twice  (the estates' leg 4; a9) spread and versions read the forms alike at every point on faith ↔ secular;
//               what a belief's content acts on is its faith reading weighed y⁺ and its secular reading y⁻, so an
//               ideology is a belief born secular and a faith gone secular acts as one (Löwith's carryover as a
//               mechanism). The secular readings: the centre a plan against the market (`plan`: techniques copied
//               faster and found more slowly, People.knowledge, paying where copying leads a place's growth:
//               Gerschenkron's, from memory); the ethnic pole nationalism, the universal internationalism (`intl`:
//               the race's closure); the cloister the cadre, the party and the academy (the clergy's books read it
//               already: a strict, cloistered secular belief's tithe is its dues, its clergy recruited from the
//               surplus elites); claims by the clergy's alms toward faith and the state's capacity toward secular
//               (`red`). Each is measured against the folk religion's own, so a place as its folk priests kept it
//               reads as before.
//   births      founded beliefs, only where learning is written (z_L ≥ Z_ID0), ramping up over B_WWR past it
//               (a soft gate's tail had founded the first ~600 yr early), at a hazard B_H0 a million people a year ×
//               (1 + B_CRIS shock + B_MEET meeting) × (1 + B_URB × the city's share): crisis, unlike peoples or
//               beliefs meeting, the Axial Age's affluence as the cities' (Baumard and others 2015). Its founders
//               max(B_N0, B_FC × its city's people), at most B_SHARE of the place; its forms drawn B_SIG on the angle
//               about the place's (the folk corner and its beliefs by share), its parents the founded ones holding
//               B_PAR there or more. Most die at once. Ideologies (the estates' leg 3) at the same hazard among the
//               schooled (Polities.nat) the media reach (1 − e^{−(ℓ/L_WORLD)²}, identity's reach ℓ), each born about
//               the secular corner on the faith form and about the place's beliefs on the rest, so its forebears'
//               forms carry over (Löwith's secularized eschatology, from memory); nothing else marks them.
//   conversion  a replicator within each place (neon: a conformist mean would wall off a new faith), each belief's
//               fitness a year −K_MIS m⁺ + K_ETH e⁻ (a − ½) − (K_SH x_e + K_REV x_k)(shock − the world's mean, the
//               canon's mean only where people write) + κh (K_EST e⁺ [the rulers'] − K_SUP (d⁻ + m⁺)/2 [another's]),
//               with the poles p⁺ = (1 + x)/2, p⁻ = (1 − x)/2 and a the belief's likeness to the place's people (its
//               holders' mean identity against the place's, as `Peoples.sim`): mission costs a clergy's labour, the
//               ethnic pole holds its own, a shock past the usual discredits the established and the canonical
//               (dissent and revelation renewed) and calm pays them back, a state's rule lifts its own established
//               belief and presses dissenters and others' missionaries. Leg 3's: faith's insurance in proportion to
//               the risk of death there and to the strictness paid, over its rites' cost, y⁺ s⁺ (K_INS × deaths a
//               year − K_RITE), so a lax or secular belief neither costs nor insures (neon) and where life is secure
//               the secular pole pays by shedding the cost (Norris and Inglehart's existential security as a
//               mechanism); the household pole's births against its place's (K_HH: differential fertility, neon's);
//               the cloister's labour lightening mission's cost (R_CLO); the secular pole's leverage on what industry
//               makes large, y⁻ K_LEV × the industrial share (mass parties, unions, the press: the estates' leg 3), so
//               ideologies win where life is secure and industrial and faiths hold where it isn't. Leg 4's: stress
//               past the place's usual pays the egalitarian pole and calm the hierarchical, K_Q x_q (ψ − ψ̄_T_PSI)
//               (the jubilee, the Taiping, 1917; order's sanction of rank); in an industrial economy the plan pays where
//               copying leads a place's techniques' growth and the market where its own ideas do, y⁻ x_c K_PM i (2χ − 1),
//               i the industrial share. Exact over a step:
//               s ∝ s e^{f h}.
//   spread      contact: each person takes belief j at rate λ_j = R_SPR (s_j + W_OUT o_j m_j A_j z_j c_j), o_j its
//               exposure from outside (its mean share among the land neighbours, and × B_K0 + (1 − B_K0) k⁺ its
//               market's at W_MKT and its trade partners' at W_RT: a written faith travels with merchants as far as it
//               has a canon; the folk religion among the neighbours only), m_j = B_M0 + (1 − B_M0) m⁺ (missionaries),
//               A_j = u⁺ + (1 − u⁺) a (a universal belief is taken by anyone, an ethnic one by those like its holders),
//               z_j = 1 + Z_END n⁺ (the end near's zeal), c_j = B_C0 + (1 − B_C0) c⁺ (a seat sends its missions),
//               and strictness: its holders kept × (1 + R_STR x_s/2), converts drawn × (1 − R_STR x_s/2) (Iannaccone's
//               club keeps its own; a lax faith asks little of a convert); exact, s_j → λ_j/Λ + (s_j − λ_j/Λ) e^{−Λh}. A newcomer arrives in its neighbours' version. Migrants
//               carry their shares and versions (`carry`, `send`: Peoples'), so settlers bring their faith. The press
//               (the estates' leg 3): a belief's share of the schooled the media reach, × its versions' secular pole,
//               joins the outside exposure wherever the media reach the schooled, × their span there.
//   states      a state pulls what it holds toward its rulers' belief (`rulers`: a new state's is its capital's
//               largest founded one if that outweighs the folk religion there; a written faith at court wins it at
//               B_CONV × its share at the capital a year while few hold it, or at B_CONV × the sanction its clergy
//               could give them, the share of their people holding it by its established pole: the estates' leg 1,
//               conquerors taking their subjects' faith): each other belief's holders take it at
//               P_STATE × κ × the share held × the rulers' e⁺ m⁺ A × the holders' resistance (1 − R_ETH e⁻ a)
//               (1 − R_QUIET q⁻)(1 − R_DISP d⁻) (the ethnic pole's retention, a quiet belief left alone, a dispersed
//               one with no hierarchy to capture; the folk religion's 1 − R_FOLK), exact (Ashoka, Vladimir, cuius
//               regio). Converts take the court's version.
//   the clergy  (the estates' leg 1, `clergy`, read by src/engine/classes.js) each place's tithe rate, TITHE × (1 + K_TS
//               x_s) by each belief's share (the folk religion's at its own forms), its clergy's cloistered share
//               ((1 − household)/2 by the tithe), and the sanction its main state's rulers draw there (the share holding
//               their founded faith × its established pole).
//   versions    (leg 2) every DT_VER years, each place's version of each belief (`versions`), its pulls exact together:
//               contact among its holders (R_VER × the land neighbours' shares × g(d) × the channel × attribution),
//               g(d) = e^{−d²/2D_VER²} over the forms' rms distance, so the pull d·g(d) falls past D_VER and a steep
//               gradient steepens into a front (Perona–Malik's instability: the stick-slip); the channel the learned's
//               until people read for themselves (`lay`: print, a share of the lay and a canon's dispersed holders,
//               then schooling), then the vernacular's, identity's likeness (who speak alike read alike; an ethnic belief's always); attribution after a shock toward
//               what the spared held (A_ATT × the revelation pole × how much worse this place was hit: The Sacred
//               Text's). The seat (K_SEAT × c⁺ × its reach by the routes, as a state's hold from there, never by the
//               media's × the learned channel × g: it runs through the clergy, so print breaks it along languages); a
//               state church (K_SVER × κh × e⁺ × g, toward the capital's, where the rulers hold the belief); crises
//               toward the end (K_END × the shock). Then the drift, a field over the land (identity's octaves, a fresh
//               field for each belief and form, V_WHITE of it each place's own), each form's angle walking V_SIG2 a
//               year × (1 − V_CAN k⁺): a canon steadies its versions. And selection on the version where both poles'
//               pay is fitness's (establishment, faith, claims, and the centre's secular reading): up its gradient at
//               G_SEL (1 − x²), so a persecuted sect
//               whose rulers take it becomes their church, and a faith's versions secularize where life grows secure,
//               its holders keeping the lineage as identity.
//   the seat    each belief's, a place (its birthplace), moving to its holders' largest place where rulers of another
//               founded belief take its city (`seats`); its own rulers holding it is caesaropapism, nothing typed.
//   dates       (`dates`) a belief whose holders lean to the end near sets one, failing at R_DATE × (2n̄⁺ − 1) a year,
//               the whole lineage at once (the Great Disappointment's kind): F_DATE n⁺² of each place's holders leave,
//               the rest reinterpret, their end moved D_DATE n⁺ of the way toward the world long (Festinger's).
//   schisms     (`schisms`) along the land: a belief's places joined where neighbours' versions lie within D_EDGE, so a
//               cline stays one region and a front, a state's border or a gap in its range parts them; a second
//               region of F_SCH of its holders whose mean version lies D_SCH from the first leaves as a daughter, the
//               seat's region keeping the name. Schisms fall along languages and borders without being made to.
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
export const NF = 10;                 // the forms read: universal ↔ ethnic, mission ↔ quiet, establishment ↔ dissent,
                                      // central ↔ dispersed, canon ↔ revelation, end near ↔ world long,
                                      // strict ↔ lax, household ↔ cloister, faith ↔ secular, egalitarian ↔ hierarchical
export const FU = 0, FM = 1, FE = 2, FC = 3, FK = 4, FN = 5, FS = 6, FH = 7, FY = 8, FQ = 9;
// The folk religion's forms: ethnic, quiet, held with the local elites, dispersed, oral, cyclical, lax, household, faith,
// and the local elites' rank.
export const FOLK = [-0.8, -0.8, 0.5, -0.8, -0.8, -0.8, -0.8, 0.8, 0.8, -0.5];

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
        // (A slot held at no share meeting migrants holding none was 0/0 in the mean: the version stays as it was.)
        const w0 = s[ob + j], w = w0 + add;
        if (w > 0) for (let e = 0; e < NF; e++) { const p = NF * (ob + j) + e; x[p] = (x[p] * w0 + x[NF * (oa + i) + e] * add) / w; }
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
    this.shocks();
    this.meanRisk(dt);
    this.meanPsi(dt);
    this.holders(li);
    const n = Math.max(1, Math.ceil(dt / P.H_BEL)), h = dt / n;
    this.rulers(dt);
    this.seats();
    for (let k = 0; k < n; k++) this.substep(h, li);
    // Versions, dates and schisms every DT_VER years (they move over generations, and the drift's field is dear).
    this.vOwed = (this.vOwed || 0) + dt;
    if (this.vOwed >= P.DT_VER) { const dv = this.vOwed; this.vOwed = 0; this.versions(dv, li); this.dates(dv, li); this.schisms(); }
    this.births(dt);
    this.tally();
    this.affinity();
    this.snapshot();
  }

  /** Each place's shock a year (`shock`), and the world's mean by people (what the canon ↔ revelation pay reads). */
  shocks() {
    const pp = this.pp, nL = pp.nL, N = pp.Ntot, sh = this.sh && this.sh.length === nL ? this.sh : (this.sh = new Float64Array(nL));
    let a = 0, b = 0;
    for (let c = 0; c < nL; c++) { sh[c] = N[c] > 0 ? this.shock(c) : 0; a += N[c] * sh[c]; b += N[c] > 0 ? N[c] : 0; }
    this.shBar = b > 0 ? a / b : 0;
  }
  /**
   * Place c's stress past its usual (Classes.psi against its mean over T_PSI, the claims' pay: a crisis, not a poor
   * place; across places the stress read persistently and drove every founded faith to the hierarchical pole), and
   * copying's lead in its techniques' growth, 2χ − 1, × its industrial share (the plan's: an industrial economy's to
   * coordinate; read before industry, the market's pay secularized the dispersed faiths by 1465).
   */
  dPsi(c) { const ps = this.pp.classes ? this.pp.classes.psi : null, u = this.psU; return ps && u ? ps[c] - u[c] : 0; }
  dCopy(c) { const chi = this.pp.chi, ind = this.pp.ind; return chi && ind ? ind[c] * (2 * chi[c] - 1) : 0; }
  meanPsi(dt) {
    const ps = this.pp.classes ? this.pp.classes.psi : null, nL = this.pp.nL;
    if (!ps) return;
    const first = !this.psU, u = this.psU || (this.psU = new Float64Array(nL)), a = 1 - Math.exp(-dt / this.pp.P.T_PSI);
    for (let c = 0; c < nL; c++) u[c] = first ? ps[c] : u[c] + (ps[c] - u[c]) * a;
  }

  /** The live lineages' positions (id → row), rebuilt each step. */
  index() {
    const li = new Map();
    this.live.forEach((k, r) => li.set(k, r));
    return li;
  }

  /**
   * Each live lineage's holders, their mean identity (circular, on identity's torus: what `like` reads), their mean
   * version (`x`: what spread and a state's pull read), and the place holding most of them where rulers of another
   * founded belief don't (`top`: where a displaced seat goes).
   */
  holders(li) {
    const pp = this.pp, ids = pp.ids, S = pp.P.TOR, tw = 2 * Math.PI / S, nL = pp.nL, R = this.live.length, A = 5 + NF;
    const acc = new Float64Array(A * R), vw = new Float64Array(R), id = this.id, s = this.s, T = this.T, x = this.x, top = new Int32Array(R).fill(-1), topW = new Float64Array(R);
    const pol = pp.pol, rb = this.rb;
    for (let c = 0; c < nL; c++) {
      if (!(T[c] > 0) || id[KB * c] < 0) continue;
      const a = this.lead(c);
      const cx = a >= 0 ? Math.cos(tw * ids.X[2 * a]) : 0, sx = a >= 0 ? Math.sin(tw * ids.X[2 * a]) : 0, cy = a >= 0 ? Math.cos(tw * ids.X[2 * a + 1]) : 0, sy = a >= 0 ? Math.sin(tw * ids.X[2 * a + 1]) : 0;
      const sk = pol && rb ? pol.owner(c) : -1, Rk = sk >= 0 ? (rb.get(sk) ?? -1) : -1;
      for (let j = 0; j < KB; j++) {
        const k = id[KB * c + j];
        if (k < 0) break;
        const r = li.get(k), w = s[KB * c + j] * T[c], o = A * r;
        if (a >= 0) { acc[o] += w; acc[o + 1] += w * cx; acc[o + 2] += w * sx; acc[o + 3] += w * cy; acc[o + 4] += w * sy; }
        vw[r] += w;
        for (let f = 0; f < NF; f++) acc[o + 5 + f] += w * x[NF * (KB * c + j) + f];
        if ((Rk < 0 || Rk === k) && w > topW[r]) { topW[r] = w; top[r] = c; }
      }
    }
    for (let r = 0; r < R; r++) {
      const q = this.list[this.live[r]], o = A * r;
      if (acc[o] > 0) q.X = [(Math.atan2(acc[o + 2], acc[o + 1]) / tw + S) % S, (Math.atan2(acc[o + 4], acc[o + 3]) / tw + S) % S];
      if (vw[r] > 0) for (let f = 0; f < NF; f++) q.x[f] = Math.max(-1, Math.min(1, acc[o + 5 + f] / vw[r]));
      q.top = top[r];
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
   * over dt its rulers take a founded belief at a hazard B_CONV × its weight (× 1 − their own's, where theirs is
   * founded), its weight the larger of its share at the capital (a written faith at court can win it while few hold
   * it: Constantine's, Vladimir's) and the sanction its clergy could give them, the share of their people holding it
   * by its established pole (the estates' leg 1: conquerors take their subjects' faith, the Ilkhans', from memory); one
   * firmly held keeps it, and a belief gone from the capital leaves its rulers the capital's largest.
   */
  rulers(dt) {
    const pp = this.pp, pol = pp.pol, P = pp.P, rb = this.rb || (this.rb = new Map()), r = this.rng, id = this.id, s = this.s, x = this.x;
    if (!pol || !pol.live) return rb;
    const alive = new Set(pol.live);
    for (const k of [...rb.keys()]) if (!alive.has(k)) rb.delete(k);
    // Each state's people (its main places') holding each founded belief, × its established pole there.
    const sw = new Map(), nS = new Map();
    if (dt > 0) for (let c = 0, N = pp.Ntot; c < pp.nL; c++) {
      if (!(N[c] > 0)) continue;
      const k = pol.owner(c);
      if (k < 0) continue;
      nS.set(k, (nS.get(k) || 0) + N[c]);
      const o = KB * c;
      if (id[o] < 0) continue;
      let m = sw.get(k);
      if (!m) sw.set(k, m = new Map());
      for (let j = 0; j < KB && id[o + j] >= 0; j++) m.set(id[o + j], (m.get(id[o + j]) || 0) + N[c] * s[o + j] * (1 + x[NF * (o + j) + FE]) / 2);
    }
    for (const k of pol.live) {
      const c = pol.list[k].cap, o = KB * c, fk = this.folk(c);
      let cur = rb.has(k) ? rb.get(k) : null;
      const sCur = cur === null ? -1 : cur < 0 ? fk : (this.slot(c, cur) >= 0 ? s[o + this.slot(c, cur)] : -1);
      const m = sw.get(k), n = nS.get(k) || 0, wOf = b => (m && n > 0 ? (m.get(b) || 0) / n : 0);
      // (A founded faith gone from the capital but sanctioned by the state's people is kept, as a camp's rulers keep theirs.)
      if (cur === null || !(sCur > 0 || (cur >= 0 && wOf(cur) > 0))) { cur = id[o] >= 0 && s[o] > fk ? id[o] : -1; rb.set(k, cur); continue; }
      if (!(dt > 0)) continue;
      const hold = cur < 0 ? 0 : Math.max(sCur, wOf(cur));
      // Each other founded belief at the capital, then the state's most sanctioning one: the first whose hazard fires.
      let fired = false;
      for (let j = 0; j < KB && !fired; j++) {
        const b = id[o + j];
        if (b < 0) break;
        if (b === cur) continue;
        if (r.uniform() < 1 - Math.exp(-P.B_CONV * Math.max(s[o + j], wOf(b)) * (1 - hold) * dt)) { rb.set(k, b); fired = true; }
      }
      if (fired || !m) continue;
      let bs = -1, ws = 0;
      for (const [b, v] of m) if (b !== cur && v > ws && this.slot(c, b) < 0) { ws = v; bs = b; }
      if (bs >= 0 && r.uniform() < 1 - Math.exp(-P.B_CONV * ws / n * (1 - hold) * dt)) rb.set(k, bs);
    }
    return rb;
  }

  /**
   * Each belief's seat (a place: its birthplace to begin with), kept across steps: a seat whose place no longer holds
   * its belief, or whose rulers hold another founded one, moves to its holders' largest place that rulers of another
   * don't hold (`top`; the Avignon kind and the Caliphate's moves, from memory). Its own rulers holding it is
   * caesaropapism, nothing typed: their state's pull on the seat's version is then the orthodoxy (`versions`).
   */
  seats() {
    const pol = this.pp.pol, rb = this.rb, list = this.list;
    for (const k of this.live) {
      const q = list[k];
      if (q.seat === undefined || q.seat === null) q.seat = q.c0;
      const c = q.seat, sk = pol && rb ? pol.owner(c) : -1, Rk = sk >= 0 ? (rb.get(sk) ?? -1) : -1;
      if (this.slot(c, k) >= 0 && (Rk < 0 || Rk === k)) continue;
      if (q.top >= 0 && q.top !== c) { q.seat = q.top; q.moves = (q.moves || 0) + 1; q.seatCost = null; }
    }
  }

  /**
   * The share of place c's lay people reading for themselves (the estates' leg 2): once print comes, σ((z_L − Z_READ)/
   * W_READ), L0 of them, and of the rest those holding a canonical, dispersed belief (Σ s k⁺ d⁻: every believer reads
   * the book, with no hierarchy to read it for them; Becker and Woessmann's Protestant literacy, from memory); once
   * schooled (Polities.nat), all of them.
   */
  lay(c) {
    const pp = this.pp, P = pp.P, id = this.id, s = this.s, x = this.x, o = KB * c, pr = 1 / (1 + Math.exp(-(pp.zl[c] - P.Z_READ) / P.W_READ));
    let rd = 0, f = 1;
    for (let j = 0; j < KB && id[o + j] >= 0; j++) { const p = NF * (o + j); rd += s[o + j] * (1 + x[p + FK]) / 2 * (1 - x[p + FC]) / 2; f -= s[o + j]; }
    if (f > 0) rd += f * (1 + FOLK[FK]) / 2 * (1 - FOLK[FC]) / 2;
    const m = pr * (P.L0 + (1 - P.L0) * Math.min(1, rd)), nt = pp.pol && pp.pol.nat ? pp.pol.nat[c] || 0 : 0;
    return m > nt ? m : nt;
  }

  /**
   * A seat's reach at place c, e^{−cost/L}: the routes' cost from the seat (its catchment's near it, else the seat to
   * its market, the markets' route, the market to the place: a state's, `Polities.capCost`), L a state's reach at the
   * seat's production (`Polities.reachAt`), so a seat's pull reaches as far as a state's hold would from there and
   * never by the media's. 1 without routes (a stand-in's).
   */
  reach(q, c) {
    const pp = this.pp, rt = pp.routes, pol = pp.pol;
    if (!rt || !rt.catch || !pol || !rt.marketOf) return 1;
    const a = q.seat;
    if (!q.seatCost || q.seatCost.ver !== this.ver) {
      const z = pp.zc[a], L = pol.reachAt(z), nu = pp.nav(z), sI = pp.ind[a], near = new Map(), { off, idx, cS, cI } = rt.catch;
      for (let e = off[a]; e < off[a + 1]; e++) near.set(idx[e], (1 - sI) * cS[e] + sI * cI[e]);
      q.seatCost = { ver: this.ver, L, nu, sI, near, m0: rt.marketOf[a], o0: rt.ownCost[rt.nodeOf[a]], xm: new Map() };
    }
    const sc = q.seatCost, nx = sc.near.get(c);
    let cost = nx;
    if (nx === undefined) {
      const m = rt.marketOf[c];
      let v = sc.xm.get(m);
      if (v === undefined) sc.xm.set(m, v = rt.between(sc.m0, m, sc.nu, sc.sI, sc.L));
      cost = sc.o0 + v + rt.ownCost[rt.nodeOf[c]];
    }
    return Math.exp(-cost / sc.L);
  }

  /**
   * Each place's versions over dt (leg 2), the pulls exact together, then the drift: each form relaxes toward the
   * weighted mean of what pulls it, at the pulls' summed rate. Contact among its holders (R_VER, the land neighbours
   * holding it, each by its share × g(d) × the channel × attribution): g(d) = e^{−d²/2D_VER²}, d the versions' distance
   * over the forms (rms), so the pull d·g(d) peaks at D_VER and a region parting past it parts whole (the stick-slip);
   * the channel the learned's (1) until its people read for themselves (`lay`), then the vernacular's, identity's
   * likeness (who speak alike read alike), an ethnic belief's always the vernacular's (its versions held close by one
   * tongue); attribution after a shock, 1 + A_ATT × the revelation pole × how much worse this place was hit than the
   * neighbour (toward what the spared held: The Sacred Text's). The seat (K_SEAT × the central pole × the seat's reach
   * × the learned channel: its pull runs through the clergy, so print breaks it along languages). A state church
   * (K_SVER × κh × the established pole, toward the capital's, where its rulers hold the belief). Crises toward the
   * end (K_END × the shock, on the end's form). Then the drift, a field over the land (identity's octaves, a fresh
   * field per belief and form): each form's angle walks V_SIG2 a year × (1 − V_CAN × the canon pole), read through cos.
   */
  versions(dt, li) {
    const pp = this.pp, P = pp.P, nL = pp.nL, E = pp.E, T = this.T, id = this.id, s = this.s, x = this.x, list = this.list, zl = pp.zl, ids = pp.ids, sh = this.sh;
    const R = this.live.length;
    if (!R) return;
    if (!sh || sh.length !== nL) { this.shocks(); return this.versions(dt, li); }
    const pol = pp.pol, rb = this.rb, x0 = this.x0 || (this.x0 = new Float64Array(x.length));
    x0.set(x);
    const seatAt = new Int32Array(R).fill(-1);
    for (let r = 0; r < R; r++) { const k = this.live[r], q = list[k]; if (q.seat >= 0) { const j = this.slot(q.seat, k); if (j >= 0) seatAt[r] = NF * (KB * q.seat + j); } }
    const oct = ids && ids.octaves ? ids.octaves() : null, gen = this.ver, rng = this.rng;
    if (oct) for (const o of oct) {
      if (!o.bst || o.bst.length < R * o.need) { o.bst = new Int32Array(R * o.need).fill(-1); o.beta = new Float64Array(R * o.need * NF); }
    }
    const wW = Math.sqrt(P.V_WHITE), wF = Math.sqrt(1 - P.V_WHITE), fo = oct ? 1 / Math.sqrt(oct.length) : 1, nz = new Float64Array(NF), acc = new Float64Array(NF);
    // Contact among the like-minded within D_VER; a seat's and a state church's authority over whoever still counts as a
    // co-believer, within affinity's D_AFF (at D_VER a region drifting 0.2 from its seat's version lost the pull and broke
    // away small: central faiths split 3× as often a holder-year as dispersed ones, the roadmap's sign reversed).
    const inv2D2 = 1 / (2 * P.D_VER * P.D_VER), invNF = 1 / NF, inv2A2 = 1 / (2 * P.D_AFF * P.D_AFF);
    for (let c = 0; c < nL; c++) {
      if (!(T[c] > 0) || id[KB * c] < 0) continue;
      const o = KB * c, ell = this.lay(c), lrn = 1 - ell, dQ = this.dPsi(c), dC = this.dCopy(c);
      const sk = pol && rb ? pol.owner(c) : -1, Rk = sk >= 0 ? (rb.get(sk) ?? -1) : -1;
      let kh = 0, cap = -1;
      if (sk >= 0) { kh = Math.min(1, (pol.list[sk].kap ?? 1) * pol.s[KP * c] / Math.max(pol.d[c], 1e-12)); cap = pol.list[sk].cap; }
      for (let j = 0; j < KB; j++) {
        const k = id[o + j];
        if (k < 0) break;
        const p = NF * (o + j), r = li.get(k), q = list[k], up = (1 + x0[p + FU]) / 2, rev = (1 - x0[p + FK]) / 2;
        // Contact among its holders.
        acc.fill(0);
        let wS = 0, nn = 0;
        for (let e = E.off[c]; e < E.off[c + 1]; e++) {
          if (E.hop[e]) continue;
          const d = E.nb[e];
          if (!(T[d] > 0)) continue;
          nn++;
          const jd = this.slot(d, k);
          if (jd < 0) continue;
          const pd = NF * (KB * d + jd);
          let d2 = 0;
          for (let f = 0; f < NF; f++) { const u = x0[p + f] - x0[pd + f]; d2 += u * u; }
          const sim = ids ? ids.sim(c, d) : 1, chan = up * (lrn + ell * sim) + (1 - up) * sim;
          const w = s[KB * d + jd] * Math.exp(-d2 * invNF * inv2D2) * chan * (1 + P.A_ATT * rev * Math.max(0, sh[c] - sh[d]));
          wS += w;
          for (let f = 0; f < NF; f++) acc[f] += w * x0[pd + f];
        }
        const rC = nn && wS > 0 ? P.R_VER * wS / nn : 0;
        // The seat, through the clergy.
        const ps = q.seat !== c ? seatAt[r] : -1, rS = ps >= 0 ? P.K_SEAT * (1 + x0[p + FC]) / 2 * this.reach(q, c) * lrn * this.gOf(x0, p, ps, inv2A2) : 0;
        // A state church.
        let pc = -1, rT = 0;
        if (Rk === k && cap !== c) { const jc = this.slot(cap, k); if (jc >= 0) { pc = NF * (KB * cap + jc); rT = P.K_SVER * kh * (1 + x0[p + FE]) / 2 * this.gOf(x0, p, pc, inv2A2); } }
        const rE = P.K_END * sh[c];
        for (let f = 0; f < NF; f++) {
          const re = f === FN ? rE : 0, rf = rC + rS + rT + re;
          if (!(rf > 0)) continue;
          const tg = ((rC > 0 ? rC * acc[f] / wS : 0) + (rS > 0 ? rS * x0[ps + f] : 0) + (rT > 0 ? rT * x0[pc + f] : 0) + re) / rf;
          x[p + f] = tg + (x0[p + f] - tg) * Math.exp(-rf * dt);
        }
        // Selection on the version (leg 3), where both poles' pay is fitness's: each such form up its gradient g at
        // G_SEL (1 − x²) g, exactly for a step's constant g (x = tanh(atanh x + G_SEL g dt)): a persecuted sect whose
        // rulers take it becomes their church, and where life grows secure a faith's versions secularize while its
        // holders keep the lineage as identity.
        const gE = -P.K_SH * (sh[c] - this.shBar) + kh * (Rk === k ? P.K_EST / 2 : P.K_SUP / 4);
        const gY = (1 + x[p + FS]) / 4 * (P.K_INS * this.risk(c) - P.K_RITE) - P.K_LEV * (pp.ind ? pp.ind[c] : 0) / 2 - x[p + FC] * P.K_PM * dC / 2;
        const gQ = P.K_Q * dQ, gC = (1 - x[p + FY]) / 2 * P.K_PM * dC;
        for (const [f, g] of [[FE, gE], [FY, gY], [FQ, gQ], [FC, gC]]) { const v = Math.max(-1 + 1e-9, Math.min(1 - 1e-9, x[p + f])); x[p + f] = Math.tanh(Math.atanh(v) + P.G_SEL * g * dt); }
        // The drift: the field at c for this belief (each octave's noise drawn where first needed), each form's angle.
        nz.fill(0);
        if (oct) {
          for (const ov of oct) {
            const bst = ov.bst, beta = ov.beta, base = r * ov.need;
            for (let t = ov.off[c]; t < ov.off[c + 1]; t++) {
              const cell = base + ov.idx[t], wq = ov.w[t];
              if (bst[cell] !== gen) { bst[cell] = gen; for (let f = 0; f < NF; f++) beta[NF * cell + f] = rng.normal(); }
              for (let f = 0; f < NF; f++) nz[f] += wq * beta[NF * cell + f];
            }
          }
          for (let f = 0; f < NF; f++) nz[f] *= fo;
          for (let f = 0; f < NF; f++) nz[f] = wF * nz[f] + wW * rng.normal();
        } else for (let f = 0; f < NF; f++) nz[f] = rng.normal();
        const amp = Math.sqrt(P.V_SIG2 * (1 - P.V_CAN * (1 + x[p + FK]) / 2) * dt);
        for (let f = 0; f < NF; f++) x[p + f] = Math.cos(Math.acos(Math.max(-1, Math.min(1, x[p + f]))) + amp * nz[f]);
      }
    }
  }

  /** Contact's kernel between two versions at x[p] and x[q]: g(d) = e^{−d²/2D_VER²}, d their rms distance over the forms. */
  gOf(x, p, q, inv2D2) { let d2 = 0; for (let f = 0; f < NF; f++) { const u = x[p + f] - x[q + f]; d2 += u * u; } return Math.exp(-d2 / NF * inv2D2); }

  /**
   * Dates over dt: a belief whose holders lean toward the end near sets one, failing at a hazard R_DATE × (2n̄⁺ − 1)
   * a year (n̄⁺ its holders' mean end pole, none below a half), the whole lineage at once (the Great Disappointment's
   * kind, from memory): each place's holders lose F_DATE × n⁺² of their share to the rest, and its survivors reinterpret,
   * their end form moved toward the world long by D_DATE × n⁺ of the way (Festinger's, from memory).
   */
  dates(dt, li) {
    const P = this.pp.P, nL = this.pp.nL, T = this.T, id = this.id, s = this.s, x = this.x, R = this.live.length;
    if (!R || !(P.R_DATE > 0)) return;
    const w = new Float64Array(R), wn = new Float64Array(R);
    for (let c = 0; c < nL; c++) { if (!(T[c] > 0)) continue; for (let j = 0; j < KB; j++) { const k = id[KB * c + j]; if (k < 0) break; const r = li.get(k), v = s[KB * c + j] * T[c]; w[r] += v; wn[r] += v * (1 + x[NF * (KB * c + j) + FN]) / 2; } }
    const fail = new Set();
    for (let r = 0; r < R; r++) {
      if (!(w[r] > 0)) continue;
      const rate = P.R_DATE * Math.max(0, 2 * wn[r] / w[r] - 1);
      if (rate > 0 && this.rng.uniform() < 1 - Math.exp(-rate * dt)) fail.add(this.live[r]);
    }
    if (!fail.size) return;
    const lost = new Map();
    for (let c = 0; c < nL; c++) {
      if (!(T[c] > 0)) continue;
      for (let j = 0; j < KB; j++) {
        const k = id[KB * c + j];
        if (k < 0) break;
        if (!fail.has(k)) continue;
        const p = NF * (KB * c + j) + FN, n = (1 + x[p]) / 2, l = P.F_DATE * n * n;
        lost.set(k, (lost.get(k) || 0) + l * s[KB * c + j] * T[c]);
        s[KB * c + j] *= 1 - l;
        x[p] -= P.D_DATE * n * (x[p] + 1);
      }
    }
    for (const k of fail) { const q = this.list[k]; q.dates = (q.dates || 0) + 1; (this.failed || (this.failed = [])).push({ t: this.pp.t, k, lost: lost.get(k) || 0 }); }
  }

  /**
   * Schisms, along the land: each belief holding N_SCH people or more, its places joined where neighbours' versions
   * lie within D_EDGE (rms over the forms), so its holders fall into regions (a smooth cline stays one, a version's jump
   * at a state's border or the seat's reach, or a gap in its range, parts them: neon's bimodality read on the land);
   * where its second region holds F_SCH of its people or more and the two regions' mean versions lie D_SCH apart or
   * more (past contact's D_VER, so what contact still holds doesn't split), that region leaves as a new lineage, its
   * parent the old, its seat its largest place; the region holding the seat keeps the lineage. One a step at most
   * for each. Recorded (`splits`) for the survey's sizes.
   */
  schisms() {
    const pp = this.pp, P = pp.P, nL = pp.nL, E = pp.E, T = this.T, id = this.id, s = this.s, x = this.x, list = this.list;
    const live = this.live.slice(), R = live.length;
    if (!R) return;
    const li = new Map(); live.forEach((k, r) => li.set(k, r));
    const cnt = new Int32Array(R + 1);
    for (let c = 0; c < nL; c++) { if (!(T[c] > 0)) continue; for (let j = 0; j < KB; j++) { const k = id[KB * c + j]; if (k < 0) break; cnt[li.get(k) + 1]++; } }
    for (let r = 0; r < R; r++) cnt[r + 1] += cnt[r];
    const at = new Int32Array(cnt[R]), fill = cnt.slice(0, R);
    for (let c = 0; c < nL; c++) { if (!(T[c] > 0)) continue; for (let j = 0; j < KB; j++) { const k = id[KB * c + j]; if (k < 0) break; at[fill[li.get(k)]++] = KB * c + j; } }
    const slotAt = this.slotAt && this.slotAt.length === nL ? this.slotAt : (this.slotAt = new Int32Array(nL).fill(-1));
    const par = new Int32Array(cnt[R]), D2 = P.D_EDGE * P.D_EDGE * NF;
    const find = i => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
    for (let r = 0; r < R; r++) {
      const k = live[r], q = list[k], a0 = cnt[r], m = cnt[r + 1] - a0;
      if (m < 2 || !(q.N >= P.N_SCH)) continue;
      for (let i = 0; i < m; i++) { par[a0 + i] = a0 + i; slotAt[(at[a0 + i] / KB) | 0] = a0 + i; }
      // Join land neighbours whose versions lie within D_EDGE.
      for (let i = 0; i < m; i++) {
        const sl = at[a0 + i], c = (sl / KB) | 0;
        for (let e = E.off[c]; e < E.off[c + 1]; e++) {
          if (E.hop[e]) continue;
          const d = E.nb[e], ii = slotAt[d];
          if (!(ii >= a0 && ii < a0 + m) || d < c) continue;
          const sd = at[ii];
          let d2 = 0;
          for (let f = 0; f < NF; f++) { const u = x[NF * sl + f] - x[NF * sd + f]; d2 += u * u; }
          if (d2 < D2) { const ra = find(a0 + i), rb2 = find(ii); if (ra !== rb2) par[ra] = rb2; }
        }
      }
      // The regions by holders, and their mean versions.
      const reg = new Map();
      let W = 0;
      for (let i = 0; i < m; i++) {
        const sl = at[a0 + i], w = s[sl] * T[(sl / KB) | 0], rt = find(a0 + i);
        W += w;
        let g = reg.get(rt);
        if (!g) reg.set(rt, g = { w: 0, x: new Float64Array(NF) });
        g.w += w;
        for (let f = 0; f < NF; f++) g.x[f] += w * x[NF * sl + f];
      }
      for (let i = 0; i < m; i++) slotAt[(at[a0 + i] / KB) | 0] = -1;
      if (reg.size < 2 || !(W > 0)) continue;
      const rs = [...reg].sort((u, v) => v[1].w - u[1].w), [r1, g1] = rs[0], [r2, g2] = rs[1];
      if (!(g2.w >= P.F_SCH * W)) continue;
      let d2 = 0;
      for (let f = 0; f < NF; f++) { const u = g1.x[f] / g1.w - g2.x[f] / g2.w; d2 += u * u; }
      const gap = Math.sqrt(d2 / NF);
      if (!(gap >= P.D_SCH)) continue;
      // The region holding the seat keeps the lineage; the other of the two leaves.
      const js = q.seat >= 0 ? this.slot(q.seat, k) : -1;
      let seatR = -1;
      if (js >= 0) for (let i = 0; i < m; i++) if (at[a0 + i] === KB * q.seat + js) { seatR = find(a0 + i); break; }
      const go = seatR === r2 ? r1 : r2, gw = go === r1 ? g1 : g2;
      const k2 = list.length, xs = Float64Array.from(gw.x, v => v / gw.w);
      let big = -1, bw = 0;
      for (let i = 0; i < m; i++) {
        if (find(a0 + i) !== go) continue;
        const sl = at[a0 + i], w = s[sl] * T[(sl / KB) | 0];
        if (w > bw) { bw = w; big = (sl / KB) | 0; }
        id[sl] = k2;
      }
      const H = pp.H;
      list.push({ born: pp.t, c0: big, parents: [k], x: xs, N: gw.w, peak: 0, peakT: pp.t, died: null, hue: null, tone: 0, lon0: H && H.lon ? H.lon[big] : 0, X: q.X ? q.X.slice() : null, seat: big, schism: true, root: q.root ?? k });
      this.live.push(k2); this.born++;
      (this.splits || (this.splits = [])).push({ t: pp.t, k, k2, kept: W - gw.w, left: gw.w, d: gap });
    }
  }

  /** One substep of h years: contact's exposure, the state's pull, the replicator, each exact. */
  substep(h, li) {
    const pp = this.pp, P = pp.P, nL = pp.nL, E = pp.E, T = this.T, id = this.id, s = this.s, x = this.x, list = this.list, zl = pp.zl;
    const R = this.live.length;
    if (!R) return;
    if (!this.sh || this.sh.length !== nL) this.shocks();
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
    // The press (the estates' leg 3): each belief's share of the schooled the media reach (their span, as the border
    // norm's), weighed by its versions' secular pole (it carries what is argued, not rites), heard wherever they reach.
    let mw = null;
    const mu = this.mu && this.mu.length === nL ? this.mu : (this.mu = new Float64Array(nL)), ids = pp.ids, natP = pol ? pol.nat : null;
    if (ids && natP) {
      let Mw = 0;
      const am = new Float64Array(R);
      for (let c = 0; c < nL; c++) {
        mu[c] = 0;
        if (!(T[c] > 0)) continue;
        const l = ids.idL(zl[c]) / P.L_WORLD;
        mu[c] = (natP[c] || 0) * (1 - Math.exp(-l * l));
        if (!(mu[c] > 1e-3)) continue;
        Mw += T[c] * mu[c];
        for (let j = 0; j < KB && id0[KB * c + j] >= 0; j++) am[li.get(id0[KB * c + j])] += T[c] * mu[c] * s0[KB * c + j] * (1 - x[NF * (KB * c + j) + FY]) / 2;
      }
      if (Mw > 0) { mw = []; for (let r = 0; r < R; r++) if (am[r] / Mw > P.B_SMIN) mw.push(this.live[r], am[r] / Mw); if (!mw.length) mw = null; }
    }
    const candP = this.candP || (this.candP = new Map());
    const cand = new Map(), candM = this.candM || (this.candM = new Map()), rowOf = this.rowOf || (this.rowOf = new Map()), xs = new Float64Array(NF), mF = P.B_M0 + (1 - P.B_M0) * (1 + FOLK[FM]) / 2, Z = P.Z_END;
    const cx = this.cx || (this.cx = new Float64Array((NF + 1) * 8 * (KB + 1))), x0 = this.x0 || (this.x0 = new Float64Array(x.length));
    x0.set(x);
    for (let c = 0; c < nL; c++) {
      if (!(T[c] > 0)) continue;
      const o = KB * c;
      // Exposure from outside: the land neighbours' mean shares, the folk religion among them (−1), and the founded
      // beliefs' in its market (W_MKT) and its trade partners' (W_RT, by contact, over at least all of it): a written
      // faith travels with merchants and missionaries, the culture's own cults with the people who keep them (`carry`).
      // A newcomer arrives in the version its neighbours hold (by their shares), else in its holders' mean.
      cand.clear(); rowOf.clear();
      let nn = 0, nc = 0;
      for (let e = E.off[c]; e < E.off[c + 1]; e++) {
        if (E.hop[e]) continue;
        const d = E.nb[e];
        if (!(T[d] > 0)) continue;
        nn++;
        cand.set(-1, (cand.get(-1) || 0) + folk0[d]);
        for (let j = 0; j < KB; j++) {
          const k = id0[KB * d + j];
          if (k < 0) break;
          const v = s0[KB * d + j];
          let e0 = cand.get(k);
          if (e0 === undefined) { cand.set(k, v); if (nc < 8 * (KB + 1)) { cx.fill(0, (NF + 1) * nc, (NF + 1) * nc + NF + 1); rowOf.set(k, nc++); } }
          else cand.set(k, e0 + v);
          const r = rowOf.get(k);
          if (r !== undefined) { for (let f = 0; f < NF; f++) cx[(NF + 1) * r + f] += v * x0[NF * (KB * d + j) + f]; cx[(NF + 1) * r + NF] += v; }
        }
      }
      if (nn > 1) for (const [k, v] of cand) cand.set(k, v / nn);
      // The routes' exposure apart: a written faith travels with merchants in proportion to its canon.
      const sp = mx ? mx[mo[c]] : null;
      candM.clear(); candP.clear();
      if (sp) for (let i = 0; i < sp.length; i += 2) { candM.set(sp[i], sp[i + 1]); if (!cand.has(sp[i])) cand.set(sp[i], 0); }
      if (mw && mu[c] > 1e-3) for (let i = 0; i < mw.length; i += 2) { candP.set(mw[i], mu[c] * mw[i + 1]); if (!cand.has(mw[i])) cand.set(mw[i], 0); }
      // Each one's rate: R_SPR × (its share here + W_OUT × its exposure by land and by the routes × its canon, over
      // the outside's weight, × its mission × its acceptance × its zeal, 1 + Z_END n⁺: the end near converts others,
      // × its seat's organization, B_C0 + (1 − B_C0) c⁺: a central church sends its missions, a dispersed one resists).
      const wo = P.W_OUT / Math.max(1e-9, (nn ? 1 : 0) + (sp ? P.W_MKT + P.W_RT : 0));
      let Lam = P.R_SPR * folk0[c] * (1 + P.R_STR * FOLK[FS] / 2);
      const lam = [];
      for (let j = 0; j < KB; j++) { const k = id0[o + j]; if (k < 0) break; const l = P.R_SPR * s0[o + j] * (1 + P.R_STR * x0[NF * (o + j) + FS] / 2); lam.push([k, l]); Lam += l; }
      for (const [k, v] of cand) {
        if (k < 0) { Lam += P.R_SPR * wo * v * mF * (1 - P.R_STR * FOLK[FS] / 2); continue; }
        const q = list[k], mp = (1 + q.x[FM]) / 2, up = (1 + q.x[FU]) / 2, ex = v + (candM.get(k) || 0) * (P.B_K0 + (1 - P.B_K0) * (1 + q.x[FK]) / 2) + (candP.get(k) || 0);
        const l = P.R_SPR * wo * ex * (P.B_M0 + (1 - P.B_M0) * mp) * (up + (1 - up) * this.like(c, k)) * (1 + Z * (1 + q.x[FN]) / 2) * (P.B_C0 + (1 - P.B_C0) * (1 + q.x[FC]) / 2) * (1 - P.R_STR * q.x[FS] / 2);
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
          else if (add > P.B_SMIN) { this.arrival(k, rowOf, xs); this.admit(c, k, add, xs, 0); }
        }
      }
      // The state's pull toward its rulers' belief, exact: others' holders take it at p × their resistance.
      const sk = pol ? pol.owner(c) : -1;
      let R0 = -1, kh = 0;
      if (sk >= 0) {
        R0 = rb.get(sk) ?? -1;
        kh = Math.min(1, (pol.list[sk].kap ?? 1) * pol.s[KP * c] / Math.max(pol.d[c], 1e-12));
        if (R0 >= 0) {
          const xR = list[R0].x, p = P.P_STATE * kh * (1 + xR[FE]) / 2 * (P.B_M0 + (1 - P.B_M0) * (1 + xR[FM]) / 2) * ((1 + xR[FU]) / 2 + (1 - xR[FU]) / 2 * this.like(c, R0)) , fk = this.folk(c);
          let gain = 0;
          for (let j = 0; j < KB && id[o + j] >= 0; j++) {
            const k = id[o + j];
            if (k === R0) continue;
            const xv = list[k].x, lost = s[o + j] * (1 - Math.exp(-p * this.resist(xv, this.like(c, k)) * h));
            s[o + j] -= lost; gain += lost;
          }
          const lostF = fk * (1 - Math.exp(-p * (1 - P.R_FOLK) * h));
          gain += lostF;
          const j = this.slot(c, R0);
          if (j >= 0) s[o + j] += gain;
          else if (gain > P.B_SMIN) {
            // Converts by the state take its court's version (the capital's), else its holders' mean.
            const cap = pol.list[sk].cap, jc = this.slot(cap, R0), src = jc >= 0 ? x : list[R0].x, so = jc >= 0 ? NF * (KB * cap + jc) : 0;
            for (let f = 0; f < NF; f++) xs[f] = src[so + f];
            this.admit(c, R0, gain, xs, 0);
          }
        }
      }
      // The replicator: s_j ∝ s_j e^{f_j h}, the folk religion among them.
      const sh = this.sh[c], f = this.f, wr = zl[c] >= P.Z_ID0 ? 1 - Math.exp(-(zl[c] - P.Z_ID0) / P.B_WWR) : 0, rk = this.risk(c), iv = pp.ind ? pp.ind[c] : 0, dQ = this.dPsi(c), dC = this.dCopy(c);
      // The household pole's births against the place's mean (near the ceiling a place's births raise only its deaths).
      let hb = this.folk(c) * (1 + FOLK[FH]) / 2;
      for (let j = 0; j < KB && id[o + j] >= 0; j++) hb += s[o + j] * (1 + x[NF * (o + j) + FH]) / 2;
      let nb = 0;
      for (let j = 0; j < KB && id[o + j] >= 0; j++) { f[j] = this.fitOf(x, NF * (o + j), this.like(c, id[o + j]), sh, kh, id[o + j] === R0, wr, rk, hb, iv, dQ, dC); nb = j + 1; }
      const fF = this.fitOf(FOLK, 0, 1, sh, kh, sk >= 0 && R0 < 0, wr, rk, hb, iv, dQ, dC);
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
  /**
   * A belief's resistance to a state's pull toward another: the ethnic pole's retention among its own, a quiet belief
   * left alone, a dispersed one with no hierarchy to capture.
   */
  resist(xv, a) { const P = this.pp.P; return (1 - P.R_ETH * (1 - xv[FU]) / 2 * a) * (1 - P.R_QUIET * (1 - xv[FM]) / 2) * (1 - P.R_DISP * (1 - xv[FC]) / 2); }
  /**
   * A belief's fitness a year in a place, its version the NF forms at x[p]: mission's cost, less the cloister's labour
   * (R_CLO); the ethnic pole among its own; a shock past the world's mean (`shBar`) discrediting the established (dissent
   * renewed) and the canon (revelation's renewal), calm paying both, the canon's only where people write (wr, the
   * writing ramp); a state's rule; faith's insurance, in proportion to the risk of death there (rk, `risk`) and to the
   * strictness paid, over its rites' cost, y⁺ s⁺ (K_INS rk − K_RITE), so a lax or a secular belief neither costs nor
   * insures (neon) and where life is secure the secular pole pays by shedding the cost; the household pole's births
   * against the place's mean hb (K_HH: differential fertility, neon's); the secular pole's leverage on what industry
   * makes large, K_LEV × the place's industrial share iv (the estates' leg 3: mass parties, unions and the press);
   * the claims', K_Q × the egalitarian pole × the place's stress past its usual dq (the estates' leg 4), and the
   * centre's secular reading, the plan, K_PM × y⁻ x_c × copying's lead in the place's growth dc (i (2χ − 1)).
   */
  fitOf(x, p, a, sh, kh, ruler, wr = 0, rk = 0, hb = 0.5, iv = 0, dq = 0, dc = 0) {
    const P = this.pp.P, xu = x[p + FU], xm = x[p + FM], xe = x[p + FE], hp = (1 + x[p + FH]) / 2;
    return -P.K_MIS * (1 + xm) / 2 * (1 - P.R_CLO * (1 - hp)) + P.K_ETH * (1 - xu) / 2 * (a - 0.5) - P.K_SH * xe * (sh - this.shBar) - P.K_REV * x[p + FK] * (sh - wr * this.shBar)
      + kh * (ruler ? P.K_EST * (1 + xe) / 2 : -P.K_SUP * ((1 - xe) + (1 + xm)) / 4)
      + (1 + x[p + FY]) / 2 * (1 + x[p + FS]) / 2 * (P.K_INS * rk - P.K_RITE) + P.K_HH * (hp - hb) + (1 - x[p + FY]) / 2 * (P.K_LEV * iv + x[p + FC] * P.K_PM * dc)
      + P.K_Q * x[p + FQ] * dq;
  }
  /**
   * The risk of death a person a year at place c, what faith's insurance reads: the people's deaths (their demography's
   * rate at each step's start) averaged over T_RISK, since security is a lifetime's condition (the instant rate counts
   * a famine or a war's crash at full strength: a draw's people-weighted mean read 189‰ a year at 1906).
   */
  risk(c) { const r = this.rk; return r && r[c] > 0 ? r[c] : this.pp.P.DR0; }
  meanRisk(dt) {
    const d = this.pp.dR, nL = this.pp.nL;
    if (!d) return;
    const r = this.rk || (this.rk = new Float64Array(nL)), a = 1 - Math.exp(-dt / this.pp.P.T_RISK);
    for (let c = 0; c < nL; c++) if (d[c] > 0) r[c] = r[c] > 0 ? r[c] + (d[c] - r[c]) * a : d[c];
  }
  /** A newcomer's version into xs: its land neighbours' by their shares (`rowOf`'s rows of `cx`), else its holders' mean. */
  arrival(k, rowOf, xs) {
    const r = rowOf.get(k), cx = this.cx, W = NF + 1;
    if (r !== undefined && cx[W * r + NF] > 0) { const sw = cx[W * r + NF]; for (let f = 0; f < NF; f++) xs[f] = Math.max(-1, Math.min(1, cx[W * r + f] / sw)); return; }
    const q = this.list[k];
    for (let f = 0; f < NF; f++) xs[f] = q.x[f];
  }

  /** Founded beliefs' births over dt: a Poisson number over the world, each placed by its place's hazard. */
  births(dt) {
    const pp = this.pp, P = pp.P, nL = pp.nL, T = this.T, zl = pp.zl, u = pp.cityShare, E = pp.E, nat = pp.pol ? pp.pol.nat : null, ids = pp.ids;
    const w = this.hz || (this.hz = new Float64Array(nL)), wI = this.hzI || (this.hzI = new Float64Array(nL));
    let W = 0, WI = 0;
    for (let c = 0; c < nL; c++) {
      w[c] = 0; wI[c] = 0;
      if (!(T[c] > 0)) continue;
      if (!(zl[c] >= P.Z_ID0)) continue;
      const g = 1 - Math.exp(-(zl[c] - P.Z_ID0) / P.B_WWR);
      // Meeting: beliefs side by side here (1 − Σ s²), and unlike peoples among the land neighbours.
      let q = this.folk(c) ** 2;
      for (let j = 0; j < KB && this.id[KB * c + j] >= 0; j++) q += this.s[KB * c + j] ** 2;
      let un = 0, nn = 0;
      for (let e = E.off[c]; e < E.off[c + 1]; e++) { const d = E.nb[e]; if (T[d] > 0) { un += 1 - pp.ids.sim(c, d); nn++; } }
      const meet = (1 - q) + (nn ? un / nn : 0);
      const h0 = P.B_H0 * T[c] / 1e6 * (1 + P.B_CRIS * this.sh[c] + P.B_MEET * meet) * (1 + P.B_URB * (u ? u[c] : 0));
      w[c] = h0 * g; W += w[c];
      // Ideologies (the estates' leg 3): at the same hazard among the schooled the media reach, born secular.
      const sc = nat ? nat[c] || 0 : 0;
      if (sc > 0 && ids) { const l = ids.idL(zl[c]) / P.L_WORLD; wI[c] = h0 * sc * (1 - Math.exp(-l * l)); WI += wI[c]; }
    }
    W += WI;
    if (!(W > 0)) return;
    const r = this.rng;
    // Poisson by inversion (the expected count is small).
    let nB = 0, p = Math.exp(-W * dt), F = p, U = r.uniform();
    while (U > F && nB < 64) { nB++; p *= W * dt / nB; F += p; }
    for (let b = 0; b < nB; b++) {
      let v = r.uniform() * W, c = 0;
      const ideo = v >= W - WI, ww = ideo ? wI : w;
      if (ideo) v -= W - WI;
      while (c < nL - 1 && (v -= ww[c]) > 0) c++;
      this.found(c, ideo);
    }
  }

  /**
   * A belief founded at c: B_N0 of its people, its forms drawn about the place's, its parents its founded ones of B_PAR
   * or more; an ideology's (`ideo`) about the secular corner on the faith form, its others the place's, so what its
   * forebears held carries over (an end near becoming a revolution, a mission internationalism: Löwith's, from memory).
   */
  found(c, ideo = false) {
    const pp = this.pp, P = pp.P, r = this.rng, o = KB * c, id = this.id, s = this.s, x = this.x;
    const fk = this.folk(c), mean = FOLK.map(v => v * fk), parents = [];
    for (let j = 0; j < KB && id[o + j] >= 0; j++) {
      for (let f = 0; f < NF; f++) mean[f] += s[o + j] * x[NF * (o + j) + f];
      if (s[o + j] >= P.B_PAR) parents.push(id[o + j]);
    }
    if (ideo) mean[FY] = -FOLK[FY];
    const xf = Float64Array.from(mean, m => Math.cos(Math.acos(Math.max(-1, Math.min(1, m))) + P.B_SIG * r.normal()));
    const u = pp.cityShare ? pp.cityShare[c] : 0, k = this.list.length, v = Math.min(P.B_SHARE, Math.max(P.B_N0, P.B_FC * u * this.T[c]) / Math.max(this.T[c], 1));
    const H = pp.H;
    const q = { born: pp.t, c0: c, parents, x: xf, N: v * this.T[c], peak: 0, peakT: pp.t, died: null, hue: null, tone: 0, lon0: H && H.lon ? H.lon[c] : 0, X: null, seat: c, root: k, ideo };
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

  /**
   * The affinity's inputs (leg 3; ROADMAP *Identity and affinity*), each step: each place's folk share (`fk`) and what
   * its canon and cloister keep of learning (`keep`: Σ s k⁺ cl⁻, the monasteries' and madrasas' copying), and for each
   * edge of the people's graph the overlap of its two places' founded beliefs (`eOv`: Σ s s' g_A(d) over the pairs of
   * one clade, 1 for one lineage and W_CLADE for a daughter and its kin, g_A the versions' likeness over D_AFF) and of
   * their canons (`eCan`: the same × the pair's mean canon pole). Affinity is identity's likeness mixed with the
   * beliefs' overlap, the folk religions' overlap being identity's own (`aff`): sim (1 − W_AFF + W_AFF f f') + W_AFF ov,
   * so before any founded faith it is sim, and co-believers of unlike peoples come nearer than their tongues.
   */
  affinity() {
    const pp = this.pp, P = pp.P, nL = pp.nL, E = pp.E, id = this.id, s = this.s, x = this.x, list = this.list, T = this.T, m = E.off[nL];
    if (!this.eOv || this.eOv.length !== m) { this.eOv = new Float32Array(m); this.eCan = new Float32Array(m); }
    if (!this.fk) { this.fk = new Float32Array(nL); this.keep = new Float32Array(nL); }
    this.eE = E;   // the graph these are over: the people rebuild theirs as voyages open, and until the next step here the edges' caches are stale
    const eOv = this.eOv, eCan = this.eCan, fk = this.fk, keep = this.keep, inv = 1 / (2 * P.D_AFF * P.D_AFF), Wc = P.W_CLADE;
    const root = this.rootBuf && this.rootBuf.length >= KB * nL ? this.rootBuf : (this.rootBuf = new Int32Array(KB * nL));
    for (let c = 0; c < nL; c++) {
      let f = 1, kp = 0;
      for (let j = 0; j < KB; j++) {
        const k = id[KB * c + j];
        if (k < 0) { root[KB * c + j] = -1; continue; }
        const q = list[k], sj = s[KB * c + j];
        root[KB * c + j] = q.root ?? k; f -= sj;
        kp += sj * (1 + x[NF * (KB * c + j) + FK]) / 2 * (1 - x[NF * (KB * c + j) + FH]) / 2;
      }
      fk[c] = T[c] > 0 ? Math.max(0, f) : 1; keep[c] = kp;
    }
    for (let c = 0; c < nL; c++) {
      const oc = KB * c, hasC = id[oc] >= 0;
      for (let e = E.off[c]; e < E.off[c + 1]; e++) {
        let ov = 0, cn = 0;
        const d = E.nb[e], od = KB * d;
        if (hasC && id[od] >= 0) for (let i = 0; i < KB && id[oc + i] >= 0; i++) {
          const ri = root[oc + i];
          for (let j = 0; j < KB && id[od + j] >= 0; j++) {
            if (root[od + j] !== ri) continue;
            const pi = NF * (oc + i), pj = NF * (od + j);
            let d2 = 0;
            for (let f = 0; f < NF; f++) { const u = x[pi + f] - x[pj + f]; d2 += u * u; }
            const L = s[oc + i] * s[od + j] * Math.exp(-d2 / NF * inv) * (id[oc + i] === id[od + j] ? 1 : Wc);
            ov += L; cn += L * (2 + x[pi + FK] + x[pj + FK]) / 4;
          }
        }
        eOv[e] = ov; eCan[e] = cn;
      }
    }
  }
  /** Affinity across edge e from c to d, identity's likeness there sim (a kernel's own) mixed with the beliefs'. */
  aff(e, c, d, sim) { if (!this.eOv || this.eE !== this.pp.E) return sim; const W = this.pp.P.W_AFF; return sim * (1 - W + W * this.fk[c] * this.fk[d]) + W * this.eOv[e]; }
  /** The canons' overlap by edge, over the people's graph as it stands, or null while it is stale. */
  canon() { return this.eCan && this.eE === this.pp.E ? this.eCan : null; }
  /** Affinity between places a and b anywhere (states' capitals, for the AI's leak and closure), identity's likeness sim mixed with the beliefs' as `aff`'s. */
  affPlaces(a, b, sim) { const W = this.pp.P.W_AFF; return sim * (1 - W + W * this.folk(a) * this.folk(b)) + W * this.ovPlaces(a, b); }
  /** The founded overlap of places a and b anywhere (states' capitals, for trust), as `eOv`'s. */
  ovPlaces(a, b) {
    const P = this.pp.P, id = this.id, s = this.s, x = this.x, list = this.list, oa = KB * a, ob = KB * b, inv = 1 / (2 * P.D_AFF * P.D_AFF);
    let ov = 0;
    for (let i = 0; i < KB && id[oa + i] >= 0; i++) {
      const ri = list[id[oa + i]].root ?? id[oa + i];
      for (let j = 0; j < KB && id[ob + j] >= 0; j++) {
        if ((list[id[ob + j]].root ?? id[ob + j]) !== ri) continue;
        let d2 = 0;
        for (let f = 0; f < NF; f++) { const u = x[NF * (oa + i) + f] - x[NF * (ob + j) + f]; d2 += u * u; }
        ov += s[oa + i] * s[ob + j] * Math.exp(-d2 / NF * inv) * (id[oa + i] === id[ob + j] ? 1 : P.W_CLADE);
      }
    }
    return ov;
  }
  /**
   * The clergy's books by place (the estates' leg 1; src/engine/classes.js reads them each states' step): the tithe's
   * rate `tau`, each belief's TITHE (1 + K_TS × its version's strictness) by its share, the folk religion's at its own
   * forms (the temples' and the druids'); the cloister's share of the clergy `clo`, each belief's (1 − household)/2 by
   * its tithe; and the sanction `sanc` its main state's rulers draw there, the share holding their founded belief × its
   * version's established pole (a folk religion's priests serve their own lords, not a state's). And the secular
   * readings' books (the estates' leg 4), each against the folk religion's own: the claims' redistribution `red`, each
   * belief's egalitarian pole × (K_ALM y⁺ + K_RED y⁻ κh) by its share (alms through its clergy, wherever it is held;
   * taxes and transfers through the state, as far as its capacity κh reaches there; the hierarchical pole the rank
   * either sanctions), which every lay elite's rent and capital's share are paid × (1 − red) of (Classes, People's
   * saving); and the plan `plan`, each belief's centre × y⁻ by its share (People.knowledge).
   */
  clergy() {
    const pp = this.pp, P = pp.P, nL = pp.nL, id = this.id, s = this.s, x = this.x, pol = pp.pol, rb = this.rb;
    if (!this.tau || this.tau.length !== nL) { this.tau = new Float64Array(nL); this.clo = new Float64Array(nL); this.sanc = new Float64Array(nL); this.read = new Float64Array(nL); this.own = new Float64Array(nL); this.red = new Float64Array(nL); this.plan = new Float64Array(nL); }
    const tau = this.tau, clo = this.clo, sanc = this.sanc, read = this.read, own = this.own, red = this.red, plan = this.plan, tF = P.TITHE * (1 + P.K_TS * FOLK[FS]), cF = (1 - FOLK[FH]) / 2;
    const yFp = (1 + FOLK[FY]) / 2, yFm = (1 - FOLK[FY]) / 2, pF = yFm * FOLK[FC];
    for (let c = 0; c < nL; c++) {
      const o = KB * c, sk = pol ? pol.owner(c) : -1;
      const kh = sk >= 0 && pol.d[c] > 0 ? Math.min(1, (pol.list[sk].kap ?? 1) * pol.s[KP * c] / pol.d[c]) : 0, qF = FOLK[FQ] * (P.K_ALM * yFp + P.K_RED * yFm * kh);
      let t = 0, cl = 0, f = 1, rd = 0, pl = 0;
      for (let j = 0; j < KB; j++) {
        if (id[o + j] < 0) break;
        const p = NF * (o + j), tj = s[o + j] * P.TITHE * (1 + P.K_TS * x[p + FS]), yp = (1 + x[p + FY]) / 2, ym = 1 - yp;
        t += tj; cl += tj * (1 - x[p + FH]) / 2; f -= s[o + j];
        rd += s[o + j] * (x[p + FQ] * (P.K_ALM * yp + P.K_RED * ym * kh) - qF); pl += s[o + j] * (ym * x[p + FC] - pF);
      }
      red[c] = rd; plan[c] = pl;
      if (f > 0) { t += f * tF; cl += f * tF * cF; }
      tau[c] = t; clo[c] = t > 0 ? cl / t : cF;
      // The sanction, and the share of the clergy serving the rulers' faith (the folk priests a folk court's: the
      // scribes of the temples), the pen the state hires at its own rate and the rest at F_PEN (Polities, κ).
      let sn = 0, ow = 0;
      const k = rb ? sk : -1, b = k >= 0 ? rb.get(k) : undefined;
      if (b !== undefined && b >= 0) {
        const j = id[o] >= 0 ? this.slot(c, b) : -1;
        if (j >= 0) { const p = NF * (o + j); sn = s[o + j] * (1 + x[p + FE]) / 2; ow = t > 0 ? s[o + j] * P.TITHE * (1 + P.K_TS * x[p + FS]) / t : 0; }
      } else if (k >= 0) ow = t > 0 ? Math.max(0, f) * tF / t : 1;
      sanc[c] = sn; own[c] = ow;
      read[c] = this.lay(c);
    }
    this.tauF = tF;
  }
  /**
   * State k's internationalism (the estates' leg 4), its rulers' belief's universal pole × y⁻ at their court's version,
   * against the folk religion's (which reads 0): the race's closure × (1 − intl), the nationalist's above its threat's.
   */
  intl(k) {
    const rb = this.rb, pol = this.pp.pol;
    if (!rb || !pol || !rb.has(k)) return 0;
    const R = rb.get(k), v = (1 - FOLK[FY]) / 2 * FOLK[FU];
    if (R < 0) return 0;
    const jc = this.slot(pol.list[k].cap, R), xs = jc >= 0 ? this.x : this.list[R].x, o = jc >= 0 ? NF * (KB * pol.list[k].cap + jc) : 0;
    return (1 - xs[o + FY]) / 2 * xs[o + FU] - v;
  }
  /**
   * Place c's affinity with state k's rulers, identity's likeness sm mixed with the share of c holding their belief by
   * its version's likeness to their court's (rulers of the folk religion: c's folk share, at identity's likeness).
   */
  toRulers(c, k, sm) {
    const rb = this.rb, P = this.pp.P, W = P.W_AFF;
    if (!rb || !this.fk || !rb.has(k)) return sm;
    const R = rb.get(k);
    if (R < 0) return sm * (1 - W + W * this.fk[c]);
    const j = this.slot(c, R);
    if (j < 0) return sm * (1 - W);
    const cap = this.pp.pol.list[k].cap, jc = this.slot(cap, R), inv = 1 / (2 * P.D_AFF * P.D_AFF);
    return sm * (1 - W) + W * this.s[KB * c + j] * (jc >= 0 ? this.gOf(this.x, NF * (KB * c + j), NF * (KB * cap + jc), inv) : 1);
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
