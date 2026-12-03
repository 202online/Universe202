// Universe202/UI/MotorDistrictDemolition.js
// MOTOR DISTRICT DEMOLITION — CORE STANDALONE DRIVING PILLAR (CIRCUIT RACING & DEMOLITION PIT)
// 65% VELVET BURGUNDY & 24K GOLD + 35% MULTI-NEON TELEMETRY PALETTE

export const MDD_ELIGIBLE_VEHICLE_IDS = [
  'impala_96',
  'cl55_98',
  'rx7_fd',
  'esprit_96',
  'audi_ttrs',
  'lexus_gx550',
  'land_drift_coupe',
  'land_v8_muscle',
  'land_sport_roadster',
  'land_armored_rig',
  'land_mid_supercar',
  'land_electric_gt',
  'land_track_proto',
  'land_hybrid_hyper',
  'land_collector_flagship'
];
const MDD_UPGRADE_TIERS = {
  powertrain: [
    { cost: 1200, label: '+8 Speed • Forged Internals' },
    { cost: 2400, label: '+16 Speed • Twin-Scroll Turbo' },
    { cost: 4200, label: '+25 Speed • Mag-Drive Race Block' }
  ],
  suspension: [
    { cost: 1100, label: '+8 Handling • Coilover Dampers' },
    { cost: 2200, label: '+16 Handling • Active Sway Bars' },
    { cost: 3900, label: '+24 Handling • Magnetic Track Control' }
  ],
  chassis: [
    { cost: 1300, label: '+12 Armor • Roll Cage Reinforcement' },
    { cost: 2600, label: '+24 Armor • Titanium Ramming Frame' },
    { cost: 4500, label: '+38 Armor • Heavy Juggernaut Plating' }
  ],
  gadget: [
    { cost: 1200, label: '+8 Boost • High-Output Capacitor' },
    { cost: 2400, label: '+16 Boost • Overdrive Coils' },
    { cost: 4000, label: '+25 Boost • Rapid-Cycle Core' }
  ]
};

export const MDD_STOCK_LOANERS = [
    
  {
    id: 'loaner_apex_coupe',
    name: 'MDD Spec-C Coupe',
    archetype: 'Circuit Specialist',
    isLoaner: true,
    baseSpeed: 64,
    baseHandling: 82,
    baseArmor: 54,
    baseBoost: 72,
    defaultPaint: '#00F0FF',
    desc: 'Balanced rear-drive track loaner tuned for crisp corner turn-in and fast drift-spark charge.'
  },
  {
    id: 'loaner_enforcer_sedan',
    name: 'MDD Heavy Interceptor',
    archetype: 'Demolition Bruiser',
    isLoaner: true,
    baseSpeed: 58,
    baseHandling: 62,
    baseArmor: 88,
    baseBoost: 64,
    defaultPaint: '#FF2A6D',
    desc: 'Reinforced steel frame built to absorb side impacts and deliver heavy ramming force.'
  },
  {
    id: 'loaner_volt_hatch',
    name: 'MDD Volt RS Hatch',
    archetype: 'All-Rounder',
    isLoaner: true,
    baseSpeed: 61,
    baseHandling: 76,
    baseArmor: 68,
    baseBoost: 78,
    defaultPaint: '#FBBF24',
    desc: 'Nimble AWD hatchback with quick boost recovery for both Circuit and Demolition.'
  }
];

export const OWNED_VEHICLE_MDD_PROFILES = {
  impala_96: { archetype: 'Heavy Cruiser', baseSpeed: 60, baseHandling: 66, baseArmor: 86, baseBoost: 65, defaultPaint: '#1E222B' },
  cl55_98: { archetype: 'Grand Tourer', baseSpeed: 66, baseHandling: 72, baseArmor: 76, baseBoost: 70, defaultPaint: '#DCE4EE' },
  rx7_fd: { archetype: 'Apex Drift', baseSpeed: 72, baseHandling: 88, baseArmor: 56, baseBoost: 80, defaultPaint: '#FF2A6D' },
  esprit_96: { archetype: 'Mid-Engine Track', baseSpeed: 76, baseHandling: 85, baseArmor: 58, baseBoost: 78, defaultPaint: '#FBBF24' },
  audi_ttrs: { archetype: 'AWD Sprint', baseSpeed: 78, baseHandling: 86, baseArmor: 64, baseBoost: 82, defaultPaint: '#00F0FF' },
  lexus_gx550: { archetype: 'Armored SUV', baseSpeed: 64, baseHandling: 64, baseArmor: 92, baseBoost: 68, defaultPaint: '#10B981' },
  land_drift_coupe: { archetype: 'Apex Drift', baseSpeed: 70, baseHandling: 86, baseArmor: 58, baseBoost: 78, defaultPaint: '#00F0FF' },
  land_v8_muscle: { archetype: 'Heavy Striker', baseSpeed: 73, baseHandling: 68, baseArmor: 80, baseBoost: 75, defaultPaint: '#F59E0B' },
  land_sport_roadster: { archetype: 'Apex Roadster', baseSpeed: 74, baseHandling: 87, baseArmor: 55, baseBoost: 79, defaultPaint: '#FF2A6D' },
  land_armored_rig: { archetype: 'Juggernaut', baseSpeed: 62, baseHandling: 60, baseArmor: 96, baseBoost: 66, defaultPaint: '#B87A4B' },
  land_mid_supercar: { archetype: 'Track Exotic', baseSpeed: 80, baseHandling: 89, baseArmor: 60, baseBoost: 84, defaultPaint: '#A855F7' },
  land_electric_gt: { archetype: 'Torque GT', baseSpeed: 81, baseHandling: 86, baseArmor: 68, baseBoost: 88, defaultPaint: '#00F0FF' },
  land_track_proto: { archetype: 'Formula Spec', baseSpeed: 85, baseHandling: 94, baseArmor: 52, baseBoost: 86, defaultPaint: '#FBBF24' },
  land_hybrid_hyper: { archetype: 'Hyper Spec', baseSpeed: 88, baseHandling: 92, baseArmor: 62, baseBoost: 90, defaultPaint: '#A855F7' },
  land_collector_flagship: { archetype: 'Crown Flagship', baseSpeed: 90, baseHandling: 93, baseArmor: 66, baseBoost: 92, defaultPaint: '#FBBF24' }
};
export const MDD_PERF_TRACKS = [
  {
    id: 'powertrain',
    name: 'Powertrain & Boost Core',
    accent: '#00F0FF',
    statLabel: 'Top Speed & Overdrive',
    levels: [
      { lv: 1, label: 'Stage 1: Tuned ECU & Intake', bonusText: '+8 Top Speed • +10% Boost Gain' },
      { lv: 2, label: 'Stage 2: Twin-Scroll Manifold', bonusText: '+16 Top Speed • +22% Boost Gain' },
      { lv: 3, label: 'Stage 3: Motor District Race Crate', bonusText: '+25 Top Speed • +35% Boost Gain' }
    ]
  },
  {
    id: 'suspension',
    name: 'Tires & Adaptive Suspension',
    accent: '#FBBF24',
    statLabel: 'Corner Grip & Drift Window',
    levels: [
      { lv: 1, label: 'Stage 1: Sport Coilovers', bonusText: '+8 Handling • Faster Drift Spark' },
      { lv: 2, label: 'Stage 2: Semi-Slick Compound', bonusText: '+16 Handling • Wide Gold Spark Window' },
      { lv: 3, label: 'Stage 3: Active Aero & Track Slicks', bonusText: '+24 Handling • Instant Apex Bite' }
    ]
  },
  {
    id: 'chassis',
    name: 'Chassis & Ramming Frame',
    accent: '#FF2A6D',
    statLabel: 'Hull Integrity & Impact Force',
    levels: [
      { lv: 1, label: 'Stage 1: Welded Strut Bracing', bonusText: '+25 Hull HP • +12% Ram Force' },
      { lv: 2, label: 'Stage 2: Chromoly Roll Cage', bonusText: '+55 Hull HP • +25% Ram Force' },
      { lv: 3, label: 'Stage 3: Titanium Impact Subframe', bonusText: '+90 Hull HP • +40% Ram Force' }
    ]
  }
];

export const MDD_GADGETS = {
  ATTACK: [
    {
      id: 'atk_shockwave',
      name: 'Kinetic Shockwave',
      slot: 'ATTACK',
      accent: '#FF2A6D',
      icon: '📡',
      cooldownSec: 7.5,
      desc: 'Emits a radial kinetic pulse that shoves nearby rivals sideways into barriers or off apexes.',
      levelSpecs: [
        'Lv.1: 125px Radius • Moderate Knockback',
        'Lv.2: 160px Radius • Heavy Knockback + 17 Hull Dmg',
        'Lv.3: 195px Radius • High-Force Shove + 27 Hull Dmg'
      ]
    },
    {
      id: 'atk_ram_surge',
      name: 'Pneumatic Ram Surge',
      slot: 'ATTACK',
      accent: '#F59E0B',
      icon: '⚡',
      cooldownSec: 8.0,
      desc: 'Fires a short forward torque lunge that deals heavy impact damage and breaks enemy drift chains.',
      levelSpecs: [
        'Lv.1: 0.65s Surge • 1.5x Impact Dmg',
        'Lv.2: 0.75s Surge • 1.75x Impact Dmg',
        'Lv.3: 0.85s Surge • 2.0x Armor-Piercing Impact'
      ]
    },
    {
      id: 'atk_slick_dispenser',
      name: 'Slick Dispenser',
      slot: 'ATTACK',
      accent: '#A855F7',
      icon: '🛢️',
      cooldownSec: 7.0,
      desc: 'Drops a high-viscosity slick patch behind your rear bumper to spin out tailgating cars.',
      levelSpecs: [
        'Lv.1: Standard Slick • 1.4s Spin-Out',
        'Lv.2: Wide Slick • 1.8s Spin-Out',
        'Lv.3: Dual-Lane Slick • 2.2s Spin-Out'
      ]
    }
  ],
  DEFENSE: [
    {
      id: 'def_hydraulic_hop',
      name: 'Hydraulic Hop',
      slot: 'DEFENSE',
      accent: '#10B981',
      icon: '🔼',
      cooldownSec: 6.5,
      desc: 'Launches suspension vertically to clear oil slicks, ground hazards, and incoming rams.',
      levelSpecs: [
        'Lv.1: 0.65s Airborne Evade',
        'Lv.2: 0.75s Airborne + Extended Hang',
        'Lv.3: 0.85s Airborne + Landing Speed Burst'
      ]
    },
    {
      id: 'def_reactive_shield',
      name: 'Reactive Bumper Shield',
      slot: 'DEFENSE',
      accent: '#00F0FF',
      icon: '🛡️',
      cooldownSec: 8.5,
      desc: 'Projects an energy barrier around your chassis that absorbs collision damage and blocks knockbacks.',
      levelSpecs: [
        'Lv.1: 2.6s Barrier • Full Hull Protection',
        'Lv.2: 3.2s Barrier • Extended Duration',
        'Lv.3: 3.8s Barrier • Maximum Shield Window'
      ]
    },
    {
      id: 'def_strobe_flare',
      name: 'Strobe Flare',
      slot: 'DEFENSE',
      accent: '#39FF14',
      icon: '✨',
      cooldownSec: 7.5,
      desc: 'Deploys a rear optical flash that disrupts enemy tracking and scrambles AI pursuit lines.',
      levelSpecs: [
        'Lv.1: 190px Flash • 1.45s AI Scramble',
        'Lv.2: 220px Flash • 1.8s AI Scramble',
        'Lv.3: 250px Flash • 2.15s AI Scramble'
      ]
    }
  ]
};

export const MDD_SPECIAL_MOVES = [
  {
    id: 'spec_mag_rail',
    name: 'Mag-Rail Overdrive',
    accent: '#00F0FF',
    icon: '🚄',
    desc: 'Locks onto an energy line for 3.0s of invulnerable max-velocity boost.'
  },
  {
    id: 'spec_emp_dome',
    name: 'EMP Surge Dome',
    accent: '#A855F7',
    icon: '💠',
    desc: 'Disables nearby rivals’ gadgets and caps their top speed for 2.8s.'
  },
  {
    id: 'spec_nano_repair',
    name: 'Nano-Chassis Repair',
    accent: '#39FF14',
    icon: '🔋',
    desc: 'Restores 35% Hull Integrity immediately and clears active spin/slow debuffs.'
  }
];

export const MDD_PAINT_FINISHES = [
  { id: 'burgundy_velvet', name: 'District Burgundy', hex: '#7F1D3A', accent: '#FBBF24' },
  { id: 'championship_gold', name: '24K Championship Gold', hex: '#F59E0B', accent: '#FDE68A' },
  { id: 'matte_stealth', name: 'Matte Stealth', hex: '#1E222B', accent: '#94A3B8' },
  { id: 'pearl_gloss', name: 'Pearl Gloss', hex: '#F4F6F9', accent: '#E2E8F0' },
  { id: 'satin_bronze', name: 'Satin Bronze', hex: '#B87A4B', accent: '#FCD34D' },
  { id: 'chrome_mirror', name: 'Chrome Mirror', hex: '#DCE4EE', accent: '#00F0FF' },
  { id: 'forged_carbon', name: 'Forged Carbon', hex: '#12151C', accent: '#FF2A6D' },
  { id: 'neon_shift', name: 'Neon Shift Cyan', hex: '#00F0FF', accent: '#A855F7' }
];
export class MotorDistrictDemolitionController {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
    this.rafId = null;
    this.keyDownHandler = null;
    this.keyUpHandler = null;
    this.activeTab = 'PADDOCK'; // 'PADDOCK' | 'CHOPSHOP'
    this.chopSubTab = 'PERF';   // 'PERF' | 'GADGETS' | 'PAINT'
    this._ensureMddState();
  }

  _ensureMddState() {
    this.state.motorDistrictDemolition = this.state.motorDistrictDemolition || {
      appInstalled: false,
      visitedArena: false,
      selectedVehicleId: 'loaner_apex_coupe',
      vehicleBuilds: {},
      gadgetLevels: {
        atk_shockwave: 1,
        atk_ram_surge: 1,
        atk_slick_dispenser: 1,
        def_hydraulic_hop: 1,
        def_reactive_shield: 1,
        def_strobe_flare: 1
      },
      equippedAttackId: 'atk_shockwave',
      equippedDefenseId: 'def_hydraulic_hop',
      circuitMatches: 0,
      circuitWins: 0,
      demolitionMatches: 0,
      demolitionWins: 0,
      knockouts: 0,
      bestLapSec: null
    };

    const mdd = this.state.motorDistrictDemolition;
    mdd.vehicleBuilds = mdd.vehicleBuilds || {};
    mdd.gadgetLevels = mdd.gadgetLevels || {};
    for (const g of [...MDD_GADGETS.ATTACK, ...MDD_GADGETS.DEFENSE]) {
      if (!mdd.gadgetLevels[g.id]) mdd.gadgetLevels[g.id] = 1;
    }
    return mdd;
  }

  destroy() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.keyDownHandler) {
      window.removeEventListener('keydown', this.keyDownHandler, true);
      this.keyDownHandler = null;
    }
    if (this.keyUpHandler) {
      window.removeEventListener('keyup', this.keyUpHandler, true);
      this.keyUpHandler = null;
    }
    const win = document.getElementById('modal-window');
    if (win) win.style.maxWidth = '';

    // Restore overworld player & vehicle cleanly so exiting never glitches out of bounds
    const safePos = this._savedOverworldPos || { x: 110, y: 0, z: -92 };
    const pRoot = window.avatarMgr?.playerRoot;
    if (pRoot) {
      pRoot.visible = true;
      pRoot.position.set(safePos.x, safePos.y, safePos.z);
    }
    if (window.vehicleMgr?.activeMesh) {
      window.vehicleMgr.activeMesh.position.set(
        safePos.x,
        window.vehicleMgr.activeMesh.position.y || 0,
        safePos.z
      );
    }
  }



  // ==================== ELIGIBLE ROSTER & ISOLATED BUILD ENGINE ====================
  getEligibleRoster() {
    const ownedRaw = this.state.ownedVehicles || [];
    const ownedIds = ownedRaw.map((v) => (typeof v === 'object' ? v.id : v));
    const catalog = [
      ...(window.VEHICLE_MODELS || []),
      ...(window.VEHICLE_CATALOG || [])
    ];

    const eligibleOwned = [];
    for (const id of ownedIds) {
      if (!MDD_ELIGIBLE_VEHICLE_IDS.includes(id)) continue;
      if (eligibleOwned.some((x) => x.id === id)) continue;
      const meta = catalog.find((c) => c.id === id);
      const arch = OWNED_VEHICLE_MDD_PROFILES[id] || {
        archetype: 'Custom Spec',
        baseSpeed: 68,
        baseHandling: 74,
        baseArmor: 68,
        baseBoost: 72,
        defaultPaint: '#F59E0B'
      };
      eligibleOwned.push({
        id,
        name: meta?.name || String(id).replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        isLoaner: false,
        desc: 'Eligible personal vehicle registered for Motor District Demolition.',
        ...arch
      });
    }

    return [...eligibleOwned, ...MDD_STOCK_LOANERS];
  }
  getVehicleBuild(vehicleId) {
    const mdd = this._ensureMddState();
    const roster = this.getEligibleRoster();
    const spec = roster.find((v) => v.id === vehicleId) || roster.at(0);
    mdd.vehicleBuilds[spec.id] = mdd.vehicleBuilds[spec.id] || {
      powertrain: 1,
      suspension: 1,
      chassis: 1,
      paintId: 'burgundy_velvet'
    };
    return { spec, build: mdd.vehicleBuilds[spec.id] };
  }

  getComputedStats(vehicleId, tempOverclock = null) {
    const { spec, build } = this.getVehicleBuild(vehicleId);
    const pLv = build.powertrain + (tempOverclock === 'powertrain' ? 1 : 0);
    const sLv = build.suspension + (tempOverclock === 'suspension' ? 1 : 0);
    const cLv = build.chassis + (tempOverclock === 'chassis' ? 1 : 0);

    const speed = Math.min(100, spec.baseSpeed + (pLv - 1) * 8);
    const handling = Math.min(100, spec.baseHandling + (sLv - 1) * 8);
    const armor = Math.min(100, spec.baseArmor + (cLv - 1) * 9);
    const boost = Math.min(100, spec.baseBoost + (pLv - 1) * 6 + (sLv - 1) * 4);
    const paint = MDD_PAINT_FINISHES.find((p) => p.id === build.paintId) || MDD_PAINT_FINISHES.at(0);

    return {
      spec,
      build,
      paint,
      pLv,
      sLv,
      cLv,
      speed,
      handling,
      armor,
      boost,
      maxHp: 95 + armor * 1.45
    };
  }

  _isPlayerAtArena() {
    const p = window.avatarMgr?.playerRoot?.position;
    if (!p) return true;
    const dist = Math.hypot(p.x - 110, p.z - (-110));
    return dist <= 34;
  }

  // ==================== CHOP-SHOP & ROSTER ACTIONS ====================
  selectVehicle(vehicleId) {
    const mdd = this._ensureMddState();
    mdd.selectedVehicleId = vehicleId;
    window.saveState?.();
    this.openArenaHub(this.activeTab);
  }

  upgradePerfTrack(trackId) {
    const mdd = this._ensureMddState();
    const { spec, build } = this.getVehicleBuild(mdd.selectedVehicleId);
    const curLv = build[trackId] || 1;
    if (curLv >= 3) return;
    build[trackId] = curLv + 1;
    window.saveState?.();
    this.h?.addToast?.(`⚡ Upgraded ${spec.name} ${trackId.toUpperCase()} to Level ${build[trackId]}/3!`, '#FBBF24');
    this.openArenaHub('CHOPSHOP');
  }

  equipGadget(slot, gadgetId) {
    const mdd = this._ensureMddState();
    if (slot === 'ATTACK') mdd.equippedAttackId = gadgetId;
    else mdd.equippedDefenseId = gadgetId;
    window.saveState?.();
    this.openArenaHub('CHOPSHOP');
  }

  upgradeGadgetLevel(gadgetId) {
    const mdd = this._ensureMddState();
    const cur = mdd.gadgetLevels[gadgetId] || 1;
    if (cur >= 3) return;
    mdd.gadgetLevels[gadgetId] = cur + 1;
    window.saveState?.();
    this.h?.addToast?.(`🔧 Gadget tuned to Level ${mdd.gadgetLevels[gadgetId]}/3!`, '#00F0FF');
    this.openArenaHub('CHOPSHOP');
  }

  applyArenaPaint(paintId) {
    const { build } = this.getVehicleBuild(this.state.motorDistrictDemolition.selectedVehicleId);
    build.paintId = paintId;
    window.saveState?.();
    this.openArenaHub('CHOPSHOP');
  }
  // ==================== 202-OS APP STORE & PHONE APP (STARTER MINI-QUEST) ====================
  installMddApp() {
    const mdd = this._ensureMddState();
    mdd.appInstalled = true;
    window.saveState?.();
    this.h?.addToast?.('📲 Downloaded <strong>Motor District Demolition</strong> to 202-OS!', '#FBBF24');
    this.openPhoneMddApp('GUIDE');
  }

  setRouteToArena() {
    if (window.phone202?.setGpsPin) {
      window.phone202.setGpsPin('gridlock');
    } else {
      this.h?.addToast?.('🧭 GPS Route set to Motor District Demolition (SE Sector: 110, -110)!', '#00F0FF');
      this.h?.closeModal?.();
    }
  }

  openPhoneMddApp(page = 'GUIDE') {
    const mdd = this._ensureMddState();
    const roster = this.getEligibleRoster();
    if (!roster.some((v) => v.id === mdd.selectedVehicleId)) {
      mdd.selectedVehicleId = roster.at(0).id;
    }

    const atVenue = this._isPlayerAtArena();
    if (atVenue) mdd.visitedArena = true;

    const { spec, build, paint, speed, handling, armor } = this.getComputedStats(mdd.selectedVehicleId);
    const atk = MDD_GADGETS.ATTACK.find((g) => g.id === mdd.equippedAttackId) || MDD_GADGETS.ATTACK.at(0);
    const def = MDD_GADGETS.DEFENSE.find((g) => g.id === mdd.equippedDefenseId) || MDD_GADGETS.DEFENSE.at(0);

    const step1Done = mdd.visitedArena || atVenue;
    const step2Done = Boolean(mdd.selectedVehicleId);
    const step3Done = Boolean(mdd.equippedAttackId && mdd.equippedDefenseId);

    const shellTop = `
      <div style="max-width:415px; margin:0 auto; background:linear-gradient(165deg,#2b0d17 0%,#14060b 58%,#1e0911 100%); border:2px solid #FBBF24; border-radius:22px; padding:14px; color:#FFFBEB; box-shadow:0 14px 36px rgba(0,0,0,0.85), 0 0 18px rgba(251,191,36,0.22);">
        <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:8px; margin-bottom:10px; border-bottom:1px solid rgba(251,191,36,0.3); font-size:11px;">
          <button class="btn" style="padding:3px 9px; background:#3d1321; border-color:#F59E0B; color:#FDE68A;" onclick="window.phone202?.openPhone?.('drawer_0')">← Apps</button>
          <span style="font-weight:900; letter-spacing:0.06em; color:#FBBF24; text-shadow:0 0 10px rgba(251,191,36,0.5);">🏁 MOTOR DISTRICT</span>
          <button class="btn" style="padding:3px 8px; background:#3d1321; border-color:#F59E0B; color:#FDE68A;" onclick="window.phone202?.openPhone?.('home')">⌂</button>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:10px;">
          <button class="btn" style="padding:6px; font-size:11px; font-weight:800; background:${page === 'GUIDE' ? '#881337' : '#1f0911'}; border-color:${page === 'GUIDE' ? '#FBBF24' : '#592338'}; color:#FFFBEB;"
                  onclick="window.motorDistrictUI.openPhoneMddApp('GUIDE')">
            📋 Getting Started
          </button>
          <button class="btn" style="padding:6px; font-size:11px; font-weight:800; background:${page === 'TELEMETRY' ? '#881337' : '#1f0911'}; border-color:${page === 'TELEMETRY' ? '#00F0FF' : '#592338'}; color:#FFFBEB;"
                  onclick="window.motorDistrictUI.openPhoneMddApp('TELEMETRY')">
            🏎️ Garage Telemetry
          </button>
        </div>
    `;

    if (page === 'GUIDE') {
      return this.h.openModal('📱 202-OS • Motor District Demolition', shellTop + `
        <div style="background:linear-gradient(135deg,#4c0519,#1e0911); border:1.5px solid #00F0FF; border-radius:12px; padding:11px; margin-bottom:10px; box-shadow:0 0 14px rgba(0,240,255,0.2);">
          <div style="font-size:10px; font-weight:800; color:#00F0FF; letter-spacing:0.08em;">STANDALONE MOTORSPORT PILLAR</div>
          <div style="font-size:15px; font-weight:900; color:#FFFBEB; margin-top:2px;">Circuit Racing &amp; Demolition Pit</div>
          <p style="font-size:10.5px; color:#F3E8D2; margin-top:4px; line-height:1.45;">
            Compete in <strong>3-Lap Circuit Heats</strong> or <strong>Last-Car-Standing Demolition</strong>. Tune mode-locked vehicles in the isolated Arena Chop-Shop and grab Mystery Crates on track.
          </p>
        </div>

        <div style="background:#240b13; border:1.5px solid #FBBF24; border-radius:12px; padding:10px; margin-bottom:10px;">
          <div style="font-size:10.5px; font-weight:900; color:#FBBF24; letter-spacing:0.06em; margin-bottom:6px;">
            🎯 STARTER ONBOARDING MINI-QUEST
          </div>

          <div style="font-size:11px; padding:5px 0; border-bottom:1px solid #3f1928; color:${step1Done ? '#39FF14' : '#FDE68A'};">
            ${step1Done ? '✅' : '1️⃣'} <strong>Travel to SE Motor District Arena (110, -110)</strong>
            <div style="font-size:9.5px; color:#d6b89c; margin-left:18px;">Physical travel required — walk, drive, or take transit to the SE Arena.</div>
          </div>

          <div style="font-size:11px; padding:5px 0; border-bottom:1px solid #3f1928; color:${step2Done ? '#39FF14' : '#FDE68A'};">
            ${step2Done ? '✅' : '2️⃣'} <strong>Select Eligible Vehicle or Stock Loaner</strong>
            <div style="font-size:9.5px; color:#d6b89c; margin-left:18px;">Active: ${spec.name}</div>
          </div>

          <div style="font-size:11px; padding:5px 0; color:${step3Done ? '#39FF14' : '#FDE68A'};">
            ${step3Done ? '✅' : '3️⃣'} <strong>Equip 1 Attack &amp; 1 Defense Gadget</strong>
            <div style="font-size:9.5px; color:#d6b89c; margin-left:18px;">${atk.icon} ${atk.name} + ${def.icon} ${def.name}</div>
          </div>
        </div>

        ${atVenue
          ? `<button class="btn active" style="width:100%; padding:10px; background:linear-gradient(90deg,#9f1239,#d97706); border-color:#FBBF24; color:#FFFBEB; font-weight:900;"
                     onclick="window.motorDistrictUI.openArenaHub('PADDOCK')">
               🏟️ Enter Arena Paddock
             </button>`
          : `<button class="btn active" style="width:100%; padding:10px; background:#0e7490; border-color:#00F0FF; color:#FFFBEB; font-weight:800;"
                     onclick="window.motorDistrictUI.setRouteToArena()">
               🧭 Set GPS Route to SE Arena (No Fast Travel)
             </button>`}
      </div>`);
    }

    return this.h.openModal('📱 202-OS • Arena Telemetry', shellTop + `
      <div style="background:#240b13; border:1.5px solid ${paint.accent}; border-radius:12px; padding:10px; margin-bottom:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:10px; font-weight:800; color:#FBBF24;">ACTIVE ARENA CHASSIS</span>
          <span style="font-size:9.5px; padding:2px 7px; border-radius:999px; background:#4c0519; color:#FDE68A; border:1px solid #F59E0B;">
            ${spec.isLoaner ? 'STOCK LOANER' : 'OWNED SPEC'}
          </span>
        </div>
        <div style="font-size:14px; font-weight:900; color:#FFFBEB; margin-top:3px;">${spec.name}</div>
        <div style="font-size:10px; color:#d6b89c; margin-bottom:8px;">${spec.archetype} • Paint: <strong style="color:${paint.accent};">${paint.name}</strong></div>

        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px; text-align:center; font-size:10.5px;">
          <div style="background:#14060b; border:1px solid #592338; border-radius:8px; padding:6px;">
            <div style="color:#00F0FF; font-size:9px;">SPEED</div>
            <strong>${speed}</strong> <span style="color:#FBBF24; font-size:9px;">(Lv.${build.powertrain})</span>
          </div>
          <div style="background:#14060b; border:1px solid #592338; border-radius:8px; padding:6px;">
            <div style="color:#39FF14; font-size:9px;">GRIP</div>
            <strong>${handling}</strong> <span style="color:#FBBF24; font-size:9px;">(Lv.${build.suspension})</span>
          </div>
          <div style="background:#14060b; border:1px solid #592338; border-radius:8px; padding:6px;">
            <div style="color:#FF2A6D; font-size:9px;">ARMOR</div>
            <strong>${armor}</strong> <span style="color:#FBBF24; font-size:9px;">(Lv.${build.chassis})</span>
          </div>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:8px;">
        <div style="background:#240b13; border:1px solid #FF2A6D; border-radius:10px; padding:8px;">
          <div style="font-size:9px; font-weight:800; color:#FF2A6D;">ATTACK GADGET</div>
          <div style="font-size:11.5px; font-weight:800; color:#FFFBEB; margin-top:2px;">${atk.icon} ${atk.name}</div>
          <div style="font-size:10px; color:#FBBF24;">Level ${mdd.gadgetLevels[atk.id]} / 3</div>
        </div>
        <div style="background:#240b13; border:1px solid #39FF14; border-radius:10px; padding:8px;">
          <div style="font-size:9px; font-weight:800; color:#39FF14;">DEFENSE GADGET</div>
          <div style="font-size:11.5px; font-weight:800; color:#FFFBEB; margin-top:2px;">${def.icon} ${def.name}</div>
          <div style="font-size:10px; color:#FBBF24;">Level ${mdd.gadgetLevels[def.id]} / 3</div>
        </div>
      </div>

      <div style="font-size:10px; color:#d6b89c; text-align:center;">
        Visit the physical <strong>Motor District Chop-Shop</strong> in the SE Quadrant to install Lv. 1–3 upgrades.
      </div>
    </div>`);
  }
  // ==================== PHYSICAL SE ARENA HUB (PADDOCK + ISOLATED CHOP-SHOP) ====================
  _renderStatBar(label, val, neonColor) {
    return `
      <div style="margin-top:4px;">
        <div style="display:flex; justify-content:space-between; font-size:9.5px; color:#F3E8D2;">
          <span>${label}</span>
          <strong style="color:${neonColor};">${val}</strong>
        </div>
        <div style="height:5px; background:#120509; border-radius:999px; overflow:hidden; margin-top:2px;">
          <div style="width:${val}%; height:100%; background:linear-gradient(90deg,#F59E0B,${neonColor});"></div>
        </div>
      </div>
    `;
  }

  _renderLevelPips(lv, max = 3) {
    return Array.from({ length: max }, (_, i) => `
      <span style="display:inline-block; width:16px; height:6px; border-radius:3px; margin-right:3px;
                   background:${i < lv ? '#FBBF24' : '#3d1321'}; box-shadow:${i < lv ? '0 0 6px #FBBF24' : 'none'};"></span>
    `).join('');
  }
    _resolveVehicleSpec(id) {
    const loaner = MDD_STOCK_LOANERS.find((v) => v.id === id);
    if (loaner) return loaner;
    const reg = window.VEHICLE_CATALOG?.find((v) => v.id === id)
      || window.VehicleRegistry?.getById?.(id)
      || Object.values(window.VEHICLE_REGISTRY || {}).find((v) => v?.id === id);
    if (reg) {
      return {
        id: reg.id,
        name: reg.name || id,
        archetype: reg.archetype || reg.category || 'Coupe',
        speed: reg.speed || 76,
        armor: reg.armor || 74,
        handling: reg.handling || 78,
        boost: reg.boost || 75,
        isLoaner: false
      };
    }
    return {
      id,
      name: String(id).replace(/[_-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      archetype: 'Coupe',
      speed: 78,
      armor: 76,
      handling: 78,
      boost: 76,
      isLoaner: false
    };
  }

  getOwnedEligibleVehicles() {
    const ownedIds = Array.isArray(this.h?.state?.ownedVehicles)
      ? (this.h?.state || this.h?.gameState || window.gameState || {}).ownedVehicles
      : (Array.isArray(window.vehicleMgr?.ownedIds) ? window.vehicleMgr.ownedIds : []);
    return MDD_ELIGIBLE_VEHICLE_IDS
      .filter((id) => ownedIds.includes(id))
      .map((id) => this._resolveVehicleSpec(id));
  }

  // ==================== 5-SCREEN VISUAL ARCADE MENU & WORKSHOP OVERLAY ====================
  _renderCarGraphicSvg(bodyType = 'COUPE', paint = '#881337', trim = '#FBBF24') {
    const type = String(bodyType || '').toUpperCase();
    if (type.includes('SUV') || type.includes('JUGGERNAUT') || type.includes('BRUISER')) {
      return `
        <svg viewBox="0 0 180 95" style="width:100%; height:84px; display:block;">
          <ellipse cx="90" cy="82" rx="68" ry="8" fill="${trim}" opacity="0.28"/>
          <rect x="26" y="34" width="124" height="36" rx="8" fill="${paint}" stroke="${trim}" stroke-width="2.5"/>
          <rect x="44" y="18" width="82" height="20" rx="5" fill="#111827" stroke="${trim}" stroke-width="2"/>
          <rect x="64" y="12" width="36" height="5" rx="2" fill="#FF2A6D"/>
          <rect x="148" y="42" width="8" height="26" rx="2" fill="#94a3b8"/>
          <circle cx="52" cy="70" r="13" fill="#090b10" stroke="${trim}" stroke-width="2.5"/>
          <circle cx="128" cy="70" r="13" fill="#090b10" stroke="${trim}" stroke-width="2.5"/>
        </svg>`;
    }
    if (type.includes('SUPER') || type.includes('EXOTIC') || type.includes('HYPER') || type.includes('TRACK')) {
      return `
        <svg viewBox="0 0 180 95" style="width:100%; height:84px; display:block;">
          <ellipse cx="90" cy="82" rx="72" ry="8" fill="${trim}" opacity="0.32"/>
          <path d="M22,66 L32,44 L76,30 L124,34 L162,54 L156,66 Z" fill="${paint}" stroke="${trim}" stroke-width="2.5"/>
          <path d="M68,32 L114,35 L102,46 L60,46 Z" fill="#090d16" stroke="#00F0FF" stroke-width="1.5"/>
          <rect x="18" y="34" width="16" height="4" rx="2" fill="${trim}"/>
          <rect x="24" y="38" width="4" height="10" fill="${trim}"/>
          <circle cx="52" cy="68" r="12" fill="#090b10" stroke="${trim}" stroke-width="2.5"/>
          <circle cx="132" cy="68" r="12" fill="#090b10" stroke="${trim}" stroke-width="2.5"/>
        </svg>`;
    }
    if (type.includes('MUSCLE') || type.includes('STRIKER') || type.includes('TOURER')) {
      return `
        <svg viewBox="0 0 180 95" style="width:100%; height:84px; display:block;">
          <ellipse cx="90" cy="82" rx="70" ry="8" fill="${trim}" opacity="0.28"/>
          <path d="M24,66 L26,42 L64,40 L80,26 L122,26 L136,42 L158,46 L156,66 Z" fill="${paint}" stroke="${trim}" stroke-width="2.5"/>
          <rect x="74" y="30" width="44" height="12" rx="3" fill="#090d16"/>
          <rect x="128" y="35" width="14" height="6" rx="2" fill="#cbd5e1"/>
          <circle cx="52" cy="68" r="12.5" fill="#090b10" stroke="${trim}" stroke-width="2.5"/>
          <circle cx="130" cy="68" r="12.5" fill="#090b10" stroke="${trim}" stroke-width="2.5"/>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 180 95" style="width:100%; height:84px; display:block;">
        <ellipse cx="90" cy="82" rx="68" ry="8" fill="${trim}" opacity="0.3"/>
        <path d="M26,66 L30,44 L66,28 L114,28 L136,44 L158,50 L154,66 Z" fill="${paint}" stroke="${trim}" stroke-width="2.5"/>
        <path d="M68,32 L110,32 L124,44 L58,44 Z" fill="#090d16" stroke="#00F0FF" stroke-width="1.5"/>
        <path d="M20,34 L34,34 L30,44 L24,44 Z" fill="${trim}"/>
        <circle cx="52" cy="68" r="12" fill="#090b10" stroke="${trim}" stroke-width="2.5"/>
        <circle cx="130" cy="68" r="12" fill="#090b10" stroke="${trim}" stroke-width="2.5"/>
      </svg>`;
  }

  openArenaHub(screen = 'MENU', pendingMode = 'CIRCUIT') {
    this.destroy();
    const mdd = this._ensureMddState();
    if (!mdd.upgrades) mdd.upgrades = { powertrain: 0, suspension: 0, chassis: 0, gadget: 0 };
    if (!mdd.gadgetLevels) mdd.gadgetLevels = {};
    if (typeof mdd.garageIndex !== 'number') mdd.garageIndex = 0;

    const activeScreen = screen === 'PADDOCK' ? 'MENU' : (screen === 'CHOPSHOP' ? 'WORKSHOP' : screen);
    const ownedPool = this.getOwnedEligibleVehicles();
    const showcaseList = ownedPool.length > 0 ? ownedPool : MDD_STOCK_LOANERS;
    const selectedStats = this.getComputedStats(mdd.selectedVehicleId);

    const totalGames = (mdd.circuitMatches || 0) + (mdd.demolitionMatches || 0);
    const totalWins = (mdd.circuitWins || 0) + (mdd.demolitionWins || 0);
    const totalLosses = Math.max(0, totalGames - totalWins);

    const win = document.getElementById('modal-window');
    if (win) win.style.maxWidth = '920px';

    const topNav = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn ${activeScreen === 'MENU' ? 'active' : ''}" style="padding:6px 12px; font-size:11px; border-color:#FBBF24;" onclick="window.motorDistrictUI.openArenaHub('MENU')">🏛️ Main Menu</button>
          <button class="btn ${activeScreen.startsWith('GARAGE') ? 'active' : ''}" style="padding:6px 12px; font-size:11px; border-color:#00F0FF;" onclick="window.motorDistrictUI.openArenaHub('GARAGE')">🚘 Garage (${ownedPool.length})</button>
          <button class="btn ${activeScreen.startsWith('WORKSHOP') ? 'active' : ''}" style="padding:6px 12px; font-size:11px; border-color:#39FF14;" onclick="window.motorDistrictUI.openArenaHub('WORKSHOP')">🔧 Workshop</button>
        </div>
        <div style="font-size:10.5px; color:#FDE68A; font-weight:800;">
          🏆 ${totalWins}W • ❌ ${totalLosses}L • 💀 ${mdd.knockouts || 0} KOs
        </div>
      </div>`;

    let bodyHtml = '';

    // ==================== SCREEN 1: MAIN MENU (HUGE CREST + 3 BOTTOM SQUARE BUTTONS) ====================
    if (activeScreen === 'MENU') {
      bodyHtml = `
        <div id="mdd-swipe-zone" style="background:radial-gradient(circle at 50% 28%, #581026 0%, #16060c 72%); border:2px solid #FBBF24; border-radius:18px; padding:18px; color:#FFFBEB; text-align:center;">
          <div style="max-width:440px; margin:0 auto 14px auto; background:linear-gradient(180deg, rgba(18,5,9,0.88), rgba(43,13,23,0.95)); border:2px solid #F59E0B; border-radius:20px; padding:16px 14px; box-shadow:0 0 32px rgba(255,42,109,0.28);">
            <svg viewBox="0 0 420 155" style="width:100%; max-height:150px; display:block; margin:0 auto;">
              <defs>
                <linearGradient id="mddGoldGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#FDE68A"/>
                  <stop offset="50%" stop-color="#FBBF24"/>
                  <stop offset="100%" stop-color="#D97706"/>
                </linearGradient>
              </defs>
              <path d="M75,26 L135,122 M345,26 L285,122" stroke="#FF2A6D" stroke-width="8" stroke-linecap="round" opacity="0.65"/>
              <path d="M55,42 L115,124 M365,42 L305,124" stroke="#00F0FF" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
              <path d="M125,14 L295,14 L322,70 L210,142 L98,70 Z" fill="#2b0d17" stroke="url(#mddGoldGrad)" stroke-width="5"/>
              <path d="M138,78 L148,54 L182,42 L238,42 L266,56 L284,64 L280,78 Z" fill="#881337" stroke="#00F0FF" stroke-width="2.5"/>
              <circle cx="166" cy="80" r="11" fill="#090b10" stroke="#FBBF24" stroke-width="3"/>
              <circle cx="254" cy="80" r="11" fill="#090b10" stroke="#FBBF24" stroke-width="3"/>
              <text x="210" y="34" text-anchor="middle" fill="#00F0FF" font-family="sans-serif" font-weight="900" font-size="12" letter-spacing="4">SOUTHEAST ARENA</text>
              <text x="210" y="106" text-anchor="middle" fill="url(#mddGoldGrad)" font-family="sans-serif" font-weight="900" font-size="22" letter-spacing="2">MOTOR DISTRICT</text>
              <text x="210" y="126" text-anchor="middle" fill="#FF2A6D" font-family="sans-serif" font-weight="900" font-size="14" letter-spacing="5">DEMOLITION</text>
            </svg>
            <div style="font-size:11px; color:#E7CBA9; margin-top:6px;">
              Active Rig: <strong style="color:#FBBF24;">${selectedStats.spec.name}</strong> • Swipe or Tap
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:12px; max-width:620px; margin:0 auto;">
            <button onclick="window.motorDistrictUI.openArenaHub('MODES')" style="aspect-ratio:1/1; background:linear-gradient(160deg,#9f1239 0%,#4c0519 100%); border:2.5px solid #FBBF24; border-radius:18px; padding:12px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;">
              <span style="font-size:38px;">🏁</span>
              <span style="font-size:14px; font-weight:900; letter-spacing:0.06em; color:#FBBF24;">START GAME</span>
              <span style="font-size:10px; color:#FDE68A;">Circuit &amp; Demolition</span>
            </button>

            <button onclick="window.motorDistrictUI.openArenaHub('GARAGE')" style="aspect-ratio:1/1; background:linear-gradient(160deg,#164e63 0%,#082f49 100%); border:2.5px solid #00F0FF; border-radius:18px; padding:12px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;">
              <span style="font-size:38px;">🚘</span>
              <span style="font-size:14px; font-weight:900; letter-spacing:0.06em; color:#00F0FF;">GARAGE</span>
              <span style="font-size:10px; color:#BAE6FD;">Owned Demo Cars</span>
            </button>

            <button onclick="window.motorDistrictUI.openArenaHub('WORKSHOP')" style="aspect-ratio:1/1; background:linear-gradient(160deg,#14532d 0%,#052e16 100%); border:2.5px solid #39FF14; border-radius:18px; padding:12px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;">
              <span style="font-size:38px;">🔧</span>
              <span style="font-size:14px; font-weight:900; letter-spacing:0.06em; color:#39FF14;">WORKSHOP</span>
              <span style="font-size:10px; color:#BBF7D0;">Upgrades &amp; Gadgets</span>
            </button>
          </div>
        </div>`;
    }

    // ==================== SCREEN 2A: GARAGE HERO HUB (MATCHES MAIN MENU STYLE) ====================
    if (activeScreen === 'GARAGE') {
      bodyHtml = `
        <div id="mdd-swipe-zone" style="background:radial-gradient(circle at 50% 28%, #0e4a5e 0%, #09131c 74%); border:2px solid #00F0FF; border-radius:18px; padding:18px; color:#FFFBEB; text-align:center;">
          <div style="max-width:460px; margin:0 auto 14px auto; background:linear-gradient(180deg, rgba(8,26,38,0.9), rgba(15,38,54,0.95)); border:2px solid #00F0FF; border-radius:20px; padding:16px 14px; box-shadow:0 0 28px rgba(0,240,255,0.22);">
            <div style="font-size:10.5px; font-weight:900; color:#00F0FF; letter-spacing:0.14em; margin-bottom:4px;">MOTOR DISTRICT SHOWROOM</div>
            <div style="transform:scale(1.15); margin:6px 0;">
              ${this._renderCarGraphicSvg(selectedStats.spec.archetype, selectedStats.paint.hex, selectedStats.paint.accent)}
            </div>
            <div style="font-size:16px; font-weight:900; color:#FBBF24; margin-top:4px;">${selectedStats.spec.name}</div>
            <div style="font-size:11px; color:#BAE6FD;">${ownedPool.length} Owned Rigs • ${totalWins}W - ${totalLosses}L Record</div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:14px; max-width:440px; margin:0 auto;">
            <button onclick="window.motorDistrictUI.openGarageCarousel(0)" style="aspect-ratio:1/0.92; background:linear-gradient(160deg,#0369a1 0%,#082f49 100%); border:2.5px solid #00F0FF; border-radius:18px; padding:14px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;">
              <span style="font-size:38px;">🚘</span>
              <span style="font-size:14px; font-weight:900; letter-spacing:0.05em; color:#00F0FF;">VIEW CARS</span>
              <span style="font-size:10px; color:#BAE6FD;">1-by-1 Showroom &amp; Stats</span>
            </button>

            <button onclick="window.motorDistrictUI.openArenaHub('MODES')" style="aspect-ratio:1/0.92; background:linear-gradient(160deg,#9f1239 0%,#4c0519 100%); border:2.5px solid #FBBF24; border-radius:18px; padding:14px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;">
              <span style="font-size:38px;">🏁</span>
              <span style="font-size:14px; font-weight:900; letter-spacing:0.05em; color:#FBBF24;">RACE RIG</span>
              <span style="font-size:10px; color:#FDE68A;">Enter Arena Modes</span>
            </button>
          </div>
        </div>`;
    }
        // ==================== SCREEN 2B: SINGLE-CAR SHOWROOM CAROUSEL (1 CAR AT A TIME + /10 BARS) ====================
    if (activeScreen === 'GARAGE_CAROUSEL') {
      const idx = ((mdd.garageIndex % showcaseList.length) + showcaseList.length) % showcaseList.length;
      const car = showcaseList[idx];
      const cStats = this.getComputedStats(car.id);
      const isSel = mdd.selectedVehicleId === car.id;
      const isOwned = ownedPool.some((o) => o.id === car.id);

      const toOutOfTen = (val) => Math.max(1, Math.min(10, Math.round((val || 50) / 10)));
      const renderTenBar = (label, rawVal, color) => {
        const score = toOutOfTen(rawVal);
        let pips = '';
        for (let i = 1; i <= 10; i++) {
          pips += `<span style="display:inline-block; width:10px; height:8px; border-radius:2px; background:${i <= score ? color : 'rgba(255,255,255,0.12)'};"></span>`;
        }
        return `
          <div style="margin-bottom:7px; text-align:left;">
            <div style="display:flex; justify-content:space-between; font-size:10.5px; font-weight:800; color:#FFFBEB; margin-bottom:2px;">
              <span>${label}</span>
              <span style="color:${color};">${score} / 10</span>
            </div>
            <div style="display:flex; gap:3px;">${pips}</div>
          </div>`;
      };

      const winPct = totalGames > 0 ? Math.round((totalWins / totalGames) * 100) : 0;

      bodyHtml = `
        <div id="mdd-car-carousel-zone" style="background:radial-gradient(circle at 50% 24%, #10495c 0%, #091118 76%); border:2px solid #00F0FF; border-radius:18px; padding:14px; color:#FFFBEB;">
          <div style="display:grid; grid-template-columns:48px 1fr 48px; align-items:center; gap:8px; background:rgba(7,22,33,0.92); border:1.5px solid #0284c7; border-radius:16px; padding:10px; margin-bottom:12px;">
            <button onclick="window.motorDistrictUI.stepGarageCarousel(-1)" style="height:84px; background:#0c2d42; border:2px solid #00F0FF; border-radius:12px; color:#00F0FF; font-size:20px; font-weight:900; cursor:pointer;">◀</button>
            <div style="text-align:center;">
              <div style="font-size:10px; font-weight:900; color:#00F0FF; letter-spacing:0.12em;">
                ${isOwned ? '★ OWNED RIG' : '🏷️ ARENA RIG'} • CAR ${idx + 1} OF ${showcaseList.length} (SWIPE OR TAP ARROWS)
              </div>
              <div style="max-width:260px; margin:4px auto; transform:scale(1.12);">
                ${this._renderCarGraphicSvg(car.archetype, cStats.paint.hex, cStats.paint.accent)}
              </div>
              <div style="font-size:16px; font-weight:900; color:#FBBF24;">${car.name}</div>
              <div style="font-size:10.5px; color:#BAE6FD;">${car.archetype}</div>
            </div>
            <button onclick="window.motorDistrictUI.stepGarageCarousel(1)" style="height:84px; background:#0c2d42; border:2px solid #00F0FF; border-radius:12px; color:#00F0FF; font-size:20px; font-weight:900; cursor:pointer;">▶</button>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:12px;">
            <div style="background:#0d1f2d; border:1.5px solid #00F0FF; border-radius:14px; padding:12px;">
              <div style="font-size:11px; font-weight:900; color:#00F0FF; margin-bottom:8px; text-align:center;">⚙️ VEHICLE SPECS (OUT OF 10)</div>
              ${renderTenBar('⚡ TOP SPEED', cStats.speed, '#00F0FF')}
              ${renderTenBar('🎯 HANDLING', cStats.handling, '#39FF14')}
              ${renderTenBar('🛡️ ARMOR', cStats.armor, '#FBBF24')}
              ${renderTenBar('🔥 NITRO BOOST', cStats.boost, '#FF2A6D')}
            </div>

            <div style="background:#1c0c14; border:1.5px solid #FBBF24; border-radius:14px; padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
              <div style="font-size:11px; font-weight:900; color:#FBBF24; margin-bottom:6px; text-align:center;">🏆 ARENA MODE RECORD</div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; text-align:center;">
                <div style="background:rgba(0,0,0,0.4); border-radius:10px; padding:8px;">
                  <div style="font-size:16px; font-weight:900; color:#FFFBEB;">${totalGames}</div>
                  <div style="font-size:9.5px; color:#E7CBA9;">GAMES PLAYED</div>
                </div>
                <div style="background:rgba(0,0,0,0.4); border-radius:10px; padding:8px;">
                  <div style="font-size:16px; font-weight:900; color:#39FF14;">${totalWins}</div>
                  <div style="font-size:9.5px; color:#BBF7D0;">WINS (${winPct}%)</div>
                </div>
                <div style="background:rgba(0,0,0,0.4); border-radius:10px; padding:8px;">
                  <div style="font-size:16px; font-weight:900; color:#FF2A6D;">${totalLosses}</div>
                  <div style="font-size:9.5px; color:#FECDD3;">LOSSES</div>
                </div>
                <div style="background:rgba(0,0,0,0.4); border-radius:10px; padding:8px;">
                  <div style="font-size:16px; font-weight:900; color:#FBBF24;">${mdd.knockouts || 0}</div>
                  <div style="font-size:9.5px; color:#FDE68A;">KNOCKOUTS</div>
                </div>
              </div>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 2fr; gap:10px;">
            <button class="btn" style="padding:10px; font-size:11px; font-weight:900; border-color:#00F0FF;" onclick="window.motorDistrictUI.openArenaHub('GARAGE')">
              ◀ GARAGE HUB
            </button>
            <button class="btn ${isSel ? 'active' : ''}" style="padding:10px; font-size:12px; font-weight:900; border-color:${isSel ? '#39FF14' : '#FBBF24'}; background:${isSel ? '#14532d' : '#881337'};" onclick="window.motorDistrictUI.selectVehicle('${car.id}', 'GARAGE_CAROUSEL')">
              ${isSel ? '✅ EQUIPPED AS ACTIVE RIG' : '⚡ SELECT THIS CAR'}
            </button>
          </div>
        </div>`;
    }
    // ==================== SCREEN 3A: WORKSHOP HERO HUB (MATCHES MAIN MENU + 4 CATEGORY BOXES) ====================
    if (activeScreen === 'WORKSHOP') {
      bodyHtml = `
        <div id="mdd-swipe-zone" style="background:radial-gradient(circle at 50% 26%, #144d2a 0%, #07140c 74%); border:2px solid #39FF14; border-radius:18px; padding:18px; color:#FFFBEB; text-align:center;">
          <div style="max-width:460px; margin:0 auto 14px auto; background:linear-gradient(180deg, rgba(6,28,15,0.92), rgba(12,42,24,0.95)); border:2px solid #39FF14; border-radius:20px; padding:14px; box-shadow:0 0 28px rgba(57,255,20,0.2);">
            <div style="font-size:10.5px; font-weight:900; color:#39FF14; letter-spacing:0.14em; margin-bottom:4px;">ARENA TUNING &amp; ARMORY</div>
            <div style="transform:scale(1.1); margin:4px 0;">
              ${this._renderCarGraphicSvg(selectedStats.spec.archetype, selectedStats.paint.hex, selectedStats.paint.accent)}
            </div>
            <div style="font-size:14px; font-weight:900; color:#FBBF24;">${selectedStats.spec.name} • Cash: $${((this.h?.state || this.h?.gameState || window.gameState || {}).cash || 0).toLocaleString()}</div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:10px; max-width:660px; margin:0 auto;">
            <button onclick="window.motorDistrictUI.openArenaHub('WORKSHOP_UPGRADES')" style="aspect-ratio:1/1.05; background:linear-gradient(160deg,#15803d 0%,#052e16 100%); border:2.5px solid #39FF14; border-radius:16px; padding:10px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px;">
              <span style="font-size:32px;">⚙️</span>
              <span style="font-size:12px; font-weight:900; color:#39FF14;">UPGRADES</span>
              <span style="font-size:9.5px; color:#BBF7D0;">Engine &amp; Armor</span>
            </button>

            <button onclick="window.motorDistrictUI.openArenaHub('WORKSHOP_ATTACK')" style="aspect-ratio:1/1.05; background:linear-gradient(160deg,#9f1239 0%,#4c0519 100%); border:2.5px solid #FF2A6D; border-radius:16px; padding:10px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px;">
              <span style="font-size:32px;">🚀</span>
              <span style="font-size:12px; font-weight:900; color:#FF2A6D;">ATTACK</span>
              <span style="font-size:9.5px; color:#FECDD3;">Offensive Gear</span>
            </button>

            <button onclick="window.motorDistrictUI.openArenaHub('WORKSHOP_DEFENSE')" style="aspect-ratio:1/1.05; background:linear-gradient(160deg,#0369a1 0%,#082f49 100%); border:2.5px solid #00F0FF; border-radius:16px; padding:10px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px;">
              <span style="font-size:32px;">🛡️</span>
              <span style="font-size:12px; font-weight:900; color:#00F0FF;">DEFENSE</span>
              <span style="font-size:9.5px; color:#BAE6FD;">Shields &amp; Hops</span>
            </button>

            <button onclick="window.motorDistrictUI.openArenaHub('WORKSHOP_PAINT')" style="aspect-ratio:1/1.05; background:linear-gradient(160deg,#92400e 0%,#451a03 100%); border:2.5px solid #FBBF24; border-radius:16px; padding:10px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px;">
              <span style="font-size:32px;">🎨</span>
              <span style="font-size:12px; font-weight:900; color:#FBBF24;">CUSTOMIZE</span>
              <span style="font-size:9.5px; color:#FDE68A;">Paint &amp; Finish</span>
            </button>
          </div>
        </div>`;
    }

    // ==================== SCREEN 3B: 4 SEPARATE WORKSHOP SUB-TABS ====================
    if (activeScreen === 'WORKSHOP_UPGRADES') {
      const perfBoxes = Object.entries(MDD_UPGRADE_TIERS).map(([catKey, tiers]) => {
        const curLv = mdd.upgrades[catKey] || 0;
        const nextSpec = tiers[curLv] || null;
        return `
          <div style="background:linear-gradient(170deg,#2b0d17 0%,#120509 100%); border:2px solid ${curLv >= 3 ? '#39FF14' : '#F59E0B'}; border-radius:16px; padding:14px; display:flex; flex-direction:column; justify-content:space-between; min-height:190px; text-align:center;">
            <div>
              <div style="font-size:30px; margin-bottom:6px;">${catKey === 'powertrain' ? '⚙️' : (catKey === 'suspension' ? '🛞' : (catKey === 'chassis' ? '🛡️' : '⚡'))}</div>
              <div style="font-size:12.5px; font-weight:900; color:#FBBF24; text-transform:uppercase;">${catKey}</div>
              <div style="font-size:11.5px; color:#39FF14; font-weight:800; margin:4px 0;">LV. ${curLv} / 3</div>
              <div style="font-size:10.5px; color:#E7CBA9;">${nextSpec ? nextSpec.label : 'MAXED OUT'}</div>
            </div>
            ${nextSpec ? `
              <button class="btn active" style="width:100%; padding:8px; font-size:11px; font-weight:900; background:#881337; border-color:#FBBF24; margin-top:10px;" onclick="window.motorDistrictUI.purchasePerfUpgrade('${catKey}')">
                UPGRADE $${nextSpec.cost}
              </button>
            ` : `
              <div style="padding:7px; font-size:10.5px; font-weight:900; color:#39FF14; border:1px solid #39FF14; border-radius:8px; margin-top:10px;">MAX TIER</div>
            `}
          </div>`;
      }).join('');

      bodyHtml = `
        <div style="background:#14060b; border:2px solid #39FF14; border-radius:18px; padding:14px; color:#FFFBEB;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <button class="btn" style="padding:6px 12px; font-size:11px; border-color:#39FF14;" onclick="window.motorDistrictUI.openArenaHub('WORKSHOP')">◀ WORKSHOP HUB</button>
            <span style="font-size:12px; font-weight:900; color:#39FF14;">⚙️ PERFORMANCE UPGRADES • CASH: $${((this.h?.state || this.h?.gameState || window.gameState || {}).cash || 0).toLocaleString()}</span>
          </div>
          <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:10px;">${perfBoxes}</div>
        </div>`;
    }

    if (activeScreen === 'WORKSHOP_ATTACK' || activeScreen === 'WORKSHOP_DEFENSE') {
      const slot = activeScreen === 'WORKSHOP_ATTACK' ? 'ATTACK' : 'DEFENSE';
      const list = MDD_GADGETS[slot] || [];
      const accent = slot === 'ATTACK' ? '#FF2A6D' : '#00F0FF';

      const gadgetBoxes = list.map((g) => {
        const lv = mdd.gadgetLevels[g.id] || 1;
        const equipped = (slot === 'ATTACK' ? mdd.equippedAttackId : mdd.equippedDefenseId) === g.id;
        const nextCost = lv === 1 ? 1800 : (lv === 2 ? 3200 : null);
        return `
          <div style="background:linear-gradient(170deg,#1f0912 0%,#0f0408 100%); border:2px solid ${equipped ? '#39FF14' : accent}; border-radius:16px; padding:14px; display:flex; flex-direction:column; justify-content:space-between; min-height:210px; text-align:center;">
            <div>
              <div style="font-size:10.5px; font-weight:900; color:${accent};">${slot} • LV.${lv}/3</div>
              <div style="font-size:32px; margin:6px 0;">${g.icon}</div>
              <div style="font-size:13px; font-weight:900; color:#FFFBEB;">${g.name}</div>
              <div style="font-size:10.5px; color:#E7CBA9; margin-top:4px;">${g.desc}</div>
            </div>
            <div style="display:grid; grid-template-columns:${nextCost ? '1fr 1fr' : '1fr'}; gap:6px; margin-top:10px;">
              <button class="btn ${equipped ? 'active' : ''}" style="padding:7px 4px; font-size:10.5px; font-weight:900; border-color:#39FF14;" onclick="window.motorDistrictUI.equipGadget('${slot}', '${g.id}', '${activeScreen}')">
                ${equipped ? 'EQUIPPED' : 'EQUIP'}
              </button>
              ${nextCost ? `
                <button class="btn" style="padding:7px 4px; font-size:10.5px; font-weight:900; border-color:#FBBF24; color:#FDE68A;" onclick="window.motorDistrictUI.upgradeGadget('${g.id}', '${activeScreen}')">
                  +$${nextCost}
                </button>
              ` : ''}
            </div>
          </div>`;
      }).join('');

      bodyHtml = `
        <div style="background:#14060b; border:2px solid ${accent}; border-radius:18px; padding:14px; color:#FFFBEB;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <button class="btn" style="padding:6px 12px; font-size:11px; border-color:${accent};" onclick="window.motorDistrictUI.openArenaHub('WORKSHOP')">◀ WORKSHOP HUB</button>
            <span style="font-size:12px; font-weight:900; color:${accent};">${slot === 'ATTACK' ? '🚀 ATTACK ARMORY' : '🛡️ DEFENSE SYSTEMS'} • CASH: $${((this.h?.state || this.h?.gameState || window.gameState || {}).cash || 0).toLocaleString()}</span>
          </div>
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:12px;">${gadgetBoxes}</div>
        </div>`;
    }

    if (activeScreen === 'WORKSHOP_PAINT') {
      const paintBoxes = MDD_PAINT_FINISHES.map((p) => {
        const activeP = mdd.selectedPaintId === p.id;
        return `
          <div onclick="window.motorDistrictUI.setPaint('${p.id}')" style="background:linear-gradient(170deg,${p.hex} 0%,#120509 100%); border:2.5px solid ${activeP ? '#39FF14' : p.accent}; border-radius:16px; padding:12px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; min-height:165px; text-align:center;">
            ${this._renderCarGraphicSvg(selectedStats.spec.archetype, p.hex, p.accent)}
            <div style="font-size:12px; font-weight:900; color:#FFFBEB; margin-top:4px;">${p.name}</div>
            <div style="padding:5px; border-radius:8px; font-size:10px; font-weight:900; background:${activeP ? '#14532d' : 'rgba(0,0,0,0.45)'}; color:${activeP ? '#39FF14' : '#FDE68A'}; margin-top:6px;">
              ${activeP ? '✅ APPLIED' : 'APPLY FINISH'}
            </div>
          </div>`;
      }).join('');

      bodyHtml = `
        <div style="background:#14060b; border:2px solid #FBBF24; border-radius:18px; padding:14px; color:#FFFBEB;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <button class="btn" style="padding:6px 12px; font-size:11px; border-color:#FBBF24;" onclick="window.motorDistrictUI.openArenaHub('WORKSHOP')">◀ WORKSHOP HUB</button>
            <span style="font-size:12px; font-weight:900; color:#FBBF24;">🎨 PAINT &amp; CUSTOMIZATION BOOTH</span>
          </div>
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px;">${paintBoxes}</div>
        </div>`;
    }
    // ==================== SCREEN 4: SPLIT-SCREEN MODE SELECT ====================
    if (activeScreen === 'MODES') {
      bodyHtml = `
        <div id="mdd-swipe-zone" style="background:#14060b; border:2px solid #FBBF24; border-radius:18px; padding:14px; color:#FFFBEB;">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
            <div onclick="window.motorDistrictUI.openArenaHub('CAR_SELECT', 'CIRCUIT')" style="background:linear-gradient(170deg,#082f49 0%,#120509 100%); border:2.5px solid #00F0FF; border-radius:18px; overflow:hidden; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; min-height:310px;">
              <div style="background:#061a29; padding:12px; border-bottom:1.5px solid #00F0FF;">
                <svg viewBox="0 0 260 120" style="width:100%; height:112px; display:block;">
                  <path d="M25,95 Q75,20 135,55 T235,30" fill="none" stroke="#FBBF24" stroke-width="24" stroke-linecap="round"/>
                  <path d="M25,95 Q75,20 135,55 T235,30" fill="none" stroke="#181824" stroke-width="18" stroke-linecap="round"/>
                  <path d="M25,95 Q75,20 135,55 T235,30" fill="none" stroke="#00F0FF" stroke-width="2.5" stroke-dasharray="10 8"/>
                  <rect x="195" y="14" width="12" height="32" fill="#FBBF24" transform="rotate(-22 195 14)"/>
                  <circle cx="92" cy="52" r="10" fill="#FF2A6D" stroke="#FFFBEB" stroke-width="2"/>
                  <circle cx="155" cy="58" r="10" fill="#00F0FF" stroke="#FFFBEB" stroke-width="2"/>
                </svg>
              </div>
              <div style="padding:14px; text-align:center; flex:1; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="font-size:10px; font-weight:900; color:#00F0FF; letter-spacing:0.1em;">3-LAP TECHNICAL SPRINT</div>
                  <h3 style="margin:4px 0 8px 0; font-size:16px; color:#FFFBEB;">🏎️ FOUNDRY GRAND CIRCUIT</h3>
                  <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; font-size:10.5px; color:#BAE6FD; background:rgba(0,0,0,0.38); padding:8px; border-radius:10px;">
                    <span>🏁 3 Laps</span>
                    <span>⚡ Drift Boosts</span>
                    <span>🛡️ Turn Rails</span>
                    <span>🚀 Jump Ramps</span>
                  </div>
                </div>
                <button class="btn active" style="width:100%; margin-top:12px; padding:9px; font-size:12px; font-weight:900; background:#0369a1; border-color:#00F0FF;">
                  SELECT CIRCUIT ▶
                </button>
              </div>
            </div>

            <div onclick="window.motorDistrictUI.openArenaHub('CAR_SELECT', 'DEMOLITION')" style="background:linear-gradient(170deg,#4c0519 0%,#120509 100%); border:2.5px solid #FF2A6D; border-radius:18px; overflow:hidden; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; min-height:310px;">
              <div style="background:#26040e; padding:12px; border-bottom:1.5px solid #FF2A6D;">
                <svg viewBox="0 0 260 120" style="width:100%; height:112px; display:block;">
                  <ellipse cx="130" cy="64" rx="108" ry="44" fill="#181520" stroke="#FF2A6D" stroke-width="5"/>
                  <ellipse cx="130" cy="64" rx="66" ry="26" fill="none" stroke="#FBBF24" stroke-width="2" stroke-dasharray="8 6"/>
                  <polygon points="130,30 139,50 160,50 143,63 149,84 130,71 111,84 117,63 100,50 121,50" fill="#FBBF24" opacity="0.85"/>
                  <rect x="114" y="46" width="32" height="32" fill="none" stroke="#00F0FF" stroke-width="2.5"/>
                  <circle cx="72" cy="66" r="10" fill="#39FF14" stroke="#FFFBEB" stroke-width="2"/>
                  <circle cx="188" cy="62" r="10" fill="#A855F7" stroke="#FFFBEB" stroke-width="2"/>
                </svg>
              </div>
              <div style="padding:14px; text-align:center; flex:1; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="font-size:10px; font-weight:900; color:#FF2A6D; letter-spacing:0.1em;">LAST RIG STANDING</div>
                  <h3 style="margin:4px 0 8px 0; font-size:16px; color:#FFFBEB;">💥 COLOSSAL DEMOLITION PIT</h3>
                  <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; font-size:10.5px; color:#FECDD3; background:rgba(0,0,0,0.38); padding:8px; border-radius:10px;">
                    <span>💀 6-Car Brawl</span>
                    <span>🚀 Homing Missiles</span>
                    <span>⚡ Arena Gadgets</span>
                    <span>🛡️ Tight Grip</span>
                  </div>
                </div>
                <button class="btn active" style="width:100%; margin-top:12px; padding:9px; font-size:12px; font-weight:900; background:#9f1239; border-color:#FF2A6D;">
                  SELECT DEMOLITION ▶
                </button>
              </div>
            </div>
          </div>
        </div>`;
    }

    // ==================== SCREEN 5: PRE-RACE CAR SELECT ====================
    if (activeScreen === 'CAR_SELECT') {
      const modeTitle = pendingMode === 'CIRCUIT' ? '🏎️ FOUNDRY GRAND CIRCUIT' : '💥 COLOSSAL DEMOLITION PIT';
      const combinedRoster = [
        ...ownedPool.map((v) => ({ ...v, isLoaner: false })),
        ...MDD_STOCK_LOANERS
          .filter((l) => !ownedPool.some((o) => o.id === l.id))
          .map((l) => ({ ...l, isLoaner: true }))
      ];

      const carBoxes = combinedRoster.map((car) => {
        const cStats = this.getComputedStats(car.id);
        const isSel = mdd.selectedVehicleId === car.id;
        return `
          <div onclick="window.motorDistrictUI.selectVehicle('${car.id}', 'CAR_SELECT', '${pendingMode}')" style="background:linear-gradient(170deg,${isSel ? '#4c0519' : '#240b13'} 0%,#120509 100%); border:2.5px solid ${isSel ? '#39FF14' : (car.isLoaner ? '#F59E0B' : '#00F0FF')}; border-radius:16px; padding:12px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; min-height:225px; text-align:center;">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; font-size:9.5px; font-weight:900; margin-bottom:4px;">
                <span style="color:${car.isLoaner ? '#FBBF24' : '#00F0FF'};">${car.isLoaner ? '🏷️ PREMADE' : '★ OWNED'}</span>
                <span style="color:#E7CBA9;">${car.archetype}</span>
              </div>
              ${this._renderCarGraphicSvg(car.archetype, cStats.paint.hex, cStats.paint.accent)}
              <div style="font-size:13px; font-weight:900; color:#FFFBEB; margin-top:4px;">${car.name}</div>
            </div>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:4px; font-size:10px; color:#E7CBA9; background:rgba(0,0,0,0.38); padding:6px; border-radius:8px; margin:8px 0;">
              <span>⚡ SPD <strong>${Math.max(1, Math.min(10, Math.round(cStats.speed / 10)))}/10</strong></span>
              <span>🛡️ ARM <strong>${Math.max(1, Math.min(10, Math.round(cStats.armor / 10)))}/10</strong></span>
              <span>🎯 HND <strong>${Math.max(1, Math.min(10, Math.round(cStats.handling / 10)))}/10</strong></span>
              <span>🔥 BST <strong>${Math.max(1, Math.min(10, Math.round(cStats.boost / 10)))}/10</strong></span>
            </div>

            <div style="padding:6px; border-radius:8px; font-size:10.5px; font-weight:900; background:${isSel ? '#14532d' : 'rgba(255,255,255,0.06)'}; color:${isSel ? '#39FF14' : '#FDE68A'}; border:1px solid ${isSel ? '#39FF14' : '#78350f'};">
              ${isSel ? '✅ READY TO LAUNCH' : 'TAP TO SELECT'}
            </div>
          </div>`;
      }).join('');

      bodyHtml = `
        <div id="mdd-swipe-zone" style="background:#14060b; border:2px solid #39FF14; border-radius:18px; padding:14px; color:#FFFBEB;">
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; margin-bottom:14px;">
            ${carBoxes}
          </div>
          <div style="display:grid; grid-template-columns:1fr 2fr; gap:10px;">
            <button class="btn" style="padding:12px; font-size:12px; font-weight:900; border-color:#FBBF24;" onclick="window.motorDistrictUI.openArenaHub('MODES')">
              ◀ CHANGE MODE
            </button>
            <button class="btn active" style="padding:12px; font-size:14px; font-weight:900; background:linear-gradient(90deg,#9f1239,#b45309); border-color:#39FF14; color:#FFFBEB;" onclick="window.motorDistrictUI.launchMatch('${pendingMode}')">
              🔥 LAUNCH ${modeTitle}
            </button>
          </div>
        </div>`;
    }
    this.h.openModal('🏟️ MOTOR DISTRICT DEMOLITION', `${topNav}${bodyHtml}`);

    // Swipe Navigation for Main Hub (MENU <-> GARAGE <-> WORKSHOP)
    const swipeZone = document.getElementById('mdd-swipe-zone');
    if (swipeZone) {
      let startX = null;
      const order = ['MENU', 'GARAGE', 'WORKSHOP'];
      swipeZone.addEventListener('pointerdown', (e) => { startX = e.clientX; });
      swipeZone.addEventListener('pointerup', (e) => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) < 55) return;
        const idx = order.indexOf(activeScreen);
        if (idx === -1) return;
        const nextIdx = dx < 0 ? (idx + 1) % order.length : (idx - 1 + order.length) % order.length;
        this.openArenaHub(order[nextIdx], pendingMode);
      });
    }

    // Swipe Navigation for 1-by-1 Garage Car Carousel
    const carZone = document.getElementById('mdd-car-carousel-zone');
    if (carZone) {
      let startX = null;
      carZone.addEventListener('pointerdown', (e) => { startX = e.clientX; });
      carZone.addEventListener('pointerup', (e) => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) < 45) return;
        this.stepGarageCarousel(dx < 0 ? 1 : -1);
      });
    }
  }

  openGarageCarousel(index = 0) {
    const mdd = this._ensureMddState();
    mdd.garageIndex = index;
    this.openArenaHub('GARAGE_CAROUSEL');
  }

  stepGarageCarousel(delta = 1) {
    const mdd = this._ensureMddState();
    mdd.garageIndex = (mdd.garageIndex || 0) + delta;
    this.openArenaHub('GARAGE_CAROUSEL');
  }

  selectVehicle(vehicleId, returnScreen = 'GARAGE', pendingMode = 'CIRCUIT') {
    const mdd = this._ensureMddState();
    mdd.selectedVehicleId = vehicleId;
    window.saveState?.();
    this.openArenaHub(returnScreen, pendingMode);
  }

  purchasePerfUpgrade(catKey) {
    const mdd = this._ensureMddState();
    const curLv = mdd.upgrades[catKey] || 0;
    const tiers = MDD_UPGRADE_TIERS[catKey];
    if (!tiers || curLv >= tiers.length) return;
    const nextSpec = tiers[curLv];
    if (((this.h?.state || this.h?.gameState || window.gameState || {}).cash || 0) < nextSpec.cost) {
      this.h.notify?.(`Need $${nextSpec.cost} cash for ${catKey.toUpperCase()} Lv.${curLv + 1}!`, 'danger');
      return;
    }
    (this.h?.state || this.h?.gameState || window.gameState || {}).cash -= nextSpec.cost;
    mdd.upgrades[catKey] = curLv + 1;
    window.saveState?.();
    this.h.notify?.(`Upgraded ${catKey.toUpperCase()} to Lv.${curLv + 1}!`, 'success');
    this.openArenaHub('WORKSHOP_UPGRADES');
  }

  equipGadget(slot, gadgetId, returnScreen = 'WORKSHOP_ATTACK') {
    const mdd = this._ensureMddState();
    if (slot === 'ATTACK') mdd.equippedAttackId = gadgetId;
    else mdd.equippedDefenseId = gadgetId;
    window.saveState?.();
    this.openArenaHub(returnScreen);
  }

  upgradeGadget(gadgetId, returnScreen = 'WORKSHOP_ATTACK') {
    const mdd = this._ensureMddState();
    const curLv = mdd.gadgetLevels[gadgetId] || 1;
    if (curLv >= 3) return;
    const cost = curLv === 1 ? 1800 : 3200;
    if (((this.h?.state || this.h?.gameState || window.gameState || {}).cash || 0) < cost) {
      this.h.notify?.(`Need $${cost} cash to upgrade gadget to Lv.${curLv + 1}!`, 'danger');
      return;
    }
    (this.h?.state || this.h?.gameState || window.gameState || {}).cash -= cost;
    mdd.gadgetLevels[gadgetId] = curLv + 1;
    window.saveState?.();
    this.h.notify?.(`Gadget upgraded to Lv.${curLv + 1}!`, 'success');
    this.openArenaHub(returnScreen);
  }

  setPaint(paintId) {
    const mdd = this._ensureMddState();
    mdd.selectedPaintId = paintId;
    window.saveState?.();
    this.openArenaHub('WORKSHOP_PAINT');
  }

    // ==================== PLAYABLE 2.5D BEHIND-THE-CAR CHASE ENGINE ====================
  launchMatch(mode = 'CIRCUIT') {
    // Snapshot overworld player position & exit overworld vehicle so nothing drifts off-map
    if (window.vehicleMgr?.isDriving && window.vehicleMgr?.exitVehicle) {
      window.vehicleMgr.exitVehicle();
    }
    const pRoot = window.avatarMgr?.playerRoot;
    if (pRoot && Number.isFinite(pRoot.position.x) && Number.isFinite(pRoot.position.z)) {
      this._savedOverworldPos = {
        x: pRoot.position.x,
        y: pRoot.position.y,
        z: pRoot.position.z
      };
    } else {
      this._savedOverworldPos = { x: 110, y: 0, z: -92 };
    }

    this.destroy();
    const mdd = this._ensureMddState();
    const stats = this.getComputedStats(mdd.selectedVehicleId);
    const atkSpec = MDD_GADGETS.ATTACK.find((g) => g.id === mdd.equippedAttackId) || MDD_GADGETS.ATTACK.at(0);
    const defSpec = MDD_GADGETS.DEFENSE.find((g) => g.id === mdd.equippedDefenseId) || MDD_GADGETS.DEFENSE.at(0);
    const atkLv = mdd.gadgetLevels[atkSpec.id] || 1;
    const defLv = mdd.gadgetLevels[defSpec.id] || 1;

    const win = document.getElementById('modal-window');
    if (win) win.style.maxWidth = '1060px';

    const isCircuit = mode === 'CIRCUIT';
    const modeBadge = isCircuit
      ? '🏎️ 3-LAP FOUNDRY GRAND CIRCUIT'
      : '💥 COLOSSAL DEMOLITION PIT';

    this.h.openModal(`🏁 MOTOR DISTRICT DEMOLITION — ${modeBadge}`, `
      <div style="background:#14060b; border:2px solid #FBBF24; border-radius:14px; overflow:hidden; user-select:none; touch-action:none;">
        <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 12px; background:#2b0d17; border-bottom:1px solid #F59E0B; font-size:11px; color:#FFFBEB;">
          <span><strong>${stats.spec.name}</strong> (${stats.spec.archetype}) • ${atkSpec.icon} ${atkSpec.name} Lv.${atkLv} • ${defSpec.icon} ${defSpec.name} Lv.${defLv}</span>
          <div style="display:flex; gap:6px;">
            <button id="mdd-exit-paddock" class="btn" style="padding:3px 10px; font-size:11px; border-color:#FBBF24;">Paddock</button>
            <button id="mdd-exit-world" class="btn danger" style="padding:3px 10px; font-size:11px;">Leave Arena</button>
          </div>
        </div>

        <canvas id="mdd-arena-canvas" width="1020" height="500" style="width:100%; height:auto; display:block; background:#090407;"></canvas>

        <div style="display:grid; grid-template-columns:1fr 1.8fr 1fr; gap:8px; padding:8px; background:#240b13; border-top:1px solid #F59E0B;">
          <div style="display:flex; gap:6px;">
            <button id="mdd-btn-left" class="btn" style="flex:1; height:48px; font-size:16px; font-weight:900; background:#3d1321; border-color:#FBBF24; color:#FFFBEB;">◀</button>
            <button id="mdd-btn-right" class="btn" style="flex:1; height:48px; font-size:16px; font-weight:900; background:#3d1321; border-color:#FBBF24; color:#FFFBEB;">▶</button>
          </div>

          <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px;">
            <button id="mdd-btn-atk" class="btn" style="height:48px; font-size:10.5px; font-weight:900; background:#4c0519; border-color:#FF2A6D; color:#FFFBEB;">
              ${atkSpec.icon} ATK [Q]
            </button>
            <button id="mdd-btn-def" class="btn" style="height:48px; font-size:10.5px; font-weight:900; background:#064e3b; border-color:#39FF14; color:#FFFBEB;">
              ${defSpec.icon} DEF [E]
            </button>
            <button id="mdd-btn-spec" class="btn" style="height:48px; font-size:10.5px; font-weight:900; background:#3b0764; border-color:#A855F7; color:#E9D5FF;">
              🚀 LOCK-ON [SPC]
            </button>
          </div>

          <div style="display:flex; gap:6px;">
            <button id="mdd-btn-brake" class="btn" style="flex:1; height:48px; font-size:11px; font-weight:900; background:#3d1321; border-color:#FF2A6D; color:#FFFBEB;">BRAKE/REV</button>
            <button id="mdd-btn-gas" class="btn active" style="flex:1; height:48px; font-size:12px; font-weight:900; background:#9f1239; border-color:#FBBF24; color:#FFFBEB;">GAS</button>
          </div>
        </div>
      </div>
    `);

    const canvas = document.getElementById('mdd-arena-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const getBodyStyle = (arch = '') => {
      const a = arch.toLowerCase();
      if (a.includes('suv') || a.includes('juggernaut') || a.includes('bruiser') || a.includes('cruiser')) return 'SUV';
      if (a.includes('muscle') || a.includes('striker') || a.includes('tourer')) return 'MUSCLE';
      if (a.includes('exotic') || a.includes('formula') || a.includes('hyper') || a.includes('flagship') || a.includes('track')) return 'SUPER';
      return 'COUPE';
    };

    const trackWaypoints = [
      { x: -300, y: -880 },
      { x: 650, y: -880 },
      { x: 1350, y: -620 },
      { x: 1520, y: -80 },
      { x: 1180, y: 420 },
      { x: 520, y: 260 },
      { x: 180, y: 760 },
      { x: -640, y: 880 },
      { x: -1380, y: 540 },
      { x: -1480, y: -180 },
      { x: -1020, y: -680 }
    ];

    // Natural Borderline Props (Trees, Light Towers & Tire Stacks) framing the invisible perimeter
    const borderProps = [];
    if (isCircuit) {
      for (let x = -1680; x <= 1740; x += 220) {
        borderProps.push({ x, y: -1120, kind: x % 440 === 0 ? 'TOWER' : 'TREE' });
        borderProps.push({ x, y: 1120, kind: x % 440 === 0 ? 'TOWER' : 'TREE' });
      }
      for (let y = -900; y <= 900; y += 220) {
        borderProps.push({ x: -1680, y, kind: y % 440 === 0 ? 'TOWER' : 'TREE' });
        borderProps.push({ x: 1740, y, kind: y % 440 === 0 ? 'TOWER' : 'TREE' });
      }
      // Corner tire barriers at sharp apexes
      trackWaypoints.forEach((wp, idx) => {
        if (idx % 2 === 0) {
          borderProps.push({ x: wp.x + (wp.x > 0 ? 155 : -155), y: wp.y + (wp.y > 0 ? 155 : -155), kind: 'TIRES' });
        }
      });
    } else {
      for (let i = 0; i < 24; i++) {
        const ang = (i / 24) * Math.PI * 2;
        borderProps.push({
          x: Math.cos(ang) * 755,
          y: Math.sin(ang) * 755,
          kind: i % 3 === 0 ? 'TOWER' : 'TIRES'
        });
      }
    }

    // Only 2 Strategic Ramps in Demolition Pit; Boost Strips + 2 Ramps in Circuit
    const boostPads = isCircuit
      ? [
          { x: 220, y: -880, isRamp: false },
          { x: 1460, y: -320, isRamp: true },
          { x: -240, y: 840, isRamp: false },
          { x: -1280, y: -420, isRamp: true }
        ]
      : [
          { x: 0, y: -420, isRamp: true },
          { x: 0, y: 420, isRamp: true }
        ];

    const player = {
      id: 'player',
      name: 'You',
      bodyType: getBodyStyle(stats.spec.archetype),
      x: isCircuit ? -420 : 0,
      y: isCircuit ? -880 : 320,
      z: 0,
      vz: 0,
      angle: isCircuit ? 0 : -Math.PI / 2,
      steerVisual: 0,
      vx: 0,
      vy: 0,
      hp: stats.maxHp,
      maxHp: stats.maxHp,
      paint: stats.paint.hex,
      trim: stats.paint.accent,
      driftCharge: 0,
      boostTimer: 0,
      hopTimer: 0,
      shieldTimer: 0,
      spinTimer: 0,
      empTimer: 0,
      atkCd: 0,
      defCd: 0,
      missileAmmo: isCircuit ? 0 : 2,
      missileCd: 0,
      lockedRivalId: null,
      overclock: null,
      savedSpecial: null,
      offTrack: false,
      lap: 1,
      wpIndex: 1,
      eliminated: false
    };

    const rivalConfigs = [
      { hex: '#00F0FF', trim: '#38BDF8', name: 'Apex-01', bodyType: 'COUPE', hp: 155 },
      { hex: '#FF2A6D', trim: '#FBBF24', name: 'Enforcer-02', bodyType: 'SUV', hp: 225 },
      { hex: '#39FF14', trim: '#10B981', name: 'V8-Stallion', bodyType: 'MUSCLE', hp: 190 },
      { hex: '#A855F7', trim: '#F472B6', name: 'Phantom-GT', bodyType: 'SUPER', hp: 150 },
      { hex: '#F59E0B', trim: '#FDE68A', name: 'Ironclad-05', bodyType: 'SUV', hp: 230 }
    ];

    const rivals = rivalConfigs.map((rc, i) => {
      const ang = (i / rivalConfigs.length) * Math.PI * 2;
      return {
        id: `ai_${i}`,
        name: rc.name,
        bodyType: rc.bodyType,
        x: isCircuit ? (-490 - i * 58) : Math.cos(ang) * 440,
        y: isCircuit ? (-880 + (i % 2 === 0 ? -30 : 30)) : Math.sin(ang) * 440,
        z: 0,
        vz: 0,
        angle: isCircuit ? 0 : ang + Math.PI,
        vx: 0,
        vy: 0,
        hp: rc.hp,
        maxHp: rc.hp,
        paint: rc.hex,
        trim: rc.trim,
        boostTimer: 0,
        spinTimer: 0,
        empTimer: 0,
        aiAtkCd: 2.5 + i * 0.9,
        wpIndex: 1,
        lap: 1,
        eliminated: false
      };
    });

    // Distinct Crate Types: 'WEAPON' (Homing Missiles / Special) vs 'OVERCLOCK' (Green Stat Core)
    const crates = (isCircuit
      ? [
          { x: 420, y: -880, kind: 'OVERCLOCK' }, { x: 1460, y: -120, kind: 'WEAPON' },
          { x: 840, y: 340, kind: 'OVERCLOCK' }, { x: -160, y: 820, kind: 'WEAPON' },
          { x: -1420, y: 220, kind: 'OVERCLOCK' }, { x: -1120, y: -620, kind: 'WEAPON' }
        ]
      : [
          { x: 0, y: 0, kind: 'WEAPON' }, { x: -290, y: -290, kind: 'OVERCLOCK' },
          { x: 290, y: -290, kind: 'WEAPON' }, { x: -290, y: 290, kind: 'WEAPON' },
          { x: 290, y: 290, kind: 'OVERCLOCK' }, { x: 0, y: -560, kind: 'WEAPON' }
        ]
    ).map((c, idx) => ({ id: idx, x: c.x, y: c.y, kind: c.kind, respawn: 0 }));

    const slicks = [];
    const pulses = [];
    const missiles = [];
    const floaters = [];
    const addFloater = (x, y, text, color = '#FBBF24') => floaters.push({ x, y, text, color, life: 1.1 });
    let countdownTimer = 3.2; // 3 -> 2 -> 1 -> GO!
    const keys = {};

    const fireHomingMissile = (shooter, targetCar, isPlayerShot = false) => {
      if (!targetCar) return false;
      missiles.push({
        x: shooter.x + Math.cos(shooter.angle) * 26,
        y: shooter.y + Math.sin(shooter.angle) * 26,
        angle: shooter.angle,
        speed: 740,
        ownerId: shooter.id,
        targetId: targetCar.id,
        isPlayer: isPlayerShot,
        life: 3.2
      });
      return true;
    };

    const triggerAttack = () => {
      if (countdownTimer > 0 || player.atkCd > 0 || player.empTimer > 0) return;
      const effLv = atkLv + (player.overclock === 'gadget' ? 1 : 0);
      player.atkCd = Math.max(3.5, atkSpec.cooldownSec - (effLv - 1) * 0.7);

      if (atkSpec.id === 'atk_shockwave') {
        const rad = 155 + (effLv - 1) * 35;
        pulses.push({ x: player.x, y: player.y, r: 10, maxR: rad, color: '#FF2A6D', life: 0.45, kind: 'SHOCKWAVE' });
        for (const r of rivals) {
          if (r.eliminated) continue;
          const dx = r.x - player.x;
          const dy = r.y - player.y;
          const d = Math.hypot(dx, dy);
          if (d < rad && d > 1) {
            const force = 340 + effLv * 60;
            r.vx += (dx / d) * force;
            r.vy += (dy / d) * force;
            r.hp = Math.max(0, r.hp - (18 + effLv * 6));
            addFloater(r.x, r.y, '⚡ SHOCKWAVE!', '#FF2A6D');
          }
        }
      } else if (atkSpec.id === 'atk_ram_surge') {
        const surge = 440 + effLv * 60;
        player.vx += Math.cos(player.angle) * surge;
        player.vy += Math.sin(player.angle) * surge;
        player.boostTimer = Math.max(player.boostTimer, 1.15);
        pulses.push({ x: player.x, y: player.y, r: 8, maxR: 85, color: '#F59E0B', life: 0.35, kind: 'RAM' });
        addFloater(player.x, player.y, '🔥 RAM SURGE!', '#F59E0B');
      } else {
        slicks.push({
          x: player.x - Math.cos(player.angle) * 32,
          y: player.y - Math.sin(player.angle) * 32,
          r: 26 + effLv * 5,
          life: 14 + effLv * 3
        });
        addFloater(player.x, player.y, '🛢️ SLICK DROPPED!', '#A855F7');
      }
    };

    const triggerDefense = () => {
      if (countdownTimer > 0 || player.defCd > 0 || player.empTimer > 0) return;
      const effLv = defLv + (player.overclock === 'gadget' ? 1 : 0);
      player.defCd = Math.max(3.5, defSpec.cooldownSec - (effLv - 1) * 0.7);

      if (defSpec.id === 'def_hydraulic_hop') {
        player.hopTimer = 0.75;
        player.vz = 175;
        if (effLv >= 3) player.boostTimer = Math.max(player.boostTimer, 1.0);
        addFloater(player.x, player.y, '🦘 HYDRAULIC HOP!', '#00F0FF');
      } else if (defSpec.id === 'def_reactive_shield') {
        player.shieldTimer = 2.4 + effLv * 0.6;
        addFloater(player.x, player.y, '🛡️ SHIELD ACTIVE!', '#39FF14');
      } else {
        const rad = 195 + effLv * 30;
        pulses.push({ x: player.x, y: player.y, r: 10, maxR: rad, color: '#FBBF24', life: 0.4, kind: 'STROBE' });
        for (const r of rivals) {
          if (!r.eliminated && Math.hypot(r.x - player.x, r.y - player.y) < rad) {
            r.spinTimer = 1.25 + effLv * 0.35;
            addFloater(r.x, r.y, '🔦 BLINDED!', '#FBBF24');
          }
        }
      }
    };

    // [SPACE] Fires Auto-Locked Homing Missile first, or triggers saved Crate Special Move
    const triggerSpecialMove = () => {
      if (countdownTimer > 0) return;
      if (player.missileAmmo > 0 && player.missileCd <= 0) {
        const locked = rivals.find((r) => !r.eliminated && r.id === player.lockedRivalId)
          || rivals.find((r) => !r.eliminated);
        if (locked && fireHomingMissile(player, locked, true)) {
          player.missileAmmo -= 1;
          player.missileCd = 0.65;
          addFloater(player.x, player.y, `🚀 MISSILE LOCK -> ${locked.name}!`, '#FF2A6D');
          return;
        }
      }

      if (!player.savedSpecial) return;
      const sp = player.savedSpecial;
      player.savedSpecial = null;

      if (sp.id === 'spec_mag_rail') {
        player.boostTimer = 3.2;
        player.shieldTimer = Math.max(player.shieldTimer, 3.2);
        pulses.push({ x: player.x, y: player.y, r: 12, maxR: 115, color: '#00F0FF', life: 0.5, kind: 'MAG' });
        addFloater(player.x, player.y, '🚄 MAG-RAIL OVERDRIVE!', '#00F0FF');
      } else if (sp.id === 'spec_emp_dome') {
        pulses.push({ x: player.x, y: player.y, r: 12, maxR: 270, color: '#A855F7', life: 0.55, kind: 'EMP' });
        for (const r of rivals) {
          if (!r.eliminated && Math.hypot(r.x - player.x, r.y - player.y) < 270) {
            r.empTimer = 2.8;
            addFloater(r.x, r.y, '💠 EMP DISABLED!', '#A855F7');
          }
        }
        addFloater(player.x, player.y, '💠 EMP SURGE DOME!', '#A855F7');
      } else {
        player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.35);
        player.spinTimer = 0;
        player.empTimer = 0;
        addFloater(player.x, player.y, '🔋 NANO-REPAIR (+35% HP)!', '#39FF14');
      }
    };

    this.keyDownHandler = (e) => {
      const k = e.key.toLowerCase();
      keys[k] = true;
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
        e.stopImmediatePropagation();
      }
      if (k === 'q') triggerAttack();
      if (k === 'e') triggerDefense();
      if (e.code === 'Space') {
        e.preventDefault();
        triggerSpecialMove();
      }
    };
    this.keyUpHandler = (e) => {
      const k = e.key.toLowerCase();
      keys[k] = false;
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
        e.stopImmediatePropagation();
      }
    };
    window.addEventListener('keydown', this.keyDownHandler, true);
    window.addEventListener('keyup', this.keyUpHandler, true);

    const bindHold = (id, keyName) => {
      const el = document.getElementById(id);
      if (!el) return;
      const down = (e) => { e.preventDefault(); keys[keyName] = true; };
      const up = (e) => { e.preventDefault(); keys[keyName] = false; };
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointerleave', up);
    };
    bindHold('mdd-btn-left', 'a');
    bindHold('mdd-btn-right', 'd');
    bindHold('mdd-btn-gas', 'w');
    bindHold('mdd-btn-brake', 's');

    document.getElementById('mdd-btn-atk')?.addEventListener('pointerdown', (e) => { e.preventDefault(); triggerAttack(); });
    document.getElementById('mdd-btn-def')?.addEventListener('pointerdown', (e) => { e.preventDefault(); triggerDefense(); });
    document.getElementById('mdd-btn-spec')?.addEventListener('pointerdown', (e) => { e.preventDefault(); triggerSpecialMove(); });
    document.getElementById('mdd-exit-paddock')?.addEventListener('click', () => {
      this.destroy();
      this.openArenaHub('PADDOCK');
    });
    document.getElementById('mdd-exit-world')?.addEventListener('click', () => {
      this.destroy();
      this.h?.closeModal?.();
    });

    let matchOver = false;
    let elapsedMatch = 0;
    const endMatch = (won, subtitle) => {
      if (matchOver) return;
      matchOver = true;
      this.destroy();

      if (isCircuit) {
        mdd.circuitMatches += 1;
        if (won) mdd.circuitWins += 1;
        if (won && (!mdd.bestLapSec || elapsedMatch / 3 < mdd.bestLapSec)) {
          mdd.bestLapSec = Number((elapsedMatch / 3).toFixed(2));
        }
      } else {
        mdd.demolitionMatches += 1;
        if (won) mdd.demolitionWins += 1;
      }
      window.saveState?.();

      this.h.openModal(won ? '🏆 ARENA VICTORY' : '🏁 HEAT COMPLETE', `
        <div style="background:linear-gradient(155deg,#2b0d17 0%,#120509 100%); border:2px solid ${won ? '#FBBF24' : '#FF2A6D'}; border-radius:16px; padding:18px; text-align:center; color:#FFFBEB;">
          <div style="font-size:10.5px; font-weight:900; color:${won ? '#39FF14' : '#FF2A6D'}; letter-spacing:0.1em;">
            ${modeBadge}
          </div>
          <h2 style="margin:6px 0; color:#FBBF24;">${won ? '1ST PLACE — MOTOR DISTRICT CHAMPION' : subtitle}</h2>
          <p style="font-size:12px; color:#E7CBA9; margin-bottom:14px;">
            Chassis: <strong>${stats.spec.name}</strong> • Time: <strong>${elapsedMatch.toFixed(1)}s</strong>
          </p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button class="btn active" style="padding:9px 18px; background:#881337; border-color:#FBBF24;" onclick="window.motorDistrictUI.launchMatch('${mode}')">
              🔄 Race Again
            </button>
            <button class="btn" style="padding:9px 18px; border-color:#00F0FF;" onclick="window.motorDistrictUI.openArenaHub('CHOPSHOP')">
              🔧 Arena Chop-Shop
            </button>
            <button class="btn" style="padding:9px 18px;" onclick="window.motorDistrictUI.openArenaHub('PADDOCK')">
              🏟️ Paddock
            </button>
          </div>
        </div>
      `);
    };
    // ==================== 2.5D BEHIND-THE-CAR CHASE PROJECTION ====================
    const HORIZON_Y = 148;
    const CAM_HEIGHT = 128;
    const FOCAL_LEN = 310;
    const CAM_BACK = 135;

    const projectChase = (wx, wy, wz = 0) => {
      const cosA = Math.cos(player.angle);
      const sinA = Math.sin(player.angle);
      const dx = wx - player.x;
      const dy = wy - player.y;

      const forward = dx * cosA + dy * sinA;
      const lateral = -dx * sinA + dy * cosA;
      const depth = forward + CAM_BACK;

      if (depth <= 18 || depth > 2200) return null;
      const scale = FOCAL_LEN / depth;
      return {
        sx: W / 2 + lateral * scale,
        sy: HORIZON_Y + (CAM_HEIGHT - wz) * scale,
        groundY: HORIZON_Y + CAM_HEIGHT * scale,
        scale,
        depth
      };
    };

    // Distance from any point (px, py) to nearest Circuit centerline segment
    const getTrackDistInfo = (px, py) => {
      let minDist = Infinity;
      let nearestX = px;
      let nearestY = py;
      for (let i = 0; i < trackWaypoints.length; i++) {
        const a = trackWaypoints[i];
        const b = trackWaypoints[(i + 1) % trackWaypoints.length];
        const vx = b.x - a.x;
        const vy = b.y - a.y;
        const lenSq = vx * vx + vy * vy || 1;
        const t = Math.max(0, Math.min(1, ((px - a.x) * vx + (py - a.y) * vy) / lenSq));
        const cx = a.x + vx * t;
        const cy = a.y + vy * t;
        const d = Math.hypot(px - cx, py - cy);
        if (d < minDist) {
          minDist = d;
          nearestX = cx;
          nearestY = cy;
        }
      }
      return { dist: minDist, nearestX, nearestY };
    };

    // Upgraded Rear-3/4 Multi-Archetype Renderer + Active Gadget & Target-Lock Visuals
    const drawCarChase25D = (car, isPlayer = false) => {
      if (car.eliminated) return;
      const p = projectChase(car.x, car.y, car.z || 0);
      if (!p) return;

      const s = Math.max(0.14, Math.min(2.35, p.scale * 1.18));
      const steerShift = isPlayer ? (player.steerVisual * 14 * s) : 0;

      // 1. Ground Drop Shadow
      ctx.save();
      ctx.translate(p.sx, p.groundY + 2 * s);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.62)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 45 * s, 13 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Elevated 2.5D Chassis
      ctx.save();
      ctx.translate(p.sx, p.sy);

      // Reactive Shield Dome or Neon Underglow
      if (car.shieldTimer > 0) {
        ctx.fillStyle = 'rgba(57, 255, 20, 0.16)';
        ctx.strokeStyle = '#39FF14';
        ctx.lineWidth = Math.max(2, 3.2 * s);
        ctx.beginPath();
        ctx.arc(0, -14 * s, 46 * s, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.strokeStyle = car.trim;
        ctx.lineWidth = Math.max(1.5, 2.2 * s);
        ctx.beginPath();
        ctx.ellipse(0, 2 * s, 45 * s, 12 * s, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Ram Surge Blazing Gold Energy Aura
      if (isPlayer && atkSpec.id === 'atk_ram_surge' && car.boostTimer > 0) {
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 4 * s;
        ctx.beginPath();
        ctx.moveTo(-46 * s, -6 * s);
        ctx.lineTo(0, -34 * s);
        ctx.lineTo(46 * s, -6 * s);
        ctx.stroke();
      }

      // Wide Rear Tires + Off-Track Dirt Kickup
      ctx.fillStyle = '#090b10';
      const tireW = (car.bodyType === 'SUV' ? 14 : 12) * s;
      const tireH = (car.bodyType === 'SUV' ? 16 : 13) * s;
      ctx.fillRect(-42 * s, -tireH + 3 * s, tireW, tireH);
      ctx.fillRect(42 * s - tireW, -tireH + 3 * s, tireW, tireH);

      if (car.offTrack && Math.hypot(car.vx, car.vy) > 60) {
        ctx.fillStyle = 'rgba(180, 83, 9, 0.55)';
        ctx.beginPath();
        ctx.arc(-34 * s, 2 * s, 8 * s * Math.random(), 0, Math.PI * 2);
        ctx.arc(34 * s, 2 * s, 8 * s * Math.random(), 0, Math.PI * 2);
        ctx.fill();
      }

      if (car.bodyType === 'SUV') {
        ctx.fillStyle = car.paint;
        ctx.strokeStyle = isPlayer ? '#FBBF24' : car.trim;
        ctx.lineWidth = Math.max(1.2, 2 * s);
        ctx.beginPath();
        ctx.roundRect(-36 * s, -36 * s, 72 * s, 36 * s, 6 * s);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#090d16';
        ctx.fillRect(-29 * s + steerShift * 0.4, -32 * s, 58 * s, 14 * s);
        ctx.fillStyle = '#FF2A6D';
        ctx.fillRect(-18 * s + steerShift * 0.5, -40 * s, 36 * s, 4 * s);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(-38 * s, -8 * s, 76 * s, 8 * s);
      } else if (car.bodyType === 'SUPER') {
        ctx.fillStyle = car.paint;
        ctx.strokeStyle = isPlayer ? '#FBBF24' : car.trim;
        ctx.lineWidth = Math.max(1.2, 2 * s);
        ctx.beginPath();
        ctx.moveTo(-42 * s, 0);
        ctx.lineTo(-34 * s, -20 * s);
        ctx.lineTo(34 * s, -20 * s);
        ctx.lineTo(42 * s, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#090d16';
        ctx.beginPath();
        ctx.ellipse(steerShift * 0.4, -21 * s, 21 * s, 8 * s, 0, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#111827';
        ctx.fillRect(-38 * s, -27 * s, 76 * s, 4 * s);
      } else if (car.bodyType === 'MUSCLE') {
        ctx.fillStyle = car.paint;
        ctx.strokeStyle = isPlayer ? '#FBBF24' : car.trim;
        ctx.lineWidth = Math.max(1.2, 2 * s);
        ctx.beginPath();
        ctx.roundRect(-37 * s, -23 * s, 74 * s, 23 * s, 4 * s);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#090d16';
        ctx.beginPath();
        ctx.roundRect(-25 * s + steerShift * 0.4, -32 * s, 50 * s, 11 * s, 4 * s);
        ctx.fill();
        ctx.fillStyle = '#FBBF24';
        ctx.fillRect(-8 * s, -23 * s, 5 * s, 23 * s);
        ctx.fillRect(3 * s, -23 * s, 5 * s, 23 * s);
      } else {
        ctx.fillStyle = car.paint;
        ctx.strokeStyle = isPlayer ? '#FBBF24' : car.trim;
        ctx.lineWidth = Math.max(1.2, 2 * s);
        ctx.beginPath();
        ctx.roundRect(-35 * s, -22 * s, 70 * s, 22 * s, 7 * s);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#090d16';
        ctx.beginPath();
        ctx.roundRect(-23 * s + steerShift * 0.4, -31 * s, 46 * s, 11 * s, 5 * s);
        ctx.fill();
        ctx.fillStyle = car.trim;
        ctx.fillRect(-24 * s, -28 * s, 3 * s, 6 * s);
        ctx.fillRect(21 * s, -28 * s, 3 * s, 6 * s);
        ctx.fillRect(-35 * s, -30 * s, 70 * s, 3.5 * s);
      }

      // Twin Shoulder Missile Pods when Homing Missiles are loaded
      if (isPlayer && player.missileAmmo > 0) {
        ctx.fillStyle = '#FF2A6D';
        ctx.fillRect(-31 * s, -26 * s, 7 * s, 7 * s);
        ctx.fillRect(24 * s, -26 * s, 7 * s, 7 * s);
      }

      // Glowing Tail Lights & Nitro Afterburners
      ctx.fillStyle = '#FF2A6D';
      ctx.fillRect(-31 * s, -14 * s, 14 * s, 4.5 * s);
      ctx.fillRect(17 * s, -14 * s, 14 * s, 4.5 * s);

      if (car.boostTimer > 0) {
        ctx.fillStyle = '#00F0FF';
        const flame = (11 + Math.random() * 11) * s;
        ctx.beginPath();
        ctx.arc(-16 * s, -3 * s, flame * 0.55, 0, Math.PI * 2);
        ctx.arc(16 * s, -3 * s, flame * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      // EMP Stun Arcs
      if (car.empTimer > 0) {
        ctx.strokeStyle = '#A855F7';
        ctx.lineWidth = 2 * s;
        ctx.strokeRect(-40 * s, -38 * s, 80 * s, 40 * s);
      }

      ctx.restore();

      // Auto-Lock Homing Missile Targeting Reticle on Locked Rival
      if (!isPlayer && player.lockedRivalId === car.id && player.missileAmmo > 0) {
        const retR = Math.max(16, 36 * s);
        ctx.save();
        ctx.translate(p.sx, p.sy - 16 * s);
        ctx.rotate(elapsedMatch * 2.5);
        ctx.strokeStyle = '#FF2A6D';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(-retR / 2, -retR / 2, retR, retR);
        ctx.restore();
      }

      // Rival Floating Health Bar
      if (!isPlayer && s > 0.22) {
        const bw = 48 * s;
        ctx.fillStyle = '#120509';
        ctx.fillRect(p.sx - bw / 2, p.sy - 44 * s, bw, Math.max(3, 5 * s));
        ctx.fillStyle = car.hp / car.maxHp > 0.4 ? '#39FF14' : '#FF2A6D';
        ctx.fillRect(p.sx - bw / 2, p.sy - 44 * s, bw * Math.max(0, car.hp / car.maxHp), Math.max(3, 5 * s));
      }
    };
        let lastTs = performance.now();
    const step = (now) => {
      if (matchOver || !document.getElementById('mdd-arena-canvas')) return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (countdownTimer > 0) {
        countdownTimer = Math.max(0, countdownTimer - dt);
      } else {
        elapsedMatch += dt;
      }

      player.atkCd = Math.max(0, player.atkCd - dt);
      player.defCd = Math.max(0, player.defCd - dt);
      player.missileCd = Math.max(0, player.missileCd - dt);
      player.boostTimer = Math.max(0, player.boostTimer - dt);
      player.hopTimer = Math.max(0, player.hopTimer - dt);
      player.shieldTimer = Math.max(0, player.shieldTimer - dt);
      player.spinTimer = Math.max(0, player.spinTimer - dt);
      player.empTimer = Math.max(0, player.empTimer - dt);

      if (player.z > 0 || player.vz > 0) {
        player.z += player.vz * dt;
        player.vz -= 460 * dt;
        if (player.z <= 0) {
          player.z = 0;
          player.vz = 0;
        }
      }

      if (isCircuit) {
        const tInfo = getTrackDistInfo(player.x, player.y);
        player.offTrack = tInfo.dist > 132;
        if (tInfo.dist > 220) {
          const pushX = (tInfo.nearestX - player.x) / tInfo.dist;
          const pushY = (tInfo.nearestY - player.y) / tInfo.dist;
          player.x = tInfo.nearestX - pushX * 220;
          player.y = tInfo.nearestY - pushY * 220;
          player.vx = player.vx * 0.65 + pushX * 160;
          player.vy = player.vy * 0.65 + pushY * 160;
        }
      } else {
        player.offTrack = false;
      }

      const effStats = this.getComputedStats(mdd.selectedVehicleId, player.overclock);
      const surfaceMult = player.offTrack ? 0.56 : 1.0;
      const maxSpd = (460 + effStats.speed * 3.1 + (player.boostTimer > 0 ? 190 : 0)) * surfaceMult;
      const turnRate = (isCircuit ? 2.15 : 2.65) * (1 + (effStats.handling / 100) * 0.45) * dt;

      const gas = keys['w'] || keys['arrowup'];
      const brake = keys['s'] || keys['arrowdown'];
      const left = keys['a'] || keys['arrowleft'];
      const right = keys['d'] || keys['arrowright'];

      const targetSteer = (right ? 1 : 0) - (left ? 1 : 0);
      player.steerVisual += (targetSteer - player.steerVisual) * Math.min(1, 14 * dt);

      if (countdownTimer <= 0) {
        if (player.spinTimer > 0) {
          player.angle += 7.5 * dt;
        } else {
          if (left) player.angle -= turnRate;
          if (right) player.angle += turnRate;
        }

        const fwdX = Math.cos(player.angle);
        const fwdY = Math.sin(player.angle);
        const rightX = -fwdY;
        const rightY = fwdX;
        const accel = (980 + effStats.speed * 5.5) * surfaceMult * dt;

        if (gas || player.boostTimer > 0) {
          player.vx += fwdX * accel;
          player.vy += fwdY * accel;
        } else if (brake) {
          player.vx -= fwdX * accel * 0.85;
          player.vy -= fwdY * accel * 0.85;
        }

        const forwardVel = player.vx * fwdX + player.vy * fwdY;
        const lateralVel = player.vx * rightX + player.vy * rightY;
        const isDrifting = isCircuit && brake && (left || right) && Math.abs(forwardVel) > 190 && player.z === 0;
        const gripKill = isDrifting ? 0.94 : (isCircuit ? 0.82 : 0.62);
        const dampedLat = lateralVel * Math.pow(gripKill, dt * 60);
        player.vx = fwdX * forwardVel + rightX * dampedLat;
        player.vy = fwdY * forwardVel + rightY * dampedLat;

        if (isDrifting) {
          player.driftCharge = Math.min(2.0, player.driftCharge + dt * (1.1 + effStats.boost / 120));
        } else if (player.driftCharge >= 0.85) {
          player.boostTimer = Math.max(player.boostTimer, player.driftCharge >= 1.65 ? 1.5 : 0.85);
          addFloater(player.x + fwdX * 60, player.y + fwdY * 60, player.driftCharge >= 1.65 ? 'GOLD DRIFT BOOST!' : 'CYAN DRIFT BOOST!', '#00F0FF');
          player.driftCharge = 0;
        } else {
          player.driftCharge = Math.max(0, player.driftCharge - dt * 1.5);
        }

        const damping = Math.pow(gas || player.boostTimer > 0 ? 0.36 : 0.16, dt);
        player.vx *= damping;
        player.vy *= damping;

        const curSpd = Math.hypot(player.vx, player.vy);
        if (curSpd > maxSpd) {
          player.vx = (player.vx / curSpd) * maxSpd;
          player.vy = (player.vy / curSpd) * maxSpd;
        }
        player.x += player.vx * dt;
        player.y += player.vy * dt;
      }

      for (const pad of boostPads) {
        if (Math.hypot(player.x - pad.x, player.y - pad.y) < 56 && player.z < 10) {
          player.boostTimer = Math.max(player.boostTimer, 1.25);
          if (pad.isRamp) {
            player.vz = 210;
            addFloater(pad.x, pad.y, '🚀 RAMP LAUNCH!', '#FBBF24');
          } else {
            addFloater(pad.x, pad.y, '⚡ TURBO STRIP!', '#00F0FF');
          }
        }
      }

      if (isCircuit) {
        player.x = Math.max(-1640, Math.min(1700, player.x));
        player.y = Math.max(-1080, Math.min(1080, player.y));
        const wp = trackWaypoints[player.wpIndex];
        if (Math.hypot(player.x - wp.x, player.y - wp.y) < 185) {
          player.wpIndex = (player.wpIndex + 1) % trackWaypoints.length;
          if (player.wpIndex === 1) {
            player.lap += 1;
            if (player.lap > 3) return endMatch(true, 'Circuit Winner');
            addFloater(player.x + Math.cos(player.angle) * 80, player.y + Math.sin(player.angle) * 80, `LAP ${player.lap} / 3`, '#FBBF24');
          }
        }
      } else {
        const distFromCenter = Math.hypot(player.x, player.y);
        if (distFromCenter > 720) {
          const nx = player.x / distFromCenter;
          const ny = player.y / distFromCenter;
          player.x = nx * 720;
          player.y = ny * 720;
          player.vx = player.vx * 0.5 - nx * 180;
          player.vy = player.vy * 0.5 - ny * 180;
        }
      }
      // Auto-Lock Nearest Rival in Front of Player for Homing Missiles
      let bestTarget = null;
      let bestScore = Infinity;
      const pFwdX = Math.cos(player.angle);
      const pFwdY = Math.sin(player.angle);
      for (const r of rivals) {
        if (r.eliminated) continue;
        const dx = r.x - player.x;
        const dy = r.y - player.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 950 || dist < 1) continue;
        const dot = (dx * pFwdX + dy * pFwdY) / dist;
        const score = dist * (dot > 0.2 ? 0.55 : 1.35);
        if (score < bestScore) {
          bestScore = score;
          bestTarget = r;
        }
      }
      player.lockedRivalId = bestTarget ? bestTarget.id : null;

      // Color-Coded Mystery Crates Pickup
      for (const cr of crates) {
        if (cr.respawn > 0) {
          cr.respawn = Math.max(0, cr.respawn - dt);
          continue;
        }
        if (Math.hypot(player.x - cr.x, player.y - cr.y) < 46) {
          cr.respawn = 7.0;
          if (cr.kind === 'OVERCLOCK') {
            const cats = ['powertrain', 'suspension', 'chassis', 'gadget'];
            const picked = cats[Math.floor(Math.random() * cats.length)];
            player.overclock = picked;
            addFloater(cr.x, cr.y, `⚡ OVERCLOCK: +1 ${picked.toUpperCase()}!`, '#39FF14');
          } else if (Math.random() < 0.6) {
            player.missileAmmo = Math.min(4, player.missileAmmo + 2);
            addFloater(cr.x, cr.y, '🚀 +2 HOMING MISSILES [SPACE]!', '#FF2A6D');
          } else {
            const sp = MDD_SPECIAL_MOVES[Math.floor(Math.random() * MDD_SPECIAL_MOVES.length)];
            player.savedSpecial = sp;
            addFloater(cr.x, cr.y, `📦 ${sp.name.toUpperCase()} [SPACE]`, '#A855F7');
          }
        }
      }

      // Homing Missiles Guidance & Impact
      for (let i = missiles.length - 1; i >= 0; i--) {
        const m = missiles[i];
        m.life -= dt;
        if (m.life <= 0) {
          missiles.splice(i, 1);
          continue;
        }
        const target = m.targetId === 'player'
          ? (!player.eliminated ? player : null)
          : rivals.find((r) => !r.eliminated && r.id === m.targetId);

        if (target) {
          const desired = Math.atan2(target.y - m.y, target.x - m.x);
          let diff = desired - m.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          m.angle += Math.max(-5.2 * dt, Math.min(5.2 * dt, diff));
        }

        m.x += Math.cos(m.angle) * m.speed * dt;
        m.y += Math.sin(m.angle) * m.speed * dt;

        if (target && Math.hypot(m.x - target.x, m.y - target.y) < 36) {
          pulses.push({ x: target.x, y: target.y, r: 10, maxR: 95, color: '#FF2A6D', life: 0.4, kind: 'BLAST' });
          target.vx += Math.cos(m.angle) * 260;
          target.vy += Math.sin(m.angle) * 260;
          if (target.id === 'player') {
            if (player.shieldTimer <= 0) {
              player.hp = Math.max(0, player.hp - 24);
              addFloater(player.x, player.y, '💥 HIT BY MISSILE (-24 HP)!', '#FF2A6D');
            }
          } else {
            target.hp = Math.max(0, target.hp - 44);
            addFloater(target.x, target.y, '🚀 DIRECT HIT (-44 HP)!', '#FF2A6D');
            if (target.hp <= 0 && !target.eliminated) {
              target.eliminated = true;
              mdd.knockouts += 1;
              addFloater(target.x, target.y, `💥 ${target.name} WRECKED!`, '#FBBF24');
            }
          }
          missiles.splice(i, 1);
          if (player.hp <= 0) return endMatch(false, 'Wrecked by Homing Missile');
        }
      }

      // Slick hazards
      for (let i = slicks.length - 1; i >= 0; i--) {
        slicks[i].life -= dt;
        if (slicks[i].life <= 0) slicks.splice(i, 1);
      }
      // Update AI rivals (Demolition AI hunts nearest opponent & fires missiles)
      let aliveRivals = 0;
      for (const r of rivals) {
        if (r.eliminated) continue;
        aliveRivals += 1;
        r.spinTimer = Math.max(0, r.spinTimer - dt);
        r.empTimer = Math.max(0, r.empTimer - dt);
        r.aiAtkCd = Math.max(0, (r.aiAtkCd || 3) - dt);

        if (r.z > 0 || r.vz > 0) {
          r.z += r.vz * dt;
          r.vz -= 460 * dt;
          if (r.z <= 0) {
            r.z = 0;
            r.vz = 0;
          }
        }

        if (countdownTimer <= 0) {
          if (r.spinTimer > 0) {
            r.angle += 7.0 * dt;
          } else {
            let target = isCircuit ? trackWaypoints[r.wpIndex] : null;
            if (!isCircuit) {
              let nearestOpp = player;
              let bestD = Math.hypot(player.x - r.x, player.y - r.y);
              for (const other of rivals) {
                if (other.eliminated || other.id === r.id) continue;
                const d = Math.hypot(other.x - r.x, other.y - r.y);
                if (d < bestD) {
                  bestD = d;
                  nearestOpp = other;
                }
              }
              target = nearestOpp;

              if (r.aiAtkCd <= 0 && bestD < 520 && r.empTimer <= 0) {
                r.aiAtkCd = 6.5 + Math.random() * 3.0;
                fireHomingMissile(r, nearestOpp, false);
              }
            }

            const desired = Math.atan2(target.y - r.y, target.x - r.x);
            let diff = desired - r.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            r.angle += Math.max(-3.1 * dt, Math.min(3.1 * dt, diff));

            const aiSpd = r.empTimer > 0 ? 220 : (isCircuit ? 430 : 385);
            r.vx = r.vx * 0.88 + Math.cos(r.angle) * aiSpd * 0.12;
            r.vy = r.vy * 0.88 + Math.sin(r.angle) * aiSpd * 0.12;
          }

          r.x += r.vx * dt;
          r.y += r.vy * dt;
        }

        for (const pad of boostPads) {
          if (Math.hypot(r.x - pad.x, r.y - pad.y) < 56 && r.z < 10) {
            r.boostTimer = Math.max(r.boostTimer, 1.1);
            if (pad.isRamp) r.vz = 195;
          }
        }

        for (const sl of slicks) {
          if (Math.hypot(r.x - sl.x, r.y - sl.y) < sl.r + 16 && r.spinTimer <= 0 && r.z < 10) {
            r.spinTimer = 1.4;
            addFloater(r.x, r.y, 'SPIN OUT!', '#A855F7');
          }
        }

        if (isCircuit) {
          const wp = trackWaypoints[r.wpIndex];
          if (Math.hypot(r.x - wp.x, r.y - wp.y) < 185) {
            r.wpIndex = (r.wpIndex + 1) % trackWaypoints.length;
            if (r.wpIndex === 1) {
              r.lap += 1;
              if (r.lap > 3) return endMatch(false, `${r.name} Took 1st Place`);
            }
          }
        } else {
          const dCenter = Math.hypot(r.x, r.y);
          if (dCenter > 720) {
            r.x = (r.x / dCenter) * 720;
            r.y = (r.y / dCenter) * 720;
          }
        }

        // AI-vs-AI Demolition Pit Collisions
        if (!isCircuit) {
          for (const other of rivals) {
            if (other.eliminated || other.id <= r.id) continue;
            const odx = other.x - r.x;
            const ody = other.y - r.y;
            const odist = Math.hypot(odx, ody);
            if (odist < 40 && odist > 0.1) {
              const onx = odx / odist;
              const ony = ody / odist;
              r.x -= onx * 6;
              r.y -= ony * 6;
              other.x += onx * 6;
              other.y += ony * 6;
              r.vx -= onx * 160;
              r.vy -= ony * 160;
              other.vx += onx * 160;
              other.vy += ony * 160;
              r.hp = Math.max(0, r.hp - 12);
              other.hp = Math.max(0, other.hp - 12);
              if (r.hp <= 0 && !r.eliminated) {
                r.eliminated = true;
                pulses.push({ x: r.x, y: r.y, r: 8, maxR: 90, color: '#FF2A6D', life: 0.4, kind: 'BLAST' });
              }
              if (other.hp <= 0 && !other.eliminated) {
                other.eliminated = true;
                pulses.push({ x: other.x, y: other.y, r: 8, maxR: 90, color: '#FF2A6D', life: 0.4, kind: 'BLAST' });
              }
            }
          }
        }

        // Player-vs-Rival Collision
        const dx = r.x - player.x;
        const dy = r.y - player.y;
        const dist = Math.hypot(dx, dy);
        const airborneClear = Math.abs((player.z || 0) - (r.z || 0)) > 24 || player.hopTimer > 0;
        if (dist < 44 && dist > 0.1 && !airborneClear) {
          const nx = dx / dist;
          const ny = dy / dist;
          const relSpd = Math.hypot(player.vx - r.vx, player.vy - r.vy);
          const push = 220 + relSpd * 0.45;

          player.x -= nx * 8;
          player.y -= ny * 8;
          r.x += nx * 8;
          r.y += ny * 8;

          player.vx -= nx * push * 0.45;
          player.vy -= ny * push * 0.45;
          r.vx += nx * push * 0.8;
          r.vy += ny * push * 0.8;

          const ramMult = (atkSpec.id === 'atk_ram_surge' && player.boostTimer > 0) ? (1.35 + atkLv * 0.25) : 1.0;
          const armorFactor = 0.75 + effStats.armor / 100;
          const dealt = Math.round((15 + relSpd * 0.055) * armorFactor * ramMult);
          r.hp = Math.max(0, r.hp - dealt);

          if (player.shieldTimer <= 0) {
            const taken = Math.max(4, Math.round((10 + relSpd * 0.03) / armorFactor));
            player.hp = Math.max(0, player.hp - taken);
          }

          if (r.hp <= 0 && !r.eliminated) {
            r.eliminated = true;
            mdd.knockouts += 1;
            pulses.push({ x: r.x, y: r.y, r: 10, maxR: 120, color: '#FF2A6D', life: 0.55, kind: 'BLAST' });
            addFloater(r.x, r.y, `💥 ${r.name} WRECKED!`, '#FF2A6D');
          }
          if (player.hp <= 0) {
            return endMatch(false, 'Chassis Wrecked in the Arena');
          }
        }
      }

      if (!isCircuit && aliveRivals === 0) {
        return endMatch(true, 'Last Car Standing');
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].r += (pulses[i].maxR - pulses[i].r) * 12 * dt;
        pulses[i].life -= dt;
        if (pulses[i].life <= 0) pulses.splice(i, 1);
      }
      for (let i = floaters.length - 1; i >= 0; i--) {
        floaters[i].life -= dt;
        if (floaters[i].life <= 0) floaters.splice(i, 1);
      }

      const atkBtn = document.getElementById('mdd-btn-atk');
      if (atkBtn) atkBtn.textContent = player.atkCd > 0 ? `ATK (${player.atkCd.toFixed(1)}s)` : `${atkSpec.icon} ATK [Q]`;
      const defBtn = document.getElementById('mdd-btn-def');
      if (defBtn) defBtn.textContent = player.defCd > 0 ? `DEF (${player.defCd.toFixed(1)}s)` : `${defSpec.icon} DEF [E]`;
      const specBtn = document.getElementById('mdd-btn-spec');
      if (specBtn) {
        if (player.missileAmmo > 0) {
          specBtn.textContent = `🚀 MISSILES (${player.missileAmmo}) [SPC]`;
          specBtn.style.borderColor = '#FF2A6D';
        } else if (player.savedSpecial) {
          specBtn.textContent = `${player.savedSpecial.icon} ${player.savedSpecial.name}`;
          specBtn.style.borderColor = player.savedSpecial.accent;
        } else {
          specBtn.textContent = '📦 CRATE [SPC]';
          specBtn.style.borderColor = '#A855F7';
        }
      }

      // ==================== RENDER UPGRADED 2.5D BEHIND-THE-CAR CHASE WORLD ====================
      // 1. Rich Burgundy, Crimson & 24K Gold Horizon Skybox + Lit City Skyline
      const skyGrad = ctx.createLinearGradient(0, 0, 0, HORIZON_Y);
      skyGrad.addColorStop(0, '#090306');
      skyGrad.addColorStop(0.55, '#4c0519');
      skyGrad.addColorStop(1, '#d97706');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, HORIZON_Y);

      const skyShift = ((-player.angle / (Math.PI * 2)) * W * 2) % W;
      for (let i = -1; i < 18; i++) {
        const bx = ((i * 75 + skyShift) % (W + 150)) - 75;
        const bh = 28 + ((Math.abs(i * 37) % 5) * 13);
        ctx.fillStyle = '#0d060a';
        ctx.fillRect(bx, HORIZON_Y - bh, 56, bh);
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(0,240,255,0.4)' : 'rgba(251,191,36,0.45)';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx, HORIZON_Y - bh, 56, bh);
        // Lit skyline windows
        ctx.fillStyle = i % 3 === 0 ? 'rgba(251,191,36,0.35)' : 'rgba(0,240,255,0.28)';
        for (let wy = HORIZON_Y - bh + 6; wy < HORIZON_Y - 6; wy += 8) {
          ctx.fillRect(bx + 8, wy, 6, 3);
          ctx.fillRect(bx + 24, wy, 6, 3);
          ctx.fillRect(bx + 40, wy, 6, 3);
        }
      }

      // Horizon Neon Glow Line
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, HORIZON_Y);
      ctx.lineTo(W, HORIZON_Y);
      ctx.stroke();

      // 2. Textured Turf / Arena Ground Plane
      const gndGrad = ctx.createLinearGradient(0, HORIZON_Y, 0, H);
      gndGrad.addColorStop(0, isCircuit ? '#1a120b' : '#1f0912');
      gndGrad.addColorStop(1, '#090407');
      ctx.fillStyle = gndGrad;
      ctx.fillRect(0, HORIZON_Y, W, H - HORIZON_Y);

      // Perspective Ground Grid Lines
      ctx.strokeStyle = isCircuit ? 'rgba(180, 83, 9, 0.14)' : 'rgba(251, 191, 36, 0.12)';
      ctx.lineWidth = 1.5;
      const gStartX = Math.floor((player.x - 1600) / 200) * 200;
      const gStartY = Math.floor((player.y - 1600) / 200) * 200;
      for (let gx = gStartX; gx <= player.x + 1600; gx += 200) {
        const p1 = projectChase(gx, player.y - 1600, 0);
        const p2 = projectChase(gx, player.y + 1600, 0);
        if (p1 && p2) {
          ctx.beginPath(); ctx.moveTo(p1.sx, p1.sy); ctx.lineTo(p2.sx, p2.sy); ctx.stroke();
        }
      }
      for (let gy = gStartY; gy <= player.y + 1600; gy += 200) {
        const p1 = projectChase(player.x - 1600, gy, 0);
        const p2 = projectChase(player.x + 1600, gy, 0);
        if (p1 && p2) {
          ctx.beginPath(); ctx.moveTo(p1.sx, p1.sy); ctx.lineTo(p2.sx, p2.sy); ctx.stroke();
        }
      }

      // Helper to draw perspective road ribbons + 3D-extruded Steel Guardrails on turns
      const drawChaseSegment = (ax, ay, bx, by, halfWidth, fillStyle, isTurnRail = false) => {
        const nx = -(by - ay);
        const ny = (bx - ax);
        const len = Math.hypot(nx, ny) || 1;
        const ux = (nx / len) * halfWidth;
        const uy = (ny / len) * halfWidth;

        const c1 = projectChase(ax - ux, ay - uy, 0);
        const c2 = projectChase(ax + ux, ay + uy, 0);
        const c3 = projectChase(bx + ux, by + uy, 0);
        const c4 = projectChase(bx - ux, by - uy, 0);
        if (!c1 || !c2 || !c3 || !c4) return;

        ctx.fillStyle = fillStyle;
        ctx.beginPath();
        ctx.moveTo(c1.sx, c1.sy);
        ctx.lineTo(c2.sx, c2.sy);
        ctx.lineTo(c3.sx, c3.sy);
        ctx.lineTo(c4.sx, c4.sy);
        ctx.closePath();
        ctx.fill();

        // Alternating Burgundy & Gold Curb Rumble Strips
        ctx.strokeStyle = isTurnRail ? '#FF2A6D' : '#FBBF24';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(c1.sx, c1.sy); ctx.lineTo(c4.sx, c4.sy);
        ctx.moveTo(c2.sx, c2.sy); ctx.lineTo(c3.sx, c3.sy);
        ctx.stroke();

        // Elevated 2.5D Guardrails along turns & outer corners
        if (isTurnRail) {
          const rx = (nx / len) * (halfWidth + 46);
          const ry = (ny / len) * (halfWidth + 46);
          const g1 = projectChase(ax - rx, ay - ry, 18);
          const g4 = projectChase(bx - rx, by - ry, 18);
          const g2 = projectChase(ax + rx, ay + ry, 18);
          const g3 = projectChase(bx + rx, by + ry, 18);
          if (g1 && g4) {
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = Math.max(2, 4 * g1.scale);
            ctx.beginPath(); ctx.moveTo(g1.sx, g1.sy); ctx.lineTo(g4.sx, g4.sy); ctx.stroke();
          }
          if (g2 && g3) {
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = Math.max(2, 4 * g2.scale);
            ctx.beginPath(); ctx.moveTo(g2.sx, g2.sy); ctx.lineTo(g3.sx, g3.sy); ctx.stroke();
          }
        }
      };

      if (isCircuit) {
        for (let i = 0; i < trackWaypoints.length; i++) {
          const a = trackWaypoints[i];
          const b = trackWaypoints[(i + 1) % trackWaypoints.length];
          const steps = 10;
          for (let sIdx = 0; sIdx < steps; sIdx++) {
            const t0 = sIdx / steps;
            const t1 = (sIdx + 1) / steps;
            const x0 = a.x + (b.x - a.x) * t0;
            const y0 = a.y + (b.y - a.y) * t0;
            const x1 = a.x + (b.x - a.x) * t1;
            const y1 = a.y + (b.y - a.y) * t1;
            const asphalt = (i + sIdx) % 2 === 0 ? '#1d1d29' : '#161621';
            const nearCorner = sIdx <= 2 || sIdx >= 7;
            drawChaseSegment(x0, y0, x1, y1, 130, asphalt, nearCorner);

            const m0 = projectChase(x0, y0, 0);
            const m1 = projectChase(x1, y1, 0);
            if (m0 && m1 && sIdx % 2 === 0) {
              ctx.strokeStyle = '#00F0FF';
              ctx.lineWidth = Math.max(1.5, 3 * m0.scale);
              ctx.beginPath();
              ctx.moveTo(m0.sx, m0.sy);
              ctx.lineTo(m1.sx, m1.sy);
              ctx.stroke();
            }
          }
        }
      } else {
        // Colossal Steel Demolition Bowl + Elevated Arena Perimeter Wall
        const ringSegs = 48;
        const drawArenaRing = (radius, zH, color, lw) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = lw;
          ctx.beginPath();
          let started = false;
          for (let i = 0; i <= ringSegs; i++) {
            const ang = (i / ringSegs) * Math.PI * 2;
            const pt = projectChase(Math.cos(ang) * radius, Math.sin(ang) * radius, zH);
            if (pt) {
              if (!started) { ctx.moveTo(pt.sx, pt.sy); started = true; }
              else ctx.lineTo(pt.sx, pt.sy);
            } else {
              started = false;
            }
          }
          ctx.stroke();
        };
        drawArenaRing(735, 0, '#FF2A6D', 5);
        drawArenaRing(735, 22, '#FBBF24', 3.5);
        drawArenaRing(440, 0, '#FBBF24', 2);
        drawArenaRing(180, 0, '#00F0FF', 2);
      }

      // Render Natural Perimeter Props (Pine Trees, Floodlight Towers & Tire Barriers)
      for (const prop of borderProps) {
        const pp = projectChase(prop.x, prop.y, 0);
        if (!pp || pp.scale < 0.14) continue;
        const sc = pp.scale;
        if (prop.kind === 'TREE') {
          ctx.fillStyle = '#451a03';
          ctx.fillRect(pp.sx - 4 * sc, pp.sy - 24 * sc, 8 * sc, 24 * sc);
          ctx.fillStyle = '#065f46';
          ctx.beginPath();
          ctx.moveTo(pp.sx, pp.sy - 78 * sc);
          ctx.lineTo(pp.sx - 24 * sc, pp.sy - 20 * sc);
          ctx.lineTo(pp.sx + 24 * sc, pp.sy - 20 * sc);
          ctx.closePath();
          ctx.fill();
        } else if (prop.kind === 'TOWER') {
          ctx.fillStyle = '#334155';
          ctx.fillRect(pp.sx - 4 * sc, pp.sy - 96 * sc, 8 * sc, 96 * sc);
          ctx.fillStyle = '#FBBF24';
          ctx.fillRect(pp.sx - 16 * sc, pp.sy - 104 * sc, 32 * sc, 10 * sc);
        } else {
          ctx.fillStyle = '#18181b';
          ctx.strokeStyle = '#FF2A6D';
          ctx.lineWidth = Math.max(1.5, 2 * sc);
          ctx.beginPath();
          ctx.ellipse(pp.sx, pp.sy - 8 * sc, 18 * sc, 10 * sc, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }
      // Boost Strips & Jump Ramps
      for (const pad of boostPads) {
        const pp = projectChase(pad.x, pad.y, 0);
        if (!pp) continue;
        const pw = 56 * pp.scale;
        const ph = 24 * pp.scale;
        ctx.fillStyle = pad.isRamp ? 'rgba(251, 191, 36, 0.35)' : 'rgba(0, 240, 255, 0.32)';
        ctx.strokeStyle = pad.isRamp ? '#FBBF24' : '#00F0FF';
        ctx.lineWidth = Math.max(1.5, 2.5 * pp.scale);
        ctx.fillRect(pp.sx - pw / 2, pp.sy - ph / 2, pw, ph);
        ctx.strokeRect(pp.sx - pw / 2, pp.sy - ph / 2, pw, ph);
        if (pp.scale > 0.25) {
          ctx.fillStyle = '#FFFBEB';
          ctx.font = `bold ${Math.max(9, Math.round(13 * pp.scale))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(pad.isRamp ? '▲ RAMP ▲' : '⚡ BOOST', pp.sx, pp.sy + 4 * pp.scale);
        }
      }

      // Oil Slicks
      for (const sl of slicks) {
        const sp = projectChase(sl.x, sl.y, 0);
        if (!sp) continue;
        ctx.fillStyle = 'rgba(168, 85, 247, 0.65)';
        ctx.beginPath();
        ctx.ellipse(sp.sx, sp.sy, sl.r * sp.scale, sl.r * 0.38 * sp.scale, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Color-Coded Mystery Crates (Green Overclock Core vs. Crimson/Purple Weapon Pod)
      for (const cr of crates) {
        if (cr.respawn > 0) continue;
        const bob = 10 + Math.sin(elapsedMatch * 4 + cr.id) * 6;
        const cp = projectChase(cr.x, cr.y, bob);
        if (!cp) continue;
        const sz = Math.max(9, 32 * cp.scale);
        const isWeapon = cr.kind === 'WEAPON';

        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.beginPath();
        ctx.ellipse(cp.sx, cp.groundY, sz * 0.6, sz * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isWeapon ? '#4c0519' : '#064e3b';
        ctx.strokeStyle = isWeapon ? '#FF2A6D' : '#39FF14';
        ctx.lineWidth = Math.max(1.5, 2.5 * cp.scale);
        ctx.fillRect(cp.sx - sz / 2, cp.sy - sz, sz, sz);
        ctx.strokeRect(cp.sx - sz / 2, cp.sy - sz, sz, sz);
        if (cp.scale > 0.24) {
          ctx.fillStyle = '#FFFBEB';
          ctx.font = `bold ${Math.max(10, Math.round(15 * cp.scale))}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(isWeapon ? '🚀' : '⚡', cp.sx, cp.sy - sz * 0.28);
        }
      }

      // Active Homing Missiles & Smoke Trails
      for (const m of missiles) {
        const mp = projectChase(m.x, m.y, 12);
        if (!mp) continue;
        const ms = Math.max(4, 11 * mp.scale);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.55)';
        ctx.beginPath();
        ctx.arc(mp.sx, mp.sy + 3 * mp.scale, ms * 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = m.isPlayer ? '#FF2A6D' : '#00F0FF';
        ctx.beginPath();
        ctx.arc(mp.sx, mp.sy, ms * 0.75, 0, Math.PI * 2);
        ctx.fill();
      }

      // Expanding Shockwave / EMP / Blast Pulses
      for (const p of pulses) {
        const pp = projectChase(p.x, p.y, 2);
        if (!pp) continue;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(2, 3.5 * pp.scale);
        ctx.globalAlpha = Math.max(0, p.life * 2);
        ctx.beginPath();
        ctx.ellipse(pp.sx, pp.sy, p.r * pp.scale, p.r * 0.36 * pp.scale, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Painter's Algorithm Depth-Sort
      const renderQueue = [
        { car: player, isPlayer: true, depth: CAM_BACK },
        ...rivals
          .filter((r) => !r.eliminated)
          .map((r) => {
            const proj = projectChase(r.x, r.y, r.z || 0);
            return { car: r, isPlayer: false, depth: proj ? proj.depth : -1 };
          })
          .filter((item) => item.depth > 18)
      ].sort((a, b) => b.depth - a.depth);

      for (const item of renderQueue) {
        drawCarChase25D(item.car, item.isPlayer);
      }

      // 2.5D Projected Floating Callouts
      for (const f of floaters) {
        const fp = projectChase(f.x, f.y, 38 + (1.1 - f.life) * 28);
        if (!fp) continue;
        ctx.globalAlpha = Math.min(1, f.life);
        ctx.fillStyle = f.color;
        ctx.font = `bold ${Math.max(11, Math.round(15 * Math.min(1.3, fp.scale * 1.4)))}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(f.text, fp.sx, fp.sy);
        ctx.globalAlpha = 1;
      }

      // ==================== 3-2-1-GO! LAUNCH COUNTDOWN BANNER ====================
      if (countdownTimer > 0) {
        const countLabel = countdownTimer > 2.2 ? '3' : (countdownTimer > 1.2 ? '2' : (countdownTimer > 0.25 ? '1' : 'GO!'));
        ctx.fillStyle = 'rgba(18, 5, 9, 0.72)';
        ctx.fillRect(W / 2 - 110, H * 0.34 - 44, 220, 76);
        ctx.strokeStyle = countLabel === 'GO!' ? '#39FF14' : '#FBBF24';
        ctx.lineWidth = 3;
        ctx.strokeRect(W / 2 - 110, H * 0.34 - 44, 220, 76);
        ctx.fillStyle = countLabel === 'GO!' ? '#39FF14' : '#FBBF24';
        ctx.font = '900 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(countLabel, W / 2, H * 0.34 + 10);
      }

      // ==================== TOP TELEMETRY HUD & LIVE ARENA RADAR ====================
      ctx.fillStyle = 'rgba(27, 8, 14, 0.9)';
      ctx.fillRect(12, 10, 260, 54);
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(12, 10, 260, 54);

      ctx.fillStyle = '#FBBF24';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(isCircuit ? `LAP ${player.lap} / 3 • FOUNDRY CIRCUIT` : `SURVIVORS: ${aliveRivals + 1} / 6 • ROCKETS: ${player.missileAmmo}`, 22, 27);

      ctx.fillStyle = '#120509';
      ctx.fillRect(22, 35, 240, 10);
      const hpRatio = Math.max(0, player.hp / player.maxHp);
      ctx.fillStyle = hpRatio > 0.45 ? '#39FF14' : (hpRatio > 0.22 ? '#FBBF24' : '#FF2A6D');
      ctx.fillRect(22, 35, 240 * hpRatio, 10);

      // Top-Right Speed & Off-Track / Drift Meter
      ctx.fillStyle = 'rgba(27, 8, 14, 0.9)';
      ctx.fillRect(W - 232, 10, 220, 54);
      ctx.strokeStyle = player.offTrack ? '#FF2A6D' : '#00F0FF';
      ctx.strokeRect(W - 232, 10, 220, 54);

      const mph = Math.round(Math.hypot(player.vx, player.vy) * 0.28);
      ctx.fillStyle = player.offTrack ? '#FF2A6D' : '#00F0FF';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(player.offTrack ? `${mph} MPH (OFF-TRACK)` : `${mph} MPH`, W - 220, 29);

      ctx.fillStyle = '#120509';
      ctx.fillRect(W - 220, 36, 196, 9);
      ctx.fillStyle = player.driftCharge >= 1.65 ? '#FBBF24' : '#00F0FF';
      ctx.fillRect(W - 220, 36, 196 * (player.driftCharge / 2.0), 9);

      // Bottom-Right Live Track / Pit Radar Minimap
      const radSize = 116;
      const radX = W - radSize - 12;
      const radY = H - radSize - 12;
      ctx.fillStyle = 'rgba(18, 5, 9, 0.88)';
      ctx.fillRect(radX, radY, radSize, radSize);
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(radX, radY, radSize, radSize);

      const mapSpan = isCircuit ? 3600 : 1600;
      const toRad = (wx, wy) => ({
        x: radX + radSize / 2 + (wx / mapSpan) * (radSize - 16),
        y: radY + radSize / 2 + (wy / mapSpan) * (radSize - 16)
      });

      if (isCircuit) {
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.beginPath();
        trackWaypoints.forEach((p, idx) => {
          const rp = toRad(p.x, p.y);
          if (idx === 0) ctx.moveTo(rp.x, rp.y);
          else ctx.lineTo(rp.x, rp.y);
        });
        ctx.closePath();
        ctx.stroke();
      } else {
        ctx.strokeStyle = '#FF2A6D';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(radX + radSize / 2, radY + radSize / 2, radSize * 0.43, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (const r of rivals) {
        if (r.eliminated) continue;
        const rp = toRad(r.x, r.y);
        ctx.fillStyle = r.paint;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      const pp = toRad(player.x, player.y);
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.arc(pp.x, pp.y, 4, 0, Math.PI * 2);
      ctx.fill();

      if (player.overclock) {
        ctx.fillStyle = '#39FF14';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`⚡ ACTIVE OVERCLOCK: +1 ${player.overclock.toUpperCase()}`, W / 2, 26);
      }

             this.rafId = requestAnimationFrame(step);
    };

    this.rafId = requestAnimationFrame(step);
  }
}

window.MDD_ELIGIBLE_VEHICLE_IDS = MDD_ELIGIBLE_VEHICLE_IDS;
window.MDD_STOCK_LOANERS = MDD_STOCK_LOANERS;
window.MotorDistrictDemolitionController = MotorDistrictDemolitionController;

