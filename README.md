# SWAMP SURVIVAL

A browser-based 2D adventure survival game foundation built with HTML5, CSS3, vanilla JavaScript, and the HTML5 Canvas API.

## Run the project

Open `index.html` in a modern browser. No build step or external game engine is required.

## Current foundation

- Fixed 1000 × 600 logical canvas with a responsive 5:3 display ratio.
- Procedurally drawn swamp scene with trees, muddy ground, water, reeds, and fireflies.
- Central game states: `MENU`, `PLAYING`, `PAUSED`, `LEVEL_COMPLETE`, and `GAME_OVER`.
- Five-level progression scaffold; only Southern Marshes is available at this stage.
- HUD scaffold for health, stamina, score, elapsed time, and current level.
- Keyboard state tracking, Enter/Space to begin or resume, and Escape to pause or continue.
- RequestAnimationFrame render loop with elapsed-time tracking while playing.

## Controls

- **Enter / Space:** Begin or resume an expedition.
- **Escape:** Pause or resume an active expedition.
- **W / A / S / D** or **Arrow keys:** Reserved for player movement in the next development phase.

The initial build is a project foundation. Player movement, survival mechanics, enemies, and the remaining playable levels are intentionally not implemented yet.

## Project structure

```text
SWAMP-SURVIVAL/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── player/
    ├── enemies/
    ├── backgrounds/
    ├── obstacles/
    ├── items/
    └── sounds/
```
