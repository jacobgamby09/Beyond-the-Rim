# Planet Catalog

This catalog defines the first draft of how planets can be generated in Beyond the Rim.

The goal is not to hand-script every planet. The goal is to define planet archetypes with clear visual identity, gameplay bias, discovery tables, and crew recommendations.

## Generation Model

Each planet should be generated from:

- **Type**: the planet archetype.
- **Size**: determines approximate number of discovery breakpoints.
- **Richness**: modifies reward quality and generator strength.
- **Danger**: modifies monster/hazard frequency and reward upside.
- **Distance**: affects Fuel cost and travel time.
- **Discovery Table**: weighted possible outcomes.
- **Visual Recipe**: colors, markings, glow, and surface motifs.

Visual references live in `Visuals/` and should be treated as mood/reference packs, not exact final assets.

Recommended reference mapping:

| Reference | Best Use |
| --- | --- |
| `planet-pack-neon-grid.png` | clean readable map planets |
| `planet-pack-colorful-icons.png` | broad early archetype variety |
| `planet-pack-bright-grid.png` | cheerful early-game worlds |
| `planet-pack-anomaly-set.png` | anomaly, signal, hazard, and rare worlds |
| `planet-pack-elemental-orbs.png` | frozen, volcanic, energy, and exotic worlds |
| `planet-pack-orbital-machines.png` | artificial, colonized, machine, or late-game worlds |

## Size

Size affects number of breakpoints and approximate planet scale.

| Size | Breakpoints | Notes |
| --- | ---: | --- |
| Tiny | 2-3 | Fast survey, low upside |
| Small | 3-4 | Early-game friendly |
| Medium | 4-6 | Standard planet |
| Large | 6-8 | Longer survey, better potential |
| Huge | 8-10 | Major targets, higher variance |

Breakpoints should not be locked to exact reward categories. Each breakpoint rolls from the planet's weighted discovery table.

## Richness

| Richness | Effect |
| --- | --- |
| Poor | Lower cache sizes and weaker generators |
| Normal | Baseline |
| Rich | Better caches and stronger generator sites |
| Pristine | Rare, high generator quality and better rare loot odds |

## Danger

| Danger | Effect |
| --- | --- |
| Low | Minimal hazard/monster risk |
| Moderate | Occasional hazard checks |
| High | Better rewards, meaningful Security checks |
| Extreme | Late-game only; high risk and unique rewards |

Early game should mostly use Low and Moderate danger.

## Discovery Categories

Baseline discovery table before planet modifiers:

| Category | Baseline Weight | Description |
| --- | ---: | --- |
| Low one-time resource | 30 | Small immediate cache |
| Medium one-time resource | 25 | Better immediate cache |
| High one-time resource | 5 | Large immediate cache |
| Resource generator | 15 | Passive site after colonization |
| Monster/hazard | 15 | Security check or expedition complication |
| Rare loot | 10 | Artifact, rare crew loot, route clue, or unique find |

Additional category to blend into specific planet tables:

| Category | Use |
| --- | --- |
| Crew upgrade loot | Used when the planet type supports training finds |
| Route clue | Used on signal/anomaly/ruin planets |
| Insight | Reveals planet/wiki/scanner information |

## Crew Modifiers

Crew should alter odds and outcomes without making every mission feel solved by one exact formula.

| Crew | Primary Effect | Secondary Effect |
| --- | --- | --- |
| Scouts | Faster survey | Better chance to reveal extra information |
| Engineers | Better generator outcomes | Improved Alloy/Fuel infrastructure finds |
| Scientists | Better rare/anomaly outcomes | More Data and route insight |
| Security | Handles monsters/hazards | Reduces injury/failure chance |

## Initial Planet Types

### Barren / Dust

Early rocky worlds and moons. Good first targets.

Visual recipe:

- orange, tan, rust, ochre
- crater markings
- dry glow
- small bright highlights

Resource bias:

- Alloy: high
- Fuel: low-medium
- Data: low
- Artifacts: low

Discovery bias:

| Category | Weight |
| --- | ---: |
| Low one-time resource | 32 |
| Medium one-time resource | 27 |
| High one-time resource | 6 |
| Resource generator | 17 |
| Monster/hazard | 8 |
| Rare loot | 10 |

Possible caches:

- Surface Scrap Field: Alloy
- Buried Cargo Pod: Alloy + Data
- Fuel Canister Wreck: Fuel

Possible generators:

- Metal Ridge: Alloy/sec
- Shallow Core Seam: Alloy/sec
- Solar Flats: Fuel/sec or outpost efficiency

Possible hazards:

- Dust Collapse
- Micro-Meteor Swarm

Recommended crew:

- Scouts for fast early survey
- Engineers for generator quality

### Frozen

Ice-heavy planets and moons. Primary early Fuel economy candidates.

Visual recipe:

- cyan, white, pale blue
- icy bands
- soft glow
- circular frost patches

Resource bias:

- Fuel: high
- Alloy: low
- Data: low-medium
- Artifacts: low-medium

Discovery bias:

| Category | Weight |
| --- | ---: |
| Low one-time resource | 28 |
| Medium one-time resource | 24 |
| High one-time resource | 6 |
| Resource generator | 20 |
| Monster/hazard | 12 |
| Rare loot | 10 |

Possible caches:

- Ice Pocket: Fuel
- Frozen Supply Crate: Fuel + Alloy
- Cryo Data Fragment: Data

Possible generators:

- Subsurface Ice Vein: Fuel/sec
- Cryo Pump Site: Fuel/sec
- Geothermal Melt Channel: Fuel/sec + minor Data

Possible hazards:

- Freezing Storm
- Ice Burrow Collapse

Recommended crew:

- Engineers for Fuel generator quality
- Security for harsh environment checks

### Metallic

Dense metal-heavy planets. Strong construction economy targets.

Visual recipe:

- bronze, steel, copper, deep orange
- hard shadows
- metallic bands
- reflective highlights

Resource bias:

- Alloy: very high
- Fuel: low
- Data: low
- Artifacts: low

Discovery bias:

| Category | Weight |
| --- | ---: |
| Low one-time resource | 26 |
| Medium one-time resource | 29 |
| High one-time resource | 8 |
| Resource generator | 20 |
| Monster/hazard | 9 |
| Rare loot | 8 |

Possible caches:

- Exposed Ore Field: Alloy
- Dense Alloy Pocket: Alloy
- Broken Mining Drone: Alloy + crew loot

Possible generators:

- Core Drill Site: Alloy/sec
- Magnetite Ridge: Alloy/sec
- Automated Foundry Ruins: Alloy/sec + Data

Possible hazards:

- Unstable Crust
- Magnetic Storm

Recommended crew:

- Engineers
- Scouts

### Signal

Unusual planets with artificial or anomalous signals. Strong Data/rare progression targets.

Visual recipe:

- purple, magenta, cyan
- unnatural glow
- clean signal rings
- strange surface marks

Resource bias:

- Data: high
- Artifacts: medium-high
- Alloy: low
- Fuel: low

Discovery bias:

| Category | Weight |
| --- | ---: |
| Low one-time resource | 20 |
| Medium one-time resource | 18 |
| High one-time resource | 4 |
| Resource generator | 12 |
| Monster/hazard | 18 |
| Rare loot | 20 |
| Route clue | 8 |

Possible caches:

- Signal Echo: Data
- Buried Relay Fragment: Data + Artifact chance
- Encoded Cache: Data + crew loot

Possible generators:

- Ancient Relay: Data/sec
- Signal Spire: Data/sec
- Listening Array: Data/sec + scan insight

Possible hazards:

- Signal Feedback
- Drone Guardian
- Sensor Hallucination

Recommended crew:

- Scientists
- Security

### Volcanic

High-energy worlds with strong rewards and meaningful hazards.

Visual recipe:

- red, orange, charcoal
- lava cracks
- ember glow
- smoky gradients

Resource bias:

- Fuel: medium-high
- Alloy: medium-high
- Data: low
- Artifacts: low-medium

Discovery bias:

| Category | Weight |
| --- | ---: |
| Low one-time resource | 22 |
| Medium one-time resource | 24 |
| High one-time resource | 8 |
| Resource generator | 18 |
| Monster/hazard | 20 |
| Rare loot | 8 |

Possible caches:

- Thermal Vent Fuel: Fuel
- Hardened Alloy Flow: Alloy
- Heat-Shield Wreckage: Alloy + Data

Possible generators:

- Geothermal Plant Site: Fuel/sec
- Magma Tap: Fuel/sec + Alloy/sec
- Heat Exchange Grid: Fuel/sec

Possible hazards:

- Lava Surge
- Toxic Plume
- Heat Damage

Recommended crew:

- Engineers
- Security

### Ruin

Ancient artificial or abandoned worlds. Rare and more advanced than starter planets.

Visual recipe:

- dark violet, gold, muted teal
- geometric surface marks
- broken rings or fragments
- artifact glow

Resource bias:

- Data: high
- Artifacts: high
- Alloy: medium
- Fuel: low

Discovery bias:

| Category | Weight |
| --- | ---: |
| Low one-time resource | 16 |
| Medium one-time resource | 18 |
| High one-time resource | 6 |
| Resource generator | 12 |
| Monster/hazard | 18 |
| Rare loot | 22 |
| Route clue | 8 |

Possible caches:

- Archive Shard: Data
- Sealed Vault: Artifact
- Ancient Parts Cache: Alloy + Artifact chance

Possible generators:

- Archive Core: Data/sec
- Relic Reactor: Fuel/sec or global output bonus when colonized
- Fabricator Ruins: Alloy/sec

Possible hazards:

- Guardian Drone
- Sealed Defense System
- Reality Distortion

Recommended crew:

- Scientists
- Security
- Engineers for generator recovery

## Starter Planet Set

The first map should teach the resource triangle:

- **Dust Moon**: Barren/Dust, Alloy and first outpost potential.
- **Frozen Rock**: Frozen, Fuel economy.
- **Signal Shard**: Signal, Data/rare progression.

These should be low-to-moderate danger and forgiving.

## Scanner Insight Progression

Early inspection should hide most exact values.

Possible insight levels:

1. **No scan**: planet name, type hint, broad danger.
2. **Basic Scanner**: likely resource categories.
3. **Spectral Analysis**: rough generator potential and hazard range.
4. **Deep Scan**: reveal one hidden discovery category.
5. **Survey Forecast**: show odds ranges.
6. **AI Cartographer**: suggest recommended crew setup.

This creates progression without removing mystery too early.

## Wiki Behavior

A future Planet Wiki should fill in over time.

Wiki entries can reveal:

- planet type tendencies
- possible discoveries
- known hazards
- possible generator sites
- recommended crew
- discovered rare loot
- scanner insights unlocked by technology

The wiki should start incomplete and become a meta-progression reward as the player explores.
