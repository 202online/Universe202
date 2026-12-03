// Universe202/UI/InteractiveMiniGames.js
import { GoGoCarryoutRun } from './GoGoCarryoutRun.js?v=3';
import {
  WILD_FISH_SPECIES,
  FISHING_LOCATIONS,
  FISHING_RODS,
  FISHING_BAITS,
  CATCH_COOLERS,
  MYSTERY_CONTAINER_STYLES,
  EXHAUSTION_CATALOG,
  getExhaustionTierKey,
  rollDepthWaitSeconds,
  rollNextContainerCastInterval,
  rollScaleVariant,
  rollCatchWeightAndScore,
  rollSpeciesForCast,
  resolveMysteryContainer
} from '../Core/WildlifeAndFishCatalog.js';

const FISHING_SAVE_KEY = 'u202_fishing_records_v1';

function initFishingRecords(state) {
  try {
    const saved = JSON.parse(localStorage.getItem(FISHING_SAVE_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      state.fishing = { ...(state.fishing || {}), ...saved };
    }
  } catch (_) {}

  state.fishing = state.fishing || {};
  state.fishing.locationId = state.fishing.locationId || 'SW_PIER';
  state.fishing.boatCharterActive = Boolean(state.fishing.boatCharterActive);
  state.fishing.ownsBoat = Boolean(state.fishing.ownsBoat);
  state.fishing.equippedRodId = state.fishing.equippedRodId || 'bamboo_cane';
  state.fishing.ownedRodIds = state.fishing.ownedRodIds || ['bamboo_cane'];
  state.fishing.equippedBaitId = state.fishing.equippedBaitId || 'earthworms';
  state.fishing.baitCounts = state.fishing.baitCounts || { river_minnows: 0, crankbait_lure: 0, neo_pheromone_jig: 0 };
  state.fishing.equippedCoolerId = state.fishing.equippedCoolerId || 'starter_bucket';
  state.fishing.ownedCoolerIds = state.fishing.ownedCoolerIds || ['starter_bucket'];
  state.fishing.coolerFish = state.fishing.coolerFish || [];

  // Structured Stats & High-Score Ledger for standalone Stats App
  state.fishing.stats = state.fishing.stats || {};
  const st = state.fishing.stats;
  st.totalCaught = st.totalCaught || 0;
  st.totalReleased = st.totalReleased || 0;
  st.totalSoldCash = st.totalSoldCash || 0;
  st.cratesOpened = st.cratesOpened || 0;
  st.byTier = { Common: 0, Uncommon: 0, Rare: 0, Legendary: 0, Mythic: 0, ...(st.byTier || {}) };
  st.byLocation = { SW_PIER: 0, NW_CREEK: 0, NE_LAKE: 0, SE_RIVER: 0, ...(st.byLocation || {}) };
  st.byTrait = { Standard: 0, 'River-Striped': 0, 'Golden-Scale': 0, 'Neo-202 Iridescent': 0, ...(st.byTrait || {}) };
  st.bySpecies = st.bySpecies || {};
  st.uniqueSpeciesCount = Object.keys(st.bySpecies).length;
  st.totalCatalogSpecies = WILD_FISH_SPECIES.length;
  st.highScoreCatch = st.highScoreCatch || null;
  st.heaviestCatch = st.heaviestCatch || null;
  st.recentHistory = st.recentHistory || [];
  return state.fishing;
}

function saveFishingRecords(state) {
  try {
    localStorage.setItem(FISHING_SAVE_KEY, JSON.stringify(state.fishing));
  } catch (_) {}
}

export const FISHING_SPOTS = {
  SW_PIER: {
    id: 'SW_PIER',
    name: 'SW Waterfront Main Pier (Balanced)',
    desc: 'Balanced waters — equal chance at every Common, Uncommon, Rare, and Exotic species.',
    favoredIds: []
  },
  NW_CREEK: {
    id: 'NW_CREEK',
    name: 'NW: Rock Creek Gorge',
    desc: 'Higher share of Rainbow Trout, Smallmouth Bass, Albino Brook Trout & Silver Salmon.',
    favoredIds: ['trout', 'sm_bass', 'brook_char', 'albino_trout', 'silver_salmon']
  },
  NE_LAKE: {
    id: 'NE_LAKE',
    name: 'NE: Ourboretum Lotus Lake',
    desc: 'Higher share of Mirror Carp, Calico Goldfish, Imperial Kohaku Koi & Jade Dragon Carp.',
    favoredIds: ['goldfish', 'mirror_carp', 'asagi_koi', 'kohaku_koi', 'jade_carp']
  },
  SE_RIVER: {
    id: 'SE_RIVER',
    name: 'SE: Anacostia Riverbank',
    desc: 'Higher share of Channel Catfish, Snakehead, Longnose Gar & Atlantic Sturgeon.',
    favoredIds: ['catfish', 'snakehead', 'longnose_gar', 'sturgeon', 'abyssal_cat']
  }
};
export const DISTRICT_FISH_POOL = [
  { id: 'white_perch', name: 'White Perch', rarity: 'Common', tokens: 6, cash: 18 },
  { id: 'trout', name: 'Rainbow Trout', rarity: 'Common', tokens: 7, cash: 22 },
  { id: 'goldfish', name: 'Calico Goldfish', rarity: 'Common', tokens: 7, cash: 22 },
  { id: 'catfish', name: 'Channel Catfish', rarity: 'Common', tokens: 8, cash: 25 },
  { id: 'striped_bass', name: 'Potomac Striped Bass', rarity: 'Uncommon', tokens: 14, cash: 48 },
  { id: 'sm_bass', name: 'Smallmouth Bass', rarity: 'Uncommon', tokens: 15, cash: 52 },
  { id: 'mirror_carp', name: 'Lotus Mirror Carp', rarity: 'Uncommon', tokens: 15, cash: 52 },
  { id: 'snakehead', name: 'Northern Snakehead', rarity: 'Uncommon', tokens: 16, cash: 58 },
  { id: 'brook_char', name: 'Rock Creek Brook Char', rarity: 'Rare', tokens: 32, cash: 135 },
  { id: 'asagi_koi', name: 'Asagi Ornamental Koi', rarity: 'Rare', tokens: 35, cash: 145 },
  { id: 'longnose_gar', name: 'Armored Longnose Gar', rarity: 'Rare', tokens: 35, cash: 145 },
  { id: 'albino_trout', name: 'Albino Brook Trout', rarity: 'Exotic', tokens: 85, cash: 420 },
  { id: 'silver_salmon', name: 'Silver Potomac Salmon', rarity: 'Exotic', tokens: 90, cash: 450 },
  { id: 'kohaku_koi', name: 'Imperial Kohaku Koi', rarity: 'Exotic', tokens: 95, cash: 480 },
  { id: 'jade_carp', name: 'Jade Dragon Carp', rarity: 'Exotic', tokens: 100, cash: 520 },
  { id: 'sturgeon', name: 'Ancient Atlantic Sturgeon', rarity: 'Exotic', tokens: 100, cash: 520 },
  { id: 'abyssal_cat', name: 'Abyssal Blue Catfish', rarity: 'Exotic', tokens: 95, cash: 490 }
];

export const ARCADE_CABINETS = [
  { id: 'cab_sauce_run', name: 'Go-Go Carryout Run', genre: '4-Stage Momentum Runner', cost: 0, baseTickets: 45, xpSkill: 'stamina', desc: 'Collect Mumbo Sauce jars: Skates → Skateboard → BMX → Dirt Bike → ATV!' },
  { id: 'cab_hoops', name: 'Twooh Two Alley Hoop-Shoot', genre: 'Sports Cabinet', cost: 10, baseTickets: 25, xpSkill: 'focus', desc: 'Beat the buzzer on a rapid-fire arcade hoop rack.' },
  { id: 'cab_claw', name: 'Potomac Claw Crane', genre: 'Skill Prize', cost: 15, baseTickets: 35, xpSkill: 'focus', desc: 'Line up the gantry claw for plushies and ticket capsules.' },
  { id: 'cab_drift', name: 'Foundry Row Outrun Drift', genre: 'Twin-Seat Racer', cost: 15, baseTickets: 40, xpSkill: 'driving', desc: 'Twin hydraulic cabinets with force-feedback steering.' },
  { id: 'cab_punch', name: 'Super Dome Heavy Bag Boxer', genre: 'Strength Tester', cost: 10, baseTickets: 30, xpSkill: 'strength', desc: 'Test your strike power on the classic speed-bag arm.' },
  { id: 'cab_harpoon', name: 'Abyssal Kraken Rail-Shooter', genre: 'Light-Gun Co-Op', cost: 20, baseTickets: 50, xpSkill: 'focus', desc: 'Blast deep-sea Zimu bosses with twin mounted blasters.' },
  { id: 'cab_rhythm', name: 'Go-Go Pocket Beat Stage', genre: 'Rhythm Pad', cost: 20, baseTickets: 55, xpSkill: 'stamina', desc: 'Hit every percussion drop on the illuminated dance pad.' }
];

export const ARCADE_VENUE_CONFIG = {
  NE_FLAGSHIP: {
    title: 'NE Flagship: Grand Twooh Two Arcade',
    subtitle: 'Full Extravagant Modern Arcade • All 7 Cabinet Bays, Multi-Row Floor & Prize Counter',
    isFlagship: true,
    cabinetIds: ['cab_sauce_run', 'cab_hoops', 'cab_claw', 'cab_drift', 'cab_punch', 'cab_harpoon', 'cab_rhythm']
  },
  NW_MINI: {
    title: 'NW Mini-Arcade (Super Dome Plaza)',
    subtitle: 'Neighborhood Mini-Arcade • 2 Sports Cabinets & 1 ZIMU Table',
    isFlagship: false,
    cabinetIds: ['cab_hoops', 'cab_punch']
  },
  SW_MINI: {
    title: 'SW Pier Mini-Arcade (Waterfront)',
    subtitle: 'Neighborhood Mini-Arcade • 2 Pier Cabinets & 1 ZIMU Table',
    isFlagship: false,
    cabinetIds: ['cab_claw', 'cab_harpoon']
  },
  SE_MINI: {
    title: 'SE Pit-Stop Mini-Arcade (Coliseum)',
    subtitle: 'Neighborhood Mini-Arcade • 3 Racing/Action Cabinets & 1 ZIMU Table',
    isFlagship: false,
    cabinetIds: ['cab_sauce_run', 'cab_drift', 'cab_punch']
  }
};
export class InteractiveMiniGames {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
    this.sauceRun = new GoGoCarryoutRun(state, helpers);
  }

  _getSkillLv(skillKey) {
    const xp = (this.state.skills && this.state.skills[skillKey]) || 0;
    return Math.min(100, Math.floor(Math.sqrt(xp / 10)) + 1);
  }

  openSauceRun(returnToHub = true) {
    this.sauceRun.openLauncher(returnToHub ? () => this.openActivitiesHub() : null);
  }

  openActivitiesHub() {
    this.h.openModal('🏀 Twooh Two Sports, Derby & Fishing Hub', `
      <div class="grid-2">
        <div class="card" style="border-color:#F59E0B;" onclick="window.miniGames.openSauceRun(true)">
          <h4>🔥 Go-Go Carryout Run</h4>
          <p style="font-size:11px; color:#cbd5e1; margin-top:4px;">4 Stages • Boy/Girl Select • Skates → ATV • Earn 🎟️ Tickets &amp; Stamina XP</p>
        </div>
        <div class="card" onclick="window.miniGames.openBasketball3v3()">
          <h4>🏀 Super Dome 3v3 Basketball</h4>
          <p style="font-size:11px; color:#94a3b8; margin-top:4px;">First to 21 • Earn Cash + Athleticism (Stamina &amp; Focus) XP</p>
        </div>
        <div class="card" onclick="window.miniGames.openMmaFightNight()">
          <h4>🥊 Super Dome MMA Fight Night</h4>
          <p style="font-size:11px; color:#94a3b8; margin-top:4px;">3-Round Octagon Bout • Earn Cash + Strength &amp; Focus XP</p>
        </div>
            <div class="card" style="border-color:#FBBF24;" onclick="window.miniGames.openGridlockDerby()">
       <h4>🏁 Motor District Demolition</h4>
       <p style="font-size:11px; color:#cbd5e1; margin-top:4px;">3-Lap Circuit Racing &amp; Demolition Pit • SE Arena</p>
     </div>
        <div class="card" onclick="window.miniGames.openSkateBmx()">
          <h4>🛹 Waterfront X-Games Skate &amp; BMX</h4>
          <p style="font-size:11px; color:#94a3b8; margin-top:4px;">Combo Line Run • Earn Cash + Stamina &amp; Swagger XP</p>
        </div>
        <div class="card" style="border-color:#10B981;" onclick="window.miniGames.openPierFishing('SW_PIER')">
          <h4>🎣 District Fishing (4 Quadrant Waters)</h4>
          <p style="font-size:11px; color:#cbd5e1; margin-top:4px;">SW Main Pier + NW Creek, NE Lotus Lake &amp; SE Riverbank</p>
        </div>
        <div class="card" style="border-color:#a855f7;" onclick="window.zimuUI?.openZimuHub?.('NE_FLAGSHIP')">
          <h4>🃏 Grand Twooh Two Arcade &amp; Zimu TCG</h4>
          <p style="font-size:11px; color:#cbd5e1; margin-top:4px;">Play Cabinets for Tickets or Duel in Zimu TCG</p>
        </div>
      </div>
    `);
  }
  openBasketball3v3() {
    const athLv = this._getSkillLv('athleticism');
    const winChance = Math.min(90, 52 + Math.round(athLv * 0.4));

    window._play3v3Shot = (shotType) => {
      const bonus = shotType === 'three' ? -8 : 6;
      const won = Math.random() * 100 <= (winChance + bonus);
      if (won) {
        const payout = shotType === 'three' ? 240 : 185;
        this.h.logTx('Super Dome 3v3 Win', payout);
        this.h.grantSkillXp?.('stamina', 70, '3v3 Court Hustle');
        this.h.grantSkillXp?.('focus', 65, '3v3 Shot Timing');
        this.h.grantSkillXp?.('swagger', 40, '3v3 Victory');
        this.h.addToast(`🏀 <strong>Game Winner!</strong> Won 21–17 (+$${payout}, +Stamina &amp; Focus XP)!`, '#10B981');
      } else {
        this.h.grantSkillXp?.('stamina', 35, '3v3 Scrimmage');
        this.h.grantSkillXp?.('focus', 25, '3v3 Scrimmage');
        this.h.addToast('🏀 Tough overtime loss (19–21) — gained +Stamina &amp; Focus XP!', '#F59E0B');
      }
      this.openBasketball3v3();
    };

    this.h.openModal('🏀 Twooh Two Super Dome — 3v3 Courts', `
      <div class="card" style="cursor:default; border-color:#10B981;">
        <h4>Court Matchup • Win Odds: <span class="emerald">${winChance}%</span> (Athleticism Lv.${athLv})</h4>
        <p style="font-size:11px; color:#cbd5e1; margin-top:4px;">Choose your final possession play at 19–17:</p>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
          <button class="btn active" onclick="window._play3v3Shot('drive')">🏀 Drive the Lane (+$185)</button>
          <button class="btn" style="border-color:#F59E0B;" onclick="window._play3v3Shot('three')">🎯 Step-Back Three (+$240)</button>
          <button class="btn" onclick="window.miniGames.openActivitiesHub()">← All Activities</button>
        </div>
      </div>
    `);
  }

  openMmaFightNight() {
    const strLv = this._getSkillLv('strength');
    const focLv = this._getSkillLv('focus');
    const winChance = Math.min(90, 50 + Math.round((strLv + focLv) * 0.22));

    window._fightOctagonRound = (style) => {
      const won = Math.random() * 100 <= winChance;
      if (won) {
        const purse = style === 'striking' ? 320 : 280;
        this.h.logTx('Super Dome MMA Purse', purse);
        this.h.grantSkillXp?.('strength', 80, 'Octagon Heavy Strikes');
        this.h.grantSkillXp?.('focus', 70, 'Octagon Counter Timing');
        this.h.grantSkillXp?.('swagger', 50, 'Fight Night Win');
        this.h.addToast(`🥊 <strong>KO / Submission Victory!</strong> Purse: +$${purse} (+Strength &amp; Focus XP)!`, '#10B981');
      } else {
        this.h.grantSkillXp?.('strength', 35, 'Octagon Sparring');
        this.h.grantSkillXp?.('stamina', 35, 'Octagon Conditioning');
        this.h.addToast('🥊 Split-decision loss — gained +Strength &amp; Stamina XP!', '#F59E0B');
      }
      this.openMmaFightNight();
    };

    this.h.openModal('🥊 Super Dome — MMA Fight Night', `
      <div class="card" style="cursor:default; border-color:#f43f5e;">
        <h4>Octagon Main Card • Win Odds: <span class="emerald">${winChance}%</span> (Strength Lv.${strLv} • Focus Lv.${focLv})</h4>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
          <button class="btn active" onclick="window._fightOctagonRound('striking')">🥊 Heavy Striking Gameplan (+$320)</button>
          <button class="btn" onclick="window._fightOctagonRound('grappling')">🤼 Grappling &amp; Control (+$280)</button>
          <button class="btn" onclick="window.miniGames.openActivitiesHub()">← All Activities</button>
        </div>
      </div>
    `);
  }
   openGridlockDerby() {
    window.motorDistrictUI?.openArenaHub?.('PADDOCK');
  }


  openSkateBmx() {
    window._runSkateLine = () => {
      const payout = 140 + Math.floor(Math.random() * 90);
      this.h.logTx('Waterfront X-Games Run', payout);
      this.h.grantSkillXp?.('stamina', 60, 'Skate/BMX Park Run');
      this.h.grantSkillXp?.('focus', 55, 'Rail Balance & Landing');
      this.h.grantSkillXp?.('swagger', 45, 'Clean Combo Line');
      this.h.addToast(`🛹 <strong>Clean Halfpipe Combo!</strong> Earned +$${payout} (+Stamina, Focus &amp; Swagger XP)!`, '#10B981');
      this.openSkateBmx();
    };

    this.h.openModal('🛹 Waterfront X-Games Skate & BMX', `
      <div class="card" style="cursor:default; border-color:#38BDF8;">
        <h4>SW Waterfront Bowl &amp; Street Course</h4>
        <p style="font-size:11px; color:#cbd5e1; margin-top:4px;">Drop in for a trick line to earn Cash, Stamina, Focus, and Swagger XP.</p>
        <div style="display:flex; gap:8px; margin-top:10px;">
          <button class="btn active" onclick="window._runSkateLine()">🛹 Drop In &amp; Land Combo</button>
          <button class="btn" onclick="window.miniGames.openActivitiesHub()">← All Activities</button>
        </div>
      </div>
    `);
  }

   openTackleOutfitter(tab = 'RODS') {
    const f = initFishingRecords(this.state);

    window._buyFishingGear = (category, itemId) => {
      if (category === 'RODS') {
        const rod = FISHING_RODS.find((r) => r.id === itemId);
        if (!rod) return;
        if (f.ownedRodIds.includes(rod.id)) {
          f.equippedRodId = rod.id;
          this.h.addToast(`🎣 Equipped ${rod.name}.`, '#38BDF8');
        } else if ((this.state.cash || 0) >= rod.price) {
          this.h.logTx(`Wharf Outfitter: ${rod.name}`, -rod.price);
          f.ownedRodIds.push(rod.id);
          f.equippedRodId = rod.id;
          this.h.addToast(`🎣 Bought & equipped ${rod.name} (-$${rod.price})!`, '#10B981');
        } else {
          return this.h.addToast(`💵 Need $${rod.price} Cash for ${rod.name}!`, '#F59E0B');
        }
      } else if (category === 'BAIT') {
        const bait = FISHING_BAITS.find((b) => b.id === itemId);
        if (!bait || bait.infinite) return;
        if ((this.state.cash || 0) >= bait.price) {
          this.h.logTx(`Wharf Outfitter: ${bait.name}`, -bait.price);
          f.baitCounts[bait.id] = (f.baitCounts[bait.id] || 0) + bait.packSize;
          f.equippedBaitId = bait.id;
          this.h.addToast(`🪱 Bought +${bait.packSize} ${bait.name} (-$${bait.price})!`, '#10B981');
        } else {
          return this.h.addToast(`💵 Need $${bait.price} Cash for ${bait.name}!`, '#F59E0B');
        }
      } else if (category === 'COOLERS') {
        const cooler = CATCH_COOLERS.find((c) => c.id === itemId);
        if (!cooler) return;
        if (f.ownedCoolerIds.includes(cooler.id)) {
          f.equippedCoolerId = cooler.id;
          this.h.addToast(`🧊 Equipped ${cooler.name}.`, '#38BDF8');
        } else if ((this.state.cash || 0) >= cooler.price) {
          this.h.logTx(`Wharf Outfitter: ${cooler.name}`, -cooler.price);
          f.ownedCoolerIds.push(cooler.id);
          f.equippedCoolerId = cooler.id;
          this.h.addToast(`🧊 Bought & equipped ${cooler.name} (-$${cooler.price})!`, '#10B981');
        } else {
          return this.h.addToast(`💵 Need $${cooler.price} Cash for ${cooler.name}!`, '#F59E0B');
        }
      }
      saveFishingRecords(this.state);
      this.openTackleOutfitter(category);
    };

    const tabsHtml = ['RODS', 'BAIT', 'COOLERS'].map((t) => `
      <button class="btn ${tab === t ? 'active' : ''}" style="font-size:11px; padding:5px 10px;" onclick="window.miniGames.openTackleOutfitter('${t}')">
        ${t === 'RODS' ? '🎣 Fishing Rods' : t === 'BAIT' ? '🪱 Bait Packs' : '🧊 Catch Coolers'}
      </button>
    `).join('');

    let cardsHtml = '';
    if (tab === 'RODS') {
      cardsHtml = FISHING_RODS.map((r) => {
        const owned = f.ownedRodIds.includes(r.id);
        const eq = f.equippedRodId === r.id;
        return `
          <div class="card" style="cursor:default; border-color:${eq ? '#38BDF8' : '#334155'};">
            <h4>${r.name}</h4>
            <p style="font-size:10.5px; color:#94a3b8; margin:3px 0 8px;">Power: ${r.powerLabel} • Max Reach: ${Math.round(r.maxReachRatio * 100)}%</p>
            <button class="btn ${eq ? '' : 'active'}" style="width:100%; font-size:11px;" onclick="window._buyFishingGear('RODS', '${r.id}')">
              ${eq ? 'EQUIPPED' : owned ? 'EQUIP ROD' : `BUY FOR $${r.price}`}
            </button>
          </div>
        `;
      }).join('');
    } else if (tab === 'BAIT') {
      cardsHtml = FISHING_BAITS.map((b) => {
        const qty = b.infinite ? '∞' : (f.baitCounts[b.id] || 0);
        return `
          <div class="card" style="cursor:default; border-color:${f.equippedBaitId === b.id ? '#10B981' : '#334155'};">
            <h4>${b.name}</h4>
            <p style="font-size:10.5px; color:#94a3b8; margin:3px 0 8px;">${b.focusLabel} • Owned: <strong>${qty}</strong> (20% loss on fish bites)</p>
            ${b.infinite
              ? `<button class="btn" style="width:100%; font-size:11px;" disabled>UNLIMITED STARTER BAIT</button>`
              : `<button class="btn active" style="width:100%; font-size:11px;" onclick="window._buyFishingGear('BAIT', '${b.id}')">BUY +${b.packSize} PACK — $${b.price}</button>`}
          </div>
        `;
      }).join('');
    } else {
      cardsHtml = CATCH_COOLERS.map((c) => {
        const owned = f.ownedCoolerIds.includes(c.id);
        const eq = f.equippedCoolerId === c.id;
        return `
          <div class="card" style="cursor:default; border-color:${eq ? '#F59E0B' : '#334155'};">
            <h4>${c.name}</h4>
            <p style="font-size:10.5px; color:#94a3b8; margin:3px 0 8px;">Capacity: ${c.capacity} Fish • Payout Bonus: ${c.valueMult.toFixed(2)}x</p>
            <button class="btn ${eq ? '' : 'active'}" style="width:100%; font-size:11px;" onclick="window._buyFishingGear('COOLERS', '${c.id}')">
              ${eq ? 'EQUIPPED' : owned ? 'EQUIP COOLER' : `BUY FOR $${c.price}`}
            </button>
          </div>
        `;
      }).join('');
    }

    this.h.openModal('⚓ Wharf Tackle & Bait Outfitter (SW Pier)', `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
        <div style="display:flex; gap:5px;">${tabsHtml}</div>
        <span style="font-size:11px;">Cash: <strong class="emerald">$${(this.state.cash || 0).toLocaleString()}</strong></span>
      </div>
      <div class="grid-2" style="margin-bottom:10px;">${cardsHtml}</div>
      <div style="display:flex; justify-content:flex-end;">
        <button class="btn active" onclick="window.miniGames.openPierFishing('SW_PIER')">🎣 Head to Pier Dock →</button>
      </div>
    `);
  }
  openPierFishing(spotId) {
    const f = initFishingRecords(this.state);
    if (spotId && FISHING_LOCATIONS[spotId]) f.locationId = spotId;
    saveFishingRecords(this.state);

    const loc = FISHING_LOCATIONS[f.locationId] || FISHING_LOCATIONS.SW_PIER;
    const rod = FISHING_RODS.find((r) => r.id === f.equippedRodId) || FISHING_RODS;
    const bait = FISHING_BAITS.find((b) => b.id === f.equippedBaitId) || FISHING_BAITS;
    const cooler = CATCH_COOLERS.find((c) => c.id === f.equippedCoolerId) || CATCH_COOLERS;
    const totalVaultVal = f.coolerFish.reduce((sum, item) => sum + item.cashValue, 0);
    const hi = f.stats.highScoreCatch;

    window._u202UpdateFishingLoadout = (field, val) => {
      if (field === 'boatCharterActive') f.boatCharterActive = Boolean(val);
      else f[field] = val;
      saveFishingRecords(this.state);
      this.openPierFishing(f.locationId);
    };

    window._u202SellCoolerAtPier = (uid = null) => {
      if (!f.coolerFish.length) return;
      if (uid) {
        const idx = f.coolerFish.findIndex((x) => x.uid === uid);
        if (idx === -1) return;
        const [sold] = f.coolerFish.splice(idx, 1);
        f.stats.totalSoldCash += sold.cashValue;
        this.h.logTx(`Pier Dock Fish Sale: ${sold.name}`, sold.cashValue);
        this.h.addToast(`💵 Sold ${sold.name} (${sold.weightLbs} lbs • ${sold.traitLabel}) for +$${sold.cashValue} (100% Pier Value)!`, '#10B981');
      } else {
        const payout = f.coolerFish.reduce((sum, x) => sum + x.cashValue, 0);
        const count = f.coolerFish.length;
        f.coolerFish = [];
        f.stats.totalSoldCash += payout;
        this.h.logTx(`Pier Dock Bulk Fish Sale (${count})`, payout);
        this.h.addToast(`💵 Sold all ${count} cooler catches for +$${payout.toLocaleString()} (100% Pier Value)!`, '#10B981');
      }
      saveFishingRecords(this.state);
      this.openPierFishing(f.locationId);
    };

    const locOpts = Object.values(FISHING_LOCATIONS).map((l) => `<option value="${l.id}" ${l.id === loc.id ? 'selected' : ''}>${l.fullName}</option>`).join('');
    const rodOpts = FISHING_RODS.filter((r) => f.ownedRodIds.includes(r.id)).map((r) => `<option value="${r.id}" ${r.id === rod.id ? 'selected' : ''}>${r.name} (${r.powerLabel})</option>`).join('');
    const baitOpts = FISHING_BAITS.filter((b) => b.infinite || (f.baitCounts[b.id] || 0) > 0).map((b) => `<option value="${b.id}" ${b.id === bait.id ? 'selected' : ''}>${b.name} (${b.infinite ? '∞' : `${f.baitCounts[b.id]} left`})</option>`).join('');
    const coolerOpts = CATCH_COOLERS.filter((c) => f.ownedCoolerIds.includes(c.id)).map((c) => `<option value="${c.id}" ${c.id === cooler.id ? 'selected' : ''}>${c.name} (${c.capacity} cap • ${c.valueMult}x)</option>`).join('');

    const coolerRowsHtml = f.coolerFish.length === 0
      ? `<p style="font-size:10.5px; color:#94a3b8;">Cooler empty — cast your line to catch fish and sell at 100% value right here at the pier dock.</p>`
      : f.coolerFish.map((item) => `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:5px 0; border-bottom:1px solid #1e293b; font-size:11px;">
            <span><strong>${item.name}</strong> <span style="color:#94a3b8;">(${item.rarity} • ${item.weightLbs} lbs • ${item.traitLabel} • ${item.score.toLocaleString()} pts)</span></span>
            <button class="btn" style="padding:3px 8px; font-size:10px; border-color:#10B981; color:#10B981;" onclick="window._u202SellCoolerAtPier('${item.uid}')">Sell +$${item.cashValue}</button>
          </div>
        `).join('');

    this.h.openModal('🎣 Expedition Setup & Pier Fish Stand', `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px; font-size:11px;">
        <span>Cash: <strong class="emerald">$${(this.state.cash || 0).toLocaleString()}</strong> • Species: <strong class="cyan">${f.stats.uniqueSpeciesCount}/${f.stats.totalCatalogSpecies}</strong> • Caught: <strong>${f.stats.totalCaught}</strong></span>
        ${hi ? `<span class="gold">🏆 High Score: <strong>${hi.score.toLocaleString()} pts</strong> (${hi.name} • ${hi.weightLbs} lbs)</span>` : ''}
      </div>

      <div class="grid-2" style="margin-bottom:10px;">
        <div class="card" style="cursor:default;">
          <div style="font-size:10px; color:#94a3b8; font-weight:700;">1. DESTINATION WATER</div>
          <select style="width:100%; margin-top:4px; padding:5px; background:#0f172a; color:#fff; border:1px solid #334155; border-radius:6px; font-size:11px;" onchange="window._u202UpdateFishingLoadout('locationId', this.value)">${locOpts}</select>
          ${loc.hasBoatCharter ? `
            <label style="display:flex; align-items:center; gap:6px; margin-top:6px; font-size:10.5px; color:#cbd5e1; cursor:pointer;">
              <input type="checkbox" ${f.boatCharterActive ? 'checked' : ''} onchange="window._u202UpdateFishingLoadout('boatCharterActive', this.checked)" />
              Boat Charter (${f.ownsBoat ? 'FREE' : '$500 Cash'})
            </label>
          ` : `<div style="font-size:10px; color:#94a3b8; margin-top:5px;">${loc.waterStyle}</div>`}
        </div>

        <div class="card" style="cursor:default;">
          <div style="font-size:10px; color:#94a3b8; font-weight:700;">2. FISHING ROD (EQUIP ONLY)</div>
          <select style="width:100%; margin-top:4px; padding:5px; background:#0f172a; color:#fff; border:1px solid #334155; border-radius:6px; font-size:11px;" onchange="window._u202UpdateFishingLoadout('equippedRodId', this.value)">${rodOpts}</select>
          <div style="font-size:10px; color:#38BDF8; margin-top:5px;">Max Reach: ${Math.round(rod.maxReachRatio * 100)}% • Power: ${rod.powerLabel}</div>
        </div>

        <div class="card" style="cursor:default;">
          <div style="font-size:10px; color:#94a3b8; font-weight:700;">3. BAIT RIGGING (EQUIP ONLY)</div>
          <select style="width:100%; margin-top:4px; padding:5px; background:#0f172a; color:#fff; border:1px solid #334155; border-radius:6px; font-size:11px;" onchange="window._u202UpdateFishingLoadout('equippedBaitId', this.value)">${baitOpts}</select>
          <div style="font-size:10px; color:#10B981; margin-top:5px;">${bait.focusLabel}</div>
        </div>

        <div class="card" style="cursor:default;">
          <div style="font-size:10px; color:#94a3b8; font-weight:700;">4. CATCH COOLER (EQUIP ONLY)</div>
          <select style="width:100%; margin-top:4px; padding:5px; background:#0f172a; color:#fff; border:1px solid #334155; border-radius:6px; font-size:11px;" onchange="window._u202UpdateFishingLoadout('equippedCoolerId', this.value)">${coolerOpts}</select>
          <div style="font-size:10px; color:#F59E0B; margin-top:5px;">${f.coolerFish.length}/${cooler.capacity} Stored • 80% Auto-Swap</div>
        </div>
      </div>

      <div style="display:flex; gap:8px; margin-bottom:10px;">
        <button class="btn active" style="flex:1; padding:10px; font-size:12.5px;" onclick="window.miniGames._launch25DFishingSession()">🎣 Launch Fishing Expedition</button>
        <button class="btn" onclick="window.miniGames.openActivitiesHub()">← All Activities</button>
      </div>

      <div class="card" style="cursor:default; border-color:#10B981;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <h4 style="font-size:12px;">🐟 Pier Dock Fish Stand — Cooler (${f.coolerFish.length}/${cooler.capacity})</h4>
          ${f.coolerFish.length > 0 ? `<button class="btn active" style="padding:4px 10px; font-size:10.5px; background:#10B981; color:#052e16;" onclick="window._u202SellCoolerAtPier()">Sell All (+$${totalVaultVal.toLocaleString()})</button>` : ''}
        </div>
        <div style="max-height:130px; overflow-y:auto;">${coolerRowsHtml}</div>
      </div>
    `);
  }
  _launch25DFishingSession() {
    const f = initFishingRecords(this.state);
    const loc = FISHING_LOCATIONS[f.locationId] || FISHING_LOCATIONS.SW_PIER;
    const rod = FISHING_RODS.find((r) => r.id === f.equippedRodId) || FISHING_RODS;
    const bait = FISHING_BAITS.find((b) => b.id === f.equippedBaitId) || FISHING_BAITS;
    const cooler = CATCH_COOLERS.find((c) => c.id === f.equippedCoolerId) || CATCH_COOLERS;

    if (loc.hasBoatCharter && f.boatCharterActive && !f.ownsBoat) {
      if ((this.state.cash || 0) < loc.boatCharterFee) {
        return this.h.addToast(`💵 Need $${loc.boatCharterFee} Cash for the Main Pier Boat Charter!`, '#F59E0B');
      }
      this.h.logTx('SW Pier Boat Charter', -loc.boatCharterFee);
      saveFishingRecords(this.state);
    }

    const strLv = this._getSkillLv('strength');
    const maxReachRatio = Math.min(0.96, rod.maxReachRatio * (1 + Math.floor(strLv / 3) * 0.0101));

    this.h.openModal(`🎣 ${loc.fullName}`, `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:6px; font-size:11px;">
        <span>Cash: <strong id="u202-f-cash" class="emerald">$${(this.state.cash || 0).toLocaleString()}</strong> • Str.${strLv} • Cooler: <strong id="u202-f-box">${f.coolerFish.length}/${cooler.capacity}</strong></span>
        <button class="btn" style="padding:4px 10px; font-size:11px;" onclick="window._u202StopFishingLoop?.(); window.miniGames.openPierFishing('${loc.id}')">← Dock &amp; Sell Stand</button>
      </div>
      <div style="position:relative; border-radius:10px; overflow:hidden; border:1px solid #334155; margin-bottom:8px;">
        <canvas id="u202-fish-canvas" width="760" height="360" style="display:block; width:100%; height:auto; cursor:crosshair;"></canvas>
        <div id="u202-f-overlay" style="display:none; position:absolute; inset:0; background:rgba(2,6,23,0.86); align-items:center; justify-content:center; padding:14px;"></div>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; align-items:stretch;">
        <div id="u202-f-left" style="background:#0f172a; border:1px solid #1e293b; border-radius:10px; padding:8px; font-size:11px;"></div>
        <div id="u202-f-right" style="background:#0f172a; border:1px solid #1e293b; border-radius:10px; padding:8px;"></div>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:6px; font-size:11px; color:#94a3b8;">
        <span id="u202-f-status">Click water to lock aim spot, then press CAST LINE or Spacebar.</span>
        <button class="btn" style="padding:3px 8px; font-size:10px;" onclick="window._u202ResetCast?.()">Reset</button>
      </div>
    `);

    const canvas = document.getElementById('u202-fish-canvas');
    const ctx = canvas.getContext('2d');
    const overlayEl = document.getElementById('u202-f-overlay');
    const leftEl = document.getElementById('u202-f-left');
    const rightEl = document.getElementById('u202-f-right');
    const statusEl = document.getElementById('u202-f-status');

    const sim = {
      phase: 'IDLE', aimLocked: false, targetX: 360, targetY: 210,
      powerPos: 0, accuracyPos: 0, castPower: 0, accuracyGrade: null,
      hookX: 360, hookY: 210, waitRemaining: 0,
      consecutiveBites: 0, consecutiveNoBites: 0,
      castsSinceContainer: 0, nextContainerInCasts: rollNextContainerCastInterval(),
      ringRadius: 62, ringTargetRadius: 22,
      activeCatch: null, isContainerBite: false, containerStyle: null, reelEngine: null
    };

    const getCurBait = () => FISHING_BAITS.find((b) => b.id === f.equippedBaitId) || FISHING_BAITS;
    const syncTopHud = () => {
      const cEl = document.getElementById('u202-f-cash');
      const bEl = document.getElementById('u202-f-box');
      if (cEl) cEl.textContent = `$${(this.state.cash || 0).toLocaleString()}`;
      if (bEl) bEl.textContent = `${f.coolerFish.length}/${cooler.capacity}`;
      const cb = getCurBait();
      leftEl.innerHTML = `
        <div style="color:#94a3b8; font-size:10px; font-weight:700;">ACTIVE RIG &amp; STATS</div>
        <div style="margin-top:3px;"><strong>${rod.name}</strong> • ${cb.infinite ? '∞ Worms' : `${f.baitCounts[cb.id] || 0}x ${cb.name}`}</div>
        <div style="color:#38BDF8; margin-top:3px;">Species: ${f.stats.uniqueSpeciesCount}/${f.stats.totalCatalogSpecies} • Best: ${f.stats.highScoreCatch ? `${f.stats.highScoreCatch.score.toLocaleString()} pts` : 'None'}</div>
      `;
    };

    const resetToIdle = (msg) => {
      sim.phase = 'IDLE'; sim.aimLocked = false; sim.reelEngine = null;
      sim.activeCatch = null; sim.isContainerBite = false;
      if (msg) statusEl.textContent = msg;
      syncTopHud(); syncRightDock();
    };
    window._u202ResetCast = () => resetToIdle('Cast reset — click water to lock aim spot.');

    const recordCatchAndStore = (fish, variant, depthRatio, bullseyeHit, autoStore = true) => {
      const { sizeClass, weightLbs, score, cashValue } = rollCatchWeightAndScore(fish, variant, depthRatio, bullseyeHit);
      const finalCash = Math.round(cashValue * cooler.valueMult);
      const st = f.stats;
      st.totalCaught += 1;
      st.byTier[fish.rarity] = (st.byTier[fish.rarity] || 0) + 1;
      st.byLocation[loc.id] = (st.byLocation[loc.id] || 0) + 1;
      st.byTrait[variant.label] = (st.byTrait[variant.label] || 0) + 1;
      if (!st.bySpecies[fish.id]) st.bySpecies[fish.id] = { name: fish.name, tier: fish.rarity, count: 0, heaviestLbs: 0, bestScore: 0 };
      const spRec = st.bySpecies[fish.id];
      spRec.count += 1;
      if (weightLbs > spRec.heaviestLbs) spRec.heaviestLbs = weightLbs;
      if (score > spRec.bestScore) spRec.bestScore = score;
      st.uniqueSpeciesCount = Object.keys(st.bySpecies).length;

      const recordObj = {
        uid: `fish_${Date.now()}_${Math.random()}`, speciesId: fish.id, name: fish.name,
        rarity: fish.rarity, sizeClass, weightLbs, traitLabel: variant.label,
        score, cashValue: finalCash, locationId: loc.id, timestamp: Date.now()
      };
      if (!st.highScoreCatch || score > st.highScoreCatch.score) st.highScoreCatch = recordObj;
      if (!st.heaviestCatch || weightLbs > st.heaviestCatch.weightLbs) st.heaviestCatch = recordObj;
      st.recentHistory.unshift(recordObj);
      if (st.recentHistory.length > 50) st.recentHistory.length = 50;
      if (!autoStore) return recordObj;

      if (f.coolerFish.length < cooler.capacity) {
        f.coolerFish.push(recordObj);
        return { recordObj, note: `Stored in cooler (${f.coolerFish.length}/${cooler.capacity})` };
      }
      let minIdx = 0;
      for (let i = 1; i < f.coolerFish.length; i++) if (f.coolerFish[i].cashValue < f.coolerFish[minIdx].cashValue) minIdx = i;
      const lowest = f.coolerFish[minIdx];
      if (finalCash > lowest.cashValue) {
        const swapPay = Math.round(lowest.cashValue * 0.80);
        f.stats.totalSoldCash += swapPay;
        this.h.logTx(`Cooler Auto-Swap: ${lowest.name}`, swapPay);
        f.coolerFish[minIdx] = recordObj;
        return { recordObj, note: `Cooler full! Swapped ${lowest.name} (+$${swapPay} at 80%).` };
      } else {
        const autoPay = Math.round(finalCash * 0.80);
        f.stats.totalSoldCash += autoPay;
        this.h.logTx(`Cooler Auto-Sell: ${fish.name}`, autoPay);
        return { recordObj, note: `Cooler full! Auto-sold for +$${autoPay} (80%).` };
      }
    };
    const evaluateBite = () => {
      const cb = getCurBait();
      const maxReachX = 105 + (canvas.width - 125) * maxReachRatio;
      const distRatio = Math.max(0, Math.min(1, (sim.hookX - 105) / Math.max(1, maxReachX - 105)));
      const depthRatio = Math.max(0, Math.min(1, (sim.hookY - 110) / (canvas.height - 120)));

      sim.castsSinceContainer += 1;
      const crateDue = sim.castsSinceContainer >= sim.nextContainerInCasts;
      const forceNoBite = sim.consecutiveBites >= 6;
      let gotBite = false, spawnCrate = false;
      if (forceNoBite) {
        gotBite = false;
        if (crateDue) sim.nextContainerInCasts = sim.castsSinceContainer + 1;
      } else if (crateDue) {
        gotBite = true; spawnCrate = true;
      } else if (sim.consecutiveNoBites >= 2) {
        gotBite = true;
      } else {
        const prob = Math.min(0.86, 0.75 + (cb.biteBonus || 0) * 0.4 + (sim.accuracyGrade === 'PERFECT' ? 0.05 : 0));
        gotBite = Math.random() < prob;
      }
      if (!gotBite) {
        sim.consecutiveBites = 0; sim.consecutiveNoBites += 1;
        return resetToIdle('No bites on that cast — adjust spot or cast again.');
      }
      sim.consecutiveBites += 1; sim.consecutiveNoBites = 0;

      if (spawnCrate) {
        sim.isContainerBite = true;
        sim.containerStyle = MYSTERY_CONTAINER_STYLES[Math.floor(Math.random() * MYSTERY_CONTAINER_STYLES.length)];
        sim.activeCatch = { id: 'mystery_crate', name: sim.containerStyle.name, rarity: 'CONTAINER', isContainer: true, color: sim.containerStyle.color };
        sim.castsSinceContainer = 0;
        sim.nextContainerInCasts = rollNextContainerCastInterval();
      } else {
        sim.isContainerBite = false;
        sim.activeCatch = rollSpeciesForCast({ locationId: loc.id, distRatio, depthRatio, bait: cb, rod, boatCharterActive: f.boatCharterActive });
      }
      sim.ringRadius = 62; sim.ringTargetRadius = 22; sim.phase = 'BITING';
      statusEl.textContent = '⚡ BITE! Tap inside the green ring to set the hook!';
      syncRightDock();
    };

    const startReelPhase = () => {
      const cb = getCurBait();
      const cfg = EXHAUSTION_CATALOG[getExhaustionTierKey(sim.activeCatch)] || EXHAUSTION_CATALOG.COMMON;
      const radiusEase = 1 + Math.min(0.18, strLv * 0.004) + (cb.reelEase || 0);
      const speedEase = Math.max(0.82, 1 - Math.min(0.15, strLv * 0.003));
      sim.reelEngine = {
        maxHits: cfg.required_hits, timeLimit: cfg.time_limit, timeRemaining: cfg.time_limit,
        hitStreak: 0, bullseyeHits: 0, currentPhase: 'VERTICAL',
        activeSpeed: cfg.base_speed * speedEase,
        outerRadius: cfg.base_radius * radiusEase, innerRadius: cfg.base_radius * radiusEase * 0.40,
        ballPos: 0, direction: 1,
        update(dt) {
          this.timeRemaining -= dt;
          if (this.timeRemaining <= 0) return 'FAILED';
          this.ballPos += this.direction * this.activeSpeed * dt * 60;
          if (Math.abs(this.ballPos) >= 100) { this.direction *= -1; this.ballPos = Math.max(-100, Math.min(100, this.ballPos)); }
          return 'RUNNING';
        },
        hit() {
          const d = Math.abs(this.ballPos);
          if (d > this.outerRadius) return 'FAILED';
          if (d <= this.innerRadius) this.bullseyeHits += 1;
          this.timeRemaining = Math.min(this.timeLimit + 2.0, this.timeRemaining + 2.0);
          this.hitStreak += 1;
          if (this.hitStreak >= this.maxHits) return 'SUCCESS_CATCH';
          this.activeSpeed *= 0.82; this.outerRadius *= 0.85; this.innerRadius *= 0.85;
          this.currentPhase = this.currentPhase === 'VERTICAL' ? 'HORIZONTAL' : 'VERTICAL';
          this.ballPos = 0;
          return 'STAGE_CLEARED';
        }
      };
      sim.phase = 'REELING';
      statusEl.textContent = `HOOKED! Tap center ring (${sim.reelEngine.currentPhase} 0/${sim.reelEngine.maxHits})`;
      syncRightDock();
    };

    const showCatchOverlay = (title, badge, body, buttonsHtml) => {
      overlayEl.style.display = 'flex';
      overlayEl.innerHTML = `<div style="background:#0f172a; border:2px solid #38BDF8; border-radius:12px; padding:16px; max-width:360px; width:100%; text-align:center;"><div style="font-size:10px; font-weight:800; color:#38BDF8; text-transform:uppercase;">${badge}</div><div style="font-size:17px; font-weight:800; color:#fff; margin:4px 0;">${title}</div><div style="font-size:11.5px; color:#cbd5e1; margin-bottom:12px;">${body}</div><div style="display:flex; gap:8px; justify-content:center;">${buttonsHtml}</div></div>`;
    };
    const closeCatchOverlay = () => {
      overlayEl.style.display = 'none'; overlayEl.innerHTML = '';
      saveFishingRecords(this.state);
      resetToIdle('Click water to lock next aim spot, then press CAST LINE.');
    };
    const completeCatch = () => {
      const depthRatio = Math.max(0, Math.min(1, (sim.hookY - 110) / (canvas.height - 120)));
      const bullseye = (sim.reelEngine?.bullseyeHits || 0) > 0;
      const cb = getCurBait();
      const presentFishAward = (fish, variant, sourcePrefix = '') => {
        if (!['Rare', 'Legendary', 'Mythic'].includes(fish.rarity)) {
          const { recordObj, note } = recordCatchAndStore(fish, variant, depthRatio, bullseye, true);
          this.h.grantSkillXp?.('focus', 30, `Caught ${fish.name}`);
          this.h.addToast(`🎣 <strong>${fish.name}</strong> (${recordObj.weightLbs} lbs • ${variant.label}) — <strong>${recordObj.score.toLocaleString()} pts</strong> • ${note}`, '#10B981');
          saveFishingRecords(this.state);
          resetToIdle(`${sourcePrefix}${fish.name} (${recordObj.weightLbs} lbs • $${recordObj.cashValue}) — ${note}`);
        } else {
          const rec = recordCatchAndStore(fish, variant, depthRatio, bullseye, false);
          window._u202ResolveTrophy = (choice) => {
            if (choice === 'KEEP') {
              if (f.coolerFish.length < cooler.capacity) {
                f.coolerFish.push(rec);
                this.h.addToast(`🧊 Kept ${rec.name} (${rec.weightLbs} lbs • $${rec.cashValue}) in Cooler!`, '#38BDF8');
              } else {
                const pay80 = Math.round(rec.cashValue * 0.80);
                f.stats.totalSoldCash += pay80;
                this.h.logTx(`Cooler Full Auto-Sell: ${rec.name}`, pay80);
                this.h.addToast(`🧊 Cooler full! Auto-sold ${rec.name} for +$${pay80} (80%).`, '#F59E0B');
              }
            } else {
              f.stats.totalReleased += 1;
              const relCash = Math.round(rec.cashValue * 0.50);
              const isApex = fish.rarity === 'Legendary' || fish.rarity === 'Mythic';
              this.h.logTx(`Trophy Release: ${rec.name}`, relCash);
              this.h.grantSkillXp?.('focus', isApex ? 110 : 65, `Released ${rec.name}`);
              this.h.grantSkillXp?.('community', isApex ? 85 : 50, `Released ${rec.name}`);
              this.h.grantSkillXp?.('swagger', isApex ? 85 : 50, `Released ${rec.name}`);
              this.h.addToast(`🌊 Released ${rec.name}: +$${relCash} Cash &amp; Boosted XP!`, '#10B981');
            }
            closeCatchOverlay();
          };
          showCatchOverlay(`${fish.name} (${rec.weightLbs} lbs)`, `${sourcePrefix}${fish.rarity} • ${variant.label} • ${rec.score.toLocaleString()} PTS`, `Pier Value: <strong style="color:#10B981;">$${rec.cashValue}</strong> • Keep (100%) or Release (+50% Cash &amp; XP)?`, `<button class="btn active" onclick="window._u202ResolveTrophy('KEEP')">Keep (100%)</button><button class="btn" style="border-color:#10B981; color:#10B981;" onclick="window._u202ResolveTrophy('RELEASE')">Release (+50% &amp; XP)</button>`);
        }
      };

      if (sim.isContainerBite) {
        f.stats.cratesOpened += 1;
        const out = resolveMysteryContainer({ locationId: loc.id, distRatio: 0.75, depthRatio, bait: cb, rod, boatCharterActive: f.boatCharterActive });
        window._u202CloseCrate = () => closeCatchOverlay();
        if (out.type === 'TRASH') { this.h.logTx(`Salvaged Crate Scrap: ${out.item.name}`, out.cashAwarded); showCatchOverlay(out.item.name, `${sim.containerStyle.name} • 45% Junk Roll`, `Salvaged river scrap for <strong style="color:#10B981;">+$${out.cashAwarded} Cash</strong>.`, `<button class="btn active" onclick="window._u202CloseCrate()">Continue</button>`); }
        else if (out.type === 'CASH') { this.h.logTx(`Sunken Cash Stash (${sim.containerStyle.name})`, out.cashAwarded); showCatchOverlay(`+$${out.cashAwarded} Cash Stash!`, `${sim.containerStyle.name} • 20% Cash Roll`, `Added straight to your District Cash wallet.`, `<button class="btn active" onclick="window._u202CloseCrate()">Continue</button>`); }
        else presentFishAward(out.fish, out.variant, `${sim.containerStyle.name} Surprise • `);
      } else {
        presentFishAward(sim.activeCatch, rollScaleVariant(depthRatio, bullseye), '');
      }
    };

    const triggerAction = () => {
      if (overlayEl.style.display === 'flex') return;
      if (sim.phase === 'IDLE') { sim.powerPos = 0; sim.phase = 'CAST_POWER'; statusEl.textContent = 'STEP 1: Lock Distance Power!'; return syncRightDock(); }
      if (sim.phase === 'CAST_POWER') { sim.castPower = Math.max(12, Math.round(sim.powerPos)); sim.accuracyPos = 0; sim.phase = 'CAST_ACCURACY'; statusEl.textContent = `Power ${sim.castPower}% locked — STEP 2: Lock Depth Accuracy!`; return syncRightDock(); }
      if (sim.phase === 'CAST_ACCURACY') {
        const distFromMid = Math.abs(sim.accuracyPos - 50);
        const greenHalf = 9 + (rod.accuracyBonus || 0) * 45;
        sim.accuracyGrade = distFromMid <= greenHalf ? 'PERFECT' : distFromMid <= greenHalf + 14 ? 'NEAR' : 'OFF';
        const precision = Math.max(0, Math.min(1, 1 - distFromMid / 50));
        sim.hookX = 105 + (sim.targetX - 105) * (sim.castPower / 100);
        sim.hookY = 126 + (sim.targetY - 126) * (0.18 + 0.82 * precision);
        sim.waitRemaining = rollDepthWaitSeconds(Math.max(0, Math.min(1, (sim.hookY - 110) / (canvas.height - 120))));
        sim.phase = 'WAITING_BITE'; statusEl.textContent = `Line out (${sim.accuracyGrade}) — waiting for bite...`;
        return syncRightDock();
      }
      if (sim.phase === 'BITING') {
        if (Math.abs(sim.ringRadius - sim.ringTargetRadius) <= 15) {
          const cb = getCurBait();
          if (!sim.isContainerBite && !cb.infinite && Math.random() < 0.20) {
            f.baitCounts[cb.id] = Math.max(0, (f.baitCounts[cb.id] || 0) - 1);
            if (f.baitCounts[cb.id] === 0) f.equippedBaitId = 'earthworms';
            saveFishingRecords(this.state); syncTopHud();
          }
          startReelPhase();
        } else resetToIdle('Missed the bite timing ring — fish slipped away!');
        return;
      }
      if (sim.phase === 'REELING' && sim.reelEngine) {
        const res = sim.reelEngine.hit();
        if (res === 'FAILED') resetToIdle('Line snapped! Tap when the ball is inside the target ring.');
        else if (res === 'STAGE_CLEARED') { statusEl.textContent = `Good hit! Axis switched to ${sim.reelEngine.currentPhase} (${sim.reelEngine.hitStreak}/${sim.reelEngine.maxHits})`; syncRightDock(); }
        else if (res === 'SUCCESS_CATCH') completeCatch();
      }
    };
    const syncRightDock = () => {
      if (sim.phase === 'IDLE' || sim.phase === 'WAITING_BITE' || sim.phase === 'BITING') {
        const lbl = sim.phase === 'WAITING_BITE' ? 'WAITING FOR BITE...' : sim.phase === 'BITING' ? '⚡ SET HOOK!' : 'CAST LINE';
        rightEl.innerHTML = `<button id="u202-act-btn" class="btn active" style="width:100%; height:100%; min-height:54px; font-size:13px; background:${sim.phase === 'BITING' ? '#10B981' : '#f97316'};">${lbl}</button>`;
      } else if (sim.phase === 'CAST_POWER' || sim.phase === 'CAST_ACCURACY') {
        rightEl.innerHTML = `<div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:5px;"><div style="height:12px; background:#020617; border-radius:5px; overflow:hidden; border:1px solid #334155;"><div id="u202-p-bar" style="width:${sim.powerPos}%; height:100%; background:#2563eb;"></div></div><div style="position:relative; height:12px; border-radius:5px; overflow:hidden; display:flex;"><div style="width:22%; background:#dc2626;"></div><div style="width:18%; background:#eab308;"></div><div style="width:20%; background:#16a34a;"></div><div style="width:18%; background:#eab308;"></div><div style="width:22%; background:#dc2626;"></div><div id="u202-a-bar" style="position:absolute; top:0; bottom:0; left:${sim.accuracyPos}%; width:3px; background:#fff;"></div></div></div><button id="u202-act-btn" class="btn active" style="width:100%; padding:6px; font-size:11.5px; background:#f97316;">${sim.phase === 'CAST_POWER' ? 'LOCK POWER' : 'LOCK ACCURACY'}</button>`;
      } else if (sim.phase === 'REELING' && sim.reelEngine) {
        rightEl.innerHTML = `<div style="display:flex; align-items:center; gap:8px;"><canvas id="u202-radar" width="64" height="64" style="background:#020617; border-radius:50%; flex-shrink:0;"></canvas><div style="flex:1;"><div style="font-size:10px; font-weight:700; margin-bottom:4px;">${sim.reelEngine.currentPhase} (${sim.reelEngine.hitStreak}/${sim.reelEngine.maxHits}) • <span id="u202-r-time" class="gold">${sim.reelEngine.timeRemaining.toFixed(1)}s</span></div><button id="u202-act-btn" class="btn active" style="width:100%; padding:7px; font-size:11.5px; background:#10B981;">TAP CENTER RING!</button></div></div>`;
      }
      document.getElementById('u202-act-btn')?.addEventListener('pointerdown', (e) => { e.preventDefault(); triggerAction(); });
    };

    const setAim = (cx, cy) => {
      const rect = canvas.getBoundingClientRect();
      const maxX = 105 + (canvas.width - 125) * maxReachRatio;
      sim.targetX = Math.max(125, Math.min(maxX, (cx - rect.left) * (canvas.width / rect.width)));
      sim.targetY = Math.max(125, Math.min(canvas.height - 16, (cy - rect.top) * (canvas.height / rect.height)));
    };
    canvas.addEventListener('pointermove', (e) => { if (sim.phase === 'IDLE' && !sim.aimLocked) setAim(e.clientX, e.clientY); });
    canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); if (sim.phase === 'IDLE') { setAim(e.clientX, e.clientY); sim.aimLocked = true; statusEl.textContent = 'Aim locked! Press CAST LINE or Spacebar.'; } else triggerAction(); });

    const onKey = (e) => { if (document.getElementById('u202-fish-canvas') && e.code === 'Space' && !e.repeat) { e.preventDefault(); triggerAction(); } };
    window.addEventListener('keydown', onKey);
    let rafId = null, lastT = performance.now();
    window._u202StopFishingLoop = () => { if (rafId) cancelAnimationFrame(rafId); window.removeEventListener('keydown', onKey); };

    const loop = (now) => {
      if (!document.getElementById('u202-fish-canvas')) return window._u202StopFishingLoop();
      const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
      if (sim.phase === 'CAST_POWER') {
        sim.powerPos = (sim.powerPos + dt * 66 * (0.55 + ((sim.targetX - 105) / (canvas.width - 125)) * 1.85) * (rod.speedSteady || 1)) % 100;
        const b = document.getElementById('u202-p-bar'); if (b) b.style.width = `${sim.powerPos.toFixed(1)}%`;
      } else if (sim.phase === 'CAST_ACCURACY') {
        sim.accuracyPos = (sim.accuracyPos + dt * 66 * (0.55 + ((sim.targetY - 110) / (canvas.height - 120)) * 1.85) * (rod.speedSteady || 1)) % 100;
        const a = document.getElementById('u202-a-bar'); if (a) a.style.left = `${sim.accuracyPos.toFixed(1)}%`;
      } else if (sim.phase === 'WAITING_BITE') { sim.waitRemaining -= dt; if (sim.waitRemaining <= 0) evaluateBite(); }
      else if (sim.phase === 'BITING') { sim.ringRadius -= dt * 28; if (sim.ringRadius <= 8) resetToIdle('Bite ring closed — fish got away!'); }
      else if (sim.phase === 'REELING' && sim.reelEngine) {
        if (sim.reelEngine.update(dt) === 'FAILED') resetToIdle('Time ran out — fish broke free!');
        else { const tEl = document.getElementById('u202-r-time'); if (tEl) tEl.textContent = `${Math.max(0, sim.reelEngine.timeRemaining).toFixed(1)}s`; }
      }

      const W = canvas.width, H = canvas.height, waterY = 110, pierX = 105;
      ctx.fillStyle = '#020617'; ctx.fillRect(0, 0, W, waterY);
      const wg = ctx.createLinearGradient(0, waterY, 0, H);
      wg.addColorStop(0, '#0f294a'); wg.addColorStop(0.5, '#0b1933'); wg.addColorStop(1, '#060d1f');
      ctx.fillStyle = wg; ctx.fillRect(0, waterY, W, H - waterY);
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, waterY); ctx.lineTo(W, waterY); ctx.stroke();

      ctx.fillStyle = '#451a03'; ctx.fillRect(22, 102, 12, H - 102); ctx.fillRect(80, 102, 12, H - 102);
      ctx.fillStyle = '#78350f'; ctx.fillRect(0, 96, pierX, 9);
      ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(68, 66, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(64, 72, 8, 14); ctx.fillRect(64, 86, 3, 10); ctx.fillRect(69, 86, 3, 10);
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(72, 78); ctx.lineTo(120, 54); ctx.stroke();

      const maxReachX = pierX + (W - 125) * maxReachRatio;
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(maxReachX, waterY - 4, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('MAX REACH', maxReachX, waterY - 12);

      if (sim.phase === 'IDLE' || sim.phase === 'CAST_POWER' || sim.phase === 'CAST_ACCURACY') {
        ctx.strokeStyle = sim.aimLocked ? '#34d399' : '#22d3ee'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(sim.targetX, sim.targetY, 10, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(sim.targetX - 14, sim.targetY); ctx.lineTo(sim.targetX + 14, sim.targetY);
        ctx.moveTo(sim.targetX, sim.targetY - 14); ctx.lineTo(sim.targetX, sim.targetY + 14); ctx.stroke();
      }
      if (sim.phase === 'WAITING_BITE' || sim.phase === 'BITING' || sim.phase === 'REELING') {
        const prog = sim.phase === 'REELING' && sim.reelEngine ? (sim.reelEngine.hitStreak / sim.reelEngine.maxHits) * 0.6 : 0;
        const hx = sim.hookX - (sim.hookX - (pierX + 22)) * prog;
        const hy = sim.hookY - (sim.hookY - (waterY + 24)) * prog;
        ctx.strokeStyle = 'rgba(226,232,240,0.75)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(120, 54); ctx.lineTo(hx, hy); ctx.stroke();
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(hx, hy, 4, 0, Math.PI * 2); ctx.fill();
        if (sim.phase === 'BITING') {
          ctx.strokeStyle = '#10b981'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(hx, hy, sim.ringTargetRadius, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(hx, hy, Math.max(8, sim.ringRadius), 0, Math.PI * 2); ctx.stroke();
        }
        if (sim.phase === 'REELING' && sim.activeCatch) {
          ctx.fillStyle = sim.isContainerBite ? (sim.containerStyle?.color || '#92400e') : '#38bdf8';
          if (sim.isContainerBite) ctx.fillRect(hx - 15, hy - 10, 30, 20);
          else { ctx.beginPath(); ctx.ellipse(hx, hy, 18, 8, 0, 0, Math.PI * 2); ctx.fill(); }
        }
      }
      const radar = document.getElementById('u202-radar');
      if (radar && sim.reelEngine) {
        const rctx = radar.getContext('2d'), eng = sim.reelEngine, sz = radar.width, c = sz / 2, mr = c - 6;
        rctx.clearRect(0, 0, sz, sz);
        rctx.strokeStyle = '#ef4444'; rctx.lineWidth = 2; rctx.beginPath(); rctx.arc(c, c, mr, 0, Math.PI * 2); rctx.stroke();
        rctx.strokeStyle = '#38bdf8'; rctx.beginPath();
        if (eng.currentPhase === 'VERTICAL') { rctx.moveTo(c, c - mr); rctx.lineTo(c, c + mr); } else { rctx.moveTo(c - mr, c); rctx.lineTo(c + mr, c); }
        rctx.stroke();
        rctx.strokeStyle = '#10b981'; rctx.beginPath(); rctx.arc(c, c, (eng.outerRadius / 100) * mr, 0, Math.PI * 2); rctx.stroke();
        rctx.strokeStyle = '#facc15'; rctx.beginPath(); rctx.arc(c, c, (eng.innerRadius / 100) * mr, 0, Math.PI * 2); rctx.stroke();
        const off = (eng.ballPos / 100) * mr;
        rctx.fillStyle = '#fff'; rctx.beginPath(); rctx.arc(eng.currentPhase === 'HORIZONTAL' ? c + off : c, eng.currentPhase === 'VERTICAL' ? c + off : c, 4.5, 0, Math.PI * 2); rctx.fill();
      }
      rafId = requestAnimationFrame(loop);
    };

    syncTopHud();
    syncRightDock();
    rafId = requestAnimationFrame(loop);
  }

  openArcadeCabinets(venueKey = 'NE_FLAGSHIP') {
    const venue = ARCADE_VENUE_CONFIG[venueKey] || ARCADE_VENUE_CONFIG.NE_FLAGSHIP;
    const availableCabs = ARCADE_CABINETS.filter((c) => venue.cabinetIds.includes(c.id));

    window._playArcadeCabinet = (cabId, activeVenueKey) => {
      if (cabId === 'cab_sauce_run') {
        return this.sauceRun.openLauncher(() => this.openArcadeCabinets(activeVenueKey));
      }
      const cab = ARCADE_CABINETS.find((c) => c.id === cabId);
      if (!cab) return;
      if ((this.state.cash || 0) < cab.cost) {
        return this.h.addToast(`🕹️ Need $${cab.cost} Wallet Cash to play ${cab.name}!`, '#F59E0B');
      }

      this.h.logTx(`Arcade Cabinet: ${cab.name}`, -cab.cost);
      const focusLv = this._getSkillLv(cab.xpSkill);
      const bonusMult = 1 + Math.min(0.8, focusLv * 0.008);
      const wonTickets = Math.round(cab.baseTickets * bonusMult * (0.85 + Math.random() * 0.4));
      const score = wonTickets * 120;

      this.state.arcadeTickets = (this.state.arcadeTickets || 0) + wonTickets;
      this.state.arcadeStats = this.state.arcadeStats || { secondsPlayed: 0, topScore: 0, gamesPlayed: 0 };
      this.state.arcadeStats.gamesPlayed += 1;
      this.state.arcadeStats.secondsPlayed += 90;
      if (score > this.state.arcadeStats.topScore) this.state.arcadeStats.topScore = score;

      this.h.grantSkillXp?.(cab.xpSkill, 45, cab.name);
      this.h.addToast(`🎟️ <strong>${cab.name}:</strong> Scored ${score.toLocaleString()} pts • Won <strong>+${wonTickets} Tickets</strong>!`, '#10B981');
      this.openArcadeCabinets(activeVenueKey);
    };

    window._redeemArcadeTickets = (ticketCost, itemType) => {
      if ((this.state.arcadeTickets || 0) < ticketCost) {
        return this.h.addToast(`🎟️ Need ${ticketCost} Arcade Tickets!`, '#F59E0B');
      }
      this.state.arcadeTickets -= ticketCost;
      if (itemType === 'PACK') {
        this.h.addToast('🎟️ Redeemed 150 Tickets for a free ZIMU Standard Pack!', '#10B981');
        if (window.zimuUI) {
          this.state.cash = (this.state.cash || 0) + 150;
          window.zimuUI.openBoosterPack('STANDARD');
        }
      } else {
        this.h.logTx('Arcade Ticket Cash-Out', 250);
        this.h.addToast('💵 Redeemed 300 Tickets for $250 Cash!', '#10B981');
        this.openArcadeCabinets(venueKey);
      }
    };

    const cabsHtml = availableCabs.map((c) => `
      <div class="card" style="cursor:default; border-color:${c.id === 'cab_sauce_run' ? '#F59E0B' : (venue.isFlagship ? '#38BDF8' : '#334155')};">
        <div style="display:flex; justify-content:space-between; font-size:10px;">
          <strong class="cyan">${c.genre}</strong>
          <span class="gold">${c.cost === 0 ? 'FREE PLAY' : `$${c.cost} / Play`}</span>
        </div>
        <h4 style="font-size:12px; margin-top:3px;">${c.name}</h4>
        <p style="font-size:10px; color:#94a3b8; margin:3px 0 8px;">${c.desc}</p>
        <button class="btn active" style="width:100%; font-size:11px;" onclick="window._playArcadeCabinet('${c.id}', '${venueKey}')">
          🕹️ ${c.id === 'cab_sauce_run' ? 'Launch 2D Game (~45+🎟️)' : `Play Cabinet (~${c.baseTickets}🎟️)`}
        </button>
      </div>
    `).join('');

    this.h.openModal(`🕹️ ${venue.title}`, `
      <div style="font-size:11px; color:#ff2bd6; margin-bottom:8px;">${venue.subtitle}</div>
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px; font-size:11px;">
        <span>Tickets: <strong class="gold">🎟️ ${(this.state.arcadeTickets || 0).toLocaleString()}</strong> • High Score: <strong class="emerald">${(this.state.arcadeStats?.topScore || 0).toLocaleString()}</strong></span>
        <button class="btn active" style="padding:4px 10px; font-size:11px;" onclick="window.zimuUI?.openZimuHub?.('${venueKey}')">🃏 Switch to ZIMU TCG Table</button>
      </div>
      <div class="grid-2" style="margin-bottom:10px;">${cabsHtml}</div>
      ${venue.isFlagship ? `
        <div class="card" style="cursor:default; border-color:#F59E0B;">
          <h4 style="font-size:11.5px; margin-bottom:6px;">🏆 NE Flagship Ticket Prize Counter</h4>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn" onclick="window._redeemArcadeTickets(150, 'PACK')">🎟️ 150 Tickets → ZIMU Booster Pack</button>
            <button class="btn" onclick="window._redeemArcadeTickets(300, 'CASH')">🎟️ 300 Tickets → $250 Voucher</button>
          </div>
        </div>
      ` : `<p style="font-size:10px; color:#94a3b8;">💡 Only the NE Flagship Arcade offers all 7 cabinet bays and the Ticket Prize Counter.</p>`}
    `);
  }
}

window.FISHING_SPOTS = FISHING_SPOTS;
window.DISTRICT_FISH_POOL = DISTRICT_FISH_POOL;
window.ARCADE_CABINETS = ARCADE_CABINETS;
window.ARCADE_VENUE_CONFIG = ARCADE_VENUE_CONFIG;
window.InteractiveMiniGames = InteractiveMiniGames;
