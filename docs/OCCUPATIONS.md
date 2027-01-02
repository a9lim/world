# Occupations: the people rebuilt around who does what

Design, 2027-01-01 (a9 and Claude), not yet built. It replaces the people's classes, ways of life, clergy, office and cities' share with one table per cell, in a single swap: the people aren't calibrated now, so breaking them all at once costs nothing that a piecemeal change would keep (a9). Marks as elsewhere: standard, synthesis, speculation, and "from memory" where a source is unchecked.

## Why

Each group arrived in its own batch with its own kind of state and its own law. Ways of life are shares that follow the food mix; elites are a share of each way relaxing to positions, growing by the famine deaths they escape; the clergy is a per-place share with a valve for surplus elites; office is a headcount per state that lives nowhere; the cities' size comes from the foodshed; saving uses class rates keyed to factor shares. Nothing holds an income, so each mechanism invented a proxy, and the proxies disagree: a claim moves elite numbers but never what commoners live on, so the strict pole's purse raises stress rather than relieving it.

The redesign gives every group in a cell an income, and lets one law move people between groups as one law already moves them between cells.

## The table

Each cell holds eleven occupations, a sector by a rank:

| Occupation | Sector | Lives on | Organized by |
|---|---|---|---|
| Foragers | wild food | the wild food, the game | themselves (no owners: Boehm's reverse dominance) |
| Herders | pasture | the herds' increase | the aristocracy |
| Fishers | water | the catch | the aristocracy |
| Farmers | fields | the harvest | the aristocracy |
| Miners | extraction | ore, coal, later oil and gas | the aristocracy, then the bourgeoisie |
| Workers | the city | crafts, then industry and services | the bourgeoisie |
| Aristocracy | rural owners | rents on land, herds, boats and mines | |
| Bourgeoisie | urban owners | trade's stock, then factories, then compute and robots | |
| The learned | learning | the tithe, the state's pen, later research and schooling | |
| Soldiers | arms | the sword's pay | officers |
| Officers | arms | the sword's pay | |

Each occupation in each cell holds its people (a share of the cell's pyramid), its income a head y_o, the income it is used to ȳ_o (its mean over T_STD), its point on the identity torus, its shares over the cell's belief slots, and for the working occupations an unfree share (serfs, slaves), so coercion is a number rather than a twelfth occupation. Kinds within an occupation (a feudal aristocracy against a bureaucratic one, a guild town against a factory town) come from the numbers, not from types.

Three owner–worker pairs share one organizing form, today's coordination, Y = A E^μ L^{1−μ} against its best (`coord`): the aristocracy over the rural occupations, the bourgeoisie over the workers, the officers over the soldiers.

**Miners** (a9's addition). Industry's fuel and ore come free of labour today, at a freight and a rent. Coal was labour-bound until its machines (Britain's ~1.1 million miners in 1913, near a twentieth of its workforce, from memory), so mining towns, their unions and their strikes need an occupation to stand on. Before industry, a small one (under a percent) where ore is within reach: metal for tools and arms, silver for coin (Laurion, Potosí). Later the belt's robots do the work.

## One accounting

Each cell keeps a social accounting matrix (Stone's, standard in form), in subsistence-years as now.

- **Output.** Each sector's, by today's forms: the food sectors from the land's capacity as worked (foraging, herding, fishing, the fields, with their soil, stores, seasons and herds), extraction from the resource maps, the city's from what its people can sell, with industry the market's bundle, and AI's work as capital doing labour (the task CES). Learning and arms produce nothing sold: transfers pay them.
- **Claims.** Out of each sector's output: the tithe τ to the learned, the tax t at the state's capacity κ, the owners' claim (the organizer's μ and the rent's θ, Domar's exit against coercion as now), and the workers the rest. An unfree worker keeps subsistence and the owner takes the remainder.
- **Transfers.** The state's revenue pays the sword (soldiers and officers), the pen (the learned it hires), its works and its court. The church's tithe pays its learned. The strict pole's purse passes owners' income to workers, as alms toward faith and as the state's transfers toward secular, now as income.
- **Spending.** Each occupation eats first, buys goods with what's left, and saves the rest. Food goes by income: where a place's food falls short, the shortfall falls on the lowest incomes first, so a famine's toll follows entitlements (Sen's, from memory) rather than a rule for who escapes it.
- **Cities.** The urban occupations live on what is spent on the city's goods: the owners', the state's and the court's spending (Cantillon's landlords, standard in kind), the countryside's past its food, and trade. A city's size is the people that spending employs, and its food comes along the foodshed's routes, bought with that income.

## Who does what

One potential, the spread's extended from cells to occupations: people go toward the occupation and the cell that pay most, net of the barriers between them. Each cohort coming of age chooses at 1/T_GEN and adults move more slowly, with a logit's target shares (standard discrete choice), s_o ∝ exp(β ln(y_o/ȳ) − b_o). An occupation's income a head falls as more enter (its claim shared by more, the land's diminishing returns), so the choice settles where incomes are equal net of the barriers: the ideal free distribution across occupations as across land (Roy's model of occupational choice, standard, joined to the spread's: synthesis).

The barriers are the social structure's knobs:

- birth: children keep their parents' occupation at a closure a caste or guild raises;
- the learned: literacy, and a cloistered church's celibacy, which leaves it no births of its own, so it fills from outside;
- the owners: capital and birth, entry from below slow; an owner whose income falls below C_E ȳ_o holds his rank and counts as surplus, moving sideways to the learned and the officers before down;
- arms: the state hires up to the sword's budget, its officers from the owners' sons first (the Junkers; the Teutonic Order is a sword whose officers were its aristocracy);
- the unfree: no exit, and captives carried where coerced labour earns most (kept).

Stress keeps its form. Immiseration reads the workers' own income against comfort; the elites' overproduction is ln⁺ of the owners', officers' and learned's standard over their income a head (Turchin's reading, in incomes rather than positions, from memory); fiscal strain is the sword unpaid.

## Births and deaths

The cell's pyramid stays one (`cohorts.js`). Each occupation's births and deaths come from its own income, food a head first, so its share moves by its rates against the cell's mean, beside the choice. The elite's growth past the commoners' (Clark's survival of the richest) and famine's incidence come out of the incomes, with no rate of their own.

## Capital and saving

Each occupation saves out of its income past its standard of need, so the owners save most because they have the surplus: Kaldor's class split as a consequence rather than two rates (synthesis). The aristocracy owns the land's works (terraces, canals, wells, herds, boats, mines), the bourgeoisie the city's (trade's stock, factories, railways, the grid, datacenters, robots). Before industry saving builds works, the land's and the monuments, in place of the cities' labour sent back to the land. Investment stays where it earns within its owners' state, and what a place takes past its own saving keeps its owners abroad (the drain, kept).

## The state

Revenue is the tax at κ on its places' incomes (the rents first, with industry the goods) and its vassals' tribute. It spends on the sword, stationed where its borders are pressed, the pen, its works and its court, whose spending feeds its capital. What it fields is its soldiers, organized by its officers, × cohesion × arms × e^{z/Z_MIL}, the arms from the miners' metal and, with industry, the factories. War's toll falls on the soldiers first, then on the places fought over. κ's floor is still the pen's, the learned it can hire. Power, allegiance, cohesion, founding and conquest are kept.

## Knowledge

Minds by occupation: a worker's 1, an owner's R_OWN, the learned R_LRN, the cities' occupations × their city's size^{β−1}, each × a research intensity rising with its own income. The learned's and the cities' ideas lean to learning, the rest to their own sector's production. The domains, contact, copying, forgetting and the epistemic base are kept. With industry the learned are the academy and, with the bourgeoisie's labs, AI's researchers.

## Who people are

**Identity.** Each occupation keeps its point on the torus, as each way of life and its elite do now (`eX`). Within a cell a mixing matrix sets who marries and talks with whom: much within a rank, less across ranks, the ways' X_WAY between the land uses, the cities mixing all. The owners and officers are pulled toward the court's tongue, the rest toward their neighbours'. So a conquest elite keeps its language for generations, then either brings its subjects over (Latin, Arabic, Turkish) or is absorbed by their numbers (the Normans, the Manchus): Renfrew's elite dominance as a mechanism (synthesis, from memory).

**Beliefs.** Each occupation holds its shares over the cell's belief slots; each belief's version stays per cell, so the beliefs' cost grows in memory, not compute. Spread runs by contact through the mixing matrix; the rulers' pull reaches owners and officers first (cuius regio), the commons by contact. The pays read each occupation's own income and risk, so faith's insurance holds where life is insecure and the secular pole's leverage pays the industrial occupations: Norris and Inglehart by class, and a court that converts over a peasantry that keeps its folk religion. A belief's clergy is the learned who hold it, and a learned occupation gone secular is the academy.

## What stays and what goes

Kept: the planet's coupling, the food sectors' capacities (soil, stores, seasons, herds, crops, farming's origins), the archaics, the spread and the voyages (by occupation), the routes and markets, the industrial economy's forms, energy, AI, the endings, the knowledge loop, the pathogens, the states, the beliefs' forms and mechanics, the identity torus.

Replaced: `classes.js`'s positions and the elites' law, the clergy's valve, office as a headcount per state, the ways following the food mix, the elites' famine escape δ, the cities' share rule and U_SPEND, saving's class rates, immiseration by the mean.

## Calibration

The people start from scratch on the climate as it stands. Social tables add targets the occupation table reads directly: Gregory King's England of 1688, Massie's 1759, Colquhoun's 1801 (ranks, families and incomes), and the ancient inequality estimates (Milanovic, Lindert and Williamson 2011: agrarian elites taking most of what they could). Agrarian worlds ran ~80–90% rural, ~10% urban and 1–2% each of aristocracy and clergy; industry's shift moved Britain's farmers from about a fifth of its workers in 1851 to under a tenth by 1911 (all from memory, to check against sources before they become targets). The surveys print a social table per state at dated points.

## Build

One swap on branch `occupations`, built in an order that keeps it debuggable: the table, the accounting and the incomes; the choice; births and deaths; the state and its arms; identity and beliefs by occupation; the knowledge and the economy wired to it. Then the people's calibration, with the climate round and the game after.

## Open

- Metals before industry: a factor of production, or only arms and works (the smaller start).
- The pen: the learned the state hires, or an occupation of officials of its own (the mandarins, the Prussian civil service) if their politics part from the clergy's.
- Services under AI: the workers cover them; the endings' loss of human control reads their incomes.
- The routes' carriers, a loss on the food now: workers, or their own occupation.
- One pyramid a cell, or one an occupation (births and deaths by class with the cohorts' memory, at eleven times the cohorts' cost).
- Cost: the per-way arrays become per-occupation, about twice the per-cell state.
