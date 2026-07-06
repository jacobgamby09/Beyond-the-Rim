# Visual Direction

Beyond the Rim is a mobile-first space incremental game. The visual language should feel like a polished, playful sci-fi interface: colorful planets, dark space, glassy overlays, strong silhouettes, and clear reward moments.

## North Star

The game should feel like:

- a galaxy map you can touch
- a bright mobile space game, not a dark simulation dashboard
- clean and readable, but still playful
- exploration first, menus second
- cozy arcade sci-fi rather than hard military sci-fi

The first screen should always read as a galaxy scene. Avoid making the main view look like an admin panel, spreadsheet, or resource dashboard.

## Reference Notes

Use `Visuals/planet-inspection-reference.jpg` for planet inspection composition:

- full-screen planet scene
- large centered planet
- minimal top navigation
- text directly on colored space background
- no large white content slab

Use `Visuals/galaxy-ui-reference.jpg` and `Visuals/ui-planet-list-reference.jpg` for general tone:

- saturated planets
- clean mobile-card proportions
- playful illustrated space objects
- soft glow and starfield
- rounded but not overly bubbly UI

Use the `Visuals/planet-pack-*.png` files as references for planet shape language, surface markings, color variation, and readable small-scale silhouettes.

Use the `Visuals/spaceship-*.png` files for ship language:

- clear top-down silhouettes
- colorful hulls
- visible cockpit
- fins/wings
- bright engine flame
- small ships must remain readable at icon size

## Visual Asset Index

Keep filenames stable, lowercase, and descriptive. Prefer kebab-case when adding new references.

Current reference groups:

- `Visuals/galaxy-ui-reference.jpg`: broad galaxy/UI mood reference.
- `Visuals/ui-planet-list-reference.jpg`: mobile planet list and card composition reference.
- `Visuals/planet-inspection-reference.jpg`: full-screen planet inspection composition.
- `Visuals/planet-pack-neon-grid.png`: saturated round planets with simple readable markings.
- `Visuals/planet-pack-colorful-icons.png`: varied colorful planet icons with rings, craters, and glow.
- `Visuals/planet-pack-bright-grid.png`: high-variety planets for early archetype exploration.
- `Visuals/planet-pack-anomaly-set.png`: strange planets, spiky silhouettes, and anomaly-friendly shapes.
- `Visuals/planet-pack-elemental-orbs.png`: elemental orbs for frozen, volcanic, toxic, energy, and rare planets.
- `Visuals/planet-pack-orbital-machines.png`: orbital/machine-like planets for advanced or artificial worlds.
- `Visuals/planet-sprite-reference-01.png` and `Visuals/planet-sprite-reference-02.png`: direct sprite-style references for sharp in-game planet assets.
- `Visuals/spaceship-pack-silhouettes.png`: compact ship silhouettes for map and fleet readability.
- `Visuals/spaceship-pack-technical.png`: more technical ship variations and blueprint mood.
- `Visuals/spaceship-pack-colorful.png`: colorful ship identities for player-built vessels.
- `Visuals/spaceship-upgrades-reference.jpg`: hangar and ship upgrade screen inspiration.

Current in-game planet visual mapping:

- Home/base planets use `galaxy-ui-reference.jpg` as the living-world reference: blue atmosphere, green land shapes, cloud bands, and soft cyan glow.
- Barren/Dust planets use `planet-pack-bright-grid.png` and `planet-pack-neon-grid.png`: warm orange bodies, visible craters, dusty horizontal bands, and readable small-scale silhouettes.
- Frozen planets use `planet-pack-elemental-orbs.png`: bright cyan/blue surfaces, ice cracks, white frost highlights, and cold glow.
- Signal/anomaly planets use `planet-pack-anomaly-set.png`: magenta/purple energy, orbit lines, pulsing cores, and small spark details.
- Volcanic planets use `planet-pack-elemental-orbs.png`: red/orange bodies, magma seams, hot cores, and pulsing lava marks.
- Ruin/artificial planets use `planet-pack-orbital-machines.png` plus `planet-pack-anomaly-set.png`: darker bodies, machine-like grid marks, orbital rings, and gold/cyan relic lights.

Even greyed/out-of-range planets should preserve a muted version of their archetype identity instead of becoming generic grey circles.

Planet rendering rule:

- Treat each planet as a small stacked illustration: outer glow, optional ring/cloud layer, clipped surface, craters/bands/features, highlights, and shadow.
- Prefer high saturation, strong silhouettes, and readable contrast over subtle realism.
- Planet archetypes should be identifiable at map size before the player reads the label.
- Inspection hero planets should exaggerate rings, anomaly effects, clouds, and glow more than map planets.

## Palette

Base space colors:

- Deep space: `#080817`, `#090a18`, `#141830`
- Panel dark: `rgba(8, 10, 24, 0.62)`
- Glass card: `rgba(255, 255, 255, 0.10)`
- Border: `rgba(255, 255, 255, 0.12)`

Accent colors:

- Cyan: `#69e4ff`
- Green: `#72f0ac`
- Yellow action: `#ffd449`
- Magenta: `#ff4fab`
- Purple: `#7d4dff`
- Orange/red ship warmth: `#f15d2f`, `#ff5c36`

Avoid single-hue screens. Space can be dark blue, but each major view should include at least one warm accent or planet color.

## Main Galaxy Map

The galaxy map is the main screen.

Rules:

- No persistent side panels.
- Keep the map full-screen.
- Resources appear as a compact top overlay.
- Planet taps open a small contextual action sheet.
- Details belong in inspection screens, not on the map.
- Route and ship tells should live inside the map layer so they pan and zoom with it.

Visual treatment:

- dark starfield background
- soft nebula gradients
- planets as colorful illustrated circles with internal markings
- discovered planets have readable labels
- fogged planets are dim silhouettes
- mission target gets a pulsing ring

## Planet Inspection

Planet inspection should feel like entering a planet card, not opening a white modal.

Rules:

- The planet must be fully visible before stat cards begin.
- No large white background panels.
- Text and cards should blend into the scene with dark glass.
- The planet name is the hero text.
- Important actions stay near the bottom of the content flow.
- Cards can scroll, but the top composition must remain clean on mobile.

Preferred structure:

1. Top nav row.
2. Planet type/traits.
3. Large planet name.
4. Large centered planet.
5. Glass stat chips.
6. Discovery/progress.
7. Expected finds.
8. Outpost/colonization info.
9. Primary action.

## Ships

Ships should be recognizable ships, not generic icons.

Small map ship:

- top-down silhouette
- points in travel direction
- visible body, cockpit, wings/fins and engine flame
- warm engine trail
- readable at mobile scale
- not enclosed in a circular button

Ship upgrade/hangar screens can use larger, more detailed versions:

- stronger hull color identity
- star rating or upgrade tier
- modular upgrade slots
- engine, cargo, sensor and weapon visual modules

## UI Materials

Use three UI material types:

- Glass overlays for in-scene information.
- Solid yellow for primary actions.
- Soft dark buttons for secondary actions.

Glass card style:

- dark translucent fill
- subtle white border
- blur
- white text
- muted secondary text

Avoid:

- large white panels on space scenes
- nested cards
- generic dashboard grids
- long explanatory text on the main view

## Typography

Current font stack is acceptable for prototype work, but the direction is:

- bold, rounded sci-fi mobile game headings
- compact uppercase labels
- highly readable numbers

Rules:

- No negative letter spacing.
- Keep labels short.
- Hero-scale type only for planet names and major milestones.
- Buttons should use direct verbs: `Send Expedition`, `Inspect Planet`, `Build Vessel`.

## Motion

Motion should communicate state:

- ship travels along route during missions
- engine flame flickers
- target planet pulses
- progress bars move smoothly
- loot/reward reveals can get stronger animation later

Avoid constant decorative motion that competes with map reading.

## Mobile First

Design for 390x844 first.

Rules:

- Primary interaction targets should be thumb-friendly.
- The map must remain usable with top resource overlay visible.
- Inspection screens can scroll.
- Contextual sheets should appear from the bottom.
- Avoid text-heavy persistent HUD.

Desktop should scale up the same visual model instead of becoming a separate dashboard layout.

## Future Screens

Resource screen:

- can be more list-like, but should still use dark space background and glass cards.

Fleet/hangar:

- use spaceship reference images as style guide
- large centered ship
- upgrade modules around or below ship
- avoid spreadsheet stat tables

Research:

- should feel like constellations or signal paths, not a plain enterprise tree.

Outpost/planet machine:

- keep it attached to the planet identity
- use small specialization modules rather than dense panels

## Quality Bar

Before calling a visual change done:

- Check mobile viewport.
- Check desktop viewport.
- Ensure no important text overlaps.
- Ensure the main playfield still reads as space.
- Ensure primary action is obvious.
- Ensure new visual elements are not just placeholder icons.
