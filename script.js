(() => {
  "use strict";

  const GAME_WIDTH = 1000;
  const GAME_HEIGHT = 600;
  const GAME_STATE = Object.freeze({
    MENU: "MENU",
    PLAYING: "PLAYING",
    PAUSED: "PAUSED",
    LEVEL_COMPLETE: "LEVEL_COMPLETE",
    GAME_OVER: "GAME_OVER"
  });

  const LEVELS = Object.freeze([
    { name: "Southern Marshes", available: true },
    { name: "Sunken Causeway", available: false },
    { name: "The Drowned Grove", available: false },
    { name: "Blackwater Fen", available: false },
    { name: "The Deep Wilds", available: false }
  ]);

  class LevelManager {
    constructor(levels) {
      this.levels = levels;
      this.currentIndex = 0;
      this.unlockedLevels = new Set(
        levels.reduce((unlocked, level, index) => {
          if (level.available) {
            unlocked.push(index);
          }
          return unlocked;
        }, [])
      );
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

    unlock(index) {
      if (!Number.isInteger(index) || index < 0 || index >= this.levels.length) {
        return false;
      }

      this.unlockedLevels.add(index);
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
      const handledKeys = ["enter", " ", "escape", "arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d", "shift"];
      const targetIsControl = event.target instanceof HTMLElement
        && Boolean(event.target.closest("button, a, input, select, textarea"));
      if (handledKeys.includes(key) && (!targetIsControl || key === "escape")) {
        event.preventDefault();
      }

      if (event.repeat) {
        return;
      }

      this.keysDown.add(key);
      if (key === "enter" || key === " ") {
        if (!targetIsControl) {
          this.onAction("confirm");
        }
      } else if (key === "escape") {
        this.onAction("escape");
      }
    }

    handleKeyUp(event) {
      this.keysDown.delete(event.key.toLowerCase());
    }

    handleBlur() {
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

  class SwampRenderer {
    constructor(context) {
      this.context = context;
      this.trees = [
        { x: 70, y: 30, scale: 1.25, tone: 0 },
        { x: 260, y: 2, scale: 0.8, tone: 1 },
        { x: 470, y: -7, scale: 0.95, tone: 2 },
        { x: 730, y: 5, scale: 0.84, tone: 1 },
        { x: 950, y: 16, scale: 1.3, tone: 0 },
        { x: -18, y: 210, scale: 1.15, tone: 1 },
        { x: 1020, y: 220, scale: 1.2, tone: 2 },
        { x: 150, y: 532, scale: 1.18, tone: 0 },
        { x: 850, y: 535, scale: 1.25, tone: 1 }
      ];
      this.fireflies = [
        { x: 118, y: 193, phase: 0.3 },
        { x: 816, y: 163, phase: 1.7 },
        { x: 643, y: 407, phase: 3.1 },
        { x: 367, y: 136, phase: 4.3 },
        { x: 899, y: 359, phase: 5.2 },
        { x: 246, y: 420, phase: 2.2 }
      ];
    }

    draw(time, game) {
      const ctx = this.context;
      ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
      this.drawSky(ctx);
      this.drawDistantTrees(ctx);
      this.drawWater(ctx, time);
      this.drawMudPath(ctx);
      this.drawReeds(ctx);
      this.drawTrees(ctx);
      this.drawFog(ctx, time);
      this.drawPlayer(ctx);
      this.drawFireflies(ctx, time);

      if (game.state !== GAME_STATE.MENU) {
        this.drawHud(ctx, game);
      }
    }

    drawSky(ctx) {
      const gradient = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
      gradient.addColorStop(0, "#354936");
      gradient.addColorStop(0.42, "#43543b");
      gradient.addColorStop(1, "#263628");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      const haze = ctx.createRadialGradient(500, 254, 10, 500, 254, 500);
      haze.addColorStop(0, "rgba(187, 191, 131, 0.22)");
      haze.addColorStop(1, "rgba(187, 191, 131, 0)");
      ctx.fillStyle = haze;
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    }

    drawDistantTrees(ctx) {
      ctx.save();
      ctx.fillStyle = "rgba(20, 36, 27, 0.45)";
      for (let x = -30; x < GAME_WIDTH + 40; x += 44) {
        const height = 88 + ((x * 17) % 39 + 39) % 39;
        ctx.fillRect(x, 92 - height * 0.18, 8, height);
        ctx.beginPath();
        ctx.ellipse(x + 4, 97 - height * 0.18, 31, height * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawFog(ctx, time) {
      ctx.save();
      for (let i = 0; i < 3; i += 1) {
        const x = ((time * (7 + i * 2) + i * 390) % 1380) - 190;
        const y = 235 + i * 93 + Math.sin(time * 0.18 + i) * 13;
        const fog = ctx.createRadialGradient(x, y, 4, x, y, 205);
        fog.addColorStop(0, "rgba(186, 197, 154, 0.07)");
        fog.addColorStop(1, "rgba(186, 197, 154, 0)");
        ctx.fillStyle = fog;
        ctx.fillRect(x - 205, y - 70, 410, 140);
      }
      ctx.restore();
    }

    drawWater(ctx, time) {
      ctx.save();
      ctx.fillStyle = "#263b38";
      ctx.beginPath();
      ctx.moveTo(0, 159);
      ctx.bezierCurveTo(172, 190, 219, 141, 363, 182);
      ctx.bezierCurveTo(488, 218, 530, 326, 667, 306);
      ctx.bezierCurveTo(804, 285, 880, 230, 1000, 276);
      ctx.lineTo(1000, 365);
      ctx.bezierCurveTo(859, 326, 788, 385, 654, 377);
      ctx.bezierCurveTo(524, 369, 461, 268, 340, 251);
      ctx.bezierCurveTo(212, 233, 142, 288, 0, 245);
      ctx.closePath();
      ctx.fill();

      const waterGlow = ctx.createLinearGradient(0, 155, 0, 380);
      waterGlow.addColorStop(0, "rgba(110, 142, 117, 0.15)");
      waterGlow.addColorStop(1, "rgba(22, 38, 35, 0.06)");
      ctx.fillStyle = waterGlow;
      ctx.fill();

      ctx.strokeStyle = "rgba(159, 179, 146, 0.16)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 10; i += 1) {
        const x = (i * 131 + time * (8 + (i % 3) * 2)) % 1050 - 20;
        const y = 188 + (i * 37) % 164;
        ctx.beginPath();
        ctx.ellipse(x, y, 16 + (i % 4) * 5, 2.5, -0.08, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawMudPath(ctx) {
      const pathGradient = ctx.createLinearGradient(0, 230, 0, 600);
      pathGradient.addColorStop(0, "#655a3d");
      pathGradient.addColorStop(0.55, "#786644");
      pathGradient.addColorStop(1, "#514a33");
      ctx.fillStyle = pathGradient;
      ctx.beginPath();
      ctx.moveTo(362, 220);
      ctx.bezierCurveTo(438, 215, 506, 230, 555, 274);
      ctx.bezierCurveTo(627, 338, 507, 390, 548, 447);
      ctx.bezierCurveTo(590, 505, 730, 510, 785, 600);
      ctx.lineTo(223, 600);
      ctx.bezierCurveTo(284, 514, 400, 490, 412, 430);
      ctx.bezierCurveTo(426, 363, 340, 327, 362, 220);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(194, 169, 105, 0.2)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(390, 252);
      ctx.bezierCurveTo(464, 274, 480, 313, 464, 355);
      ctx.bezierCurveTo(438, 419, 455, 481, 333, 561);
      ctx.stroke();

      ctx.fillStyle = "rgba(32, 46, 34, 0.42)";
      this.drawMuddyPatch(ctx, 324, 348, 36, 12, -0.3);
      this.drawMuddyPatch(ctx, 605, 473, 48, 14, 0.12);
      this.drawMuddyPatch(ctx, 443, 533, 25, 9, -0.15);
    }

    drawMuddyPatch(ctx, x, y, rx, ry, rotation) {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
      ctx.fill();
    }

    drawReeds(ctx) {
      const banks = [
        { x: 40, y: 270, count: 13, spread: 150 },
        { x: 809, y: 284, count: 15, spread: 170 },
        { x: 45, y: 423, count: 12, spread: 122 },
        { x: 902, y: 436, count: 12, spread: 126 }
      ];
      ctx.save();
      banks.forEach((bank, bankIndex) => {
        for (let i = 0; i < bank.count; i += 1) {
          const x = bank.x + i * (bank.spread / bank.count);
          const y = bank.y + ((i * 13 + bankIndex * 7) % 25);
          const height = 22 + ((i * 19 + bankIndex * 11) % 31);
          ctx.strokeStyle = i % 3 === 0 ? "#788958" : "#596d49";
          ctx.lineWidth = i % 4 === 0 ? 3 : 2;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(x + ((i % 2) ? 7 : -7), y - height * 0.6, x + ((i % 2) ? 5 : -5), y - height);
          ctx.stroke();
          if (i % 3 === 0) {
            ctx.fillStyle = "#8b794a";
            ctx.fillRect(x + (i % 2 ? 3 : -7), y - height - 7, 5, 9);
          }
        }
      });
      ctx.restore();
    }

    drawTrees(ctx) {
      const tones = [
        ["#17291f", "#263a27", "#3b4d2d"],
        ["#1d3024", "#30442a", "#485735"],
        ["#1b2e28", "#2c4130", "#3c5033"]
      ];
      this.trees.forEach((tree) => {
        const palette = tones[tree.tone];
        const trunkHeight = 178 * tree.scale;
        const trunkWidth = 25 * tree.scale;
        ctx.save();
        ctx.translate(tree.x, tree.y);
        ctx.fillStyle = palette[0];
        ctx.beginPath();
        ctx.moveTo(-trunkWidth * 0.45, trunkHeight);
        ctx.lineTo(-trunkWidth * 0.27, -trunkHeight * 0.42);
        ctx.lineTo(trunkWidth * 0.22, -trunkHeight * 0.37);
        ctx.lineTo(trunkWidth * 0.52, trunkHeight);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = palette[1];
        ctx.lineWidth = 8 * tree.scale;
        ctx.beginPath();
        ctx.moveTo(0, trunkHeight * 0.7);
        ctx.lineTo(-39 * tree.scale, trunkHeight * 0.28);
        ctx.moveTo(5 * tree.scale, trunkHeight * 0.49);
        ctx.lineTo(42 * tree.scale, trunkHeight * 0.14);
        ctx.stroke();

        ctx.fillStyle = palette[2];
        ctx.beginPath();
        ctx.ellipse(-31 * tree.scale, -trunkHeight * 0.3, 73 * tree.scale, 41 * tree.scale, -0.12, 0, Math.PI * 2);
        ctx.ellipse(31 * tree.scale, -trunkHeight * 0.38, 74 * tree.scale, 43 * tree.scale, 0.1, 0, Math.PI * 2);
        ctx.ellipse(0, -trunkHeight * 0.56, 68 * tree.scale, 38 * tree.scale, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(137, 151, 81, 0.28)";
        ctx.beginPath();
        ctx.ellipse(-14 * tree.scale, -trunkHeight * 0.43, 37 * tree.scale, 13 * tree.scale, -0.2, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    drawPlayer(ctx) {
      ctx.save();
      ctx.translate(499, 413);
      ctx.fillStyle = "rgba(18, 24, 17, 0.4)";
      ctx.beginPath();
      ctx.ellipse(1, 19, 14, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#263a2d";
      ctx.beginPath();
      ctx.ellipse(0, 3, 9, 13, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#b39d6f";
      ctx.beginPath();
      ctx.arc(0, -12, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#c1ad79";
      ctx.beginPath();
      ctx.ellipse(0, -18, 10, 3, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-8, -20, 16, 2);

      ctx.strokeStyle = "rgba(224, 210, 158, 0.7)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(8, -3);
      ctx.lineTo(13, 13);
      ctx.stroke();
      ctx.restore();
    }

    drawFireflies(ctx, time) {
      this.fireflies.forEach((fly) => {
        const pulse = (Math.sin(time * 2 + fly.phase) + 1) / 2;
        const radius = 1.3 + pulse * 1.3;
        ctx.fillStyle = `rgba(218, 226, 145, ${0.34 + pulse * 0.45})`;
        ctx.beginPath();
        ctx.arc(fly.x, fly.y + Math.sin(time + fly.phase) * 4, radius, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    drawHud(ctx, game) {
      ctx.save();
      ctx.fillStyle = "rgba(12, 20, 15, 0.76)";
      ctx.fillRect(18, 16, 321, 54);
      ctx.strokeStyle = "rgba(221, 231, 202, 0.17)";
      ctx.strokeRect(18.5, 16.5, 320, 53);

      this.drawBar(ctx, 32, 37, "HEALTH", game.health, "#bb7665");
      this.drawBar(ctx, 157, 37, "STAMINA", game.stamina, "#b0c079");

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

      ctx.fillStyle = "rgba(12, 20, 15, 0.72)";
      ctx.fillRect(18, 83, 163, 28);
      ctx.font = "9px 'DM Mono', Consolas, monospace";
      ctx.fillStyle = "#a9b49f";
      ctx.fillText(`LEVEL  ${String(game.levels.number).padStart(2, "0")} / 05`, 31, 101);
      ctx.restore();
    }

    drawBar(ctx, x, y, label, value, color) {
      ctx.font = "9px 'DM Mono', Consolas, monospace";
      ctx.fillStyle = "#a9b49f";
      ctx.fillText(label, x, y);
      ctx.fillStyle = "#e0e5d6";
      ctx.fillText(`${Math.round(value)}%`, x + 84, y);
      ctx.fillStyle = "rgba(225, 232, 213, 0.16)";
      ctx.fillRect(x, y + 8, 101, 5);
      ctx.fillStyle = color;
      ctx.fillRect(x, y + 8, 101 * Math.max(0, Math.min(1, value / 100)), 5);
    }

    formatTime(seconds) {
      const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
      const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
      return `${minutes}:${remainingSeconds}`;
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
      this.mainMenu = document.getElementById("main-menu");
      this.levelList = document.getElementById("level-list");
      this.soundToggle = document.getElementById("sound-toggle");
      this.musicToggle = document.getElementById("music-toggle");
      this.volumeControl = document.getElementById("volume-control");
      this.volumeValue = document.getElementById("volume-value");
      this.audioStatus = document.getElementById("audio-status");

      this.levels = new LevelManager(LEVELS);
      this.renderer = new SwampRenderer(this.context);
      this.audio = new AudioManager();
      this.state = GAME_STATE.MENU;
      this.menuView = "main";
      this.menuHistory = [];
      this.health = 100;
      this.stamina = 100;
      this.score = 0;
      this.elapsed = 0;
      this.lastFrameTime = 0;

      this.input = new InputController((action) => this.handleInput(action));
      this.mainMenu.addEventListener("click", (event) => this.handleMenuClick(event));
      this.mainMenu.addEventListener("input", (event) => this.handleMenuInput(event));
      this.overlayActions.addEventListener("click", (event) => {
        const button = event.target.closest("[data-action]");
        if (button) {
          this.audio.playUiSound();
          this.handleNamedAction(button.dataset.action);
        }
      });

      this.renderLevelOptions();
      this.updateSettingsInterface();
      this.updateInterface();
      requestAnimationFrame((time) => this.gameLoop(time));
    }

    gameLoop(time) {
      const deltaTime = this.lastFrameTime ? Math.min((time - this.lastFrameTime) / 1000, 0.1) : 0;
      this.lastFrameTime = time;

      if (this.state === GAME_STATE.PLAYING) {
        this.elapsed += deltaTime;
      }

      this.renderer.draw(time / 1000, this);
      requestAnimationFrame((nextTime) => this.gameLoop(nextTime));
    }

    handleInput(action) {
      if (action === "confirm") {
        if (this.state === GAME_STATE.MENU && this.menuView === "main") {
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
        } else if (this.state === GAME_STATE.MENU && this.menuView !== "main") {
          this.backToPreviousMenu();
        }
      }
    }

    handleMenuClick(event) {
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
      this.updateMenuView();
    }

    backToPreviousMenu() {
      this.menuView = this.menuHistory.pop() || "main";
      this.updateMenuView();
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
      this.levels.levels.forEach((level, index) => {
        const unlocked = this.levels.isUnlocked(index);
        const card = document.createElement("button");
        card.className = `level-card${unlocked ? "" : " is-locked"}`;
        card.type = "button";
        card.dataset.levelIndex = String(index);
        card.disabled = !unlocked;
        card.setAttribute("aria-label", `Level ${index + 1}: ${level.name}${unlocked ? ", unlocked" : ", locked"}`);

        const number = document.createElement("span");
        number.className = "level-number";
        number.textContent = `0${index + 1}`;
        const name = document.createElement("span");
        name.className = "level-name";
        name.textContent = level.name;
        const status = document.createElement("span");
        status.className = "level-status";
        status.textContent = unlocked ? "UNLOCKED" : "LOCKED";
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
      if (this.state === GAME_STATE.MENU || this.state === GAME_STATE.PAUSED) {
        this.startOrResume();
      } else if (this.state === GAME_STATE.GAME_OVER) {
        this.restart();
      } else if (this.state === GAME_STATE.LEVEL_COMPLETE) {
        this.startNextLevel();
      }
    }

    handleNamedAction(action) {
      if (action === "resume") {
        this.startOrResume();
      } else if (action === "menu") {
        this.menuView = "main";
        this.menuHistory = [];
        this.setState(GAME_STATE.MENU);
      } else if (action === "restart") {
        this.restart();
      } else if (action === "next") {
        this.startNextLevel();
      }
    }

    startOrResume() {
      if (this.state === GAME_STATE.MENU) {
        this.startLevel(0);
        return;
      }
      this.setState(GAME_STATE.PLAYING);
    }

    startLevel(index) {
      if (!this.levels.select(index)) {
        return;
      }

      this.health = 100;
      this.stamina = 100;
      this.score = 0;
      this.elapsed = 0;
      this.menuHistory = [];
      this.audio.ensureContext();
      this.setState(GAME_STATE.PLAYING);
    }

    startNextLevel() {
      if (this.levels.advance()) {
        this.setState(GAME_STATE.PLAYING);
      } else {
        this.setState(GAME_STATE.MENU);
      }
    }

    restart() {
      this.levels.reset();
      this.startLevel(0);
    }

    completeLevel() {
      this.setState(GAME_STATE.LEVEL_COMPLETE);
    }

    endGame() {
      this.setState(GAME_STATE.GAME_OVER);
    }

    setState(nextState) {
      if (!Object.values(GAME_STATE).includes(nextState)) {
        throw new Error(`Unknown game state: ${nextState}`);
      }
      this.state = nextState;
      this.updateInterface();
    }

    updateInterface() {
      const level = this.levels.current;
      this.locationLabel.textContent = level.name.toUpperCase();
      this.statusLabel.textContent = this.state === GAME_STATE.PLAYING
        ? "EXPEDITION IN PROGRESS"
        : this.state === GAME_STATE.PAUSED
          ? "EXPEDITION PAUSED"
          : this.state === GAME_STATE.LEVEL_COMPLETE
            ? "AREA SECURED"
            : this.state === GAME_STATE.GAME_OVER
              ? "EXPEDITION ENDED"
              : "EXPEDITION READY";

      const menuOpen = this.state === GAME_STATE.MENU;
      document.body.classList.toggle("menu-mode", menuOpen);
      this.mainMenu.hidden = !menuOpen;

      if (menuOpen) {
        this.overlay.classList.add("is-hidden");
        this.overlay.setAttribute("aria-hidden", "true");
        this.updateMenuView();
        return;
      }

      const overlayCopy = {
        [GAME_STATE.PAUSED]: {
          kicker: "TAKE A BREATHER",
          title: "Expedition <em>paused.</em>",
          copy: "The marsh can wait. Regroup, then pick up where you left off.",
          button: "Resume expedition",
          action: null,
          secondary: "Return to title",
          secondaryAction: "menu",
          hint: "<kbd>ENTER</kbd> TO RESUME <span>·</span> <kbd>ESC</kbd> TO CONTINUE"
        },
        [GAME_STATE.LEVEL_COMPLETE]: {
          kicker: "AREA SECURED",
          title: "A step <em>forward.</em>",
          copy: "You made it through this stretch of the marsh. Catch your breath before the next leg.",
          button: "Continue",
          action: "next",
          secondary: "Return to title",
          secondaryAction: "menu",
          hint: "EXPEDITION PROGRESS SAVED"
        },
        [GAME_STATE.GAME_OVER]: {
          kicker: "EXPEDITION ENDED",
          title: "The swamp <em>prevails.</em>",
          copy: "Every expedition teaches you something. Gather your gear and try again.",
          button: "Try again",
          action: null,
          secondary: "Return to title",
          secondaryAction: "menu",
          hint: "<kbd>ENTER</kbd> TO RESTART"
        }
      }[this.state];

      if (this.state === GAME_STATE.PLAYING) {
        this.overlay.classList.add("is-hidden");
        this.overlay.setAttribute("aria-hidden", "true");
        return;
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
    }
  }

  function initializeGame() {
    const canvas = document.getElementById("game-canvas");
    if (!(canvas instanceof HTMLCanvasElement)) {
      throw new Error("The game canvas could not be initialized.");
    }

    new SwampSurvivalGame();
  }

  window.addEventListener("DOMContentLoaded", initializeGame, { once: true });
})();
