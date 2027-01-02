# World

An Earth-like planet on one globe, from plate tectonics to weather and people, every layer coupled. A submodule of a9l.im at `projects/world` (github.com/a9lim/world); the parent's `AGENTS.md` covers the shared layer, the design rules and the build.

## Running and checking

From the parent root, `node tools/sims/serve.mjs 8790` and open `/world/`. URL options: `?seed=` names the planet (default `earth`, today's Earth), `?scenario=people` (`&ending=1a`…`3b` forces an ending), `?level=` the engine's grid.

```bash
node --test 'tests/*.test.mjs'         # the suite, ~10 s (GPU tests skip without Dawn: `cd tests && npm ci` once)
node --test 'tests/gpu-*.test.mjs'     # the GPU tests alone
for f in main.js colors.js src/*.js src/*/*.js; do node --check "$f"; done
node tools/climate-check.mjs earthlike # a seeded planet's settled climate (or `earth`)
node tools/earth/climate-score.mjs     # today's Earth against observations (tools/earth/README.md)
node tools/people/earth-score.mjs      # the people against where people live now
node tools/people/states-survey.mjs '{}' 8                                   # states and classes over eight draws
node tools/people/faiths-survey.mjs '{}' 0                                   # the faiths through one draw, dated (TO=, PROF=1, DEBUG=1)
node tools/planet-run.mjs earthlike 600 1000 10 '{"CARBON":{"FIXED":220}}'   # the coupled planet headless
node tools/people-run.mjs earthlike 5e6 '{}'                                 # the people headless (LIVE=1: beside a live planet)
node tools/engine-cost.mjs 7 20 0.5 earthlike gpu                            # the plate step's cost by part
```

Other tools document their arguments in their headers. `window.__world` exposes the page's mirrors (`P`, `tec`, `land`, `climate`, `ice`, `carbon`, `year`), `engine`, `globe`, `camera`, `scheduler`, `setMap(name)`, `setDial(log₁₀ yr/s)`, `tick(now)` (one frame), `prof`, `engineProf`, `gpuScale`, `LEVEL`, `people` (`people.msg.bad`: the first non-finite number) and `follow` (`follow.scale`; `FOLLOW` in `src/clock.js`).

## Layout

```
earth/              today's Earth on the level-7 grid, and its mantle's slabs (made by tools/earth/)
boot.js             the page's first module: seed, level, the engine's thread started at once
main.js             the page: clock, snapshots, views, scenarios, captions, figures, input, the loop
src/grid/           the geodesic grid, its operators, transfers, multigrid, the coast across scales
src/engine/         the model, no DOM, a file per layer; planet.js steps them; worker.js, people-worker.js;
                    pool.js runs per-cell loops on threads (kernels.js registers them)
src/gpu/            device.js, hierarchy.js, each layer's GPU path
src/render/         the globe and its shader, the overlay, the key, the chart, figures, the sky
tests/              node:test; gpu-*.test.mjs run on Dawn
tools/              headless runs, surveys, fits; earth/ (Earth's data, scoring), people/ (cached openings),
                    game/ (the rules toy, outside the model)
docs/MODEL.md       equations, constraints, calibration targets
docs/ROADMAP.md     the work ahead, parked and landed, and what lies outside the batches
docs/CALIBRATION.md where the model departs from its targets, what was tried, what's next
docs/OCCUPATIONS.md the people's occupations: the design, and where the build departs from it
about.md            the public about panel
```

## Working on it

- Claims are marked standard, synthesis or speculation, and "from memory" where unchecked. A reference, DOI or URL recalled from memory is often wrong, so `about.md`'s are checked against the live source.
- Each source file's header documents its layer (MODEL.md is the map), so one that drifts from its code misleads.
- Tests guard what running the sim wouldn't show: conservation, analytic oracles, exact steps, determinism, CPU–GPU parity, one small seeded case per mechanism whose failure would be silent. A snapshot of a tuned value fails on every retune and catches nothing silent; the scores in `tools/` track those.
- Per-cell state has a CPU reference: the headless tools and tests run without a GPU. Kernels bind at most eight storage buffers, WebGPU's default per stage (`device.js` asks no more).
- Per-cell loops on the pool: a function over a range of cells, run with `yield* parallel(name, f, …)` (`parallelSync` outside generators), registered in `kernels.js`, its arrays from `shared` (others are refused: a thread would write a copy), its arguments in `tests/pool.test.mjs` (it fails on a kernel without them). The pool is exact: sums stay sequential passes and scatters become gathers in scatter order, so it matches a run without it to the bit. A posted shared array is shared, not copied. The people's worker has its own pool.
- WGSL compiles only in browsers and Dawn. The GPU tests compile the engine's and the weather's kernels, not the globe's shader, so the globe's errors show only in the page's console. `fwidth` outside uniform control flow fails WGSL's uniformity analysis.
- Marks are drawn twice: in the globe's shader and in the key (`src/render/key.js`), the Zones classes also in `figures.js` (`zonePattern`), and nothing checks that they agree.
- Tuning is on today's Earth. A tune compensates with whatever constants it holds (after moist static energy it darkened bare ground, keeping the compensation that round was to remove), so since 2026-11-30 a climate change is re-scored, and re-tuned with `tools/earth/tune.mjs` (a few rounds, on a copy of `src/`, `earth/`, `tools/earth/`: each evaluation is a fresh process importing the tree) only where the score worsens past what the change meant to move. Seeded planets ride on Earth's tuning, hence `earthlike`'s shift (`climate-check.mjs`) in the report. `tools/people/planet.mjs`'s `VERSION` keys the people's cached openings, so a climate moved without a bump leaves them on the old one.
- Calibration runs in two stages, an order a9 set on 2026-11-25: the climate as close to Earth's as it goes; then the people toward the history of an alternate Earth on that climate. The second starts by reading the settled climate and sketching how history would run on it (in `docs/MODEL.md`); the people's targets come from the sketch (redone when the climate moves), and history's numbers are a sanity range.
- Retunes and releases have run slim since 2026-11-30 (a9): the fewest draws that show the thing (a draw on Earth to the dial ~2.5 min). One draw before farming for what goes by land (that era barely differs between draws; crossings by sea are chance); past it, two to probe a mechanism and four (`earth-score.mjs`'s default) to retune or release, eight when a decision rests on a difference within four's noise. Retunes go by mechanism, not search (before industry a draw is chaotic in every constant); the states survey is for what it alone reads. A release has meant the suite, four draws if the people moved, the climate score if the climate did, and the page's console; MODEL.md's people rows are the latest such medians, dated.
- The one red is where the mantle reaches the surface (ridges, arcs, hotspots, flood basalts, eruptions) and the people. Ocean prussian, land umber (`colors.js`).
- A hidden browser pane runs as a background page: `tick()` drives its frames, and its timings run slow.
