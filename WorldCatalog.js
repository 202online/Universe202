/**
 * ============================================================================
 * UNIVERSE #202 — CORE/WORLDCATALOG.JS (STAGES 0–4 LOCKED)
 * ============================================================================
 */

export const WORLD_CATALOG = {
  neighborhoods: {
    NW: { name: 'Blossom Heights', flagship: 'NW Mega Sports Complex', water: 'Capital Crest Lake' },
    NE: { name: 'Origin Square North', flagship: 'NE Entertainment Hub & Chroma Club', water: 'Beltway River Bend' },
    SW: { name: 'Harbor Point', flagship: 'Unified X Games Megaplex & Snow Dome', water: 'Monumental Basin' },
    SE: { name: 'Foundry Row', flagship: 'Gridlock Demolition Bowl', water: 'Willow Stream' }
  },

  // Streamlined 2-Word Daily Shops
  dailyShops: [
    '202 CarryOut',
    'Origin Mart',
    '202 Threads',
    'Crown Vault',
    '202 Pets',
    'Theater Two',
    'Channel 1'
  ],

  // 4 Color-Coded Metro Rail Lines
  metroLines: [
    { id: 'GOLD', name: 'Gold Line', color: '#FFD76E' },
    { id: 'BLOSSOM', name: 'Blossom Line', color: '#FFB7C5' },
    { id: 'HARBOR', name: 'Harbor Line', color: '#00E5FF' },
    { id: 'FOUNDRY', name: 'Foundry Line', color: '#E07A5F' }
  ],

  // 8-Tier Housing Progression
  housingProgression: [
    { tier: 1, name: 'Metro Studio', price: 25000 },
    { tier: 2, name: 'Classic Brick Rowhouse', price: 45000 },
    { tier: 3, name: 'Blossom Townhome', price: 85000 },
    { tier: 4, name: 'Metro-View Apartment', price: 115000 },
    { tier: 5, name: 'Harbor Loft Condo', price: 195000 },
    { tier: 6, name: 'Neo-Deco High-End Apartment', price: 275000 },
    { tier: 7, name: 'Corner Sky-Condo', price: 620000 },
    { tier: 8, name: 'District Sovereign Mansion', price: 1250000 }
  ],

  // Finalized 2-Word Gridlock Paint Finishes
  gridlockPaints: [
    'Matte Stealth',
    'Chrome Mirror',
    'Pearl Gloss',
    'Satin Bronze',
    'Neon Shift',
    'Forged Carbon'
  ],

  // Finalized 2-Word Fishing Poles & Fish Cooler Tiers
  fishingPoles: [
    'Bamboo Starter',
    'Fiberglass Pro',
    'Carbon Spin',
    'Titanium Offshore',
    'Sovereign Gold'
  ],

  fishCoolers: [
    'Pocket Bucket',
    'Cedar Crate',
    'Insulated Chest',
    'Cryo Vault',
    'Trophy Tank'
  ]
};
