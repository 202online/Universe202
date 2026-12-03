// Universe202/Core/WildlifeAndFishCatalog.js
// TWOOH TWO PETS (25 LAUNCH SPECIES ACROSS 6 TIERS), 6-TRAIT GENETICS ENGINE,
// 10 AQUARIUM PET FISH & 36 WILD FISH (STRICTLY NON-SERIALIZED LIVING CREATURES)

export const PET_TIER_BRACKETS = {
  1: { name: 'Common', minPrice: 1000, maxPrice: 3000, restockWeight: 42, babyMult: 2.0 },
  2: { name: 'Uncommon', minPrice: 3001, maxPrice: 10000, restockWeight: 26, babyMult: 2.4 },
  3: { name: 'Rare', minPrice: 10001, maxPrice: 25000, restockWeight: 17, babyMult: 2.8, lowPopCap: 1 },
  4: { name: 'Epic / Exotic', minPrice: 25001, maxPrice: 100000, restockWeight: 9, babyMult: 3.2, lowPopCap: 1 },
  5: { name: 'Sovereign Cross-Breed', minPrice: 100000, maxPrice: 500000, restockWeight: 4, babyMult: 3.6, lowPopCap: 1 },
  6: { name: 'Mythic', minPrice: 500000, maxPrice: 1500000, restockWeight: 2, babyMult: 4.0, lowPopCap: 1 }
};

export const PET_GENETIC_TRAIT_POOLS = {
  coatOrScaleMorph: [
    { label: 'Classic', score: 0.15 },
    { label: 'Piebald', score: 0.40 },
    { label: 'Melanistic', score: 0.65 },
    { label: 'Albino', score: 0.80 },
    { label: 'Iridescent', score: 0.90 },
    { label: 'Solar-Gold', score: 0.96 },
    { label: 'Neo-Cyan', score: 1.00 }
  ],
  eyeHue: [
    { label: 'Amber', score: 0.15 },
    { label: 'Emerald', score: 0.45 },
    { label: 'Ice Blue', score: 0.70 },
    { label: 'Obsidian', score: 0.82 },
    { label: 'Ruby', score: 0.93 },
    { label: 'Starlight Gold', score: 1.00 }
  ],
  buildSize: [
    { label: 'Petite', score: 0.25 },
    { label: 'Standard', score: 0.20 },
    { label: 'Athletic', score: 0.60 },
    { label: 'Jumbo', score: 0.85 },
    { label: 'Colossal', score: 1.00 }
  ],
  temperament: [
    { label: 'Friendly', score: 0.15 },
    { label: 'Playful', score: 0.35 },
    { label: 'Loyal', score: 0.55 },
    { label: 'Curious', score: 0.75 },
    { label: 'Stoic Guardian', score: 0.90 },
    { label: 'Zen Sovereign', score: 1.00 }
  ],
  agility: [
    { label: 'Steady', score: 0.20 },
    { label: 'Nimble', score: 0.45 },
    { label: 'Sprinter', score: 0.72 },
    { label: 'Acrobatic', score: 0.88 },
    { label: 'Blazing', score: 1.00 }
  ],
  bondAffinity: [
    { label: 'Warm', score: 0.20 },
    { label: 'Devoted', score: 0.50 },
    { label: 'Pack Leader', score: 0.78 },
    { label: 'Empathic', score: 0.90 },
    { label: 'Soul-Bonded', score: 1.00 }
  ]
};

export const TWOOH_TWO_PETS_CATALOG = [
  // Tier 1: Common ($1,000 - $3,000)
  { id: 'cat_am_shorthair', tier: 1, category: 'Cat', name: 'American Shorthair', adultPrice: 1100 },
  { id: 'cat_tuxedo', tier: 1, category: 'Cat', name: 'Tuxedo Shorthair', adultPrice: 1400 },
  { id: 'dog_labrador', tier: 1, category: 'Dog', name: 'Labrador Retriever', adultPrice: 1800 },
  { id: 'dog_golden', tier: 1, category: 'Dog', name: 'Golden Retriever', adultPrice: 2100 },
  { id: 'dog_shihtzu', tier: 1, category: 'Dog', name: 'Shih Tzu', adultPrice: 2300 },
  { id: 'bird_conure', tier: 1, category: 'Bird', name: 'Sun Conure Parrot', adultPrice: 2500 },
  { id: 'dog_frenchie', tier: 1, category: 'Dog', name: 'French Bulldog', adultPrice: 2900 },

  // Tier 2: Uncommon ($3,001 - $10,000)
  { id: 'rep_bearded_dragon', tier: 2, category: 'Reptile', name: 'Bearded Dragon', adultPrice: 3800 },
  { id: 'cat_maine_coon', tier: 2, category: 'Cat', name: 'Maine Coon', adultPrice: 4600 },
  { id: 'dog_poodle', tier: 2, category: 'Dog', name: 'Standard Poodle', adultPrice: 5400 },
  { id: 'cat_bengal', tier: 2, category: 'Cat', name: 'Bengal Leopard Cat', adultPrice: 6800 },
  { id: 'dog_bully', tier: 2, category: 'Dog', name: 'American Bully', adultPrice: 7500 },
  { id: 'bird_african_grey', tier: 2, category: 'Bird', name: 'African Grey Parrot', adultPrice: 8400 },
  { id: 'dog_labradoodle', tier: 2, category: 'Dog', name: 'Labradoodle', adultPrice: 9500, isNaturalCrossBreed: true },

  // Tier 3: Rare ($10,001 - $25,000)
  { id: 'aqua_axolotl', tier: 3, category: 'Aquatic', name: 'Axolotl', adultPrice: 12500, tankOnly: true },
  { id: 'rep_green_iguana', tier: 3, category: 'Reptile', name: 'Green Iguana', adultPrice: 14500 },
  { id: 'cat_sphynx', tier: 3, category: 'Cat', name: 'Sphynx', adultPrice: 16000 },
  { id: 'rep_ball_python', tier: 3, category: 'Reptile', name: 'Royal Ball Python', adultPrice: 18500 },
  { id: 'bird_scarlet_macaw', tier: 3, category: 'Bird', name: 'Scarlet Macaw', adultPrice: 21000 },
  { id: 'dog_cane_corso', tier: 3, category: 'Dog', name: 'Cane Corso', adultPrice: 23500 },

  // Tier 4: Epic / Exotic ($25,001 - $100,000)
  { id: 'dog_bully_corso', tier: 4, category: 'Dog', name: 'Bully-Corso', adultPrice: 34000, isNaturalCrossBreed: true },
  { id: 'bird_cockatoo', tier: 4, category: 'Bird', name: 'Umbrella Cockatoo', adultPrice: 48000 },
  { id: 'rep_emerald_boa', tier: 4, category: 'Reptile', name: 'Emerald Tree Boa', adultPrice: 65000 },

  // Tier 5: Sovereign Cross-Breed ($100,000 - $500,000)
  { id: 'rep_twooh_viper', tier: 5, category: 'Reptile', name: 'Twooh-Two Viper', adultPrice: 165000, isNaturalCrossBreed: true },

  // Tier 6: Mythic ($500,000+)
  { id: 'bird_phoenix_macaw', tier: 6, category: 'Mythic', name: 'Phoenix Macaw', adultPrice: 550000 }
];

export const AQUARIUM_PET_FISH = [
  { id: 'aq_neon_tetra', name: 'Neon Tetra School', price: 95 },
  { id: 'aq_betta', name: 'Crown-Tail Betta', price: 180 },
  { id: 'aq_guppy', name: 'Solar Fancy Guppy', price: 260 },
  { id: 'aq_angelfish', name: 'Marble Angelfish', price: 480 },
  { id: 'aq_clownfish', name: 'Harbor Clownfish', price: 750 },
  { id: 'aq_discus', name: 'Turquoise Discus', price: 1200 },
  { id: 'aq_koi', name: 'Blossom Kohaku Koi', price: 1950 },
  { id: 'aq_seahorse', name: 'Golden Seahorse', price: 2800 },
  { id: 'aq_stingray', name: 'Polka-Dot Freshwater Ray', price: 3900 },
  { id: 'aq_arowana', name: 'Twooh-Two Gold Arowana', price: 5000 }
];
export const WILD_FISH_SPECIES = [
  // Common (12)
  { id: 'wf_bluegill', name: 'Bluegill Sunfish', rarity: 'Common', value: 45 },
  { id: 'wf_perch', name: 'Yellow Perch', rarity: 'Common', value: 55 },
  { id: 'wf_crappie', name: 'White Crappie', rarity: 'Common', value: 65 },
  { id: 'wf_bullhead', name: 'Brown Bullhead', rarity: 'Common', value: 75 },
  { id: 'wf_shad', name: 'Hickory Shad', rarity: 'Common', value: 85 },
  { id: 'wf_carp', name: 'Common River Carp', rarity: 'Common', value: 95 },
  { id: 'wf_chub', name: 'Creek Chub', rarity: 'Common', value: 50 },
  { id: 'wf_dace', name: 'Blacknose Dace', rarity: 'Common', value: 40 },
  { id: 'wf_mullet', name: 'Striped Mullet', rarity: 'Common', value: 80 },
  { id: 'wf_croaker', name: 'Harbor Croaker', rarity: 'Common', value: 90 },
  { id: 'wf_spot', name: 'Bay Spot', rarity: 'Common', value: 70 },
  { id: 'wf_menhaden', name: 'Silver Menhaden', rarity: 'Common', value: 60 },
  // Uncommon (10)
  { id: 'wf_largemouth', name: 'Largemouth Bass', rarity: 'Uncommon', value: 165 },
  { id: 'wf_smallmouth', name: 'Smallmouth Bass', rarity: 'Uncommon', value: 185 },
  { id: 'wf_channel_cat', name: 'Channel Catfish', rarity: 'Uncommon', value: 210 },
  { id: 'wf_chain_pickerel', name: 'Chain Pickerel', rarity: 'Uncommon', value: 230 },
  { id: 'wf_walleye', name: 'Golden Walleye', rarity: 'Uncommon', value: 260 },
  { id: 'wf_flounder', name: 'Summer Flounder', rarity: 'Uncommon', value: 280 },
  { id: 'wf_weakfish', name: 'Spotted Weakfish', rarity: 'Uncommon', value: 295 },
  { id: 'wf_blue_crab', name: 'Jumbo Blue Crab', rarity: 'Uncommon', value: 240 },
  { id: 'wf_eel', name: 'American River Eel', rarity: 'Uncommon', value: 220 },
  { id: 'wf_bowfin', name: 'Emerald Bowfin', rarity: 'Uncommon', value: 310 },
  // Rare (8)
  { id: 'wf_striped_bass', name: 'Trophy Striped Bass', rarity: 'Rare', value: 520 },
  { id: 'wf_blue_catfish', name: 'Monster Blue Catfish', rarity: 'Rare', value: 640 },
  { id: 'wf_snakehead', name: 'Northern Snakehead', rarity: 'Rare', value: 580 },
  { id: 'wf_red_drum', name: 'Copper Red Drum', rarity: 'Rare', value: 690 },
  { id: 'wf_cobia', name: 'Harbor Cobia', rarity: 'Rare', value: 760 },
  { id: 'wf_muskie', name: 'Tiger Muskie', rarity: 'Rare', value: 820 },
  { id: 'wf_brook_trout', name: 'Heritage Brook Trout', rarity: 'Rare', value: 610 },
  { id: 'wf_spanish_mackerel', name: 'King Spanish Mackerel', rarity: 'Rare', value: 730 },
  // Legendary / Mythic Catch (6)
  { id: 'wf_sturgeon', name: 'Atlantic Sturgeon', rarity: 'Legendary', value: 1450 },
  { id: 'wf_paddlefish', name: 'Ancient Paddlefish', rarity: 'Legendary', value: 1680 },
  { id: 'wf_tarpon', name: 'Silver King Tarpon', rarity: 'Legendary', value: 1950 },
  { id: 'wf_golden_bass', name: 'Twooh-Two Golden Bass', rarity: 'Mythic', value: 2800 },
  { id: 'wf_blossom_koi', name: 'Imperial Blossom Koi', rarity: 'Mythic', value: 3400 },
  { id: 'wf_leviathan_cat', name: 'Abyssal Channel Leviathan', rarity: 'Mythic', value: 4200 }
];

export class WildlifeAndPetShopEngine {
  static rollSixGeneticTraits() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const traits = {
      coatOrScaleMorph: pick(PET_GENETIC_TRAIT_POOLS.coatOrScaleMorph),
      eyeHue: pick(PET_GENETIC_TRAIT_POOLS.eyeHue),
      buildSize: pick(PET_GENETIC_TRAIT_POOLS.buildSize),
      temperament: pick(PET_GENETIC_TRAIT_POOLS.temperament),
      agility: pick(PET_GENETIC_TRAIT_POOLS.agility),
      bondAffinity: pick(PET_GENETIC_TRAIT_POOLS.bondAffinity)
    };
    const avgScore =
      (traits.coatOrScaleMorph.score +
        traits.eyeHue.score +
        traits.buildSize.score +
        traits.temperament.score +
        traits.agility.score +
        traits.bondAffinity.score) / 6;

    const traitRarityPct = Math.round(avgScore * 100);
    return { traits, traitRarityPct };
  }

  static getAdoptionPricing(speciesId, isBaby = false, rolledGenetics = null) {
    const spec = TWOOH_TWO_PETS_CATALOG.find((p) => p.id === speciesId);
    if (!spec) return null;

    const bracket = PET_TIER_BRACKETS[spec.tier] || PET_TIER_BRACKETS[1];
    const genetics = rolledGenetics || this.rollSixGeneticTraits();
    const rarityRatio = Math.max(0, Math.min(1, genetics.traitRarityPct / 100));

    const span = bracket.maxPrice - bracket.minPrice;
    const traitAdjustedAdultPrice = Math.round(bracket.minPrice + span * rarityRatio);

    const adoptionPrice = isBaby ? Math.round(traitAdjustedAdultPrice * bracket.babyMult) : traitAdjustedAdultPrice;
    const kennelSellBackValue = Math.round(traitAdjustedAdultPrice * 0.50);
    const maxMarketListPrice = spec.tier >= 3 ? Math.round(traitAdjustedAdultPrice * 1.25) : null;

    return {
      species: spec,
      isBaby,
      genetics: genetics.traits,
      traitRarityPct: genetics.traitRarityPct,
      hasHighRarityBuff: genetics.traitRarityPct > 75,
      traitAdjustedAdultPrice,
      adoptionPrice,
      kennelSellBackValue,
      maxMarketListPrice,
      isSerialized: false
    };
  }

  static validateRarePetMarketPrice(petRecord, requestedPrice) {
    if (!petRecord || petRecord.species.tier < 3) {
      return { ok: false, reason: 'Only Rare (Tier 3+) or higher pets can be listed on the P2P Market.' };
    }
    const maxAllowed = Math.round(petRecord.traitAdjustedAdultPrice * 1.25);
    if (requestedPrice > maxAllowed) {
      return {
        ok: false,
        reason: `Max 25% profit cap exceeded ($${maxAllowed.toLocaleString()} max for this pet).`,
        clampedPrice: maxAllowed
      };
    }
    return { ok: true, listPrice: Math.max(1, Math.round(requestedPrice)) };
  }

  static syncHighRarityPetBuff(state, activePetRecord) {
    state.activeBuffs = state.activeBuffs || [];
    const buffId = 'PET_HIGH_RARITY_75_BUFF';
    const existingIdx = state.activeBuffs.findIndex((b) => b.id === buffId);

    const qualifies = Boolean(activePetRecord && activePetRecord.traitRarityPct > 75);
    if (qualifies) {
      const buffObj = {
        id: buffId,
        source: `Elite Trait Companion (${activePetRecord.species.name} • ${activePetRecord.traitRarityPct}% Rare)`,
        luckPercent: 1,
        expiresAt: Date.now() + 24 * 60 * 60 * 1000
      };
      if (existingIdx >= 0) state.activeBuffs[existingIdx] = buffObj;
      else state.activeBuffs.push(buffObj);
      return { active: true, traitRarityPct: activePetRecord.traitRarityPct };
    } else {
      if (existingIdx >= 0) state.activeBuffs.splice(existingIdx, 1);
      return { active: false, traitRarityPct: activePetRecord?.traitRarityPct || 0 };
    }
  }

  static generateSixHourRestock(lobbyPlayerCount = 12) {
    const lowPopLobby = lobbyPlayerCount < 16;
    const shelf = [];
    let rareOrHigherCount = 0;

    while (shelf.length < 6) {
      const candidate = TWOOH_TWO_PETS_CATALOG[Math.floor(Math.random() * TWOOH_TWO_PETS_CATALOG.length)];
      if (candidate.tier >= 3) {
        if (lowPopLobby && rareOrHigherCount >= 1) continue;
        rareOrHigherCount++;
      }
      const isBaby = Math.random() < 0.25;
      const pricing = this.getAdoptionPricing(candidate.id, isBaby);
      shelf.push({
        slotId: `pet_slot_${shelf.length + 1}`,
        ...pricing,
        claimedByPlayer: false
      });
    }
    return shelf;
  }
}
// ============================================================================
// UNIVERSE #202 — FISHING SYSTEM CATALOG, WEIGHT/SCORE ENGINE & EXHAUSTION CONFIG
// ============================================================================

export const FISHING_LOCATIONS = {
  SW_PIER: {
    id: 'SW_PIER',
    name: 'SW Main Pier',
    fullName: 'SW Waterfront Main Pier (Balanced Waters)',
    waterStyle: 'Potomac Channel & Wharf Pilings',
    hasBoatCharter: true,
    boatCharterFee: 500,
    favoredIds: []
  },
  NW_CREEK: {
    id: 'NW_CREEK',
    name: 'NW Creek Gorge',
    fullName: 'NW Rock Creek Gorge',
    waterStyle: 'Shaded Boulder Rapids & Pools',
    hasBoatCharter: false,
    boatCharterFee: 0,
    favoredIds: ['wf_brook_trout', 'wf_smallmouth', 'wf_chub', 'wf_dace', 'wf_muskie', 'wf_paddlefish']
  },
  NE_LAKE: {
    id: 'NE_LAKE',
    name: 'NE Lotus Lake',
    fullName: 'NE Ourboretum Lotus Lake',
    waterStyle: 'Still Lilypad Sanctuary',
    hasBoatCharter: false,
    boatCharterFee: 0,
    favoredIds: ['wf_bluegill', 'wf_crappie', 'wf_carp', 'wf_largemouth', 'wf_walleye', 'wf_blossom_koi', 'wf_golden_bass']
  },
  SE_RIVER: {
    id: 'SE_RIVER',
    name: 'SE Riverbank',
    fullName: 'SE Anacostia Riverbank',
    waterStyle: 'Deep Industrial Trench & Silt Flats',
    hasBoatCharter: false,
    boatCharterFee: 0,
    favoredIds: ['wf_channel_cat', 'wf_bullhead', 'wf_snakehead', 'wf_blue_catfish', 'wf_red_drum', 'wf_sturgeon', 'wf_leviathan_cat']
  }
};

export const SCALE_VARIANTS = [
  { id: 'STANDARD', label: 'Standard', mult: 1.00, weight: 65, badgeColor: '#94a3b8' },
  { id: 'SPECKLED', label: 'River-Striped', mult: 1.15, weight: 20, badgeColor: '#38bdf8' },
  { id: 'GOLDEN', label: 'Golden-Scale', mult: 1.35, weight: 10, badgeColor: '#facc15' },
  { id: 'IRIDESCENT', label: 'Neo-202 Iridescent', mult: 1.60, weight: 5, badgeColor: '#e879f9' }
];

export const SIZE_WEIGHT_RANGES = {
  SMALL:  { minLbs: 0.4,  maxLbs: 3.2,  tierPoints: 100 },
  MEDIUM: { minLbs: 3.3,  maxLbs: 14.5, tierPoints: 260 },
  LARGE:  { minLbs: 15.0, maxLbs: 48.0, tierPoints: 620 },
  TROPHY: { minLbs: 50.0, maxLbs: 165.0, tierPoints: 1500 }
};

export const FISHING_RODS = [
  { id: 'bamboo_cane', name: 'Wharf Bamboo Cane', powerLabel: 'Light', maxReachRatio: 0.56, accuracyBonus: 0.0, speedSteady: 1.0, rarityBonus: 0.0, price: 0 },
  { id: 'fiberglass_caster', name: 'Potomac Fiberglass Rod', powerLabel: 'Medium', maxReachRatio: 0.68, accuracyBonus: 0.04, speedSteady: 0.92, rarityBonus: 0.02, price: 350 },
  { id: 'graphite_pro', name: 'Anacostia Graphite Pro', powerLabel: 'Heavy', maxReachRatio: 0.82, accuracyBonus: 0.08, speedSteady: 0.84, rarityBonus: 0.04, price: 1100 },
  { id: 'neo_sovereign', name: 'Neo-202 Sovereign Rod', powerLabel: 'Apex', maxReachRatio: 0.95, accuracyBonus: 0.13, speedSteady: 0.76, rarityBonus: 0.06, price: 2800 }
];

export const FISHING_BAITS = [
  { id: 'earthworms', name: 'Live Earthworms', focusLabel: 'All-Purpose Starter', rarityShift: 0.0, biteBonus: 0.0, reelEase: 0.0, infinite: true, packSize: 0, price: 0 },
  { id: 'river_minnows', name: 'Silver River Minnows', focusLabel: 'Uncommon & Bass Focus', rarityShift: 0.35, biteBonus: 0.04, reelEase: 0.05, infinite: false, packSize: 15, price: 120 },
  { id: 'crankbait_lure', name: 'Deep-Diving Crankbait', focusLabel: 'Rare Predator Focus', rarityShift: 0.70, biteBonus: 0.07, reelEase: 0.10, infinite: false, packSize: 12, price: 320 },
  { id: 'neo_pheromone_jig', name: 'Neo-202 Apex Jig', focusLabel: 'Legendary & Mythic Lure', rarityShift: 1.0, biteBonus: 0.10, reelEase: 0.16, infinite: false, packSize: 8, price: 750 }
];

export const CATCH_COOLERS = [
  { id: 'starter_bucket', name: '5-Gal Pier Bucket', capacity: 4, valueMult: 1.00, price: 0 },
  { id: 'insulated_box', name: 'Marine Ice Chest', capacity: 8, valueMult: 1.12, price: 450 },
  { id: 'cryo_vault', name: 'District Cryo-Vault', capacity: 14, valueMult: 1.25, price: 1400 },
  { id: 'neo_stasis_pod', name: 'Neo-202 Stasis Cooler', capacity: 20, valueMult: 1.40, price: 3200 }
];

export const MYSTERY_CONTAINER_STYLES = [
  { id: 'briefcase', name: 'Waterlogged Briefcase', color: '#78350f' },
  { id: 'tackle_chest', name: 'Sunken Tackle Chest', color: '#1e3a8a' },
  { id: 'brass_canister', name: 'Sealed Brass Canister', color: '#b45309' },
  { id: 'ammo_box', name: 'Rusted Lockbox', color: '#3f6212' }
];

export const CONTAINER_TRASH_ITEMS = [
  { name: 'Soggy SmarTrip Card', scrapCash: 6 },
  { name: 'Crushed Half-Smoke Wrapper', scrapCash: 5 },
  { name: 'Tangled Monofilament Nest', scrapCash: 8 },
  { name: 'Waterlogged High-Top Sneaker', scrapCash: 10 },
  { name: 'Rusted Bike Chain', scrapCash: 12 },
  { name: 'Barnacle-Crusted Scooter Wheel', scrapCash: 15 }
];

export const EXHAUSTION_CATALOG = {
  COMMON:           { base_speed: 2.5, base_radius: 80,  required_hits: 1, time_limit: 12.0 },
  UNCOMMON:         { base_speed: 2.8, base_radius: 80,  required_hits: 1, time_limit: 10.0 },
  RARE_SMALL:       { base_speed: 2.8, base_radius: 67,  required_hits: 2, time_limit: 8.0 },
  RARE_MEDIUM:      { base_speed: 3.0, base_radius: 67,  required_hits: 2, time_limit: 8.0 },
  RARE_LARGE:       { base_speed: 2.5, base_radius: 77,  required_hits: 3, time_limit: 7.0 },
  RARE_TROPHY:      { base_speed: 2.9, base_radius: 77,  required_hits: 3, time_limit: 6.0 },
  LEGENDARY_SMALL:  { base_speed: 2.3, base_radius: 86,  required_hits: 4, time_limit: 6.0 },
  LEGENDARY_MEDIUM: { base_speed: 1.9, base_radius: 108, required_hits: 4, time_limit: 5.5 },
  LEGENDARY_LARGE:  { base_speed: 2.1, base_radius: 108, required_hits: 5, time_limit: 5.0 },
  LEGENDARY_TROPHY: { base_speed: 2.2, base_radius: 108, required_hits: 5, time_limit: 4.5 },
  MYSTERY_CRATE:    { base_speed: 2.4, base_radius: 84,  required_hits: 2, time_limit: 10.0 }
};
export function inferSizeClass(fish) {
  if (!fish) return 'SMALL';
  const r = (fish.rarity || 'Common').toUpperCase();
  if (r === 'MYTHIC') return 'TROPHY';
  if (r === 'LEGENDARY') return fish.id === 'wf_sturgeon' ? 'TROPHY' : 'LARGE';
  if (r === 'RARE') return ['wf_blue_catfish', 'wf_muskie', 'wf_red_drum', 'wf_cobia'].includes(fish.id) ? 'LARGE' : 'MEDIUM';
  if (r === 'UNCOMMON') return ['wf_channel_cat', 'wf_flounder', 'wf_bowfin'].includes(fish.id) ? 'MEDIUM' : 'SMALL';
  return 'SMALL';
}

export function getExhaustionTierKey(fish) {
  if (!fish || fish.isContainer) return 'MYSTERY_CRATE';
  const r = (fish.rarity || 'Common').toUpperCase();
  const sz = inferSizeClass(fish);
  if (r === 'COMMON') return 'COMMON';
  if (r === 'UNCOMMON') return 'UNCOMMON';
  if (r === 'RARE') return `RARE_${sz}`;
  return `LEGENDARY_${sz}`;
}

export function rollDepthWaitSeconds(depthRatio) {
  if (depthRatio < 0.35) return 4.0 + Math.random() * 4.0;      // Shallow: 4–8s
  if (depthRatio < 0.70) return 8.0 + Math.random() * 2.0;      // Mid-Water: 8–10s
  return 10.0 + Math.random() * 2.0;                            // Deep Trench: 10–12s
}

export function rollNextContainerCastInterval() {
  return 6 + Math.floor(Math.random() * 2);                     // 6–7 casts
}

export function rollScaleVariant(depthRatio = 0.5, bullseyeHit = false) {
  const bonus = (depthRatio * 6) + (bullseyeHit ? 10 : 0);
  const weights = SCALE_VARIANTS.map((v, idx) =>
    idx === 0 ? Math.max(40, v.weight - bonus) : v.weight + bonus / 3
  );
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < SCALE_VARIANTS.length; i++) {
    r -= weights[i];
    if (r <= 0) return SCALE_VARIANTS[i];
  }
  return SCALE_VARIANTS[0];
}

export function rollCatchWeightAndScore(fish, variant, depthRatio = 0.5, bullseyeHit = false) {
  const sz = inferSizeClass(fish);
  const range = SIZE_WEIGHT_RANGES[sz] || SIZE_WEIGHT_RANGES.SMALL;
  const weightSkew = Math.min(1, Math.random() * 0.72 + depthRatio * 0.18 + (bullseyeHit ? 0.10 : 0));
  const weightLbs = Number((range.minLbs + (range.maxLbs - range.minLbs) * weightSkew).toFixed(2));
  const weightRatio = (weightLbs - range.minLbs) / Math.max(0.1, range.maxLbs - range.minLbs);

  const tierUpper = (fish.rarity || 'Common').toUpperCase();
  const tierMult =
    tierUpper === 'MYTHIC' ? 4.0 :
    tierUpper === 'LEGENDARY' ? 2.8 :
    tierUpper === 'RARE' ? 1.8 :
    tierUpper === 'UNCOMMON' ? 1.3 : 1.0;

  const score = Math.round(range.tierPoints * tierMult * (1 + weightRatio * 0.85) * (variant?.mult || 1.0));
  const cashValue = Math.round((fish.value || 50) * (1 + weightRatio * 0.25) * (variant?.mult || 1.0));
  return { sizeClass: sz, weightLbs, score, cashValue };
}

export function rollSpeciesForCast({ locationId, distRatio, depthRatio, bait, rod, boatCharterActive, isContainerFish = false }) {
  const loc = FISHING_LOCATIONS[locationId] || FISHING_LOCATIONS.SW_PIER;

  let pCommon, pUncommon, pRare, pApex;
  if (isContainerFish) {
    // 24% Common, 22% Uncommon, 20% Rare, 18% Legendary, 16% Mythic
    pCommon = 24;
    pUncommon = 22;
    pRare = 20;
    pApex = 34;
  } else {
    const depthDistFactor = Math.min(1, distRatio * 0.45 + depthRatio * 0.55);
    const gearFactor = Math.min(1,
      (bait?.rarityShift || 0) * 0.55 +
      (rod?.rarityBonus || 0) * 2.5 +
      (boatCharterActive && loc.hasBoatCharter ? 0.22 : 0)
    );
    const totalShift = Math.min(1, depthDistFactor * 0.48 + gearFactor * 0.52);

    pCommon = 52 - 13 * totalShift;
    pUncommon = 36 + 4 * totalShift;
    pRare = 10 + 6 * totalShift;
    pApex = 2 + 3 * totalShift;
  }

  let roll = Math.random() * (pCommon + pUncommon + pRare + pApex);
  let chosenRarity = 'Common';
  if (roll < pCommon) {
    chosenRarity = 'Common';
  } else if (roll < pCommon + pUncommon) {
    chosenRarity = 'Uncommon';
  } else if (roll < pCommon + pUncommon + pRare) {
    chosenRarity = 'Rare';
  } else if (isContainerFish) {
    chosenRarity = Math.random() < (18 / 34) ? 'Legendary' : 'Mythic';
  } else {
    chosenRarity = Math.random() < 0.65 ? 'Legendary' : 'Mythic';
  }

  const candidates = WILD_FISH_SPECIES.filter((s) => s.rarity === chosenRarity);
  const pool = candidates.length > 0 ? candidates : WILD_FISH_SPECIES.filter((s) => s.rarity === 'Common');

  const weighted = pool.map((s) => ({
    species: s,
    weight: loc.favoredIds.includes(s.id) ? 3.0 : 1.0
  }));

  const sumW = weighted.reduce((acc, item) => acc + item.weight, 0);
  let pick = Math.random() * sumW;
  for (const entry of weighted) {
    pick -= entry.weight;
    if (pick <= 0) return entry.species;
  }
  return weighted[0].species;
}

export function resolveMysteryContainer({ locationId, distRatio, depthRatio, bait, rod, boatCharterActive }) {
  const roll = Math.random();
  if (roll < 0.45) {
    const junk = CONTAINER_TRASH_ITEMS[Math.floor(Math.random() * CONTAINER_TRASH_ITEMS.length)];
    return { type: 'TRASH', item: junk, cashAwarded: junk.scrapCash };
  }
  if (roll < 0.80) {
    const fish = rollSpeciesForCast({
      locationId, distRatio, depthRatio, bait, rod, boatCharterActive, isContainerFish: true
    });
    const variant = rollScaleVariant(depthRatio, false);
    return { type: 'FISH', fish, variant };
  }
  const scaleFactor = Math.min(1, depthRatio * 0.55 + (bait?.rarityShift || 0) * 0.3);
  const cashAwarded = Math.round(50 + scaleFactor * 350);
  return { type: 'CASH', cashAwarded };
}
