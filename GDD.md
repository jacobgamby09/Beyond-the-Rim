# Beyond the Rim - Game Design Document

## Vision

Beyond the Rim is a mobile-first space incremental game about pushing from the outer rim toward the galactic core.

The player starts with a small base and a permanent scouting probe. The core fantasy is to discover nearby planets, send expeditions, extract resources, build colony vessels, turn discovered planets into resource machines, and gradually establish new forward bases closer to the galactic core.

The game should feel like an incremental exploration game rather than a factory sim, 4X strategy game, or combat tactics game.

Core identity:

> Production builds ships. Ships discover planets. Planets become machines. Machines help you push farther toward the galactic core.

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

## Resources

Current resources:

- **Fuel**: powers probe routes and early expansion.
- **Alloy**: builds upgrades, vessels, and outpost infrastructure.
- **Data**: unlocks sensors, thrusters, and deeper survey tools.
- **Artifacts**: rare progression pieces from unusual finds.

The early economy should remain simple. More specific resources can be introduced later only when they serve a clear progression purpose.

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
- loot/discovery rewards
- base upgrades
- shipyard unlock
- colony vessels
- outpost creation and upgrades
- visual direction document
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

## Development Rules

- Keep this `GDD.md` updated when core mechanics or direction changes.
- Keep `CHANGELOG.md` updated for every meaningful update.
- Keep `VISUAL.md` updated when visual direction or UI rules change.
- Commit and push completed updates to GitHub by default.
