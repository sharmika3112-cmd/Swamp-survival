# SWAMP SURVIVAL

A browser-based 2D adventure survival game foundation built with HTML5, CSS3, vanilla JavaScript, and the HTML5 Canvas API.

## Run the project

Open `index.html` in a modern browser. No build step or external game engine is required.

## Current foundation

- Fixed 1000 × 600 logical canvas with a responsive 5:3 display ratio.
- Full-screen swamp-themed main menu over the animated canvas scene, with drifting fog and fireflies.
- Four cached environment layers: distant forest and sky, midground jungle, muddy terrain and water, and foreground vegetation.
- Detailed swamp scene with large trunks, hanging vines, dense bushes, reeds, tall grass, rocks, and fallen logs.
- Animated water ripples, reflections, floating leaves, bobbing lily pads, occasional bubbles, fog, fireflies, dust, and gentle lighting.
- Original Canvas-drawn explorer with a reusable `Player` class, idle breathing, directional flipping, shadow, backpack, hat, survival jacket, trousers, and boots.
- Animated `IDLE`, `WALK`, `RUN`, and `JUMP` states with delta-time movement, gravity, grounded jumping, and canvas-edge limits.
- Player-owned stamina manager with 100-point capacity, 1/sec walking drain, 15/sec running drain, an 8-point jump cost, and 12/sec recovery while resting.
- Running locks at zero stamina and unlocks at 20; the low-energy warning starts below 25.
- Stamina HUD with animated color-coded bar, lightning icon, numeric value, percentage, low-energy warning, and exhaustion notice.
- Player health with 100-point capacity, capped healing, 10-point normal and 20-point strong hazard damage, and a one-second damage cooldown.
- Brief damage blinking/red flash, smooth health HUD, low-health warning, and a game-over screen with final score and current-level restart.
- Player-body AABB hitbox, solid trail boulders, canvas-edge blocking, and a reusable collision manager for solid obstacles, hazards, enemies, and collectibles.
- Per-contact hazard triggering that respects the player's damage cooldown, plus optional F3 collision-box overlays.
- Added collidable fallen logs, thick bushes, a tree stump, and a jumpable wooden barrier alongside the trail boulders.
- Added poisonous water, deep mud, thorny brush, toxic plants, and unstable ground with distinct damage values, animated effects, pulsing warning markers, and on-entry HUD alerts.
- Added a reusable Canvas-drawn crocodile with patrol, player detection, chase, bite animation, attack cooldown, warning indicator, and water ripples.
- The crocodile is configured per level, uses the shared collision manager and player damage system, and shows its hitbox and detection radius in F3 debug mode.
- Added reusable environmental switches and collision-backed gates with proximity prompts, E-key interaction, pressure plates, switch sequences, multi-switch mechanisms, opening animations, progress indicators, and reset-safe level configuration.
- Added reusable collectibles for health herbs, stamina fruit, survival coins, and supply boxes, with capped rewards, one-time pickup, floating messages, and pooled collection particles.
- Collectible placement is configured per level; restarting a level restores collected items, and F3 shows their collision boxes.
- Completed Level 1, **Swamp Training**, with a safe left-side starting point, a dismissible step-by-step tutorial, a visible exit gate, and an exit objective.
- Level 1 includes two health herbs, two stamina fruits, three survival coins, a supply box, beginner-friendly hazards and obstacles, and a slower crocodile positioned away from the starting area.
- Level 1's optional wooden pressure plate opens a shortcut gate when the player steps on it; the tutorial explains that the gate can also be jumped over.
- Reaching the Level 1 gate displays the completion screen and final score, then unlocks only Level 2. Restart Level is available from the pause screen.
- Added playable Level 2, **Crocodile Territory**, with its own safe start, short briefing, darker environment, warning signs, two configurable crocodiles, dangerous terrain, and a distinct exit.
- Level 2 includes one health herb, one stamina fruit, three survival coins, one supply box, and an E-activated lever that opens an optional shortcut gate. Its exit screen has Continue to Level 3, Replay Level 2, and Main Menu actions. Level 3 unlocks only after completing Level 2.
- Added playable Level 3, **Poisonous Swamp**, with a toxic green-and-purple environment, animated poisonous pools and plants, drifting toxic fog, timed warning/active gas vents, broken bridges, and one crocodile.
- Level 3 includes one health herb, two stamina fruits, three survival coins, and one supply box. Its glowing switch opens an optional safe-route gate and a plank crossing over the toxic mud pit. Fog and active gas exposure use controlled damage intervals and the existing health/game-over system; Level 4 unlocks only after reaching the exit.
- Added playable Level 4, **The Forgotten Forest**, with a layered dark forest, twisted trees, glowing mushrooms, ancient ruins, non-mandatory rune switches and locked gates, and a distinct forest exit.
- Level 4 includes two configurable forest creatures using the existing patrol/chase/attack AI, a three-rune sequence, a two-switch ancient mechanism, animated gates, timed spike traps, proximity-triggered falling branches, controlled-damage pitfalls, collidable swinging vines, thorny brush, deep mud, and the requested herbs, fruits, coins, and supply box. Level 5 unlocks only after completing Level 4.
- Added playable Level 5, **Ultimate Survival**, with a black-green swamp, ancient ruins, poisonous terrain, toxic fog, gas vents, timed spikes, a falling branch, a hidden pitfall, and a glowing final exit.
- Level 5 combines three configurable crocodiles with the Ancient Swamp Guardian. Its telegraphed charge can be dodged; luring it into solid ruins damages its boss health, while escaping to the exit is also valid. Activate both guardian seals to open the final exit gate. A limited herb, stamina fruit, four coins, and supply box reuse the shared collectible system.
- The final briefing pauses movement and hazards until dismissed. Completing Level 5 marks and unlocks all five levels, saves campaign completion in local storage when available, and shows the final score and total survival time. Play Again starts a fresh run without clearing saved progression; Main Menu returns to the title.
- Start Game, Level Select, How to Play, and Settings navigation.
- Five level-selection cards; Level 1 starts unlocked, and each completed level unlocks only the next one.
- Keyboard controls reference and Escape navigation between menu panels.
- Working sound and music toggles plus master volume, using generated Web Audio sounds.
- Central game states: `MAIN_MENU`, `LEVEL_SELECT`, `PLAYING`, `PAUSED`, `LEVEL_COMPLETED`, `GAME_OVER`, and `VICTORY`.
- Five-level progression with sequential unlocks, completed-level indicators, and saved completion and unlock progress.
- Responsive Canvas HUD for animated color-coded health and stamina bars, score, level timer, mission objective, and current level name.
- Centralized `ScoreManager` with one-time rewards: survival coins +10, completed puzzles +50, completed levels +100, and defeating the Ancient Swamp Guardian +250.
- Per-level coin, herb, fruit, and supply counters plus campaign totals in completion summaries.
- A capped stack of brief HUD notifications for pickups, score awards, objectives, puzzle completions, and enemy chase alerts.
- Completion and game-over summaries include final score, total survival time, campaign coins, completed levels, and puzzles.
- Keyboard state tracking, Enter or Space to start from the main menu, and Escape to pause or continue.
- RequestAnimationFrame render loop with elapsed-time tracking while playing.

## Phase 19 progression and screens

The game now uses explicit main-menu, level-select, pause, level-completed, game-over, and victory states. The pause screen keeps the world visible and offers Resume, Restart Level, and Main Menu. Completing Levels 1–4 awards the level bonus once, saves progress, unlocks the next level, and offers Continue, Replay Level, and Main Menu. Level 5 completion marks all five levels complete and shows the campaign summary with Play Again and Main Menu actions.

Progress is stored under the existing `swamp-survival-progress-v1` localStorage key. Both completed and unlocked level indices are saved, and existing saves containing only completed levels remain supported. Opening the game or starting a new campaign does not clear saved progress.

To test the flow, open **Level Select** and confirm only Level 1 is initially available in a fresh browser profile. Start Level 1, press **Escape**, and test Resume, Restart Level, and Main Menu. Reach each exit and use **Continue** to advance; verify the next level unlocks after each completion. After Level 5, verify the victory totals and **Play Again** action. Refresh and reopen Level Select to confirm saved completion and unlock indicators persist.

## Controls

- **Mouse / touch:** Navigate the menu and activate buttons.
- **Enter:** Start from the main menu or resume from pause.
- **Escape:** Return to the previous menu panel, pause, or resume.
- **A / Left Arrow:** Move left.
- **D / Right Arrow:** Move right.
- **W / Up Arrow / Space:** Jump while grounded.
- **Shift:** Run faster while moving; running consumes 15 stamina per second.
- **E:** Activate a nearby switch or lever. Pressure plates activate when stepped on.
- **F3:** Toggle collision debug boxes.
- **Rest:** Stand still on the ground to recover 12 stamina per second.
- Walking consumes 1 stamina per second; each successful jump costs 8 stamina.
- **Escape:** Pause, then choose **Restart level** to reset the current level.
Health and damage can be tested from the browser console while playing:

```js
swampSurvivalGame.takePlayerDamage(10); // normal damage
swampSurvivalGame.takePlayerDamage(20); // strong damage
swampSurvivalGame.healPlayer(10);
swampSurvivalGame.takePlayerDamage(100); // game over
```

The reusable damage API powers the hazards and enemies across all five playable levels.

## Phase 18 HUD and scoring

The in-game HUD shows health, stamina, score, the current level timer, mission objective, level name, and collectible/puzzle progress. Health and stamina bars animate toward their current values and change color as they fall; the timer pauses with gameplay and resets when a level is restarted.

Collect a survival coin for **10 points**, complete a puzzle for **50 points**, and reach a level exit for **100 points**. Defeating the Ancient Swamp Guardian by baiting its charge into a ruin awards **250 points**. Each reward is granted once per expedition. Collectible counters reset when a level restarts; campaign totals appear in the completion and game-over summaries.

To test scoring and counters, collect one of the visible items and watch its HUD counter and notification update. Step on Level 1's pressure plate to verify the puzzle bonus, then complete a level to verify the completion bonus. Pause with **Escape** and confirm the timer stops; resume to continue it. In Level 5, trigger the Guardian encounter to show its health bar, then defeat it to verify the boss reward. Resize the browser to check that the 1000 × 600 canvas and its HUD retain their proportions.

Collision objects can be added from the browser console while playing. This places a strong hazard directly on the player's current hitbox; it damages once on contact and can be removed afterward:

```js
const game = swampSurvivalGame;
const player = game.renderer.player;
game.collisions.addObject({
  id: "test-hazard",
  type: "strongHazard",
  bounds: player.getBounds()
});
setTimeout(() => game.collisions.removeObject("test-hazard"), 500);
```

Collision types are `solid`, `normalHazard`, `strongHazard`, `enemy`, and `collectible`. Hazard and enemy objects default to 10 damage, except `strongHazard` which defaults to 20. Solid objects block walking, running, and jumping movement; the two trail boulders are included as sample obstacles.

To try the built-in terrain hazards, start the level and move into the marked poison pool, unstable patch, mud, thorns, or toxic plant. Each hazard applies damage once per entry, respects the shared damage cooldown, and can be exited by walking or jumping away. Press **F3** to inspect all solid and hazard rectangles; the center of the trail remains open, while obstacles can be jumped over.

Built-in hazard damage is 10 for thorns and poisonous water, 12 for unstable ground, 14 for deep mud, and 20 for the toxic plant. Entering a hazard also shows its warning briefly near the top of the Canvas.

To test the crocodile, start Level 1 and move back toward the western trail to approach it. Its slow patrol and short detection radius give the player time to react; move close enough to trigger its chase alert, then jump or run away. Press **F3** to view the crocodile hitbox and its detection-radius circle.

To test Level 1, choose **Start Game** or select **Swamp Training** from Level Select. The tutorial starts with the welcome and mission, then advances one control tip at a time; **Next Tip** advances it, **Finish Tutorial** completes it, and **Skip Tutorial** dismisses it without pausing gameplay. Walk right, jump over obstacles, and use Shift sparingly. Step on the wooden plate near the western trail to open its optional shortcut gate. The upper HUD shows health, stamina, score, elapsed time, the level name, and the **REACH THE EXIT** objective.

Collect the two herbs for up to 20 health each, the two stamina fruits for up to 25 stamina each, the three coins for 10 score each, and the supply box for 15 health and 15 stamina. The items are spread along the trail and disappear after collection. Rewards are capped at 100 health or stamina.

Reach the glowing **EXIT** gate at the far right to see **LEVEL 1 COMPLETED!** and the final score. Choose **Continue** to start Level 2; only that next level is unlocked. Press **Escape** and choose **Restart level** to restart Level 1, resetting player stats, score, enemies, and collectibles. Press **F3** to inspect collision boxes, including the exit.

To try Level 2, complete Level 1 and choose **Continue**, or open Level Select after Level 2 has been unlocked. The Level 2 briefing warns about the crocodiles and can be dismissed while gameplay continues. Move close to the wooden lever and press **E** to open the optional shortcut gate; the prompt appears only within interaction range. Cross the causeway, avoid the crocodiles and marked poisonous water, mud, thorns, and toxic plant, and collect supplies if needed. The gate at the far right completes the level and unlocks Level 3. Use **Replay Level 2** to reset the player, health, stamina, score, crocodiles, hazards, puzzles, and collectibles; **Main Menu** returns to the title. Press **F3** to inspect collision boxes, switch ranges, and crocodile detection ranges.

To try Level 3, complete Level 2 and choose **Continue to Level 3**. The briefing warns about toxic zones and can be dismissed while gameplay continues. Move close to the glowing crystal and press **E** to open the optional safe route. Toxic water, plants, and mud use the shared contact-hazard system. Fog drains health at intervals while you remain inside it. Watch the gas-vent warning marker, move clear before the vent activates, and cross only after the gas dissipates. The crocodile patrols the eastern path; jump or run away if it starts chasing. Collect the herb, fruits, coins, and supply box along the route, then reach the exit to complete the level and unlock only Level 4. **Replay Level 3** resets player stats, score, crocodile, puzzles, collectibles, and vent timing; **Main Menu** returns to the title. Press **F3** to inspect collision boxes, switch ranges, timed-hazard zones, and the crocodile detection radius. To verify game over, use `swampSurvivalGame.takePlayerDamage(100)` while playing.

To try Level 4, complete Level 3 and choose **Continue to Level 4**. The briefing shows the mission and forest warning; dismiss it to explore the trail. Activate the three numbered runes in order with **E**; an out-of-order switch resets the sequence. Activate both ancient seals to open the separate hidden-passage gate. These gates are optional and can be jumped over. Jump over the fallen trees, rocks, broken bridge, and swinging-vine collision areas. Spike markers pulse before activation; wait or jump past them. Enter the marked branch trigger areas to see a warning, then move out of the landing zone before the branch falls. Pitfalls apply damage at intervals while occupied. Thorn brush and deep mud use the shared contact-hazard system. The thorn-wolf and moss-stalker patrol, chase, and attack when approached; use their alert markers to react. Collect two herbs, two stamina fruits, four coins, and the supply box along the reachable route. The forest exit completes Level 4 and unlocks only Level 5. **Replay Level 4** resets traps, enemies, switches, sequence/mechanism progress, gates, collectibles, player stats, and score; **Main Menu** returns to the title. Press **F3** to inspect collision boxes, switch ranges, trap zones, enemy detection ranges, and falling-branch trigger areas.

To try Level 5, complete Level 4 and choose **Continue to Level 5**. The final briefing pauses gameplay until you choose **Start Expedition** or **Dismiss Briefing**. Activate both guardian seals with **E** to open the final gate; this mechanism is required to exit. Cross the toxic water, fog, gas vent, spike trap, falling branch, thorns, deep mud, and hidden pitfall; heed each warning and use jumps or safe ground to avoid damage. Three crocodiles patrol the route. The Ancient Swamp Guardian has a separate health bar and telegraphs its charge; dodge the charge, or bait it into a solid ruin to reduce its health. You can also escape without defeating it. Collect the single herb, stamina fruit, four coins, and supply box, then reach the glowing gate. Victory displays **CONGRATULATIONS!**, the final score, and total survival time. **Play Again** begins a new run without clearing saved progress; **Main Menu** returns to the title. Completion marks all five levels and saves progress in browser local storage when available. **Replay Level 5** from the pause screen resets its enemies, boss health, traps, switches, gate, mechanism progress, collectibles, player stats, and score. Press **F3** to inspect collisions, switch ranges, timed hazards, and enemy ranges.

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

## Final QA (Phase 20)

The final pass checked the existing campaign without replacing its systems:

- The Level 1 pressure plate is reachable beside the boulder and opens its shortcut gate.
- Player movement is blocked by the trail boulder; running consumes stamina, and health damage respects its cooldown.
- Level 2 crocodile chase and lever gate, Level 3 gas-vent warning/damage and crystal gate, and Level 4 wrong-sequence reset, correct rune sequence, ancient mechanism, and spike warning/damage were exercised.
- Level 5's guardian entered its windup, charge, and recovery states; its health changed during the encounter. Both seals opened the mandatory exit gate.
- The campaign reached the Level 5 victory screen. All five levels were saved as complete, remained unlocked after a page refresh, and were retained after **Play Again**. Restarting a level reset its player stats and puzzle state.
- The game-over and pause screens were exercised. The survival timer remained unchanged while paused and resumed afterward.
- The responsive canvas retained its 5:3 aspect ratio at a narrow viewport. `node --check script.js` passed, and no browser page or console errors were captured during the final checks.

The browser run advanced through the level exits by placing the player at each exit trigger. This verifies exit handling and campaign progression, but does not replace manually traversing every route, hazard, enemy, and boss encounter. For final hands-on QA, play each level with the listed controls, especially testing hazard timing and dodging the Guardian's charge.
