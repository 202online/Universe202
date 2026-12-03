// Universe202/Core/SkillsManager.js
// UNIFIED PROGRESSIVE LEVELING ENGINE FOR UNIVERSE #202 (LV 1 TO LV 100 @ 100,000 XP CAP)
// FAST EARLY LEVELS, STEEP LATE LEVELS — SHARED ACROSS SKILLS, PETS, CIVIC, RPG & BANKING

export const MAX_SKILL_XP = 100000;
export const MAX_SKILL_LEVEL = 100;

export const SKILL_CATEGORIES = {
  trade: {
    label: 'Physical Trade & Labor',
    skills: new Array(
      'carpentry', 'electrical', 'plumbing', 'hvac', 'welding', 'masonry',
      'auto_mechanic', 'landscaping', 'commercial_driving', 'line_work',
      'culinary_prep', 'sanitation_logistics'
    )
   },
  civic: {
    label: 'Civic & Community',
    skills: []
  },
  sports: {

    label: 'Athletics & Gridlock',
    skills: new Array('basketball_33', 'mma_combat', 'gridlock_driving', 'skate_bmx', 'track_stamina')
  },
  arcade: {
    label: 'Arcade & ZIMU Duelist',
    skills: new Array('flux_point_zimu', 'cabinet_reflex', 'rpg_elemental')
  }
};

export class SkillsManager {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
    this.state.skills = this.state.skills || {};
  }

  // Quadratic curve: fast early levels, steep late levels up to 100,000 XP = Lv 100
  static xpForLevel(level, maxLevel = MAX_SKILL_LEVEL, maxXp = MAX_SKILL_XP) {
    const clampedLv = Math.max(1, Math.min(maxLevel, Math.floor(level)));
    if (clampedLv <= 1) return 0;
    const ratio = (clampedLv - 1) / (maxLevel - 1);
    return Math.round(maxXp * ratio * ratio);
  }

  static levelFromXp(xp, maxLevel = MAX_SKILL_LEVEL, maxXp = MAX_SKILL_XP) {
    const clampedXp = Math.max(0, Math.min(maxXp, Number(xp) || 0));
    if (clampedXp >= maxXp) return maxLevel;
    return Math.min(maxLevel, Math.floor(Math.sqrt(clampedXp / maxXp) * (maxLevel - 1)) + 1);
  }

  getXp(skillKey) {
    const entry = this.state.skills?.[skillKey];
    if (typeof entry === 'object' && entry !== null) return Math.max(0, Number(entry.xp) || 0);
    return Math.max(0, Number(entry) || 0);
  }

  getLevel(skillKey) {
    return SkillsManager.levelFromXp(this.getXp(skillKey));
  }

  getProgressInfo(skillKey) {
    const xp = this.getXp(skillKey);
    const level = SkillsManager.levelFromXp(xp);
    const currentFloorXp = SkillsManager.xpForLevel(level);
    const nextLevelXp = level >= MAX_SKILL_LEVEL ? MAX_SKILL_XP : SkillsManager.xpForLevel(level + 1);
    const span = Math.max(1, nextLevelXp - currentFloorXp);
    const pct = level >= MAX_SKILL_LEVEL ? 100 : Math.min(100, Math.round(((xp - currentFloorXp) / span) * 100));
    return { xp, level, currentFloorXp, nextLevelXp, pct };
  }

  addXp(skillKey, amount, sourceLabel = '') {
    const gain = Math.max(0, Math.round(Number(amount) || 0));
    if (gain <= 0) return null;

    const prevXp = this.getXp(skillKey);
    const prevLv = SkillsManager.levelFromXp(prevXp);
    const nextXp = Math.min(MAX_SKILL_XP, prevXp + gain);
    const nextLv = SkillsManager.levelFromXp(nextXp);

    this.state.skills[skillKey] = { xp: nextXp, level: nextLv };

    if (nextLv > prevLv && this.h?.addToast) {
      const prettyName = skillKey.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      this.h.addToast(
        `📘 <strong>Skill Level Up!</strong> ${prettyName} reached <strong>Lv. ${nextLv}</strong>${sourceLabel ? ` (${sourceLabel})` : ''}!`,
        '#38BDF8'
      );
    }

    return { skillKey, prevLv, nextLv, xp: nextXp };
  }
}

window.SkillsManager = SkillsManager;
