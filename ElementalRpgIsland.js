// Universe202/World/ElementalRpgIsland.js
// ELEMENTAL RPG ISLAND — SW WATERFRONT FERRY, ELEMENTAL STARTERS & CAVERN EXPEDITIONS
// UNLOCKS 202-OS RPG ISLAND APP, MAIN CITY ACCESS (LV 50) & METRO UNDERGROUND VAULT (LV 80)

export const ELEMENTAL_STARTERS = [
  {
    id: 'elem_ember_fox',
    name: 'Potomac Ember-Fox',
    element: 'FIRE',
    color: '#F59E0B',
    signatureMove: 'Solar Flare Rush',
    desc: 'High-speed Fire spirit that deals heavy burst damage in Cavern trials.'
  },
  {
    id: 'elem_tide_terrapin',
    name: 'Anacostia Tide-Terrapin',
    element: 'WATER',
    color: '#38BDF8',
    signatureMove: 'Harbor Surge Shield',
    desc: 'Resilient Water guardian that regenerates HP and counters Fire foes.'
  },
  {
    id: 'elem_blossom_stag',
    name: 'Ourboretum Verdant-Stag',
    element: 'NATURE',
    color: '#10B981',
    signatureMove: 'Cherry Blossom Tempest',
    desc: 'Agile Nature spirit that drains enemy energy and overwhelms Water foes.'
  }
];

export const RPG_CAVERN_ZONES = [
  {
    id: 'cav_coral_grotto',
    name: 'Tidal Coral Grotto',
    minLevel: 1,
    enemyName: 'Reef Crustacean',
    enemyElement: 'WATER',
    enemyMaxHp: 45,
    enemyAtk: 8,
    rcReward: 35,
    xpReward: 140
  },
  {
    id: 'cav_basalt_forge',
    name: 'Molten Basalt Cavern',
    minLevel: 15,
    enemyName: 'Magma Sentinel',
    enemyElement: 'FIRE',
    enemyMaxHp: 85,
    enemyAtk: 14,
    rcReward: 75,
    xpReward: 260
  },
  {
    id: 'cav_canopy_ruins',
    name: 'Ancient Blossom Sanctum',
    minLevel: 35,
    enemyName: 'Elder Thorn Golem',
    enemyElement: 'NATURE',
    enemyMaxHp: 135,
    enemyAtk: 20,
    rcReward: 140,
    xpReward: 420
  },
  {
    id: 'cav_metro_vault',
    name: 'Metro Underground Elemental Vault',
    minLevel: 80,
    enemyName: 'Sovereign Flux Warden',
    enemyElement: 'FIRE',
    enemyMaxHp: 240,
    enemyAtk: 30,
    rcReward: 350,
    xpReward: 850
  }
];
export class ElementalRpgIslandController {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
    this._battle = null;
    this._ensureRpgState();
  }

  _ensureRpgState() {
    this.state.rpgCoins = this.state.rpgCoins || 0;
    this.state.rpgStarterId = this.state.rpgStarterId || null;
    this.state.visitedRpgIsland = Boolean(this.state.visitedRpgIsland);
    this.state.rpgCavernsCleared = this.state.rpgCavernsCleared || 0;
  }

  _getRpgSkillLevel() {
    if (window.skillsMgr?.getProgressInfo) {
      return window.skillsMgr.getProgressInfo('rpg_elemental').level || 1;
    }
    return 1;
  }

  _getStarter() {
    return ELEMENTAL_STARTERS.find((s) => s.id === this.state.rpgStarterId) || null;
  }

  _getElementMultiplier(atkElem, defElem) {
    if (atkElem === 'FIRE' && defElem === 'NATURE') return 1.5;
    if (atkElem === 'NATURE' && defElem === 'WATER') return 1.5;
    if (atkElem === 'WATER' && defElem === 'FIRE') return 1.5;
    if (atkElem === defElem) return 1.0;
    return 0.75;
  }

  boardWaterfrontFerry() {
    this._ensureRpgState();
    this.state.visitedRpgIsland = true;
    if (this.state.unlockedPhoneApps) this.state.unlockedPhoneApps.rpgIsland = true;
    this.h.addToast('⛴️ Captain Vance: Welcome aboard the SW Pier Ferry to Elemental RPG Island!', '#38BDF8');
    this.openIslandHub();
  }

  chooseStarter(starterId) {
    const starter = ELEMENTAL_STARTERS.find((s) => s.id === starterId);
    if (!starter) return;
    this.state.rpgStarterId = starter.id;
    this.state.visitedRpgIsland = true;
    if (this.state.unlockedPhoneApps) this.state.unlockedPhoneApps.rpgIsland = true;
    this.h.grantSkillXp?.('rpg_elemental', 120, `Bonded with ${starter.name}`);
    this.h.addToast(`⚡ Bonded with <strong>${starter.name}</strong> (${starter.element})!`, starter.color);
    this.openIslandHub();
  }

  enterCavern(cavernId) {
    const starter = this._getStarter();
    if (!starter) {
      return this.h.addToast('Choose your Elemental Starter first before entering a Cavern!', '#F59E0B');
    }

    const cav = RPG_CAVERN_ZONES.find((c) => c.id === cavernId);
    if (!cav) return;

    const lv = this._getRpgSkillLevel();
    if (lv < cav.minLevel) {
      return this.h.addToast(`🔒 Requires Elemental RPG Level ${cav.minLevel}+ (Current: Lv.${lv})!`, '#F59E0B');
    }

    const playerMaxHp = 55 + lv * 3;
    this._battle = {
      cav,
      starter,
      level: lv,
      playerHp: playerMaxHp,
      playerMaxHp,
      enemyHp: cav.enemyMaxHp,
      log: `Entered ${cav.name}! A wild ${cav.enemyName} (${cav.enemyElement}) blocks the path.`
    };
    this._renderBattleModal();
  }

  executeBattleMove(moveType) {
    const b = this._battle;
    if (!b) return;

    const baseDmg = 12 + Math.floor(b.level * 0.8);
    let logLine = '';

    if (moveType === 'SIGNATURE') {
      const mult = this._getElementMultiplier(b.starter.element, b.cav.enemyElement);
      const dmg = Math.round(baseDmg * 1.45 * mult);
      b.enemyHp = Math.max(0, b.enemyHp - dmg);
      const tag = mult > 1 ? ' (Super Effective!)' : (mult < 1 ? ' (Resisted)' : '');
      logLine = `${b.starter.name} used ${b.starter.signatureMove} for ${dmg} dmg${tag}!`;
    } else if (moveType === 'STRIKE') {
      const dmg = baseDmg;
      b.enemyHp = Math.max(0, b.enemyHp - dmg);
      logLine = `${b.starter.name} landed a neutral Spirit Strike for ${dmg} dmg!`;
    } else {
      const heal = Math.round(b.playerMaxHp * 0.35);
      b.playerHp = Math.min(b.playerMaxHp, b.playerHp + heal);
      logLine = `${b.starter.name} channeled island aura and recovered +${heal} HP!`;
    }

    if (b.enemyHp <= 0) {
      const { cav } = b;
      this._battle = null;
      this.state.rpgCoins = (this.state.rpgCoins || 0) + cav.rcReward;
      this.state.rpgCavernsCleared = (this.state.rpgCavernsCleared || 0) + 1;
      this.h.grantSkillXp?.('rpg_elemental', cav.xpReward, `Cleared ${cav.name}`);
      this.h.addToast(
        `🏆 <strong>${cav.name} Cleared!</strong> +${cav.rcReward} RPG Coins (RC) &amp; +${cav.xpReward} Elemental RPG XP!`,
        '#10B981'
      );
      return this.openIslandHub();
    }

    const enemyHit = Math.max(3, b.cav.enemyAtk - Math.floor(b.level * 0.15));
    b.playerHp = Math.max(0, b.playerHp - enemyHit);
    b.log = `${logLine} ${b.cav.enemyName} countered for ${enemyHit} dmg!`;

    if (b.playerHp <= 0) {
      this._battle = null;
      this.h.grantSkillXp?.('rpg_elemental', 35, 'Cavern Retreat');
      this.h.addToast(`💫 ${b.starter.name} retreated to the Ferry Dock (+35 Elemental RPG XP).`, '#F59E0B');
      return this.openIslandHub();
    }

    this._renderBattleModal();
  }
  _renderBattleModal() {
    const b = this._battle;
    if (!b) return;
    this.h.openModal(`⚔️ ${b.cav.name} — Elemental Trial`, `
      <div class="grid-2" style="margin-bottom:10px;">
        <div class="card" style="cursor:default; border-color:${b.starter.color};">
          <h4>${b.starter.name} <span class="emerald">[Lv.${b.level}]</span></h4>
          <p style="font-size:11.5px;">Element: <strong>${b.starter.element}</strong> • ❤️ HP: <strong class="emerald">${b.playerHp} / ${b.playerMaxHp}</strong></p>
        </div>
        <div class="card" style="cursor:default; border-color:#f43f5e;">
          <h4>${b.cav.enemyName}</h4>
          <p style="font-size:11.5px;">Element: <strong>${b.cav.enemyElement}</strong> • ❤️ HP: <strong style="color:#fda4af;">${b.enemyHp} / ${b.cav.enemyMaxHp}</strong></p>
        </div>
      </div>
      <p style="font-size:11.5px; color:#cbd5e1; background:#090d16; padding:8px; border-radius:8px; margin-bottom:10px;">${b.log}</p>
      <div class="grid-3">
        <button class="btn active" onclick="window.rpgIsland.executeBattleMove('SIGNATURE')">⚡ ${b.starter.signatureMove}</button>
        <button class="btn" onclick="window.rpgIsland.executeBattleMove('STRIKE')">👊 Neutral Strike</button>
        <button class="btn" onclick="window.rpgIsland.executeBattleMove('HEAL')">💚 Channel Heal</button>
      </div>
    `);
  }

  exchangeRpgCoinsForCash() {
    const lv = this._getRpgSkillLevel();
    if (lv < 50) {
      return this.h.addToast(`🔒 Main City RPG Coin Exchange unlocks at Elemental RPG Level 50+ (Current: Lv.${lv})!`, '#F59E0B');
    }
    const rc = this.state.rpgCoins || 0;
    if (rc < 50) {
      return this.h.addToast('Need at least 50 RPG Coins (RC) to exchange at the Main City Desk!', '#F59E0B');
    }
    const cashOut = rc * 6;
    this.state.rpgCoins = 0;
    this.h.logTx(`Main City RPG Coin Exchange (${rc} RC)`, cashOut);
    this.h.addToast(`💱 Exchanged <strong>${rc} RC</strong> for <strong>$${cashOut.toLocaleString()} Wallet Cash</strong>!`, '#10B981');
    this.openIslandHub();
  }

  openIslandHub() {
    this._ensureRpgState();
    const lv = this._getRpgSkillLevel();
    const starter = this._getStarter();

    if (!starter) {
      const starterCards = ELEMENTAL_STARTERS.map((s) => `
        <div class="card" style="border-color:${s.color};" onclick="window.rpgIsland.chooseStarter('${s.id}')">
          <h4 style="color:${s.color};">${s.name} (${s.element})</h4>
          <p style="font-size:11px; color:#cbd5e1; margin-top:4px;">${s.desc}</p>
          <p style="font-size:10.5px; color:#38BDF8; margin-top:4px;">Signature: <strong>${s.signatureMove}</strong></p>
          <button class="btn active" style="margin-top:8px; width:100%;">Bond with ${s.name}</button>
        </div>
      `).join('');

      return this.h.openModal('🗺️ Elemental RPG Island — Choose Your Starter', `
        <p style="font-size:11.5px; color:#cbd5e1; margin-bottom:10px;">
          Captain Vance's ferry has docked at Elemental RPG Island! Choose your Elemental Starter companion to begin clearing Caverns and earning <strong>RPG Coins (RC)</strong>.
        </p>
        <div class="grid-3">${starterCards}</div>
      `);
    }

    const cavernsHtml = RPG_CAVERN_ZONES.map((c) => {
      const unlocked = lv >= c.minLevel;
      return `
        <div class="card" style="cursor:default; opacity:${unlocked ? '1' : '0.6'}; border-color:${unlocked ? '#38BDF8' : '#334155'};">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h4 style="font-size:12px;">${unlocked ? '⚔️' : '🔒'} ${c.name}</h4>
            <span class="gold" style="font-size:10.5px;">Lv.${c.minLevel}+</span>
          </div>
          <p style="font-size:10.5px; color:#94a3b8; margin-top:3px;">Boss: <strong>${c.enemyName}</strong> (${c.enemyElement}) • Reward: <strong>+${c.rcReward} RC</strong> &amp; <strong>+${c.xpReward} XP</strong></p>
          <button class="btn ${unlocked ? 'active' : ''}" style="margin-top:6px; width:100%;" onclick="window.rpgIsland.enterCavern('${c.id}')">
            ${unlocked ? 'Enter Cavern Trial' : `Requires RPG Lv.${c.minLevel}`}
          </button>
        </div>
      `;
    }).join('');

    this.h.openModal('🗺️ Elemental RPG Island', `
      <div class="card" style="cursor:default; border-color:${starter.color}; margin-bottom:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
          <div>
            <h4>Partner: <strong style="color:${starter.color};">${starter.name}</strong> • Elemental RPG <strong class="emerald">Lv.${lv}/100</strong></h4>
            <p style="font-size:11px; color:#cbd5e1; margin-top:2px;">
              RPG Coins: <strong class="gold">${this.state.rpgCoins.toLocaleString()} RC</strong> • Caverns Cleared: <strong>${this.state.rpgCavernsCleared}</strong>
            </p>
          </div>
          <button class="btn ${lv >= 50 ? 'active' : ''}" onclick="window.rpgIsland.exchangeRpgCoinsForCash()">
            ${lv >= 50 ? '💱 Exchange RC -> Cash ($6/RC)' : '🔒 Main City Exchange (Lv.50)'}
          </button>
        </div>
      </div>
      <div class="grid-2">${cavernsHtml}</div>
    `);
  }
}

window.ELEMENTAL_STARTERS = ELEMENTAL_STARTERS;
window.RPG_CAVERN_ZONES = RPG_CAVERN_ZONES;
window.ElementalRpgIslandController = ElementalRpgIslandController;
