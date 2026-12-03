// Universe202/Core/DailyResetAndCaps.js
// CENTRALIZED MIDNIGHT EST DAILY RESET ENGINE & CAP TRACKER

export const DAILY_CAPS = {
  MAX_SHIFT_TIERS_PER_DAY: 3, // 1x Lv1 + 1x Lv2 + 1x Lv3
  MAX_TRAINING_PLAYS_PER_DAY: 5,
  MAX_COOKED_FISH_BUFFS_PER_DAY: 1,
  GLOBAL_LUCK_CAP_PCT: 15
};

export class DailyResetManager {
  static getEstDateKey(offsetDays = 0) {
    const d = new Date(Date.now() + offsetDays * 86400000);
    return d.toLocaleDateString('en-US', { timeZone: 'America/New_York' });
  }

  static getMsUntilNextMidnightEst() {
    const now = new Date();
    const estNowStr = now.toLocaleString('en-US', { timeZone: 'America/New_York' });
    const estNow = new Date(estNowStr);
    const nextMidnight = new Date(estNow);
    nextMidnight.setHours(24, 0, 0, 0);
    return Math.max(1000, nextMidnight.getTime() - estNow.getTime());
  }

  static checkAndApplyDailyReset(state) {
    if (!state) return false;
    const todayEst = this.getEstDateKey(0);
    const yesterdayEst = this.getEstDateKey(-1);

    if (state.lastResetDateEST === todayEst) {
      return false;
    }

    const prevDate = state.lastResetDateEST || state.dailyJobTrackerDate || '';
    const prevTiers = state.dailyShiftTiersCompleted || {};
    const finishedAll3Yesterday =
      prevDate === yesterdayEst &&
      Boolean(prevTiers && prevTiers && prevTiers);

    // 1. Roll over Prior-Day 3/3 Shift Multiplier Pass
    state.priorDayAll3Completed = finishedAll3Yesterday || (state.lastAll3CompletedDate === yesterdayEst);
    state.dailyJobTrackerDate = todayEst;
    state.dailyShiftTiersCompleted = { 1: false, 2: false, 3: false };
    state.dailyJobOffersCompleted = {};

    // 2. Reset Daily Mini-Game, Training & Consumable Caps
    state.dailyTrainingPlays = 0;
    state.dailyTradeTrainingBonusClaimed = false;
    state.dailyCookedFishUsed = false;

    // 3. Reset 202-OS Smartphone Daily Playtime Milestones (Preserve Login Streak)
    if (state.phoneStats) {
      state.phoneStats.activeSecondsToday = 0;
      state.phoneStats.claimedMilestones = [];
    }

    // 4. Prune Expired Temporary Luck Buffs
    const now = Date.now();
    state.activeBuffs = (state.activeBuffs || []).filter((b) => b && b.expiresAt > now);

    state.lastResetDateEST = todayEst;
    return true;
  }
  static getDailyStatusSummary(state) {
    this.checkAndApplyDailyReset(state);
    const tiers = state.dailyShiftTiersCompleted || {};
    const shiftsDone = [tiers, tiers, tiers].filter(Boolean).length;
    const msLeft = this.getMsUntilNextMidnightEst();
    const hrsLeft = Math.floor(msLeft / 3600000);
    const minsLeft = Math.floor((msLeft % 3600000) / 60000);

    return {
      estDate: state.lastResetDateEST,
      shiftsDone,
      shiftsRemaining: Math.max(0, 3 - shiftsDone),
      priorDayPassActive: Boolean(state.priorDayAll3Completed),
      trainingPlaysLeft: Math.max(0, DAILY_CAPS.MAX_TRAINING_PLAYS_PER_DAY - (state.dailyTrainingPlays || 0)),
      cookedFishAvailable: !state.dailyCookedFishUsed,
      resetCountdownLabel: `${hrsLeft}h ${minsLeft}m until Midnight EST`
    };
  }
}

window.DAILY_CAPS = DAILY_CAPS;
window.DailyResetManager = DailyResetManager;
