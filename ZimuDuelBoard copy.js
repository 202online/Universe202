// Universe202/UI/ZimuDuelBoard.js
// FLUX POINT: ZIMU — INTERACTIVE DUEL ARENA, BOOSTER PACKS & DECK COLLECTION

export const ZIMU_CARD_POOL = [
  { id: 'zm_spark_imp', name: 'Anacostia Spark Imp', cost: 1, atk: 2, hp: 2, rarity: 'Common', perk: '+1 Bonus Flux on play' },
  { id: 'zm_metro_runner', name: 'Gold Line Courier', cost: 1, atk: 3, hp: 1, rarity: 'Common', perk: 'Quick Strike' },
  { id: 'zm_plaza_drummer', name: 'Chuck Brown Percussionist', cost: 2, atk: 3, hp: 3, rarity: 'Common', perk: 'All allies gain +1 ATK' },
  { id: 'zm_harbor_otter', name: 'Potomac Tide Scout', cost: 2, atk: 2, hp: 4, rarity: 'Common', perk: 'Heals Player +2 HP' },
  { id: 'zm_foundry_golem', name: 'Foundry Iron Automaton', cost: 3, atk: 4, hp: 5, rarity: 'Rare', perk: 'Shielded (+2 Armor)' },
  { id: 'zm_blossom_fox', name: 'Ourboretum Kitsune', cost: 3, atk: 5, hp: 3, rarity: 'Rare', perk: 'Deals 2 direct damage' },
  { id: 'zm_gridlock_mech', name: 'Coliseum Drift Mech', cost: 4, atk: 6, hp: 5, rarity: 'Rare', perk: 'Overrun trample' },
  { id: 'zm_ch1_beacon', name: 'Channel 1 Relay Tower', cost: 4, atk: 4, hp: 7, rarity: 'Epic', perk: '+2 Flux every turn' },
  { id: 'zm_awakening_titan', name: 'Titan of The Awakening', cost: 5, atk: 8, hp: 7, rarity: 'Epic', perk: 'Stuns enemy frontline' },
  { id: 'zm_flux_dragon', name: 'Sovereign Flux Dragon', cost: 6, atk: 10, hp: 9, rarity: 'Mythic', perk: '4 direct damage + +2 ATK' }
];

export class ZimuDuelBoardUI {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
    this._ensureZimuState();
    this.match = null;
  }

  _ensureZimuState() {
    this.state.zimuCollection = this.state.zimuCollection || {
      zm_spark_imp: 3,
      zm_metro_runner: 3,
      zm_plaza_drummer: 2,
      zm_harbor_otter: 2,
      zm_foundry_golem: 1,
      zm_blossom_fox: 1
    };
    this.state.zimuRankedWins = this.state.zimuRankedWins || 0;
    this.state.zimuUnrankedWins = this.state.zimuUnrankedWins || 0;
    this.state.zimuPacksOpened = this.state.zimuPacksOpened || 0;
  }

  _getPackPrice(basePrice = 150) {
    const mult = window.BankingAndCreditEngine?.getZimuPackMultiplier
      ? window.BankingAndCreditEngine.getZimuPackMultiplier(this.state)
      : 1.0;
    return Math.max(1, Math.round(basePrice * mult));
  }

  openBoosterPack(tier = 'STANDARD') {
    this._ensureZimuState();
    const isMega = tier === 'MEGA';
    const baseCost = isMega ? 400 : 150;
    const finalCost = this._getPackPrice(baseCost);
    const cardCount = isMega ? 8 : 5;

    if ((this.state.cash || 0) < finalCost) {
      return this.h.addToast(`🃏 Need $${finalCost} Wallet Cash for a ${isMega ? 'Mega' : 'Standard'} ZIMU Booster Pack!`, '#F59E0B');
    }

    this.h.logTx(`FLUX POINT: ZIMU (${isMega ? 'Mega' : 'Standard'} Pack)`, -finalCost);
    this.state.zimuPacksOpened += 1;
    if (this.state.unlockedPhoneApps) this.state.unlockedPhoneApps.zimu = true;

    const luckBoost = window.phone202?._getEffectiveLuck ? window.phone202._getEffectiveLuck() : 0;
    const pulled = [];

    for (let i = 0; i < cardCount; i++) {
      const roll = Math.random() * 100 + luckBoost * 0.6;
      let pool = ZIMU_CARD_POOL.filter((c) => c.rarity === 'Common');
      if (roll > 94 || (isMega && i === cardCount - 1 && roll > 84)) {
        pool = ZIMU_CARD_POOL.filter((c) => c.rarity === 'Mythic');
      } else if (roll > 80 || (isMega && i === cardCount - 1)) {
        pool = ZIMU_CARD_POOL.filter((c) => c.rarity === 'Epic');
      } else if (roll > 55) {
        pool = ZIMU_CARD_POOL.filter((c) => c.rarity === 'Rare');
      }
      const chosen = pool[Math.floor(Math.random() * pool.length)] || ZIMU_CARD_POOL.at(0);
      this.state.zimuCollection[chosen.id] = (this.state.zimuCollection[chosen.id] || 0) + 1;
      pulled.push(chosen);
    }

    this.h.grantSkillXp?.('flux_point_zimu', isMega ? 160 : 75, 'ZIMU Pack Opening');

    const cardsHtml = pulled.map((c) => {
      const color = c.rarity === 'Mythic' ? '#F59E0B' : (c.rarity === 'Epic' ? '#a855f7' : (c.rarity === 'Rare' ? '#38BDF8' : '#94a3b8'));
      return `
        <div class="card" style="cursor:default; border-color:${color};">
          <div style="display:flex; justify-content:space-between; font-size:10.5px;">
            <strong style="color:${color};">${c.rarity.toUpperCase()}</strong>
            <span class="cyan">⚡ ${c.cost} Flux</span>
          </div>
          <h4 style="margin-top:4px; font-size:12.5px;">${c.name}</h4>
          <p style="font-size:11px; color:#cbd5e1; margin-top:3px;">⚔️ ${c.atk} ATK • ❤️ ${c.hp} HP</p>
          <p style="font-size:10px; color:#10B981; margin-top:2px;">${c.perk}</p>
        </div>
      `;
    }).join('');

    this.h.openModal(`🃏 ${isMega ? 'Mega' : 'Standard'} Booster Pack Opened!`, `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span class="emerald">Added ${cardCount} cards to your ZIMU Collection!</span>
        <button class="btn active" onclick="window.zimuUI.openZimuHub()">← Back to ZIMU Hub</button>
      </div>
      <div class="grid-3">${cardsHtml}</div>
    `);
  }
  _buildPlayableDeck() {
    this._ensureZimuState();
    const deck = [];
    for (const [cardId, qty] of Object.entries(this.state.zimuCollection)) {
      const card = ZIMU_CARD_POOL.find((c) => c.id === cardId);
      if (!card) continue;
      const copies = Math.min(3, qty);
      for (let i = 0; i < copies; i++) deck.push({ ...card, uid: `${card.id}_${i}_${Math.random()}` });
    }
    while (deck.length < 12) {
      const fallback = ZIMU_CARD_POOL.at(deck.length % 4);
      deck.push({ ...fallback, uid: `fb_${deck.length}_${Math.random()}` });
    }
    return deck.sort(() => Math.random() - 0.5);
  }

  startDuel(mode = 'UNRANKED') {
    const isRanked = mode === 'RANKED';
    const deck = this._buildPlayableDeck();
    const hand = deck.splice(0, 4);

    this.match = {
      mode,
      isRanked,
      opponentName: isRanked ? 'BlossomKiki_202 (Ranked)' : '2 ("2" — Casual Spar)',
      turn: 1,
      playerHp: 25,
      aiHp: 25,
      maxFlux: 2,
      flux: 2,
      deck,
      hand,
      playerBoard: [],
      aiBoard: [
        { ...ZIMU_CARD_POOL.at(0), uid: 'ai_start_1', curHp: 2, canAttack: true }
      ],
      log: [`Duel started vs ${isRanked ? 'BlossomKiki_202' : '2'}! Play units using Flux and click End Turn to clash.`]
    };

    if (this.state.unlockedPhoneApps) this.state.unlockedPhoneApps.zimu = true;
    this._renderDuelBoard();
  }

  playCardFromHand(handIndex) {
    const m = this.match;
    if (!m) return;
    const card = m.hand[handIndex];
    if (!card) return;
    if (m.flux < card.cost) {
      return this.h.addToast(`⚡ Need ${card.cost} Flux (you have ${m.flux})!`, '#F59E0B');
    }
    if (m.playerBoard.length >= 4) {
      return this.h.addToast('Board is full (max 4 units on frontline)!', '#F59E0B');
    }

    m.flux -= card.cost;
    m.hand.splice(handIndex, 1);

    const unit = { ...card, curHp: card.hp, canAttack: card.id === 'zm_metro_runner' };
    if (card.id === 'zm_spark_imp') m.flux += 1;
    if (card.id === 'zm_harbor_otter') m.playerHp = Math.min(25, m.playerHp + 2);
    if (card.id === 'zm_plaza_drummer') m.playerBoard.forEach((u) => { u.atk += 1; });
    if (card.id === 'zm_foundry_golem') unit.curHp += 2;
    if (card.id === 'zm_blossom_fox') m.aiHp = Math.max(0, m.aiHp - 2);
    if (card.id === 'zm_flux_dragon') {
      m.aiHp = Math.max(0, m.aiHp - 4);
      m.playerBoard.forEach((u) => { u.atk += 2; });
    }

    m.playerBoard.push(unit);
    m.log.unshift(`You deployed ${card.name} (${card.atk}/${unit.curHp}).`);
    this._checkMatchWinner();
    if (this.match) this._renderDuelBoard();
  }

  endPlayerTurn() {
    const m = this.match;
    if (!m) return;

    // 1. Player Frontline Attacks
    for (const u of m.playerBoard) {
      if (!u.canAttack) {
        u.canAttack = true;
        continue;
      }
      if (m.aiBoard.length > 0) {
        const target = m.aiBoard.at(0);
        target.curHp -= u.atk;
        u.curHp -= target.atk;
        m.log.unshift(`Your ${u.name} clashed with ${target.name}!`);
        if (target.curHp <= 0) m.aiBoard.shift();
      } else {
        m.aiHp = Math.max(0, m.aiHp - u.atk);
        m.log.unshift(`Your ${u.name} struck directly for ${u.atk} damage!`);
      }
    }
    m.playerBoard = m.playerBoard.filter((u) => u.curHp > 0);
    if (this._checkMatchWinner()) return;

    // 2. AI Turn Summon + Attack
    const aiPool = ZIMU_CARD_POOL.filter((c) => c.cost <= Math.min(6, m.turn + 1));
    if (m.aiBoard.length < 4 && aiPool.length > 0) {
      const pick = aiPool[Math.floor(Math.random() * aiPool.length)];
      m.aiBoard.push({ ...pick, uid: `ai_${Date.now()}_${Math.random()}`, curHp: pick.hp, canAttack: true });
      m.log.unshift(`${m.opponentName} summoned ${pick.name} (${pick.atk}/${pick.hp}).`);
    }

    for (const enemy of m.aiBoard) {
      if (m.playerBoard.length > 0) {
        const defender = m.playerBoard.at(0);
        defender.curHp -= enemy.atk;
        enemy.curHp -= defender.atk;
        if (defender.curHp <= 0) m.playerBoard.shift();
      } else {
        m.playerHp = Math.max(0, m.playerHp - enemy.atk);
        m.log.unshift(`${enemy.name} hit you directly for ${enemy.atk} damage!`);
      }
    }
    m.aiBoard = m.aiBoard.filter((e) => e.curHp > 0);
    if (this._checkMatchWinner()) return;

    // 3. Next Turn Refresh
    m.turn += 1;
    const bonusRelayFlux = m.playerBoard.filter((u) => u.id === 'zm_ch1_beacon').length * 2;
    m.maxFlux = Math.min(10, m.turn + 1);
    m.flux = Math.min(12, m.maxFlux + bonusRelayFlux);
    if (m.deck.length > 0 && m.hand.length < 6) {
      m.hand.push(m.deck.pop());
    }
    this._renderDuelBoard();
  }
  _checkMatchWinner() {
    const m = this.match;
    if (!m) return false;
    if (m.aiHp <= 0 || m.playerHp <= 0) {
      const won = m.aiHp <= 0;
      const isRanked = m.isRanked;
      this.match = null;

      if (won) {
        const cashReward = isRanked ? 350 : 120;
        const ticketReward = isRanked ? 45 : 15;
        const xpReward = isRanked ? 240 : 110;
        if (isRanked) this.state.zimuRankedWins += 1;
        else this.state.zimuUnrankedWins += 1;

        this.state.arcadeTickets = (this.state.arcadeTickets || 0) + ticketReward;
        this.h.logTx(`FLUX POINT: ZIMU (${isRanked ? 'Ranked' : 'Unranked'} Win)`, cashReward);
        this.h.grantSkillXp?.('flux_point_zimu', xpReward, 'ZIMU Victory');
        this.h.addToast(`🏆 <strong>ZIMU Victory!</strong> +$${cashReward} • +${ticketReward} Arcade Tickets • +${xpReward} ZIMU XP!`, '#10B981');
      } else {
        this.h.grantSkillXp?.('flux_point_zimu', 40, 'ZIMU Match');
        this.h.addToast('🃏 Tough duel! Earned +40 ZIMU XP for the match.', '#F59E0B');
      }

      this.openZimuHub();
      return true;
    }
    return false;
  }

  _renderDuelBoard() {
    const m = this.match;
    if (!m) return this.openZimuHub();

    const aiBoardHtml = m.aiBoard.map((u) => `
      <div class="card" style="cursor:default; border-color:#f43f5e; padding:7px;">
        <strong style="font-size:11px;">${u.name}</strong>
        <p style="font-size:10.5px; color:#fda4af;">⚔️ ${u.atk} ATK • ❤️ ${u.curHp} HP</p>
      </div>
    `).join('') || '<p style="font-size:11px; color:#94a3b8;">No enemy units on frontline</p>';

    const playerBoardHtml = m.playerBoard.map((u) => `
      <div class="card" style="cursor:default; border-color:${u.canAttack ? '#10B981' : '#334155'}; padding:7px;">
        <strong style="font-size:11px;">${u.name}</strong>
        <p style="font-size:10.5px; color:#10B981;">⚔️ ${u.atk} ATK • ❤️ ${u.curHp} HP ${u.canAttack ? '(Ready)' : '(Summoned)'}</p>
      </div>
    `).join('') || '<p style="font-size:11px; color:#94a3b8;">Play cards from your hand below</p>';

    const handHtml = m.hand.map((c, idx) => `
      <div class="card" style="border-color:${m.flux >= c.cost ? '#38BDF8' : '#334155'}; padding:8px;" onclick="window.zimuUI.playCardFromHand(${idx})">
        <div style="display:flex; justify-content:space-between; font-size:10.5px;">
          <strong class="cyan">⚡ ${c.cost}</strong>
          <span class="gold">${c.rarity}</span>
        </div>
        <h4 style="font-size:11.5px; margin-top:2px;">${c.name}</h4>
        <p style="font-size:10px; color:#cbd5e1;">⚔️ ${c.atk} • ❤️ ${c.hp} • ${c.perk}</p>
      </div>
    `).join('') || '<p style="font-size:11px; color:#94a3b8;">Hand empty — click End Turn to draw!</p>';

    this.h.openModal(`🃏 FLUX POINT: ZIMU — Turn ${m.turn}`, `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px; padding-bottom:6px; border-bottom:1px solid #1e293b; font-size:11.5px;">
        <span>Opponent: <strong style="color:#fda4af;">${m.opponentName} (❤️ ${m.aiHp} HP)</strong></span>
        <span>You: <strong class="emerald">❤️ ${m.playerHp} HP</strong> • <strong class="cyan">⚡ ${m.flux}/${m.maxFlux} Flux</strong></span>
      </div>
      <h4 style="font-size:10.5px; color:#fda4af; margin-bottom:4px;">OPPONENT FRONTLINE</h4>
      <div class="grid-4" style="margin-bottom:8px;">${aiBoardHtml}</div>
      <h4 style="font-size:10.5px; color:#10B981; margin-bottom:4px;">YOUR FRONTLINE</h4>
      <div class="grid-4" style="margin-bottom:8px;">${playerBoardHtml}</div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
        <h4 style="font-size:10.5px; color:#38BDF8;">YOUR HAND (CLICK CARD TO DEPLOY)</h4>
        <button class="btn active" onclick="window.zimuUI.endPlayerTurn()">⚔️ Clash &amp; End Turn</button>
      </div>
      <div class="grid-4" style="margin-bottom:8px;">${handHtml}</div>
      <div style="font-size:10.5px; color:#94a3b8; background:#090d16; padding:6px 8px; border-radius:8px;">
        ${m.log.slice(0, 2).join(' • ')}
      </div>
    `);
  }

  openZimuHub() {
    this._ensureZimuState();
    const stdCost = this._getPackPrice(150);
    const megaCost = this._getPackPrice(400);
    const totalOwned = Object.values(this.state.zimuCollection).reduce((sum, n) => sum + n, 0);

    const collectionHtml = ZIMU_CARD_POOL.map((c) => {
      const qty = this.state.zimuCollection[c.id] || 0;
      return `
        <div class="card" style="cursor:default; opacity:${qty > 0 ? '1' : '0.45'}; padding:8px;">
          <div style="display:flex; justify-content:space-between; font-size:10.5px;">
            <strong class="gold">${c.rarity}</strong>
            <span class="cyan">Owned: x${qty}</span>
          </div>
          <h4 style="font-size:11.5px; margin-top:2px;">${c.name} (⚡${c.cost})</h4>
          <p style="font-size:10px; color:#cbd5e1;">⚔️ ${c.atk} ATK • ❤️ ${c.hp} HP • ${c.perk}</p>
        </div>
      `;
    }).join('');

    this.h.openModal('🃏 FLUX POINT: ZIMU — Grand Twooh Two Arcade', `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px; font-size:11.5px;">
        <span>Ranked Wins: <strong class="gold">${this.state.zimuRankedWins}</strong> • Casual Wins: <strong class="emerald">${this.state.zimuUnrankedWins}</strong></span>
        <span>Collection: <strong class="cyan">${totalOwned} Cards</strong> • Tickets: <strong class="gold">🎟️ ${this.state.arcadeTickets || 0}</strong></span>
      </div>
      <div class="grid-2" style="margin-bottom:12px;">
        <div class="card" style="cursor:default; border-color:#10B981;">
          <h4>⚔️ Enter ZIMU Duel Arena</h4>
          <p style="font-size:11px; color:#94a3b8; margin:4px 0;">Spar casually against 2 ("2") or challenge BlossomKiki_202 in Ranked for $350 + 45 Tickets.</p>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">
            <button class="btn" onclick="window.zimuUI.startDuel('UNRANKED')">🎮 Casual vs 2</button>
            <button class="btn active" onclick="window.zimuUI.startDuel('RANKED')">🏆 Ranked vs Kiki</button>
          </div>
        </div>
        <div class="card" style="cursor:default; border-color:#F59E0B;">
          <h4>📦 ZIMU Booster Packs</h4>
          <p style="font-size:11px; color:#94a3b8; margin:4px 0;">Expand your deck with Rare, Epic &amp; Mythic District cards (Credit Card discounts auto-apply!).</p>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">
            <button class="btn" onclick="window.zimuUI.openBoosterPack('STANDARD')">5-Card Pack ($${stdCost})</button>
            <button class="btn active" onclick="window.zimuUI.openBoosterPack('MEGA')">8-Card Mega ($${megaCost})</button>
          </div>
        </div>
      </div>
      <h4 style="font-size:11.5px; color:#38BDF8; margin-bottom:6px;">YOUR ZIMU CARD COLLECTION</h4>
      <div class="grid-3">${collectionHtml}</div>
    `);
  }
}
