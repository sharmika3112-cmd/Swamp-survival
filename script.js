(() => {
  "use strict";

  const GAME_WIDTH = 1000;
  const GAME_HEIGHT = 600;
  const LEVEL_ONE_EXIT = Object.freeze({
    bounds: Object.freeze({ x: 900, y: 350, width: 96, height: 125 })
  });
  const LEVEL_TWO_EXIT = Object.freeze({
    bounds: Object.freeze({ x: 900, y: 350, width: 96, height: 125 })
  });
  const LEVEL_THREE_EXIT = Object.freeze({
    bounds: Object.freeze({ x: 900, y: 350, width: 96, height: 125 })
  });
  const LEVEL_FOUR_EXIT = Object.freeze({
    bounds: Object.freeze({ x: 900, y: 350, width: 96, height: 125 })
  });
  const LEVEL_FIVE_EXIT = Object.freeze({
    bounds: Object.freeze({ x: 900, y: 350, width: 96, height: 125 })
  });
  const LEVEL_EXITS = Object.freeze([
    LEVEL_ONE_EXIT,
    LEVEL_TWO_EXIT,
    LEVEL_THREE_EXIT,
    LEVEL_FOUR_EXIT,
    LEVEL_FIVE_EXIT
  ]);
  const PROGRESS_STORAGE_KEY = "swamp-survival-progress-v1";
  const EMPTY_KEYS = new Set();
  const GAME_STATE = Object.freeze({
    MAIN_MENU: "MAIN_MENU",
    MENU: "MAIN_MENU",
    LEVEL_SELECT: "LEVEL_SELECT",
    PLAYING: "PLAYING",
    PAUSED: "PAUSED",
    LEVEL_COMPLETED: "LEVEL_COMPLETED",
    LEVEL_COMPLETE: "LEVEL_COMPLETED",
    GAME_OVER: "GAME_OVER",
    VICTORY: "VICTORY"
  });
  const PLAYER_ANIMATIONS = new Set(["IDLE", "WALK", "RUN", "JUMP"]);
  const PLAYER_FRAME_RATES = Object.freeze({ IDLE: 4, WALK: 10, RUN: 16, JUMP: 12 });
  const PLAYER_FRAME_COUNTS = Object.freeze({ IDLE: 2, WALK: 8, RUN: 8, JUMP: 5 });
  const COLLISION_TYPES = new Set([
    "solid",
    "normalHazard",
    "strongHazard",
    "enemy",
    "collectible"
  ]);
  const TRAIL_BOULDERS = Object.freeze([
    Object.freeze({
      id: "trail-boulder-west",
      x: 350,
      y: 464,
      size: 1.05,
      bounds: Object.freeze({ x: 326, y: 451, width: 48, height: 24 })
    }),
    Object.freeze({
      id: "trail-boulder-east",
      x: 650,
      y: 464,
      size: 1.05,
      bounds: Object.freeze({ x: 626, y: 451, width: 48, height: 24 })
    })
  ]);
  const SCENE_SOLIDS = Object.freeze([
    Object.freeze({
      id: "fallen-log-west",
      bounds: Object.freeze({ x: 76, y: 452, width: 160, height: 80 })
    }),
    Object.freeze({
      id: "fallen-log-east",
      bounds: Object.freeze({ x: 808, y: 418, width: 132, height: 52 })
    }),
    Object.freeze({
      id: "thick-bush-west",
      bounds: Object.freeze({ x: 10, y: 438, width: 100, height: 58 })
    }),
    Object.freeze({
      id: "thick-bush-east",
      bounds: Object.freeze({ x: 888, y: 445, width: 104, height: 62 })
    }),
    Object.freeze({
      id: "tree-stump-west",
      x: 230,
      y: 465,
      bounds: Object.freeze({ x: 217, y: 441, width: 27, height: 34 })
    }),
    Object.freeze({
      id: "wooden-barrier",
      x: 567,
      y: 466,
      bounds: Object.freeze({ x: 535, y: 437, width: 64, height: 39 })
    })
  ]);
  const TREE_STUMP = SCENE_SOLIDS[4];
  const WOODEN_BARRIER = SCENE_SOLIDS[5];
  const TERRAIN_HAZARDS = Object.freeze([
    Object.freeze({
      id: "thorny-bush",
      type: "normalHazard",
      damage: 10,
      warning: "DANGER! THORNY BUSH",
      visual: "thorns",
      bounds: Object.freeze({ x: 150, y: 428, width: 27, height: 41 })
    }),
    Object.freeze({
      id: "poisonous-water",
      type: "normalHazard",
      damage: 10,
      warning: "WARNING! POISONOUS WATER",
      visual: "poison-water",
      bounds: Object.freeze({ x: 390, y: 450, width: 36, height: 19 })
    }),
    Object.freeze({
      id: "unstable-ground",
      type: "normalHazard",
      damage: 12,
      warning: "DANGER! UNSTABLE GROUND",
      visual: "unstable-ground",
      bounds: Object.freeze({ x: 438, y: 454, width: 30, height: 15 })
    }),
    Object.freeze({
      id: "deep-mud",
      type: "normalHazard",
      damage: 14,
      warning: "DANGER! DEEP MUD",
      visual: "deep-mud",
      bounds: Object.freeze({ x: 686, y: 450, width: 30, height: 19 })
    }),
    Object.freeze({
      id: "toxic-plant",
      type: "strongHazard",
      damage: 20,
      warning: "WARNING! TOXIC PLANT",
      visual: "toxic-plant",
      bounds: Object.freeze({ x: 730, y: 410, width: 42, height: 59 })
    })
  ]);
  const LEVEL_TWO_SOLIDS = Object.freeze([
    Object.freeze({
      id: "causeway-log-west",
      bounds: Object.freeze({ x: 245, y: 437, width: 90, height: 34 })
    }),
    Object.freeze({
      id: "causeway-rock-middle",
      bounds: Object.freeze({ x: 470, y: 448, width: 50, height: 27 })
    }),
    Object.freeze({
      id: "causeway-broken-platform",
      bounds: Object.freeze({ x: 640, y: 430, width: 70, height: 40 })
    }),
    Object.freeze({
      id: "causeway-log-east",
      bounds: Object.freeze({ x: 840, y: 432, width: 80, height: 38 })
    })
  ]);
  const LEVEL_TWO_HAZARDS = Object.freeze([
    Object.freeze({
      id: "causeway-poison-water",
      type: "normalHazard",
      damage: 12,
      warning: "WARNING! POISONOUS SWAMP WATER",
      visual: "poison-water",
      bounds: Object.freeze({ x: 345, y: 450, width: 42, height: 19 })
    }),
    Object.freeze({
      id: "causeway-deep-mud",
      type: "normalHazard",
      damage: 15,
      warning: "DANGER! DEEP MUD",
      visual: "deep-mud",
      bounds: Object.freeze({ x: 535, y: 450, width: 55, height: 19 })
    }),
    Object.freeze({
      id: "causeway-thorn-patch",
      type: "normalHazard",
      damage: 12,
      warning: "DANGER! THORNY BUSH",
      visual: "thorns",
      bounds: Object.freeze({ x: 735, y: 428, width: 28, height: 41 })
    }),
    Object.freeze({
      id: "causeway-toxic-plant",
      type: "strongHazard",
      damage: 18,
      warning: "WARNING! TOXIC PLANT",
      visual: "toxic-plant",
      bounds: Object.freeze({ x: 780, y: 410, width: 40, height: 59 })
    })
  ]);
  const LEVEL_THREE_SOLIDS = Object.freeze([
    Object.freeze({
      id: "poisonous-swamp-dead-trunk-west",
      bounds: Object.freeze({ x: 220, y: 438, width: 55, height: 32 })
    }),
    Object.freeze({
      id: "poisonous-swamp-broken-bridge",
      bounds: Object.freeze({ x: 470, y: 425, width: 66, height: 45 })
    }),
    Object.freeze({
      id: "poisonous-swamp-rock",
      bounds: Object.freeze({ x: 650, y: 444, width: 45, height: 27 })
    }),
    Object.freeze({
      id: "poisonous-swamp-dead-branch-east",
      bounds: Object.freeze({ x: 840, y: 435, width: 66, height: 35 })
    })
  ]);
  const LEVEL_THREE_HAZARDS = Object.freeze([
    Object.freeze({
      id: "poisonous-swamp-water-west",
      type: "normalHazard",
      damage: 12,
      warning: "WARNING! TOXIC WATER",
      visual: "toxic-water",
      bounds: Object.freeze({ x: 320, y: 450, width: 50, height: 19 })
    }),
    Object.freeze({
      id: "poisonous-swamp-plant-west",
      type: "strongHazard",
      damage: 18,
      warning: "DANGER! POISONOUS PLANT",
      visual: "toxic-plant",
      bounds: Object.freeze({ x: 390, y: 410, width: 42, height: 59 })
    }),
    Object.freeze({
      id: "poisonous-swamp-mud-pit",
      type: "normalHazard",
      damage: 10,
      warning: "DANGER! TOXIC MUD",
      visual: "toxic-mud",
      bounds: Object.freeze({ x: 565, y: 450, width: 34, height: 19 })
    }),
    Object.freeze({
      id: "poisonous-swamp-plant-east",
      type: "strongHazard",
      damage: 18,
      warning: "DANGER! POISONOUS PLANT",
      visual: "toxic-plant",
      bounds: Object.freeze({ x: 745, y: 410, width: 42, height: 59 })
    })
  ]);
  const LEVEL_THREE_TIMED_HAZARDS = Object.freeze([
    Object.freeze({
      id: "toxic-fog-west",
      kind: "fog",
      damage: 6,
      damageInterval: 1.6,
      warning: "TOXIC FOG! MOVE QUICKLY!",
      bounds: Object.freeze({ x: 278, y: 306, width: 150, height: 163 })
    }),
    Object.freeze({
      id: "gas-vent-causeway",
      kind: "gas-vent",
      damage: 12,
      damageInterval: 1.1,
      warning: "GAS VENT WARNING! MOVE!",
      bounds: Object.freeze({ x: 545, y: 412, width: 50, height: 58 }),
      cycleDuration: 6,
      warningDuration: 1.4,
      activeDuration: 1.6,
      phaseOffset: 0
    }),
    Object.freeze({
      id: "gas-vent-eastern-bank",
      kind: "gas-vent",
      damage: 12,
      damageInterval: 1.1,
      warning: "GAS VENT WARNING! MOVE!",
      bounds: Object.freeze({ x: 792, y: 412, width: 50, height: 58 }),
      cycleDuration: 6,
      warningDuration: 1.4,
      activeDuration: 1.6,
      phaseOffset: 2.8
    })
  ]);
  const LEVEL_FOUR_SOLIDS = Object.freeze([
    Object.freeze({
      id: "forgotten-forest-fallen-tree-west",
      bounds: Object.freeze({ x: 215, y: 434, width: 68, height: 36 })
    }),
    Object.freeze({
      id: "forgotten-forest-swinging-vine-west",
      bounds: Object.freeze({ x: 354, y: 405, width: 18, height: 65 })
    }),
    Object.freeze({
      id: "forgotten-forest-moss-rock",
      bounds: Object.freeze({ x: 452, y: 444, width: 48, height: 27 })
    }),
    Object.freeze({
      id: "forgotten-forest-broken-bridge",
      bounds: Object.freeze({ x: 620, y: 428, width: 74, height: 43 })
    }),
    Object.freeze({
      id: "forgotten-forest-swinging-vine-east",
      bounds: Object.freeze({ x: 730, y: 405, width: 18, height: 65 })
    }),
    Object.freeze({
      id: "forgotten-forest-fallen-tree-east",
      bounds: Object.freeze({ x: 817, y: 434, width: 72, height: 36 })
    })
  ]);
  const LEVEL_FOUR_HAZARDS = Object.freeze([
    Object.freeze({
      id: "forgotten-forest-thorns-west",
      type: "normalHazard",
      damage: 12,
      warning: "DANGER! THORNY FOREST BRUSH",
      visual: "thorns",
      bounds: Object.freeze({ x: 285, y: 428, width: 38, height: 41 })
    }),
    Object.freeze({
      id: "forgotten-forest-deep-mud",
      type: "normalHazard",
      damage: 14,
      warning: "DANGER! DEEP FOREST MUD",
      visual: "deep-mud",
      bounds: Object.freeze({ x: 520, y: 450, width: 52, height: 19 })
    }),
    Object.freeze({
      id: "forgotten-forest-thorns-east",
      type: "normalHazard",
      damage: 12,
      warning: "DANGER! THORNY FOREST BRUSH",
      visual: "thorns",
      bounds: Object.freeze({ x: 764, y: 428, width: 38, height: 41 })
    })
  ]);
  const LEVEL_FOUR_TRAPS = Object.freeze([
    Object.freeze({
      id: "forgotten-forest-spikes-west",
      kind: "spikes",
      damage: 18,
      damageInterval: 1.6,
      warning: "SPIKES AHEAD! WAIT OR JUMP!",
      bounds: Object.freeze({ x: 326, y: 432, width: 46, height: 38 }),
      warningBounds: Object.freeze({ x: 265, y: 330, width: 168, height: 140 }),
      cycleDuration: 5.4,
      warningDuration: 1.4,
      activeDuration: 1.2,
      phaseOffset: 1.3
    }),
    Object.freeze({
      id: "forgotten-forest-falling-branch-mid",
      kind: "falling-branch",
      damage: 20,
      warning: "FALLING BRANCH! MOVE!",
      bounds: Object.freeze({ x: 492, y: 399, width: 74, height: 42 }),
      triggerBounds: Object.freeze({ x: 420, y: 315, width: 205, height: 155 }),
      fallStartY: 257,
      warningDuration: 1.2,
      fallDuration: 0.48,
      restDuration: 7
    }),
    Object.freeze({
      id: "forgotten-forest-hidden-pitfall",
      kind: "pitfall",
      damage: 10,
      damageInterval: 1.8,
      warning: "HIDDEN PITFALL! KEEP MOVING!",
      bounds: Object.freeze({ x: 575, y: 450, width: 48, height: 19 })
    }),
    Object.freeze({
      id: "forgotten-forest-falling-branch-east",
      kind: "falling-branch",
      damage: 20,
      warning: "FALLING BRANCH! MOVE!",
      bounds: Object.freeze({ x: 810, y: 390, width: 72, height: 40 }),
      triggerBounds: Object.freeze({ x: 742, y: 300, width: 198, height: 170 }),
      fallStartY: 249,
      warningDuration: 1.1,
      fallDuration: 0.52,
      restDuration: 7
    }),
    Object.freeze({
      id: "forgotten-forest-spikes-east",
      kind: "spikes",
      damage: 18,
      damageInterval: 1.6,
      warning: "SPIKES AHEAD! WAIT OR JUMP!",
      bounds: Object.freeze({ x: 700, y: 432, width: 48, height: 38 }),
      warningBounds: Object.freeze({ x: 640, y: 330, width: 172, height: 140 }),
      cycleDuration: 5.8,
      warningDuration: 1.4,
      activeDuration: 1.2,
      phaseOffset: 3.1
    })
  ]);
  const LEVEL_FIVE_SOLIDS = Object.freeze([
    Object.freeze({
      id: "ultimate-swamp-fallen-trunk-west",
      bounds: Object.freeze({ x: 210, y: 436, width: 58, height: 35 })
    }),
    Object.freeze({
      id: "ultimate-swamp-ruin-stone",
      bounds: Object.freeze({ x: 430, y: 435, width: 62, height: 36 })
    }),
    Object.freeze({
      id: "ultimate-swamp-rock-path",
      bounds: Object.freeze({ x: 670, y: 438, width: 55, height: 33 })
    }),
    Object.freeze({
      id: "ultimate-swamp-guardian-pillar",
      bounds: Object.freeze({ x: 935, y: 430, width: 42, height: 41 })
    })
  ]);
  const LEVEL_FIVE_HAZARDS = Object.freeze([
    Object.freeze({
      id: "ultimate-swamp-poison-water",
      type: "normalHazard",
      damage: 12,
      warning: "TOXIC WATER! FIND THE STONE PATH!",
      visual: "toxic-water",
      bounds: Object.freeze({ x: 300, y: 450, width: 48, height: 19 })
    }),
    Object.freeze({
      id: "ultimate-swamp-thorns",
      type: "normalHazard",
      damage: 14,
      warning: "DANGER! POISON THORNS",
      visual: "thorns",
      bounds: Object.freeze({ x: 500, y: 428, width: 38, height: 41 })
    }),
    Object.freeze({
      id: "ultimate-swamp-deep-mud",
      type: "normalHazard",
      damage: 16,
      warning: "DANGER! DEEP SWAMP MUD",
      visual: "deep-mud",
      bounds: Object.freeze({ x: 625, y: 450, width: 42, height: 19 })
    }),
    Object.freeze({
      id: "ultimate-swamp-toxic-plant",
      type: "strongHazard",
      damage: 20,
      warning: "TOXIC BLOOM! KEEP YOUR DISTANCE",
      visual: "toxic-plant",
      bounds: Object.freeze({ x: 750, y: 410, width: 42, height: 59 })
    })
  ]);
  const LEVEL_FIVE_TRAPS = Object.freeze([
    Object.freeze({
      id: "ultimate-swamp-toxic-fog",
      kind: "fog",
      damage: 6,
      damageInterval: 1.8,
      warning: "TOXIC FOG! MOVE TO CLEAR AIR!",
      bounds: Object.freeze({ x: 350, y: 315, width: 108, height: 154 })
    }),
    Object.freeze({
      id: "ultimate-swamp-gas-vent",
      kind: "gas-vent",
      damage: 12,
      damageInterval: 1.2,
      warning: "GAS VENT WARNING! MOVE!",
      bounds: Object.freeze({ x: 548, y: 412, width: 48, height: 58 }),
      cycleDuration: 6.2,
      warningDuration: 1.5,
      activeDuration: 1.7,
      phaseOffset: 0.6
    }),
    Object.freeze({
      id: "ultimate-swamp-spikes",
      kind: "spikes",
      damage: 18,
      damageInterval: 1.6,
      warning: "SPIKES AHEAD! WAIT OR JUMP!",
      bounds: Object.freeze({ x: 604, y: 432, width: 48, height: 38 }),
      warningBounds: Object.freeze({ x: 536, y: 330, width: 184, height: 140 }),
      cycleDuration: 5.8,
      warningDuration: 1.4,
      activeDuration: 1.2,
      phaseOffset: 2.2
    }),
    Object.freeze({
      id: "ultimate-swamp-falling-branch",
      kind: "falling-branch",
      damage: 20,
      warning: "ANCIENT BRANCH FALLING! DODGE!",
      bounds: Object.freeze({ x: 698, y: 395, width: 76, height: 45 }),
      triggerBounds: Object.freeze({ x: 638, y: 300, width: 205, height: 170 }),
      fallStartY: 252,
      warningDuration: 1.25,
      fallDuration: 0.5,
      restDuration: 8
    }),
    Object.freeze({
      id: "ultimate-swamp-hidden-pitfall",
      kind: "pitfall",
      damage: 12,
      damageInterval: 1.8,
      warning: "HIDDEN PITFALL! KEEP MOVING!",
      bounds: Object.freeze({ x: 812, y: 450, width: 45, height: 19 })
    })
  ]);
  const [
    THORNY_BUSH_HAZARD,
    POISONOUS_WATER_HAZARD,
    UNSTABLE_GROUND_HAZARD,
    DEEP_MUD_HAZARD,
    TOXIC_PLANT_HAZARD
  ] = TERRAIN_HAZARDS;
  const CROCODILE_STATE = Object.freeze({
    PATROL: "PATROL",
    CHASE: "CHASE",
    ATTACK: "ATTACK"
  });
  const LEVEL_ENEMY_CONFIGS = Object.freeze([
    Object.freeze([
      Object.freeze({
        id: "crocodile-southern-marshes",
        x: 80,
        y: 382,
        patrolMin: 80,
        patrolMax: 120,
        patrolSpeed: 20,
        chaseSpeed: 46,
        detectionRadius: 85,
        loseRadius: 145,
        attackRange: 44,
        damage: 10
      })
    ]),
    Object.freeze([
      Object.freeze({
        id: "crocodile-causeway-mid",
        x: 380,
        y: 382,
        patrolMin: 380,
        patrolMax: 445,
        patrolSpeed: 30,
        chaseSpeed: 72,
        detectionRadius: 175,
        loseRadius: 280,
        attackRange: 52,
        damage: 18
      }),
      Object.freeze({
        id: "crocodile-causeway-exit-guard",
        x: 690,
        y: 382,
        patrolMin: 690,
        patrolMax: 750,
        patrolSpeed: 27,
        chaseSpeed: 68,
        detectionRadius: 165,
        loseRadius: 265,
        attackRange: 50,
        damage: 20
      })
    ]),
    Object.freeze([
      Object.freeze({
        id: "crocodile-toxic-swamp",
        x: 690,
        y: 382,
        patrolMin: 660,
        patrolMax: 760,
        patrolSpeed: 28,
        chaseSpeed: 62,
        detectionRadius: 145,
        loseRadius: 240,
        attackRange: 48,
        damage: 18
      })
    ]),
    Object.freeze([
      Object.freeze({
        id: "forgotten-forest-thorn-wolf",
        type: "forest-creature",
        creatureType: "thorn-wolf",
        x: 492,
        y: 382,
        patrolMin: 485,
        patrolMax: 555,
        patrolSpeed: 31,
        chaseSpeed: 75,
        detectionRadius: 165,
        loseRadius: 275,
        attackRange: 50,
        damage: 16
      }),
      Object.freeze({
        id: "forgotten-forest-moss-stalker",
        type: "forest-creature",
        creatureType: "moss-stalker",
        x: 735,
        y: 382,
        patrolMin: 715,
        patrolMax: 805,
        patrolSpeed: 26,
        chaseSpeed: 68,
        detectionRadius: 155,
        loseRadius: 260,
        attackRange: 48,
        damage: 18
      })
    ]),
    Object.freeze([
      Object.freeze({
        id: "ultimate-swamp-crocodile-west",
        x: 275,
        y: 382,
        patrolMin: 270,
        patrolMax: 330,
        patrolSpeed: 31,
        chaseSpeed: 78,
        detectionRadius: 155,
        loseRadius: 260,
        attackRange: 52,
        damage: 20
      }),
      Object.freeze({
        id: "ultimate-swamp-crocodile-ruins",
        x: 500,
        y: 382,
        patrolMin: 500,
        patrolMax: 560,
        patrolSpeed: 28,
        chaseSpeed: 74,
        detectionRadius: 165,
        loseRadius: 275,
        attackRange: 52,
        damage: 20
      }),
      Object.freeze({
        id: "ultimate-swamp-crocodile-eastern-bank",
        x: 650,
        y: 382,
        patrolMin: 645,
        patrolMax: 700,
        patrolSpeed: 30,
        chaseSpeed: 76,
        detectionRadius: 170,
        loseRadius: 285,
        attackRange: 54,
        damage: 22
      }),
      Object.freeze({
        id: "ancient-swamp-guardian",
        type: "swamp-guardian",
        x: 745,
        y: 355,
        patrolMin: 730,
        patrolMax: 810,
        patrolSpeed: 20,
        chaseSpeed: 56,
        detectionRadius: 195,
        loseRadius: 320,
        attackRange: 170,
        damage: 24,
        maxHealth: 150
      })
    ])
  ]);
  const COLLECTIBLE_TYPE = Object.freeze({
    HEALTH_HERB: "health-herb",
    STAMINA_FRUIT: "stamina-fruit",
    SURVIVAL_COIN: "survival-coin",
    SUPPLY_BOX: "supply-box"
  });
  const VALID_COLLECTIBLE_TYPES = new Set(Object.values(COLLECTIBLE_TYPE));
  const LEVEL_COLLECTIBLE_CONFIGS = Object.freeze([
    Object.freeze([
      Object.freeze({
        id: "health-herb-marsh",
        type: COLLECTIBLE_TYPE.HEALTH_HERB,
        x: 310,
        y: 416,
        width: 28,
        height: 34
      }),
      Object.freeze({
        id: "health-herb-east-marsh",
        type: COLLECTIBLE_TYPE.HEALTH_HERB,
        x: 376,
        y: 416,
        width: 28,
        height: 34
      }),
      Object.freeze({
        id: "survival-coin-west-marsh",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 340,
        y: 414,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "stamina-fruit-west-marsh",
        type: COLLECTIBLE_TYPE.STAMINA_FRUIT,
        x: 476,
        y: 416,
        width: 30,
        height: 34
      }),
      Object.freeze({
        id: "stamina-fruit-marsh",
        type: COLLECTIBLE_TYPE.STAMINA_FRUIT,
        x: 676,
        y: 416,
        width: 30,
        height: 34
      }),
      Object.freeze({
        id: "survival-coin-marsh",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 603,
        y: 414,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "survival-coin-east-marsh",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 700,
        y: 414,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "supply-box-marsh",
        type: COLLECTIBLE_TYPE.SUPPLY_BOX,
        x: 777,
        y: 414,
        width: 30,
        height: 34
      })
    ]),
    Object.freeze([
      Object.freeze({
        id: "health-herb-causeway",
        type: COLLECTIBLE_TYPE.HEALTH_HERB,
        x: 150,
        y: 414,
        width: 28,
        height: 34
      }),
      Object.freeze({
        id: "survival-coin-causeway-west",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 200,
        y: 414,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "stamina-fruit-causeway",
        type: COLLECTIBLE_TYPE.STAMINA_FRUIT,
        x: 350,
        y: 410,
        width: 30,
        height: 34
      }),
      Object.freeze({
        id: "survival-coin-causeway-mid",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 530,
        y: 414,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "supply-box-causeway",
        type: COLLECTIBLE_TYPE.SUPPLY_BOX,
        x: 560,
        y: 414,
        width: 30,
        height: 34
      }),
      Object.freeze({
        id: "survival-coin-causeway-east",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 600,
        y: 396,
        width: 24,
        height: 30
      })
    ]),
    Object.freeze([
      Object.freeze({
        id: "health-herb-poisonous-swamp",
        type: COLLECTIBLE_TYPE.HEALTH_HERB,
        x: 145,
        y: 416,
        width: 28,
        height: 34
      }),
      Object.freeze({
        id: "survival-coin-poisonous-swamp-west",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 190,
        y: 414,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "stamina-fruit-poisonous-swamp-west",
        type: COLLECTIBLE_TYPE.STAMINA_FRUIT,
        x: 365,
        y: 414,
        width: 30,
        height: 34
      }),
      Object.freeze({
        id: "survival-coin-poisonous-swamp-mid",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 435,
        y: 414,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "supply-box-poisonous-swamp",
        type: COLLECTIBLE_TYPE.SUPPLY_BOX,
        x: 610,
        y: 414,
        width: 30,
        height: 34
      }),
      Object.freeze({
        id: "stamina-fruit-poisonous-swamp-east",
        type: COLLECTIBLE_TYPE.STAMINA_FRUIT,
        x: 705,
        y: 414,
        width: 30,
        height: 34
      }),
      Object.freeze({
        id: "survival-coin-poisonous-swamp-east",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 810,
        y: 414,
        width: 24,
        height: 30
      })
    ]),
    Object.freeze([
      Object.freeze({
        id: "health-herb-forgotten-forest-west",
        type: COLLECTIBLE_TYPE.HEALTH_HERB,
        x: 145,
        y: 416,
        width: 28,
        height: 34
      }),
      Object.freeze({
        id: "health-herb-forgotten-forest-east",
        type: COLLECTIBLE_TYPE.HEALTH_HERB,
        x: 635,
        y: 414,
        width: 28,
        height: 34
      }),
      Object.freeze({
        id: "stamina-fruit-forgotten-forest-west",
        type: COLLECTIBLE_TYPE.STAMINA_FRUIT,
        x: 280,
        y: 414,
        width: 30,
        height: 34
      }),
      Object.freeze({
        id: "stamina-fruit-forgotten-forest-east",
        type: COLLECTIBLE_TYPE.STAMINA_FRUIT,
        x: 720,
        y: 414,
        width: 30,
        height: 34
      }),
      Object.freeze({
        id: "survival-coin-forgotten-forest-west",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 195,
        y: 414,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "survival-coin-forgotten-forest-mid-west",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 405,
        y: 414,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "survival-coin-forgotten-forest-mid-east",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 590,
        y: 414,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "survival-coin-forgotten-forest-east",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 830,
        y: 414,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "supply-box-forgotten-forest",
        type: COLLECTIBLE_TYPE.SUPPLY_BOX,
        x: 555,
        y: 414,
        width: 30,
        height: 34
      })
    ]),
    Object.freeze([
      Object.freeze({
        id: "health-herb-ultimate-swamp",
        type: COLLECTIBLE_TYPE.HEALTH_HERB,
        x: 145,
        y: 414,
        width: 28,
        height: 34
      }),
      Object.freeze({
        id: "stamina-fruit-ultimate-swamp",
        type: COLLECTIBLE_TYPE.STAMINA_FRUIT,
        x: 385,
        y: 414,
        width: 30,
        height: 34
      }),
      Object.freeze({
        id: "survival-coin-ultimate-swamp-west",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 180,
        y: 414,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "survival-coin-ultimate-swamp-mid-west",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 465,
        y: 398,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "survival-coin-ultimate-swamp-mid-east",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 615,
        y: 398,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "survival-coin-ultimate-swamp-east",
        type: COLLECTIBLE_TYPE.SURVIVAL_COIN,
        x: 790,
        y: 414,
        width: 24,
        height: 30
      }),
      Object.freeze({
        id: "supply-box-ultimate-swamp",
        type: COLLECTIBLE_TYPE.SUPPLY_BOX,
        x: 560,
        y: 414,
        width: 30,
        height: 34
      })
    ])
  ]);
  const LEVEL_ONE_TUTORIAL = Object.freeze([
    Object.freeze({
      title: "WELCOME TO SWAMP SURVIVAL!",
      message: "SURVIVE THE SWAMP AND REACH THE EXIT!",
      controls: "A / LEFT ARROW – MOVE LEFT  ·  D / RIGHT ARROW – MOVE RIGHT"
    }),
    Object.freeze({
      title: "Mind the obstacles.",
      message: "Jump while grounded to clear rocks and fallen logs.",
      controls: "SPACE / W / UP ARROW – JUMP"
    }),
    Object.freeze({
      title: "Save your strength.",
      message: "Run to move faster, but it drains stamina quickly.",
      controls: "HOLD SHIFT – RUN"
    }),
    Object.freeze({
      title: "Catch your breath.",
      message: "Standing still on safe ground gradually restores stamina.",
      controls: "STAND STILL – RECOVER STAMINA"
    }),
    Object.freeze({
      title: "Try the pressure plate.",
      message: "Step onto the wooden plate to open an optional shortcut. You can also jump past its gate.",
      controls: "STAND ON THE PLATE – NO BUTTON REQUIRED"
    })
  ]);
  const LEVEL_TWO_BRIEFING = Object.freeze([
    Object.freeze({
      title: "LEVEL 2 - CROCODILE TERRITORY",
      message: "CROSS THE CROCODILE-INFESTED SWAMP AND REACH THE EXIT!",
      controls: "WARNING! DANGEROUS CROCODILES AHEAD!"
    })
  ]);
  const LEVEL_THREE_BRIEFING = Object.freeze([
    Object.freeze({
      title: "LEVEL 3 - POISONOUS SWAMP",
      message: "SURVIVE THE TOXIC SWAMP AND REACH THE EXIT!",
      controls: "CAUTION! TOXIC ZONES CAN DRAIN YOUR HEALTH!"
    })
  ]);
  const LEVEL_FOUR_BRIEFING = Object.freeze([
    Object.freeze({
      title: "LEVEL 4 - THE FORGOTTEN FOREST",
      message: "EXPLORE THE FOREST, AVOID ITS TRAPS AND FIND THE EXIT!",
      controls: "DANGER! THE FOREST HIDES MANY SECRETS!"
    })
  ]);
  const LEVEL_FIVE_BRIEFING = Object.freeze([
    Object.freeze({
      title: "LEVEL 5 - ULTIMATE SURVIVAL",
      message: "SURVIVE THE FINAL SWAMP CHALLENGE!",
      controls: "THIS IS YOUR FINAL TEST. GOOD LUCK!"
    })
  ]);

  class StaminaManager {
    constructor() {
      this.maxStamina = 100;
      this.currentStamina = this.maxStamina;
      this.displayStamina = this.maxStamina;
      this.staminaConsumption = Object.freeze({ walking: 1, running: 15, jumping: 8 });
      this.staminaRegeneration = 12;
      this.runRecoveryThreshold = 20;
      this.lowStaminaThreshold = 25;
      this.runLocked = false;
    }

    get canRun() {
      return this.currentStamina > 0 && !this.runLocked;
    }

    get canJump() {
      return this.currentStamina >= this.staminaConsumption.jumping;
    }

    get warningMessage() {
      if (this.currentStamina <= 0) {
        return "EXHAUSTED! REST TO RECOVER";
      }
      return this.currentStamina < this.lowStaminaThreshold ? "LOW STAMINA!" : "";
    }

    consumeStamina(amount) {
      if (!Number.isFinite(amount) || amount < 0) {
        throw new RangeError("Stamina consumption must be a non-negative number.");
      }

      const previousStamina = this.currentStamina;
      this.currentStamina = Math.max(0, this.currentStamina - amount);
      if (this.currentStamina === 0) {
        this.runLocked = true;
      }
      return previousStamina - this.currentStamina;
    }

    regenerateStamina(amount) {
      if (!Number.isFinite(amount) || amount < 0) {
        throw new RangeError("Stamina regeneration must be a non-negative number.");
      }

      const previousStamina = this.currentStamina;
      this.currentStamina = Math.min(this.maxStamina, this.currentStamina + amount);
      if (this.runLocked && this.currentStamina >= this.runRecoveryThreshold) {
        this.runLocked = false;
      }
      return this.currentStamina - previousStamina;
    }

    updateStamina(moving, running, jumping, deltaTime) {
      if (deltaTime <= 0) {
        return;
      }

      if (moving) {
        const rate = running
          ? this.staminaConsumption.running
          : this.staminaConsumption.walking;
        this.consumeStamina(rate * deltaTime);
      } else if (!jumping) {
        this.regenerateStamina(this.staminaRegeneration * deltaTime);
      }

      const smoothing = Math.min(1, deltaTime * 10);
      this.displayStamina += (this.currentStamina - this.displayStamina) * smoothing;
    }

    resetStamina() {
      this.currentStamina = this.maxStamina;
      this.displayStamina = this.maxStamina;
      this.runLocked = false;
    }

    canPlayerRun() {
      return this.canRun;
    }

    canPlayerJump() {
      return this.canJump;
    }
  }

  class CollisionManager {
    constructor() {
      this.objects = new Map();
      this.solidObjects = [];
      this.interactiveObjects = [];
      this.activeContacts = new Set();
      this.debugEnabled = false;
      this.levelObjectIds = new Set();
      this.configureLevel(0);
    }

    configureLevel(levelIndex) {
      this.levelObjectIds.forEach((id) => this.removeObject(id));
      this.levelObjectIds.clear();

      const solids = levelIndex === 0
        ? [...TRAIL_BOULDERS, ...SCENE_SOLIDS]
        : levelIndex === 1
          ? LEVEL_TWO_SOLIDS
          : levelIndex === 2
            ? LEVEL_THREE_SOLIDS
            : levelIndex === 3
              ? LEVEL_FOUR_SOLIDS
              : levelIndex === 4
                ? LEVEL_FIVE_SOLIDS
            : [];
      const hazards = levelIndex === 0
        ? TERRAIN_HAZARDS
        : levelIndex === 1
          ? LEVEL_TWO_HAZARDS
          : levelIndex === 2
            ? LEVEL_THREE_HAZARDS
            : levelIndex === 3
              ? LEVEL_FOUR_HAZARDS
              : levelIndex === 4
                ? LEVEL_FIVE_HAZARDS
            : [];

      solids.forEach((solid) => {
        this.addObject({ id: solid.id, type: "solid", bounds: solid.bounds });
        this.levelObjectIds.add(solid.id);
      });
      hazards.forEach((hazard) => {
        this.addObject({
          id: hazard.id,
          type: hazard.type,
          damage: hazard.damage,
          warning: hazard.warning,
          bounds: hazard.bounds
        });
        this.levelObjectIds.add(hazard.id);
      });
      this.resetContacts();
    }

    addObject(object) {
      if (!object || typeof object.id !== "string" || object.id.trim() === "") {
        throw new TypeError("A collision object must have a non-empty string id.");
      }
      if (!COLLISION_TYPES.has(object.type)) {
        throw new TypeError(`Unknown collision object type: ${object.type}`);
      }
      const bounds = object.bounds;
      if (!bounds
        || ![bounds.x, bounds.y, bounds.width, bounds.height].every(Number.isFinite)
        || bounds.width <= 0
        || bounds.height <= 0) {
        throw new RangeError("Collision object bounds must be a positive finite rectangle.");
      }
      if (this.objects.has(object.id)) {
        throw new Error(`Collision object id already exists: ${object.id}`);
      }

      const isHazard = object.type === "normalHazard"
        || object.type === "strongHazard"
        || object.type === "enemy";
      const defaultDamage = object.type === "strongHazard" ? 20 : 10;
      const entry = {
        id: object.id,
        type: object.type,
        bounds: {
          x: bounds.x,
          y: bounds.y,
          width: bounds.width,
          height: bounds.height
        },
        damage: isHazard ? (object.damage === undefined ? defaultDamage : object.damage) : 0,
        onContact: object.onContact,
        warning: object.warning || ""
      };

      if (isHazard && (!Number.isFinite(entry.damage) || entry.damage <= 0)) {
        throw new RangeError("Hazard damage must be a positive finite number.");
      }
      if (entry.onContact !== undefined && typeof entry.onContact !== "function") {
        throw new TypeError("Collision onContact must be a function.");
      }

      this.objects.set(entry.id, entry);
      if (entry.type === "solid") {
        this.solidObjects.push(entry);
      } else {
        this.interactiveObjects.push(entry);
      }
      return entry;
    }

    removeObject(id) {
      const object = this.objects.get(id);
      if (!object) {
        return false;
      }

      this.objects.delete(id);
      this.activeContacts.delete(id);
      const collection = object.type === "solid" ? this.solidObjects : this.interactiveObjects;
      const index = collection.indexOf(object);
      if (index !== -1) {
        collection.splice(index, 1);
      }
      return true;
    }

    resetContacts() {
      this.activeContacts.clear();
    }

    isPlayerColliding(player, objectId) {
      const object = this.objects.get(objectId);
      return Boolean(object && CollisionManager.intersects(player.getBounds(), object.bounds));
    }

    movePlayer(player, axis, distance) {
      if ((axis !== "x" && axis !== "y") || !Number.isFinite(distance)) {
        throw new TypeError("Player collision movement requires an x/y axis and finite distance.");
      }

      const position = axis === "x" ? "x" : "y";
      const previousPosition = player[position];
      const maxPosition = axis === "x"
        ? GAME_WIDTH - player.width
        : player.groundY - player.height;
      player[position] = Math.max(0, Math.min(maxPosition, previousPosition + distance));
      let collidedWithSolid = false;

      for (let index = 0; index < this.solidObjects.length; index += 1) {
        const obstacle = this.solidObjects[index];
        const playerBounds = player.getBounds();
        if (!CollisionManager.intersects(playerBounds, obstacle.bounds)) {
          continue;
        }

        collidedWithSolid = true;
        if (axis === "x") {
          if (distance > 0) {
            player.x = obstacle.bounds.x - player.hitbox.offsetX - player.hitbox.width;
          } else if (distance < 0) {
            player.x = obstacle.bounds.x + obstacle.bounds.width - player.hitbox.offsetX;
          } else {
            const pushLeft = playerBounds.x + playerBounds.width - obstacle.bounds.x;
            const pushRight = obstacle.bounds.x + obstacle.bounds.width - playerBounds.x;
            player.x += pushLeft < pushRight ? -pushLeft : pushRight;
          }
          player.x = Math.max(0, Math.min(GAME_WIDTH - player.width, player.x));
        } else if (distance > 0) {
          player.y = obstacle.bounds.y - player.hitbox.offsetY - player.hitbox.height;
          player.verticalVelocity = 0;
          player.grounded = true;
          player.groundedOnObjectId = obstacle.id;
        } else if (distance < 0) {
          player.y = obstacle.bounds.y + obstacle.bounds.height - player.hitbox.offsetY;
          player.verticalVelocity = 0;
          player.grounded = false;
          player.groundedOnObjectId = null;
        }
      }

      if (axis === "y" && !collidedWithSolid && player.y >= player.groundY - player.height) {
        player.y = player.groundY - player.height;
        player.verticalVelocity = 0;
        player.grounded = true;
        player.groundedOnObjectId = null;
      } else if (axis === "x" && player.groundedOnObjectId) {
        const support = this.objects.get(player.groundedOnObjectId);
        const bounds = player.getBounds();
        if (!support
          || !CollisionManager.intersects(
            { x: bounds.x, y: bounds.y + 1, width: bounds.width, height: bounds.height },
            support.bounds
          )
          || Math.abs(bounds.y + bounds.height - support.bounds.y) > 1) {
          player.grounded = false;
          player.groundedOnObjectId = null;
        }
      }

      return player[position] - previousPosition;
    }

    updatePlayer(player, onCollision) {
      const playerBounds = player.getBounds();
      for (let index = this.interactiveObjects.length - 1; index >= 0; index -= 1) {
        const object = this.interactiveObjects[index];
        if (object.type === "enemy") {
          this.activeContacts.delete(object.id);
          continue;
        }
        if (!CollisionManager.intersects(playerBounds, object.bounds)) {
          this.activeContacts.delete(object.id);
          continue;
        }
        if (this.activeContacts.has(object.id)) {
          continue;
        }

        if (onCollision(object, player) !== false && this.objects.has(object.id)) {
          this.activeContacts.add(object.id);
        }
      }
    }

    drawDebug(ctx, player) {
      if (!this.debugEnabled) {
        return;
      }

      const colors = {
        solid: "#87c98a",
        normalHazard: "#ef806d",
        strongHazard: "#f05d52",
        enemy: "#e9a363",
        collectible: "#78d5ce"
      };
      ctx.save();
      ctx.lineWidth = 2;
      ctx.font = "10px Consolas, monospace";
      this.objects.forEach((object) => {
        const { x, y, width, height } = object.bounds;
        ctx.strokeStyle = colors[object.type];
        ctx.fillStyle = `${colors[object.type]}22`;
        ctx.fillRect(x, y, width, height);
        ctx.strokeRect(x, y, width, height);
        ctx.fillStyle = colors[object.type];
        ctx.fillText(object.id, x, y - 5);
      });

      const bounds = player.getBounds();
      ctx.strokeStyle = "#f4d96b";
      ctx.fillStyle = "rgba(244, 217, 107, 0.12)";
      ctx.fillRect(bounds.x, bounds.y, bounds.width, bounds.height);
      ctx.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height);
      ctx.fillStyle = "#f4d96b";
      ctx.fillText("PLAYER HITBOX", bounds.x, bounds.y - 5);
      ctx.restore();
    }

    static intersects(first, second) {
      return first.x < second.x + second.width
        && first.x + first.width > second.x
        && first.y < second.y + second.height
        && first.y + first.height > second.y;
    }
  }

  class EnvironmentalSwitch {
    constructor(config) {
      this.id = config.id;
      this.type = config.type;
      this.bounds = { ...config.bounds };
      this.interactionRange = config.interactionRange || 80;
      this.label = config.label || "SWITCH";
      this.order = config.order || 0;
      this.activated = false;
      this.animationTime = 0;
    }

    update(deltaTime) {
      this.animationTime += deltaTime;
    }

    getCenter() {
      return {
        x: this.bounds.x + this.bounds.width / 2,
        y: this.bounds.y + this.bounds.height / 2
      };
    }
  }

  class PuzzleGate {
    constructor(config) {
      this.id = config.id;
      this.style = config.style;
      this.label = config.label || "SEALED GATE";
      this.bounds = { ...config.bounds };
      this.visualBounds = config.visualBounds ? { ...config.visualBounds } : this.bounds;
      this.openDuration = 0.8;
      this.openProgress = 0;
      this.opening = false;
      this.opened = false;
    }

    update(deltaTime) {
      if (!this.opening || this.opened) {
        return false;
      }

      this.openProgress = Math.min(1, this.openProgress + deltaTime / this.openDuration);
      if (this.openProgress < 1) {
        return false;
      }

      this.opening = false;
      this.opened = true;
      return true;
    }
  }

  class EnvironmentalPuzzleManager {
    constructor(collisionManager) {
      this.collisionManager = collisionManager;
      this.switches = [];
      this.switchById = new Map();
      this.gates = [];
      this.gateById = new Map();
      this.puzzles = [];
      this.particles = [];
    }

    configureLevel(levelIndex) {
      const config = LEVEL_PUZZLE_CONFIGS[levelIndex];
      this.switches = (config ? config.switches : []).map((item) => new EnvironmentalSwitch(item));
      this.switchById = new Map(this.switches.map((item) => [item.id, item]));
      this.gates = (config ? config.gates : []).map((item) => new PuzzleGate(item));
      this.gateById = new Map(this.gates.map((item) => [item.id, item]));
      this.puzzles = (config ? config.puzzles : []).map((item) => ({
        ...item,
        switchIds: [...item.switchIds],
        progress: 0,
        completed: false
      }));
      this.particles = [];

      this.puzzles.forEach((puzzle) => {
        if (!puzzle.switchIds.every((id) => this.switchById.has(id)) || !this.gateById.has(puzzle.gateId)) {
          throw new Error(`Puzzle configuration is incomplete: ${puzzle.id}`);
        }
      });

      this.gates.forEach((gate) => {
        this.collisionManager.addObject({
          id: gate.id,
          type: "solid",
          bounds: gate.bounds
        });
        this.collisionManager.levelObjectIds.add(gate.id);
      });
    }

    update(deltaTime, player, game) {
      this.switches.forEach((item) => item.update(deltaTime));
      this.gates.forEach((gate) => {
        if (gate.update(deltaTime)) {
          this.collisionManager.removeObject(gate.id);
        }
      });
      this.updatePressurePlates(player, game);
      this.updateParticles(deltaTime);
    }

    updatePressurePlates(player, game) {
      if (!player.grounded || player.health <= 0) {
        return;
      }

      this.switches.forEach((item) => {
        if (item.type !== "pressure-plate" || item.activated
          || !CollisionManager.intersects(player.getBounds(), item.bounds)) {
          return;
        }

        const puzzle = this.puzzles.find((entry) => (
          !entry.completed && entry.switchIds.includes(item.id)
        ));
        if (puzzle) {
          this.activatePuzzleSwitch(puzzle, item, game);
        }
      });
    }

    interact(player, game) {
      if (game.state !== GAME_STATE.PLAYING || game.introPending || player.health <= 0) {
        return false;
      }

      const item = this.getNearbySwitch(player);
      if (!item) {
        return false;
      }
      const puzzle = this.puzzles.find((entry) => (
        !entry.completed && entry.switchIds.includes(item.id)
      ));
      return puzzle ? this.activatePuzzleSwitch(puzzle, item, game) : false;
    }

    getNearbySwitch(player) {
      const playerBounds = player.getBounds();
      const playerCenter = {
        x: playerBounds.x + playerBounds.width / 2,
        y: playerBounds.y + playerBounds.height / 2
      };
      let closest = null;
      let closestDistance = Infinity;

      this.switches.forEach((item) => {
        if (item.type === "pressure-plate" || item.activated) {
          return;
        }
        const center = item.getCenter();
        const distance = Math.hypot(center.x - playerCenter.x, center.y - playerCenter.y);
        if (distance <= item.interactionRange && distance < closestDistance) {
          closest = item;
          closestDistance = distance;
        }
      });
      return closest;
    }

    activatePuzzleSwitch(puzzle, item, game) {
      if (puzzle.completed) {
        return false;
      }

      if (puzzle.type === "sequence") {
        const expectedId = puzzle.switchIds[puzzle.progress];
        if (item.id !== expectedId) {
          puzzle.progress = 0;
          puzzle.switchIds.forEach((id) => {
            this.switchById.get(id).activated = false;
          });
          game.showWarning("WRONG SEQUENCE! TRY AGAIN.", 2.8, 4);
          game.audio.playUiSound();
          return false;
        }

        item.activated = true;
        puzzle.progress += 1;
        game.audio.playUiSound();
        if (puzzle.progress === puzzle.switchIds.length) {
          this.completePuzzle(puzzle, game);
        } else {
          game.showWarning(`CORRECT SEQUENCE: ${puzzle.progress}/${puzzle.switchIds.length}`, 2.2, 4);
        }
        return true;
      }

      if (item.activated) {
        return false;
      }

      item.activated = true;
      game.audio.playUiSound();
      if (puzzle.type === "mechanism") {
        const activatedCount = puzzle.switchIds.filter((id) => this.switchById.get(id).activated).length;
        if (activatedCount === puzzle.switchIds.length) {
          this.completePuzzle(puzzle, game);
        } else {
          game.showWarning("SWITCH ACTIVATED! FIND THE REMAINING SWITCHES.", 2.2, 4);
        }
      } else {
        this.completePuzzle(puzzle, game);
      }
      return true;
    }

    completePuzzle(puzzle, game) {
      if (puzzle.completed) {
        return;
      }

      puzzle.completed = true;
      game.awardPuzzle(puzzle.id);
      const gate = this.gateById.get(puzzle.gateId);
      (puzzle.clearsHazards || []).forEach((id) => {
        this.collisionManager.removeObject(id);
      });
      if (!gate.opened && !gate.opening) {
        gate.opening = true;
        this.spawnCompletionParticles(gate.bounds);
      }
      const message = puzzle.requiredForExit
        ? "FINAL MECHANISM COMPLETE! GATE UNLOCKED!"
        : "PUZZLE COMPLETED! GATE UNLOCKED!";
      game.showWarning(message, 3.2, 4);
      game.audio.playUiSound();
    }

    canExit() {
      return this.puzzles
        .filter((puzzle) => puzzle.requiredForExit)
        .every((puzzle) => puzzle.completed && this.gateById.get(puzzle.gateId).opened);
    }

    updateParticles(deltaTime) {
      this.particles = this.particles.filter((particle) => {
        particle.life -= deltaTime;
        particle.x += particle.velocityX * deltaTime;
        particle.y += particle.velocityY * deltaTime;
        particle.velocityY += 22 * deltaTime;
        return particle.life > 0;
      });
    }

    spawnCompletionParticles(bounds) {
      const centerX = bounds.x + bounds.width / 2;
      const centerY = bounds.y + bounds.height / 2;
      for (let index = 0; index < 18; index += 1) {
        const angle = (Math.PI * 2 * index) / 18;
        const speed = 28 + (index % 4) * 9;
        this.particles.push({
          x: centerX,
          y: centerY,
          velocityX: Math.cos(angle) * speed,
          velocityY: Math.sin(angle) * speed - 12,
          life: 0.7 + (index % 3) * 0.12,
          maxLife: 0.94
        });
      }
    }

    draw(ctx, time, player, game) {
      this.puzzles.forEach((puzzle) => {
        if (puzzle.completed && puzzle.safePath) {
          this.drawSafePath(ctx, puzzle.safePath);
        }
      });
      this.gates.forEach((gate) => this.drawGate(ctx, gate, time));
      this.switches.forEach((item) => this.drawSwitch(ctx, item, time));
      this.puzzles.forEach((puzzle) => this.drawProgress(ctx, puzzle));
      this.drawParticles(ctx);
      if (game.collisions.debugEnabled) {
        this.drawDebug(ctx);
      }
    }

    drawSafePath(ctx, bounds) {
      ctx.save();
      ctx.fillStyle = "rgba(55, 74, 51, 0.96)";
      ctx.fillRect(bounds.x, bounds.y, bounds.width, bounds.height);
      ctx.strokeStyle = "rgba(157, 190, 130, 0.88)";
      ctx.lineWidth = 2;
      ctx.strokeRect(bounds.x + 1, bounds.y + 1, bounds.width - 2, bounds.height - 2);
      ctx.strokeStyle = "rgba(112, 145, 105, 0.8)";
      ctx.lineWidth = 1;
      for (let plank = 1; plank < 4; plank += 1) {
        const x = bounds.x + plank * (bounds.width / 4);
        ctx.beginPath();
        ctx.moveTo(x, bounds.y + 3);
        ctx.lineTo(x, bounds.y + bounds.height - 3);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawInteractionPrompt(ctx, player, game) {
      if (game.state !== GAME_STATE.PLAYING || game.introPending || player.health <= 0) {
        return;
      }

      const nearbySwitch = this.getNearbySwitch(player);
      const nearbyPlate = this.getNearbyPlate(player);
      if (nearbySwitch) {
        this.drawPrompt(ctx, nearbySwitch, "PRESS E TO ACTIVATE");
      } else if (nearbyPlate) {
        this.drawPrompt(ctx, nearbyPlate, "STEP ON PRESSURE PLATE");
      }
    }

    getNearbyPlate(player) {
      const playerBounds = player.getBounds();
      const playerCenterX = playerBounds.x + playerBounds.width / 2;
      return this.switches.find((item) => (
        item.type === "pressure-plate"
        && !item.activated
        && Math.abs(item.getCenter().x - playerCenterX) <= item.interactionRange
      )) || null;
    }

    drawGate(ctx, gate, time) {
      if (gate.opened) {
        return;
      }

      const bounds = gate.visualBounds;
      const progress = gate.openProgress;
      const lift = progress * (bounds.height + 16);
      const centerX = bounds.x + bounds.width / 2;
      const width = Math.max(bounds.width + 26, 58);
      const top = bounds.y - lift;
      const color = gate.style === "final" || gate.style === "ancient"
        ? "#9ccaa1"
        : gate.style === "stone"
          ? "#a5a58a"
          : "#b4975e";
      const pulse = 0.72 + (Math.sin(time * 3.2) + 1) * 0.12;

      ctx.save();
      ctx.globalAlpha = 1 - progress * 0.36;
      ctx.shadowColor = gate.opening ? "#c4e6a1" : "rgba(151, 187, 129, 0.32)";
      ctx.shadowBlur = gate.opening ? 18 + pulse * 8 : 7;
      ctx.fillStyle = "rgba(12, 21, 16, 0.94)";
      ctx.fillRect(centerX - width / 2, top + 8, width, bounds.height - 8);
      ctx.strokeStyle = color;
      ctx.lineWidth = gate.style === "final" ? 4 : 3;
      ctx.strokeRect(centerX - width / 2, top + 8, width, bounds.height - 8);
      ctx.shadowBlur = 0;

      if (gate.style === "wood") {
        ctx.strokeStyle = "#795f39";
        ctx.lineWidth = 3;
        for (let bar = 0; bar < 4; bar += 1) {
          const x = centerX - width / 2 + 9 + bar * ((width - 18) / 3);
          ctx.beginPath();
          ctx.moveTo(x, top + 12);
          ctx.lineTo(x, top + bounds.height - 4);
          ctx.stroke();
        }
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(centerX - width / 2 + 3, top + 24);
        ctx.lineTo(centerX + width / 2 - 3, top + 24);
        ctx.stroke();
      } else {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        for (let bar = 0; bar < 4; bar += 1) {
          const x = centerX - width / 2 + 9 + bar * ((width - 18) / 3);
          ctx.beginPath();
          ctx.moveTo(x, top + 15);
          ctx.lineTo(x, top + bounds.height - 4);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(186, 235, 156, ${0.42 + pulse * 0.26})`;
        ctx.beginPath();
        ctx.arc(centerX, top + bounds.height * 0.56, 5 + pulse, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "rgba(9, 15, 11, 0.9)";
      ctx.fillRect(centerX - width / 2 - 5, top + 2, width + 10, 10);
      ctx.fillStyle = color;
      ctx.font = "7px 'DM Mono', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(gate.label, centerX, top + 7);
      ctx.restore();
    }

    drawSwitch(ctx, item, time) {
      const bounds = item.bounds;
      const center = item.getCenter();
      const pulse = 0.65 + (Math.sin(time * 3 + item.animationTime) + 1) * 0.14;
      const activeColor = item.activated ? "#c4ed9e" : "#c2ad70";
      ctx.save();
      ctx.fillStyle = "rgba(8, 13, 10, 0.38)";
      ctx.beginPath();
      ctx.ellipse(center.x, bounds.y + bounds.height + 2, bounds.width * 0.72, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      if (item.type === "pressure-plate") {
        const pressed = item.activated ? 3 : 0;
        ctx.fillStyle = item.activated ? "#8f7547" : "#755d3c";
        ctx.fillRect(bounds.x, bounds.y + pressed, bounds.width, bounds.height - pressed);
        ctx.strokeStyle = item.activated ? "#d7c27c" : "#a7905b";
        ctx.lineWidth = 2;
        ctx.strokeRect(bounds.x + 0.5, bounds.y + pressed + 0.5, bounds.width - 1, bounds.height - pressed - 1);
        for (let plank = 1; plank < 4; plank += 1) {
          const x = bounds.x + plank * (bounds.width / 4);
          ctx.beginPath();
          ctx.moveTo(x, bounds.y + pressed + 2);
          ctx.lineTo(x, bounds.y + bounds.height - 2);
          ctx.stroke();
        }
      } else if (item.type === "lever") {
        ctx.fillStyle = "#514a37";
        ctx.fillRect(bounds.x + 4, bounds.y + bounds.height - 13, bounds.width - 8, 12);
        ctx.strokeStyle = "#ab9a68";
        ctx.lineWidth = 2;
        ctx.strokeRect(bounds.x + 4.5, bounds.y + bounds.height - 12.5, bounds.width - 9, 11);
        ctx.save();
        ctx.translate(center.x, bounds.y + bounds.height - 12);
        ctx.rotate(item.activated ? -0.78 : -0.22 + Math.sin(time * 1.8) * 0.04);
        ctx.strokeStyle = item.activated ? "#c4ed9e" : "#b8a56e";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -bounds.height * 0.66);
        ctx.stroke();
        ctx.fillStyle = activeColor;
        ctx.beginPath();
        ctx.arc(0, -bounds.height * 0.66, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        const stone = item.type === "stone" || item.type === "ancient";
        const orbY = bounds.y + (stone ? 11 : 13);
        const glow = ctx.createRadialGradient(center.x, orbY, 1, center.x, orbY, item.activated ? 28 : 19);
        glow.addColorStop(0, item.activated
          ? "rgba(199, 248, 159, 0.48)"
          : `rgba(183, 210, 121, ${0.22 * pulse})`);
        glow.addColorStop(1, "rgba(132, 190, 105, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(center.x - 30, orbY - 30, 60, 60);
        ctx.fillStyle = item.activated ? "#637d52" : stone ? "#41473c" : "#304e3b";
        ctx.fillRect(bounds.x + 3, bounds.y + bounds.height - 13, bounds.width - 6, 13);
        ctx.strokeStyle = item.activated ? "#bfd99b" : "#85866b";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(bounds.x + 3.5, bounds.y + bounds.height - 12.5, bounds.width - 7, 12);
        ctx.fillStyle = item.activated ? "#d4f4a8" : `rgba(193, 221, 130, ${pulse})`;
        ctx.beginPath();
        ctx.arc(center.x, orbY, item.activated ? 6 : 5, 0, Math.PI * 2);
        ctx.fill();
        if (item.order) {
          ctx.font = "bold 8px 'DM Mono', Consolas, monospace";
          ctx.textAlign = "center";
          ctx.fillStyle = "#e5dfbf";
          ctx.fillText(String(item.order), center.x, bounds.y + bounds.height - 4);
        }
      }

      ctx.font = "7px 'DM Mono', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = item.activated ? "#d3ebaf" : "rgba(224, 222, 186, 0.78)";
      ctx.fillText(item.activated ? "ACTIVE" : item.label, center.x, bounds.y - 5);
      ctx.restore();
    }

    drawProgress(ctx, puzzle) {
      const relatedSwitches = puzzle.switchIds.map((id) => this.switchById.get(id));
      const gate = this.gateById.get(puzzle.gateId);
      const centerX = gate.bounds.x + gate.bounds.width / 2;
      const top = gate.visualBounds.y - 24;
      const completedCount = puzzle.type === "sequence"
        ? puzzle.progress
        : relatedSwitches.filter((item) => item.activated).length;
      const text = `${puzzle.label} ${completedCount}/${relatedSwitches.length}`;
      const width = Math.max(108, text.length * 5.2 + 18);

      ctx.save();
      ctx.fillStyle = "rgba(10, 17, 13, 0.84)";
      ctx.strokeStyle = puzzle.completed ? "rgba(190, 226, 150, 0.72)" : "rgba(203, 195, 144, 0.42)";
      ctx.lineWidth = 1;
      ctx.fillRect(centerX - width / 2, top, width, 18);
      ctx.strokeRect(centerX - width / 2 + 0.5, top + 0.5, width - 1, 17);
      ctx.font = "7px 'DM Mono', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = puzzle.completed ? "#d5efb1" : "#ddd8b3";
      ctx.fillText(puzzle.completed ? `${puzzle.label} OPEN` : text, centerX, top + 9);
      ctx.restore();
    }

    drawPrompt(ctx, item, message) {
      const center = item.getCenter();
      const width = message.length > 20 ? 178 : 158;
      const x = Math.max(8, Math.min(GAME_WIDTH - width - 8, center.x - width / 2));
      const y = Math.max(118, item.bounds.y - 34);
      ctx.save();
      ctx.fillStyle = "rgba(10, 17, 13, 0.94)";
      ctx.strokeStyle = "rgba(196, 221, 151, 0.78)";
      ctx.lineWidth = 1;
      ctx.fillRect(x, y, width, 23);
      ctx.strokeRect(x + 0.5, y + 0.5, width - 1, 22);
      ctx.font = "bold 8px 'DM Mono', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#d9e7b5";
      ctx.fillText(message, x + width / 2, y + 12);
      ctx.restore();
    }

    drawParticles(ctx) {
      this.particles.forEach((particle) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
        ctx.fillStyle = "#d7f0a2";
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    drawDebug(ctx) {
      ctx.save();
      ctx.strokeStyle = "#d9c86d";
      ctx.fillStyle = "rgba(217, 200, 109, 0.1)";
      ctx.font = "9px Consolas, monospace";
      this.switches.forEach((item) => {
        const center = item.getCenter();
        ctx.beginPath();
        ctx.arc(center.x, center.y, item.interactionRange, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillRect(item.bounds.x, item.bounds.y, item.bounds.width, item.bounds.height);
        ctx.strokeRect(item.bounds.x, item.bounds.y, item.bounds.width, item.bounds.height);
        ctx.fillText(item.id, item.bounds.x, item.bounds.y - 7);
      });
      ctx.restore();
    }
  }

  class LevelHazardManager {
    constructor() {
      this.zones = [];
    }

    configureLevel(levelIndex) {
      const configs = levelIndex === 2
        ? LEVEL_THREE_TIMED_HAZARDS
        : levelIndex === 3
          ? LEVEL_FOUR_TRAPS
          : levelIndex === 4
            ? LEVEL_FIVE_TRAPS
          : [];
      this.zones = configs.map((config) => ({
          ...config,
          elapsed: 0,
          exposureCooldownRemaining: 0,
          wasExposed: false,
          state: "idle",
          stateRemaining: 0,
          impactApplied: false
        }));
    }

    getCyclePhase(zone) {
      const phase = (zone.elapsed + zone.phaseOffset) % zone.cycleDuration;
      const idleDuration = zone.cycleDuration - zone.warningDuration - zone.activeDuration;
      const activeStart = idleDuration + zone.warningDuration;
      return {
        phase,
        idleDuration,
        activeStart,
        warning: phase >= idleDuration && phase < activeStart,
        active: phase >= activeStart
      };
    }

    update(deltaTime, player, game) {
      if (deltaTime <= 0) {
        return;
      }

      const playerBounds = player.getBounds();
      this.zones.forEach((zone) => {
        if (game.state !== GAME_STATE.PLAYING) {
          return;
        }

        if (zone.kind === "falling-branch") {
          this.updateFallingBranch(zone, deltaTime, playerBounds, game);
          return;
        }

        if (zone.kind === "gas-vent" || zone.kind === "spikes") {
          zone.elapsed = (zone.elapsed + deltaTime) % zone.cycleDuration;
        }

        const cycle = zone.kind === "gas-vent" || zone.kind === "spikes"
          ? this.getCyclePhase(zone)
          : null;
        if (cycle && cycle.warning) {
          const warningBounds = zone.warningBounds || {
            x: zone.bounds.x - 110,
            y: zone.bounds.y - 180,
            width: zone.bounds.width + 220,
            height: zone.bounds.height + 180
          };
          if (CollisionManager.intersects(playerBounds, warningBounds)) {
            const remainingWarning = zone.warningDuration - (cycle.phase - cycle.idleDuration);
            game.showWarning(zone.warning, Math.max(0.25, remainingWarning), 2);
          }
        }

        const active = zone.kind === "fog"
          || zone.kind === "pitfall"
          || Boolean(cycle && cycle.active);
        const exposed = active && CollisionManager.intersects(playerBounds, zone.bounds);
        if (exposed && !zone.wasExposed) {
          game.showWarning(zone.warning, 2.4, 2);
        }
        zone.wasExposed = exposed;

        if (!exposed) {
          zone.exposureCooldownRemaining = 0;
          return;
        }

        zone.exposureCooldownRemaining = Math.max(0, zone.exposureCooldownRemaining - deltaTime);
        if (zone.exposureCooldownRemaining === 0) {
          if (game.takePlayerDamage(zone.damage)) {
            game.showWarning(zone.warning, 2.4, 3);
          }
          zone.exposureCooldownRemaining = zone.damageInterval;
        }
      });
    }

    updateFallingBranch(zone, deltaTime, playerBounds, game) {
      if (zone.state === "idle" && CollisionManager.intersects(playerBounds, zone.triggerBounds)) {
        zone.state = "warning";
        zone.stateRemaining = zone.warningDuration;
        game.showWarning(zone.warning, zone.warningDuration, 2);
      }

      if (zone.state === "warning") {
        zone.stateRemaining = Math.max(0, zone.stateRemaining - deltaTime);
        if (zone.stateRemaining === 0) {
          zone.state = "falling";
          zone.stateRemaining = zone.fallDuration;
        }
      } else if (zone.state === "falling") {
        zone.stateRemaining = Math.max(0, zone.stateRemaining - deltaTime);
        if (zone.stateRemaining === 0) {
          zone.state = "rest";
          zone.stateRemaining = zone.restDuration;
          if (!zone.impactApplied && CollisionManager.intersects(playerBounds, zone.bounds)) {
            zone.impactApplied = true;
            if (game.takePlayerDamage(zone.damage)) {
              game.showWarning(zone.warning, 2.4, 3);
            }
          }
        }
      } else if (zone.state === "rest") {
        zone.stateRemaining = Math.max(0, zone.stateRemaining - deltaTime);
        if (zone.stateRemaining === 0) {
          zone.state = "idle";
          zone.impactApplied = false;
        }
      }
    }

    draw(ctx, time) {
      this.zones.forEach((zone) => {
        if (zone.kind === "fog") {
          const bounds = zone.bounds;
          const drift = Math.sin(time * 0.42) * 10;
          const fog = ctx.createRadialGradient(
            bounds.x + bounds.width * 0.52 + drift,
            bounds.y + bounds.height * 0.62,
            3,
            bounds.x + bounds.width * 0.52 + drift,
            bounds.y + bounds.height * 0.62,
            bounds.width * 0.92
          );
          fog.addColorStop(0, "rgba(110, 214, 111, 0.23)");
          fog.addColorStop(0.55, "rgba(86, 167, 112, 0.13)");
          fog.addColorStop(1, "rgba(86, 167, 112, 0)");
          ctx.fillStyle = fog;
          ctx.fillRect(bounds.x - 22, bounds.y - 12, bounds.width + 44, bounds.height + 24);

          for (let index = 0; index < 8; index += 1) {
            const progress = (time * 0.13 + index * 0.137) % 1;
            const x = bounds.x + (index * 47 + time * (3 + index % 3)) % bounds.width;
            const y = bounds.y + bounds.height * (0.25 + (index % 4) * 0.17) - progress * 12;
            ctx.fillStyle = `rgba(174, 237, 129, ${(1 - progress) * 0.45})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.4 + (index % 2), 0, Math.PI * 2);
            ctx.fill();
          }
          return;
        }

        if (zone.kind === "spikes") {
          this.drawSpikeTrap(ctx, zone, time);
          return;
        }

        if (zone.kind === "pitfall") {
          this.drawPitfall(ctx, zone, time);
          return;
        }

        if (zone.kind === "falling-branch") {
          this.drawFallingBranch(ctx, zone, time);
          return;
        }

        const bounds = zone.bounds;
        const centerX = bounds.x + bounds.width / 2;
        const groundY = bounds.y + bounds.height;
        const phase = this.getCyclePhase(zone);
        const warningPulse = (Math.sin(time * 8 + zone.phaseOffset) + 1) / 2;

        ctx.save();
        ctx.fillStyle = "rgba(10, 14, 18, 0.78)";
        ctx.beginPath();
        ctx.ellipse(centerX, groundY - 2, bounds.width * 0.62, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = phase.warning
          ? `rgba(247, 185, 87, ${0.42 + warningPulse * 0.48})`
          : phase.active
            ? "rgba(135, 231, 113, 0.8)"
            : "rgba(130, 153, 126, 0.56)";
        ctx.lineWidth = phase.warning ? 2 : 1.5;
        ctx.beginPath();
        ctx.ellipse(centerX, groundY - 2, bounds.width * 0.62, 7, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = "rgba(144, 157, 136, 0.72)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(centerX - 10, groundY - 3);
        ctx.lineTo(centerX + 10, groundY - 3);
        ctx.moveTo(centerX, groundY - 7);
        ctx.lineTo(centerX, groundY + 2);
        ctx.stroke();

        if (phase.warning) {
          ctx.fillStyle = `rgba(241, 179, 78, ${0.55 + warningPulse * 0.4})`;
          ctx.beginPath();
          ctx.moveTo(centerX, bounds.y - 8);
          ctx.lineTo(centerX - 7, bounds.y + 3);
          ctx.lineTo(centerX + 7, bounds.y + 3);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#292015";
          ctx.font = "bold 8px Consolas, monospace";
          ctx.textAlign = "center";
          ctx.fillText("!", centerX, bounds.y + 1);
        } else if (phase.active) {
          const progress = (phase.phase - phase.activeStart) / zone.activeDuration;
          const cloud = ctx.createRadialGradient(centerX, bounds.y + 18, 2, centerX, bounds.y + 18, 48);
          cloud.addColorStop(0, "rgba(153, 229, 103, 0.2)");
          cloud.addColorStop(0.55, "rgba(114, 198, 104, 0.15)");
          cloud.addColorStop(1, "rgba(118, 101, 156, 0)");
          ctx.fillStyle = cloud;
          ctx.fillRect(bounds.x - 20, bounds.y - 38, bounds.width + 40, 88);
          for (let puff = 0; puff < 5; puff += 1) {
            const rise = (progress * 54 + puff * 12) % 58;
            const x = centerX + Math.sin(time * 2.8 + puff * 1.7 + zone.phaseOffset) * (8 + puff * 2);
            const y = groundY - 10 - rise;
            ctx.fillStyle = puff % 2 === 0
              ? `rgba(139, 221, 110, ${0.38 * (1 - rise / 70)})`
              : `rgba(148, 112, 173, ${0.3 * (1 - rise / 70)})`;
            ctx.beginPath();
            ctx.ellipse(x, y, 4 + puff * 0.4, 6 + puff * 0.5, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      });
    }

    drawSpikeTrap(ctx, zone, time) {
      const bounds = zone.bounds;
      const centerX = bounds.x + bounds.width / 2;
      const groundY = bounds.y + bounds.height;
      const phase = this.getCyclePhase(zone);
      const pulse = 0.58 + (Math.sin(time * 7 + zone.phaseOffset) + 1) * 0.2;

      ctx.save();
      ctx.fillStyle = "rgba(12, 16, 14, 0.82)";
      ctx.beginPath();
      ctx.ellipse(centerX, groundY - 1, bounds.width * 0.66, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      if (phase.warning) {
        ctx.strokeStyle = `rgba(242, 187, 91, ${pulse})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(centerX, groundY - 2, bounds.width * 0.66, 8, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(241, 183, 82, ${pulse})`;
        ctx.font = "bold 11px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillText("!", centerX, bounds.y - 7);
      } else if (phase.active) {
        ctx.fillStyle = "#87918a";
        ctx.strokeStyle = "#353d38";
        ctx.lineWidth = 1.5;
        for (let spike = 0; spike < 5; spike += 1) {
          const x = bounds.x + 4 + spike * 9;
          ctx.beginPath();
          ctx.moveTo(x, groundY - 3);
          ctx.lineTo(x + 4, bounds.y + 2 + Math.sin(time * 12 + spike) * 1.5);
          ctx.lineTo(x + 8, groundY - 3);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      } else {
        ctx.strokeStyle = "rgba(133, 153, 126, 0.48)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bounds.x + 8, groundY - 3);
        ctx.lineTo(bounds.x + bounds.width - 8, groundY - 3);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawPitfall(ctx, zone, time) {
      const bounds = zone.bounds;
      const centerX = bounds.x + bounds.width / 2;
      const centerY = bounds.y + bounds.height / 2;
      const ripple = (time * 0.16) % 1;
      ctx.save();
      ctx.fillStyle = "rgba(12, 15, 13, 0.92)";
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, bounds.width * 0.76, bounds.height * 0.82, -0.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(116, 128, 104, ${0.38 + Math.sin(time * 2.4) * 0.08})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, bounds.width * 0.58, bounds.height * 0.55, -0.05, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(141, 147, 106, ${(1 - ripple) * 0.32})`;
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, 3 + ripple * 17, 1.5 + ripple * 4, -0.05, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "rgba(185, 171, 120, 0.6)";
      ctx.font = "bold 8px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText("!", centerX, bounds.y - 4);
      ctx.restore();
    }

    drawFallingBranch(ctx, zone, time) {
      const bounds = zone.bounds;
      let branchY = zone.fallStartY + Math.sin(time * 1.3) * 3;
      let rotation = Math.sin(time * 1.1) * 0.035;
      if (zone.state === "falling") {
        const progress = 1 - zone.stateRemaining / zone.fallDuration;
        branchY = zone.fallStartY + (bounds.y - zone.fallStartY) * progress;
        rotation += progress * 0.18;
      } else if (zone.state === "rest") {
        branchY = bounds.y + 4;
        rotation = 0.18;
      }

      const centerX = bounds.x + bounds.width / 2;
      ctx.save();
      if (zone.state === "warning") {
        const pulse = 0.65 + (Math.sin(time * 9) + 1) * 0.16;
        ctx.fillStyle = `rgba(242, 181, 78, ${pulse})`;
        ctx.font = "bold 13px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillText("!", centerX, zone.fallStartY - 10);
      }
      if (zone.state === "rest") {
        ctx.strokeStyle = "rgba(191, 181, 113, 0.34)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(centerX, bounds.y + bounds.height - 1, 42, 5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.translate(centerX, branchY);
      ctx.rotate(rotation);
      ctx.lineCap = "round";
      ctx.strokeStyle = "#302e26";
      ctx.lineWidth = 15;
      ctx.beginPath();
      ctx.moveTo(-42, 0);
      ctx.quadraticCurveTo(-8, -8, 39, 2);
      ctx.moveTo(-12, -3);
      ctx.lineTo(-27, -18);
      ctx.moveTo(12, 0);
      ctx.lineTo(27, -15);
      ctx.stroke();
      ctx.strokeStyle = "#596348";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-30, -3);
      ctx.quadraticCurveTo(0, -8, 29, 1);
      ctx.stroke();
      ctx.restore();
    }

    drawDebug(ctx) {
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.font = "9px Consolas, monospace";
      this.zones.forEach((zone) => {
        const color = zone.kind === "fog" ? "#b687d6" : "#7de08e";
        const { x, y, width, height } = zone.bounds;
        ctx.strokeStyle = color;
        ctx.fillStyle = `${color}22`;
        ctx.fillRect(x, y, width, height);
        ctx.strokeRect(x, y, width, height);
        ctx.fillStyle = color;
        ctx.fillText(zone.id, x, y - 5);
        if (zone.triggerBounds) {
          const trigger = zone.triggerBounds;
          ctx.strokeStyle = "#f1ba5a";
          ctx.strokeRect(trigger.x, trigger.y, trigger.width, trigger.height);
        }
      });
      ctx.restore();
    }
  }

  const LEVELS = Object.freeze([
    { name: "Swamp Training", available: true, spawnX: 250, spawnY: 353 },
    { name: "Crocodile Territory", available: false, spawnX: 55, spawnY: 353 },
    { name: "Poisonous Swamp", available: false, spawnX: 55, spawnY: 353 },
    { name: "The Forgotten Forest", available: false, spawnX: 55, spawnY: 353 },
    { name: "Ultimate Survival", available: false, spawnX: 55, spawnY: 353 }
  ]);
  const LEVEL_OBJECTIVES = Object.freeze([
    "REACH THE EXIT",
    "MISSION: SURVIVE THE CROCODILE TERRITORY!",
    "MISSION: ESCAPE THE POISONOUS SWAMP!",
    "MISSION: SURVIVE THE FORGOTTEN FOREST!",
    "FINAL MISSION: ESCAPE THE SWAMP!"
  ]);
  const LEVEL_PUZZLE_CONFIGS = Object.freeze([
    Object.freeze({
      switches: Object.freeze([
        Object.freeze({
          id: "training-pressure-plate",
          type: "pressure-plate",
          bounds: Object.freeze({ x: 330, y: 456, width: 46, height: 12 }),
          label: "STEP ON PLATE"
        })
      ]),
      gates: Object.freeze([
        Object.freeze({
          id: "training-shortcut-gate",
          style: "wood",
          label: "SHORTCUT",
          visualBounds: Object.freeze({ x: 472, y: 337, width: 58, height: 131 }),
          bounds: Object.freeze({ x: 486, y: 442, width: 30, height: 26 })
        })
      ]),
      puzzles: Object.freeze([
        Object.freeze({
          id: "training-pressure-puzzle",
          type: "pressure-plate",
          label: "TRAINING PLATE",
          switchIds: Object.freeze(["training-pressure-plate"]),
          gateId: "training-shortcut-gate"
        })
      ])
    }),
    Object.freeze({
      switches: Object.freeze([
        Object.freeze({
          id: "causeway-lever",
          type: "lever",
          bounds: Object.freeze({ x: 150, y: 382, width: 30, height: 50 }),
          interactionRange: 82,
          label: "CAUSEWAY LEVER"
        })
      ]),
      gates: Object.freeze([
        Object.freeze({
          id: "causeway-shortcut-gate",
          style: "wood",
          label: "SHORTCUT",
          visualBounds: Object.freeze({ x: 596, y: 333, width: 58, height: 135 }),
          bounds: Object.freeze({ x: 610, y: 442, width: 30, height: 26 })
        })
      ]),
      puzzles: Object.freeze([
        Object.freeze({
          id: "causeway-shortcut-puzzle",
          type: "single",
          label: "SHORTCUT",
          switchIds: Object.freeze(["causeway-lever"]),
          gateId: "causeway-shortcut-gate"
        })
      ])
    }),
    Object.freeze({
      switches: Object.freeze([
        Object.freeze({
          id: "toxic-swamp-crystal",
          type: "glowing",
          bounds: Object.freeze({ x: 210, y: 380, width: 34, height: 52 }),
          interactionRange: 84,
          label: "SAFE ROUTE CRYSTAL"
        })
      ]),
      gates: Object.freeze([
        Object.freeze({
          id: "toxic-swamp-safe-route-gate",
          style: "stone",
          label: "SAFE ROUTE",
          visualBounds: Object.freeze({ x: 522, y: 333, width: 58, height: 135 }),
          bounds: Object.freeze({ x: 537, y: 442, width: 28, height: 26 })
        })
      ]),
      puzzles: Object.freeze([
        Object.freeze({
          id: "toxic-swamp-route-puzzle",
          type: "single",
          label: "SAFE ROUTE",
          switchIds: Object.freeze(["toxic-swamp-crystal"]),
          gateId: "toxic-swamp-safe-route-gate",
          clearsHazards: Object.freeze(["poisonous-swamp-mud-pit"]),
          safePath: Object.freeze({ x: 562, y: 443, width: 48, height: 24 })
        })
      ])
    }),
    Object.freeze({
      switches: Object.freeze([
        Object.freeze({
          id: "forest-sequence-west",
          type: "stone",
          bounds: Object.freeze({ x: 145, y: 366, width: 30, height: 46 }),
          interactionRange: 86,
          order: 1,
          label: "WESTERN RUNE"
        }),
        Object.freeze({
          id: "forest-sequence-middle",
          type: "stone",
          bounds: Object.freeze({ x: 500, y: 343, width: 30, height: 46 }),
          interactionRange: 86,
          order: 2,
          label: "MIDDLE RUNE"
        }),
        Object.freeze({
          id: "forest-sequence-east",
          type: "stone",
          bounds: Object.freeze({ x: 845, y: 343, width: 30, height: 46 }),
          interactionRange: 86,
          order: 3,
          label: "EASTERN RUNE"
        }),
        Object.freeze({
          id: "forest-mechanism-west",
          type: "ancient",
          bounds: Object.freeze({ x: 370, y: 365, width: 34, height: 50 }),
          interactionRange: 82,
          label: "ANCIENT SEAL"
        }),
        Object.freeze({
          id: "forest-mechanism-east",
          type: "ancient",
          bounds: Object.freeze({ x: 650, y: 350, width: 34, height: 50 }),
          interactionRange: 82,
          label: "ANCIENT SEAL"
        })
      ]),
      gates: Object.freeze([
        Object.freeze({
          id: "forest-sequence-gate",
          style: "stone",
          label: "RUNE PASSAGE",
          visualBounds: Object.freeze({ x: 386, y: 333, width: 58, height: 135 }),
          bounds: Object.freeze({ x: 400, y: 442, width: 30, height: 26 })
        }),
        Object.freeze({
          id: "forest-mechanism-gate",
          style: "ancient",
          label: "HIDDEN PASSAGE",
          visualBounds: Object.freeze({ x: 887, y: 333, width: 58, height: 135 }),
          bounds: Object.freeze({ x: 900, y: 442, width: 32, height: 26 })
        })
      ]),
      puzzles: Object.freeze([
        Object.freeze({
          id: "forest-switch-sequence",
          type: "sequence",
          label: "RUNE SEQUENCE",
          switchIds: Object.freeze([
            "forest-sequence-west",
            "forest-sequence-middle",
            "forest-sequence-east"
          ]),
          gateId: "forest-sequence-gate"
        }),
        Object.freeze({
          id: "forest-ancient-mechanism",
          type: "mechanism",
          label: "ANCIENT MECHANISM",
          switchIds: Object.freeze(["forest-mechanism-west", "forest-mechanism-east"]),
          gateId: "forest-mechanism-gate"
        })
      ])
    }),
    Object.freeze({
      switches: Object.freeze([
        Object.freeze({
          id: "ultimate-mechanism-west",
          type: "glowing",
          bounds: Object.freeze({ x: 185, y: 355, width: 34, height: 52 }),
          interactionRange: 92,
          label: "GUARDIAN SEAL"
        }),
        Object.freeze({
          id: "ultimate-mechanism-east",
          type: "ancient",
          bounds: Object.freeze({ x: 580, y: 330, width: 36, height: 54 }),
          interactionRange: 96,
          label: "GUARDIAN SEAL"
        })
      ]),
      gates: Object.freeze([
        Object.freeze({
          id: "ultimate-exit-gate",
          style: "final",
          label: "FINAL EXIT",
          visualBounds: Object.freeze({ x: 870, y: 339, width: 62, height: 131 }),
          bounds: Object.freeze({ x: 884, y: 344, width: 34, height: 126 })
        })
      ]),
      puzzles: Object.freeze([
        Object.freeze({
          id: "ultimate-final-mechanism",
          type: "mechanism",
          label: "FINAL MECHANISM",
          switchIds: Object.freeze(["ultimate-mechanism-west", "ultimate-mechanism-east"]),
          gateId: "ultimate-exit-gate",
          requiredForExit: true
        })
      ])
    })
  ]);

  function loadSavedProgress(levelCount) {
    const emptyProgress = { completedLevels: [], unlockedLevels: [] };
    let serialized;
    try {
      serialized = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    } catch (error) {
      if (!(error instanceof DOMException)
        || !["SecurityError", "QuotaExceededError"].includes(error.name)) {
        throw error;
      }
      console.warn("Swamp Survival could not read saved progress.", error);
      return emptyProgress;
    }

    if (!serialized) {
      return emptyProgress;
    }

    let savedProgress;
    try {
      savedProgress = JSON.parse(serialized);
    } catch (error) {
      if (!(error instanceof SyntaxError)) {
        throw error;
      }
      console.warn("Swamp Survival found invalid saved progress.", error);
      return emptyProgress;
    }

    if (!savedProgress
      || typeof savedProgress !== "object"
      || (!Array.isArray(savedProgress.completedLevels)
        && !Array.isArray(savedProgress.unlockedLevels))) {
      console.warn("Swamp Survival found invalid saved progress.");
      return emptyProgress;
    }

    const isValidLevel = (index) => Number.isInteger(index) && index >= 0 && index < levelCount;
    return {
      completedLevels: Array.isArray(savedProgress.completedLevels)
        ? savedProgress.completedLevels.filter(isValidLevel)
        : [],
      unlockedLevels: Array.isArray(savedProgress.unlockedLevels)
        ? savedProgress.unlockedLevels.filter(isValidLevel)
        : []
    };
  }

  class LevelManager {
    constructor(levels) {
      this.levels = levels;
      this.currentIndex = 0;
      const savedProgress = loadSavedProgress(levels.length);
      this.completedLevels = new Set(savedProgress.completedLevels);
      this.unlockedLevels = new Set(
        levels.reduce((unlocked, level, index) => {
          if (level.available) {
            unlocked.push(index);
          }
          return unlocked;
        }, []).concat(savedProgress.unlockedLevels)
      );
      this.completedLevels.forEach((index) => {
        this.unlockedLevels.add(index);
        if (index + 1 < levels.length) {
          this.unlockedLevels.add(index + 1);
        }
      });
    }

    get current() {
      return this.levels[this.currentIndex];
    }

    get number() {
      return this.currentIndex + 1;
    }

    isUnlocked(index) {
      return this.unlockedLevels.has(index);
    }

    isCompleted(index) {
      return this.completedLevels.has(index);
    }

    unlock(index) {
      if (!Number.isInteger(index) || index < 0 || index >= this.levels.length) {
        return false;
      }

      this.unlockedLevels.add(index);
      return true;
    }

    complete(index) {
      if (!Number.isInteger(index) || index < 0 || index >= this.levels.length) {
        return false;
      }

      this.completedLevels.add(index);
      this.unlock(index + 1);
      return this.saveProgress();
    }

    completeCampaign() {
      this.levels.forEach((_, index) => {
        this.completedLevels.add(index);
        this.unlockedLevels.add(index);
      });
      return this.saveProgress();
    }

    saveProgress() {
      const progress = JSON.stringify({
        completedLevels: Array.from(this.completedLevels).sort((first, second) => first - second),
        unlockedLevels: Array.from(this.unlockedLevels).sort((first, second) => first - second)
      });
      try {
        window.localStorage.setItem(PROGRESS_STORAGE_KEY, progress);
      } catch (error) {
        if (!(error instanceof DOMException)
          || !["SecurityError", "QuotaExceededError"].includes(error.name)) {
          throw error;
        }
        console.warn("Swamp Survival could not save progress.", error);
        return false;
      }
      return true;
    }

    select(index) {
      if (!Number.isInteger(index) || index < 0 || index >= this.levels.length || !this.isUnlocked(index)) {
        return false;
      }

      this.currentIndex = index;
      return true;
    }

    advance() {
      if (this.currentIndex >= this.levels.length - 1) {
        return false;
      }

      return this.select(this.currentIndex + 1);
    }

    reset() {
      this.currentIndex = 0;
    }
  }

  class InputController {
    constructor(onAction) {
      this.keysDown = new Set();
      this.onAction = onAction;
      this.handleKeyDown = this.handleKeyDown.bind(this);
      this.handleKeyUp = this.handleKeyUp.bind(this);
      this.handleBlur = this.handleBlur.bind(this);
      window.addEventListener("keydown", this.handleKeyDown);
      window.addEventListener("keyup", this.handleKeyUp);
      window.addEventListener("blur", this.handleBlur);
    }

    handleKeyDown(event) {
      const key = event.key.toLowerCase();
      const handledKeys = ["enter", " ", "escape", "arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d", "e", "shift", "f3"];
      const focusedControl = event.target instanceof HTMLElement
        ? event.target.closest("button, a, input, select, textarea")
        : null;
      const targetIsControl = Boolean(focusedControl && !focusedControl.closest("[hidden]"));
      if (handledKeys.includes(key) && (!targetIsControl || key === "escape")) {
        event.preventDefault();
      }

      if (event.repeat) {
        return;
      }

      this.keysDown.add(key);
      if (key === "enter") {
        if (!targetIsControl) {
          this.onAction("confirm");
        }
      } else if (key === " " || key === "w" || key === "arrowup") {
        if (key !== " " || !targetIsControl) {
          this.onAction("jump", key);
        }
      } else if (key === "escape") {
        this.onAction("escape");
      } else if (key === "e") {
        this.onAction("interact");
      } else if (key === "f3") {
        this.onAction("toggle-collision-debug");
      }
    }

    handleKeyUp(event) {
      this.keysDown.delete(event.key.toLowerCase());
    }

    handleBlur() {
      this.keysDown.clear();
    }

    clear() {
      this.keysDown.clear();
    }
  }

  class AudioManager {
    constructor() {
      this.soundEnabled = true;
      this.musicEnabled = true;
      this.volume = 0.35;
      this.context = null;
      this.masterGain = null;
      this.musicGain = null;
      this.available = true;
    }

    ensureContext() {
      if (this.context) {
        if (this.context.state === "suspended") {
          this.context.resume();
        }
        return true;
      }

      const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextConstructor) {
        this.available = false;
        return false;
      }

      this.context = new AudioContextConstructor();
      this.masterGain = this.context.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.context.destination);
      this.musicGain = this.context.createGain();
      this.musicGain.gain.value = this.musicEnabled ? 0.12 : 0;
      this.musicGain.connect(this.masterGain);
      this.startAmbientLoop();
      return true;
    }

    startAmbientLoop() {
      [55, 82.41, 110].forEach((frequency, index) => {
        const oscillator = this.context.createOscillator();
        const gain = this.context.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.value = [0.24, 0.13, 0.06][index];
        oscillator.connect(gain);
        gain.connect(this.musicGain);
        oscillator.start();
      });
    }

    playUiSound() {
      if (!this.soundEnabled || !this.ensureContext()) {
        return;
      }

      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      const now = this.context.currentTime;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(560, now);
      oscillator.frequency.exponentialRampToValueAtTime(390, now + 0.055);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      oscillator.connect(gain);
      gain.connect(this.masterGain);
      oscillator.start(now);
      oscillator.stop(now + 0.07);
      oscillator.addEventListener("ended", () => {
        oscillator.disconnect();
        gain.disconnect();
      }, { once: true });
    }

    setSoundEnabled(enabled) {
      this.soundEnabled = enabled;
    }

    setMusicEnabled(enabled) {
      this.musicEnabled = enabled;
      if (this.ensureContext()) {
        this.musicGain.gain.setTargetAtTime(enabled ? 0.12 : 0, this.context.currentTime, 0.08);
      }
    }

    setVolume(volume) {
      this.volume = Math.max(0, Math.min(1, volume));
      if (this.ensureContext()) {
        this.masterGain.gain.setTargetAtTime(this.volume, this.context.currentTime, 0.04);
      }
    }
  }

  class Player {
    constructor(x, y) {
      this.spawnX = x;
      this.spawnY = y;
      this.width = 58;
      this.height = 116;
      this.speed = 175;
      this.runMultiplier = 1.7;
      this.gravity = 1350;
      this.jumpForce = 500;
      this.hitbox = Object.freeze({ offsetX: 10, offsetY: 8, width: 38, height: 108 });
      this.stamina = new StaminaManager();
      this.maxHealth = 100;
      this.health = this.maxHealth;
      this.displayHealth = this.maxHealth;
      this.damageCooldownRemaining = 0;
      this.damageEffectTimer = 0;
      this.damageFlashTimer = 0;
      this.x = x;
      this.y = y;
      this.groundY = y + this.height;
      this.horizontalVelocity = 0;
      this.verticalVelocity = 0;
      this.direction = "right";
      this.currentAnimation = "IDLE";
      this.currentFrame = 0;
      this.grounded = true;
      this.groundedOnObjectId = null;
      this.animationTime = 0;
      this.transitionTime = 0;
      this.lastStride = 0;
      this.lastArmSwing = 0;
      this.lastLean = 0;
      this.transitionFromStride = 0;
      this.transitionFromArmSwing = 0;
      this.transitionFromLean = 0;
    }

    update(deltaTime, keysDown = EMPTY_KEYS, allowMovement = true, collisionManager = null) {
      if (deltaTime <= 0) {
        return;
      }

      this.updateHealthEffects(deltaTime);

      if (!allowMovement) {
        if (this.grounded && this.currentAnimation !== "IDLE") {
          this.setAnimation("IDLE");
        }
        this.advanceAnimation(deltaTime);
        return;
      }

      const movingLeft = keysDown.has("a") || keysDown.has("arrowleft");
      const movingRight = keysDown.has("d") || keysDown.has("arrowright");
      const horizontalInput = Number(movingRight) - Number(movingLeft);
      const running = horizontalInput !== 0
        && keysDown.has("shift")
        && this.stamina.canPlayerRun();
      const movementSpeed = this.speed * (running ? this.runMultiplier : 1);
      const previousX = this.x;

      if (horizontalInput !== 0) {
        this.changeDirection(horizontalInput < 0 ? "left" : "right");
        const horizontalDistance = horizontalInput * movementSpeed * deltaTime;
        if (collisionManager) {
          collisionManager.movePlayer(this, "x", horizontalDistance);
        } else {
          this.x = Math.max(0, Math.min(GAME_WIDTH - this.width, this.x + horizontalDistance));
        }
      }

      const moved = this.x !== previousX;
      const runningNow = moved && running;
      this.horizontalVelocity = moved ? (this.x - previousX) / deltaTime : 0;

      if (!this.grounded) {
        this.verticalVelocity += this.gravity * deltaTime;
        const verticalDistance = this.verticalVelocity * deltaTime;
        if (collisionManager) {
          collisionManager.movePlayer(this, "y", verticalDistance);
        } else {
          this.y += verticalDistance;
          const groundTop = this.groundY - this.height;
          if (this.y >= groundTop && this.verticalVelocity >= 0) {
            this.y = groundTop;
            this.verticalVelocity = 0;
            this.grounded = true;
          }
        }
      }

      this.stamina.updateStamina(moved, runningNow, !this.grounded, deltaTime);

      if (this.grounded) {
        this.setAnimation(moved ? (runningNow ? "RUN" : "WALK") : "IDLE");
      } else if (this.currentAnimation !== "JUMP") {
        this.setAnimation("JUMP");
      }

      this.advanceAnimation(deltaTime);
    }

    advanceAnimation(deltaTime) {
      this.animationTime += deltaTime;
      this.transitionTime = Math.min(this.transitionTime + deltaTime, 0.18);

      this.currentFrame = Math.floor(this.animationTime * PLAYER_FRAME_RATES[this.currentAnimation])
        % PLAYER_FRAME_COUNTS[this.currentAnimation];
    }

    updateHealthEffects(deltaTime) {
      this.damageCooldownRemaining = Math.max(0, this.damageCooldownRemaining - deltaTime);
      this.damageEffectTimer = Math.max(0, this.damageEffectTimer - deltaTime);
      this.damageFlashTimer = Math.max(0, this.damageFlashTimer - deltaTime);
      const smoothing = Math.min(1, deltaTime * 10);
      this.displayHealth += (this.health - this.displayHealth) * smoothing;
    }

    takeDamage(amount) {
      if (!Number.isFinite(amount) || amount <= 0) {
        throw new RangeError("Damage must be a positive number.");
      }
      if (this.damageCooldownRemaining > 0 || this.health === 0) {
        return false;
      }

      this.health = Math.max(0, this.health - amount);
      this.damageCooldownRemaining = 1;
      this.damageEffectTimer = this.health > 0 ? 0.6 : 0;
      this.damageFlashTimer = this.health > 0 ? 0.2 : 0;
      if (this.health === 0) {
        this.displayHealth = 0;
      }
      return true;
    }

    heal(amount) {
      if (!Number.isFinite(amount) || amount < 0) {
        throw new RangeError("Healing must be a non-negative number.");
      }
      if (this.health === 0) {
        return 0;
      }

      const previousHealth = this.health;
      this.health = Math.min(this.maxHealth, this.health + amount);
      return this.health - previousHealth;
    }

    resetHealth() {
      this.health = this.maxHealth;
      this.displayHealth = this.maxHealth;
      this.damageCooldownRemaining = 0;
      this.damageEffectTimer = 0;
      this.damageFlashTimer = 0;
    }

    jump() {
      if (!this.grounded || !this.stamina.canPlayerJump()) {
        return false;
      }

      this.stamina.consumeStamina(this.stamina.staminaConsumption.jumping);
      this.verticalVelocity = -this.jumpForce;
      this.grounded = false;
      this.groundedOnObjectId = null;
      this.setAnimation("JUMP");
      return true;
    }

    draw(ctx) {
      const centerX = this.x + this.width / 2;
      const jumpHeight = Math.max(0, this.groundY - this.height - this.y);
      const jumpPose = this.grounded
        ? 0
        : Math.max(0, 1 - Math.abs(this.verticalVelocity) / this.jumpForce);
      const idleBreath = this.currentAnimation === "IDLE"
        ? Math.sin(this.animationTime * 2.3) * 1.15
        : 0;
      const shadowScale = Math.max(0.54, 1 - jumpHeight / 220);

      ctx.save();
      ctx.fillStyle = `rgba(11, 17, 12, ${0.34 - jumpHeight / 460})`;
      ctx.beginPath();
      ctx.ellipse(centerX, this.groundY + 2, 24 * shadowScale, 6 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const blinking = this.health > 0
        && this.damageEffectTimer > 0
        && Math.floor(this.damageEffectTimer * 16) % 2 === 1;
      if (!blinking) {
        ctx.save();
        ctx.translate(centerX, this.y + this.height + idleBreath);
        ctx.scale(this.direction === "left" ? -1 : 1, 1);
        const linearTransition = Math.min(this.transitionTime / 0.18, 1);
        const transition = linearTransition * linearTransition * (3 - 2 * linearTransition);
        const locomotion = this.currentAnimation === "WALK"
          ? 0.36
          : this.currentAnimation === "RUN"
            ? 0.72
            : 0;
        const cycleRate = this.currentAnimation === "RUN" ? 13 : 7;
        const targetStride = Math.sin(this.animationTime * cycleRate) * locomotion;
        const targetArmSwing = Math.sin(this.animationTime * cycleRate + Math.PI) * locomotion;
        const targetLean = this.currentAnimation === "RUN" ? 0.055 : 0;
        const stride = this.transitionFromStride + (targetStride - this.transitionFromStride) * transition;
        const armSwing = this.transitionFromArmSwing + (targetArmSwing - this.transitionFromArmSwing) * transition;
        const lean = this.transitionFromLean + (targetLean - this.transitionFromLean) * transition;
        const jumpTuck = jumpPose * 5;

        this.lastStride = stride;
        this.lastArmSwing = armSwing;
        this.lastLean = lean;
        ctx.rotate(lean);
        this.drawBackpack(ctx);
        this.drawArm(ctx, -1, armSwing, jumpPose);
        this.drawLeg(ctx, -1, stride, jumpTuck);
        this.drawLeg(ctx, 1, -stride, jumpTuck);
        this.drawTorso(ctx);
        this.drawArm(ctx, 1, -armSwing, jumpPose);
        this.drawHeadAndHat(ctx);
        this.drawEquipment(ctx);
        ctx.restore();
      }

      if (this.health > 0 && this.damageFlashTimer > 0) {
        const flashOpacity = Math.min(0.35, this.damageFlashTimer * 1.75);
        ctx.save();
        ctx.strokeStyle = `rgba(235, 82, 74, ${flashOpacity})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(centerX, this.y + this.height - 57, 24, 55, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    drawBackpack(ctx) {
      ctx.fillStyle = "#473f2c";
      ctx.beginPath();
      ctx.moveTo(-17, -78);
      ctx.quadraticCurveTo(-22, -80, -23, -73);
      ctx.lineTo(-22, -53);
      ctx.quadraticCurveTo(-20, -48, -14, -50);
      ctx.lineTo(-8, -54);
      ctx.lineTo(-9, -76);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#716042";
      ctx.fillRect(-21, -71, 12, 4);
      ctx.fillStyle = "#273a2b";
      ctx.fillRect(-20, -66, 10, 11);
      ctx.strokeStyle = "#a18a58";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-19, -76);
      ctx.lineTo(-10, -75);
      ctx.stroke();
    }

    drawLeg(ctx, side, stride, tuck) {
      const hipX = side * 5;
      const kneeX = hipX + stride * 13;
      const footX = hipX + stride * 20;
      const kneeY = -24 + Math.abs(stride) * 2 - tuck * 1.4;
      const footY = -7 - tuck - Math.max(0, stride * 5);

      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#322f25";
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(hipX, -47);
      ctx.lineTo(kneeX, kneeY);
      ctx.lineTo(footX, footY);
      ctx.stroke();

      ctx.strokeStyle = "#765c3b";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(hipX, -47);
      ctx.lineTo(kneeX, kneeY);
      ctx.lineTo(footX, footY);
      ctx.stroke();

      ctx.strokeStyle = "rgba(190, 151, 92, 0.42)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(hipX + 2, -40);
      ctx.lineTo(kneeX + 2, kneeY - 1);
      ctx.stroke();

      ctx.fillStyle = "#332d23";
      ctx.beginPath();
      ctx.moveTo(footX - 5, footY - 3);
      ctx.lineTo(footX + 3, footY - 3);
      ctx.lineTo(footX + 10, footY + 1);
      ctx.lineTo(footX + 9, footY + 5);
      ctx.lineTo(footX - 6, footY + 5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#685039";
      ctx.fillRect(footX - 5, footY - 6, 9, 4);
      ctx.strokeStyle = "#b19762";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(footX - 1, footY - 5);
      ctx.lineTo(footX + 3, footY - 2);
      ctx.stroke();
    }

    drawArm(ctx, side, swing, jumpPose) {
      const shoulderX = side * 10;
      const elbowX = side * (16 + jumpPose * 2) + swing * 11;
      const elbowY = -57 + Math.abs(swing) * 2 - jumpPose * 9;
      const wristX = side * (15 + jumpPose * 6) + swing * 16;
      const wristY = -39 + Math.abs(swing) * 4 - jumpPose * 17;

      ctx.lineCap = "round";
      ctx.strokeStyle = "#17271d";
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(shoulderX, -76);
      ctx.lineTo(elbowX, elbowY);
      ctx.lineTo(wristX, wristY);
      ctx.stroke();
      ctx.strokeStyle = "#31513a";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(shoulderX, -76);
      ctx.lineTo(elbowX, elbowY);
      ctx.lineTo(wristX, wristY);
      ctx.stroke();
      ctx.strokeStyle = "#b49a63";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(wristX - 3, wristY + 1);
      ctx.lineTo(wristX + 3, wristY + 1);
      ctx.stroke();
      ctx.fillStyle = "#bd9468";
      ctx.beginPath();
      ctx.ellipse(wristX, wristY + 5, 3.2, 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    drawTorso(ctx) {
      const jacket = ctx.createLinearGradient(-14, -82, 16, -43);
      jacket.addColorStop(0, "#456344");
      jacket.addColorStop(0.48, "#304d36");
      jacket.addColorStop(1, "#243c2d");
      ctx.fillStyle = "#17271e";
      ctx.beginPath();
      ctx.moveTo(-11, -81);
      ctx.lineTo(-15, -73);
      ctx.lineTo(-12, -48);
      ctx.quadraticCurveTo(0, -42, 13, -48);
      ctx.lineTo(15, -73);
      ctx.lineTo(10, -81);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = jacket;
      ctx.beginPath();
      ctx.moveTo(-10, -80);
      ctx.lineTo(-13, -72);
      ctx.lineTo(-10, -49);
      ctx.quadraticCurveTo(0, -45, 11, -49);
      ctx.lineTo(13, -72);
      ctx.lineTo(9, -80);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#d0bd87";
      ctx.beginPath();
      ctx.moveTo(-7, -81);
      ctx.lineTo(0, -72);
      ctx.lineTo(7, -81);
      ctx.lineTo(3, -85);
      ctx.lineTo(-4, -85);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(193, 172, 117, 0.75)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -72);
      ctx.lineTo(0, -50);
      ctx.stroke();

      ctx.fillStyle = "#405c3c";
      ctx.fillRect(-10, -67, 6, 8);
      ctx.fillRect(4, -67, 6, 8);
      ctx.strokeStyle = "#9c8958";
      ctx.lineWidth = 1;
      ctx.strokeRect(-10, -67, 6, 8);
      ctx.strokeRect(4, -67, 6, 8);
      ctx.fillStyle = "#baa36b";
      ctx.fillRect(-13, -51, 26, 4);
    }

    drawHeadAndHat(ctx) {
      ctx.fillStyle = "#b88761";
      ctx.fillRect(-3, -88, 7, 9);
      ctx.fillStyle = "#cc9b70";
      ctx.beginPath();
      ctx.ellipse(2, -94, 7, 9, 0.06, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#302a21";
      ctx.beginPath();
      ctx.arc(6, -95, 1.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#493729";
      ctx.beginPath();
      ctx.ellipse(-1, -99, 5, 3, -0.2, Math.PI, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#b69a60";
      ctx.beginPath();
      ctx.ellipse(0, -103, 17, 3.5, 0.02, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#a88a53";
      ctx.beginPath();
      ctx.moveTo(-10, -104);
      ctx.lineTo(-8, -111);
      ctx.quadraticCurveTo(0, -115, 8, -111);
      ctx.lineTo(10, -104);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#5c5838";
      ctx.fillRect(-9, -106, 18, 2.4);
      ctx.fillStyle = "rgba(230, 214, 159, 0.46)";
      ctx.fillRect(-5, -110, 9, 1);
    }

    drawEquipment(ctx) {
      ctx.fillStyle = "#5c4931";
      ctx.fillRect(10, -52, 9, 12);
      ctx.fillStyle = "#9b8051";
      ctx.fillRect(11, -54, 7, 3);
      ctx.strokeStyle = "rgba(221, 193, 127, 0.72)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-9, -77);
      ctx.lineTo(5, -51);
      ctx.stroke();
      ctx.fillStyle = "#6d7546";
      ctx.beginPath();
      ctx.ellipse(-15, -52, 3.2, 6, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#d5c28a";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-15, -57);
      ctx.lineTo(-15, -47);
      ctx.stroke();
    }

    setAnimation(animation) {
      if (!PLAYER_ANIMATIONS.has(animation)) {
        throw new Error(`Unknown player animation: ${animation}`);
      }
      if (animation === this.currentAnimation) {
        return;
      }

      this.currentAnimation = animation;
      this.currentFrame = 0;
      this.animationTime = 0;
      this.transitionTime = 0;
      this.transitionFromStride = this.lastStride;
      this.transitionFromArmSwing = this.lastArmSwing;
      this.transitionFromLean = this.lastLean;
      if (animation === "JUMP") {
        this.grounded = false;
      }
    }

    changeDirection(direction) {
      if (direction !== "left" && direction !== "right") {
        throw new Error(`Unknown player direction: ${direction}`);
      }
      this.direction = direction;
    }

    reset() {
      this.x = this.spawnX;
      this.y = this.spawnY;
      this.groundY = this.spawnY + this.height;
      this.horizontalVelocity = 0;
      this.verticalVelocity = 0;
      this.direction = "right";
      this.currentAnimation = "IDLE";
      this.currentFrame = 0;
      this.grounded = true;
      this.groundedOnObjectId = null;
      this.animationTime = 0;
      this.transitionTime = 0;
      this.lastStride = 0;
      this.lastArmSwing = 0;
      this.lastLean = 0;
      this.transitionFromStride = 0;
      this.transitionFromArmSwing = 0;
      this.transitionFromLean = 0;
      this.stamina.resetStamina();
      this.resetHealth();
    }

    getBounds() {
      return {
        x: this.x + this.hitbox.offsetX,
        y: this.y + this.hitbox.offsetY,
        width: this.hitbox.width,
        height: this.hitbox.height
      };
    }
  }

  class Crocodile {
    constructor(config) {
      this.id = config.id;
      this.x = config.x;
      this.y = config.y;
      this.width = 96;
      this.height = 50;
      this.patrolMin = config.patrolMin;
      this.patrolMax = config.patrolMax;
      this.patrolSpeed = config.patrolSpeed;
      this.chaseSpeed = config.chaseSpeed;
      this.detectionRadius = config.detectionRadius;
      this.loseRadius = config.loseRadius;
      this.attackRange = config.attackRange;
      this.damage = config.damage;
      this.state = CROCODILE_STATE.PATROL;
      this.direction = 1;
      this.isMoving = false;
      this.animationTime = 0;
      this.attackCooldownRemaining = 0;
      this.biteDuration = 0.46;
      this.biteTimer = 0;
      this.biteConnected = false;
      this.attackEffectTimer = 0;
      this.collisionObject = null;
    }

    getBoundsAt(x) {
      return { x: x + 12, y: this.y + 17, width: 72, height: 25 };
    }

    getBounds() {
      return this.getBoundsAt(this.x);
    }

    register(collisionManager) {
      this.collisionObject = collisionManager.addObject({
        id: this.id,
        type: "enemy",
        damage: this.damage,
        bounds: this.getBounds()
      });
    }

    update(deltaTime, player, collisionManager, game) {
      if (deltaTime <= 0) {
        return;
      }

      this.animationTime += deltaTime;
      this.attackCooldownRemaining = Math.max(0, this.attackCooldownRemaining - deltaTime);
      this.attackEffectTimer = Math.max(0, this.attackEffectTimer - deltaTime);

      const playerBounds = player.getBounds();
      const playerCenterX = playerBounds.x + playerBounds.width / 2;
      const playerCenterY = playerBounds.y + playerBounds.height / 2;
      const crocodileBounds = this.getBounds();
      const crocodileCenterX = crocodileBounds.x + crocodileBounds.width / 2;
      const crocodileCenterY = crocodileBounds.y + crocodileBounds.height / 2;
      const horizontalDistance = Math.abs(playerCenterX - crocodileCenterX);
      const verticalDistance = Math.abs(playerCenterY - crocodileCenterY);
      const playerIsNear = verticalDistance <= 150;

      if (this.state === CROCODILE_STATE.PATROL
        && playerIsNear
        && horizontalDistance <= this.detectionRadius) {
        this.state = CROCODILE_STATE.CHASE;
        game.notifyEnemyChasing(this);
      } else if (this.state === CROCODILE_STATE.CHASE
        && (!playerIsNear || horizontalDistance > this.loseRadius)) {
        this.state = CROCODILE_STATE.PATROL;
        this.direction = this.x < (this.patrolMin + this.patrolMax) / 2 ? 1 : -1;
        this.biteTimer = 0;
      }

      this.isMoving = false;
      if (this.state === CROCODILE_STATE.PATROL) {
        this.updatePatrol(deltaTime, collisionManager);
      } else {
        this.direction = playerCenterX < crocodileCenterX ? -1 : 1;
        const touchingPlayer = collisionManager.isPlayerColliding(player, this.id);
        if (this.state === CROCODILE_STATE.ATTACK
          && (!touchingPlayer || horizontalDistance > this.attackRange + 12)) {
          this.state = CROCODILE_STATE.CHASE;
          this.biteTimer = 0;
        }

        if (this.state === CROCODILE_STATE.CHASE
          && horizontalDistance <= this.attackRange
          && touchingPlayer) {
          this.state = CROCODILE_STATE.ATTACK;
        }

        if (this.state === CROCODILE_STATE.ATTACK) {
          this.updateAttack(deltaTime, player, collisionManager, game);
        } else {
          const targetX = playerCenterX - this.width / 2;
          this.isMoving = this.moveToward(
            targetX,
            this.chaseSpeed * deltaTime,
            collisionManager
          );
        }
      }

      this.syncCollisionBounds();
    }

    updatePatrol(deltaTime, collisionManager) {
      const targetX = this.direction > 0 ? this.patrolMax : this.patrolMin;
      if (Math.abs(targetX - this.x) < 1) {
        this.x = targetX;
        this.direction *= -1;
        return;
      }

      this.isMoving = this.moveToward(targetX, this.patrolSpeed * deltaTime, collisionManager);
      if (Math.abs(targetX - this.x) < 1) {
        this.x = targetX;
        this.direction *= -1;
      }
    }

    moveToward(targetX, distance, collisionManager) {
      const difference = targetX - this.x;
      if (Math.abs(difference) < 0.1 || distance <= 0) {
        return false;
      }

      const direction = Math.sign(difference);
      const nextX = this.x + direction * Math.min(Math.abs(difference), distance);
      const nextBounds = this.getBoundsAt(nextX);
      const blocked = collisionManager.solidObjects.some((obstacle) => (
        CollisionManager.intersects(nextBounds, obstacle.bounds)
      ));
      if (blocked) {
        if (this.state === CROCODILE_STATE.PATROL) {
          this.direction *= -1;
        }
        return false;
      }

      this.x = nextX;
      this.direction = direction;
      return true;
    }

    updateAttack(deltaTime, player, collisionManager, game) {
      if (this.biteTimer <= 0 && this.attackCooldownRemaining <= 0) {
        this.biteTimer = this.biteDuration;
        this.biteConnected = false;
      }
      if (this.biteTimer <= 0) {
        return;
      }

      this.biteTimer = Math.max(0, this.biteTimer - deltaTime);
      const biteProgress = 1 - this.biteTimer / this.biteDuration;
      if (!this.biteConnected && biteProgress >= 0.55) {
        this.biteConnected = true;
        this.attackCooldownRemaining = 1.8;
        this.attackEffectTimer = 0.34;
        if (collisionManager.isPlayerColliding(player, this.id)
          && game.takePlayerDamage(this.damage)) {
          game.showWarning("CROCODILE BITE! RUN!", 2.4, 2);
        }
      }
    }

    syncCollisionBounds() {
      if (this.collisionObject) {
        this.collisionObject.bounds = this.getBounds();
      }
    }

    draw(ctx, time) {
      const centerX = this.x + this.width / 2;
      const footY = this.y + this.height;
      const gait = this.isMoving ? Math.sin(this.animationTime * 10) * 3 : 0;
      const tailSway = Math.sin(time * 2.4 + this.x * 0.01) * (this.isMoving ? 3.2 : 1.4);
      const biteProgress = this.biteTimer > 0
        ? 1 - this.biteTimer / this.biteDuration
        : this.attackEffectTimer > 0
          ? 0.42
          : 0;
      const jawOpen = Math.sin(Math.min(1, biteProgress) * Math.PI) * 7;

      ctx.save();
      ctx.fillStyle = "rgba(10, 20, 15, 0.34)";
      ctx.beginPath();
      ctx.ellipse(centerX, footY - 2, 45, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      if (this.isMoving) {
        const ripple = 0.65 + (Math.sin(time * 5) + 1) * 0.12;
        ctx.strokeStyle = `rgba(174, 193, 148, ${ripple * 0.42})`;
        ctx.lineWidth = 1.5;
        [-25, 22].forEach((offset, index) => {
          ctx.beginPath();
          ctx.ellipse(
            centerX + offset,
            footY - 1,
            12 + Math.sin(time * 4 + index) * 3,
            3,
            0,
            0.15,
            Math.PI - 0.15
          );
          ctx.stroke();
        });
      }

      ctx.translate(centerX, footY);
      ctx.scale(this.direction, 1);
      ctx.fillStyle = "#263b2b";
      ctx.beginPath();
      ctx.moveTo(-27, -20);
      ctx.quadraticCurveTo(-47, -22 + tailSway, -63, -8 + tailSway);
      ctx.quadraticCurveTo(-52, -5, -34, -12);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#425b37";
      ctx.beginPath();
      ctx.ellipse(-3, -19, 37, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#71804b";
      ctx.beginPath();
      ctx.ellipse(-1, -12, 25, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#30482f";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      [-23, 18].forEach((legX, index) => {
        const swing = index === 0 ? gait : -gait;
        ctx.beginPath();
        ctx.moveTo(legX, -16);
        ctx.lineTo(legX + swing, -5);
        ctx.lineTo(legX + swing + 7, -3);
        ctx.stroke();
      });

      ctx.fillStyle = "#344b31";
      for (let index = 0; index < 6; index += 1) {
        const ridgeX = -25 + index * 10;
        ctx.beginPath();
        ctx.moveTo(ridgeX - 4, -28 + Math.abs(ridgeX) * 0.08);
        ctx.lineTo(ridgeX, -35 + Math.abs(ridgeX) * 0.08);
        ctx.lineTo(ridgeX + 5, -27 + Math.abs(ridgeX) * 0.08);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = "#4d653b";
      ctx.beginPath();
      ctx.moveTo(9, -28);
      ctx.quadraticCurveTo(25, -36, 45, -29);
      ctx.lineTo(55, -23);
      ctx.quadraticCurveTo(56, -18, 46, -17);
      ctx.lineTo(15, -18);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#18271e";
      ctx.beginPath();
      ctx.moveTo(16, -20);
      ctx.lineTo(54, -22);
      ctx.lineTo(49, -16 + jawOpen);
      ctx.lineTo(18, -16 + jawOpen);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#697c46";
      ctx.beginPath();
      ctx.moveTo(17, -16 + jawOpen);
      ctx.lineTo(51, -16 + jawOpen);
      ctx.lineTo(45, -10 + jawOpen);
      ctx.lineTo(21, -11 + jawOpen);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#d6d1a2";
      for (let index = 0; index < 4; index += 1) {
        const toothX = 28 + index * 6;
        ctx.beginPath();
        ctx.moveTo(toothX, -19);
        ctx.lineTo(toothX + 2.5, -19);
        ctx.lineTo(toothX + 1.2, -15 + jawOpen * 0.25);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = "#dfc86d";
      ctx.beginPath();
      ctx.arc(31, -30, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#101a15";
      ctx.beginPath();
      ctx.ellipse(32, -30, 1.3, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d6bb61";
      ctx.beginPath();
      ctx.arc(50, -23, 1.8, 0, Math.PI * 2);
      ctx.fill();

      if (this.attackEffectTimer > 0) {
        ctx.strokeStyle = `rgba(206, 218, 159, ${this.attackEffectTimer * 1.8})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(47, -18, 10 + (0.34 - this.attackEffectTimer) * 32, -0.75, 0.65);
        ctx.stroke();
      }
      ctx.restore();

      if (this.state === CROCODILE_STATE.CHASE || this.state === CROCODILE_STATE.ATTACK) {
        const markerY = this.y + 4 + Math.sin(time * 5) * 2;
        ctx.save();
        ctx.fillStyle = "rgba(51, 35, 18, 0.92)";
        ctx.strokeStyle = "#e0bd62";
        ctx.beginPath();
        ctx.arc(centerX, markerY, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.font = "bold 11px 'DM Mono', Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = "#ffe28a";
        ctx.fillText("!", centerX, markerY + 4);
        ctx.restore();
      }
    }

    drawDebug(ctx) {
      ctx.save();
      ctx.strokeStyle = "rgba(240, 181, 91, 0.75)";
      ctx.fillStyle = "rgba(240, 181, 91, 0.06)";
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.arc(
        this.x + this.width / 2,
        this.y + this.height / 2,
        this.detectionRadius,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  class ForestCreature extends Crocodile {
    constructor(config) {
      super(config);
      this.creatureType = config.creatureType;
    }

    draw(ctx, time) {
      const centerX = this.x + this.width / 2;
      const footY = this.y + this.height;
      const gait = this.isMoving ? Math.sin(this.animationTime * 10) * 3 : 0;
      ctx.save();
      ctx.fillStyle = "rgba(7, 13, 10, 0.42)";
      ctx.beginPath();
      ctx.ellipse(centerX, footY - 2, 43, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.translate(centerX, footY);
      ctx.scale(this.direction, 1);

      if (this.creatureType === "thorn-wolf") {
        ctx.fillStyle = "#29392e";
        ctx.beginPath();
        ctx.ellipse(-4, -27, 38, 17, -0.04, 0, Math.PI * 2);
        ctx.ellipse(25, -36, 20, 15, 0.08, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#526448";
        ctx.beginPath();
        ctx.moveTo(20, -45);
        ctx.lineTo(22, -61);
        ctx.lineTo(32, -48);
        ctx.moveTo(34, -45);
        ctx.lineTo(44, -58);
        ctx.lineTo(45, -40);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = "#26352b";
        ctx.lineWidth = 7;
        ctx.lineCap = "round";
        [-26, -8, 17, 34].forEach((legX, index) => {
          const stride = this.isMoving ? Math.sin(this.animationTime * 10 + index * Math.PI) * 4 : 0;
          ctx.beginPath();
          ctx.moveTo(legX, -22);
          ctx.lineTo(legX + stride * 0.45, -10);
          ctx.lineTo(legX + stride, -3);
          ctx.stroke();
        });

        ctx.fillStyle = "#87906a";
        for (let thorn = 0; thorn < 5; thorn += 1) {
          const x = -24 + thorn * 12;
          ctx.beginPath();
          ctx.moveTo(x, -39);
          ctx.lineTo(x + 4, -49 - (thorn % 2) * 4);
          ctx.lineTo(x + 8, -37);
          ctx.closePath();
          ctx.fill();
        }
        ctx.fillStyle = "#f0ca69";
        ctx.beginPath();
        ctx.arc(37, -40, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#111912";
        ctx.beginPath();
        ctx.arc(38, -40, 1.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#a9a078";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(39, -27);
        ctx.lineTo(51, -25 + (this.biteTimer > 0 ? 4 : 0));
        ctx.stroke();
      } else {
        ctx.fillStyle = "#384638";
        ctx.beginPath();
        ctx.moveTo(-24, -4);
        ctx.lineTo(-16, -35);
        ctx.quadraticCurveTo(-8, -50, 8, -43);
        ctx.lineTo(24, -34);
        ctx.lineTo(29, -7);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#63714d";
        ctx.beginPath();
        ctx.ellipse(2, -45, 28, 10, 0.03, Math.PI, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#384638";
        ctx.lineCap = "round";
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(-14, -31);
        ctx.lineTo(-27, -19 + gait);
        ctx.lineTo(-31, -8 + gait);
        ctx.moveTo(18, -30);
        ctx.lineTo(31, -19 - gait);
        ctx.lineTo(34, -8 - gait);
        ctx.stroke();
        ctx.strokeStyle = "#3b4335";
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(-11, -9);
        ctx.lineTo(-17 + gait, -2);
        ctx.moveTo(16, -9);
        ctx.lineTo(22 - gait, -2);
        ctx.stroke();

        ctx.fillStyle = "#d5bc68";
        ctx.beginPath();
        ctx.ellipse(11, -36, 3.2, 4.2, 0, 0, Math.PI * 2);
        ctx.ellipse(24, -35, 3.2, 4.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#111912";
        ctx.beginPath();
        ctx.arc(12, -36, 1.1, 0, Math.PI * 2);
        ctx.arc(25, -35, 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#727957";
        for (let root = 0; root < 4; root += 1) {
          ctx.beginPath();
          ctx.ellipse(-20 + root * 13, -2, 5, 2, -0.18, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (this.attackEffectTimer > 0) {
        ctx.strokeStyle = `rgba(222, 206, 132, ${this.attackEffectTimer * 1.7})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(37, -25, 10 + (0.34 - this.attackEffectTimer) * 30, -0.75, 0.65);
        ctx.stroke();
      }
      ctx.restore();

      if (this.state === CROCODILE_STATE.CHASE || this.state === CROCODILE_STATE.ATTACK) {
        const markerY = this.y + 3 + Math.sin(time * 5) * 2;
        ctx.save();
        ctx.fillStyle = "rgba(51, 35, 18, 0.92)";
        ctx.strokeStyle = "#e0bd62";
        ctx.beginPath();
        ctx.arc(centerX, markerY, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.font = "bold 11px 'DM Mono', Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = "#ffe28a";
        ctx.fillText("!", centerX, markerY + 4);
        ctx.restore();
      }
    }
  }

  class SwampGuardian extends Crocodile {
    constructor(config) {
      super(config);
      this.width = 152;
      this.height = 98;
      this.maxHealth = config.maxHealth;
      this.health = this.maxHealth;
      this.guardianState = "PATROL";
      this.windupRemaining = 0;
      this.chargeRemaining = 0;
      this.recoveryRemaining = 0;
      this.chargeDirection = 1;
      this.chargeSpeed = 250;
      this.chargeDuration = 0.62;
      this.attackCooldownRemaining = 1.2;
      this.defeated = false;
    }

    getBoundsAt(x) {
      return { x: x + 20, y: this.y + 34, width: this.width - 38, height: 52 };
    }

    update(deltaTime, player, collisionManager, game) {
      if (deltaTime <= 0 || this.defeated) {
        return;
      }

      this.animationTime += deltaTime;
      this.attackCooldownRemaining = Math.max(0, this.attackCooldownRemaining - deltaTime);
      const playerBounds = player.getBounds();
      const playerCenterX = playerBounds.x + playerBounds.width / 2;
      const playerCenterY = playerBounds.y + playerBounds.height / 2;
      const bounds = this.getBounds();
      const centerX = bounds.x + bounds.width / 2;
      const centerY = bounds.y + bounds.height / 2;
      const horizontalDistance = Math.abs(playerCenterX - centerX);
      const playerIsNear = Math.abs(playerCenterY - centerY) <= 165;
      this.isMoving = false;

      if (this.guardianState === "PATROL"
        && playerIsNear
        && horizontalDistance <= this.detectionRadius) {
        this.guardianState = "CHASE";
        this.state = CROCODILE_STATE.CHASE;
        game.notifyEnemyChasing(this, "THE ANCIENT SWAMP GUARDIAN IS AWAKE!");
      }

      if (this.guardianState === "PATROL") {
        const patrolTarget = this.direction > 0 ? this.patrolMax : this.patrolMin;
        this.isMoving = this.moveToward(
          patrolTarget,
          this.patrolSpeed * deltaTime,
          collisionManager
        );
        if (Math.abs(patrolTarget - this.x) < 1) {
          this.direction *= -1;
        }
      } else if (this.guardianState === "CHASE") {
        if (!playerIsNear || horizontalDistance > this.loseRadius) {
          this.guardianState = "PATROL";
          this.state = CROCODILE_STATE.PATROL;
        } else if (horizontalDistance <= this.attackRange && this.attackCooldownRemaining === 0) {
          this.guardianState = "WINDUP";
          this.windupRemaining = 1.05;
          this.chargeDirection = playerCenterX < centerX ? -1 : 1;
          game.showWarning("GUARDIAN CHARGING! DODGE NOW!", this.windupRemaining, 3);
        } else {
          const targetX = playerCenterX - this.width / 2;
          this.isMoving = this.moveToward(
            targetX,
            this.chaseSpeed * deltaTime,
            collisionManager
          );
        }
      } else if (this.guardianState === "WINDUP") {
        this.direction = this.chargeDirection;
        this.windupRemaining = Math.max(0, this.windupRemaining - deltaTime);
        if (this.windupRemaining === 0) {
          this.guardianState = "CHARGE";
          this.chargeRemaining = this.chargeDuration;
        }
      } else if (this.guardianState === "CHARGE") {
        this.direction = this.chargeDirection;
        const distance = this.chargeSpeed * deltaTime;
        const nextX = this.x + this.chargeDirection * distance;
        const nextBounds = this.getBoundsAt(nextX);
        const obstacle = collisionManager.solidObjects.find((solid) => (
          CollisionManager.intersects(nextBounds, solid.bounds)
        ));
        if (obstacle) {
          this.health = Math.max(0, this.health - 50);
          if (this.health === 0) {
            this.defeated = true;
            collisionManager.removeObject(this.id);
            game.showWarning("THE ANCIENT GUARDIAN HAS FALLEN!", 3.2, 3);
            game.awardBossVictory(this.id);
          } else {
            game.showWarning("THE GUARDIAN STAGGERS! MOVE!", 2.4, 3);
          }
          this.beginRecovery();
        } else {
          this.x = nextX;
          this.isMoving = true;
          this.chargeRemaining = Math.max(0, this.chargeRemaining - deltaTime);
          if (CollisionManager.intersects(this.getBounds(), playerBounds)) {
            if (game.takePlayerDamage(this.damage)) {
              game.showWarning("GUARDIAN BITE! ESCAPE ITS REACH!", 2.4, 3);
            }
            this.beginRecovery();
          } else if (this.chargeRemaining === 0) {
            this.beginRecovery();
          }
        }
      } else if (this.guardianState === "RECOVER") {
        this.recoveryRemaining = Math.max(0, this.recoveryRemaining - deltaTime);
        if (this.recoveryRemaining === 0) {
          this.guardianState = "CHASE";
          this.attackCooldownRemaining = Math.max(this.attackCooldownRemaining, 1.35);
        }
      }

      this.syncCollisionBounds();
    }

    beginRecovery() {
      this.guardianState = "RECOVER";
      this.recoveryRemaining = 1.45;
      this.attackCooldownRemaining = 2.1;
    }

    draw(ctx, time) {
      const footY = this.y + this.height;
      const bob = this.guardianState === "WINDUP"
        ? Math.sin(time * 23) * 2
        : this.isMoving
          ? Math.sin(this.animationTime * 8) * 2.5
          : Math.sin(time * 1.8) * 1.5;
      const scale = this.guardianState === "CHARGE" ? 1.04 : 1;
      ctx.save();
      ctx.fillStyle = "rgba(2, 7, 6, 0.58)";
      ctx.beginPath();
      ctx.ellipse(this.x + this.width / 2, footY - 5, 76, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.translate(this.x + this.width / 2, footY + bob);
      ctx.scale(this.direction * scale, scale);

      if (this.guardianState === "WINDUP") {
        ctx.shadowColor = "#e7a64e";
        ctx.shadowBlur = 20;
      } else if (this.guardianState === "CHARGE") {
        ctx.shadowColor = "#a9e475";
        ctx.shadowBlur = 15;
      }

      ctx.fillStyle = "#18241d";
      ctx.beginPath();
      ctx.moveTo(-44, -34);
      ctx.quadraticCurveTo(-88, -25, -101, -5);
      ctx.quadraticCurveTo(-77, -19, -48, -12);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#23362a";
      ctx.beginPath();
      ctx.ellipse(-4, -39, 67, 38, -0.02, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#344b35";
      ctx.beginPath();
      ctx.ellipse(43, -52, 48, 34, 0.02, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1c2a22";
      ctx.beginPath();
      ctx.moveTo(15, -72);
      ctx.lineTo(27, -99);
      ctx.lineTo(39, -73);
      ctx.lineTo(57, -102);
      ctx.lineTo(66, -69);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#101912";
      ctx.lineWidth = 12;
      ctx.lineCap = "round";
      [-44, -10, 28, 62].forEach((legX, index) => {
        const stride = this.isMoving ? Math.sin(this.animationTime * 9 + index * Math.PI) * 5 : 0;
        ctx.beginPath();
        ctx.moveTo(legX, -22);
        ctx.lineTo(legX + stride * 0.4, -9);
        ctx.lineTo(legX + stride, -2);
        ctx.stroke();
      });

      ctx.fillStyle = "#d7ca79";
      ctx.beginPath();
      ctx.arc(68, -66, 6, 0, Math.PI * 2);
      ctx.arc(37, -67, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#14170f";
      ctx.beginPath();
      ctx.arc(70, -66, 2, 0, Math.PI * 2);
      ctx.arc(39, -67, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1c2a22";
      ctx.beginPath();
      ctx.moveTo(35, -48);
      ctx.quadraticCurveTo(64, -45, 93, -32);
      ctx.lineTo(86, -20);
      ctx.quadraticCurveTo(55, -22, 34, -35);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#d7cba7";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let tooth = 0; tooth < 5; tooth += 1) {
        const toothX = 52 + tooth * 8;
        ctx.moveTo(toothX, -31);
        ctx.lineTo(toothX + 2, -24);
      }
      ctx.stroke();

      ctx.fillStyle = "#718057";
      for (let ridge = 0; ridge < 7; ridge += 1) {
        const ridgeX = -43 + ridge * 14;
        ctx.beginPath();
        ctx.moveTo(ridgeX, -67);
        ctx.lineTo(ridgeX + 6, -80 - ridge % 2 * 4);
        ctx.lineTo(ridgeX + 13, -65);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      if (!this.defeated) {
        ctx.save();
        ctx.font = "bold 9px 'DM Mono', Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = this.guardianState === "WINDUP" ? "#ffd78a" : "#c5d49a";
        ctx.fillText("ANCIENT GUARDIAN", this.x + this.width / 2, this.y - 7);
        if (this.guardianState === "WINDUP") {
          ctx.fillStyle = "rgba(245, 164, 71, 0.88)";
          ctx.beginPath();
          ctx.arc(this.x + this.width / 2, this.y - 22, 5 + Math.sin(time * 18) * 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }

  class ScoreManager {
    constructor() {
      this.reset();
    }

    get score() {
      return this.points;
    }

    reset() {
      this.points = 0;
      this.awardedRewards = new Set();
      this.recordedCollectibles = new Set();
      this.stats = {
        coins: 0,
        healthHerbs: 0,
        staminaFruits: 0,
        supplyBoxes: 0,
        puzzlesCompleted: 0
      };
    }

    award(rewardId, points) {
      if (typeof rewardId !== "string" || rewardId.trim() === "") {
        throw new TypeError("A score reward must have an identifier.");
      }
      if (!Number.isSafeInteger(points) || points < 0) {
        throw new RangeError("Score rewards must be non-negative safe integers.");
      }
      if (this.awardedRewards.has(rewardId)) {
        return false;
      }

      const nextScore = this.points + points;
      if (!Number.isSafeInteger(nextScore)) {
        throw new RangeError("The score exceeds the supported integer range.");
      }
      this.awardedRewards.add(rewardId);
      this.points = nextScore;
      return true;
    }

    recordCollectible(id, type) {
      const statKey = {
        [COLLECTIBLE_TYPE.SURVIVAL_COIN]: "coins",
        [COLLECTIBLE_TYPE.HEALTH_HERB]: "healthHerbs",
        [COLLECTIBLE_TYPE.STAMINA_FRUIT]: "staminaFruits",
        [COLLECTIBLE_TYPE.SUPPLY_BOX]: "supplyBoxes"
      }[type];
      if (!statKey) {
        throw new Error(`Cannot count unknown collectible type: ${type}`);
      }
      if (typeof id !== "string" || id.trim() === "") {
        throw new TypeError("A collected item must have an identifier.");
      }
      if (this.recordedCollectibles.has(id)) {
        return false;
      }

      this.recordedCollectibles.add(id);
      this.stats[statKey] += 1;
      return true;
    }

    awardPuzzle(puzzleId) {
      if (!this.award(`puzzle:${puzzleId}`, 50)) {
        return false;
      }
      this.stats.puzzlesCompleted += 1;
      return true;
    }

    awardLevelCompletion(levelIndex) {
      return this.award(`level-completion:${levelIndex}`, 100);
    }

    awardBossVictory(bossId) {
      return this.award(`boss-victory:${bossId}`, 250);
    }

    getSummary() {
      return { ...this.stats };
    }
  }

  class NotificationManager {
    constructor() {
      this.entries = [];
      this.maxEntries = 3;
    }

    add(text, color = "#e0e5d6", duration = 3) {
      if (typeof text !== "string" || text.trim() === "") {
        throw new TypeError("A notification must contain readable text.");
      }
      if (!Number.isFinite(duration) || duration <= 0) {
        throw new RangeError("Notification duration must be positive.");
      }

      if (this.entries.length === this.maxEntries) {
        this.entries.shift();
      }
      this.entries.push({ text, color, duration, remaining: duration });
    }

    clear() {
      this.entries = [];
    }

    update(deltaTime) {
      this.entries.forEach((entry) => {
        entry.remaining = Math.max(0, entry.remaining - deltaTime);
      });
      this.entries = this.entries.filter((entry) => entry.remaining > 0);
    }

    draw(ctx) {
      if (this.entries.length === 0) {
        return;
      }

      ctx.save();
      ctx.font = "9px 'DM Mono', Consolas, monospace";
      ctx.textAlign = "left";
      this.entries.forEach((entry, index) => {
        const width = Math.min(312, Math.max(146, ctx.measureText(entry.text).width + 25));
        const x = 982 - width;
        const y = 137 + index * 29;
        const opacity = Math.min(1, entry.remaining / Math.min(0.35, entry.duration));

        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.fillStyle = "rgba(10, 18, 14, 0.88)";
        ctx.fillRect(x, y - 15, width, 23);
        ctx.strokeStyle = "rgba(211, 224, 193, 0.24)";
        ctx.strokeRect(x + 0.5, y - 14.5, width - 1, 22);
        ctx.fillStyle = entry.color;
        ctx.fillRect(x, y - 15, 3, 23);
        ctx.fillText(entry.text, x + 10, y + 1, width - 18);
        ctx.restore();
      });
      ctx.restore();
    }
  }

  class Collectible {
    constructor(config) {
      if (!VALID_COLLECTIBLE_TYPES.has(config.type)) {
        throw new Error(`Unknown collectible type: ${config.type}`);
      }

      this.id = config.id;
      this.type = config.type;
      this.x = config.x;
      this.y = config.y;
      this.width = config.width;
      this.height = config.height;
      this.phase = config.phase || 0;
      this.collected = false;
      this.collisionObject = null;
    }

    getBounds() {
      return {
        x: this.x,
        y: this.y,
        width: this.width,
        height: this.height
      };
    }

    register(collisionManager) {
      this.collisionObject = collisionManager.addObject({
        id: this.id,
        type: "collectible",
        bounds: this.getBounds(),
        onContact: (object, player, game) => game.collectCollectible(this)
      });
    }

    draw(ctx, time) {
      if (this.collected) {
        return;
      }

      const centerX = this.x + this.width / 2;
      const centerY = this.y + this.height / 2 + Math.sin(time * 2.7 + this.phase) * 2.5;
      const rotation = Math.sin(time * 1.4 + this.phase) * 0.08;
      ctx.save();
      ctx.fillStyle = "rgba(10, 18, 12, 0.32)";
      ctx.beginPath();
      ctx.ellipse(centerX, this.y + this.height - 1, this.width * 0.42, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.translate(centerX, centerY);
      ctx.rotate(rotation);

      if (this.type === COLLECTIBLE_TYPE.HEALTH_HERB) {
        this.drawHealthHerb(ctx);
      } else if (this.type === COLLECTIBLE_TYPE.STAMINA_FRUIT) {
        this.drawStaminaFruit(ctx, time);
      } else if (this.type === COLLECTIBLE_TYPE.SURVIVAL_COIN) {
        this.drawCoin(ctx, time);
      } else {
        this.drawSupplyBox(ctx);
      }
      ctx.restore();
    }

    drawHealthHerb(ctx) {
      ctx.strokeStyle = "#52794a";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, 14);
      ctx.quadraticCurveTo(-1, 2, 0, -12);
      ctx.stroke();
      ctx.fillStyle = "#6e9b55";
      ctx.beginPath();
      ctx.ellipse(-7, 3, 8, 4, -0.55, 0, Math.PI * 2);
      ctx.ellipse(7, -3, 8, 4, 0.55, 0, Math.PI * 2);
      ctx.ellipse(-5, -9, 7, 3.5, -0.55, 0, Math.PI * 2);
      ctx.ellipse(5, -13, 6, 3.2, 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(196, 220, 142, 0.72)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-11, 5);
      ctx.lineTo(-3, 1);
      ctx.moveTo(3, -1);
      ctx.lineTo(11, -5);
      ctx.moveTo(-8, -8);
      ctx.lineTo(-2, -11);
      ctx.stroke();
    }

    drawStaminaFruit(ctx, time) {
      const glow = 0.32 + (Math.sin(time * 4 + this.phase) + 1) * 0.12;
      ctx.shadowColor = `rgba(242, 144, 82, ${glow})`;
      ctx.shadowBlur = 10;
      const fruitGradient = ctx.createRadialGradient(-5, -7, 1, 0, 0, 15);
      fruitGradient.addColorStop(0, "#ffd071");
      fruitGradient.addColorStop(0.48, "#e67b4d");
      fruitGradient.addColorStop(1, "#9d3e42");
      ctx.fillStyle = fruitGradient;
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.bezierCurveTo(13, -12, 14, 3, 3, 13);
      ctx.quadraticCurveTo(0, 16, -3, 13);
      ctx.bezierCurveTo(-14, 3, -12, -12, 0, -13);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#5b4930";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(1, -18);
      ctx.stroke();
      ctx.fillStyle = "#86a05b";
      ctx.beginPath();
      ctx.ellipse(6, -16, 5, 2.5, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 230, 170, 0.72)";
      ctx.beginPath();
      ctx.ellipse(-4, -5, 2.2, 4.5, 0.3, 0, Math.PI * 2);
      ctx.fill();
    }

    drawCoin(ctx, time) {
      const pulse = 0.75 + (Math.sin(time * 3 + this.phase) + 1) * 0.12;
      ctx.shadowColor = `rgba(247, 204, 76, ${pulse * 0.7})`;
      ctx.shadowBlur = 12;
      ctx.fillStyle = "#9c6a27";
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#efc552";
      ctx.beginPath();
      ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#fff0a1";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 6.7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = "bold 11px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#8b5a20";
      ctx.fillText("S", 0, 0.5);
    }

    drawSupplyBox(ctx) {
      ctx.fillStyle = "#65472d";
      ctx.fillRect(-13, -10, 26, 19);
      ctx.fillStyle = "#8d643b";
      ctx.fillRect(-12, -9, 24, 16);
      ctx.fillStyle = "#a37a49";
      ctx.fillRect(-13, -11, 26, 5);
      ctx.strokeStyle = "#4d3827";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-12, -8, 24, 15);
      ctx.beginPath();
      ctx.moveTo(-5, -9);
      ctx.lineTo(-5, 7);
      ctx.moveTo(5, -9);
      ctx.lineTo(5, 7);
      ctx.stroke();
      ctx.fillStyle = "#d1b16a";
      ctx.fillRect(-2, -3, 4, 6);
      ctx.strokeStyle = "rgba(221, 193, 127, 0.75)";
      ctx.beginPath();
      ctx.moveTo(-8, -11);
      ctx.lineTo(-8, -8);
      ctx.moveTo(8, -11);
      ctx.lineTo(8, -8);
      ctx.stroke();
    }
  }

  class CollectibleManager {
    constructor(collisionManager) {
      this.collisionManager = collisionManager;
      this.items = [];
      this.particles = Array.from({ length: 32 }, () => ({
        active: false,
        x: 0,
        y: 0,
        velocityX: 0,
        velocityY: 0,
        life: 0,
        maxLife: 0,
        size: 0,
        color: ""
      }));
      this.messages = Array.from({ length: 4 }, () => ({
        active: false,
        text: "",
        x: 0,
        y: 0,
        life: 0,
        maxLife: 0,
        color: ""
      }));
      this.particleCursor = 0;
      this.messageCursor = 0;
    }

    configureLevel(levelIndex) {
      this.items.forEach((item) => this.collisionManager.removeObject(item.id));
      this.items = (LEVEL_COLLECTIBLE_CONFIGS[levelIndex] || [])
        .map((config) => new Collectible(config));
      this.items.forEach((item) => item.register(this.collisionManager));
      this.particles.forEach((particle) => {
        particle.active = false;
      });
      this.messages.forEach((message) => {
        message.active = false;
      });
    }

    update(deltaTime) {
      this.particles.forEach((particle) => {
        if (!particle.active) {
          return;
        }

        particle.x += particle.velocityX * deltaTime;
        particle.y += particle.velocityY * deltaTime;
        particle.velocityY += 24 * deltaTime;
        particle.life -= deltaTime;
        if (particle.life <= 0) {
          particle.active = false;
        }
      });
      this.messages.forEach((message) => {
        if (!message.active) {
          return;
        }

        message.y -= 18 * deltaTime;
        message.life -= deltaTime;
        if (message.life <= 0) {
          message.active = false;
        }
      });
    }

    collect(item, game) {
      if (item.collected || !this.items.includes(item)) {
        return false;
      }

      if (!game.scoreManager.recordCollectible(item.id, item.type)) {
        return false;
      }
      item.collected = true;
      this.collisionManager.removeObject(item.id);
      const player = game.renderer.player;
      let message;
      let color;
      let notification;
      if (item.type === COLLECTIBLE_TYPE.HEALTH_HERB) {
        const restored = game.healPlayer(20);
        message = `+${restored} HEALTH`;
        notification = restored > 0 ? `HEALTH RESTORED! +${restored}` : "HEALTH HERB COLLECTED!";
        color = "#a8d47a";
      } else if (item.type === COLLECTIBLE_TYPE.STAMINA_FRUIT) {
        const restored = player.stamina.regenerateStamina(25);
        message = `+${restored} STAMINA`;
        notification = restored > 0 ? `STAMINA RESTORED! +${restored}` : "STAMINA FRUIT COLLECTED!";
        color = "#f4a36a";
      } else if (item.type === COLLECTIBLE_TYPE.SURVIVAL_COIN) {
        game.awardPoints(`collectible:${item.id}`, 10, "COIN COLLECTED! +10", "#f5d477");
        message = "+10 SCORE";
        color = "#f5d477";
      } else {
        const healthRestored = game.healPlayer(15);
        const staminaRestored = player.stamina.regenerateStamina(15);
        message = "SUPPLIES COLLECTED";
        notification = healthRestored > 0 || staminaRestored > 0
          ? `SUPPLIES FOUND! +${healthRestored} HEALTH / +${staminaRestored} STAMINA`
          : "SUPPLY BOX COLLECTED!";
        color = "#e1c18a";
      }

      if (notification) {
        game.notifications.add(notification, color);
      }
      this.spawnCollectionEffect(item, message, color);
      return true;
    }

    getCounts() {
      const counts = {
        [COLLECTIBLE_TYPE.SURVIVAL_COIN]: { collected: 0, total: 0 },
        [COLLECTIBLE_TYPE.HEALTH_HERB]: { collected: 0, total: 0 },
        [COLLECTIBLE_TYPE.STAMINA_FRUIT]: { collected: 0, total: 0 },
        [COLLECTIBLE_TYPE.SUPPLY_BOX]: { collected: 0, total: 0 }
      };
      this.items.forEach((item) => {
        const counter = counts[item.type];
        counter.total += 1;
        if (item.collected) {
          counter.collected += 1;
        }
      });
      return counts;
    }

    spawnCollectionEffect(item, text, color) {
      const centerX = item.x + item.width / 2;
      const centerY = item.y + item.height / 2;
      const particleCount = 8;
      for (let index = 0; index < particleCount; index += 1) {
        const particle = this.particles[this.particleCursor];
        this.particleCursor = (this.particleCursor + 1) % this.particles.length;
        const angle = (index / particleCount) * Math.PI * 2;
        const speed = 18 + (index % 3) * 8;
        particle.active = true;
        particle.x = centerX;
        particle.y = centerY;
        particle.velocityX = Math.cos(angle) * speed;
        particle.velocityY = Math.sin(angle) * speed - 16;
        particle.life = 0.65;
        particle.maxLife = 0.65;
        particle.size = 1.5 + (index % 2);
        particle.color = color;
      }

      const message = this.messages[this.messageCursor];
      this.messageCursor = (this.messageCursor + 1) % this.messages.length;
      message.active = true;
      message.text = text;
      message.x = centerX;
      message.y = item.y - 5;
      message.life = 1.25;
      message.maxLife = 1.25;
      message.color = color;
    }

    drawItems(ctx, time) {
      this.items.forEach((item) => item.draw(ctx, time));
    }

    drawEffects(ctx) {
      ctx.save();
      this.particles.forEach((particle) => {
        if (!particle.active) {
          return;
        }

        ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });
      this.messages.forEach((message) => {
        if (!message.active) {
          return;
        }

        ctx.globalAlpha = Math.max(0, message.life / message.maxLife);
        ctx.font = "bold 11px 'DM Mono', Consolas, monospace";
        ctx.textAlign = "center";
        ctx.lineWidth = 3;
        ctx.strokeStyle = "rgba(16, 24, 17, 0.9)";
        ctx.strokeText(message.text, message.x, message.y);
        ctx.fillStyle = message.color;
        ctx.fillText(message.text, message.x, message.y);
      });
      ctx.restore();
    }
  }

  class SwampRenderer {
    constructor(context) {
      this.context = context;
      this.player = new Player(250, GAME_HEIGHT - 247);
      this.lilyPads = [
        { x: 105, y: 219, size: 1.08, phase: 0.2 },
        { x: 226, y: 287, size: 0.78, phase: 1.7 },
        { x: 837, y: 237, size: 1.12, phase: 2.8 },
        { x: 925, y: 312, size: 0.83, phase: 4.1 },
        { x: 717, y: 333, size: 0.66, phase: 5.3 }
      ];
      this.ripples = [
        { x: 52, y: 254, phase: 0.1, duration: 3.8 },
        { x: 278, y: 199, phase: 0.7, duration: 4.6 },
        { x: 752, y: 279, phase: 0.3, duration: 4.2 },
        { x: 962, y: 263, phase: 0.8, duration: 5.1 },
        { x: 141, y: 330, phase: 0.5, duration: 4.4 },
        { x: 864, y: 350, phase: 0.2, duration: 3.9 }
      ];
      this.floatingLeaves = [
        { x: 56, y: 296, speed: 5, phase: 0.4, side: "left", tone: 0 },
        { x: 188, y: 183, speed: 3.7, phase: 1.8, side: "left", tone: 1 },
        { x: 720, y: 278, speed: 4.2, phase: 2.5, side: "right", tone: 0 },
        { x: 962, y: 340, speed: 3.2, phase: 4.1, side: "right", tone: 1 },
        { x: 801, y: 198, speed: 4.8, phase: 5.2, side: "right", tone: 2 }
      ];
      this.vines = [
        { x: 112, y: 13, length: 205, sway: 21, phase: 0.2 },
        { x: 203, y: 4, length: 142, sway: 15, phase: 1.7 },
        { x: 302, y: 30, length: 228, sway: 24, phase: 2.5 },
        { x: 794, y: 5, length: 174, sway: 18, phase: 3.4 },
        { x: 887, y: 15, length: 244, sway: 25, phase: 4.8 }
      ];
      this.grassClumps = [
        { x: 39, y: 555, scale: 1.2, phase: 0.3 },
        { x: 174, y: 535, scale: 0.9, phase: 1.6 },
        { x: 822, y: 555, scale: 1.15, phase: 2.8 },
        { x: 964, y: 526, scale: 0.9, phase: 4.1 }
      ];
      this.dustParticles = Array.from({ length: 30 }, (_, index) => ({
        x: (index * 173 + 37) % GAME_WIDTH,
        y: (index * 97 + 23) % GAME_HEIGHT,
        phase: index * 0.73,
        speed: 3 + (index % 5) * 1.15,
        size: 0.7 + (index % 3) * 0.35
      }));
      this.fireflies = [
        { x: 118, y: 193, phase: 0.3 },
        { x: 816, y: 163, phase: 1.7 },
        { x: 643, y: 407, phase: 3.1 },
        { x: 367, y: 136, phase: 4.3 },
        { x: 899, y: 359, phase: 5.2 },
        { x: 246, y: 420, phase: 2.2 },
        { x: 74, y: 356, phase: 6.1 },
        { x: 754, y: 448, phase: 2.9 },
        { x: 528, y: 178, phase: 5.8 }
      ];
      this.bubbleEmitters = [
        { x: 297, y: 258 },
        { x: 692, y: 303 },
        { x: 944, y: 289 },
        { x: 74, y: 281 }
      ];
      this.bubbles = [];
      this.bubbleTimer = 1.6;
      this.bubbleIndex = 0;
      this.poisonBubbles = [
        { x: 394, phase: 0.1 },
        { x: 408, phase: 0.52 },
        { x: 421, phase: 0.83 }
      ];
      this.hazardParticles = Array.from({ length: 10 }, (_, index) => ({
        phase: index * 0.71,
        size: 1 + (index % 3) * 0.45,
        drift: 5 + (index % 4) * 2
      }));
      this.layers = [
        this.createLayer((layer) => {
          this.drawSky(layer);
          this.drawDistantTrees(layer);
        }),
        this.createLayer((layer) => {
          this.drawTrees(layer);
          this.drawBushes(layer);
        }),
        this.createLayer((layer) => {
          this.drawMudPath(layer);
          this.drawWater(layer);
          this.drawTrail(layer);
          this.drawShorelineDetails(layer);
        }),
        this.createLayer((layer) => {
          this.drawReeds(layer);
          this.drawForegroundVegetation(layer);
        })
      ];
    }

    createLayer(drawLayer) {
      const layer = document.createElement("canvas");
      layer.width = GAME_WIDTH;
      layer.height = GAME_HEIGHT;
      const layerContext = layer.getContext("2d");
      if (!layerContext) {
        throw new Error("Unable to create a swamp environment layer.");
      }

      drawLayer(layerContext);
      return layer;
    }

    draw(time, game, deltaTime) {
      const ctx = this.context;
      const levelIndex = game.levels.currentIndex;
      ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
      this.updateParticles(deltaTime);
      if (levelIndex === 3) {
        this.drawLevelFourEnvironment(ctx, time);
      } else if (levelIndex === 4) {
        this.drawLevelFiveEnvironment(ctx, time);
      } else {
        ctx.drawImage(this.layers[0], 0, 0);
        ctx.drawImage(this.layers[1], 0, 0);
        ctx.drawImage(this.layers[2], 0, 0);
        if (levelIndex === 1) {
          this.drawLevelTwoEnvironment(ctx, time);
        } else if (levelIndex === 2) {
          this.drawLevelThreeEnvironment(ctx, time);
        }
      }
      this.drawLevelTerrain(ctx, levelIndex);
      if (levelIndex < 3) {
        this.drawWaterAnimations(ctx, time);
      }
      if (levelIndex === 0) {
        this.drawTerrainHazards(ctx, time);
      } else if (levelIndex === 1) {
        this.drawLevelTwoHazards(ctx, time);
      } else if (levelIndex === 2) {
        this.drawLevelThreeHazards(ctx, time);
        game.timedHazards.draw(ctx, time);
      } else if (levelIndex === 3) {
        this.drawLevelFourHazards(ctx, time);
        game.timedHazards.draw(ctx, time);
      } else if (levelIndex === 4) {
        this.drawLevelFiveHazards(ctx, time);
        game.timedHazards.draw(ctx, time);
      }
      if (levelIndex === 1) {
        this.drawCrocodileWarningSigns(ctx, time);
      }
      this.drawExit(ctx, time, game);
      if (!game.isMenuState) {
        game.puzzles.draw(ctx, time, this.player, game);
      }
      if (levelIndex !== 2 && levelIndex !== 3 && levelIndex !== 4) {
        this.drawVines(ctx, time);
      }
      if (!game.isMenuState) {
        game.collectibles.drawItems(ctx, time);
      }
      this.drawPlayer(ctx, time);
      game.enemies.forEach((enemy) => enemy.draw(ctx, time));
      if (levelIndex < 3) {
        ctx.drawImage(this.layers[3], 0, 0);
      }
      this.drawLevelForeground(ctx, levelIndex);
      this.drawSwayingGrass(ctx, time, levelIndex);
      this.drawAtmosphericLighting(ctx, time, levelIndex);
      this.drawFog(ctx, time, levelIndex);
      this.drawDust(ctx, time, levelIndex);
      this.drawFireflies(ctx, time, levelIndex);
      this.drawHazardMarkers(ctx, time, levelIndex);
      if (!game.isMenuState) {
        game.puzzles.drawInteractionPrompt(ctx, this.player, game);
      }
      if (!game.isMenuState) {
        game.collectibles.drawEffects(ctx);
      }
      game.collisions.drawDebug(ctx, this.player);
      if (game.collisions.debugEnabled) {
        game.enemies.forEach((enemy) => enemy.drawDebug(ctx));
        game.timedHazards.drawDebug(ctx);
      }

      if (!game.isMenuState) {
        this.drawHud(ctx, game, time);
      }
      if (game.state === GAME_STATE.VICTORY) {
        this.drawVictoryCelebration(ctx, time);
      }
    }

    drawExit(ctx, time, game) {
      const levelIndex = game.levels.currentIndex;
      const exit = LEVEL_EXITS[levelIndex];
      if (game.isMenuState || !exit) {
        return;
      }

      const bounds = exit.bounds;
      const colors = levelIndex === 0
        ? {
          glow: "rgba(186, 218, 124, 0.22)",
          glowEdge: "rgba(186, 218, 124, 0)",
          shadow: "rgba(185, 218, 126, 0.7)",
          frame: "#b1bd79",
          doorway: "rgba(22, 46, 31, 0.88)",
          outline: "rgba(200, 220, 145, 0.75)",
          platform: "#735c3a",
          plank: "#a58a58"
        }
        : levelIndex === 4
          ? {
            glow: "rgba(132, 242, 173, 0.32)",
            glowEdge: "rgba(121, 218, 179, 0)",
            shadow: "rgba(148, 248, 194, 0.95)",
            frame: "#b4e9a1",
            doorway: "rgba(6, 28, 29, 0.97)",
            outline: "rgba(151, 240, 192, 0.94)",
            platform: "#414a34",
            plank: "#b49a5d"
          }
        : levelIndex === 2
          ? {
            glow: "rgba(146, 224, 112, 0.24)",
            glowEdge: "rgba(146, 224, 112, 0)",
            shadow: "rgba(142, 226, 109, 0.8)",
            frame: "#9bd17f",
            doorway: "rgba(23, 44, 37, 0.93)",
            outline: "rgba(167, 224, 127, 0.85)",
            platform: "#3d3839",
            plank: "#8da56a"
          }
          : levelIndex === 3
            ? {
              glow: "rgba(212, 190, 107, 0.24)",
              glowEdge: "rgba(212, 190, 107, 0)",
              shadow: "rgba(196, 177, 108, 0.82)",
              frame: "#89866a",
              doorway: "rgba(11, 19, 17, 0.95)",
              outline: "rgba(190, 176, 112, 0.88)",
              platform: "#333b31",
              plank: "#837650"
            }
            : {
            glow: "rgba(104, 198, 169, 0.24)",
            glowEdge: "rgba(104, 198, 169, 0)",
            shadow: "rgba(108, 205, 176, 0.75)",
            frame: "#7ab5a0",
            doorway: "rgba(18, 45, 43, 0.92)",
            outline: "rgba(121, 198, 174, 0.82)",
            platform: "#463c2b",
            plank: "#8a7047"
          };
      const glow = ctx.createRadialGradient(950, 424, 4, 950, 424, 82);
      glow.addColorStop(0, colors.glow);
      glow.addColorStop(1, colors.glowEdge);
      ctx.fillStyle = glow;
      ctx.fillRect(bounds.x - 26, bounds.y - 20, bounds.width + 52, bounds.height + 35);

      ctx.save();
      ctx.shadowColor = colors.shadow;
      ctx.shadowBlur = 12 + (Math.sin(time * 2.4) + 1) * 3;
      ctx.strokeStyle = colors.frame;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(919, 470);
      ctx.lineTo(919, 397);
      ctx.quadraticCurveTo(919, 379, 937, levelIndex === 0 ? 379 : 386);
      ctx.lineTo(964, levelIndex === 0 ? 379 : 374);
      ctx.quadraticCurveTo(981, levelIndex === 0 ? 379 : 374, 981, 397);
      ctx.lineTo(981, 470);
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.fillStyle = colors.doorway;
      ctx.fillRect(927, 399, 46, 45);
      ctx.strokeStyle = colors.outline;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(927.5, 399.5, 45, 44);
      ctx.fillStyle = "#e3e5b6";
      ctx.font = "bold 10px 'DM Mono', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(levelIndex === 4 ? "ESCAPE" : "EXIT", 950, 421);

      ctx.fillStyle = colors.platform;
      ctx.fillRect(906, 463, 91, 8);
      ctx.fillStyle = colors.plank;
      for (let plank = 0; plank < 5; plank += 1) {
        ctx.fillRect(908 + plank * 18, 464 + (levelIndex === 1 && plank === 2 ? 2 : 0), 2, 6);
      }
      if (game.collisions.debugEnabled) {
        ctx.strokeStyle = "#78d8c0";
        ctx.lineWidth = 1;
        ctx.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height);
      }
      ctx.restore();
    }

    drawLevelTwoEnvironment(ctx, time) {
      ctx.save();
      ctx.fillStyle = "rgba(3, 14, 16, 0.38)";
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      const waterGradient = ctx.createLinearGradient(0, 382, 0, 510);
      waterGradient.addColorStop(0, "rgba(7, 37, 39, 0.05)");
      waterGradient.addColorStop(0.55, "rgba(5, 31, 34, 0.34)");
      waterGradient.addColorStop(1, "rgba(2, 17, 21, 0.08)");
      ctx.fillStyle = waterGradient;
      ctx.fillRect(0, 370, GAME_WIDTH, 150);

      [
        { x: 180, y: 430, width: 110, height: 22 },
        { x: 425, y: 404, width: 92, height: 18 },
        { x: 760, y: 452, width: 118, height: 24 }
      ].forEach((pool, index) => {
        const ripple = 1 + Math.sin(time * 2 + index) * 1.4;
        ctx.fillStyle = "rgba(7, 37, 36, 0.56)";
        ctx.beginPath();
        ctx.ellipse(pool.x, pool.y, pool.width, pool.height + ripple, 0.04, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(97, 158, 139, 0.2)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(pool.x, pool.y, pool.width * 0.68 + ripple, pool.height * 0.42, 0.04, 0, Math.PI * 2);
        ctx.stroke();
      });

      const fog = ctx.createLinearGradient(0, 230, 0, 450);
      fog.addColorStop(0, "rgba(28, 62, 57, 0)");
      fog.addColorStop(0.55, "rgba(29, 71, 66, 0.14)");
      fog.addColorStop(1, "rgba(29, 71, 66, 0)");
      ctx.fillStyle = fog;
      ctx.fillRect(0, 230, GAME_WIDTH, 220);

      for (let index = 0; index < 14; index += 1) {
        const x = (index * 83 + time * (8 + index % 3 * 3)) % GAME_WIDTH;
        const y = 250 + (index * 47) % 250 + Math.sin(time * 0.8 + index) * 5;
        ctx.fillStyle = `rgba(133, 190, 154, ${0.12 + (Math.sin(time * 1.8 + index) + 1) * 0.08})`;
        ctx.beginPath();
        ctx.arc(x, y, 1 + index % 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawLevelThreeEnvironment(ctx, time) {
      ctx.save();
      ctx.fillStyle = "rgba(10, 8, 18, 0.48)";
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      const water = ctx.createLinearGradient(0, 350, 0, 540);
      water.addColorStop(0, "rgba(24, 49, 40, 0.28)");
      water.addColorStop(0.45, "rgba(22, 38, 42, 0.74)");
      water.addColorStop(1, "rgba(26, 21, 37, 0.88)");
      ctx.fillStyle = water;
      ctx.fillRect(0, 350, GAME_WIDTH, 190);

      const glow = ctx.createRadialGradient(520, 322, 20, 520, 322, 430);
      glow.addColorStop(0, "rgba(113, 169, 91, 0.16)");
      glow.addColorStop(0.55, "rgba(86, 102, 91, 0.08)");
      glow.addColorStop(1, "rgba(102, 63, 117, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 120, GAME_WIDTH, 430);

      [
        { x: 102, y: 430, rx: 120, ry: 23, color: "rgba(20, 48, 47, 0.78)" },
        { x: 330, y: 445, rx: 112, ry: 18, color: "rgba(43, 35, 57, 0.84)" },
        { x: 596, y: 430, rx: 122, ry: 22, color: "rgba(19, 47, 44, 0.82)" },
        { x: 864, y: 445, rx: 128, ry: 25, color: "rgba(45, 31, 54, 0.84)" }
      ].forEach((pool, index) => {
        ctx.fillStyle = pool.color;
        ctx.beginPath();
        ctx.ellipse(pool.x, pool.y, pool.rx, pool.ry + Math.sin(time * 1.8 + index) * 1.5, 0.03, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(143, 201, 111, ${0.14 + (Math.sin(time * 1.5 + index) + 1) * 0.06})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(pool.x, pool.y, pool.rx * 0.72, pool.ry * 0.44, 0.03, 0, Math.PI * 2);
        ctx.stroke();
      });

      [
        { x: 62, scale: 0.84 },
        { x: 188, scale: 0.57 },
        { x: 365, scale: 0.72 },
        { x: 600, scale: 0.62 },
        { x: 855, scale: 0.77 },
        { x: 966, scale: 0.86 }
      ].forEach((tree, index) => {
        this.drawDeadTree(ctx, tree.x, 403 + (index % 2) * 17, tree.scale, time + index);
      });

      const floatingMist = ctx.createLinearGradient(0, 260, 0, 455);
      floatingMist.addColorStop(0, "rgba(117, 169, 109, 0)");
      floatingMist.addColorStop(0.52, "rgba(115, 171, 106, 0.14)");
      floatingMist.addColorStop(1, "rgba(115, 171, 106, 0)");
      ctx.fillStyle = floatingMist;
      ctx.fillRect(0, 260, GAME_WIDTH, 195);

      for (let index = 0; index < 18; index += 1) {
        const x = (index * 71 + time * (4 + index % 4 * 2)) % GAME_WIDTH;
        const y = 250 + (index * 53) % 230 + Math.sin(time * 0.9 + index) * 6;
        const alpha = 0.2 + (Math.sin(time * 2 + index * 0.7) + 1) * 0.12;
        ctx.fillStyle = index % 3 === 0
          ? `rgba(190, 133, 207, ${alpha})`
          : `rgba(170, 230, 117, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, 1 + index % 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawLevelFourEnvironment(ctx, time) {
      ctx.save();
      const forestSky = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
      forestSky.addColorStop(0, "#111b19");
      forestSky.addColorStop(0.42, "#1c2a22");
      forestSky.addColorStop(1, "#111813");
      ctx.fillStyle = forestSky;
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      const canopyGlow = ctx.createRadialGradient(515, 228, 18, 515, 228, 520);
      canopyGlow.addColorStop(0, "rgba(147, 153, 94, 0.13)");
      canopyGlow.addColorStop(0.56, "rgba(95, 119, 83, 0.06)");
      canopyGlow.addColorStop(1, "rgba(8, 14, 12, 0.52)");
      ctx.fillStyle = canopyGlow;
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      for (let layer = 0; layer < 3; layer += 1) {
        const baseY = 184 + layer * 57;
        const spacing = 86 - layer * 12;
        ctx.fillStyle = layer === 0
          ? "rgba(22, 38, 29, 0.72)"
          : layer === 1
            ? "rgba(15, 29, 23, 0.82)"
            : "rgba(10, 22, 17, 0.91)";
        for (let x = -48 + layer * 21; x < GAME_WIDTH + 60; x += spacing) {
          const variation = Math.abs(Math.sin(x * 0.029 + layer * 1.7));
          const crownWidth = (45 + variation * 27) * (1 - layer * 0.12);
          const crownY = baseY - 94 - variation * 77;
          ctx.beginPath();
          ctx.ellipse(x, crownY + 9, crownWidth, 34 + variation * 17, 0, 0, Math.PI * 2);
          ctx.ellipse(x - crownWidth * 0.64, crownY + 26, crownWidth * 0.66, 27, -0.15, 0, Math.PI * 2);
          ctx.ellipse(x + crownWidth * 0.61, crownY + 24, crownWidth * 0.7, 29, 0.12, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.fillStyle = "#141b15";
      ctx.beginPath();
      ctx.moveTo(0, 424);
      ctx.bezierCurveTo(180, 407, 265, 433, 408, 424);
      ctx.bezierCurveTo(565, 414, 694, 435, 1000, 405);
      ctx.lineTo(1000, 600);
      ctx.lineTo(0, 600);
      ctx.closePath();
      ctx.fill();

      const trail = ctx.createLinearGradient(0, 415, 0, 555);
      trail.addColorStop(0, "#34362a");
      trail.addColorStop(0.46, "#3b3a2b");
      trail.addColorStop(1, "#252a20");
      ctx.fillStyle = trail;
      ctx.beginPath();
      ctx.moveTo(0, 430);
      ctx.bezierCurveTo(194, 410, 295, 440, 445, 427);
      ctx.bezierCurveTo(590, 414, 743, 442, 1000, 411);
      ctx.lineTo(1000, 525);
      ctx.bezierCurveTo(759, 548, 640, 513, 447, 534);
      ctx.bezierCurveTo(280, 552, 153, 519, 0, 541);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(119, 135, 85, 0.34)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 428);
      ctx.bezierCurveTo(194, 408, 295, 438, 445, 425);
      ctx.bezierCurveTo(590, 412, 743, 440, 1000, 409);
      ctx.moveTo(0, 541);
      ctx.bezierCurveTo(153, 519, 280, 552, 447, 534);
      ctx.bezierCurveTo(640, 513, 759, 548, 1000, 525);
      ctx.stroke();

      [
        { x: 25, scale: 0.8 },
        { x: 180, scale: 0.65 },
        { x: 335, scale: 0.72 },
        { x: 555, scale: 0.68 },
        { x: 770, scale: 0.78 },
        { x: 968, scale: 0.9 }
      ].forEach((tree, index) => {
        this.drawTwistedTree(ctx, tree.x, 431 + (index % 2) * 11, tree.scale, time + index);
      });

      this.drawForestMushrooms(ctx, time);
      this.drawSwingingVine(ctx, 362, 0, 434, 18, time);
      this.drawSwingingVine(ctx, 739, 4, 414, 16, time + 1.7);

      for (let index = 0; index < 17; index += 1) {
        const x = (index * 67 + time * (3 + index % 4 * 1.4)) % GAME_WIDTH;
        const y = 228 + (index * 49) % 272 + Math.sin(time * 0.75 + index) * 5;
        const alpha = 0.15 + (Math.sin(time * 2.1 + index) + 1) * 0.1;
        ctx.fillStyle = index % 3 === 0
          ? `rgba(222, 194, 111, ${alpha})`
          : `rgba(153, 192, 126, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, 1 + index % 2, 0, Math.PI * 2);
        ctx.fill();
      }

      const groundFog = ctx.createLinearGradient(0, 335, 0, 493);
      groundFog.addColorStop(0, "rgba(150, 164, 125, 0)");
      groundFog.addColorStop(0.56, "rgba(146, 161, 125, 0.13)");
      groundFog.addColorStop(1, "rgba(146, 161, 125, 0)");
      ctx.fillStyle = groundFog;
      ctx.fillRect(0, 335, GAME_WIDTH, 158);
      ctx.restore();
    }

    drawLevelFiveEnvironment(ctx, time) {
      ctx.save();
      const sky = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
      sky.addColorStop(0, "#050b0a");
      sky.addColorStop(0.52, "#102019");
      sky.addColorStop(1, "#07110e");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      const moonGlow = ctx.createRadialGradient(510, 210, 14, 510, 210, 480);
      moonGlow.addColorStop(0, "rgba(90, 163, 115, 0.18)");
      moonGlow.addColorStop(0.48, "rgba(53, 105, 78, 0.08)");
      moonGlow.addColorStop(1, "rgba(4, 9, 8, 0.55)");
      ctx.fillStyle = moonGlow;
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      for (let layer = 0; layer < 3; layer += 1) {
        const baseY = 205 + layer * 55;
        const spacing = 95 - layer * 13;
        ctx.fillStyle = layer === 0
          ? "rgba(12, 27, 21, 0.74)"
          : layer === 1
            ? "rgba(7, 20, 16, 0.84)"
            : "rgba(5, 15, 12, 0.93)";
        for (let x = -30 + layer * 18; x < GAME_WIDTH + 50; x += spacing) {
          const height = 145 + Math.abs(Math.sin(x * 0.023 + layer)) * 92;
          ctx.fillRect(x - 9, baseY - height * 0.2, 18, height);
          ctx.beginPath();
          ctx.ellipse(x, baseY - height, 54 - layer * 8, 33 + layer * 5, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const water = ctx.createLinearGradient(0, 326, 0, 540);
      water.addColorStop(0, "rgba(4, 26, 22, 0.24)");
      water.addColorStop(0.55, "rgba(2, 17, 18, 0.88)");
      water.addColorStop(1, "rgba(3, 10, 12, 0.95)");
      ctx.fillStyle = water;
      ctx.fillRect(0, 326, GAME_WIDTH, 214);

      [
        { x: 118, y: 430, rx: 112, ry: 28 },
        { x: 365, y: 419, rx: 94, ry: 22 },
        { x: 665, y: 432, rx: 125, ry: 30 },
        { x: 915, y: 416, rx: 103, ry: 25 }
      ].forEach((pool, index) => {
        const ripple = 1.5 + Math.sin(time * 2.3 + index * 1.4) * 2;
        ctx.fillStyle = "rgba(2, 14, 16, 0.9)";
        ctx.beginPath();
        ctx.ellipse(pool.x, pool.y, pool.rx, pool.ry + ripple, 0.02, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(94, 210, 131, ${0.14 + (Math.sin(time * 1.8 + index) + 1) * 0.04})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(pool.x, pool.y, pool.rx * 0.72 + ripple, pool.ry * 0.52, 0.02, 0, Math.PI * 2);
        ctx.stroke();
      });

      const trail = ctx.createLinearGradient(0, 405, 0, 550);
      trail.addColorStop(0, "#252d22");
      trail.addColorStop(0.48, "#343628");
      trail.addColorStop(1, "#151d18");
      ctx.fillStyle = trail;
      ctx.beginPath();
      ctx.moveTo(0, 433);
      ctx.bezierCurveTo(170, 415, 290, 440, 425, 428);
      ctx.bezierCurveTo(600, 412, 765, 443, 1000, 418);
      ctx.lineTo(1000, 530);
      ctx.bezierCurveTo(770, 549, 600, 520, 425, 539);
      ctx.bezierCurveTo(260, 554, 130, 523, 0, 544);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(116, 164, 105, 0.34)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 432);
      ctx.bezierCurveTo(170, 414, 290, 439, 425, 427);
      ctx.bezierCurveTo(600, 411, 765, 442, 1000, 417);
      ctx.moveTo(0, 544);
      ctx.bezierCurveTo(130, 523, 260, 554, 425, 539);
      ctx.bezierCurveTo(600, 520, 770, 549, 1000, 530);
      ctx.stroke();

      [
        { x: 58, scale: 0.82 },
        { x: 240, scale: 0.72 },
        { x: 465, scale: 0.78 },
        { x: 715, scale: 0.86 },
        { x: 948, scale: 0.9 }
      ].forEach((tree, index) => {
        this.drawAncientDeadTree(ctx, tree.x, 431 + index % 2 * 11, tree.scale, time + index);
      });

      this.drawAncientRuin(ctx, 90, 300, 0.75, time);
      this.drawAncientRuin(ctx, 494, 282, 1, time + 1.2);
      this.drawAncientRuin(ctx, 866, 306, 0.72, time + 2.1);

      ctx.fillStyle = "rgba(3, 10, 11, 0.9)";
      ctx.fillRect(438, 451, 83, 12);
      ctx.strokeStyle = "rgba(141, 147, 106, 0.65)";
      ctx.lineWidth = 4;
      for (let plank = 0; plank < 6; plank += 1) {
        const plankX = 441 + plank * 14;
        ctx.beginPath();
        ctx.moveTo(plankX, 447 + (plank % 2) * 3);
        ctx.lineTo(plankX - 2, 467);
        ctx.stroke();
      }

      for (let index = 0; index < 24; index += 1) {
        const x = (index * 53 + time * (2.5 + index % 4)) % GAME_WIDTH;
        const y = 175 + (index * 61) % 310 + Math.sin(time * 0.9 + index) * 7;
        const alpha = 0.12 + (Math.sin(time * 2.4 + index) + 1) * 0.16;
        ctx.fillStyle = index % 4 === 0
          ? `rgba(228, 192, 93, ${alpha})`
          : `rgba(119, 227, 151, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, 1 + index % 2, 0, Math.PI * 2);
        ctx.fill();
      }

      const fog = ctx.createLinearGradient(0, 285, 0, 480);
      fog.addColorStop(0, "rgba(104, 189, 123, 0)");
      fog.addColorStop(0.5, "rgba(97, 185, 125, 0.12)");
      fog.addColorStop(1, "rgba(50, 124, 101, 0)");
      ctx.fillStyle = fog;
      ctx.fillRect(0, 285, GAME_WIDTH, 195);
      ctx.restore();
    }

    drawAncientDeadTree(ctx, x, baseY, scale, time) {
      const sway = Math.sin(time * 0.15 + x) * 1.4;
      ctx.save();
      ctx.translate(x + sway, baseY);
      ctx.scale(scale, scale);
      ctx.lineCap = "round";
      ctx.strokeStyle = "#101915";
      ctx.lineWidth = 25;
      ctx.beginPath();
      ctx.moveTo(0, 17);
      ctx.bezierCurveTo(-18, -43, 16, -99, 2, -178);
      ctx.moveTo(2, -77);
      ctx.bezierCurveTo(-33, -99, -56, -130, -70, -163);
      ctx.moveTo(4, -109);
      ctx.bezierCurveTo(34, -127, 51, -152, 64, -184);
      ctx.moveTo(1, -143);
      ctx.quadraticCurveTo(-17, -171, -11, -201);
      ctx.stroke();
      ctx.strokeStyle = "rgba(88, 125, 99, 0.45)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(3, 4);
      ctx.bezierCurveTo(-7, -47, 13, -100, 4, -162);
      ctx.moveTo(-2, -84);
      ctx.lineTo(-42, -128);
      ctx.moveTo(8, -116);
      ctx.lineTo(47, -156);
      ctx.stroke();
      ctx.restore();
    }

    drawAncientRuin(ctx, x, y, scale, time) {
      const glow = 0.35 + (Math.sin(time * 2 + x) + 1) * 0.1;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      ctx.shadowColor = `rgba(130, 235, 153, ${glow})`;
      ctx.shadowBlur = 12;
      ctx.strokeStyle = "#596c51";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(0, 146);
      ctx.lineTo(0, 48);
      ctx.quadraticCurveTo(4, 10, 42, 6);
      ctx.lineTo(90, 6);
      ctx.quadraticCurveTo(126, 12, 130, 48);
      ctx.lineTo(130, 146);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(135, 205, 143, 0.48)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(15, 136);
      ctx.lineTo(15, 52);
      ctx.quadraticCurveTo(18, 24, 45, 22);
      ctx.lineTo(82, 22);
      ctx.quadraticCurveTo(110, 24, 115, 52);
      ctx.lineTo(115, 136);
      ctx.stroke();
      ctx.fillStyle = "rgba(133, 229, 155, 0.78)";
      ctx.beginPath();
      ctx.arc(65, 81, 3 + Math.sin(time * 3 + x) * 1.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawLevelFiveHazards(ctx, time) {
      ctx.save();
      LEVEL_FIVE_HAZARDS.forEach((hazard, index) => {
        const bounds = hazard.bounds;
        const centerX = bounds.x + bounds.width / 2;
        const groundY = bounds.y + bounds.height;
        if (hazard.visual === "toxic-water") {
          const pulse = (Math.sin(time * 3 + index) + 1) * 0.5;
          ctx.shadowColor = "#6ce38a";
          ctx.shadowBlur = 14 + pulse * 8;
          ctx.fillStyle = `rgba(39, 130, 82, ${0.52 + pulse * 0.16})`;
          ctx.beginPath();
          ctx.ellipse(centerX, groundY - 2, bounds.width * 0.72, 10 + pulse * 2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          for (let bubble = 0; bubble < 3; bubble += 1) {
            const rise = (time * 24 + bubble * 13 + index * 11) % 30;
            ctx.fillStyle = `rgba(166, 255, 156, ${0.68 - rise / 55})`;
            ctx.beginPath();
            ctx.arc(centerX + (bubble - 1) * 11, groundY - 7 - rise, 2 + bubble % 2, 0, Math.PI * 2);
            ctx.fill();
          }
          return;
        }

        if (hazard.visual === "toxic-plant") {
          const glow = 0.4 + (Math.sin(time * 4 + index) + 1) * 0.18;
          ctx.shadowColor = "#a3f277";
          ctx.shadowBlur = 16;
          ctx.fillStyle = "rgba(107, 175, 83, 0.72)";
          ctx.beginPath();
          ctx.ellipse(centerX, groundY - 8, 17, 8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = `rgba(176, 255, 131, ${glow})`;
          ctx.lineWidth = 3;
          [-1, 0, 1].forEach((leaf) => {
            ctx.beginPath();
            ctx.moveTo(centerX, groundY - 5);
            ctx.quadraticCurveTo(
              centerX + leaf * 14,
              groundY - 24 - Math.abs(leaf) * 3,
              centerX + leaf * 24,
              groundY - 35 - Math.abs(leaf) * 4
            );
            ctx.stroke();
          });
          ctx.shadowBlur = 0;
          ctx.fillStyle = "#d4ff9a";
          ctx.beginPath();
          ctx.arc(centerX, bounds.y + 13, 5 + glow * 2, 0, Math.PI * 2);
          ctx.fill();
          return;
        }

        if (hazard.visual === "thorns") {
          ctx.strokeStyle = "#827b4d";
          ctx.lineWidth = 5;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(bounds.x + 2, groundY - 3);
          ctx.lineTo(centerX - 9, bounds.y + 11);
          ctx.lineTo(centerX, groundY - 3);
          ctx.lineTo(centerX + 10, bounds.y + 7);
          ctx.lineTo(bounds.x + bounds.width - 2, groundY - 3);
          ctx.stroke();
          ctx.strokeStyle = "#b8aa68";
          ctx.lineWidth = 1.6;
          for (let thorn = 0; thorn < 4; thorn += 1) {
            const thornX = bounds.x + 7 + thorn * 8;
            ctx.beginPath();
            ctx.moveTo(thornX, bounds.y + 20);
            ctx.lineTo(thornX - 4, bounds.y + 13);
            ctx.moveTo(thornX + 3, bounds.y + 27);
            ctx.lineTo(thornX + 8, bounds.y + 20);
            ctx.stroke();
          }
          return;
        }

        ctx.fillStyle = "rgba(15, 20, 17, 0.9)";
        ctx.beginPath();
        ctx.ellipse(centerX, groundY - 2, bounds.width * 0.72, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(127, 121, 82, 0.72)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(centerX, groundY - 2, bounds.width * 0.55, 5, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();
    }

    drawVictoryCelebration(ctx, time) {
      ctx.save();
      for (let index = 0; index < 36; index += 1) {
        const angle = index * 2.399;
        const radius = 30 + (index * 31 + time * 54) % 190;
        const x = 500 + Math.cos(angle + time * 0.18) * radius;
        const y = 250 + Math.sin(angle + time * 0.18) * radius * 0.58;
        ctx.globalAlpha = 0.42 + (Math.sin(time * 3 + index) + 1) * 0.24;
        ctx.fillStyle = index % 3 === 0 ? "#f2d47e" : index % 3 === 1 ? "#a8efae" : "#b6d2f0";
        ctx.beginPath();
        ctx.arc(x, y, 2 + index % 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawTwistedTree(ctx, x, baseY, scale, time) {
      const sway = Math.sin(time * 0.18 + x) * 1.8;
      ctx.save();
      ctx.translate(x + sway, baseY);
      ctx.scale(scale, scale);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#202a22";
      ctx.lineWidth = 24;
      ctx.beginPath();
      ctx.moveTo(0, 18);
      ctx.bezierCurveTo(-14, -48, 23, -98, 3, -183);
      ctx.moveTo(4, -85);
      ctx.bezierCurveTo(-37, -113, -52, -151, -77, -174);
      ctx.moveTo(7, -114);
      ctx.bezierCurveTo(37, -137, 54, -160, 62, -196);
      ctx.moveTo(2, -153);
      ctx.quadraticCurveTo(-18, -184, -12, -211);
      ctx.stroke();
      ctx.strokeStyle = "rgba(117, 130, 85, 0.45)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(4, 5);
      ctx.bezierCurveTo(-5, -55, 17, -100, 6, -165);
      ctx.moveTo(-2, -88);
      ctx.lineTo(-42, -132);
      ctx.moveTo(9, -117);
      ctx.lineTo(45, -158);
      ctx.stroke();
      ctx.restore();
    }

    drawForestMushrooms(ctx, time) {
      [
        { x: 118, y: 481, color: "195, 190, 113" },
        { x: 402, y: 488, color: "147, 184, 122" },
        { x: 668, y: 482, color: "196, 162, 108" },
        { x: 872, y: 481, color: "159, 188, 120" }
      ].forEach((mushroom, index) => {
        const pulse = 0.72 + (Math.sin(time * 2 + index) + 1) * 0.12;
        const glow = ctx.createRadialGradient(mushroom.x, mushroom.y - 7, 1, mushroom.x, mushroom.y - 7, 32);
        glow.addColorStop(0, `rgba(${mushroom.color}, ${0.22 * pulse})`);
        glow.addColorStop(1, `rgba(${mushroom.color}, 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(mushroom.x - 32, mushroom.y - 38, 64, 56);
        ctx.fillStyle = "#b4ad87";
        ctx.fillRect(mushroom.x - 2, mushroom.y - 10, 4, 10);
        ctx.fillStyle = `rgba(${mushroom.color}, ${pulse})`;
        ctx.beginPath();
        ctx.ellipse(mushroom.x, mushroom.y - 11, 9, 5, 0, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(238, 230, 185, 0.7)";
        ctx.beginPath();
        ctx.arc(mushroom.x - 3, mushroom.y - 13, 1.2, 0, Math.PI * 2);
        ctx.arc(mushroom.x + 3, mushroom.y - 13, 1.1, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    drawSwingingVine(ctx, x, y, length, sway, time) {
      const angle = Math.sin(time * 1.2 + x * 0.01) * 0.12;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = "#384631";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-sway * 0.2, length * 0.32, sway, length * 0.7, 0, length);
      ctx.stroke();
      ctx.strokeStyle = "rgba(130, 148, 88, 0.7)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(1, 4);
      ctx.bezierCurveTo(-sway * 0.18, length * 0.32, sway * 0.8, length * 0.7, 1, length - 2);
      ctx.stroke();
      ctx.restore();
    }

    drawDeadTree(ctx, x, baseY, scale, time) {
      const sway = Math.sin(time * 0.16 + x) * 1.5;
      ctx.save();
      ctx.translate(x + sway, baseY);
      ctx.scale(scale, scale);
      ctx.strokeStyle = "#202a2a";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 17;
      ctx.beginPath();
      ctx.moveTo(-2, 8);
      ctx.quadraticCurveTo(8, -82, -4, -188);
      ctx.moveTo(0, -102);
      ctx.quadraticCurveTo(-35, -136, -66, -178);
      ctx.moveTo(1, -119);
      ctx.quadraticCurveTo(32, -142, 49, -188);
      ctx.moveTo(-1, -157);
      ctx.quadraticCurveTo(-25, -188, -28, -218);
      ctx.stroke();

      ctx.strokeStyle = "rgba(108, 128, 99, 0.46)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(3, -18);
      ctx.quadraticCurveTo(9, -91, 2, -158);
      ctx.moveTo(-8, -101);
      ctx.lineTo(-44, -149);
      ctx.moveTo(9, -123);
      ctx.lineTo(39, -164);
      ctx.stroke();
      ctx.restore();
    }

    drawLevelTerrain(ctx, levelIndex) {
      if (levelIndex === 0) {
        TRAIL_BOULDERS.forEach((boulder) => this.drawStone(ctx, boulder.x, boulder.y, boulder.size));
        return;
      }

      if (levelIndex === 1) {
        this.drawStone(ctx, 494, 463, 1.12);
        this.drawStone(ctx, 760, 476, 0.84);
        ctx.save();
        ctx.fillStyle = "rgba(13, 39, 32, 0.85)";
        ctx.strokeStyle = "rgba(105, 154, 111, 0.42)";
        ctx.lineWidth = 2;
        [
          { x: 280, y: 496, width: 56, height: 11 },
          { x: 615, y: 488, width: 64, height: 12 },
          { x: 875, y: 492, width: 58, height: 10 }
        ].forEach((island) => {
          ctx.beginPath();
          ctx.ellipse(island.x, island.y, island.width, island.height, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
        ctx.restore();
        return;
      }

      if (levelIndex === 2) {
        this.drawStone(ctx, 672, 463, 0.98);
        return;
      }

      if (levelIndex === 3) {
        this.drawStone(ctx, 475, 464, 1.05);
        this.drawStone(ctx, 650, 485, 0.88);
        return;
      }

      if (levelIndex === 4) {
        this.drawStone(ctx, 352, 471, 0.82);
        this.drawStone(ctx, 744, 478, 0.96);
      }
    }

    drawLevelForeground(ctx, levelIndex) {
      if (levelIndex === 0) {
        this.drawFallenLog(ctx, 88, 518, 218, 470, 1.05);
        this.drawFallenLog(ctx, 822, 431, 930, 455, 0.72);
        this.drawTreeStump(ctx, TREE_STUMP.x, TREE_STUMP.y);
        this.drawWoodenBarrier(ctx, WOODEN_BARRIER.x, WOODEN_BARRIER.y);
        [
          { x: 287, y: 590, size: 0.8 },
          { x: 733, y: 585, size: 0.92 },
          { x: 905, y: 499, size: 0.67 }
        ].forEach((rock) => this.drawStone(ctx, rock.x, rock.y, rock.size));
      } else if (levelIndex === 1) {
        this.drawFallenLog(ctx, 250, 466, 330, 451, 0.72);
        this.drawBrokenPlatform(ctx, 640, 430, 70, 40);
        this.drawFallenLog(ctx, 840, 450, 920, 438, 0.78);
      } else if (levelIndex === 2) {
        this.drawFallenLog(ctx, 221, 467, 274, 442, 0.56);
        this.drawBrokenPlatform(ctx, 470, 425, 66, 45);
        this.drawFallenLog(ctx, 841, 469, 905, 439, 0.62);
      } else if (levelIndex === 3) {
        this.drawFallenLog(ctx, 218, 466, 283, 438, 0.64);
        this.drawBrokenPlatform(ctx, 620, 428, 74, 43);
        this.drawFallenLog(ctx, 818, 466, 886, 438, 0.66);
        this.drawStone(ctx, 474, 477, 0.72);
        this.drawStone(ctx, 668, 492, 0.64);
      } else if (levelIndex === 4) {
        this.drawFallenLog(ctx, 211, 469, 266, 438, 0.62);
        this.drawBrokenPlatform(ctx, 430, 435, 62, 36);
        this.drawFallenLog(ctx, 670, 469, 725, 438, 0.55);
        this.drawStone(ctx, 748, 486, 0.7);
        ctx.fillStyle = "#59654a";
        ctx.fillRect(935, 430, 42, 42);
        ctx.fillStyle = "#394638";
        ctx.fillRect(940, 425, 32, 9);
        ctx.strokeStyle = "rgba(165, 226, 151, 0.7)";
        ctx.strokeRect(937.5, 432.5, 37, 37);
      }
    }

    drawBrokenPlatform(ctx, x, y, width, height) {
      ctx.save();
      ctx.fillStyle = "rgba(8, 17, 16, 0.42)";
      ctx.beginPath();
      ctx.ellipse(x + width / 2, y + height, width * 0.64, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#453d2d";
      ctx.strokeStyle = "#2b3128";
      ctx.lineWidth = 2;
      [
        { x: 0, width: width * 0.38, offset: 0 },
        { x: width * 0.45, width: width * 0.29, offset: -3 },
        { x: width * 0.79, width: width * 0.2, offset: 2 }
      ].forEach((plank) => {
        ctx.save();
        ctx.translate(x + plank.x, y + plank.offset);
        ctx.rotate(plank.offset * 0.004);
        ctx.fillRect(0, 0, plank.width, 9);
        ctx.strokeRect(0.5, 0.5, plank.width - 1, 8);
        ctx.fillStyle = "rgba(167, 135, 80, 0.48)";
        ctx.fillRect(4, 2, Math.max(4, plank.width - 8), 1);
        ctx.restore();
      });
      ctx.strokeStyle = "#44392a";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + 9, y + 9);
      ctx.lineTo(x + 15, y + height);
      ctx.moveTo(x + width - 8, y + 9);
      ctx.lineTo(x + width - 15, y + height);
      ctx.stroke();
      ctx.restore();
    }

    drawCrocodileWarningSigns(ctx, time) {
      [340, 730].forEach((x, index) => {
        const y = index === 0 ? 354 : 342;
        ctx.save();
        ctx.strokeStyle = "#403927";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(x, y + 28);
        ctx.lineTo(x, y + 76);
        ctx.stroke();
        ctx.fillStyle = "#4b3b29";
        ctx.fillRect(x - 31, y, 62, 31);
        ctx.strokeStyle = "rgba(204, 172, 103, 0.8)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x - 30.5, y + 0.5, 61, 30);
        ctx.fillStyle = "rgba(141, 57, 44, 0.9)";
        ctx.beginPath();
        ctx.moveTo(x - 19, y + 8);
        ctx.lineTo(x, y + 4);
        ctx.lineTo(x + 18, y + 9);
        ctx.lineTo(x + 7, y + 17);
        ctx.lineTo(x - 16, y + 17);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#efd58a";
        ctx.beginPath();
        ctx.arc(x + 9, y + 9, 1.7 + (Math.sin(time * 3 + index) + 1) * 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = "bold 7px 'DM Mono', Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = "#e0d1a0";
        ctx.fillText("CROC", x, y + 26);
        ctx.restore();
      });
    }

    drawSky(ctx) {
      const gradient = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
      gradient.addColorStop(0, "#182c29");
      gradient.addColorStop(0.34, "#314536");
      gradient.addColorStop(0.7, "#566045");
      gradient.addColorStop(1, "#303d2d");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      const horizonGlow = ctx.createRadialGradient(505, 184, 12, 505, 184, 505);
      horizonGlow.addColorStop(0, "rgba(196, 187, 124, 0.26)");
      horizonGlow.addColorStop(0.42, "rgba(140, 157, 105, 0.1)");
      horizonGlow.addColorStop(1, "rgba(105, 129, 89, 0)");
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      const sunbeam = ctx.createLinearGradient(340, 75, 710, 445);
      sunbeam.addColorStop(0, "rgba(218, 210, 157, 0.07)");
      sunbeam.addColorStop(0.5, "rgba(218, 210, 157, 0.025)");
      sunbeam.addColorStop(1, "rgba(218, 210, 157, 0)");
      ctx.fillStyle = sunbeam;
      ctx.beginPath();
      ctx.moveTo(420, 62);
      ctx.lineTo(480, 62);
      ctx.lineTo(690, 390);
      ctx.lineTo(588, 390);
      ctx.closePath();
      ctx.fill();
    }

    drawDistantTrees(ctx) {
      ctx.save();
      const forestLayers = [
        { color: "rgba(34, 57, 43, 0.55)", baseline: 152, step: 48, scale: 0.72 },
        { color: "rgba(24, 44, 34, 0.72)", baseline: 177, step: 58, scale: 0.88 },
        { color: "rgba(18, 35, 28, 0.82)", baseline: 199, step: 67, scale: 1.02 }
      ];

      forestLayers.forEach((forest, layerIndex) => {
        ctx.fillStyle = forest.color;
        for (let x = -45; x < GAME_WIDTH + 55; x += forest.step) {
          const variation = Math.abs(Math.sin(x * 0.037 + layerIndex * 1.9));
          const trunkHeight = (50 + variation * 82) * forest.scale;
          const crownWidth = (25 + variation * 24) * forest.scale;
          const crownY = forest.baseline - trunkHeight;
          ctx.fillRect(x, crownY + 13, 7 * forest.scale, trunkHeight + 20);
          ctx.beginPath();
          ctx.ellipse(x + 3, crownY + 8, crownWidth, 24 * forest.scale, -0.08, 0, Math.PI * 2);
          ctx.ellipse(x - crownWidth * 0.56, crownY + 17, crownWidth * 0.68, 20 * forest.scale, 0.12, 0, Math.PI * 2);
          ctx.ellipse(x + crownWidth * 0.55, crownY + 16, crownWidth * 0.7, 22 * forest.scale, -0.15, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      const lowHaze = ctx.createLinearGradient(0, 135, 0, 255);
      lowHaze.addColorStop(0, "rgba(168, 177, 127, 0)");
      lowHaze.addColorStop(0.55, "rgba(168, 177, 127, 0.13)");
      lowHaze.addColorStop(1, "rgba(168, 177, 127, 0)");
      ctx.fillStyle = lowHaze;
      ctx.fillRect(0, 130, GAME_WIDTH, 140);
      ctx.restore();
    }

    drawFog(ctx, time, levelIndex) {
      ctx.save();
      for (let i = 0; i < 4; i += 1) {
        const x = ((time * (5 + i * 1.7) + i * 340) % 1420) - 210;
        const y = 218 + i * 77 + Math.sin(time * 0.16 + i * 1.4) * 15;
        const radius = 180 + (i % 2) * 55;
        const fog = ctx.createRadialGradient(x, y, 4, x, y, radius);
        fog.addColorStop(0, levelIndex === 4
          ? "rgba(110, 211, 136, 0.1)"
          : levelIndex === 2
          ? "rgba(153, 183, 142, 0.07)"
          : levelIndex === 3
            ? "rgba(153, 165, 134, 0.08)"
            : "rgba(194, 205, 166, 0.075)");
        fog.addColorStop(0.56, levelIndex === 4
          ? "rgba(92, 161, 133, 0.065)"
          : levelIndex === 2
          ? "rgba(143, 126, 164, 0.045)"
          : levelIndex === 3
            ? "rgba(134, 153, 125, 0.045)"
            : "rgba(174, 193, 157, 0.035)");
        fog.addColorStop(1, levelIndex === 4
          ? "rgba(68, 117, 102, 0)"
          : levelIndex === 2
          ? "rgba(143, 126, 164, 0)"
          : levelIndex === 3
            ? "rgba(134, 153, 125, 0)"
            : "rgba(174, 193, 157, 0)");
        ctx.fillStyle = fog;
        ctx.fillRect(x - radius, y - 68, radius * 2, 136);
      }
      ctx.restore();
    }

    drawWater(ctx) {
      ctx.save();
      const waterGradient = ctx.createLinearGradient(0, 155, 0, 400);
      waterGradient.addColorStop(0, "#294541");
      waterGradient.addColorStop(0.48, "#203a38");
      waterGradient.addColorStop(1, "#172f30");
      ctx.fillStyle = waterGradient;
      ctx.beginPath();
      ctx.moveTo(0, 166);
      ctx.bezierCurveTo(130, 145, 226, 174, 348, 190);
      ctx.bezierCurveTo(414, 199, 426, 238, 383, 269);
      ctx.bezierCurveTo(314, 319, 202, 305, 0, 350);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(606, 221);
      ctx.bezierCurveTo(748, 201, 856, 216, 1000, 185);
      ctx.lineTo(1000, 365);
      ctx.bezierCurveTo(896, 348, 792, 378, 691, 353);
      ctx.bezierCurveTo(622, 336, 569, 293, 606, 221);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(119, 150, 124, 0.12)";
      ctx.beginPath();
      ctx.ellipse(177, 208, 144, 34, -0.04, 0, Math.PI * 2);
      ctx.ellipse(834, 268, 161, 41, 0.03, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(173, 190, 151, 0.14)";
      ctx.lineWidth = 2;
      [[44, 239, 42], [258, 251, 31], [757, 242, 49], [931, 328, 36]].forEach(([x, y, width]) => {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + width * 0.5, y - 4, x + width, y);
        ctx.stroke();
      });
      ctx.restore();
    }

    drawMudPath(ctx) {
      const ground = ctx.createLinearGradient(0, 175, 0, GAME_HEIGHT);
      ground.addColorStop(0, "#4b573b");
      ground.addColorStop(0.55, "#394633");
      ground.addColorStop(1, "#28382c");
      ctx.fillStyle = ground;
      ctx.beginPath();
      ctx.moveTo(0, 170);
      ctx.lineTo(GAME_WIDTH, 170);
      ctx.lineTo(GAME_WIDTH, GAME_HEIGHT);
      ctx.lineTo(0, GAME_HEIGHT);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(28, 39, 28, 0.23)";
      ctx.beginPath();
      ctx.moveTo(0, 366);
      ctx.bezierCurveTo(152, 323, 269, 382, 364, 350);
      ctx.lineTo(407, 600);
      ctx.lineTo(0, 600);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(21, 34, 28, 0.25)";
      ctx.beginPath();
      ctx.moveTo(731, 360);
      ctx.bezierCurveTo(827, 328, 921, 372, GAME_WIDTH, 344);
      ctx.lineTo(GAME_WIDTH, GAME_HEIGHT);
      ctx.lineTo(777, GAME_HEIGHT);
      ctx.closePath();
      ctx.fill();

      this.drawMuddyPatch(ctx, 321, 379, 71, 16, -0.2);
      this.drawMuddyPatch(ctx, 650, 422, 92, 18, 0.08);
      this.drawMuddyPatch(ctx, 420, 558, 81, 19, -0.12);
      this.drawMuddyPatch(ctx, 134, 460, 49, 13, 0.1);
    }

    drawTrail(ctx) {
      const pathGradient = ctx.createLinearGradient(0, 245, 0, GAME_HEIGHT);
      pathGradient.addColorStop(0, "#665d40");
      pathGradient.addColorStop(0.55, "#776747");
      pathGradient.addColorStop(1, "#554a34");
      ctx.fillStyle = pathGradient;
      ctx.beginPath();
      ctx.moveTo(365, 203);
      ctx.bezierCurveTo(430, 199, 507, 220, 548, 264);
      ctx.bezierCurveTo(593, 313, 525, 347, 516, 390);
      ctx.bezierCurveTo(498, 466, 619, 486, 704, 600);
      ctx.lineTo(220, 600);
      ctx.bezierCurveTo(296, 526, 405, 492, 421, 429);
      ctx.bezierCurveTo(439, 357, 348, 327, 365, 203);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(198, 175, 119, 0.19)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(390, 239);
      ctx.bezierCurveTo(458, 265, 476, 305, 458, 349);
      ctx.bezierCurveTo(433, 411, 458, 472, 341, 557);
      ctx.stroke();

      ctx.fillStyle = "rgba(38, 44, 31, 0.37)";
      this.drawMuddyPatch(ctx, 330, 353, 35, 10, -0.3);
      this.drawMuddyPatch(ctx, 595, 475, 47, 13, 0.12);
      this.drawMuddyPatch(ctx, 443, 533, 28, 9, -0.15);
    }

    drawMuddyPatch(ctx, x, y, rx, ry, rotation) {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
      ctx.fill();
    }

    drawReeds(ctx) {
      const banks = [
        { x: 18, y: 270, count: 22, spread: 237 },
        { x: 742, y: 272, count: 24, spread: 240 },
        { x: 36, y: 383, count: 15, spread: 150 },
        { x: 841, y: 390, count: 16, spread: 143 }
      ];
      ctx.save();
      banks.forEach((bank, bankIndex) => {
        for (let i = 0; i < bank.count; i += 1) {
          const x = bank.x + i * (bank.spread / bank.count);
          const y = bank.y + ((i * 13 + bankIndex * 7) % 24);
          const height = 26 + ((i * 19 + bankIndex * 11) % 39);
          const lean = i % 2 === 0 ? -8 : 9;
          ctx.strokeStyle = i % 4 === 0 ? "#8b965c" : "#65784e";
          ctx.lineWidth = i % 5 === 0 ? 3 : 2;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(x + lean * 0.45, y - height * 0.58, x + lean, y - height);
          ctx.stroke();
          if (i % 4 === 0) {
            ctx.fillStyle = "#a18a54";
            ctx.beginPath();
            ctx.ellipse(x + lean, y - height - 4, 3.2, 8, lean * 0.04, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });
      ctx.restore();
    }

    drawTrees(ctx) {
      this.drawLargeTree(ctx, 22, 1.12, false);
      this.drawLargeTree(ctx, 982, 1.04, true);
      this.drawSlenderTree(ctx, 255, 7, 306, "#243b2b");
      this.drawSlenderTree(ctx, 761, 10, 344, "#20382a");
      this.drawCanopyMass(ctx, -15, 11, 1.1, "#30472e");
      this.drawCanopyMass(ctx, 1018, 3, 1.17, "#2a422d");
    }

    drawLargeTree(ctx, x, scale, mirrored) {
      ctx.save();
      ctx.translate(x, 0);
      ctx.scale(mirrored ? -scale : scale, scale);

      const bark = ctx.createLinearGradient(-68, 0, 55, 0);
      bark.addColorStop(0, "#17251d");
      bark.addColorStop(0.35, "#34432c");
      bark.addColorStop(0.7, "#25382a");
      bark.addColorStop(1, "#14231d");
      ctx.fillStyle = bark;
      ctx.beginPath();
      ctx.moveTo(-42, -20);
      ctx.bezierCurveTo(-56, 155, -33, 330, -49, 526);
      ctx.quadraticCurveTo(-61, 557, -105, 584);
      ctx.quadraticCurveTo(-54, 574, -16, 559);
      ctx.lineTo(1, 600);
      ctx.lineTo(24, 561);
      ctx.quadraticCurveTo(69, 574, 104, 593);
      ctx.quadraticCurveTo(57, 547, 53, 508);
      ctx.bezierCurveTo(43, 335, 65, 156, 43, -18);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(111, 124, 75, 0.42)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-29, 64);
      ctx.bezierCurveTo(-17, 176, -38, 278, -21, 390);
      ctx.moveTo(24, 31);
      ctx.bezierCurveTo(9, 164, 36, 264, 21, 409);
      ctx.moveTo(-9, 220);
      ctx.bezierCurveTo(1, 295, -7, 380, 2, 474);
      ctx.stroke();

      ctx.strokeStyle = "#34442d";
      ctx.lineCap = "round";
      ctx.lineWidth = 26;
      ctx.beginPath();
      ctx.moveTo(4, 128);
      ctx.bezierCurveTo(70, 67, 151, 58, 275, 97);
      ctx.moveTo(20, 179);
      ctx.bezierCurveTo(65, 133, 109, 119, 164, 123);
      ctx.stroke();
      ctx.strokeStyle = "rgba(125, 139, 79, 0.26)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(10, 125);
      ctx.bezierCurveTo(91, 62, 165, 70, 247, 91);
      ctx.stroke();

      ctx.restore();
    }

    drawSlenderTree(ctx, x, width, height, color) {
      ctx.save();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x - width, height);
      ctx.bezierCurveTo(x - width * 0.55, height * 0.68, x - width * 1.2, height * 0.28, x - width * 0.35, 18);
      ctx.lineTo(x + width * 0.45, 7);
      ctx.bezierCurveTo(x + width * 0.85, height * 0.35, x + width * 0.6, height * 0.72, x + width, height);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(120, 132, 81, 0.34)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 38);
      ctx.quadraticCurveTo(x + 4, height * 0.46, x - 1, height * 0.84);
      ctx.stroke();
      ctx.restore();
    }

    drawCanopyMass(ctx, x, y, scale, color) {
      ctx.save();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(x, y + 33 * scale, 125 * scale, 64 * scale, 0, 0, Math.PI * 2);
      ctx.ellipse(x + 82 * scale, y + 25 * scale, 104 * scale, 52 * scale, -0.08, 0, Math.PI * 2);
      ctx.ellipse(x - 86 * scale, y + 21 * scale, 94 * scale, 47 * scale, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(132, 151, 82, 0.17)";
      ctx.beginPath();
      ctx.ellipse(x - 12 * scale, y + 12 * scale, 63 * scale, 18 * scale, -0.12, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawBushes(ctx) {
      [
        { x: 47, y: 298, scale: 1.45 },
        { x: 189, y: 326, scale: 0.85 },
        { x: 950, y: 302, scale: 1.55 },
        { x: 808, y: 337, scale: 0.82 },
        { x: 60, y: 468, scale: 0.75 },
        { x: 940, y: 477, scale: 0.8 }
      ].forEach((bush, index) => {
        this.drawBush(ctx, bush.x, bush.y, bush.scale, index % 2);
      });
    }

    drawBush(ctx, x, y, scale, variant) {
      const colors = variant
        ? ["#1b3325", "#29452c", "#405535"]
        : ["#1c3023", "#30472a", "#4b5c36"];
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      const leaves = [
        [-44, 4, 51, 30], [-12, -9, 56, 37], [27, 0, 53, 33],
        [52, 12, 39, 25], [-65, 17, 34, 24], [8, 14, 63, 26]
      ];
      leaves.forEach((leaf, index) => {
        ctx.fillStyle = colors[index % colors.length];
        ctx.beginPath();
        ctx.ellipse(leaf[0], leaf[1], leaf[2], leaf[3], (index - 2) * 0.06, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.strokeStyle = "rgba(142, 157, 83, 0.38)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-45, 20);
      ctx.quadraticCurveTo(-13, -2, 9, 8);
      ctx.moveTo(2, 23);
      ctx.quadraticCurveTo(30, -4, 51, 6);
      ctx.stroke();
      ctx.restore();
    }

    drawShorelineDetails(ctx) {
      [
        { x: 342, y: 302, size: 1.1 },
        { x: 620, y: 341, size: 0.85 },
        { x: 683, y: 356, size: 0.62 },
        { x: 253, y: 323, size: 0.68 },
        { x: 761, y: 368, size: 0.7 }
      ].forEach((rock) => this.drawStone(ctx, rock.x, rock.y, rock.size));
    }

    drawStone(ctx, x, y, size) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(size, size);
      ctx.fillStyle = "rgba(24, 33, 27, 0.38)";
      ctx.beginPath();
      ctx.ellipse(1, 9, 23, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#59604a";
      ctx.beginPath();
      ctx.moveTo(-22, 4);
      ctx.lineTo(-16, -6);
      ctx.lineTo(-4, -12);
      ctx.lineTo(12, -10);
      ctx.lineTo(23, -1);
      ctx.lineTo(18, 8);
      ctx.lineTo(-14, 10);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(176, 173, 125, 0.34)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-11, -5);
      ctx.lineTo(-3, -9);
      ctx.lineTo(8, -8);
      ctx.stroke();
      ctx.restore();
    }

    drawForegroundVegetation(ctx) {
      this.drawBush(ctx, 26, 594, 1.85, 1);
      this.drawBush(ctx, 973, 586, 1.75, 0);
    }

    drawTreeStump(ctx, x, y) {
      ctx.save();
      ctx.fillStyle = "rgba(12, 21, 14, 0.38)";
      ctx.beginPath();
      ctx.ellipse(x, y + 3, 18, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#342f22";
      ctx.beginPath();
      ctx.moveTo(x - 13, y);
      ctx.lineTo(x - 10, y - 25);
      ctx.quadraticCurveTo(x, y - 31, x + 11, y - 24);
      ctx.lineTo(x + 13, y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#766044";
      ctx.beginPath();
      ctx.ellipse(x, y - 25, 11, 4, -0.04, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#b08c59";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(x, y - 25, 6, 2, -0.04, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(154, 127, 79, 0.58)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 7, y - 7);
      ctx.lineTo(x - 12, y + 2);
      ctx.moveTo(x + 6, y - 6);
      ctx.lineTo(x + 12, y + 2);
      ctx.stroke();
      ctx.restore();
    }

    drawWoodenBarrier(ctx, x, y) {
      ctx.save();
      ctx.strokeStyle = "#292d22";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - 21, y + 5);
      ctx.lineTo(x - 18, y - 25);
      ctx.moveTo(x + 20, y + 5);
      ctx.lineTo(x + 18, y - 25);
      ctx.stroke();

      ctx.strokeStyle = "#604d33";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(x - 28, y - 20);
      ctx.lineTo(x + 27, y - 16);
      ctx.moveTo(x - 27, y - 5);
      ctx.lineTo(x + 28, y - 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(190, 155, 94, 0.52)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x - 24, y - 22);
      ctx.lineTo(x + 23, y - 18);
      ctx.moveTo(x - 23, y - 7);
      ctx.lineTo(x + 23, y - 4);
      ctx.stroke();
      ctx.restore();
    }

    drawFallenLog(ctx, startX, startY, endX, endY, scale) {
      ctx.save();
      ctx.lineCap = "round";
      ctx.strokeStyle = "#202d22";
      ctx.lineWidth = 27 * scale;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      ctx.strokeStyle = "#594c34";
      ctx.lineWidth = 18 * scale;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      ctx.strokeStyle = "rgba(177, 151, 93, 0.34)";
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(startX + 21, startY - 5);
      ctx.lineTo(endX - 18, endY - 5);
      ctx.stroke();
      ctx.fillStyle = "#89724a";
      ctx.beginPath();
      ctx.ellipse(endX, endY, 8 * scale, 11 * scale, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#423b2d";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(endX, endY, 4 * scale, 6 * scale, -0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    drawVines(ctx, time) {
      ctx.save();
      this.vines.forEach((vine) => {
        const sway = Math.sin(time * 0.55 + vine.phase) * vine.sway;
        const endX = vine.x + sway;
        const endY = vine.y + vine.length;
        ctx.strokeStyle = "rgba(47, 70, 43, 0.9)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(vine.x, vine.y);
        ctx.bezierCurveTo(vine.x - 12, vine.y + vine.length * 0.34, endX + 15, vine.y + vine.length * 0.69, endX, endY);
        ctx.stroke();

        for (let leafIndex = 0; leafIndex < 4; leafIndex += 1) {
          const progress = 0.25 + leafIndex * 0.16;
          const leafX = vine.x + sway * progress;
          const leafY = vine.y + vine.length * progress;
          ctx.fillStyle = leafIndex % 2 === 0 ? "#556b3c" : "#425c36";
          ctx.beginPath();
          ctx.ellipse(leafX + (leafIndex % 2 ? 8 : -8), leafY, 9, 3.5, (leafIndex % 2 ? 0.5 : -0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.restore();
    }

    drawWaterAnimations(ctx, time) {
      ctx.save();
      this.ripples.forEach((ripple) => {
        const progress = (time / ripple.duration + ripple.phase) % 1;
        const radius = 5 + progress * 27;
        ctx.strokeStyle = `rgba(174, 193, 159, ${(1 - progress) * 0.28})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(ripple.x, ripple.y, radius, radius * 0.22, -0.04, 0, Math.PI * 2);
        ctx.stroke();
        if (progress < 0.65) {
          ctx.strokeStyle = `rgba(174, 193, 159, ${(0.65 - progress) * 0.21})`;
          ctx.beginPath();
          ctx.ellipse(ripple.x, ripple.y, radius * 0.62, radius * 0.13, -0.04, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      this.lilyPads.forEach((pad) => this.drawLilyPad(ctx, pad, time));
      this.floatingLeaves.forEach((leaf) => {
        const y = leaf.y + Math.sin(time * 0.72 + leaf.phase) * 2.2;
        const angle = Math.sin(time * 0.45 + leaf.phase) * 0.18;
        const colors = ["#71864a", "#879354", "#526d43"];
        ctx.save();
        ctx.translate(leaf.x, y);
        ctx.rotate(angle);
        ctx.fillStyle = colors[leaf.tone];
        ctx.beginPath();
        ctx.ellipse(0, 0, 9, 4.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(197, 197, 126, 0.5)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-6, 0);
        ctx.quadraticCurveTo(0, -1, 6, 0);
        ctx.stroke();
        ctx.restore();
      });

      this.bubbles.forEach((bubble) => {
        const progress = bubble.age / bubble.lifetime;
        const rise = bubble.age * 14;
        const x = bubble.x + Math.sin(bubble.age * 2.8 + bubble.phase) * 2;
        const y = bubble.y - rise;
        const alpha = Math.sin(progress * Math.PI) * 0.55;
        ctx.strokeStyle = `rgba(194, 211, 186, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(x, y, 1.4 + progress * 1.7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(231, 236, 199, ${alpha * 0.7})`;
        ctx.fillRect(x - 0.6, y - 1.1, 1, 1);
      });
      ctx.restore();
    }

    drawTerrainHazards(ctx, time) {
      const poison = POISONOUS_WATER_HAZARD.bounds;
      const mud = DEEP_MUD_HAZARD.bounds;
      const unstable = UNSTABLE_GROUND_HAZARD.bounds;
      const thorn = THORNY_BUSH_HAZARD.bounds;
      const toxicPlant = TOXIC_PLANT_HAZARD.bounds;

      ctx.save();

      const poisonGlow = ctx.createRadialGradient(
        poison.x + poison.width / 2,
        poison.y + 8,
        2,
        poison.x + poison.width / 2,
        poison.y + 8,
        44
      );
      poisonGlow.addColorStop(0, "rgba(110, 178, 87, 0.3)");
      poisonGlow.addColorStop(0.7, "rgba(71, 133, 74, 0.17)");
      poisonGlow.addColorStop(1, "rgba(71, 133, 74, 0)");
      ctx.fillStyle = poisonGlow;
      ctx.fillRect(poison.x - 25, poison.y - 28, poison.width + 50, poison.height + 38);
      ctx.fillStyle = "rgba(33, 75, 58, 0.88)";
      ctx.beginPath();
      ctx.ellipse(
        poison.x + poison.width / 2,
        poison.y + poison.height / 2,
        poison.width * 0.68,
        poison.height * 0.62,
        -0.08,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.strokeStyle = "rgba(157, 208, 105, 0.52)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(
        poison.x + poison.width / 2,
        poison.y + poison.height / 2,
        poison.width * 0.5,
        poison.height * 0.34 + Math.sin(time * 2.2) * 1.2,
        -0.08,
        0,
        Math.PI * 2
      );
      ctx.stroke();
      this.poisonBubbles.forEach((bubble) => {
        const progress = (time * 0.34 + bubble.phase) % 1;
        const x = bubble.x + Math.sin(time * 1.8 + bubble.phase) * 2;
        const y = poison.y + poison.height - progress * (poison.height + 8);
        ctx.strokeStyle = `rgba(174, 221, 130, ${(1 - progress) * 0.78})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(x, y, 1.5 + progress * 1.5, 0, Math.PI * 2);
        ctx.stroke();
      });

      const mudPulse = Math.sin(time * 1.4) * 1.2;
      ctx.fillStyle = "rgba(37, 35, 25, 0.82)";
      ctx.beginPath();
      ctx.ellipse(
        mud.x + mud.width / 2,
        mud.y + mud.height / 2,
        mud.width * 0.8,
        mud.height * 0.64 + mudPulse,
        0.06,
        0,
        Math.PI * 2
      );
      ctx.fill();
      const mudRipple = (time * 0.22) % 1;
      ctx.strokeStyle = `rgba(177, 154, 91, ${(1 - mudRipple) * 0.48})`;
      ctx.beginPath();
      ctx.ellipse(
        mud.x + mud.width / 2,
        mud.y + mud.height / 2,
        5 + mudRipple * 17,
        2 + mudRipple * 4,
        0.06,
        0,
        Math.PI * 2
      );
      ctx.stroke();

      this.drawThornyBush(
        ctx,
        thorn.x + thorn.width / 2,
        thorn.y + thorn.height
      );
      this.drawToxicPlant(
        ctx,
        toxicPlant.x + toxicPlant.width / 2,
        toxicPlant.y + toxicPlant.height
      );

      ctx.fillStyle = "rgba(37, 42, 30, 0.78)";
      ctx.beginPath();
      ctx.ellipse(
        unstable.x + unstable.width / 2,
        unstable.y + unstable.height / 2,
        unstable.width * 0.72,
        unstable.height * 0.62,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.strokeStyle = `rgba(202, 166, 87, ${0.38 + (Math.sin(time * 3.2) + 1) * 0.12})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(unstable.x + 5, unstable.y + 6);
      ctx.lineTo(unstable.x + 13, unstable.y + 10);
      ctx.lineTo(unstable.x + 10, unstable.y + 14);
      ctx.moveTo(unstable.x + 18, unstable.y + 3);
      ctx.lineTo(unstable.x + 22, unstable.y + 8);
      ctx.lineTo(unstable.x + 27, unstable.y + 6);
      ctx.stroke();

      const toxinGlow = ctx.createRadialGradient(
        toxicPlant.x + toxicPlant.width / 2,
        toxicPlant.y + 20,
        2,
        toxicPlant.x + toxicPlant.width / 2,
        toxicPlant.y + 20,
        58
      );
      toxinGlow.addColorStop(0, "rgba(150, 89, 175, 0.17)");
      toxinGlow.addColorStop(0.65, "rgba(102, 74, 133, 0.09)");
      toxinGlow.addColorStop(1, "rgba(102, 74, 133, 0)");
      ctx.fillStyle = toxinGlow;
      ctx.fillRect(toxicPlant.x - 22, toxicPlant.y - 22, toxicPlant.width + 44, toxicPlant.height + 25);

      this.hazardParticles.forEach((particle, index) => {
        const isToxic = index % 2 === 0;
        const source = isToxic ? toxicPlant : thorn;
        const phase = time * (isToxic ? 0.72 : 0.9) + particle.phase;
        const centerX = source.x + source.width / 2;
        const baseY = source.y + source.height * 0.55;
        const x = centerX + Math.sin(phase) * particle.drift;
        const y = baseY - ((phase + particle.phase) % 1) * 20;
        ctx.fillStyle = isToxic
          ? `rgba(189, 145, 211, ${0.22 + (Math.sin(phase) + 1) * 0.14})`
          : `rgba(177, 207, 114, ${0.2 + (Math.sin(phase) + 1) * 0.14})`;
        ctx.beginPath();
        ctx.arc(x, y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    drawLevelTwoHazards(ctx, time) {
      ctx.save();
      LEVEL_TWO_HAZARDS.forEach((hazard, index) => {
        const bounds = hazard.bounds;
        const centerX = bounds.x + bounds.width / 2;
        const centerY = bounds.y + bounds.height / 2;
        if (hazard.visual === "poison-water") {
          const glow = ctx.createRadialGradient(centerX, centerY, 2, centerX, centerY, 46);
          glow.addColorStop(0, "rgba(76, 158, 109, 0.3)");
          glow.addColorStop(1, "rgba(38, 102, 83, 0)");
          ctx.fillStyle = glow;
          ctx.fillRect(bounds.x - 20, bounds.y - 17, bounds.width + 40, bounds.height + 30);
          ctx.fillStyle = "rgba(16, 62, 54, 0.92)";
          ctx.beginPath();
          ctx.ellipse(centerX, centerY, bounds.width * 0.7, bounds.height * 0.66, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = `rgba(133, 194, 131, ${0.38 + (Math.sin(time * 2.4) + 1) * 0.12})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.ellipse(centerX, centerY, bounds.width * 0.46, bounds.height * 0.3, 0, 0, Math.PI * 2);
          ctx.stroke();
          for (let bubble = 0; bubble < 3; bubble += 1) {
            const progress = (time * 0.3 + bubble * 0.31) % 1;
            const x = centerX + (bubble - 1) * bounds.width * 0.22;
            const y = bounds.y + bounds.height - progress * (bounds.height + 8);
            ctx.strokeStyle = `rgba(185, 218, 163, ${(1 - progress) * 0.68})`;
            ctx.beginPath();
            ctx.arc(x + Math.sin(time + bubble) * 2, y, 1.5 + progress, 0, Math.PI * 2);
            ctx.stroke();
          }
        } else if (hazard.visual === "deep-mud") {
          ctx.fillStyle = "rgba(35, 33, 25, 0.9)";
          ctx.beginPath();
          ctx.ellipse(centerX, centerY, bounds.width * 0.72, bounds.height * 0.68, 0.05, 0, Math.PI * 2);
          ctx.fill();
          const ripple = (time * 0.2 + index * 0.2) % 1;
          ctx.strokeStyle = `rgba(174, 146, 87, ${(1 - ripple) * 0.56})`;
          ctx.beginPath();
          ctx.ellipse(centerX, centerY, 5 + ripple * 22, 2 + ripple * 5, 0.05, 0, Math.PI * 2);
          ctx.stroke();
        } else if (hazard.visual === "thorns") {
          this.drawThornyBush(ctx, centerX, bounds.y + bounds.height);
        } else if (hazard.visual === "toxic-plant") {
          this.drawToxicPlant(ctx, centerX, bounds.y + bounds.height);
        }
      });
      ctx.restore();
    }

    drawLevelThreeHazards(ctx, time) {
      ctx.save();
      LEVEL_THREE_HAZARDS.forEach((hazard, index) => {
        const bounds = hazard.bounds;
        const centerX = bounds.x + bounds.width / 2;
        const centerY = bounds.y + bounds.height / 2;
        if (hazard.visual === "toxic-water") {
          const glow = ctx.createRadialGradient(centerX, centerY, 2, centerX, centerY, 52);
          glow.addColorStop(0, "rgba(133, 216, 105, 0.3)");
          glow.addColorStop(0.55, "rgba(112, 145, 98, 0.16)");
          glow.addColorStop(1, "rgba(120, 89, 153, 0)");
          ctx.fillStyle = glow;
          ctx.fillRect(bounds.x - 26, bounds.y - 26, bounds.width + 52, bounds.height + 38);
          ctx.fillStyle = "rgba(24, 48, 47, 0.94)";
          ctx.beginPath();
          ctx.ellipse(centerX, centerY, bounds.width * 0.72, bounds.height * 0.72, 0.04, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = `rgba(154, 225, 119, ${0.38 + (Math.sin(time * 2.4 + index) + 1) * 0.12})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.ellipse(centerX, centerY, bounds.width * 0.48, bounds.height * 0.34, 0.04, 0, Math.PI * 2);
          ctx.stroke();
          for (let bubble = 0; bubble < 4; bubble += 1) {
            const progress = (time * 0.26 + index * 0.2 + bubble * 0.27) % 1;
            const x = centerX + (bubble - 1.5) * bounds.width * 0.2;
            const y = bounds.y + bounds.height - progress * (bounds.height + 11);
            ctx.strokeStyle = `rgba(183, 238, 141, ${(1 - progress) * 0.78})`;
            ctx.beginPath();
            ctx.arc(x + Math.sin(time + bubble) * 2, y, 1.4 + progress * 1.7, 0, Math.PI * 2);
            ctx.stroke();
          }
        } else if (hazard.visual === "toxic-mud") {
          ctx.fillStyle = "rgba(30, 34, 32, 0.94)";
          ctx.beginPath();
          ctx.ellipse(centerX, centerY, bounds.width * 0.78, bounds.height * 0.72, -0.04, 0, Math.PI * 2);
          ctx.fill();
          const ripple = (time * 0.2 + index * 0.19) % 1;
          ctx.strokeStyle = `rgba(156, 183, 111, ${(1 - ripple) * 0.52})`;
          ctx.beginPath();
          ctx.ellipse(centerX, centerY, 4 + ripple * 22, 2 + ripple * 5, -0.04, 0, Math.PI * 2);
          ctx.stroke();
        } else if (hazard.visual === "toxic-plant") {
          const plantGlow = ctx.createRadialGradient(centerX, bounds.y + 24, 3, centerX, bounds.y + 24, 54);
          plantGlow.addColorStop(0, "rgba(146, 221, 100, 0.3)");
          plantGlow.addColorStop(0.58, "rgba(123, 108, 159, 0.15)");
          plantGlow.addColorStop(1, "rgba(123, 108, 159, 0)");
          ctx.fillStyle = plantGlow;
          ctx.fillRect(bounds.x - 25, bounds.y - 15, bounds.width + 50, bounds.height + 24);
          this.drawToxicPlant(ctx, centerX, bounds.y + bounds.height);
          for (let particle = 0; particle < 3; particle += 1) {
            const float = (time * 0.38 + particle * 0.31 + index * 0.17) % 1;
            ctx.fillStyle = `rgba(184, 232, 127, ${(1 - float) * 0.52})`;
            ctx.beginPath();
            ctx.arc(centerX + (particle - 1) * 11, bounds.y + bounds.height - float * 58, 1.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });
      ctx.restore();
    }

    drawLevelFourHazards(ctx, time) {
      ctx.save();
      LEVEL_FOUR_HAZARDS.forEach((hazard, index) => {
        const bounds = hazard.bounds;
        const centerX = bounds.x + bounds.width / 2;
        const centerY = bounds.y + bounds.height / 2;
        if (hazard.visual === "thorns") {
          ctx.fillStyle = "rgba(12, 19, 13, 0.6)";
          ctx.beginPath();
          ctx.ellipse(centerX, bounds.y + bounds.height - 2, bounds.width * 0.8, 7, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#463b2b";
          ctx.lineWidth = 5;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(bounds.x + 3, bounds.y + bounds.height - 4);
          ctx.lineTo(centerX - 10, bounds.y + 10);
          ctx.lineTo(centerX, bounds.y + bounds.height - 4);
          ctx.lineTo(centerX + 10, bounds.y + 4);
          ctx.lineTo(bounds.x + bounds.width - 3, bounds.y + bounds.height - 4);
          ctx.stroke();
          ctx.strokeStyle = "#9c8253";
          ctx.lineWidth = 1.4;
          for (let thorn = 0; thorn < 4; thorn += 1) {
            const x = bounds.x + 6 + thorn * 8;
            ctx.beginPath();
            ctx.moveTo(x, bounds.y + 17 + thorn % 2 * 5);
            ctx.lineTo(x - 5, bounds.y + 11 + thorn % 2 * 5);
            ctx.moveTo(x + 4, bounds.y + 25 + thorn % 2 * 4);
            ctx.lineTo(x + 8, bounds.y + 18 + thorn % 2 * 4);
            ctx.stroke();
          }
        } else if (hazard.visual === "deep-mud") {
          ctx.fillStyle = "rgba(18, 19, 16, 0.88)";
          ctx.beginPath();
          ctx.ellipse(centerX, centerY, bounds.width * 0.76, bounds.height * 0.72, 0.04, 0, Math.PI * 2);
          ctx.fill();
          const ripple = (time * 0.18 + index * 0.24) % 1;
          ctx.strokeStyle = `rgba(150, 145, 105, ${(1 - ripple) * 0.46})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(centerX, centerY, 4 + ripple * 20, 2 + ripple * 5, 0.04, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "rgba(139, 148, 105, 0.55)";
          ctx.beginPath();
          ctx.arc(bounds.x + 10, bounds.y + 7, 1.3, 0, Math.PI * 2);
          ctx.arc(bounds.x + bounds.width - 12, bounds.y + 10, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.restore();
    }

    drawThornyBush(ctx, x, y) {
      ctx.save();
      ctx.fillStyle = "rgba(15, 24, 16, 0.45)";
      ctx.beginPath();
      ctx.ellipse(x, y - 2, 19, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#30452b";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - 15, y - 2);
      ctx.lineTo(x - 7, y - 22);
      ctx.lineTo(x + 2, y - 5);
      ctx.lineTo(x + 11, y - 27);
      ctx.lineTo(x + 17, y - 3);
      ctx.stroke();
      ctx.strokeStyle = "#82904d";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x - 12, y - 11);
      ctx.lineTo(x - 20, y - 17);
      ctx.moveTo(x - 5, y - 16);
      ctx.lineTo(x + 1, y - 22);
      ctx.moveTo(x + 6, y - 16);
      ctx.lineTo(x + 14, y - 20);
      ctx.moveTo(x + 13, y - 12);
      ctx.lineTo(x + 20, y - 17);
      ctx.stroke();
      ctx.restore();
    }

    drawToxicPlant(ctx, x, y) {
      ctx.save();
      ctx.strokeStyle = "#5e4d3d";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 1, y - 24, x - 1, y - 47);
      ctx.stroke();

      const leaves = [
        { x: -14, y: -30, rotation: -0.65, color: "#566b3c" },
        { x: 13, y: -38, rotation: 0.68, color: "#694c74" },
        { x: -11, y: -47, rotation: -0.6, color: "#765584" },
        { x: 10, y: -52, rotation: 0.55, color: "#5c7544" }
      ];
      leaves.forEach((leaf) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(leaf.rotation);
        ctx.fillStyle = leaf.color;
        ctx.beginPath();
        ctx.ellipse(leaf.x, leaf.y, 13, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(207, 181, 135, 0.55)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(leaf.x - 7, leaf.y);
        ctx.lineTo(leaf.x + 7, leaf.y);
        ctx.stroke();
        ctx.restore();
      });
      ctx.fillStyle = "#b7a16b";
      ctx.beginPath();
      ctx.arc(x - 1, y - 47, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawHazardMarkers(ctx, time, levelIndex) {
      ctx.save();
      ctx.font = "bold 9px Consolas, monospace";
      ctx.textAlign = "center";
      const hazards = levelIndex === 0
        ? TERRAIN_HAZARDS
        : levelIndex === 1
          ? LEVEL_TWO_HAZARDS
          : levelIndex === 2
            ? LEVEL_THREE_HAZARDS
            : levelIndex === 3
              ? LEVEL_FOUR_HAZARDS
              : levelIndex === 4
                ? LEVEL_FIVE_HAZARDS
              : [];
      hazards.forEach((hazard, index) => {
        const bounds = hazard.bounds;
        const x = bounds.x + bounds.width / 2;
        const y = bounds.y - 10;
        const pulse = 0.7 + (Math.sin(time * 3.5 + index) + 1) * 0.13;
        ctx.globalAlpha = pulse;
        ctx.fillStyle = "rgba(31, 26, 19, 0.82)";
        ctx.strokeStyle = hazard.type === "strongHazard" ? "#bd8298" : "#c5b36c";
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#e7d99b";
        ctx.fillText("!", x, y + 3);
      });
      ctx.restore();
    }

    drawLilyPad(ctx, pad, time) {
      const bob = Math.sin(time * 0.68 + pad.phase) * 2.2;
      const tilt = Math.sin(time * 0.32 + pad.phase) * 0.08;
      const rx = 22 * pad.size;
      const ry = 10 * pad.size;
      ctx.save();
      ctx.translate(pad.x, pad.y + bob);
      ctx.rotate(tilt);
      ctx.fillStyle = "rgba(15, 30, 26, 0.35)";
      ctx.beginPath();
      ctx.ellipse(2, 4, rx * 1.08, ry * 1.15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#627b47";
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0.2, Math.PI * 2 - 0.2);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(174, 190, 113, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(rx * 0.78, -ry * 0.23);
      ctx.moveTo(0, 0);
      ctx.lineTo(-rx * 0.45, -ry * 0.56);
      ctx.moveTo(0, 0);
      ctx.lineTo(-rx * 0.44, ry * 0.5);
      ctx.stroke();
      ctx.restore();
    }

    updateParticles(deltaTime) {
      if (deltaTime <= 0) {
        return;
      }

      this.floatingLeaves.forEach((leaf) => {
        leaf.x += leaf.speed * deltaTime * (leaf.side === "left" ? 1 : -1);
        if (leaf.side === "left" && leaf.x > 354) {
          leaf.x = 18;
        } else if (leaf.side === "right" && leaf.x < 652) {
          leaf.x = 982;
        }
      });

      this.dustParticles.forEach((particle) => {
        particle.y -= particle.speed * deltaTime;
        particle.x += Math.sin(particle.phase + particle.y * 0.01) * deltaTime * 2;
        if (particle.y < -3) {
          particle.y = GAME_HEIGHT + 3;
          particle.x = (particle.x + 173) % GAME_WIDTH;
        }
      });

      this.bubbles.forEach((bubble) => {
        bubble.age += deltaTime;
      });
      this.bubbles = this.bubbles.filter((bubble) => bubble.age < bubble.lifetime);
      this.bubbleTimer -= deltaTime;
      if (this.bubbleTimer <= 0) {
        const emitter = this.bubbleEmitters[this.bubbleIndex % this.bubbleEmitters.length];
        this.bubbles.push({
          x: emitter.x,
          y: emitter.y,
          age: 0,
          lifetime: 1.8 + (this.bubbleIndex % 3) * 0.35,
          phase: this.bubbleIndex * 1.37
        });
        this.bubbleIndex += 1;
        this.bubbleTimer = 1.8 + (this.bubbleIndex % 4) * 0.72;
      }
    }

    drawSwayingGrass(ctx, time, levelIndex) {
      ctx.save();
      this.grassClumps.forEach((clump) => {
        ctx.lineCap = "round";
        for (let blade = 0; blade < 9; blade += 1) {
          const x = clump.x + (blade - 4) * 4 * clump.scale;
          const height = (21 + (blade * 11) % 22) * clump.scale;
          const sway = Math.sin(time * 1.1 + clump.phase + blade * 0.5) * 6 * clump.scale;
          ctx.strokeStyle = levelIndex === 4
            ? blade % 3 === 0 ? "#7d9a65" : "#425c46"
            : levelIndex === 3
              ? blade % 3 === 0 ? "#92905d" : "#58684a"
              : blade % 3 === 0 ? "#8a9456" : "#617a4a";
          ctx.lineWidth = blade % 3 === 0 ? 2 : 1.5;
          ctx.beginPath();
          ctx.moveTo(x, clump.y);
          ctx.quadraticCurveTo(x + sway * 0.35, clump.y - height * 0.55, x + sway, clump.y - height);
          ctx.stroke();
        }
      });
      ctx.restore();
    }

    drawAtmosphericLighting(ctx, time, levelIndex) {
      const pulse = 0.75 + (Math.sin(time * 0.24) + 1) * 0.08;
      const glow = ctx.createRadialGradient(509, 237, 25, 509, 237, 480);
      glow.addColorStop(0, levelIndex === 4
        ? `rgba(102, 198, 129, ${0.08 * pulse})`
        : levelIndex === 2
        ? `rgba(152, 191, 117, ${0.07 * pulse})`
        : levelIndex === 3
          ? `rgba(174, 162, 104, ${0.065 * pulse})`
          : `rgba(191, 194, 132, ${0.08 * pulse})`);
      glow.addColorStop(0.62, levelIndex === 4
        ? "rgba(46, 113, 90, 0.055)"
        : levelIndex === 2
        ? "rgba(133, 100, 153, 0.04)"
        : levelIndex === 3
          ? "rgba(119, 137, 101, 0.04)"
          : "rgba(125, 150, 104, 0.035)");
      glow.addColorStop(1, levelIndex === 4
        ? "rgba(3, 8, 8, 0.34)"
        : levelIndex === 2
        ? "rgba(12, 8, 21, 0.2)"
        : levelIndex === 3
          ? "rgba(8, 13, 10, 0.2)"
          : "rgba(9, 20, 15, 0.12)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    }

    drawDust(ctx, time, levelIndex) {
      ctx.save();
      this.dustParticles.forEach((particle) => {
        const shimmer = 0.18 + (Math.sin(time * 1.1 + particle.phase) + 1) * 0.1;
        const x = particle.x + Math.sin(time * 0.22 + particle.phase) * 5;
        ctx.fillStyle = levelIndex === 4
          ? `rgba(155, 238, 170, ${shimmer})`
          : levelIndex === 2
          ? `rgba(165, 217, 134, ${shimmer})`
          : levelIndex === 3
            ? `rgba(191, 185, 132, ${shimmer})`
            : `rgba(221, 218, 168, ${shimmer})`;
        ctx.beginPath();
        ctx.arc(x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    drawPlayer(ctx) {
      this.player.draw(ctx);
    }

    drawFireflies(ctx, time, levelIndex) {
      this.fireflies.forEach((fly) => {
        const pulse = (Math.sin(time * 2 + fly.phase) + 1) / 2;
        const radius = 1.2 + pulse * 1.2;
        const x = fly.x + Math.sin(time * 0.28 + fly.phase) * 5;
        const y = fly.y + Math.sin(time + fly.phase) * 4;
        const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * 5);
        const color = levelIndex === 4
          ? "123, 236, 157"
          : levelIndex === 2
          ? "164, 231, 137"
          : levelIndex === 3
            ? "216, 191, 114"
            : "224, 233, 152";
        glow.addColorStop(0, `rgba(${color}, ${0.2 + pulse * 0.22})`);
        glow.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(x - radius * 5, y - radius * 5, radius * 10, radius * 10);
        ctx.fillStyle = levelIndex === 4
          ? `rgba(193, 255, 190, ${0.45 + pulse * 0.5})`
          : levelIndex === 2
          ? `rgba(192, 240, 156, ${0.4 + pulse * 0.5})`
          : levelIndex === 3
            ? `rgba(241, 220, 148, ${0.4 + pulse * 0.5})`
            : `rgba(235, 239, 177, ${0.4 + pulse * 0.5})`;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    drawHud(ctx, game, time) {
      ctx.save();
      ctx.fillStyle = "rgba(12, 20, 15, 0.76)";
      ctx.fillRect(18, 16, 376, 54);
      ctx.strokeStyle = "rgba(221, 231, 202, 0.17)";
      ctx.strokeRect(18.5, 16.5, 375, 53);

      const player = game.renderer.player;
      const stamina = player.stamina;
      this.drawHealthBar(ctx, 32, 37, player);
      this.drawStaminaBar(ctx, 157, 37, stamina, time);

      ctx.fillStyle = "rgba(12, 20, 15, 0.76)";
      ctx.fillRect(781, 16, 201, 54);
      ctx.strokeStyle = "rgba(221, 231, 202, 0.17)";
      ctx.strokeRect(781.5, 16.5, 200, 53);
      ctx.font = "9px 'DM Mono', Consolas, monospace";
      ctx.fillStyle = "#a9b49f";
      ctx.fillText("SCORE", 797, 37);
      ctx.fillText("TIME", 884, 37);
      ctx.font = "14px 'DM Mono', Consolas, monospace";
      ctx.fillStyle = "#e0e5d6";
      ctx.fillText(String(game.score).padStart(4, "0"), 797, 56);
      ctx.fillText(this.formatTime(game.elapsed), 884, 56);

      ctx.fillStyle = "rgba(12, 20, 15, 0.76)";
      ctx.fillRect(407, 16, 365, 54);
      ctx.strokeStyle = "rgba(221, 231, 202, 0.17)";
      ctx.strokeRect(407.5, 16.5, 364, 53);
      ctx.textAlign = "left";
      ctx.font = "9px 'DM Mono', Consolas, monospace";
      ctx.fillStyle = "#a9b49f";
      ctx.fillText("OBJECTIVE", 423, 37);
      const objective = game.getCurrentObjective();
      ctx.font = `${game.levels.currentIndex >= 1 && game.levels.currentIndex <= 4 ? 10 : 14}px 'DM Mono', Consolas, monospace`;
      ctx.fillStyle = "#e0e5d6";
      ctx.fillText(objective, 423, 56);

      ctx.fillStyle = "rgba(12, 20, 15, 0.72)";
      ctx.fillRect(18, 83, 270, 28);
      ctx.font = "9px 'DM Mono', Consolas, monospace";
      ctx.fillStyle = "#a9b49f";
      ctx.fillText(`LEVEL ${game.levels.number} - ${game.levels.current.name.toUpperCase()}`, 31, 101);
      this.drawHealthWarning(ctx, player, time);
      this.drawStaminaWarning(ctx, stamina, time, player.health <= 30 ? 116 : 82);
      this.drawTerrainWarning(ctx, game.hazardWarningMessage, game.hazardWarningTimer, time);
      const bossEncounterActive = game.boss
        && (game.boss.guardianState !== "PATROL"
          || game.boss.health < game.boss.maxHealth
          || game.boss.defeated);
      if (game.levels.currentIndex === 4 && bossEncounterActive) {
        this.drawGuardianHealth(ctx, game.boss);
      }
      this.drawCollectibleCounters(ctx, game);
      game.notifications.draw(ctx);
      ctx.restore();
    }

    drawCollectibleCounters(ctx, game) {
      const counts = game.collectibles.getCounts();
      const puzzlesCompleted = game.puzzles.puzzles.filter((puzzle) => puzzle.completed).length;
      const entries = [
        { label: "COINS", value: counts[COLLECTIBLE_TYPE.SURVIVAL_COIN], color: "#f0ca63" },
        { label: "HERBS", value: counts[COLLECTIBLE_TYPE.HEALTH_HERB], color: "#a8d47a" },
        { label: "FRUIT", value: counts[COLLECTIBLE_TYPE.STAMINA_FRUIT], color: "#f4a36a" },
        { label: "SUPPLY", value: counts[COLLECTIBLE_TYPE.SUPPLY_BOX], color: "#e1c18a" },
        {
          label: "PUZZLES",
          value: { collected: puzzlesCompleted, total: game.puzzles.puzzles.length },
          color: "#b8d7a1"
        }
      ];

      ctx.fillStyle = "rgba(12, 20, 15, 0.78)";
      ctx.fillRect(18, 535, 472, 32);
      ctx.strokeStyle = "rgba(221, 231, 202, 0.17)";
      ctx.strokeRect(18.5, 535.5, 471, 31);
      ctx.font = "8px 'DM Mono', Consolas, monospace";
      ctx.textAlign = "left";
      let cursorX = 29;
      entries.forEach((entry) => {
        ctx.fillStyle = entry.color;
        ctx.beginPath();
        ctx.arc(cursorX + 2, 550, 2.5, 0, Math.PI * 2);
        ctx.fill();
        const text = `${entry.label} ${entry.value.collected}/${entry.value.total}`;
        ctx.fillStyle = "#d6dece";
        ctx.fillText(text, cursorX + 8, 553);
        cursorX += ctx.measureText(text).width + 20;
      });
    }

    drawGuardianHealth(ctx, boss) {
      ctx.fillStyle = "rgba(8, 15, 13, 0.86)";
      ctx.fillRect(700, 82, 282, 34);
      ctx.strokeStyle = "rgba(192, 210, 165, 0.3)";
      ctx.strokeRect(700.5, 82.5, 281, 33);
      ctx.font = "8px 'DM Mono', Consolas, monospace";
      ctx.fillStyle = boss.defeated ? "#b8d7a1" : "#cbd2b8";
      ctx.textAlign = "left";
      ctx.fillText(
        boss.defeated ? "ANCIENT SWAMP GUARDIAN - DEFEATED" : "ANCIENT SWAMP GUARDIAN",
        710,
        94
      );
      ctx.textAlign = "right";
      ctx.fillStyle = "#e0e5d6";
      ctx.fillText(`${boss.health}/${boss.maxHealth}`, 972, 94);
      ctx.fillStyle = "rgba(225, 232, 213, 0.16)";
      ctx.fillRect(710, 101, 262, 7);
      ctx.fillStyle = boss.health <= boss.maxHealth * 0.35 ? "#a8d88c" : "#a65349";
      ctx.fillRect(710, 101, 262 * Math.max(0, boss.health / boss.maxHealth), 7);
    }

    drawHealthBar(ctx, x, y, player) {
      const percentage = Math.max(0, Math.min(1, player.displayHealth / player.maxHealth));
      const color = player.health <= 30
        ? "#d87563"
        : player.health <= 60
          ? "#d5bd68"
          : "#a9c77a";

      ctx.font = "9px 'DM Mono', Consolas, monospace";
      ctx.fillStyle = "#a9b49f";
      ctx.fillText("HEALTH", x, y);
      ctx.textAlign = "right";
      ctx.fillStyle = "#e0e5d6";
      ctx.fillText(`${Math.round(player.health)}/${player.maxHealth}`, x + 101, y);
      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(225, 232, 213, 0.16)";
      ctx.fillRect(x, y + 8, 101, 6);
      ctx.fillStyle = color;
      ctx.fillRect(x, y + 8, 101 * Math.max(0, Math.min(1, percentage)), 6);
    }

    drawStaminaBar(ctx, x, y, stamina, time) {
      const percentage = Math.max(0, Math.min(1, stamina.displayStamina / stamina.maxStamina));
      const color = stamina.currentStamina < stamina.lowStaminaThreshold
        ? "#d87563"
        : stamina.currentStamina < 60
          ? "#d5bd68"
          : "#a9c77a";
      const pulse = stamina.currentStamina < stamina.lowStaminaThreshold
        ? 0.82 + (Math.sin(time * 5.5) + 1) * 0.09
        : 1;

      ctx.save();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x + 5, y - 8);
      ctx.lineTo(x + 1, y - 1);
      ctx.lineTo(x + 5, y - 1);
      ctx.lineTo(x + 3, y + 5);
      ctx.lineTo(x + 10, y - 4);
      ctx.lineTo(x + 6, y - 4);
      ctx.closePath();
      ctx.fill();

      ctx.font = "9px 'DM Mono', Consolas, monospace";
      ctx.fillStyle = "#a9b49f";
      ctx.fillText("STAMINA", x + 13, y);
      ctx.textAlign = "right";
      ctx.fillStyle = "#e0e5d6";
      ctx.fillText(
        `${Math.round(stamina.currentStamina)}/${stamina.maxStamina}  ${Math.round(stamina.currentStamina / stamina.maxStamina * 100)}%`,
        x + 216,
        y
      );
      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(225, 232, 213, 0.16)";
      ctx.fillRect(x, y + 8, 216, 6);
      ctx.globalAlpha = pulse;
      ctx.fillStyle = color;
      ctx.fillRect(x, y + 8, 216 * Math.max(0, Math.min(1, percentage)), 6);
      ctx.restore();
    }

    drawHealthWarning(ctx, player, time) {
      if (player.health > 30) {
        return;
      }

      const pulse = 0.84 + (Math.sin(time * 4.5) + 1) * 0.08;
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.fillStyle = "rgba(48, 23, 19, 0.88)";
      ctx.strokeStyle = "rgba(216, 117, 99, 0.75)";
      ctx.fillRect(367, 82, 266, 28);
      ctx.strokeRect(367.5, 82.5, 265, 27);
      ctx.font = "10px 'DM Mono', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = "#ef9a83";
      ctx.fillText("WARNING! LOW HEALTH", 500, 100);
      ctx.restore();
    }

    drawStaminaWarning(ctx, stamina, time, y) {
      const message = stamina.warningMessage;
      if (!message) {
        return;
      }

      const exhausted = stamina.currentStamina === 0;
      const pulse = 0.84 + (Math.sin(time * 4.5) + 1) * 0.08;
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.fillStyle = exhausted ? "rgba(48, 23, 19, 0.88)" : "rgba(48, 39, 20, 0.84)";
      ctx.strokeStyle = exhausted ? "rgba(216, 117, 99, 0.75)" : "rgba(213, 189, 104, 0.68)";
      ctx.fillRect(367, y, 266, 28);
      ctx.strokeRect(367.5, y + 0.5, 265, 27);
      ctx.font = "10px 'DM Mono', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = exhausted ? "#ef9a83" : "#e4d07f";
      ctx.fillText(message, 500, y + 18);
      ctx.restore();
    }

    drawTerrainWarning(ctx, message, remaining, time) {
      if (!message || remaining <= 0) {
        return;
      }

      const pulse = 0.86 + (Math.sin(time * 5.2) + 1) * 0.07;
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.fillStyle = "rgba(36, 36, 24, 0.9)";
      ctx.strokeStyle = "rgba(195, 175, 101, 0.78)";
      ctx.fillRect(350, 151, 300, 30);
      ctx.strokeRect(350.5, 151.5, 299, 29);
      ctx.font = "10px 'DM Mono', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = "#e7d99b";
      ctx.fillText(message, 500, 170);
      ctx.restore();
    }

    formatTime(seconds) {
      const totalSeconds = Math.floor(Number.isFinite(seconds) ? Math.max(0, seconds) : 0);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, "0");
      const remainingSeconds = (totalSeconds % 60).toString().padStart(2, "0");
      return hours > 0
        ? `${String(hours).padStart(2, "0")}:${minutes}:${remainingSeconds}`
        : `${minutes}:${remainingSeconds}`;
    }
  }

  class SwampSurvivalGame {
    constructor() {
      this.canvas = document.getElementById("game-canvas");
      this.context = this.canvas.getContext("2d");
      this.overlay = document.getElementById("state-overlay");
      this.overlayKicker = document.getElementById("overlay-kicker");
      this.overlayTitle = document.getElementById("overlay-title");
      this.overlayCopy = document.getElementById("overlay-copy");
      this.overlayActions = document.getElementById("overlay-actions");
      this.overlayHint = document.getElementById("overlay-hint");
      this.statusLabel = document.getElementById("status-label");
      this.locationLabel = document.getElementById("location-label");
      this.sceneEyebrow = document.getElementById("scene-eyebrow");
      this.sceneTitleLead = document.getElementById("scene-title-lead");
      this.sceneTitleEmphasis = document.getElementById("scene-title-emphasis");
      this.chapterNumber = document.getElementById("chapter-number");
      this.coordinatesLocation = document.getElementById("coordinates-location");
      this.mainMenu = document.getElementById("main-menu");
      this.levelList = document.getElementById("level-list");
      this.levelSelectCopy = this.mainMenu.querySelector('[data-menu-view="levels"] .dialog-copy');
      this.soundToggle = document.getElementById("sound-toggle");
      this.musicToggle = document.getElementById("music-toggle");
      this.volumeControl = document.getElementById("volume-control");
      this.volumeValue = document.getElementById("volume-value");
      this.audioStatus = document.getElementById("audio-status");
      this.tutorialPanel = document.getElementById("tutorial-panel");
      this.tutorialCount = document.getElementById("tutorial-count");
      this.tutorialTitle = document.getElementById("tutorial-title");
      this.tutorialMessage = document.getElementById("tutorial-message");
      this.tutorialControls = document.getElementById("tutorial-controls");
      this.tutorialNextButton = document.getElementById("tutorial-next");
      this.tutorialSkipButton = this.tutorialPanel.querySelector("[data-tutorial-action='skip']");
      this.tutorialActive = false;
      this.tutorialStep = 0;
      this.tutorialSteps = [];
      this.tutorialIsBriefing = false;

      this.levels = new LevelManager(LEVELS);
      this.renderer = new SwampRenderer(this.context);
      this.collisions = new CollisionManager();
      this.puzzles = new EnvironmentalPuzzleManager(this.collisions);
      this.puzzles.configureLevel(this.levels.currentIndex);
      this.timedHazards = new LevelHazardManager();
      this.timedHazards.configureLevel(this.levels.currentIndex);
      this.collectibles = new CollectibleManager(this.collisions);
      this.audio = new AudioManager();
      this.scoreManager = new ScoreManager();
      this.notifications = new NotificationManager();
      this.state = GAME_STATE.MAIN_MENU;
      this.menuView = "main";
      this.menuHistory = [];
      this.elapsed = 0;
      this.totalElapsed = 0;
      this.introPending = false;
      this.hazardWarningMessage = "";
      this.hazardWarningTimer = 0;
      this.hazardWarningPriority = 0;
      this.enemies = [];
      this.boss = null;
      this.configureEnemiesForLevel(this.levels.currentIndex);
      this.collectibles.configureLevel(this.levels.currentIndex);
      this.lastFrameTime = 0;

      this.input = new InputController((action, key) => this.handleInput(action, key));
      this.mainMenu.addEventListener("click", (event) => this.handleMenuClick(event));
      this.mainMenu.addEventListener("input", (event) => this.handleMenuInput(event));
      this.overlayActions.addEventListener("click", (event) => {
        const button = event.target.closest("[data-action]");
        if (button) {
          this.audio.playUiSound();
          this.handleNamedAction(button.dataset.action);
        }
      });
      this.tutorialPanel.addEventListener("click", (event) => {
        const button = event.target.closest("[data-tutorial-action]");
        if (!button) {
          return;
        }

        this.audio.playUiSound();
        if (button.dataset.tutorialAction === "next") {
          this.advanceTutorial();
        } else if (button.dataset.tutorialAction === "skip") {
          this.dismissTutorial();
        }
      });

      this.renderLevelOptions();
      this.updateSettingsInterface();
      this.updateInterface();
      requestAnimationFrame((time) => this.gameLoop(time));
    }

    get score() {
      return this.scoreManager.score;
    }

    get isMenuState() {
      return this.state === GAME_STATE.MAIN_MENU || this.state === GAME_STATE.LEVEL_SELECT;
    }

    getCurrentObjective() {
      return LEVEL_OBJECTIVES[this.levels.currentIndex] || "SURVIVE THE WILDS";
    }

    getFinalSummaryText() {
      const stats = this.scoreManager.getSummary();
      return `Final score: ${this.score}. Total survival time: ${this.renderer.formatTime(this.totalElapsed)}. Coins collected: ${stats.coins}. Levels completed: ${this.levels.completedLevels.size}/${this.levels.levels.length}. Puzzles completed: ${stats.puzzlesCompleted}.`;
    }

    awardPoints(rewardId, points, message, color) {
      if (!this.scoreManager.award(rewardId, points)) {
        return false;
      }
      this.notifications.add(message, color);
      return true;
    }

    awardPuzzle(puzzleId) {
      const rewardId = `${this.levels.currentIndex}:${puzzleId}`;
      if (!this.scoreManager.awardPuzzle(rewardId)) {
        return false;
      }
      this.notifications.add("PUZZLE COMPLETED! +50", "#b8d7a1");
      return true;
    }

    awardLevelCompletion(levelIndex) {
      if (!this.scoreManager.awardLevelCompletion(levelIndex)) {
        return false;
      }
      this.notifications.add("LEVEL COMPLETED! +100", "#a9c77a");
      return true;
    }

    awardBossVictory(bossId) {
      if (!this.scoreManager.awardBossVictory(bossId)) {
        return false;
      }
      this.notifications.add("BOSS DEFEATED! +250", "#efbd70");
      return true;
    }

    notifyEnemyChasing(enemy, warningMessage) {
      const enemyName = enemy instanceof SwampGuardian
        ? "ANCIENT SWAMP GUARDIAN"
        : enemy.creatureType
          ? enemy.creatureType.replace(/-/g, " ").toUpperCase()
          : "CROCODILE";
      this.notifications.add(`${enemyName} CHASING!`, "#f0ca63");
      this.showWarning(
        warningMessage || `${enemyName} ALERT! IT'S CHASING YOU`,
        2.4,
        2
      );
    }

    gameLoop(time) {
      const deltaTime = this.lastFrameTime ? Math.min((time - this.lastFrameTime) / 1000, 0.1) : 0;
      this.lastFrameTime = time;

      if (this.state === GAME_STATE.PLAYING) {
        if (!this.introPending) {
          this.elapsed += deltaTime;
          this.totalElapsed += deltaTime;
          this.notifications.update(deltaTime);
          this.hazardWarningTimer = Math.max(0, this.hazardWarningTimer - deltaTime);
          if (this.hazardWarningTimer === 0) {
            this.hazardWarningMessage = "";
            this.hazardWarningPriority = 0;
          }
          this.renderer.player.update(deltaTime, this.input.keysDown, true, this.collisions);
          this.collectibles.update(deltaTime);
          this.collisions.updatePlayer(
            this.renderer.player,
            (object, player) => {
              if (this.state !== GAME_STATE.PLAYING) {
                return false;
              }
              const handled = this.handleCollision(object, player);
              return this.state === GAME_STATE.PLAYING && handled;
            }
          );
          this.enemies.forEach((enemy) => {
            if (this.state === GAME_STATE.PLAYING) {
              enemy.update(deltaTime, this.renderer.player, this.collisions, this);
            }
          });
          if (this.state === GAME_STATE.PLAYING) {
            this.timedHazards.update(deltaTime, this.renderer.player, this);
          }
          if (this.state === GAME_STATE.PLAYING) {
            this.puzzles.update(deltaTime, this.renderer.player, this);
          }
          const exit = LEVEL_EXITS[this.levels.currentIndex];
          if (this.state === GAME_STATE.PLAYING
            && exit
            && this.puzzles.canExit()
            && CollisionManager.intersects(this.renderer.player.getBounds(), exit.bounds)) {
            this.completeLevel();
          }
        }
      } else if (this.state === GAME_STATE.LEVEL_COMPLETED
        || this.state === GAME_STATE.VICTORY
        || this.state === GAME_STATE.GAME_OVER) {
        this.notifications.update(deltaTime);
      } else if (this.isMenuState) {
        this.renderer.player.update(deltaTime, EMPTY_KEYS, false);
      }

      this.renderer.draw(time / 1000, this, deltaTime);
      requestAnimationFrame((nextTime) => this.gameLoop(nextTime));
    }

    handleInput(action, key) {
      if (action === "toggle-collision-debug") {
        this.collisions.debugEnabled = !this.collisions.debugEnabled;
        return;
      }

      if (action === "interact") {
        this.puzzles.interact(this.renderer.player, this);
        return;
      }

      if (action === "jump") {
        if (this.state === GAME_STATE.PLAYING) {
          this.renderer.player.jump();
        } else if (this.state === GAME_STATE.MAIN_MENU && this.menuView === "main" && key === " ") {
          this.startLevel(0);
        } else if (this.state === GAME_STATE.PAUSED && key === " ") {
          this.startOrResume();
        }
        return;
      }

      if (action === "confirm") {
        if (this.state === GAME_STATE.MAIN_MENU && this.menuView === "main") {
          this.startLevel(0);
        } else if (this.state === GAME_STATE.PAUSED) {
          this.startOrResume();
        } else if (this.state === GAME_STATE.GAME_OVER) {
          this.restart();
        }
      }

      if (action === "escape") {
        if (this.state === GAME_STATE.PLAYING) {
          this.setState(GAME_STATE.PAUSED);
        } else if (this.state === GAME_STATE.PAUSED) {
          this.setState(GAME_STATE.PLAYING);
        } else if (this.state === GAME_STATE.LEVEL_SELECT
          || (this.state === GAME_STATE.MAIN_MENU && this.menuView !== "main")) {
          this.backToPreviousMenu();
        }
      }
    }

    handleMenuClick(event) {
      if (!this.isMenuState) {
        return;
      }

      const button = event.target.closest("button");
      if (button) {
        this.audio.playUiSound();
      }

      const actionButton = event.target.closest("[data-menu-action]");
      if (actionButton) {
        event.preventDefault();
        const action = actionButton.dataset.menuAction;
        if (action === "start") {
          this.startLevel(0);
        } else if (action === "levels" || action === "how-to-play" || action === "settings") {
          this.navigateMenu(action);
        } else if (action === "back") {
          this.backToPreviousMenu();
        } else if (action === "toggle-sound") {
          this.audio.setSoundEnabled(!this.audio.soundEnabled);
          this.updateSettingsInterface();
        } else if (action === "toggle-music") {
          this.audio.setMusicEnabled(!this.audio.musicEnabled);
          this.updateSettingsInterface();
        }
        return;
      }

      const levelButton = event.target.closest("[data-level-index]");
      if (levelButton && !levelButton.disabled) {
        this.startLevel(Number(levelButton.dataset.levelIndex));
      }
    }

    handleMenuInput(event) {
      if (event.target === this.volumeControl) {
        this.audio.setVolume(Number(this.volumeControl.value) / 100);
        this.updateSettingsInterface();
      }
    }

    navigateMenu(view) {
      this.menuHistory.push(this.menuView);
      this.menuView = view;
      if (view === "levels") {
        this.setState(GAME_STATE.LEVEL_SELECT);
      } else {
        this.updateMenuView();
      }
    }

    backToPreviousMenu() {
      this.menuView = this.menuHistory.pop() || "main";
      if (this.state === GAME_STATE.LEVEL_SELECT && this.menuView !== "levels") {
        this.setState(GAME_STATE.MAIN_MENU);
      } else {
        this.updateMenuView();
      }
    }

    updateMenuView() {
      this.mainMenu.querySelectorAll("[data-menu-view]").forEach((view) => {
        view.hidden = view.dataset.menuView !== this.menuView;
      });

      if (this.menuView === "levels") {
        this.renderLevelOptions();
      } else if (this.menuView === "settings") {
        this.updateSettingsInterface();
      }
    }

    renderLevelOptions() {
      this.levelList.replaceChildren();
      const completedCount = this.levels.completedLevels.size;
      const unlockedCount = this.levels.unlockedLevels.size;
      this.levelSelectCopy.textContent = completedCount > 0
        ? `${completedCount} of ${this.levels.levels.length} levels completed. ${unlockedCount} routes are currently unlocked.`
        : "Only the first trail is open. The rest of the marsh is waiting to be charted.";
      this.levels.levels.forEach((level, index) => {
        const unlocked = this.levels.isUnlocked(index);
        const completed = this.levels.isCompleted(index);
        const card = document.createElement("button");
        card.className = `level-card${unlocked ? "" : " is-locked"}${completed ? " is-complete" : ""}`;
        card.type = "button";
        card.dataset.levelIndex = String(index);
        card.disabled = !unlocked;
        card.setAttribute(
          "aria-label",
          `Level ${index + 1}: ${level.name}${completed ? ", completed" : unlocked ? ", unlocked" : ", locked"}`
        );

        const number = document.createElement("span");
        number.className = "level-number";
        number.textContent = `0${index + 1}`;
        const name = document.createElement("span");
        name.className = "level-name";
        name.textContent = level.name;
        const status = document.createElement("span");
        status.className = "level-status";
        status.textContent = completed ? "COMPLETED" : unlocked ? "UNLOCKED" : "LOCKED";
        card.append(number, name, status);
        this.levelList.append(card);
      });
    }

    updateSettingsInterface() {
      this.soundToggle.setAttribute("aria-pressed", String(this.audio.soundEnabled));
      this.soundToggle.textContent = this.audio.soundEnabled ? "ON" : "OFF";
      this.musicToggle.setAttribute("aria-pressed", String(this.audio.musicEnabled));
      this.musicToggle.textContent = this.audio.musicEnabled ? "ON" : "OFF";
      this.volumeControl.value = String(Math.round(this.audio.volume * 100));
      this.volumeValue.value = `${this.volumeControl.value}%`;
      this.volumeValue.textContent = `${this.volumeControl.value}%`;
      this.audioStatus.textContent = this.audio.available
        ? ""
        : "Web Audio is unavailable in this browser.";
    }

    handlePrimaryAction() {
      if (this.state === GAME_STATE.MAIN_MENU || this.state === GAME_STATE.PAUSED) {
        this.startOrResume();
      } else if (this.state === GAME_STATE.GAME_OVER) {
        this.restart();
      } else if (this.state === GAME_STATE.LEVEL_COMPLETED) {
        this.startNextLevel();
      } else if (this.state === GAME_STATE.VICTORY) {
        this.startLevel(0);
      }
    }

    handleNamedAction(action) {
      if (action === "resume") {
        if (this.state === GAME_STATE.PAUSED) {
          this.startOrResume();
        }
      } else if (action === "menu") {
        if (this.state === GAME_STATE.MAIN_MENU && this.menuView === "main") {
          return;
        }
        this.menuView = "main";
        this.menuHistory = [];
        this.notifications.clear();
        this.renderer.player.reset();
        this.setState(GAME_STATE.MAIN_MENU);
      } else if (action === "restart" || action === "replay") {
        if ([GAME_STATE.PAUSED, GAME_STATE.GAME_OVER, GAME_STATE.LEVEL_COMPLETED].includes(this.state)) {
          this.restart();
        }
      } else if (action === "play-again" && this.state === GAME_STATE.VICTORY) {
        this.startLevel(0);
      } else if (action === "next" && this.state === GAME_STATE.LEVEL_COMPLETED) {
        this.startNextLevel();
      }
    }

    startOrResume() {
      if (this.state === GAME_STATE.MAIN_MENU) {
        this.startLevel(0);
        return;
      }
      this.setState(GAME_STATE.PLAYING);
    }

    startLevel(index) {
      if (this.state === GAME_STATE.PLAYING || !this.levels.select(index)) {
        return false;
      }

      this.loadLevel(index, true);
      return true;
    }

    loadLevel(index, resetScore) {
      this.collisions.configureLevel(index);
      this.puzzles.configureLevel(index);
      this.timedHazards.configureLevel(index);
      this.configureEnemiesForLevel(index);
      this.collectibles.configureLevel(index);
      if (resetScore) {
        this.scoreManager.reset();
        this.totalElapsed = 0;
      }
      this.elapsed = 0;
      this.notifications.clear();
      this.hazardWarningMessage = "";
      this.hazardWarningTimer = 0;
      this.hazardWarningPriority = 0;
      const player = this.renderer.player;
      const level = this.levels.current;
      player.spawnX = Number.isFinite(level.spawnX) ? level.spawnX : 250;
      player.spawnY = Number.isFinite(level.spawnY) ? level.spawnY : 353;
      player.reset();
      this.collisions.resetContacts();
      this.menuHistory = [];
      this.introPending = index === 4;
      this.configureTutorial(index);
      this.audio.ensureContext();
      this.setState(GAME_STATE.PLAYING);
      this.notifications.add(`NEW OBJECTIVE! ${this.getCurrentObjective()}`, "#cbd2b8");
      if (index === 1) {
        this.showWarning("WARNING! DANGEROUS CROCODILES AHEAD!", 4.5, 1);
      }
    }

    startNextLevel() {
      if (this.state !== GAME_STATE.LEVEL_COMPLETED) {
        return false;
      }

      if (this.levels.advance()) {
        this.loadLevel(this.levels.currentIndex, false);
        return true;
      } else {
        this.setState(GAME_STATE.MAIN_MENU);
        return false;
      }
    }

    restart() {
      this.startLevel(this.levels.currentIndex);
    }

    completeLevel() {
      if (this.state !== GAME_STATE.PLAYING) {
        return false;
      }

      if (this.levels.currentIndex === this.levels.levels.length - 1) {
        this.levels.completeCampaign();
        this.awardLevelCompletion(this.levels.currentIndex);
        this.renderLevelOptions();
        this.setState(GAME_STATE.VICTORY);
      } else {
        this.levels.complete(this.levels.currentIndex);
        this.awardLevelCompletion(this.levels.currentIndex);
        this.renderLevelOptions();
        this.setState(GAME_STATE.LEVEL_COMPLETED);
      }
      return true;
    }

    endGame() {
      this.setState(GAME_STATE.GAME_OVER);
    }

    takePlayerDamage(amount) {
      if (this.state !== GAME_STATE.PLAYING) {
        return false;
      }

      const player = this.renderer.player;
      const damageApplied = player.takeDamage(amount);
      if (damageApplied && player.health === 0) {
        this.endGame();
      }
      return damageApplied;
    }

    configureEnemiesForLevel(levelIndex) {
      if (this.enemies) {
        this.enemies.forEach((enemy) => this.collisions.removeObject(enemy.id));
      }

      const enemyConfigs = LEVEL_ENEMY_CONFIGS[levelIndex] || [];
      this.boss = null;
      this.enemies = enemyConfigs.map((config) => {
        if (config.type === "forest-creature") {
          return new ForestCreature(config);
        }
        if (config.type === "swamp-guardian") {
          this.boss = new SwampGuardian(config);
          return this.boss;
        }
        return new Crocodile(config);
      });
      this.enemies.forEach((enemy) => enemy.register(this.collisions));
    }

    collectCollectible(item) {
      return this.collectibles.collect(item, this);
    }

    showWarning(message, duration = 2.4, priority = 0) {
      if (typeof message !== "string" || message.trim() === "") {
        throw new TypeError("A warning message must be a non-empty string.");
      }
      if (!Number.isFinite(duration) || duration <= 0) {
        throw new RangeError("A warning duration must be a positive number.");
      }
      if (!Number.isFinite(priority) || priority < 0) {
        throw new RangeError("Warning priority must be a non-negative number.");
      }
      if (this.hazardWarningTimer > 0 && priority < this.hazardWarningPriority) {
        return false;
      }

      this.hazardWarningMessage = message;
      this.hazardWarningTimer = duration;
      this.hazardWarningPriority = priority;
      return true;
    }

    handleCollision(object, player) {
      if (object.type === "normalHazard"
        || object.type === "strongHazard") {
        const damageApplied = this.takePlayerDamage(object.damage);
        if (damageApplied && object.warning) {
          this.showWarning(object.warning, 2.4, 3);
        }
        return damageApplied;
      }
      if (object.type === "collectible" && object.onContact) {
        return object.onContact(object, player, this) !== false;
      }
      return true;
    }

    healPlayer(amount) {
      return this.renderer.player.heal(amount);
    }

    setState(nextState) {
      if (!Object.values(GAME_STATE).includes(nextState)) {
        throw new Error(`Unknown game state: ${nextState}`);
      }
      this.input.clear();
      this.state = nextState;
      this.updateInterface();
    }

    configureTutorial(levelIndex) {
      this.tutorialSteps = levelIndex === 0
        ? LEVEL_ONE_TUTORIAL
        : levelIndex === 1
          ? LEVEL_TWO_BRIEFING
          : levelIndex === 2
            ? LEVEL_THREE_BRIEFING
            : levelIndex === 3
              ? LEVEL_FOUR_BRIEFING
              : levelIndex === 4
                ? LEVEL_FIVE_BRIEFING
            : [];
      this.tutorialIsBriefing = levelIndex >= 1 && levelIndex <= 4;
      this.tutorialActive = this.tutorialSteps.length > 0;
      this.tutorialStep = 0;
      if (this.tutorialActive) {
        this.renderTutorialStep();
      }
      this.updateTutorialVisibility();
    }

    renderTutorialStep() {
      const step = this.tutorialSteps[this.tutorialStep];
      this.tutorialCount.textContent = this.tutorialStep === 0
        ? "BRIEFING"
        : `FIELD NOTE ${this.tutorialStep} / ${this.tutorialSteps.length - 1}`;
      this.tutorialTitle.textContent = step.title;
      this.tutorialMessage.textContent = step.message;
      this.tutorialControls.textContent = step.controls;
      this.tutorialNextButton.textContent = this.tutorialIsBriefing
        ? "START EXPEDITION"
        : this.tutorialStep === this.tutorialSteps.length - 1
          ? "FINISH TUTORIAL"
          : "NEXT TIP";
      this.tutorialSkipButton.textContent = this.tutorialIsBriefing
        ? "DISMISS BRIEFING"
        : "SKIP TUTORIAL";
    }

    advanceTutorial() {
      if (!this.tutorialActive) {
        return;
      }

      if (this.tutorialStep === this.tutorialSteps.length - 1) {
        this.dismissTutorial();
        return;
      }

      this.tutorialStep += 1;
      this.renderTutorialStep();
    }

    dismissTutorial() {
      this.tutorialActive = false;
      this.introPending = false;
      this.updateTutorialVisibility();
    }

    updateTutorialVisibility() {
      if (this.tutorialPanel) {
        this.tutorialPanel.hidden = !this.tutorialActive || this.state !== GAME_STATE.PLAYING;
      }
    }

    updateInterface() {
      const level = this.levels.current;
      const scene = level.name === "Swamp Training"
        ? {
          eyebrow: "THE SOUTHERN MARSHES",
          titleLead: "Into the",
          titleEmphasis: "unknown.",
          coordinates: "SOUTHERN MARSHES"
        }
        : level.name === "Crocodile Territory"
          ? {
            eyebrow: "CROCODILE TERRITORY",
            titleLead: "Crocodile",
            titleEmphasis: "territory.",
            coordinates: "CROCODILE TERRITORY"
          }
          : level.name === "Poisonous Swamp"
            ? {
              eyebrow: "POISONOUS SWAMP",
              titleLead: "Into the",
              titleEmphasis: "toxic wilds.",
              coordinates: "POISONOUS SWAMP"
            }
            : level.name === "The Forgotten Forest"
              ? {
                eyebrow: "THE FORGOTTEN FOREST",
                titleLead: "The forest",
                titleEmphasis: "remembers.",
                coordinates: "THE FORGOTTEN FOREST"
              }
              : level.name === "Ultimate Survival"
                ? {
                  eyebrow: "THE FINAL SWAMP",
                  titleLead: "One last",
                  titleEmphasis: "escape.",
                  coordinates: "ULTIMATE SURVIVAL"
                }
            : {
            eyebrow: level.name.toUpperCase(),
            titleLead: "The wilds",
            titleEmphasis: "await.",
            coordinates: level.name.toUpperCase()
          };
      this.locationLabel.textContent = level.name.toUpperCase();
      this.sceneEyebrow.textContent = scene.eyebrow;
      this.sceneTitleLead.textContent = scene.titleLead;
      this.sceneTitleEmphasis.textContent = scene.titleEmphasis;
      this.chapterNumber.textContent = String(this.levels.number).padStart(2, "0");
      this.coordinatesLocation.textContent = scene.coordinates;
      this.statusLabel.textContent = this.state === GAME_STATE.PLAYING
        ? "EXPEDITION IN PROGRESS"
        : this.state === GAME_STATE.PAUSED
          ? "EXPEDITION PAUSED"
          : this.state === GAME_STATE.LEVEL_COMPLETED
            ? "AREA SECURED"
            : this.state === GAME_STATE.VICTORY
              ? "CAMPAIGN COMPLETE"
            : this.state === GAME_STATE.GAME_OVER
              ? "EXPEDITION ENDED"
              : this.state === GAME_STATE.LEVEL_SELECT
                ? "ROUTE SELECTION"
                : "EXPEDITION READY";

      const menuOpen = this.isMenuState;
      document.body.classList.toggle("menu-mode", menuOpen);
      this.mainMenu.hidden = !menuOpen;
      this.updateTutorialVisibility();

      if (menuOpen) {
        this.overlay.classList.add("is-hidden");
        this.overlay.setAttribute("aria-hidden", "true");
        this.updateMenuView();
        return;
      }

      const overlayCopy = {
        [GAME_STATE.PAUSED]: {
          kicker: "EXPEDITION PAUSED",
          title: "PAUSED",
          copy: "The marsh can wait. Regroup, then pick up where you left off.",
          button: "RESUME",
          action: null,
          secondary: "RESTART LEVEL",
          secondaryAction: "restart",
          tertiary: "MAIN MENU",
          tertiaryAction: "menu",
          hint: "<kbd>ENTER</kbd> TO RESUME <span>·</span> <kbd>ESC</kbd> TO RESUME"
        },
        [GAME_STATE.LEVEL_COMPLETED]: {
          kicker: `${this.levels.current.name.toUpperCase()} SECURED`,
          title: `LEVEL ${this.levels.number} <em>COMPLETED!</em>`,
          copy: `${this.levels.current.name}. ${this.getFinalSummaryText()}`,
          button: `CONTINUE TO LEVEL ${this.levels.number + 1}`,
          action: "next",
          secondary: `REPLAY LEVEL ${this.levels.number}`,
          secondaryAction: "replay",
          tertiary: "MAIN MENU",
          tertiaryAction: "menu",
          hint: "EXPEDITION PROGRESS SAVED"
        },
        [GAME_STATE.VICTORY]: {
          kicker: "CAMPAIGN COMPLETE",
          title: "CONGRATULATIONS!",
          copy: `YOU SURVIVED THE SWAMP! ALL 5 LEVELS COMPLETED! ${this.getFinalSummaryText()}`,
          button: "PLAY AGAIN",
          action: "play-again",
          secondary: "MAIN MENU",
          secondaryAction: "menu",
          hint: "ALL FIVE ROUTES CHARTED"
        },
        [GAME_STATE.GAME_OVER]: {
          kicker: "SURVIVAL FAILED!",
          title: "GAME OVER",
          copy: this.getFinalSummaryText(),
          button: "RESTART LEVEL",
          action: null,
          secondary: "MAIN MENU",
          secondaryAction: "menu",
          hint: "<kbd>ENTER</kbd> TO RESTART"
        }
      }[this.state];

      if (this.state === GAME_STATE.PLAYING) {
        this.overlay.classList.add("is-hidden");
        this.overlay.setAttribute("aria-hidden", "true");
        return;
      }
      if (!overlayCopy) {
        throw new Error(`No screen is configured for game state: ${this.state}`);
      }

      this.overlay.classList.remove("is-hidden");
      this.overlay.setAttribute("aria-hidden", "false");
      this.overlayKicker.textContent = overlayCopy.kicker;
      this.overlayTitle.innerHTML = overlayCopy.title;
      this.overlayCopy.textContent = overlayCopy.copy;
      this.overlayHint.innerHTML = overlayCopy.hint;
      this.overlayActions.replaceChildren();

      const primaryButton = document.createElement("button");
      primaryButton.className = "primary-button";
      primaryButton.type = "button";
      primaryButton.append(document.createTextNode(overlayCopy.button));
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";
      primaryButton.append(arrow);
      primaryButton.addEventListener("click", () => {
        this.audio.playUiSound();
        this.handlePrimaryAction();
      });
      this.overlayActions.append(primaryButton);

      if (overlayCopy.secondary) {
        const secondaryButton = document.createElement("button");
        secondaryButton.className = "secondary-button";
        secondaryButton.type = "button";
        secondaryButton.dataset.action = overlayCopy.secondaryAction;
        secondaryButton.textContent = overlayCopy.secondary;
        this.overlayActions.append(secondaryButton);
      }
      if (overlayCopy.tertiary) {
        const tertiaryButton = document.createElement("button");
        tertiaryButton.className = "secondary-button";
        tertiaryButton.type = "button";
        tertiaryButton.dataset.action = overlayCopy.tertiaryAction;
        tertiaryButton.textContent = overlayCopy.tertiary;
        this.overlayActions.append(tertiaryButton);
      }
    }
  }

  function initializeGame() {
    const canvas = document.getElementById("game-canvas");
    if (!(canvas instanceof HTMLCanvasElement)) {
      throw new Error("The game canvas could not be initialized.");
    }

    window.swampSurvivalGame = new SwampSurvivalGame();
  }

  window.addEventListener("DOMContentLoaded", initializeGame, { once: true });
})();
