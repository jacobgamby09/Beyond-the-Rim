# Beyond the Rim - Game Design Document

## Vision

Beyond the Rim is a mobile-first space incremental game about pushing from the outer rim toward the galactic core.

The player starts with a small base and a permanent scouting probe. The core fantasy is to discover nearby planets, send expeditions, extract resources, build colony vessels, turn discovered planets into resource machines, and gradually establish new forward bases closer to the galactic core.

The game should feel like an incremental exploration game rather than a factory sim, 4X strategy game, or combat tactics game.

Core identity:

> Production builds ships. Ships discover planets. Planets become machines. Machines help you push farther toward the galactic core.

Updated loop direction:

> Discover a planet. Prepare an expedition crew. Travel to the planet. Survey automatically. Resolve discoveries. Decide whether the planet is worth colonizing.

## Current Design Pillars

- **Exploration first**: the main screen is the galaxy map, not a dashboard.
- **Mobile-first**: every core action should work naturally on a phone-sized screen.
- **Incremental clarity**: resources, upgrades, timers, and progression should be readable at a glance.
- **Dopamine through discovery**: expedition returns should feel like small loot reveals.
- **Automation through colonization**: explored planets become passive resource generators.
- **Meaningful commitment**: built colony vessels can be converted into outposts.
- **No manual clicking economy**: resource generation should begin passively and grow through upgrades, expeditions, and outposts.

## Meta Goal

The long-term objective is to reach the **Galactic Core**.

Distance to the core is visible on the galaxy map. Progression should eventually happen through:

- discovering new planets
- colonizing useful planets
- unlocking farther routes
- building stronger vessels
- establishing forward bases closer to the core

## Prestige Concept

Prestige is planned as **Establish Forward Colony** or **Launch New Colony**.

The fiction: once the player has pushed far enough from the current base, travel times become inefficient. The civilization establishes a new base deeper toward the galactic core.

Prestige should not feel like a generic reset. It should feel like permanent galactic progress.

Potential prestige rewards:

- improved starting probe
- faster research
- better expedition odds
- start resources
- global production bonuses
- shorter early-game ramp

## Main Screen

The main screen is a full-screen galaxy map.

Current behavior:

- displays the home base
- displays discovered planets
- displays fogged/unknown planets as dim silhouettes
- supports pan and zoom
- shows compact resource overlay at the top
- shows distance to the galactic core
- planet tap opens a contextual action sheet
- active expedition shows a route from base to target

The main screen should avoid persistent side panels or dense dashboard UI.

## Planet Interaction Flow

Tapping a visible planet opens a small action sheet.

Current quick actions:

- **Send Expedition**
- **Inspect Planet**

For the home base, the action is:

- **Inspect Base**

Planet details live inside the full-screen inspection view, not on the galaxy map.

Current interaction update:

- A discovered but unvisited planet should have a sparse inspection UI.
- The primary available action is **Send Expedition**.
- Starting an expedition opens a crew assignment overlay.
- The player adds/removes crew with simple +/- controls.
- The overlay summarizes bonuses dynamically before launch.
- Once the ship arrives, surveying begins automatically.
- No extra "start expedition" click after arrival.

## Planet Inspection View

Inspection is a full-screen planet scene inspired by the visual references.

Current structure:

1. top nav
2. planet traits
3. large planet name
4. full visible planet
5. glass stat cards
6. survey progress
7. expected finds
8. outpost/colonization section
9. primary action

Rules:

- no large white background slab
- planet must be fully visible before info content begins
- text and cards should blend with the scene
- important actions remain obvious

Planned state-specific inspection behavior:

- **Unvisited**: mostly empty UI, with unknown survey data and a single launch action.
- **En Route**: travel status and estimated arrival.
- **Surveying**: survey progress, crew assignment summary, and upcoming unknown breakpoints.
- **Action Required**: highlighted discovery requiring player resolution.
- **Surveyed**: full known profile, found resource caches, generator sites, and colonization options.

## Probe

The player starts with a permanent scouting probe.

The probe:

- cannot be lost
- can scout planets
- can run basic expeditions
- gives discovery progress
- finds small amounts of loot
- prevents softlock

The probe cannot:

- colonize planets
- become an outpost
- function as a full colony vessel

## Ships and Colony Vessels

Built ships are strategic investments.

Current design:

- Shipyard unlocks colony vessel construction.
- Colony vessels can be converted into outpost cores.
- Converting a vessel into an outpost removes it from the active fleet.

The key choice:

> Use a vessel to keep exploring, or convert it into a resource-generating outpost.

Planned ship progression:

- ship speed
- fuel efficiency
- range
- crew capacity per ship
- number of simultaneously active ships
- ship module quality

Ship upgrades should primarily use **Alloy** and **Data**, with rare/global upgrades sometimes requiring **Artifacts**.

## Expeditions

Current expedition loop:

1. choose a planet
2. spend Fuel
3. wait for mission timer
4. receive loot
5. gain discovery progress
6. possibly find rare loot

Current expedition tell:

- animated line from base to destination
- glowing progress route
- moving signal particles
- pulsing destination ring

The previous small spaceship sprite was removed because it did not match the desired visual quality.

Current expedition loop:

1. inspect an unvisited/available planet
2. choose **Send Expedition**
3. assign crew in the expedition overlay
4. spend Fuel and launch
5. ship travels to the planet
6. survey starts automatically on arrival
7. survey progress reveals procedural discovery breakpoints
8. player sees reward preview, crew impact, and resolves findings when required
9. planet becomes eligible for colonization once sufficiently surveyed

The goal is fewer repetitive clicks and more meaningful decisions.

Current survey presentation:

- action-required discoveries appear as prominent reward cards near the survey progress
- reward cards show concrete loot/generator output before claiming
- crew impact explains why assigned crew mattered
- survey progress stays broad and unscripted; exact future breakpoints are not shown
- findings history stores secured discoveries and their rewards
- claim feedback appears as a short reward toast

## Crew

Crew should be a major progression layer over time.

Current design direction:

- Crew is not directly purchased like a normal resource.
- Crew comes through timed recruitment shipments/opportunities.
- When recruitment is ready, the player chooses between candidates.
- Resources improve the recruitment system rather than buying people directly.
- Crew assigned to expeditions is unavailable until the expedition resolves.
- Early game should be forgiving: failed danger checks should injure or delay crew before causing permanent loss.

Planned crew types:

- **Scouts**: increase survey speed and exploration consistency.
- **Engineers**: improve generator discovery odds and generator quality/output.
- **Scientists**: improve Data, anomaly, insight, and rare discovery odds.
- **Security**: handle monsters/hazards and reduce expedition failure risk.

Recruitment upgrades may improve:

- recruitment interval
- number of candidate choices
- number of recruits accepted per shipment
- crew capacity
- chance for specific crew types
- recruit quality
- injury recovery speed

Crew upgrade loot:

- **Scout Badges** or similar: improve Scouts.
- **Engineering Manuals** or similar: improve Engineers.
- **Science Archives** or similar: improve Scientists.
- **Tactical Gear** or similar: improve Security.

Exact naming is not final. The important rule is that crew progression comes from expedition loot and infrastructure, not direct purchase.

## Resources

Current resources:

- **Fuel**: powers probe routes and early expansion.
- **Alloy**: builds upgrades, vessels, and outpost infrastructure.
- **Data**: unlocks sensors, thrusters, and deeper survey tools.
- **Artifacts**: rare progression pieces from unusual finds.

The early economy should remain simple. More specific resources can be introduced later only when they serve a clear progression purpose.

Resource roles:

- **Fuel** is the exploration constraint. It pays for travel and should remain meaningful. Longer trips should require saving or better efficiency.
- **Alloy** is the construction resource. It builds/upgrades ships, outposts, and physical infrastructure.
- **Data** is the insight/research resource. It improves scanning, survey systems, navigation, and technical upgrades.
- **Artifacts** are rare rule-changing resources. They should unlock or improve broad, game-lasting effects.
- **Crew loot** improves specific crew types and gives expedition discoveries another long-term reward category.

Current recommended early resource set:

- Fuel
- Alloy
- Data
- Artifacts
- Scout upgrade loot
- Engineer upgrade loot
- Scientist upgrade loot
- Security upgrade loot

Avoid giving every system its own core currency. Use a small core economy with specialized loot for crew progression.

## Planet Lifecycle

Planned/partially implemented lifecycle:

1. **Unknown/Fogged**
2. **Known**
3. **Surveying**
4. **100% Discovered**
5. **Colonized**
6. **Upgraded Outpost**

Design intent:

- planets should have finite discovery value
- important one-time discoveries should eventually run out
- colonized planets become long-term passive resource generators

Current map states:

- **Greyed/Out of Range**: known to exist, but current equipment cannot inspect or travel there.
- **Discovered/New**: visible and available, but never visited; should show a `New` marker.
- **En Route**: expedition is traveling there.
- **Surveying**: expedition has landed and is automatically surveying.
- **Action Required**: a discovery breakpoint has produced something requiring player attention.
- **Surveyed**: planet has no unknown survey breakpoints remaining.
- **Colonized**: planet has an active outpost/generator economy.

Surveying shows progress on the galaxy map as a small progress bar under the planet marker.

## Outposts

When a planet reaches 100% discovery, it can be colonized if the player has a colony vessel and enough resources.

Current outpost examples:

- Mining Outpost
- Fuel Depot
- Research Station
- Heavy Mine
- Scanner Array

Outposts currently provide passive resource income and can be upgraded.

Future direction:

- small planet-specific specialization paths
- avoid huge talent trees per planet
- make planets feel like small machines with identity

Generator discoveries:

- Some discoveries are **one-time caches**, which award resources immediately.
- Some discoveries are **generator sites**, which only become active after colonization.
- Generator quality and type should be influenced by planet type, planet size/richness, and crew composition.

## Upgrades

Current base upgrades:

- **Refinery**: increases Fuel/sec.
- **Deep Sensors**: increases discovery per mission.
- **Efficient Thrusters**: reduces mission time.
- **Shipyard**: unlocks colony vessel construction.

Upgrade philosophy:

- upgrades should feel meaningful
- prefer rule changes and noticeable multipliers over tiny invisible bonuses
- unlocks should create new decisions

Planned upgrade categories in a single large talent tree:

- **Navigation**: speed, range, fuel efficiency, simultaneous ships.
- **Surveying**: survey speed, breakpoint insight, scanner accuracy.
- **Colonization**: outpost cost, generator output, planet development.
- **Crew**: recruitment, capacity, training, injury recovery.
- **Ancient Tech**: artifact-powered global modifiers and special unlocks.

The current preference is one large branching talent tree rather than several separate trees.

Resource usage by upgrade family:

- Ship upgrades: Alloy + Data.
- Scanner/survey upgrades: Data + Alloy.
- Crew upgrades: crew-specific loot + Data.
- Outpost upgrades: Alloy + known generator sites.
- Artifact upgrades: Artifacts, often with Data or other support costs.

Artifacts should feel powerful and rare. Example artifact effects:

- +10% ship speed
- +10% generator output
- +5% rare discovery chance
- +1 recruitment candidate
- -5% fuel cost
- unlock special talent tree nodes

## Procedural Planet Discoveries

Planets should be partially procedural. Their type and size define the shape of what can be found, but exact discoveries should be rolled from weighted tables.

Important rules:

- Planet type gives identity and biases.
- Planet size influences number of discovery breakpoints.
- Planet richness influences reward quality.
- Planet danger influences monster/hazard frequency and reward upside.
- Crew composition modifies discovery odds and outcomes.
- Scanner upgrades gradually reveal more information before launch.

Discovery categories:

- low one-time resource cache
- medium one-time resource cache
- high one-time resource cache
- resource generator site
- monster/hazard
- rare loot
- crew upgrade loot
- route clue or insight

Example baseline discovery table:

- Low one-time resource: 30%
- Medium one-time resource: 25%
- High one-time resource: 5%
- Resource generator: 15%
- Monster/hazard: 15%
- Rare loot: 10%

This table should be modified by planet type, size, richness, danger, crew, and upgrades.

Monster/hazard MVP:

- A monster/hazard requires a Security threshold.
- If Security is too low, the expedition can fail, retreat, lose loot, pause survey, or injure crew.
- Early game should prefer injury/delay over permanent crew death.

See `PLANET_CATALOG.md` for the current planet generation catalog.

## Active Abilities

Active abilities are not currently implemented.

Discussed examples:

- Emergency Burn
- Deep Scan
- Overclock Refinery

Current stance:

- they may become unlockable systems later
- they should not be start actions
- they should not become mandatory cooldown chores

## Current Prototype Scope

Implemented:

- Vite/React prototype
- mobile-first galaxy map
- resource overlay
- pan/zoom map
- planet quick actions
- full-screen planet inspection
- base inspection
- expedition timer
- animated expedition route
- expedition crew assignment overlay with +/- controls
- automatic travel -> survey -> action-required expedition phases
- map state badges and survey progress bars
- procedural discovery breakpoints for generated planets
- first crew roster and crew bonus model
- reward preview cards and crew impact text
- findings history with claimed reward chips
- loot/discovery rewards
- base upgrades
- shipyard unlock
- colony vessels
- outpost creation and upgrades
- visual direction document
- planet catalog document
- README
- changelog

## Open Design Questions

- What should the first 10 minutes feel like in exact pacing?
- How often should expedition loot feel exciting?
- Should route discovery be its own resource/progression layer?
- How should planet depletion work in practice?
- What is the first forward colony/prestige milestone?
- Should combat exist, or should hazards remain abstract?
- What is the right balance between idle waiting and active decisions?
- What is the first version of recruitment timing and candidate choice?
- How many crew should the first ship carry?
- Which scanner upgrades reveal exact odds vs broad categories?
- How much should crew modify discovery odds before it becomes mandatory optimization?

## Development Rules

- Keep this `GDD.md` updated when core mechanics or direction changes.
- Keep `CHANGELOG.md` updated for every meaningful update.
- Keep `VISUAL.md` updated when visual direction or UI rules change.
- Commit and push completed updates to GitHub by default.
