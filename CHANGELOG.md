# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Project documentation in `docs/` and `CLAUDE.md`.
- `netlify.toml` and `.nvmrc` pinning Node 22.
- The game of the day is saved in the browser and restored on reload.
- Hint with the initials of the neighborhood after 4 guesses.
- Option to skip the neighborhood of the day from the 6th guess on.
- Infinite mode with random neighborhoods, unlocked when the game of the day ends.
- The game can be installed on the home screen, with an install button or step-by-step instructions depending on the browser.
- Invitation to install the game after guessing the neighborhood of the day.
- New icon with a map pin on the Copacabana sidewalk.
- Returning to an open game on another day now loads the new neighborhood.

### Changed

- Upgraded Vite to 8 and Turf.js to 7.
- Leaflet styles and Awesomplete are now bundled from npm instead of loaded from a CDN.
- Tightened the Content Security Policy to same-origin scripts, styles and fonts.
- The daily neighborhood now follows a fixed shuffled order, using all 164 before repeating.
- Guess colors now go from green (near) to yellow to red (25 km or more).
- New visual design inspired by Rio street signs, the Copacabana sidewalk and Sugarloaf Mountain, with a side-by-side layout on desktop.
- The map now frames the silhouette and the latest guess, and each guess shows an arrow pointing to the answer.
- Simpler first screen for newcomers, with three short tips and a one-line explanation after the first guess.
- On touch screens, submitting a guess closes the keyboard and scrolls back to the map.
- Simplified the bundled maps, cutting the JavaScript download from 2.3 MB to 264 KB with the same distances and directions.

### Fixed

- Proximity hint now describes the latest guess instead of the farthest one.
- Guesses are blocked after the correct answer.
- Suggestion list closes after submitting with `Enter`.
- Header no longer covers the title and attempt counter.
- Each region now has its own color.
- `frame-ancestors` is now sent as an HTTP header, and the page language is `pt-BR`.

## [2.1.0] 2026-04-06

### Removed

- Removed the "Desistir" (Give Up) button to maintain focus on discovery and attempts.

### Deprecated

- The "Dica (legado)" (Legacy Hint) button is now deprecated and will be removed in a future release.

### Fixed

- Fixed daily neighborhood seed generation to depend only on date (removed seconds for consistent daily selection).
- Improved neighborhood input validation with error messages for invalid entries.

### Changed

- Updated gameplay instructions in the README to reflect button changes.
- Added a 60-character limit to the neighborhood input field.
- Improved code quality by refactoring DOM manipulation to use proper methods.

## [2.0.0] 2026-04-06

### Added

- Attempt counter displayed in the game interface.
- Support for submitting guesses by pressing `Enter`.
- Direction indicator (north/south/east/west) to help guide the next guess.
- Summary of the best guess so far displayed in the interface.

### Changed

- Usability improvements to make player actions more visible and better documented.
- The list of submitted neighborhoods now also shows the approximate direction for each guess.

## [1.5.1] 2025-07-04

### Changed

- Updated the main game logic.

## [1.5.0] 2025-04-22

### Added

- Added accent-insensitive neighborhood search to make guesses easier to type and find.

## [1.0.1] 2025-04-18

### Added

- Added gameplay feedback improvements to the interface.

### Changed

- Refined the visual and interactive experience across the main HTML, CSS, and JavaScript files.

## [1.0.0] 2025-04-01

### Changed

- Finalized the desktop version of the interface.
- Improved layout positioning.
- Improved mobile responsiveness.

## [0.0.2] 2025-03-31

### Changed

- Continued the second development phase of the game.

## [0.0.1] 2024-03-18

### Fixed

- Fixed issues related to correct neighborhood handling in the core game logic.

## [0.0.0] 2024-03-16

### Added

- Initial project structure.
- First playable versions of the HTML, CSS, JavaScript, and geographic data files.

### Changed

- Iterated on the initial gameplay implementation through several early commits.
