// Universe202/Core/GridlockGarageCatalog.js
// GRIDLOCK CHOP-SHOP & PERFORMANCE GARAGE CATALOG
// ENGINE TUNING, TWIN-TURBO KITS, TIRES, DERBY ARMOR & DISTRICT PAINTS

export const GARAGE_PERFORMANCE_PARTS = [
  // ==================== ENGINE & FORCED INDUCTION ====================
  {
    id: 'part_ecu_stage1',
    slot: 'engine',
    name: 'District Street ECU Flash (Stage 1)',
    speedBonus: 8,
    handlingBonus: 2,
    armorBonus: 0,
    price: 1200,
    desc: 'Remaps fuel & ignition timing for crisper throttle across avenues.'
  },
  {
    id: 'part_twin_turbo',
    slot: 'engine',
    name: 'Foundry Twin-Turbo Manifold (Stage 2)',
    speedBonus: 18,
    handlingBonus: 3,
    armorBonus: 0,
    price: 4800,
    desc: 'High-boost twin-scroll setup built for straight-line pulls.'
  },
  {
    id: 'part_hyper_core',
    slot: 'engine',
    name: 'Crown Vault V12 Hybrid Crate',
    speedBonus: 32,
    handlingBonus: 5,
    armorBonus: 0,
    price: 16500,
    desc: 'Track-spec hybrid powertrain pushing maximum top-end velocity.'
  },

  // ==================== TIRES & SUSPENSION ====================
  {
    id: 'part_sport_coilovers',
    slot: 'suspension',
    name: 'Potomac Adjustable Coilovers',
    speedBonus: 2,
    handlingBonus: 10,
    armorBonus: 0,
    price: 1600,
    desc: 'Drops ride height and sharpens cornering bite on tight city turns.'
  },
  {
    id: 'part_allweather_slicks',
    slot: 'tires',
    name: 'Twooh Two All-Weather Grip Tires',
    speedBonus: 3,
    handlingBonus: 14,
    armorBonus: 0,
    price: 2400,
    desc: 'Maintains high traction even when District rain makes asphalt slick.'
  },

  // ==================== GRIDLOCK DERBY ARMOR ====================
  {
    id: 'part_roll_cage',
    slot: 'armor',
    name: 'Coliseum Chromoly Roll Cage',
    speedBonus: -2,
    handlingBonus: 2,
    armorBonus: 25,
    price: 2800,
    desc: 'Reinforces cabin rigidity for Gridlock Demolition Derby heats.'
  },
  {
    id: 'part_ram_bumper',
    slot: 'armor',
    name: 'Foundry Ironclad Ramming Bullbar',
    speedBonus: -3,
    handlingBonus: -1,
    armorBonus: 45,
    price: 6200,
    desc: 'Heavy welded steel front bumper built to absorb heavy T-bone hits.'
  }
];

export const GARAGE_PAINT_FINISHES = [
  { id: 'paint_cobalt', name: 'Potomac Cobalt Blue', hex: '#0284c7', price: 0, finish: 'Gloss' },
  { id: 'paint_cherry', name: 'Blossom Cherry Metallic', hex: '#f43f5e', price: 650, finish: 'Metallic' },
  { id: 'paint_gold', name: 'Chuck Brown Plaza Gold', hex: '#F59E0B', price: 1100, finish: 'Pearl' },
  { id: 'paint_emerald', name: 'Ourboretum Emerald Shift', hex: '#10B981', price: 1400, finish: 'Chameleon' },
  { id: 'paint_obsidian', name: 'Crown Vault Matte Obsidian', hex: '#0f172a', price: 2500, finish: 'Stealth Matte' },
  { id: 'paint_neon_cyan', name: 'Channel 1 Cyber Cyan', hex: '#38BDF8', price: 3200, finish: 'Neon Glow' }
];
export class GridlockGarageManager {
  static ensureGarageState(state) {
    if (!state) return;
    state.vehicleMods = state.vehicleMods || {};
    state.unlockedGridlockPaints = state.unlockedGridlockPaints || ['paint_cobalt'];
    state.unlockedGridlockCars = state.unlockedGridlockCars || [];
  }

  static getVehicleBuild(state, vehicleId = 'default_ride') {
    this.ensureGarageState(state);
    state.vehicleMods[vehicleId] = state.vehicleMods[vehicleId] || {
      engine: null,
      suspension: null,
      tires: null,
      armor: null,
      paintId: 'paint_cobalt'
    };
    return state.vehicleMods[vehicleId];
  }

  static getBuildStatTotals(state, vehicleId = 'default_ride') {
    const build = this.getVehicleBuild(state, vehicleId);
    let speedBonus = 0;
    let handlingBonus = 0;
    let armorBonus = 0;

    for (const slot of ['engine', 'suspension', 'tires', 'armor']) {
      const partId = build[slot];
      if (!partId) continue;
      const part = GARAGE_PERFORMANCE_PARTS.find((p) => p.id === partId);
      if (part) {
        speedBonus += part.speedBonus;
        handlingBonus += part.handlingBonus;
        armorBonus += part.armorBonus;
      }
    }

    const paint = GARAGE_PAINT_FINISHES.find((p) => p.id === build.paintId) || GARAGE_PAINT_FINISHES[0];
    return { build, speedBonus, handlingBonus, armorBonus, paint };
  }

  static installPart(state, vehicleId, partId, helpers) {
    const part = GARAGE_PERFORMANCE_PARTS.find((p) => p.id === partId);
    if (!part) return { ok: false, reason: 'Performance part not found.' };

    const build = this.getVehicleBuild(state, vehicleId);
    if (build[part.slot] === part.id) {
      return { ok: false, reason: `${part.name} is already installed!` };
    }

    if ((state.cash || 0) < part.price) {
      return { ok: false, reason: `Need $${part.price.toLocaleString()} Wallet Cash for ${part.name}.` };
    }

    if (helpers?.logTx) helpers.logTx(`Chop-Shop Part: ${part.name}`, -part.price);
    else state.cash -= part.price;

    build[part.slot] = part.id;
    helpers?.grantSkillXp?.('auto_mechanic', 85, `Installed ${part.name}`);
    return { ok: true, part };
  }

  static applyPaint(state, vehicleId, paintId, helpers) {
    this.ensureGarageState(state);
    const paint = GARAGE_PAINT_FINISHES.find((p) => p.id === paintId);
    if (!paint) return { ok: false, reason: 'Paint finish not found.' };

    const build = this.getVehicleBuild(state, vehicleId);
    const alreadyOwned = state.unlockedGridlockPaints.includes(paint.id) || paint.price === 0;

    if (!alreadyOwned) {
      if ((state.cash || 0) < paint.price) {
        return { ok: false, reason: `Need $${paint.price.toLocaleString()} Wallet Cash for ${paint.name}.` };
      }
      if (helpers?.logTx) helpers.logTx(`Chop-Shop Paint: ${paint.name}`, -paint.price);
      else state.cash -= paint.price;
      state.unlockedGridlockPaints.push(paint.id);
    }

    build.paintId = paint.id;
    return { ok: true, paint };
  }
}

window.GARAGE_PERFORMANCE_PARTS = GARAGE_PERFORMANCE_PARTS;
window.GARAGE_PAINT_FINISHES = GARAGE_PAINT_FINISHES;
window.GridlockGarageManager = GridlockGarageManager;
