/**
 * Universe #202 — Pet Care (2.5D Home Only), 20k Leveling, 80/20 Deep Genetics & Sitter App
 * - Guarantees 40-80% shared baseline traits across normal pets so rare mutations stand out.
 * - Feeding, 2D Play Mini-Games & Gear Upgrades require being inside the 2.5D Home [E].
 * - 202-OS [P] Split-Screen displays Pet Roster + Full Genetic Profile (Left) & Sitter/Outing App (Right).
 */

export const PET_XP_TABLE = [
  0,     // Level 1 (Start)
  75,    // Level 2 (+75)
  150,   // Level 3 (+75)
  250,   // Level 4 (+100)
  400,   // Level 5 (+150)
  600,   // Level 6 (+200)
  850,   // Level 7 (+250)
  1200,  // Level 8 (+350)
  1625,  // Level 9 (+425)
  2150,  // Level 10 (+525)
  2800,  // Level 11 (+650)
  3625,  // Level 12 (+825)
  4650,  // Level 13 (+1025)
  5900,  // Level 14 (+1250)
  7400,  // Level 15 (+1500)
  9200,  // Level 16 (+1800)
  11325, // Level 17 (+2125)
  13825, // Level 18 (+2500)
  16700, // Level 19 (+2875)
  20000  // Level 20 (+3300) - Max Level + Permanent 80% Happiness Lock
];

export const RARITY_CONFIG = {
  common:    { label: "Common",    rank: 1, color: "#94a3b8", bg: "#1e293b", border: "#475569" },
  uncommon:  { label: "Uncommon",  rank: 2, color: "#4ade80", bg: "#14532d", border: "#22c55e" },
  rare:      { label: "Rare",      rank: 3, color: "#60a5fa", bg: "#1e3a8a", border: "#3b82f6" },
  epic:      { label: "Epic",      rank: 4, color: "#c084fc", bg: "#4c1d95", border: "#a855f7" },
  legendary: { label: "Legendary", rank: 5, color: "#fbbf24", bg: "#78350f", border: "#f59e0b" },
  mythic:    { label: "Mythic",    rank: 6, color: "#f43f5e", bg: "#881337", border: "#fb7185" }
};

export const GENETIC_TRAIT_POOLS = {
  baseColor: [
    { name: "Chestnut / Earth",     weight: 50.0, rarity: "common",    odds: 1 },
    { name: "Jet Obsidian",         weight: 17.0, rarity: "common",    odds: 2 },
    { name: "Cream Ivory",          weight: 13.0, rarity: "common",    odds: 2 },
    { name: "Slate Ash",            weight: 7.5,  rarity: "uncommon",  odds: 4 },
    { name: "Russet Copper",        weight: 5.5,  rarity: "uncommon",  odds: 5 },
    { name: "Glacier Silver",       weight: 2.8,  rarity: "rare",      odds: 12 },
    { name: "Sapphire Cobalt",      weight: 2.0,  rarity: "rare",      odds: 18 },
    { name: "Emerald Jade",         weight: 1.2,  rarity: "epic",      odds: 30 },
    { name: "Void Nebula",          weight: 0.7,  rarity: "legendary", odds: 55 },
    { name: "24K Liquid Gold",      weight: 0.3,  rarity: "mythic",    odds: 120 }
  ],
  speciesFinish: {
    fur: [
      { name: "Smooth Shortcoat",   weight: 58.0, rarity: "common",    odds: 1 },
      { name: "Wavy / Shaggy",      weight: 22.0, rarity: "common",    odds: 2 },
      { name: "Dappled Merle",      weight: 11.0, rarity: "uncommon",  odds: 4 },
      { name: "Velvet Plush",       weight: 4.0,  rarity: "rare",      odds: 8 },
      { name: "Silky Satin",        weight: 2.4,  rarity: "rare",      odds: 14 },
      { name: "Snow Albino",        weight: 1.4,  rarity: "epic",      odds: 25 },
      { name: "Iridescent Frost",   weight: 0.8,  rarity: "legendary", odds: 45 },
      { name: "Starlight Astral",   weight: 0.4,  rarity: "mythic",    odds: 90 }
    ],
    plumage: [
      { name: "Classic Matte",      weight: 58.0, rarity: "common",    odds: 1 },
      { name: "Speckled Down",      weight: 22.0, rarity: "common",    odds: 2 },
      { name: "Crested Plume",      weight: 11.0, rarity: "uncommon",  odds: 4 },
      { name: "Tropical Gradient",  weight: 4.0,  rarity: "rare",      odds: 8 },
      { name: "Metallic Sheen",     weight: 2.4,  rarity: "rare",      odds: 14 },
      { name: "Alabaster Swan",     weight: 1.4,  rarity: "epic",      odds: 25 },
      { name: "Sunburst Phoenix",   weight: 0.8,  rarity: "legendary", odds: 45 },
      { name: "Prism Hologram",     weight: 0.4,  rarity: "mythic",    odds: 90 }
    ],
    scales: [
      { name: "Matte Scales",       weight: 58.0, rarity: "common",    odds: 1 },
      { name: "Keeled / Textured",  weight: 22.0, rarity: "common",    odds: 2 },
      { name: "Glossy River-Slick", weight: 11.0, rarity: "uncommon",  odds: 4 },
      { name: "Pearlescent Fins",   weight: 4.0,  rarity: "rare",      odds: 8 },
      { name: "Opaline Shimmer",    weight: 2.4,  rarity: "rare",      odds: 14 },
      { name: "Leucistic Pearl",    weight: 1.4,  rarity: "epic",      odds: 25 },
      { name: "Dragon-Scale Foil",  weight: 0.8,  rarity: "legendary", odds: 45 },
      { name: "Celestial Glass",    weight: 0.4,  rarity: "mythic",    odds: 90 }
    ]
  },
  eyeColor: [
    { name: "Warm Amber",           weight: 56.0, rarity: "common",    odds: 1 },
    { name: "Deep Chestnut",        weight: 24.0, rarity: "common",    odds: 2 },
    { name: "Forest Emerald",       weight: 11.0, rarity: "uncommon",  odds: 4 },
    { name: "Ice Glacier",          weight: 4.0,  rarity: "rare",      odds: 8 },
    { name: "Violet Amethyst",      weight: 2.3,  rarity: "rare",      odds: 14 },
    { name: "Heterochromia (Dual)", weight: 1.3,  rarity: "epic",      odds: 26 },
    { name: "Solar Slit-Gold",      weight: 0.7,  rarity: "epic",      odds: 42 },
    { name: "Ruby Crimson",         weight: 0.45, rarity: "legendary", odds: 70 },
    { name: "Starlight Void",       weight: 0.25, rarity: "mythic",    odds: 150 }
  ],
  marking: [
    { name: "Clean Solid",          weight: 60.0, rarity: "common",    odds: 1 },
    { name: "Tuxedo / Underbelly",  weight: 20.0, rarity: "common",    odds: 2 },
    { name: "Brindle / Tiger Bars", weight: 7.5,  rarity: "uncommon",  odds: 4 },
    { name: "Spotted / Freckled",   weight: 5.5,  rarity: "uncommon",  odds: 5 },
    { name: "Forehead Star",        weight: 3.3,  rarity: "rare",      odds: 10 },
    { name: "Lightning Bolt",       weight: 1.7,  rarity: "epic",      odds: 20 },
    { name: "Circuit Grid",         weight: 1.0,  rarity: "epic",      odds: 32 },
    { name: "Crown Crest",          weight: 0.65, rarity: "legendary", odds: 60 },
    { name: "Bioluminescent Runes", weight: 0.35, rarity: "mythic",    odds: 120 }
  ],
  buildMutation: [
    { name: "Standard Proportions", weight: 80.0, rarity: "common",    odds: 1 },
    { name: "Petite / Teacup",      weight: 7.0,  rarity: "uncommon",  odds: 4 },
    { name: "Athletic / Sleek",     weight: 6.0,  rarity: "uncommon",  odds: 5 },
    { name: "Giant / XL Frame",     weight: 3.0,  rarity: "rare",      odds: 11 },
    { name: "Tufted / Feathered",   weight: 1.8,  rarity: "rare",      odds: 18 },
    { name: "Long Flowing Tail/Fin",weight: 1.1,  rarity: "epic",      odds: 30 },
    { name: "Twin-Tone Split",      weight: 0.7,  rarity: "legendary", odds: 55 },
    { name: "Cyber-Chrome Trim",    weight: 0.4,  rarity: "mythic",    odds: 100 }
  ],
  aura: [
    { name: "None",                 weight: 80.0, rarity: "common",    odds: 1 },
    { name: "Warm Sunbeam",         weight: 11.0, rarity: "uncommon",  odds: 4 },
    { name: "Soft Sparkle Dust",    weight: 4.5,  rarity: "rare",      odds: 8 },
    { name: "Frost Mist Trail",     weight: 2.0,  rarity: "epic",      odds: 18 },
    { name: "Volt Static Arcs",     weight: 1.3,  rarity: "epic",      odds: 28 },
    { name: "Solar Flare Ring",     weight: 0.8,  rarity: "legendary", odds: 50 },
    { name: "202 Crown Halo",       weight: 0.4,  rarity: "mythic",    odds: 110 }
  ]
};

export const SPECIES_CONFIG = {
  dog:   { name: "Dog",   icon: "🐕", finishCategory: "fur",     finishLabel: "Coat Finish",  miniGame: "Rhythm Belly Rub & Hold",   outingMethod: "Leash Walk",                  hotspot: "Sniff Spot",          defaultTraits: ["Loyal", "Energetic"] },
  cat:   { name: "Cat",   icon: "🐈", finishCategory: "fur",     finishLabel: "Coat Finish",  miniGame: "Laser Feint & Pounce",      outingMethod: "Shoulder / Backpack Ride",    hotspot: "High Viewpoint",      defaultTraits: ["Curious", "Agile"] },
  bird:  { name: "Bird",  icon: "🦜", finishCategory: "plumage", finishLabel: "Plumage",      miniGame: "Tempo Whistle Memory",      outingMethod: "Shoulder Perch / Flight",     hotspot: "Park / Rooftop",      defaultTraits: ["Vocal", "Sharp-Eyed"] },
  snake: { name: "Snake", icon: "🐍", finishCategory: "scales",  finishLabel: "Scale Finish", miniGame: "Dual-Gauge Precision Lock", outingMethod: "Wrist Wrap / Warmth Pouch",   hotspot: "Sunny District",      defaultTraits: ["Calm", "Heat-Seeker"] },
  fish:  { name: "Fish",  icon: "🐠", finishCategory: "scales",  finishLabel: "Scale & Fin",  miniGame: "Current & Bubble Combo",    outingMethod: "Portable Bubble Orb",         hotspot: "Waterfront / Fountain",defaultTraits: ["Serene", "Lucky"] }
};

export const SITTER_TIERS = [
  { id: "rookie",  label: "Under 3.5★", minRating: 0.0, maxRating: 3.49, petCap: 1, minRate: 40,  maxRate: 55,  transitDiscount: 0.00, ownPetXpShare: 0.20, clientXpBonus: 0.00, systemBonus: 0.00 },
  { id: "rising",  label: "3.5 - 4.1★", minRating: 3.5, maxRating: 4.19, petCap: 2, minRate: 56,  maxRate: 74,  transitDiscount: 0.25, ownPetXpShare: 0.20, clientXpBonus: 0.00, systemBonus: 0.00 },
  { id: "trusted", label: "4.2 - 4.5★", minRating: 4.2, maxRating: 4.59, petCap: 3, minRate: 75,  maxRate: 94,  transitDiscount: 0.50, ownPetXpShare: 0.20, clientXpBonus: 0.00, systemBonus: 0.00 },
  { id: "veteran", label: "4.6 - 4.8★", minRating: 4.6, maxRating: 4.89, petCap: 4, minRate: 95,  maxRate: 114, transitDiscount: 0.50, ownPetXpShare: 0.25, clientXpBonus: 0.10, systemBonus: 0.00 },
  { id: "elite",   label: "4.9★ Elite", minRating: 4.9, maxRating: 4.99, petCap: 5, minRate: 115, maxRate: 135, transitDiscount: 0.50, ownPetXpShare: 0.25, clientXpBonus: 0.15, systemBonus: 0.10 },
  { id: "master",  label: "5.0★ Master",minRating: 5.0, maxRating: 5.00, petCap: 10,minRate: 136, maxRate: 160, transitDiscount: 0.50, ownPetXpShare: 0.33, clientXpBonus: 0.20, systemBonus: 0.10 }
];

export const OUTING_BRACKETS = [
  { minStart: 0,  minEnd: 15, xpPerMin: 1.25, compMult: 1.00, luckTier: 0 },
  { minStart: 15, minEnd: 30, xpPerMin: 2.00, compMult: 1.25, luckTier: 1 },
  { minStart: 30, minEnd: 45, xpPerMin: 2.75, compMult: 1.50, luckTier: 2 },
  { minStart: 45, minEnd: 60, xpPerMin: 4.00, compMult: 2.00, luckTier: 3 }
];

function pickWeightedTrait(pool) {
  const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const item of pool) {
    if (roll < item.weight) return item;
    roll -= item.weight;
  }
  return pool;
}

export function rollPetGenetics(species = "dog") {
  const spec = SPECIES_CONFIG[species] || SPECIES_CONFIG.dog;
  const finishPool = GENETIC_TRAIT_POOLS.speciesFinish[spec.finishCategory] || GENETIC_TRAIT_POOLS.speciesFinish.fur;

  const baseColor = pickWeightedTrait(GENETIC_TRAIT_POOLS.baseColor);
  const finish = pickWeightedTrait(finishPool);
  const eyeColor = pickWeightedTrait(GENETIC_TRAIT_POOLS.eyeColor);
  const marking = pickWeightedTrait(GENETIC_TRAIT_POOLS.marking);
  const buildMutation = pickWeightedTrait(GENETIC_TRAIT_POOLS.buildMutation);
  const aura = pickWeightedTrait(GENETIC_TRAIT_POOLS.aura);

  const rolled = [baseColor, finish, eyeColor, marking, buildMutation, aura];
  let highestRarityKey = "common";
  let highestRank = 1;
  let commonCount = 0;

  for (const trait of rolled) {
    if (trait.rarity === "common") commonCount += 1;
    const cfg = RARITY_CONFIG[trait.rarity];
    if (cfg && cfg.rank > highestRank) {
      highestRank = cfg.rank;
      highestRarityKey = trait.rarity;
    }
  }

  const nonCommonOdds = rolled
    .filter(t => t.rarity !== "common" && t.odds > 1)
    .reduce((acc, t) => acc * t.odds, 1);

  return {
    rarity: highestRarityKey,
    rarityStamp: nonCommonOdds > 1 ? `1-in-${nonCommonOdds.toLocaleString()}` : "Standard",
    sharedTraitPct: Math.round((commonCount / 6) * 100),
    genetics: { baseColor, finish, finishLabel: spec.finishLabel, eyeColor, marking, buildMutation, aura }
  };
}
export class PetCareAndSitterEngine {
  constructor(gameState) {
    this.game = gameState;
    this.initDefaultState();
  }

  initDefaultState() {
    if (!this.game.skills) this.game.skills = {};
    if (!this.game.skills.companionship) {
      this.game.skills.companionship = { level: 1, xp: 0 };
    }
    if (typeof this.game.isInsideHome !== "boolean") {
      this.game.isInsideHome = false;
    }

    if (!this.game.petSystem) {
      this.game.petSystem = {
        pets: [
          this.createPet("pet_1", "Buddy", "dog", { dayAdopted: "Day 1", ageLabel: "4 Months" }),
          this.createPet("pet_2", "Luna", "cat", { dayAdopted: "Day 3", ageLabel: "6 Months" })
        ],
        selectedProfilePetId: "pet_1",
        ownerFocusPetId: "pet_1",
        sitterFocusPetId: null,
        activeOutingPetId: null,
        wellWalkedAuraRemainingSec: 0,
        specialistMastery: { dog: 0, cat: 0, bird: 0, snake: 0, fish: 0 },
        sitterProfile: {
          aiTrialCompleted: false,
          aiTrialCompletionsCount: 0,
          aiTrialDay: 0,
          aiTrialDailyScores: [],
          rating: 0,
          realFiveStarStreak: 0,
          activeClientContracts: [],
          activeClientOutingPetId: null
        },
        ownerActiveContract: null,
        activeAppTab: "pets"
      };
    }
  }

  createPet(id, name, species, meta = {}) {
    const spec = SPECIES_CONFIG[species];
    const rolledData = meta.genetics ? meta : rollPetGenetics(species);

    return {
      id,
      name,
      species,
      rarity: meta.rarity || rolledData.rarity,
      rarityStamp: meta.rarityStamp || rolledData.rarityStamp,
      sharedTraitPct: meta.sharedTraitPct ?? rolledData.sharedTraitPct,
      genetics: rolledData.genetics,
      serialNumber: meta.serialNumber || null,
      portraitUrl: meta.portraitUrl || null,
      traits: meta.traits || [...spec.defaultTraits],
      dayAdopted: meta.dayAdopted || "Day 1",
      ageLabel: meta.ageLabel || "Young",
      xp: 0,
      level: 1,
      hunger: 85,
      bond: 80,
      habitat: 75,
      gearTier: 1,
      fedToday: false,
      playedToday: false,
      outingMinutesToday: 0
    };
  }

  getPetLevelFromXP(xp) {
    let lvl = 1;
    for (let i = 1; i < PET_XP_TABLE.length; i++) {
      if (xp >= PET_XP_TABLE[i]) lvl = i + 1;
      else break;
    }
    return Math.min(20, lvl);
  }

  awardPetXP(pet, baseXP, context = {}) {
    const sys = this.game.petSystem;
    const isFocusPet =
      pet.id === sys.ownerFocusPetId ||
      (sys.ownerActiveContract && pet.id === sys.sitterFocusPetId);

    if (!isFocusPet) {
      const trickle = Math.round(baseXP * 0.10 * 100) / 100;
      pet.xp = Math.min(20000, pet.xp + trickle);
      pet.level = this.getPetLevelFromXP(pet.xp);
      return trickle;
    }

    let bonusMult = 0;
    if (context.skillRank === "S") bonusMult += 0.15;
    else if (context.skillRank === "A") bonusMult += 0.10;
    if (context.isSpecialist) bonusMult += 0.10;
    if (context.sitterClientBonus) bonusMult += context.sitterClientBonus;
    if (this.game.skills.companionship.level >= 20) bonusMult += 0.05;

    const cappedMult = Math.min(0.25, bonusMult);
    const finalXP = Math.round(baseXP * (1 + cappedMult) * 100) / 100;

    pet.xp = Math.min(20000, pet.xp + finalXP);
    pet.level = this.getPetLevelFromXP(pet.xp);

    if (pet.level >= 20 && pet.bond < 80) {
      pet.bond = 80;
    }
    return finalXP;
  }

  awardCompanionshipXP(amount) {
    const comp = this.game.skills.companionship;
    if (comp.level >= 99) return;
    comp.xp += amount;
    const nextReq = Math.floor(100 * Math.pow(comp.level, 1.45));
    if (comp.xp >= nextReq) {
      comp.xp -= nextReq;
      comp.level = Math.min(99, comp.level + 1);
    }
  }
  feedPet(petId, hitTimingRing = false, isAuthorizedSitter = false) {
    if (!this.game.isInsideHome && !isAuthorizedSitter) {
      return { ok: false, reason: "You must visit your 2.5D Home [E] to feed your pet." };
    }
    const pet = this.game.petSystem.pets.find(p => p.id === petId);
    if (!pet || pet.fedToday) return { ok: false, reason: "Already fed today" };

    pet.fedToday = true;
    pet.hunger = 100;
    pet.bond = Math.min(100, pet.bond + 15);

    const baseXP = hitTimingRing ? 125 : 100;
    const earned = this.awardPetXP(pet, baseXP, {});
    this.awardCompanionshipXP(15);

    const bonus = this.checkRoutineCompletion(pet);
    return { ok: true, earnedXP: earned + bonus, autoAdvance: pet.playedToday };
  }

  playMiniGame(petId, skillRank = "A", isAuthorizedSitter = false) {
    if (!this.game.isInsideHome && !isAuthorizedSitter) {
      return { ok: false, reason: "You must visit your 2.5D Home [E] to play with your pet." };
    }
    const pet = this.game.petSystem.pets.find(p => p.id === petId);
    if (!pet || pet.playedToday) return { ok: false, reason: "Already played today" };

    pet.playedToday = true;
    pet.bond = Math.min(100, pet.bond + 20);

    const mastery = this.game.petSystem.specialistMastery;
    const compLvl = this.game.skills.companionship.level;
    if (skillRank === "S") mastery[pet.species] += compLvl >= 60 ? 3 : 2;
    else if (skillRank === "A") mastery[pet.species] += 1;

    const isSpecialist = mastery[pet.species] >= 50;
    const baseXP = skillRank === "S" || skillRank === "A" ? 125 : 100;
    const earned = this.awardPetXP(pet, baseXP, { skillRank, isSpecialist });
    this.awardCompanionshipXP(skillRank === "S" ? 30 : 20);

    const bonus = this.checkRoutineCompletion(pet);
    return { ok: true, earnedXP: earned + bonus, autoAdvance: true };
  }

  checkRoutineCompletion(pet) {
    if (pet.fedToday && pet.playedToday) {
      pet.bond = 100;
      return this.awardPetXP(pet, 50, {});
    }
    return 0;
  }

  upgradePetGear(petId, cost) {
    if (!this.game.isInsideHome) {
      return { ok: false, reason: "Enter your 2.5D Home [E] to upgrade habitat & accessories." };
    }
    const pet = this.game.petSystem.pets.find(p => p.id === petId);
    if (!pet) return { ok: false, reason: "Pet not found" };
    if (pet.gearTier >= pet.level) {
      return { ok: false, reason: `Reach Pet Level ${pet.gearTier + 1} to unlock next upgrade` };
    }
    if (this.game.cash < cost) return { ok: false, reason: "Not enough Cash" };

    this.game.cash -= cost;
    pet.gearTier += 1;
    pet.habitat = Math.min(100, pet.habitat + 15);
    return { ok: true, newTier: pet.gearTier, habitat: pet.habitat };
  }

  setActiveOutingPet(petId) {
    const sys = this.game.petSystem;
    if (!petId) {
      sys.activeOutingPetId = null;
      return { ok: true };
    }
    const pet = sys.pets.find(p => p.id === petId);
    if (!pet) return { ok: false, reason: "Pet not found" };
    sys.activeOutingPetId = pet.id;
    return { ok: true, pet };
  }

  tickOuting(deltaMinutes, isMoving) {
    const sys = this.game.petSystem;
    if (sys.wellWalkedAuraRemainingSec > 0) {
      sys.wellWalkedAuraRemainingSec = Math.max(0, sys.wellWalkedAuraRemainingSec - deltaMinutes * 60);
    }
    if (!sys.activeOutingPetId || !isMoving) return;

    const pet = sys.pets.find(p => p.id === sys.activeOutingPetId);
    if (!pet || pet.outingMinutesToday >= 60) return;

    const prevMin = pet.outingMinutesToday;
    const nextMin = Math.min(60, prevMin + deltaMinutes);
    const activeDelta = nextMin - prevMin;
    pet.outingMinutesToday = nextMin;

    const bracket = OUTING_BRACKETS.find(b => prevMin >= b.minStart && prevMin < b.minEnd) || OUTING_BRACKETS;
    this.awardPetXP(pet, bracket.xpPerMin * activeDelta, {});
    this.awardCompanionshipXP(2.5 * activeDelta * bracket.compMult);

    if (nextMin >= 60) {
      sys.wellWalkedAuraRemainingSec = 30 * 60;
    }
  }

  getActiveOutingLuckTier() {
    const sys = this.game.petSystem;
    if (sys.wellWalkedAuraRemainingSec > 0) return 3;
    if (!sys.activeOutingPetId) return 0;
    const pet = sys.pets.find(p => p.id === sys.activeOutingPetId);
    if (!pet) return 0;
    const bracket = OUTING_BRACKETS.find(b => pet.outingMinutesToday >= b.minStart && pet.outingMinutesToday < b.minEnd);
    return bracket ? bracket.luckTier : 3;
  }

  completeAITrialDay(dayScorePct) {
    const sitter = this.game.petSystem.sitterProfile;
    const isFirstRun = sitter.aiTrialCompletionsCount === 0;
    const baseStipend5Pets = 5 * 50 * 0.5;

    if (isFirstRun) {
      this.game.cash += Math.round(baseStipend5Pets * 1.05);
      const focusPet = this.game.petSystem.pets.find(p => p.id === this.game.petSystem.ownerFocusPetId);
      if (focusPet) this.awardPetXP(focusPet, (5 * 250) * 0.40, {});
    } else {
      this.game.cash += Math.round(baseStipend5Pets);
    }

    sitter.aiTrialDay += 1;
    sitter.aiTrialDailyScores.push(dayScorePct);

    if (sitter.aiTrialDay >= 7) {
      const avg = sitter.aiTrialDailyScores.reduce((a, b) => a + b, 0) / 7;
      let gradRating = 3.0;
      if (avg >= 96) gradRating = 4.9;
      else if (avg >= 90) gradRating = 4.6;
      else if (avg >= 82) gradRating = 4.2;
      else if (avg >= 70) gradRating = 3.6;

      sitter.rating = Math.max(sitter.rating, gradRating);
      sitter.aiTrialCompleted = true;
      sitter.aiTrialCompletionsCount += 1;
      sitter.aiTrialDay = 0;
      sitter.aiTrialDailyScores = [];
    }
  }

  getSitterTier(rating) {
    return SITTER_TIERS.find(t => rating >= t.minRating && rating <= t.maxRating) || SITTER_TIERS;
  }

  getTransitDiscountForDestination(destinationId) {
    const sitter = this.game.petSystem.sitterProfile;
    if (!sitter.aiTrialCompleted) return 0;
    const hasUnfinishedJobAtDest = sitter.activeClientContracts.some(
      c => !c.completedToday && (c.homeId === destinationId || c.nearestTransitId === destinationId)
    );
    if (!hasUnfinishedJobAtDest) return 0;
    return this.getSitterTier(sitter.rating).transitDiscount;
  }

  createAutoMatchContract({ petIds, days, dailyRatePerPet, requiredSpecialty = null }) {
    const count = petIds.length;
    if (count < 1 || count > 10 || days < 1 || days > 7) {
      return { ok: false, reason: "Invalid pet count (1-10) or days (1-7)" };
    }
    const matchedTier = SITTER_TIERS.find(
      t => dailyRatePerPet >= t.minRate && dailyRatePerPet <= t.maxRate && t.petCap >= count
    );
    if (!matchedTier) {
      return { ok: false, reason: "Budget does not match a tier supporting that pet count" };
    }

    const specialtyMult = requiredSpecialty ? 1.25 : 1.0;
    const dailyTotal = Math.round(dailyRatePerPet * count * specialtyMult);
    const totalEscrow = dailyTotal * days;

    if (this.game.cash < totalEscrow) {
      return { ok: false, reason: `Insufficient Cash for escrow ($${totalEscrow})` };
    }

    this.game.cash -= totalEscrow;
    this.game.petSystem.ownerActiveContract = {
      petIds,
      daysRemaining: days,
      dailyEscrow: dailyTotal,
      escrowBalance: totalEscrow,
      tierId: matchedTier.id,
      requiredSpecialty,
      sitterName: `Auto-Matched (${matchedTier.label})`
    };
    return { ok: true, contract: this.game.petSystem.ownerActiveContract };
  }
    _renderPetPortraitSvg(species = 'dog', rarityColor = '#FBBF24') {
    const s = String(species || 'dog').toLowerCase();
    if (s === 'cat') return `<svg viewBox="0 0 120 90" style="width:100%; height:76px; display:block;"><circle cx="60" cy="48" r="34" fill="#2b0d17" stroke="${rarityColor}" stroke-width="2.5"/><polygon points="34,34 40,12 52,28" fill="#FB923C" stroke="${rarityColor}" stroke-width="2"/><polygon points="86,34 80,12 68,28" fill="#FB923C" stroke="${rarityColor}" stroke-width="2"/><circle cx="60" cy="48" r="24" fill="#EA580C"/><circle cx="51" cy="44" r="3.5" fill="#FFFBEB"/><circle cx="69" cy="44" r="3.5" fill="#FFFBEB"/><polygon points="57,51 63,51 60,55" fill="#FBBF24"/></svg>`;
    if (s === 'bird') return `<svg viewBox="0 0 120 90" style="width:100%; height:76px; display:block;"><circle cx="60" cy="48" r="34" fill="#064e3b" stroke="${rarityColor}" stroke-width="2.5"/><path d="M44,64 Q42,26 64,24 Q82,24 78,56 L62,72 Z" fill="#10B981" stroke="#FBBF24" stroke-width="2"/><polygon points="76,34 92,40 76,45" fill="#FBBF24"/><circle cx="66" cy="35" r="3.5" fill="#FFFBEB"/></svg>`;
    if (s === 'snake') return `<svg viewBox="0 0 120 90" style="width:100%; height:76px; display:block;"><circle cx="60" cy="48" r="34" fill="#064e3b" stroke="${rarityColor}" stroke-width="2.5"/><path d="M36,64 C36,44 84,48 84,34 C84,22 52,22 52,36 C52,46 76,46 76,62" fill="none" stroke="#34D399" stroke-width="8" stroke-linecap="round"/><circle cx="54" cy="32" r="3" fill="#FBBF24"/></svg>`;
    if (s === 'fish') return `<svg viewBox="0 0 120 90" style="width:100%; height:76px; display:block;"><circle cx="60" cy="48" r="34" fill="#082f49" stroke="${rarityColor}" stroke-width="2.5"/><ellipse cx="64" cy="48" rx="24" ry="15" fill="#38BDF8" stroke="#FBBF24" stroke-width="2"/><polygon points="40,48 24,34 24,62" fill="#F59E0B"/><circle cx="74" cy="44" r="3.5" fill="#FFFBEB"/></svg>`;
    return `<svg viewBox="0 0 120 90" style="width:100%; height:76px; display:block;"><circle cx="60" cy="48" r="34" fill="#2b0d17" stroke="${rarityColor}" stroke-width="2.5"/><rect x="30" y="26" width="12" height="24" rx="6" fill="#9A3412"/><rect x="78" y="26" width="12" height="24" rx="6" fill="#9A3412"/><circle cx="60" cy="48" r="23" fill="#D97706"/><circle cx="51" cy="43" r="3.5" fill="#FFFBEB"/><circle cx="69" cy="43" r="3.5" fill="#FFFBEB"/><ellipse cx="60" cy="53" rx="5" ry="3.5" fill="#18181B"/></svg>`;
  }

  renderPhoneSplitScreenHTML() {
    const sys = this.game.petSystem;
    const pets = sys.pets || [];
    const curIdx = Math.max(0, pets.findIndex((p) => p.id === sys.selectedProfilePetId));
    const selectedPet = pets[curIdx] || pets.at(0);
    if (!selectedPet) return `<div style="padding:18px; text-align:center; color:#FBBF24;">No pets adopted yet!</div>`;

    const prevPet = pets[(curIdx - 1 + pets.length) % pets.length];
    const nextPet = pets[(curIdx + 1) % pets.length];
    const rarity = RARITY_CONFIG[selectedPet.rarity] || RARITY_CONFIG.common;
    const gen = selectedPet.genetics;
    const tier = this.getSitterTier(sys.sitterProfile.rating);
    const nextLevelXP = PET_XP_TABLE[Math.min(19, selectedPet.level)] || 20000;
    const toTen = (pct) => Math.max(1, Math.min(10, Math.round((pct || 50) / 10)));

    let bodyHTML = '';
    if (sys.activeAppTab === 'genetics') {
      const pills = [
        ['COAT / COLOR', gen.baseColor], [gen.finishLabel, gen.finish],
        ['EYES', gen.eyeColor], ['MARKING', gen.marking],
        ['BUILD', gen.buildMutation], ['AURA', gen.aura]
      ].map(([lbl, t]) => {
        const r = RARITY_CONFIG[t.rarity] || RARITY_CONFIG.common;
        return `<div style="background:#1c0c14; border:1.5px solid ${r.border}; border-radius:12px; padding:8px; text-align:center;">
          <div style="font-size:9px; color:${r.color}; font-weight:900;">${lbl} • ${r.label}</div>
          <div style="font-size:11px; font-weight:900; color:#FFFBEB; margin-top:2px;">${t.name}</div>
        </div>`;
      }).join('');
      bodyHTML = `<div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:8px;">${pills}</div>`;
    } else if (sys.activeAppTab === 'sitter') {
      bodyHTML = `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; text-align:center;">
          <div style="background:#064e3b; border:1.5px solid #34D399; border-radius:12px; padding:10px;">
            <div style="font-size:9.5px; color:#A7F3D0;">SITTER RANK</div>
            <div style="font-size:13px; font-weight:900; color:#FFFBEB;">${sys.sitterProfile.aiTrialCompleted ? `${sys.sitterProfile.rating.toFixed(1)}★ (${tier.label})` : `Trial Day ${sys.sitterProfile.aiTrialDay}/7`}</div>
          </div>
          <div style="background:#2b0d17; border:1.5px solid #FBBF24; border-radius:12px; padding:10px;">
            <div style="font-size:9.5px; color:#FDE68A;">TRANSIT PERK</div>
            <div style="font-size:13px; font-weight:900; color:#FBBF24;">${Math.round(tier.transitDiscount * 100)}% OFF</div>
          </div>
          <button data-action="quick-hire-budget" style="padding:10px; border-radius:12px; background:#1e3a8a; border:1.5px solid #38BDF8; color:#FFFBEB; font-weight:900; font-size:10.5px; cursor:pointer;">🧑‍🍼 HIRE BUDGET ($50)</button>
          <button data-action="quick-hire-elite" style="padding:10px; border-radius:12px; background:#78350f; border:1.5px solid #FBBF24; color:#FFFBEB; font-weight:900; font-size:10.5px; cursor:pointer;">👑 HIRE ELITE ($120)</button>
          ${!sys.sitterProfile.aiTrialCompleted ? `<button data-action="sim-ai-trial-day" style="grid-column:1/-1; padding:10px; border-radius:12px; background:#059669; border:2px solid #39FF14; color:#FFFBEB; font-weight:900; font-size:11px; cursor:pointer;">▶ COMPLETE TRIAL DAY (${sys.sitterProfile.aiTrialDay + 1}/7)</button>` : ''}
        </div>`;
    } else {
      bodyHTML = `
        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; text-align:center; margin-bottom:10px;">
          <div style="background:#2b0d17; border:1.5px solid #FB923C; border-radius:12px; padding:8px;">
            <div style="font-size:9.5px; color:#FED7AA;">🍖 HUNGER</div>
            <div style="font-size:14px; font-weight:900; color:#FB923C;">${toTen(selectedPet.hunger)} / 10</div>
          </div>
          <div style="background:#2b0d17; border:1.5px solid #FF2A6D; border-radius:12px; padding:8px;">
            <div style="font-size:9.5px; color:#FECDD3;">💖 BOND</div>
            <div style="font-size:14px; font-weight:900; color:#FF2A6D;">${toTen(selectedPet.bond)} / 10</div>
          </div>
          <div style="background:#064e3b; border:1.5px solid #34D399; border-radius:12px; padding:8px;">
            <div style="font-size:9.5px; color:#A7F3D0;">🏡 HABITAT</div>
            <div style="font-size:14px; font-weight:900; color:#34D399;">${toTen(selectedPet.habitat)} / 10</div>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
          <button data-action="set-focus" data-pet-id="${selectedPet.id}" style="padding:10px; border-radius:12px; background:${selectedPet.id === sys.ownerFocusPetId ? '#065f46' : '#1e3a8a'}; border:1.5px solid #38BDF8; color:#FFFBEB; font-weight:900; font-size:10.5px; cursor:pointer;">
            ${selectedPet.id === sys.ownerFocusPetId ? '⭐ FOCUS PET ACTIVE' : '⭐ SET TRAINING FOCUS'}
          </button>
          <button data-action="toggle-outing" data-pet-id="${selectedPet.id}" style="padding:10px; border-radius:12px; background:${sys.activeOutingPetId === selectedPet.id ? '#881337' : '#059669'}; border:1.5px solid #FBBF24; color:#FFFBEB; font-weight:900; font-size:10.5px; cursor:pointer;">
            ${sys.activeOutingPetId === selectedPet.id ? '🏠 RETURN HOME' : '🦮 BRING ON WALK'}
          </button>
        </div>`;
    }
    return `
      <div id="u202-pet-phone-split" style="background:radial-gradient(circle at 50% 18%, #064e3b 0%, #2b0d17 78%); border:2px solid #FBBF24; border-radius:18px; padding:12px; color:#FFFBEB; font-family:sans-serif;">
        <div style="display:grid; grid-template-columns:${pets.length > 1 ? '40px 1fr 40px' : '1fr'}; align-items:center; gap:6px; background:rgba(15,23,42,0.88); border:2px solid ${rarity.border}; border-radius:16px; padding:10px; text-align:center; margin-bottom:10px;">
          ${pets.length > 1 ? `<button data-select-pet="${prevPet.id}" style="height:76px; background:#2b0d17; border:1.5px solid #FBBF24; border-radius:10px; color:#FBBF24; font-size:18px; font-weight:900; cursor:pointer;">◀</button>` : ''}
          <div>
            <div style="font-size:9.5px; font-weight:900; color:${rarity.color}; letter-spacing:0.1em;">${rarity.label.toUpperCase()} • ${selectedPet.rarityStamp} • PET ${curIdx + 1}/${pets.length}</div>
            ${this._renderPetPortraitSvg(selectedPet.species, rarity.color)}
            <div style="font-size:15px; font-weight:900; color:#FFFBEB;">${selectedPet.name} <span style="font-size:11px; color:#FDE68A;">(Lv.${selectedPet.level}/20)</span></div>
            <div style="height:6px; background:#1e293b; border-radius:999px; margin-top:5px; overflow:hidden;">
              <div style="width:${Math.min(100, (selectedPet.xp / nextLevelXP) * 100)}%; height:100%; background:#34D399;"></div>
            </div>
          </div>
          ${pets.length > 1 ? `<button data-select-pet="${nextPet.id}" style="height:76px; background:#2b0d17; border:1.5px solid #FBBF24; border-radius:10px; color:#FBBF24; font-size:18px; font-weight:900; cursor:pointer;">▶</button>` : ''}
        </div>

        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin-bottom:10px;">
          <button data-tab="pets" style="padding:9px 4px; border-radius:12px; background:${sys.activeAppTab === 'pets' ? '#059669' : '#1c0c14'}; border:1.5px solid #34D399; color:#FFFBEB; font-weight:900; font-size:10.5px; cursor:pointer;">🐾 CARE &amp; WALK</button>
          <button data-tab="genetics" style="padding:9px 4px; border-radius:12px; background:${sys.activeAppTab === 'genetics' ? '#9a3412' : '#1c0c14'}; border:1.5px solid #FB923C; color:#FFFBEB; font-weight:900; font-size:10.5px; cursor:pointer;">🧬 GENETICS</button>
          <button data-tab="sitter" style="padding:9px 4px; border-radius:12px; background:${sys.activeAppTab === 'sitter' ? '#92400e' : '#1c0c14'}; border:1.5px solid #FBBF24; color:#FFFBEB; font-weight:900; font-size:10.5px; cursor:pointer;">🧑‍🍼 SITTER</button>
        </div>

        ${bodyHTML}
      </div>`;
  }

  mountSplitScreen(containerEl) {
    const rerender = () => {
      containerEl.innerHTML = this.renderPhoneSplitScreenHTML();
      const zone = document.getElementById('u202-pet-phone-split');
      if (zone && (this.game.petSystem.pets || []).length > 1) {
        let startX = null;
        zone.addEventListener('pointerdown', (e) => { startX = e.clientX; });
        zone.addEventListener('pointerup', (e) => {
          if (startX === null) return;
          const dx = e.clientX - startX;
          startX = null;
          if (Math.abs(dx) < 45) return;
          const pets = this.game.petSystem.pets;
          const idx = Math.max(0, pets.findIndex((p) => p.id === this.game.petSystem.selectedProfilePetId));
          const next = pets[(idx + (dx < 0 ? 1 : -1) + pets.length) % pets.length];
          this.game.petSystem.selectedProfilePetId = next.id;
          rerender();
        });
      }
    };
    rerender();

    containerEl.onclick = (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const sys = this.game.petSystem;
      if (btn.dataset.selectPet) { sys.selectedProfilePetId = btn.dataset.selectPet; rerender(); }
      else if (btn.dataset.tab) { sys.activeAppTab = btn.dataset.tab; rerender(); }
      else if (btn.dataset.action === 'set-focus') { sys.ownerFocusPetId = btn.dataset.petId; rerender(); }
      else if (btn.dataset.action === 'toggle-outing') { this.setActiveOutingPet(sys.activeOutingPetId === btn.dataset.petId ? null : btn.dataset.petId); rerender(); }
      else if (btn.dataset.action === 'quick-hire-budget') { this.createAutoMatchContract({ petIds: [sys.selectedProfilePetId], days: 1, dailyRatePerPet: 50 }); rerender(); }
      else if (btn.dataset.action === 'quick-hire-elite') { this.createAutoMatchContract({ petIds: [sys.selectedProfilePetId], days: 3, dailyRatePerPet: 120 }); rerender(); }
      else if (btn.dataset.action === 'sim-ai-trial-day') { this.completeAITrialDay(96); rerender(); }
    };
  }
}
