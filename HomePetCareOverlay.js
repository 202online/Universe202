/**
 * Universe #202 — 2.5D Home Pet Care & 5-8s Skill Mini-Game Overlay
 * Connects directly to PetCareAndSitterEngine when pressing [E] inside a home.
 */
import { SPECIES_CONFIG, RARITY_CONFIG, PET_XP_TABLE } from "./PetCareAndSitterSystem.js";

export class HomePetCareOverlay {
  constructor(petEngine) {
    this.engine = petEngine;
    this.game = petEngine.game;
    this.activeMode = "overview"; // "overview" | "feeding" | "playing"
    this.activeIndex = 0;
    this.isClientVisit = false;
    this.statusBanner = "";
    this.activeTimer = null;
  }

  getPetsList() {
    return this.game.petSystem.pets || [];
  }

  getCurrentPet() {
    const pets = this.getPetsList();
    if (this.activeIndex >= pets.length) this.activeIndex = 0;
    return pets[this.activeIndex];
  }

  nextPet(rerender) {
    const pets = this.getPetsList();
    if (!pets.length) return;
    this.activeMode = "overview";
    this.activeIndex = (this.activeIndex + 1) % pets.length;
    rerender();
  }

  prevPet(rerender) {
    const pets = this.getPetsList();
    if (!pets.length) return;
    this.activeMode = "overview";
    this.activeIndex = (this.activeIndex - 1 + pets.length) % pets.length;
    rerender();
  }

  advanceToNextUnfinished(rerender) {
    const pets = this.getPetsList();
    const nextIdx = pets.findIndex((p, idx) => idx > this.activeIndex && (!p.fedToday || !p.playedToday));
    const wrapIdx = nextIdx !== -1 ? nextIdx : pets.findIndex(p => !p.fedToday || !p.playedToday);

    setTimeout(() => {
      this.activeMode = "overview";
      if (wrapIdx !== -1) {
        this.activeIndex = wrapIdx;
        this.statusBanner = "✨ Auto-advanced to next pet!";
      } else {
        this.statusBanner = "🎉 All pets in the home are cared for today!";
      }
      rerender();
    }, 500); // 0.5-second Smart Auto-Advance
  }
  renderHTML() {
    if (!this.game.isInsideHome && !this.isClientVisit) {
      return `
        <div style="padding:18px; background:#141923; border:1px solid #2d3748; border-radius:14px; color:#fff; text-align:center; font-family:sans-serif;">
          <div style="font-size:16px; font-weight:700;">🏠 Enter Your 2.5D Home [E]</div>
          <div style="font-size:12px; color:#94a3b8; margin-top:4px;">Feeding, 5–8s skill mini-games, and habitat upgrades can only be done inside a home.</div>
        </div>
      `;
    }

    const pet = this.getCurrentPet();
    if (!pet) return "";
    const spec = SPECIES_CONFIG[pet.species];
    const rarity = RARITY_CONFIG[pet.rarity] || RARITY_CONFIG.common;
    const nextXP = PET_XP_TABLE[Math.min(19, pet.level)] || 20000;
    const upgradeCost = pet.gearTier * 120;
    const canUpgrade = !this.isClientVisit && pet.gearTier < pet.level;

    let stageHTML = "";
    if (this.activeMode === "overview") {
      stageHTML = `
        <div style="padding:18px; background:#1a202c; border-radius:12px; text-align:center; border:1px solid ${rarity.border};">
          <div style="font-size:52px;">${spec.icon}</div>
          <div style="font-size:13px; color:#cbd5e1; margin-top:6px;">
            Hunger: <b style="color:#f6ad55;">${pet.hunger}%</b> •
            Bond: <b style="color:#f687b3;">${pet.bond}%</b> •
            Habitat: <b style="color:#63b3ed;">${pet.habitat}%</b>
          </div>
          <div style="font-size:11px; color:#94a3b8; margin-top:4px;">
            Gear Tier ${pet.gearTier}/${pet.level} • ${pet.fedToday && pet.playedToday ? "✔ Daily Routine Complete" : "Ready for Daily Care"}
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin-top:12px;">
          <button data-home-action="start-feed" ${pet.fedToday ? "disabled" : ""} style="padding:11px; border-radius:10px; border:none; font-weight:700; cursor:pointer; background:${pet.fedToday ? "#2d3748" : "#3182ce"}; color:#fff;">
            ${pet.fedToday ? "✔ Fed Today" : "🍖 Feed (Timing)"}
          </button>
          <button data-home-action="start-play" ${pet.playedToday ? "disabled" : ""} style="padding:11px; border-radius:10px; border:none; font-weight:700; cursor:pointer; background:${pet.playedToday ? "#2d3748" : "#38a169"}; color:#fff;">
            ${pet.playedToday ? "✔ Played Today" : `🎮 ${spec.miniGame}`}
          </button>
          <button data-home-action="upgrade-gear" data-cost="${upgradeCost}" ${!canUpgrade ? "disabled" : ""} style="padding:11px; border-radius:10px; border:none; font-weight:700; cursor:pointer; background:${canUpgrade ? "#805ad5" : "#2d3748"}; color:#fff;">
            ${this.isClientVisit ? "🔒 Client Gear" : canUpgrade ? `✨ Upgrade ($${upgradeCost})` : `Maxed for Lvl ${pet.level}`}
          </button>
        </div>
      `;
    } else if (this.activeMode === "feeding") {
      stageHTML = this.renderFeedingMiniGameHTML(pet, spec);
    } else if (this.activeMode === "playing") {
      stageHTML = this.renderSpeciesMiniGameHTML(pet, spec);
    }

    return `
      <div id="u202-home-care-overlay" style="width:100%; max-width:560px; margin:0 auto; background:#141923; border:1px solid #334155; border-radius:16px; padding:16px; color:#fff; font-family:sans-serif;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <button data-home-action="prev-pet" style="padding:6px 12px; border-radius:8px; background:#2d3748; color:#fff; border:none; cursor:pointer;">◀ Prev Pet</button>
          <div style="text-align:center;">
            <div style="font-size:16px; font-weight:700;">${spec.icon} ${pet.name} <span style="font-size:11px; color:${rarity.color};">(${rarity.label})</span></div>
            <div style="font-size:11px; color:#94a3b8;">Pet ${this.activeIndex + 1}/${this.getPetsList().length} • Lvl ${pet.level}/20 (${Math.floor(pet.xp)}/${nextXP} XP)</div>
          </div>
          <button data-home-action="next-pet" style="padding:6px 12px; border-radius:8px; background:#2d3748; color:#fff; border:none; cursor:pointer;">Next Pet ▶</button>
        </div>

        ${this.statusBanner ? `<div style="margin-bottom:10px; padding:6px 10px; border-radius:8px; background:#1e293b; color:#68d391; font-size:12px; text-align:center;">${this.statusBanner}</div>` : ""}
        ${stageHTML}
      </div>
    `;
  }
  renderFeedingMiniGameHTML(pet, spec) {
    return `
      <div style="padding:16px; background:#1a202c; border-radius:12px; text-align:center;">
        <div style="font-size:13px; font-weight:700; color:#f6ad55;">🍖 Favorite Meal Timing Ring</div>
        <div style="font-size:11px; color:#cbd5e1; margin-top:3px;">Tap <b>DROP TREAT</b> when the pulsing bar enters the green sweet spot (40%–65%)!</div>

        <div style="position:relative; height:24px; background:#2d3748; border-radius:999px; margin:16px 0; overflow:hidden;">
          <div style="position:absolute; left:40%; width:25%; height:100%; background:rgba(72,187,120,0.45); border-left:2px solid #48bb78; border-right:2px solid #48bb78;"></div>
          <div id="u202-feed-cursor" style="position:absolute; left:0%; width:10px; height:100%; background:#fbbf24; border-radius:4px;"></div>
        </div>

        <button data-home-action="submit-feed" style="width:100%; padding:11px; border-radius:10px; background:#ed8936; color:#fff; font-weight:700; border:none; cursor:pointer;">
          🎯 DROP TREAT NOW
        </button>
      </div>
    `;
  }

  renderSpeciesMiniGameHTML(pet, spec) {
    const prompts = {
      dog:   "Hold inside the moving Belly Rub sweet spot! Tap S-Rank when aligned.",
      cat:   "Guide the Laser Dot through all 3 hoops before the pounce!",
      bird:  "Repeat the 4-note Whistle Tempo sequence in rhythm!",
      snake: "Lock both Heat & Mist gauges inside the center gold band!",
      fish:  "Pop the 5 rising bubbles in ascending size order!"
    };

    return `
      <div style="padding:16px; background:#1a202c; border-radius:12px; text-align:center;">
        <div style="font-size:14px; font-weight:700; color:#68d391;">🎮 ${spec.miniGame} (5s Skill Challenge)</div>
        <div style="font-size:11px; color:#cbd5e1; margin-top:4px;">${prompts[pet.species]}</div>

        <div style="position:relative; height:28px; background:#2d3748; border-radius:10px; margin:16px 0; overflow:hidden;">
          <div style="position:absolute; left:44%; width:12%; height:100%; background:rgba(251,191,36,0.5); border-left:2px solid #fbbf24; border-right:2px solid #fbbf24;"></div>
          <div style="position:absolute; left:32%; width:36%; height:100%; background:rgba(72,187,120,0.25);"></div>
          <div id="u202-skill-cursor" style="position:absolute; left:0%; width:12px; height:100%; background:#63b3ed; border-radius:4px;"></div>
        </div>

        <button data-home-action="submit-play" style="width:100%; padding:11px; border-radius:10px; background:#38a169; color:#fff; font-weight:700; border:none; cursor:pointer;">
          ⚡ LOCK SKILL TIMING
        </button>
      </div>
    `;
  }
  startCursorAnimation(elementId, speedMs = 14) {
    if (this.activeTimer) clearInterval(this.activeTimer);
    let pos = 0;
    let dir = 1;
    this.currentCursorPos = 0;

    this.activeTimer = setInterval(() => {
      const el = document.getElementById(elementId);
      if (!el) {
        clearInterval(this.activeTimer);
        return;
      }
      pos += dir * 2.2;
      if (pos >= 96) { pos = 96; dir = -1; }
      if (pos <= 0)  { pos = 0;  dir = 1; }
      this.currentCursorPos = pos;
      el.style.left = `${pos}%`;
    }, speedMs);
  }

  stopCursorAnimation() {
    if (this.activeTimer) {
      clearInterval(this.activeTimer);
      this.activeTimer = null;
    }
  }

  evaluateSkillRank(pos) {
    // Center gold zone (44% - 56%) = S-Rank | Green zone (32% - 68%) = A-Rank | Outer = B-Rank
    if (pos >= 44 && pos <= 56) return "S";
    if (pos >= 32 && pos <= 68) return "A";
    return "B";
  }
  mountHomeOverlay(containerEl, options = {}) {
    this.isClientVisit = Boolean(options.isClientVisit);

    const rerender = () => {
      this.stopCursorAnimation();
      containerEl.innerHTML = this.renderHTML();

      if (this.activeMode === "feeding") {
        this.startCursorAnimation("u202-feed-cursor", 16);
      } else if (this.activeMode === "playing") {
        // Companionship Level 75+ slows cursor slightly for an early visual/timing edge
        const compLvl = this.game.skills?.companionship?.level || 1;
        this.startCursorAnimation("u202-skill-cursor", compLvl >= 75 ? 18 : 13);
      }
    };

    rerender();

    containerEl.onclick = (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      const action = btn.dataset.homeAction;
      const pet = this.getCurrentPet();
      if (!pet) return;

      if (action === "prev-pet") {
        this.statusBanner = "";
        this.prevPet(rerender);
      } else if (action === "next-pet") {
        this.statusBanner = "";
        this.nextPet(rerender);
      } else if (action === "start-feed") {
        this.activeMode = "feeding";
        rerender();
      } else if (action === "submit-feed") {
        const hitTiming = this.currentCursorPos >= 40 && this.currentCursorPos <= 65;
        const res = this.engine.feedPet(pet.id, hitTiming, this.isClientVisit);
        this.activeMode = "overview";
        this.statusBanner = res.ok
          ? `${hitTiming ? "🌟 Favorite Meal Hit!" : "🍖 Fed!"} (+${res.earnedXP} XP)`
          : res.reason;
        rerender();
        if (res.ok && res.autoAdvance) this.advanceToNextUnfinished(rerender);
      } else if (action === "start-play") {
        this.activeMode = "playing";
        rerender();
      } else if (action === "submit-play") {
        const rank = this.evaluateSkillRank(this.currentCursorPos);
        const res = this.engine.playMiniGame(pet.id, rank, this.isClientVisit);
        this.activeMode = "overview";
        this.statusBanner = res.ok
          ? `🏆 ${rank}-Rank Play! (+${res.earnedXP} XP)`
          : res.reason;
        rerender();
        if (res.ok && res.autoAdvance) this.advanceToNextUnfinished(rerender);
      } else if (action === "upgrade-gear") {
        const cost = Number(btn.dataset.cost || 120);
        const res = this.engine.upgradePetGear(pet.id, cost);
        this.statusBanner = res.ok
          ? `✨ Upgraded to Gear Tier ${res.newTier}! Habitat: ${res.habitat}%`
          : res.reason;
        rerender();
      }
    };
  }
}
