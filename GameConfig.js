// Universe202/Core/GameConfig.js
// UNIVERSE #202 GLOBAL CONSTANTS & SAVE SET HYDRATION

export const GameConfig = {
  UNIVERSE_ID: 202,
  UNIVERSE_NAME: 'District Twooh Two',
  MAX_SKILL_LEVEL: 100,
  MAX_SKILL_XP: 100000,
  MAX_PET_LEVEL: 50,
  MAX_PET_XP: 25000,
  GLOBAL_LUCK_CAP_PCT: 15,

  hydrateStateSets(state) {
    if (!state) return;
    if (!(state.ownedZimuBoosterIds instanceof Set)) {
      state.ownedZimuBoosterIds = new Set(Array.isArray(state.ownedZimuBoosterIds) ? state.ownedZimuBoosterIds : []);
    }
    if (!Array.isArray(state.ownedVehicles)) state.ownedVehicles = [];
    if (!Array.isArray(state.ownedPets)) state.ownedPets = [];
    if (!Array.isArray(state.ownedPetApparel)) state.ownedPetApparel = [];
    if (!Array.isArray(state.ownedAquariumFish)) state.ownedAquariumFish = [];
    if (!Array.isArray(state.activeBuffs)) state.activeBuffs = [];
    if (!Array.isArray(state.bankLedger)) state.bankLedger = [];
  }
};

window.GameConfig = GameConfig;
