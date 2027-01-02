# Occupations: the people rebuilt around who does what

Design, 2027-01-01 (a9 and Claude), not yet built. It replaces the people's classes, ways of life, clergy, office and cities' share with one table per cell, and the economy's single good with four, in a single swap: the people aren't calibrated now, so breaking them all at once costs nothing that a piecemeal change would keep (a9). Marks as elsewhere: standard, synthesis, speculation, and "from memory" where a source is unchecked.

## Why

Each group arrived in its own batch with its own kind of state and its own law. Ways of life are shares that follow the food mix; elites are a share of each way relaxing to positions, growing by the famine deaths they escape; the clergy is a per-place share with a valve for surplus elites; office is a headcount per state that lives nowhere; the cities' size comes from the foodshed; saving uses class rates keyed to factor shares. Nothing holds an income, so each mechanism invented a proxy, and the proxies disagree: a claim moves elite numbers but never what commoners live on, so the strict pole's purse raises stress rather than relieving it.

The redesign gives every group in a cell an income, lets one law move people between groups as one law already moves them between cells, and makes the economy a graph of who makes what from what.

## The table

Each cell holds twelve occupations. Everyone eats food, and past their food buys goods and, with industry, energy; the table lists what each makes and what it uses to make it.

| Occupation | Makes | Uses | Paid from | Organized by |
|---|---|---|---|---|
| Foragers | food | | what they forage | themselves (no owners: Boehm's reverse dominance) |
| Herders | food; materials (wool, hides); energy (draft) | goods (tools) | the herds' increase | the aristocracy |
| Fishers | food | goods (boats, nets) | the catch | the aristocracy |
| Farmers | food; materials (fibre, timber); energy (wood, charcoal) | goods (tools); energy (draft, later fuel and fertilizer) | the harvest | the aristocracy |
| Miners | materials (ore, stone); energy (coal, then oil and gas) | goods (tools, pumps); energy | the mine's output | the aristocracy, then the bourgeoisie |
| Workers | goods (tools, arms, buildings, wares; with industry machines, compute, robots) | materials; energy | the city's sales | the bourgeoisie |
| Aristocracy | the rural sectors' organizing | goods | rents | |
| Bourgeoisie | the city's organizing | goods | profits | |
| Clergy | learning, schooling, sanction, alms | goods (books, buildings) | the church's tithe | |
| Officials | capacity κ: taxing, law, records | goods | the state's revenue | |
| Soldiers | force | goods (arms); energy (with industry) | the state's revenue | officers |
| Officers | force's organizing | goods | the state's revenue | |

So revenue splits cleanly: the state's pays soldiers, officers and officials, the church's pays the clergy, and a clergy gone secular is the academy. Each occupation in each cell holds its people (a share of the cell's pyramid), its income a head y_o, the income it is used to ȳ_o (its mean over T_STD), its point on the identity torus, its shares over the cell's belief slots, and for the working occupations an unfree share (serfs, slaves), so coercion is a number rather than a thirteenth occupation. Kinds within an occupation (a feudal aristocracy against a bureaucratic one, a guild town against a factory town) come from the numbers, not from types.

Three owner–worker pairs share one organizing form, today's coordination, Y = A E^μ L^{1−μ} against its best (`coord`): the aristocracy over the rural occupations, the bourgeoisie over the workers, the officers over the soldiers.

**Miners** (a9). Industry's fuel and ore come free of labour today, at a freight and a rent. Coal was labour-bound until its machines (Britain's ~1.1 million miners in 1913, near a twentieth of its workforce, from memory), so mining towns, their unions and their strikes need an occupation to stand on. Before industry a small one (under a percent) where ore is within reach; later the belt's robots do the work.

## The goods

Four rival goods, each fused from its sources by the role it plays (a9: fewer, broader sectors):

- **food**, eaten: a necessity, bought before anything else;
- **energy**, burned in use, every source one good: draft, wood and charcoal, water and wind, coal, oil and gas, then the renewables, fusion and space solar, its carbon booked by source (the climate's coupling);
- **materials**, embodied in what is built, every source one good: ore, stone, timber, fibre;
- **goods**, everything made: eaten up (wares), held as capital (tools, works, boats, factories, compute, robots), or issued to soldiers (arms).

Energy and materials stay apart though miners make both. Energy is used up with each unit of output at a low substitution (today's CES against the capital–labour bundle), it carries the carbon, and the land's energy against the mines' is Wrigley's organic economy and its escape: wood and draft compete with food for land, so before coal energy is land-bound, and coal lifts the bound (Pomeranz's ghost acres; both from memory). That replaces the fields' organic ceiling CAP_A with the land's own trade-off. Materials instead embody into the capital stock, and their geography differs (the ore map against the fossil map). Fusing coal with ore would lose both roles.

**Metals as a factor** (a9). Each sector's capital includes its tools, goods made of materials, and its output rises with its tools a worker, Y = A T^γ (…) (the elasticity speculation). So the bronze and iron ages come where ore within reach meets the knowledge to smelt it, arms the same for soldiers, and smelting draws energy (the charcoal forests; Darby's coke, from memory). With industry the same stock is its machines.

Beside the rival goods, four products that aren't used up: **knowledge** (techniques and learning), **capacity** (the officials'), **force** (the soldiers' and officers'), **sanction** (the clergy's). They're stocks or services everyone in reach draws on, so they sit in the graph as sources rather than flows.

**Prices.** With four goods something sets their relative prices. Goods are the numeraire (subsistence-years, as now). Energy and materials sell at their cost of supply, the miners' and the land's wages and the owners' rent, rising as the grades fall (Ricardo's rent, Lasky's rule kept), so they need no clearing. Food clears in each market, one scalar a step: a necessity's price is what a famine moves, so the entitlements run through it (Sen's, from memory), as do the terms between town and country. Within a sector, the intermediates (energy, materials) are fixed amounts per unit of output that fall with knowledge (Leontief's coefficients), and value added takes today's forms (Cobb–Douglas, AI's task CES): the usual nesting of a computable general equilibrium (standard).

## One accounting

Each cell keeps a social accounting matrix (Stone's, standard in form) over the four goods.

- **Output.** Each sector's, by today's forms: the food sectors from the land's capacity as worked (foraging, herding, fishing, the fields, with their soil, stores, seasons and herds), extraction from the resource maps, the city's from what its people can sell, with industry the market's bundle and AI's work as capital doing labour.
- **Claims.** Out of each sector's value added: the tithe τ to the church, the tax t at the state's capacity κ, the owners' claim (the organizer's μ and the rent's θ, Domar's exit against coercion as now), and the workers the rest. An unfree worker keeps subsistence and the owner takes the remainder.
- **Transfers.** The state's revenue pays its soldiers, officers and officials, its works and its court. The church's tithe pays its clergy. The strict pole's purse passes owners' income to workers, as alms toward faith and as the state's transfers toward secular, now as income.
- **Spending.** Each occupation eats first, buys goods and energy with what's left, and saves the rest. Where a market's food falls short its price rises and the shortfall falls on the lowest incomes, so a famine's toll follows entitlements rather than a rule for who escapes it.
- **Cities.** The city's occupations live on what is spent on its goods: the owners', the state's, the church's and the court's spending (Cantillon's landlords, standard in kind), the countryside's past its food, and trade. A city's size is the people that spending employs, its food along the foodshed's routes, bought with that income.

## Who does what

One potential, the spread's extended from cells to occupations: people go toward the occupation and the cell that pay most, net of the barriers between them. Each cohort coming of age chooses at 1/T_GEN and adults move more slowly, with a logit's target shares (standard discrete choice), s_o ∝ exp(β ln(y_o/ȳ) − b_o). An occupation's income a head falls as more enter (its claim shared by more, the land's and the grades' diminishing returns), so the choice settles where incomes are equal net of the barriers: the ideal free distribution across occupations as across land (Roy's model of occupational choice, standard, joined to the spread's: synthesis).

The barriers are the social structure's knobs:

- birth: children keep their parents' occupation at a closure a caste or guild raises;
- literacy, for the clergy and the officials alike (clerks were clerics): the schooled share the clergy teaches; a cloistered church's celibacy leaves it no births of its own, so it fills from outside;
- the owners: capital and birth, entry from below slow; an owner whose income falls below C_E ȳ_o holds his rank and counts as surplus, moving sideways to the clergy, the officials and the officers before down;
- the state's hiring: soldiers, officers and officials up to its revenue, its officers from the owners' sons first (the Junkers; the Teutonic Order is a sword whose officers were its aristocracy);
- the unfree: no exit, and captives carried where coerced labour earns most (kept).

Stress keeps its form. Immiseration reads the workers' own income against comfort; the elites' overproduction is ln⁺ of the owners', officers', officials' and clergy's standard over their income a head (Turchin's reading, in incomes rather than positions, from memory); fiscal strain is the soldiers unpaid.

## Births and deaths

The cell's pyramid stays one (`cohorts.js`). Each occupation's births and deaths come from its own income, food a head first, so its share moves by its rates against the cell's mean, beside the choice. The elite's growth past the commoners' (Clark's survival of the richest) and famine's incidence come out of the incomes, with no rate of their own.

## Capital and saving

Each occupation saves out of its income past its standard of need, so the owners save most because they have the surplus: Kaldor's class split as a consequence rather than two rates (synthesis). Saving buys goods held as capital. The aristocracy owns the land's (terraces, canals, wells, herds, boats, mines, tools), the bourgeoisie the city's (trade's stock, workshops, then factories, railways, the grid, datacenters, robots), the state its works, the church its buildings. Investment stays where it earns within its owners' state, and what a place takes past its own saving keeps its owners abroad (the drain, kept).

## The state and the church

The state's revenue is the tax at κ on its places' value added (the rents first, with industry the goods) and its vassals' tribute. It pays its soldiers, stationed where its borders are pressed, their officers, its officials, its works and its court, whose spending feeds its capital. κ is the officials' capacity: their number against the people they administer, organized as the other pairs are, so a state's reach is its bureaucracy (in place of the pen's literate pool). What it fields is its soldiers, organized by its officers, × cohesion × arms × e^{z/Z_MIL}, the arms goods made of metal. War's toll falls on the soldiers first, then on the places fought over. Power, allegiance, cohesion, founding and conquest are kept.

The church's revenue is its tithe on its holders' value added, by the strictness of what they hold. It pays its clergy and its buildings and gives its alms; its clergy teach (the schooled share), keep the books (forgetting slowed), sanction its rulers (cohesion) and study.

## Knowledge

Techniques come from those who use them: each sector's workers and owners, at their minds' weight and income, learning by doing, so Kremer's loop still runs on everyone. Learning comes from the clergy and later the academy, R_LRN a worker's minds, using goods (books, buildings), and from the cities' people, × their city's size^{β−1}. The domains, contact, copying, forgetting and the epistemic base are kept. With industry the academy and the bourgeoisie's labs are AI's researchers.

## Who people are

**Identity.** Each occupation keeps its point on the torus, as each way of life and its elite do now (`eX`). Within a cell a mixing matrix sets who marries and talks with whom: much within a rank, less across ranks, the ways' X_WAY between the land uses, the cities mixing all. The owners, officials and officers are pulled toward the court's tongue, the rest toward their neighbours'. So a conquest elite keeps its language for generations, then either brings its subjects over (Latin, Arabic, Turkish) or is absorbed by their numbers (the Normans, the Manchus): Renfrew's elite dominance as a mechanism (synthesis, from memory).

**Beliefs.** Each occupation holds its shares over the cell's belief slots; each belief's version stays per cell, so the beliefs' cost grows in memory, not compute. Spread runs by contact through the mixing matrix; the rulers' pull reaches owners, officials and officers first (cuius regio), the commons by contact. The pays read each occupation's own income and risk, so faith's insurance holds where life is insecure and the secular pole's leverage pays the industrial occupations: Norris and Inglehart by class, and a court that converts over a peasantry that keeps its folk religion. A belief's church is the clergy who hold it.

## What stays and what goes

Kept: the planet's coupling, the food sectors' capacities (soil, stores, seasons, herds, crops, farming's origins), the archaics, the spread and the voyages (by occupation), the routes and markets, the industrial economy's forms, energy's sources, AI, the endings, the knowledge loop, the pathogens, the states, the beliefs' forms and mechanics, the identity torus.

Replaced: `classes.js`'s positions and the elites' law, the clergy's valve, office as a headcount per state, the pen's literate pool, the ways following the food mix, the elites' famine escape δ, the cities' share rule and U_SPEND, saving's class rates, immiseration by the mean, the organic ceiling CAP_A, the one good.

## Calibration

The people start from scratch on the climate as it stands. Social tables add targets the occupation table reads directly: Gregory King's England of 1688, Massie's 1759, Colquhoun's 1801 (ranks, families and incomes), and the ancient inequality estimates (Milanovic, Lindert and Williamson 2011: agrarian elites taking most of what they could). Agrarian worlds ran ~80–90% rural, ~10% urban and 1–2% each of aristocracy and clergy; industry's shift moved Britain's farmers from about a fifth of its workers in 1851 to under a tenth by 1911 (all from memory, to check against sources before they become targets). The surveys print a social table per state at dated points.

## Build

One swap on branch `occupations`, built in an order that keeps it debuggable: the table, the goods, the accounting and the incomes; the prices; the choice; births and deaths; the state, the church and the arms; identity and beliefs by occupation; knowledge and the industrial economy wired to it. Then the people's calibration, with the climate round and the game after.

## Open

- Services under AI: the workers cover them; the endings' loss of human control reads their incomes.
- The routes' carriers, a loss on the food now: workers, or their own occupation.
- One pyramid a cell, or one an occupation (births and deaths by class with the cohorts' memory, at twelve times the cohorts' cost).
- Food's clearing: one scalar a market a step, bisected; stable where food is a necessity, to check under famine.
- Cost: the per-way arrays become per-occupation, about twice the per-cell state, and four goods' books beside them.
