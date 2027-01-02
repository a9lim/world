# Occupations: the people rebuilt around who does what

Design, 2027-01-01 (a9 and Claude), not yet built. It replaces the people's classes, ways of life, clergy, office, cities and single-good economy with one table of occupations per cell and four goods cleared by market, in a single swap: the people aren't calibrated now, so breaking them all at once costs nothing that a piecemeal change would keep (a9). Marks as elsewhere: standard, synthesis, speculation, and "from memory" where a source is unchecked.

## Why

Each group arrived in its own batch with its own kind of state and its own law. Ways of life are shares that follow the food mix; elites are a share of each way relaxing to positions, growing by the famine deaths they escape; the clergy is a per-place share with a valve for surplus elites; office is a headcount per state that lives nowhere; the cities' size comes from the foodshed and their minds from a size multiplier; saving uses class rates keyed to factor shares. Nothing holds an income, so each mechanism invented a proxy, and the proxies disagree: a claim moves elite numbers but never what commoners live on.

## Principles

1. Every person is in an occupation in a cell, and every occupation has an income.
2. Every producing sector uses one production form, and differs only in its inputs and constants.
3. Every rival good's price clears a market.
4. People move down one potential, real income net of barriers, across occupations as across cells.
5. Techniques come from those who organize production and learning from the clergy, each weighted by literacy: no class or city multipliers.
6. AI and robots are pseudo-occupations: built from goods, kept by energy, deployed by the same law as people, earning for their owners.

## The occupations

Twelve, in four ranks. Everyone eats; past their food they buy energy and goods.

| Occupation | Makes | Uses | Paid from | Organized by |
|---|---|---|---|---|
| Foragers | food | the wild land | what they forage | themselves (no owners: Boehm's reverse dominance) |
| Herders | food; materials (wool, hides); energy (draft) | pasture; herds | the herds' increase | the aristocracy |
| Fishers | food | the water; boats | the catch | the aristocracy |
| Farmers | food; materials (fibre, timber); energy (wood) | fields, woodland; tools, works; energy (draft, later fuel and fertilizer) | the harvest | the aristocracy |
| Miners | materials (ore, stone); energy (coal, then oil and gas) | deposits; tools; energy | the mine's output | the aristocracy, then the bourgeoisie |
| Workers | goods: wares, tools, arms, buildings, services; with industry machines, compute, robots | materials; energy; workshops, factories | the city's sales | the bourgeoisie |
| Aristocracy | the rural sectors' organizing; their techniques | | rents and profits | |
| Bourgeoisie | the city's and the mines' organizing; their techniques; the trade's carrying | draft, ships, later fuel | profits; the trade's margin | |
| Clergy | learning, schooling, sanction, alms | books, buildings | the church's tithe (with industry, the state's and firms' research) | |
| Officials | capacity κ: taxing, law, records | records, buildings | the state's revenue | |
| Soldiers | force | arms; energy (with industry) | the state's revenue | officers |
| Officers | force's organizing | | the state's revenue | |

Each occupation in each cell holds its people (a share of its class's pyramid), its income a head, the income it is used to (its mean over T_STD), its literate share, its point on the identity torus, its shares over the cell's belief slots, and for the working occupations an unfree share (serfs, slaves). Beside them two pseudo-occupations, AI and robots, built rather than born (*AI and robots*, below). Kinds within an occupation (a feudal aristocracy against a bureaucratic one, a guild town against a factory town) come from the numbers, not from types. A clergy gone secular is the academy.

## The goods, and where everything comes from

Four rival goods, each fused from its sources by the role it plays (a9): food, eaten; energy, used up in use (draft, wood and charcoal, water and wind, coal, oil and gas, then the renewables, fusion and space solar, its carbon booked by source); materials, built into what lasts (ore, stone, timber, fibre); goods, eaten up as wares, held as capital or issued as arms. Energy and materials stay apart though miners make both: energy carries the carbon, and the land's energy against the mines' is Wrigley's organic economy and its escape (from memory), while materials embody into the capital stock.

| Quantity | Made by | From | Used by |
|---|---|---|---|
| Food | foragers, herders, fishers, farmers | the land's and water's nature, labour, tools | everyone |
| Energy | herders (draft), farmers (wood), miners (fossil fuel), the bourgeoisie's plants (water, wind, the renewables, fusion) | pasture, woodland, deposits, sunlight and rivers, capital | every sector per unit of output; households' warmth; soldiers |
| Materials | miners (ore, stone), farmers (fibre, timber), herders (wool) | deposits, fields, woodland, labour, energy | workers, per unit of goods |
| Goods | workers | materials, energy, labour, capital | households; capital (every sector's tools and works); arms; the church's and the state's buildings |
| Techniques | the owners, or where there are none the producers themselves (foragers, the self-organized) | their minds × literacy | every sector's productivity |
| Learning | the clergy, later the academy | its minds, books | the epistemic base, schooling, administration, AI's research |
| Literacy | the clergy's schooling | clergy a head, income, print, beliefs | minds' weight; entry to the clergy and the officials |
| Capacity κ | officials | their number against the people, learning | the state's taxes, its hold |
| Force | soldiers, organized by officers | arms, techniques | war, the state's power |
| Sanction | the clergy of the rulers' faith | their share of the people | cohesion |
| Capital | saving, spent on goods | owners', the state's, the church's income | the sector that holds it |
| People | births | each occupation's income | every sector's labour |

Knowledge, capacity, force and sanction aren't used up: they are stocks everyone in reach draws on.

## Production

Every producing sector s runs one form:

  Q_s = A_s · C_s · H_s · N_s^{ν_s} · (K_s^{α_s} L_s^{1−α_s})^{1−ν_s},   using e_s Q_s energy and m_s Q_s materials

- **A_s = e^{θ_s z}**, techniques: one level z per cell (today's production domain), each sector's own response θ_s to it. Foraging's saturates (CAP_F); the fields' is today's P_A with the crops' suitability; the workers' is craft's until the factory's.
- **C_s = coord(ε_s, μ_s)**, organizing: the owners' share ε_s of the sector's people against what there is to organize, μ_s (today's MU: near none for herding and fishing, 0.02 for fields with works, 0.04 for the city, 0.08 with industry).
- **H_s**, the body: heat's loss of outdoor work and the tropics' diseases of farmers (today's forms), for the outdoor sectors.
- **N_s**, nature: the wild food and game (forage), the pasture by season (herd), the water's production and its fish (fish), the fields' capacity, floodplain, water control, paddies, uplands and soil, and the woodland (farm), the deposits within reach at their grade (mine), none for the city. Today's capacities become these terms, CO₂'s fertilization and the cold limit with them.
- **K_s**, capital: goods held as the sector's tools and works (herds, boats, terraces and canals, pumps, workshops, factories, plants, datacenters). Metal enters here: tools are goods made of materials, so the bronze and iron ages come where ore within reach meets the knowledge to smelt it (a9).
- **L_s**, labour: the sector's people of working age, with AI and robots doing their tasks as far as they can (below).
- **e_s, m_s**, intermediates: fixed amounts a unit of output (Leontief's coefficients), falling with knowledge; the fields' energy is their draft, then their fuel and fertilizer, which lifts them past the organic ceiling that CAP_A now sets by fiat.

Joint products follow prices: a herd's food, wool and draft, a field's food or fibre, a mine's ore or coal, each by what pays.

**The factory.** The workers' sector has two techniques: craft (labour and little energy) and the factory (capital and energy, at a higher A once techniques pass Z_IND and learning Z_UP, the epistemic base). A place adopts the factory where it's cheaper at its own prices, so industry starts where wages are high and energy cheap: Allen's account of Britain as a mechanism (synthesis, from memory), in place of the spark's hazard near coal.

**Land.** Each cell's land divides among wild, pasture, fields and woodland by the rent each earns at its market's prices, relaxing over T_LAND; woodland is a stock with its regrowth, as the fish are. Von Thünen's rings come from the routes' costs: wood and food near the markets, pasture far (standard in kind). So do the enclosures: fields turned to pasture where wool pays.

## Markets and prices

Each of the routes' markets clears food, energy and materials against goods, goods the numeraire in each. Within a step, output is what the step began with: land, labour and capital move only between steps, each over its own time (the land over T_LAND, people over a generation, capital as it's built), so supply is fixed within a step and the allocations damp the cobweb a fixed supply invites (standard). Each market solves three prices by Newton from last step's, demand from the incomes those prices make. Between markets, goods move toward the dearer along the routes, each flow relaxing toward arbitrage (Samuelson's spatial equilibrium, standard, relaxed rather than solved). The merchants are the carriers (a9): the gap between the markets' prices, up to the route's cost, is the bourgeoisie's margin, which buys what carrying takes (draft and fodder, ships, later fuel), so the trade's cost is someone's income rather than a loss. Stores are a participant: granaries buy cheap and sell dear, so the harvest's spread reaches the price rather than the deaths first.

A famine is then a price: where a market's food falls short its price rises until what's left is bought, and the lowest incomes go without (Sen's entitlements, from memory). The terms between town and country are a price too.

**War** reaches the markets four ways, so its famines come the same way a bad harvest's do (a9):

- **conscription**: under war's pressure a state levies soldiers from its commons past those its revenue hires, as far as its capacity κ reaches, at subsistence; they leave their fields and workshops, and return at peace;
- **the army's food**: an army eats where it stands, its food and its horses' fodder taken before the market clears (requisitioned: bought low at home, seized abroad), so the market clears on what's left;
- **ruin**: fighting breaks a cell's capital (works, tools, herds), lays its fields to waste for a while, and kills and drives out its people (today's toll and refugees);
- **blockade**: trade between states at war stops, and a rival's trade can be cut (an embargo on any good: grain, or chips).

Supply falls, demand stays, imports stop, and the price does the rest.

## Incomes

Each sector's value added, p_s Q_s less its energy and materials, is split:

- the tithe τ (today's, by the strictness of what its holders believe) to the church, and the tax t × κ to the state;
- nature's share ν_s, the rent, to the owners as far as the exit lets them claim it (Domar: open land and free peasants leave no rent unless a state backs the landlords; today's exit against coercion, K_COER falling with schooling), the rest to the workers;
- capital's share α_s (1 − ν_s) to its owners (the aristocracy, the bourgeoisie, the state for its works);
- the organizer's μ_s to the owners, the rest of labour's share to the workers;
- AI's and the robots' work to their owners, as capital;
- an unfree worker keeps subsistence and the owner takes the rest;
- the strict pole's purse passes owners' income to workers, as the church's alms toward faith and as the state's transfers toward secular (today's `red`).

Each occupation's income a head is its part over its number.

## Spending and saving

Households spend by a linear expenditure system (Stone–Geary, standard): a subsistence of food, and of energy for warmth by the cold degree-days, then what's left in fixed shares of food, energy and goods, so the food share falls as incomes rise (Engel's law). Saving is a share of income past the occupation's standard of need, so the owners save most because they have the surplus: Kaldor's split as a consequence. Saving buys goods held as capital, invested where it earns within the owners' state; what a place takes past its own saving keeps its owners abroad (the drain, kept).

The state's revenue pays its soldiers (stationed where its borders are pressed), its officers, its officials, its works, its granaries and its court, whose spending feeds its capital; the sword's share rises with war's pressure (Tilly, today's). The church's pays its clergy, its buildings, its books and its alms.

## Cities

A city is its cell's factory workers and the craft's town share (U_CRAFT, the rest of the craft the villages' outworkers), bourgeoisie, half its clergy, officials and garrison, and its size is the people the spending on its goods and services employs: the owners', the state's, the church's and the court's (Cantillon's landlords, standard in kind), the countryside's past its food, and trade. Its food comes by the market, so the foodshed's routing becomes trade. Its density carries the disease; its lead in learning comes from who lives there, the literate occupations.

## Who does what

People go toward the occupation and cell that pay most in real income, net of the barriers between them. Each cohort coming of age chooses at 1/T_GEN, adults more slowly, by a logit's target shares, s_o ∝ exp(β ln(y_o/ȳ) − b_o). An occupation's income a head falls as more enter, so the choice settles where incomes are equal net of barriers: the ideal free distribution across occupations as across land (Roy's model, standard; with the spread's: synthesis). The spread and the voyages carry each occupation toward its own income elsewhere: herders to pasture, workers to cities (Harris and Todaro's migration, standard in kind).

The barriers are the social structure's knobs: birth (children keep their parents' occupation at a closure a caste or guild raises); literacy for the clergy and the officials (clerks were clerics); capital and birth for the owners, whose surplus holds its rank below its standard and moves sideways to the clergy, the officials and the officers before down; the state's hiring up to its revenue, its officers from the owners' sons first (the Junkers); celibacy, which leaves a cloistered clergy to fill from outside; no exit for the unfree, and captives carried where coerced labour earns most (kept).

Stress keeps its form: immiseration is the workers' real income against comfort (Y_COMF), overproduction ln⁺ of the owners', officials', officers' and clergy's standard over their income a head (Turchin's reading in incomes, from memory), fiscal strain the soldiers unpaid.

## Births and deaths

A pyramid a class (a9), between the occupation and the cell: the commons (the six working occupations), the owners (the aristocracy and the bourgeoisie), the learned (the clergy and the officials), the military (the soldiers and the officers). Each pyramid's births and deaths come from its occupations' real incomes: hunger from its food, medicine from its income and the cell's learning, fertility falling with its industrial income; disease reads the cell's density. Children are born to their parents' class, the military's to the commons (soldiers' families), a cloistered clergy's to none, and move between pyramids as their cohort chooses its occupation. So the elite's growth past the commoners' (Clark's survival of the richest), famine's incidence, the demographic transition's start among the rich, and war's hollow cohorts of young men come out of the pyramids.

## Knowledge

An occupation's minds are its people × its research intensity (rising with its income) × (1 + R_LIT × its literate share). Two occupations make ideas (a9): the owners make techniques, the clergy and later the academy make learning. Where a sector has no owners, its own people's organizing share stands in: every forager in a band, and the floor of self-organization (households, villages, guilds) that coordination already counts, so the foragers' long era still advances. So one weight, literacy, replaces the elite's R_ELITE, the clergy's R_CL, the cities' size multiplier and TILT. It is an abstraction: the artisans' tinkering that industry drew on counts as their masters' (Mokyr's upper tail is the owners' and the academy's), and a society with more owners, or more literate ones, finds techniques faster, so inequality carries a growth term of its own. Literacy is taught: each occupation's literate share relaxes toward a target set by the clergy a head, its income and need (the clergy and officials must read), print, and its beliefs (today's canonical, dispersed faith's readers). Contact, copying, forgetting (slowed by works and by the church's books) and the epistemic base are kept.

## AI and robots

Two pseudo-occupations (a9): machines that take jobs in the table as people do, built rather than born, kept by energy rather than food, and paid to their owners.

- **What they are.** AI is compute doing cognitive tasks; robots are bodies doing physical ones, run by AI. Each is a stock of goods built once and worn (compute at DELTA_C 25% a year, robots at DELTA_R 10%), so the build recurs as replacement, and each draws energy as its keep: a datacenter's power, a robot's. Their numbers are the stock × its efficiency: AI's labour-equivalents a unit of compute rising with learning (today's χ, to X_MAX), a robot's cost falling with techniques.
- **Where they work.** AI first (a9): its capability covers cognitive tasks along effective compute (β_c), so it enters the most cognitive occupations first, the clergy and the academy, the officials, the owners and the officers. Robots after: physical tasks lie further along the FLOP gap (GAP_P; Moravec's paradox), and a robot needs AI's capability and a body, so they enter the workers, miners, farmers, herders, fishers and soldiers later. Within an occupation a machine does only the tasks capability covers (AI the cognitive share c_o, robots the physical rest), substituting for people within that share by today's task CES, so an occupation half covered still needs its people for the other half (Baumol's bound, standard).
- **How they're deployed.** By the one choice law: each machine goes to the occupation and place where its work earns most past its energy, its capability the barrier. AI works anywhere, its work a service traded across the markets; robots work where they stand, as people do. AI moves between jobs within a year, robots over their rebuilding.
- **Who earns.** What their work earns past their energy goes to their owners, the bourgeoisie and the states. AI in the owners' place takes their organizing and their techniques, not their ownership, so the owners become rentiers.
- **Research.** The owners' and the academy's work is cognitive, so AI doing it is AI doing research: its minds join techniques where it does the owners' work and learning where it does the academy's. R&D's share and research's compute (S_RD, Q_R) go: the academy's budget, the state's, the church's and the firms', hires minds of either kind.
- **Self-improvement** is the loop this closes: AI doing the academy's work raises learning, which raises its efficiency. The dial is where that loop runs away, emergent rather than placed by constants (a9).
- **The race.** Algorithms are learning held where the labs stand, passing between places by the copying every idea passes by (contact, trade, likeness, the rulers' and the beliefs' affinity); a leader's closure is copying slowed toward its rivals, and chips withheld are an embargo on a good.
- **Displacement.** As machines fill an occupation's tasks its pay falls and its people move toward what they can't yet do, so structural change and Baumol's cost disease come from the choice. The officials' work done by AI lifts κ; the soldiers' done by robots is machines as arms, with AI officers before robot soldiers.

The endings read the people's share of the work, as now. What stays the machines' own is capability: effective compute against the tasks, and the energy and heat they draw.

## Other systems under the table

The same test applies past AI: whatever decides who does what or who gets what goes through the occupations and the markets; the planet's physics and the beliefs' forms stay as they are.

- **Stores** are food held as capital by the state, the church and the owners, selling when the price is high.
- **Works and the knowledge they keep** are capital too: the church's books, the state's records and the monuments slow forgetting by their stock.
- **Medicine** is the learned's work reaching each pyramid by its income.
- **The voyages and the settlers** carry occupations: colonists as farmers with their owners, captives as the unfree.
- **Energy's sources** are sectors of the one form: a deposit, a river, the sunlight as nature, the plant as capital.

## Who people are

**Identity.** Each occupation keeps its point on the torus, as each way of life and its elite do now (`eX`). Within a cell a mixing matrix sets who marries and talks with whom: much within a rank, less across ranks, the ways' X_WAY between the land uses, the cities mixing all. The owners, officials and officers are pulled toward the court's tongue, the rest toward their neighbours', so a conquest elite keeps its language for generations, then brings its subjects over or is absorbed by their numbers (Renfrew's elite dominance, synthesis, from memory).

**Beliefs.** Each occupation holds its shares over the cell's belief slots; each belief's version stays per cell, so the beliefs' cost grows in memory, not compute. Spread runs through the mixing matrix; the rulers' pull reaches owners, officials and officers first, the commons by contact. The pays read each occupation's own income and risk, so faith's insurance holds where life is insecure and the secular pole's leverage pays the industrial occupations (Norris and Inglehart by class). A belief's church is the clergy who hold it.

## The state and the church

What a state fields is its soldiers × their arms × coord(its officers) × cohesion × e^{z/Z_MIL}; war's toll falls on the soldiers first, then on the places fought over. κ is its officials' capacity, their number and learning against the people they administer, in place of the pen's literate pool. Sanction is its rulers' faith's clergy. Power, allegiance, cohesion, founding and conquest are kept.

## Constants

Carried over: the sectors' μ (MU, MU_IND), LAND_SH 0.4 as the fields' ν, ALPHA ⅓ as the city's α, THETA_I, CAP_F, the tithe's TITHE and K_TS, the exit's X_EXIT and K_COER, SW0 and T_SW, T_STD, Y_COMF, the AI's capability curves (THETA_C, GAP_P, SIGMA_G, X_MAX), the capital's wear (DELTA_F, DELTA_C, DELTA_R), Z_MIL.

New, each sector's or each occupation's, set in calibration: ν_s, α_s, θ_s, e_s, m_s; the expenditure system's subsistences and shares; the saving share; β, T_GEN and the barriers b; R_LIT and literacy's target; the tax t; the cognitive shares c_o; T_LAND and the trade's relaxation.

Gone: positions and C_E's role in them, C_CL, the ways' TH_W (now ν_s through the exit), the elites' δ, R_ELITE, R_CL, TILT, BETA_CITY and S_CITY_REF, U_SPEND and U_IND, S_CAP and S_WAGE, N_TAX and K_RENT (now t), PEN_K, F_PEN, L0, CAP_A, LIFT_MAX and E_AG (now the fields' energy), the spark's hazard (now the factory's adoption), S_RD and Q_R (the academy's budget), K_RSI, R_LEAK and CL_MAX's machinery (the knowledge's copying).

## What stays and what goes

Kept: the planet's coupling, nature's terms (soil, stores, seasons, herds, crops, farming's origins, the game and the fish, the resource maps), the archaics, the spread and the voyages (by occupation), the routes, energy's sources and their physics, AI's capability, the endings, the knowledge loop, the pathogens, the states, the beliefs' forms and mechanics, the identity torus.

Replaced: `classes.js`, the ways following the food mix, the cities' share, the foodshed and its feed (by trade), the single-good world economy and its regional split (by the sectors and the markets), saving and investment by class, office as a headcount per state, the pen's pool, AI's research channel and race machinery (by the tasks and the copying).

## Calibration

The people start from scratch on the climate as it stands. Social tables add targets the occupation table reads directly: Gregory King's England of 1688, Massie's 1759, Colquhoun's 1801, and the ancient inequality estimates (Milanovic, Lindert and Williamson 2011). Agrarian worlds ran ~80–90% rural, ~10% urban and 1–2% each of aristocracy and clergy; Britain's farmers fell from about a fifth of its workers in 1851 to under a tenth by 1911; prices add the long series (Allen's real wages, the Price Revolution's relative prices). All from memory, to check before they become targets. The surveys print a social table and a price table per state at dated points.

## Build

Built on branch `occupations` (2027-01-01 to 01-02) as one swap: `src/engine/occupations.js` in place of `classes.js` and the cities' feeding, with polities, peoples, beliefs and the knowledge loop reading it. Where the build departs from the sketch above:

- **The craft** is Cobb–Douglas in labour, energy and materials (EPS_CR, MAT_CR), so a dear input is economized rather than rationed, and the factory is adopted where it beats the craft's unit cost at the place's prices (Allen). The factory's output is still the world industrial economy's goods where it stands (`People.regional`): the seam a later pass takes out, when the engine's energy and capital move into the cells.
- **Clearing** is a bracketed solve per good (regula falsi, Illinois) swept over the three goods, not Newton: Newton stalled far from clearing. A good no one trades in a market is worth nothing there, and food left unmatched after clearing is rationed.
- **The choice** relaxes each share toward the ideal free distribution (its pool a head as cleared, over its premium) over T_GEN, rather than the logit's replicator; the fixed point is the same.
- **Food's demand** saturates toward F_MAX rations a head (a rich diet's land), so labour leaves the land as incomes rise; the linear system alone kept ~60% farming into industry.
- **Minds.** The clergy keep a weight of their own, R_CL, beside literacy: at a reader's 1 + R_LIT alone, learning fell to ~4% of the ideas. And a producer's own mind counts S_SELF of one to techniques where no owner organizes: at the whole of one the foragers' techniques ran 1.75× the calibrated loop's and industry came ~90 kyr early on Earth. With both, the minds a head and learning's share are the classes' (0.86, 0.35).
- **Demography** runs by class (the commons' capacity the land's, numbers × f^{1/ν}), with one pyramid a cell rather than one a class.
- **The state's budgets** are rates a head of its people, applied to the people each step, so a place that emptied between the states' steps doesn't inherit its budget.
- **Not built yet:** the merchants' margin on trade (the routes' pooling carries the trade as before); war through the markets (conscription, the army's food, blockade: war's toll still culls the owners and ruins into the commons); AI and robots as pseudo-occupations (the industrial economy's task CES still carries them); identity and beliefs by occupation (`ways` maps the table onto the five ways of life).

## Open

- The seam: the factory's output and capital still the world economy's.
- Whether the aristocracy's and the bourgeoisie's techniques stay one level a cell, or part into the land's and the city's.
- Cost: the occupations' step ~90 s of a draw's ~500 s headless.
