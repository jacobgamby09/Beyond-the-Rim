# Changelog

All notable changes to Beyond the Rim will be documented in this file.

## [Unreleased]

- Added `GDD.md` to capture the current game design direction.
- Added `CHANGELOG.md` to track project updates going forward.
- Established the default workflow that completed updates should be committed and pushed to GitHub.
- Adjusted expedition routes so they connect to the visible surface of planets instead of their centers.
- Expanded `GDD.md` with the planned crew, resource, upgrade, procedural discovery, and talent tree direction.
- Added `PLANET_CATALOG.md` with initial planet archetypes and generation rules.
- Renamed visual reference assets into stable kebab-case names and documented the planet reference packs.
- Implemented the first expedition survey loop with crew selection, travel, automatic surveying, discovery breakpoints, and action-required map states.
- Reworked in-game planet rendering with layered archetype visuals inspired by the planet reference packs.
- Sharpened planet visuals with larger map silhouettes, external rings/cloud layers, stronger highlights, and higher-contrast surface details.
- Improved survey clarity with reward preview cards, crew impact text, findings history, and claim feedback.
- Changed the inspection **Send Expedition** action to return to the galaxy map and open crew selection.

## [2026-06-29]

### Added

- Created the initial Beyond the Rim Vite/React prototype.
- Added a mobile-first galaxy map with planets, fogged locations, pan, and zoom.
- Added compact resource overlay for Fuel, Alloy, Data, and Artifacts.
- Added planet quick actions for sending expeditions and opening inspection.
- Added full-screen planet inspection views inspired by the visual references.
- Added base inspection with upgrades and fleet construction.
- Added expedition timers, loot rewards, discovery progress, and rare finds.
- Added colony vessels that can be converted into planet outposts.
- Added passive outpost production and outpost upgrades.
- Added `VISUAL.md` as the visual direction reference.
- Added `README.md`.

### Changed

- Renamed the project to **Beyond the Rim**.
- Reworked the main screen from a dashboard layout into a full-screen galaxy map.
- Removed the large white panel from planet inspection and replaced it with dark glass cards.
- Replaced the spaceship expedition marker with an animated signal route.

### Removed

- Removed persistent side panels from the galaxy map.
- Removed the early manual clicking concept from the active prototype direction.
- Removed the previous spaceship sprite marker from active expeditions.
