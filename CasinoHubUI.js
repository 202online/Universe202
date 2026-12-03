// Universe202/UI/CasinoHubUI.js
// THE CHROMA CLUB CASINO, CROWN VAULT VIP ROOM & HOTEL TWO (CENTRAL PLAZA NORTH)
// 7 HOUSE-ADVANTAGED GAMES • 50 ROOMS + 10 SUITES • 7-NIGHT CHECKOUT GIFT BAGS (1X / MONTH, NON-SELLABLE)

import { SkillsManager } from '../Core/SkillsManager.js';
import { BankingAndCreditEngine } from '../Core/BankingAndCreditSystem.js';
import { DailyResetManager } from '../Core/DailyResetAndCaps.js';

const DAILY_NET_PROFIT_CAP = 150000;
const DAY_MS = 24 * 60 * 60 * 1000;
const GIFTBAG_COOLDOWN_MS = 30 * DAY_MS;

const ROULETTE_REDS = new Set(new Array(1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36));
const SLOT_STRIP = ['🍒', '🍒', '🍒', '🍋', '🍋', '🔔', '🔔', '💎', '👑'];

// 54-Peg Grand Fortune Wheel (Big Six) — Transparent Slice Odds & ~11.1% House Edge
const FORTUNE_WHEEL_SLICES = [
  { id: 'bronze',   label: '1x Bronze',      pegs: 24, mult: 1.8,  color: '#d97706' },
  { id: 'emerald',  label: '3x Emerald',     pegs: 15, mult: 3.2,  color: '#10B981' },
  { id: 'sapphire', label: '5x Sapphire',    pegs: 8,  mult: 6.0,  color: '#38BDF8' },
  { id: 'gold',     label: '10x Gold',       pegs: 4,  mult: 12.0, color: '#F59E0B' },
  { id: 'diamond',  label: '20x Diamond',    pegs: 2,  mult: 24.0, color: '#a855f7' },
  { id: 'crown',    label: '👑 Crown Vault', pegs: 1,  mult: 48.0, color: '#f43f5e' }
];

// 8-Horse Turf Derby Lineup (1st–3rd Place Win / Place / Show Podium Tickets)
const DERBY_HORSES = [
  { id: 'h1', lane: 1, name: 'Harbor Express',   winOdds: 2.4,  weight: 32, color: '#38BDF8' },
  { id: 'h2', lane: 2, name: 'Blossom Comet',    winOdds: 3.5,  weight: 22, color: '#f472b6' },
  { id: 'h3', lane: 3, name: 'Origin Bolt',      winOdds: 4.8,  weight: 16, color: '#10B981' },
  { id: 'h4', lane: 4, name: 'Sovereign Stride', winOdds: 6.2,  weight: 12, color: '#22d3ee' },
  { id: 'h5', lane: 5, name: 'Foundry Iron',     winOdds: 8.0,  weight: 8,  color: '#F59E0B' },
  { id: 'h6', lane: 6, name: 'Gridlock Ghost',   winOdds: 10.5, weight: 5,  color: '#94a3b8' },
  { id: 'h7', lane: 7, name: 'Neon Flash',       winOdds: 14.0, weight: 3,  color: '#fb7185' },
  { id: 'h8', lane: 8, name: 'Crown Phantom',    winOdds: 20.0, weight: 2,  color: '#a855f7' }
];

const PVP_DICE_RIVALS = [
  { id: 'pvp_kiki',   name: 'BlossomKiki',    tag: 'Arcade Ace' },
  { id: 'pvp_sol',    name: 'Sol_Tactician',  tag: 'High-Roller' },
  { id: 'pvp_darius', name: 'GridlockDarius', tag: 'Coliseum Champ' },
  { id: 'pvp_vance',  name: 'Captain Vance',  tag: 'Harbor Mariner' }
];
// 50 Rooms (30 Standard + 20 Deluxe) & 10 Suites (5 Small + 3 Large + 2 Master)
// Tier 1: 1-Day gives Gym (1 day) + Daily Drink Buff; 3+ Nights adds 50% Transit & Pet Perk; 7+ Nights adds Checkout Gift Bag
// Tier 2+: 3+ Nights unlocks all Room/Suite Perks; 7+ Nights adds Checkout Gift Bag (1x/month, non-sellable)
export const HOTEL_TWO_TIERS = [
  {
    tier: 1,
    id: 'room_standard',
    kind: 'ROOM',
    name: 'Standard Plaza Room',
    totalKeys: 30,
    minNightsForPerks: 3,
    nightlyRate: 250,
    threeNightRate: 750,
    weeklyRate: 1500,
    maxPets: 1,
    petXpBonusPct: 10,
    petLuckBonus: 0,
    eventDiscountPct: 10,
    transitDiscountPct: 50,
    dailyPerkLabel: '1x Sparkling Citrus Tonic (+10% Stamina/Focus XP)',
    dailyXpGain: 55,
    furnitureSpec: 'Plush Queen Platform Bed, Italian Linen, Velvet Lounge Chair & Marble Rain Shower',
    tvSpec: '55" 4K OLED Smart TV (Channel 1 Live & Lounge Audio)',
    vipCasinoIncluded: false,
    giftBag: {
      name: 'Hotel Two Welcome Tote (Non-Sellable)',
      outfit: { id: 'fit_hotel_two_tee', name: 'Hotel Two Lounge Tee', category: 'Streetwear', nonSellable: true },
      petAccessory: { id: 'acc_hotel_two_toy', name: 'Hotel Two Velvet Bell & Rope Toy', slot: 'accessory', nonSellable: true },
      drinks: [{ id: 'drink_citrus_tonic', name: 'Sparkling Citrus Tonic (+10% XP • 20m)', xpMult: 1.10, luckBonus: 0, durationMin: 20, nonSellable: true }]
    }
  },
  {
    tier: 2,
    id: 'room_deluxe',
    kind: 'ROOM',
    name: 'Deluxe Boulevard Room',
    totalKeys: 20,
    minNightsForPerks: 3,
    nightlyRate: 550,
    threeNightRate: 1550,
    weeklyRate: 3300,
    maxPets: 2,
    petXpBonusPct: 15,
    petLuckBonus: 0,
    eventDiscountPct: 10,
    transitDiscountPct: 50,
    dailyPerkLabel: '1x Chef Bistro Meal or Craft Drink (+15% Skill XP)',
    dailyXpGain: 85,
    furnitureSpec: 'Designer King Canopy Bed, Quilted Leather Loveseat, Quartz Wet Bar & Deep Soaking Tub',
    tvSpec: '65" 4K QLED Frame TV + Dolby Surround Soundbar',
    vipCasinoIncluded: false,
    giftBag: {
      name: 'Boulevard Silk Gift Box (Non-Sellable)',
      outfit: { id: 'fit_hotel_two_track', name: 'Hotel Two Velvet Resort Jacket', category: 'Resort', nonSellable: true },
      petAccessory: { id: 'acc_hotel_two_bandana', name: 'Embroidered Hotel Two Silk Bandana', slot: 'collar', nonSellable: true },
      drinks: [
        { id: 'drink_craft_espresso', name: 'Craft Espresso Elixir (+15% XP • 30m)', xpMult: 1.15, luckBonus: 0, durationMin: 30, nonSellable: true },
        { id: 'drink_craft_espresso', name: 'Craft Espresso Elixir (+15% XP • 30m)', xpMult: 1.15, luckBonus: 0, durationMin: 30, nonSellable: true }
      ]
    }
  },
  {
    tier: 3,
    id: 'suite_junior',
    kind: 'SUITE',
    name: 'Junior Atrium Suite (Small Suite)',
    totalKeys: 5,
    minNightsForPerks: 3,
    nightlyRate: 1100,
    threeNightRate: 3100,
    weeklyRate: 6600,
    maxPets: 2,
    petXpBonusPct: 20,
    petLuckBonus: 1,
    eventDiscountPct: 10,
    transitDiscountPct: 50,
    dailyPerkLabel: '1x Gourmet Atrium Platter (+20% Skill XP + 1% Pet Luck)',
    dailyXpGain: 130,
    furnitureSpec: 'Separate Parlor & Custom King Bedroom, Designer Sectional, Marble Dining Table & Walk-In Closet',
    tvSpec: 'Dual 75" 8K OLED TVs + In-Suite ZIMU Tabletop Console',
    vipCasinoIncluded: false,
    giftBag: {
      name: 'Atrium VIP Curated Case (Non-Sellable)',
      outfit: { id: 'fit_hotel_two_bomber', name: 'Hotel Two Satin Bomber & Tinted Shades', category: 'Designer', nonSellable: true },
      petAccessory: { id: 'acc_hotel_two_collar', name: 'Quilted Velvet Collar & Gold Tag', slot: 'collar', nonSellable: true },
      drinks: [
        { id: 'drink_golden_nectar', name: 'Golden Nectar Reserve (+20% XP & +1% Luck • 45m)', xpMult: 1.20, luckBonus: 1, durationMin: 45, nonSellable: true },
        { id: 'drink_golden_nectar', name: 'Golden Nectar Reserve (+20% XP & +1% Luck • 45m)', xpMult: 1.20, luckBonus: 1, durationMin: 45, nonSellable: true }
      ]
    }
  },
  {
    tier: 4,
    id: 'suite_executive',
    kind: 'SUITE',
    name: 'Executive Skyline Suite (Large Suite)',
    totalKeys: 3,
    minNightsForPerks: 3,
    nightlyRate: 2000,
    threeNightRate: 5700,
    weeklyRate: 12000,
    maxPets: 2,
    petXpBonusPct: 25,
    petLuckBonus: 2,
    eventDiscountPct: 10,
    transitDiscountPct: 50,
    dailyPerkLabel: '1x VIP Skyline Feast (+25% Skill XP + Crown Vault VIP Access)',
    dailyXpGain: 190,
    furnitureSpec: 'Wrap-Around Skyline Glass Corner Suite, Bespoke Velvet Dining Room, Full Cocktail Bar & Spa Steam Bath',
    tvSpec: '85" 8K MicroLED Wall TV + Dolby Atmos Theater & Balcony Hot Tub',
    vipCasinoIncluded: true,
    giftBag: {
      name: 'Skyline Executive Trunk (Non-Sellable)',
      outfit: { id: 'fit_hotel_two_blazer', name: 'Tailored Emerald Silk Blazer Set', category: 'Formal', nonSellable: true },
      petAccessory: { id: 'acc_hotel_two_harness', name: '24K Gold-Trimmed Suite Harness', slot: 'harness', nonSellable: true },
      drinks: [
        { id: 'drink_skyline_reserve', name: 'Reserve Skyline Cocktail (+25% XP & +2% Luck • 60m)', xpMult: 1.25, luckBonus: 2, durationMin: 60, nonSellable: true },
        { id: 'drink_skyline_reserve', name: 'Reserve Skyline Cocktail (+25% XP & +2% Luck • 60m)', xpMult: 1.25, luckBonus: 2, durationMin: 60, nonSellable: true },
        { id: 'drink_skyline_reserve', name: 'Reserve Skyline Cocktail (+25% XP & +2% Luck • 60m)', xpMult: 1.25, luckBonus: 2, durationMin: 60, nonSellable: true }
      ]
    }
  },
  {
    tier: 5,
    id: 'suite_master',
    kind: 'SUITE',
    name: 'Crown Vault Master Penthouse (Master Suite)',
    totalKeys: 2,
    minNightsForPerks: 3,
    nightlyRate: 3200,
    threeNightRate: 9000,
    weeklyRate: 19200,
    maxPets: 2,
    petXpBonusPct: 35,
    petLuckBonus: 3,
    eventDiscountPct: 15,
    transitDiscountPct: 50,
    dailyPerkLabel: '1x Master Sovereign Tasting (+35% XP + 2% Luck + Crown Vault VIP)',
    dailyXpGain: 280,
    furnitureSpec: 'Two-Story Calacatta Marble Penthouse, Grand Piano Lounge, Chef Kitchen, Walk-In Vault Closet & Heated Infinity Terrace',
    tvSpec: '110" Cinema MicroLED Wall + 3x 75" 8K TVs & Private Crown Vault Elevator',
    vipCasinoIncluded: true,
    giftBag: {
      name: 'Sovereign Crown Vault Chest (Non-Sellable)',
      outfit: { id: 'fit_hotel_two_gala', name: 'Bespoke Crown Vault Sovereign Gala Suit', category: 'Collector', nonSellable: true },
      petAccessory: { id: 'acc_hotel_two_crown', name: 'Diamond Sovereign Pet Crown & Halo Charm', slot: 'accessory', nonSellable: true },
      drinks: [
        { id: 'drink_sovereign_elixir', name: 'Crown Vault Sovereign Elixir (+35% XP & +3% Luck • 60m)', xpMult: 1.35, luckBonus: 3, durationMin: 60, nonSellable: true },
        { id: 'drink_sovereign_elixir', name: 'Crown Vault Sovereign Elixir (+35% XP & +3% Luck • 60m)', xpMult: 1.35, luckBonus: 3, durationMin: 60, nonSellable: true },
        { id: 'drink_sovereign_elixir', name: 'Crown Vault Sovereign Elixir (+35% XP & +3% Luck • 60m)', xpMult: 1.35, luckBonus: 3, durationMin: 60, nonSellable: true },
        { id: 'drink_sovereign_elixir', name: 'Crown Vault Sovereign Elixir (+35% XP & +3% Luck • 60m)', xpMult: 1.35, luckBonus: 3, durationMin: 60, nonSellable: true }
      ]
    }
  }
];
export class CasinoHubUI {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
    this._ensureCasinoAndHotelState();
    this.roomTier = 'MAIN'; // 'MAIN' | 'VIP'
    this.bj = null;
    this.threeCard = null;
    this.derbyTimer = null;
  }

  _ensureCasinoAndHotelState() {
    const todayEst = DailyResetManager?.getEstDateKey
      ? DailyResetManager.getEstDateKey(0)
      : new Date().toLocaleDateString('en-US', { timeZone: 'America/New_York' });

    this.state.casinoStats = this.state.casinoStats || {
      handsPlayed: 0,
      lifetimeNetProfit: 0,
      biggestWin: 0,
      jackpotsHit: 0,
      dailyDateEST: todayEst,
      dailyNetProfit: 0
    };

    if (this.state.casinoStats.dailyDateEST !== todayEst) {
      this.state.casinoStats.dailyDateEST = todayEst;
      this.state.casinoStats.dailyNetProfit = 0;
    }

    this.state.hotelTwo = this.state.hotelTwo || {
      occupiedByTier: {
        room_standard: 12,
        room_deluxe: 8,
        suite_junior: 2,
        suite_executive: 1,
        suite_master: 0
      },
      activeStay: null,
      lastGiftBagClaimedAt: 0,
      totalWeeklyStays: 0,
      nonSellableBagItems: [],
      consumableDrinks: []
    };

    const stay = this.state.hotelTwo.activeStay;
    if (stay && Date.now() >= stay.checkOutAt && !stay.readyForCheckout) {
      stay.readyForCheckout = true;
    }
  }

  _clearDerbyTimer() {
    if (this.derbyTimer) {
      clearInterval(this.derbyTimer);
      this.derbyTimer = null;
    }
  }

  _getActiveHotelStayAndSpec() {
    this._ensureCasinoAndHotelState();
    const stay = this.state.hotelTwo.activeStay;
    if (!stay) return { stay: null, spec: null, fullPerksUnlocked: false, tier1Day1Active: false };

    const spec = HOTEL_TWO_TIERS.find((t) => t.id === stay.tierId) || null;
    if (!spec) return { stay, spec: null, fullPerksUnlocked: false, tier1Day1Active: false };

    const fullPerksUnlocked = stay.nightsBooked >= spec.minNightsForPerks;
    const withinFirst24h = (Date.now() - stay.checkedInAt) < DAY_MS;
    const tier1Day1Active = spec.tier === 1 && withinFirst24h;

    return { stay, spec, fullPerksUnlocked, tier1Day1Active };
  }

  // External hooks for Transit, Events, and Pets
  getHotelTransitMultiplier() {
    const { spec, fullPerksUnlocked } = this._getActiveHotelStayAndSpec();
    return fullPerksUnlocked && spec ? (1 - spec.transitDiscountPct / 100) : 1.0;
  }

  getHotelEventMultiplier() {
    const { spec, fullPerksUnlocked } = this._getActiveHotelStayAndSpec();
    return fullPerksUnlocked && spec ? (1 - spec.eventDiscountPct / 100) : 1.0;
  }

  getHotelPetPerks() {
    const { spec, fullPerksUnlocked } = this._getActiveHotelStayAndSpec();
    if (!fullPerksUnlocked || !spec) return { active: false, maxPets: 0, xpBonusPct: 0, luckBonus: 0 };
    return {
      active: true,
      maxPets: spec.maxPets,
      xpBonusPct: spec.petXpBonusPct,
      luckBonus: spec.petLuckBonus
    };
  }

  _getSwaggerLevel() {
    const entry = this.state.skills?.swagger;
    const xp = typeof entry === 'object' ? (entry.xp || 0) : (Number(entry) || 0);
    return SkillsManager.levelFromXp(xp);
  }

  _hasVipAccess() {
    this._ensureCasinoAndHotelState();
    if (this.state.casinoStats.dailyNetProfit >= DAILY_NET_PROFIT_CAP) return false;
    const swaggerLv = this._getSwaggerLevel();
    const activeCard = BankingAndCreditEngine?.getActiveCard?.(this.state);
    const hasBlackCard = activeCard?.id === 'card_twooh_black' || Boolean(activeCard?.vipVaultAccess);
    const { spec, fullPerksUnlocked } = this._getActiveHotelStayAndSpec();
    return swaggerLv >= 25 || hasBlackCard || Boolean(fullPerksUnlocked && spec?.vipCasinoIncluded);
  }

  _getActiveRoomLimits() {
    this._ensureCasinoAndHotelState();
    const cappedToday = this.state.casinoStats.dailyNetProfit >= DAILY_NET_PROFIT_CAP;
    if (cappedToday || this.roomTier !== 'VIP' || !this._hasVipAccess()) {
      return {
        tier: 'MAIN',
        label: 'Main Floor',
        minBet: 10,
        maxBet: 500,
        slotsMax: 50,
        wheelMax: 250,
        rouletteStraightMax: 100,
        threeCardAnteMax: 250,
        pairPlusMax: 100,
        maxPayout: 12500
      };
    }

    const swaggerLv = this._getSwaggerLevel();
    const vipMax = swaggerLv >= 75 ? 5000 : 2500;
    return {
      tier: 'VIP',
      label: 'Crown Vault VIP',
      minBet: 100,
      maxBet: vipMax,
      slotsMax: 250,
      wheelMax: 1000,
      rouletteStraightMax: 500,
      threeCardAnteMax: 1250,
      pairPlusMax: 500,
      maxPayout: 100000
    };
  }

  _getSpecialDayLuckBonus() {
    if (!this.state.specialCasinoDay) return 0;
    const now = Date.now();
    const activeBuffs = (this.state.activeBuffs || []).filter((b) => b && b.expiresAt > now);
    const rawLuck = activeBuffs.reduce((sum, b) => sum + (b.luckPercent || 0), 0);
    return Math.min(5, Math.max(0, rawLuck));
  }

  _canWager(bet, customMin = null, customMax = null) {
    const lim = this._getActiveRoomLimits();
    const min = customMin ?? lim.minBet;
    const max = customMax ?? lim.maxBet;

    if (bet < min || bet > max) {
      this.h.addToast(`🎰 ${lim.label} limits for this table are $${min.toLocaleString()} – $${max.toLocaleString()}!`, '#F59E0B');
      return false;
    }
    if ((this.state.cash || 0) < bet) {
      this.h.addToast(`💵 Wallet Cash only — need $${bet.toLocaleString()} to place this bet!`, '#F59E0B');
      return false;
    }
    return true;
  }

  _recordOutcome(gameName, wager, rawPayout, isJackpot = false) {
    this._ensureCasinoAndHotelState();
    const lim = this._getActiveRoomLimits();
    const payout = Math.min(lim.maxPayout, Math.max(0, Math.round(rawPayout)));
    const net = payout - wager;

    this.state.casinoStats.handsPlayed += 1;
    this.state.casinoStats.lifetimeNetProfit += net;
    this.state.casinoStats.dailyNetProfit += net;
    if (isJackpot) this.state.casinoStats.jackpotsHit += 1;
    if (payout > this.state.casinoStats.biggestWin) {
      this.state.casinoStats.biggestWin = payout;
    }

    if (payout > 0) {
      this.h.logTx(`Chroma Club (${gameName})`, payout);
    }

    this.h.grantSkillXp?.('focus', 15, `Chroma Club: ${gameName}`);
    if (payout >= wager * 2) {
      this.h.grantSkillXp?.('swagger', Math.min(90, Math.round(payout * 0.04)), `${gameName} Payout`);
    }

    if (this.state.casinoStats.dailyNetProfit >= DAILY_NET_PROFIT_CAP && this.roomTier === 'VIP') {
      this.roomTier = 'MAIN';
      this.h.addToast('🎩 Pit Boss Notice: $150,000 daily net-win limit reached! Crown Vault VIP reopens at Midnight EST.', '#F59E0B');
    }

    window.saveState?.();
    return payout;
  }

  setRoomTier(tier) {
    if (tier === 'VIP') {
      if (this.state.casinoStats.dailyNetProfit >= DAILY_NET_PROFIT_CAP) {
        return this.h.addToast('🎩 Crown Vault VIP paused until Midnight EST ($150,000 daily net-win cap reached).', '#F59E0B');
      }
      if (!this._hasVipAccess()) {
        return this.h.addToast('🔒 Crown Vault VIP requires Swagger Lv. 25+, Twooh Two Black Card, or a 3+ Night Executive/Master Suite at Hotel Two!', '#F59E0B');
      }
    }
    this.roomTier = tier;
    this.openCasinoHub();
  }
    // ==================== 2.5D VISUAL TABLE & ASSET RENDERERS ====================
  _wrap25DTable(feltTheme, headerBadge, innerHtml) {
    const palettes = {
      EMERALD: { top: '#064e3b', mid: '#047857', bot: '#022c22', rail: '#b45309', trim: '#fbbf24' },
      CRIMSON: { top: '#4c0519', mid: '#881337', bot: '#1f040d', rail: '#b45309', trim: '#f59e0b' },
      ROYAL:   { top: '#1e1b4b', mid: '#312e81', bot: '#0f0d29', rail: '#6d28d9', trim: '#38bdf8' },
      TURF:    { top: '#14532d', mid: '#166534', bot: '#451a03', rail: '#92400e', trim: '#facc15' }
    };
    const p = palettes[feltTheme] || palettes.EMERALD;

    return `
      <div style="perspective:920px; margin-bottom:10px;">
        <div style="
          background: radial-gradient(ellipse at 50% 25%, ${p.mid} 0%, ${p.top} 58%, ${p.bot} 100%);
          border: 4px solid ${p.rail};
          box-shadow: inset 0 0 34px rgba(0,0,0,0.78), inset 0 2px 0 rgba(255,255,255,0.18), 0 12px 24px rgba(0,0,0,0.65);
          border-radius: 22px;
          padding: 14px 14px 16px;
          position: relative;
          overflow: hidden;
        ">
          <div style="
            position:absolute; inset:6px; border:1.5px solid ${p.trim}55;
            border-radius:16px; pointer-events:none;
          "></div>
          <div style="text-align:center; margin-bottom:8px;">
            <span style="
              display:inline-block; padding:2px 12px; border-radius:999px;
              background:rgba(9,13,22,0.72); border:1px solid ${p.trim}88;
              color:${p.trim}; font-size:9.5px; font-weight:800; letter-spacing:0.12em; text-transform:uppercase;
            ">${headerBadge}</span>
          </div>
          ${innerHtml}
        </div>
      </div>
    `;
  }

  _render25DCardHand(cards, hideSecond = false, selectable = false, heldFlags = null) {
    return `
      <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin:6px 0;">
        ${cards.map((c, idx) => {
          const isHidden = hideSecond && idx === 1;
          const isRed = c.s === '♥' || c.s === '♦';
          const isHeld = selectable && heldFlags && heldFlags[idx];
          const tilt = (idx - (cards.length - 1) / 2) * 3.2;

          if (isHidden) {
            return `
              <div style="
                width:54px; height:76px; border-radius:8px;
                background: repeating-linear-gradient(45deg, #1e1b4b, #1e1b4b 5px, #312e81 5px, #312e81 10px);
                border:2px solid #f59e0b; box-shadow: 0 6px 12px rgba(0,0,0,0.65);
                transform: rotate(${tilt}deg); display:flex; align-items:center; justify-content:center;
              ">
                <div style="width:36px; height:58px; border:1px solid #fbbf2488; border-radius:5px; display:flex; align-items:center; justify-content:center; color:#fbbf24; font-size:14px;">✦</div>
              </div>
            `;
          }

          return `
            <div ${selectable ? `onclick="window._vpToggleHold(${idx})"` : ''} style="
              width:54px; height:76px; border-radius:8px; position:relative;
              background: linear-gradient(155deg, #ffffff 0%, #f1f5f9 75%, #cbd5e1 100%);
              border: 2px solid ${isHeld ? '#10b981' : '#94a3b8'};
              box-shadow: ${isHeld ? '0 0 14px #10b981, 0 8px 14px rgba(0,0,0,0.7)' : '0 6px 12px rgba(0,0,0,0.65)'};
              color: ${isRed ? '#dc2626' : '#0f172a'};
              transform: translateY(${isHeld ? '-6px' : '0px'}) rotate(${tilt}deg);
              transition: transform 0.15s ease;
              cursor: ${selectable ? 'pointer' : 'default'};
              user-select: none;
            ">
              <div style="position:absolute; top:3px; left:5px; font-size:11px; font-weight:900; line-height:1;">
                ${c.r}<br/><span style="font-size:10px;">${c.s}</span>
              </div>
              <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-size:22px;">
                ${c.s}
              </div>
              <div style="position:absolute; bottom:3px; right:5px; font-size:11px; font-weight:900; line-height:1; transform:rotate(180deg);">
                ${c.r}<br/><span style="font-size:10px;">${c.s}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  _render25DDie(val, accent = '#f8fafc') {
    const pipMap = {
      1: new Array(4),
      2: new Array(0, 8),
      3: new Array(0, 4, 8),
      4: new Array(0, 2, 6, 8),
      5: new Array(0, 2, 4, 6, 8),
      6: new Array(0, 2, 3, 5, 6, 8)
    };
    const active = pipMap[val] || new Array(4);
    const cells = Array.from({ length: 9 }, (_, i) => `
      <div style="display:flex; align-items:center; justify-content:center;">
        ${active.includes(i)
          ? `<span style="width:7px; height:7px; border-radius:50%; background:${val === 1 || val === 6 ? '#dc2626' : '#0f172a'}; box-shadow:inset 0 1px 1px rgba(0,0,0,0.6);"></span>`
          : ''}
      </div>
    `).join('');

    return `
      <div style="
        width:44px; height:44px; border-radius:10px; padding:5px;
        background: linear-gradient(145deg, ${accent} 0%, #e2e8f0 70%, #94a3b8 100%);
        border: 1.5px solid #cbd5e1;
        box-shadow: 0 5px 0 #64748b, 0 9px 14px rgba(0,0,0,0.65);
        display:grid; grid-template-columns:repeat(3,1fr); grid-template-rows:repeat(3,1fr);
      ">${cells}</div>
    `;
  }

    // ==================== 2.5D INTERIOR CASINO FLOOR MAP ====================
  openCasinoHub() {
    this._clearDerbyTimer();
    this._ensureCasinoAndHotelState();
    const st = this.state.casinoStats;
    const lim = this._getActiveRoomLimits();
    const vipUnlocked = this._hasVipAccess();
    const luckActive = this._getSpecialDayLuckBonus();
    const { spec: activeHotel } = this._getActiveHotelStayAndSpec();

    const floorMapHtml = `
      <div style="perspective:960px; margin-bottom:10px;">
        <div style="
          background: radial-gradient(ellipse at 50% 15%, #3b1338 0%, #1d0b24 62%, #090510 100%);
          border: 3px solid ${lim.tier === 'VIP' ? '#F59E0B' : '#a855f7'};
          border-radius: 18px;
          padding: 14px;
          box-shadow: inset 0 0 38px rgba(0,0,0,0.85), 0 12px 26px rgba(0,0,0,0.7);
          position: relative;
        ">
          <!-- Back Wall: Turf Derby Raceboard & Hotel Two Elevator -->
          <div style="display:grid; grid-template-columns:1.4fr 1fr; gap:8px; margin-bottom:10px;">
            <div onclick="window.casinoUI.openTurfDerby()" style="
              cursor:pointer; background:linear-gradient(180deg, #14532d 0%, #052e16 100%);
              border:2px solid #facc15; border-radius:11px; padding:9px 11px;
              box-shadow: 0 6px 14px rgba(0,0,0,0.6);
            ">
              <div style="font-size:9.5px; color:#fde047; font-weight:800; letter-spacing:0.08em;">📺 WALL TRACK SCREEN</div>
              <div style="font-size:13px; font-weight:900; color:#fff; margin-top:2px;">🏇 Turf Derby (8-Horse Track)</div>
              <div style="font-size:10px; color:#bbf7d0;">Win • Place • Show (1st–3rd Podium)</div>
            </div>

            <div onclick="window.casinoUI.openHotelLobby()" style="
              cursor:pointer; background:linear-gradient(180deg, #311042 0%, #1e1b4b 100%);
              border:2px solid #c084fc; border-radius:11px; padding:9px 11px;
              box-shadow: 0 6px 14px rgba(0,0,0,0.6);
            ">
              <div style="font-size:9.5px; color:#e9d5ff; font-weight:800; letter-spacing:0.08em;">🛗 GOLD ELEVATOR</div>
              <div style="font-size:13px; font-weight:900; color:#fff; margin-top:2px;">🏨 Hotel Two Lobby</div>
              <div style="font-size:10px; color:#d8b4fe;">${activeHotel ? activeHotel.name : '50 Rooms • 10 Suites'}</div>
            </div>
          </div>

          <!-- Center Floor: 2.5D Angled Felt Tables & Fortune Wheel -->
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin-bottom:10px;">
            <div onclick="window.casinoUI.openBlackjack()" style="
              cursor:pointer; text-align:center; padding:10px 6px; border-radius:14px;
              background:radial-gradient(ellipse at top, #047857 0%, #022c22 100%);
              border:2.5px solid #d97706; box-shadow:0 7px 0 #78350f, 0 10px 16px rgba(0,0,0,0.7);
            ">
              <div style="font-size:20px;">🃏</div>
              <div style="font-size:11px; font-weight:800; color:#fff; margin-top:2px;">High-Stakes 21</div>
              <div style="font-size:9.5px; color:#a7f3d0;">Blackjack (6:5)</div>
            </div>

            <div onclick="window.casinoUI.openFortuneWheel()" style="
              cursor:pointer; text-align:center; padding:10px 6px; border-radius:14px;
              background:radial-gradient(ellipse at top, #4338ca 0%, #1e1b4b 100%);
              border:2.5px solid #ec4899; box-shadow:0 7px 0 #831843, 0 10px 16px rgba(0,0,0,0.7);
            ">
              <div style="font-size:20px;">🎡</div>
              <div style="font-size:11px; font-weight:800; color:#fff; margin-top:2px;">Fortune Wheel</div>
              <div style="font-size:9.5px; color:#fbcfe8;">54-Peg Big Six</div>
            </div>

            <div onclick="window.casinoUI.openThreeCardPoker()" style="
              cursor:pointer; text-align:center; padding:10px 6px; border-radius:14px;
              background:radial-gradient(ellipse at top, #047857 0%, #022c22 100%);
              border:2.5px solid #d97706; box-shadow:0 7px 0 #78350f, 0 10px 16px rgba(0,0,0,0.7);
            ">
              <div style="font-size:20px;">♠️</div>
              <div style="font-size:11px; font-weight:800; color:#fff; margin-top:2px;">3-Card Poker</div>
              <div style="font-size:9.5px; color:#a7f3d0;">Ante + Pair Plus</div>
            </div>
          </div>

          <!-- Front Pit: Roulette Wheel, High-Low Dice Pit & Neon Slots Bank -->
                    <!-- Dedicated Upper Mezzanine: Luxury Sports Bar & Sportsbook -->
          <div onclick="window.casinoUI.openSportsbookLounge()" style="
            cursor:pointer; margin-top:8px; padding:9px 12px; border-radius:12px;
            background:linear-gradient(90deg, #451a03 0%, #78350f 50%, #451a03 100%);
            border:2px solid #fbbf24; box-shadow:0 6px 14px rgba(0,0,0,0.65);
            display:flex; justify-content:space-between; align-items:center;
          ">
            <div>
              <div style="font-size:9.5px; color:#fde68a; font-weight:800; letter-spacing:0.08em;">🍸 DEDICATED MEZZANINE FLOOR</div>
              <div style="font-size:12.5px; font-weight:900; color:#fff;">🏈 Chroma Sportsbook &amp; Luxury Sports Bar</div>
            </div>
            <span style="font-size:10.5px; color:#fbbf24; font-weight:800;">Simulated Matches →</span>
          </div>

          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
            <div onclick="window.casinoUI.openRoulette()" style="
              cursor:pointer; text-align:center; padding:10px 6px; border-radius:14px;
              background:radial-gradient(ellipse at top, #9f1239 0%, #4c0519 100%);
              border:2.5px solid #f59e0b; box-shadow:0 7px 0 #78350f, 0 10px 16px rgba(0,0,0,0.7);
            ">
              <div style="font-size:20px;">🔴</div>
              <div style="font-size:11px; font-weight:800; color:#fff; margin-top:2px;">0/00 Wheel</div>
              <div style="font-size:9.5px; color:#fecdd3;">Roulette Table</div>
            </div>

            <div onclick="window.casinoUI.openHighLowDice()" style="
              cursor:pointer; text-align:center; padding:10px 6px; border-radius:14px;
              background:radial-gradient(ellipse at top, #0369a1 0%, #0c4a6e 100%);
              border:2.5px solid #38bdf8; box-shadow:0 7px 0 #075985, 0 10px 16px rgba(0,0,0,0.7);
            ">
              <div style="font-size:20px;">🎲</div>
              <div style="font-size:11px; font-weight:800; color:#fff; margin-top:2px;">High-Low Dice</div>
              <div style="font-size:9.5px; color:#bae6fd;">House &amp; PvP Pit</div>
            </div>

            <div onclick="window.casinoUI.openSlots()" style="
              cursor:pointer; text-align:center; padding:10px 6px; border-radius:14px;
              background:radial-gradient(ellipse at top, #b45309 0%, #451a03 100%);
              border:2.5px solid #fbbf24; box-shadow:0 7px 0 #78350f, 0 10px 16px rgba(0,0,0,0.7);
            ">
              <div style="font-size:20px;">🎰</div>
              <div style="font-size:11px; font-weight:800; color:#fff; margin-top:2px;">Neon Slots</div>
              <div style="font-size:9.5px; color:#fde68a;">25x Crown Reels</div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.h.openModal('🎰 The Chroma Club Casino & Hotel Two (2.5D Interior)', `
      <div class="card" style="cursor:default; border-color:${lim.tier === 'VIP' ? '#F59E0B' : '#38BDF8'}; margin-bottom:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; font-size:11px;">
          <span>Wallet: <strong class="emerald">$${(this.state.cash || 0).toLocaleString()}</strong> • Room: <strong class="gold">${lim.label} ($${lim.minBet}–$${lim.maxBet.toLocaleString()})</strong></span>
          <span>Today Net: <strong class="${st.dailyNetProfit >= 0 ? 'emerald' : 'gold'}">${st.dailyNetProfit >= 0 ? '+' : ''}$${st.dailyNetProfit.toLocaleString()}</strong> / $150k</span>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px; align-items:center;">
          <button class="btn ${lim.tier === 'MAIN' ? 'active' : ''}" onclick="window.casinoUI.setRoomTier('MAIN')">🎲 Main Floor ($10–$500)</button>
          <button class="btn ${lim.tier === 'VIP' ? 'active' : ''}" style="border-color:#F59E0B;" onclick="window.casinoUI.setRoomTier('VIP')">
            ${vipUnlocked ? '👑 Crown Vault VIP ($100–$2,500+)' : '🔒 Crown Vault VIP'}
          </button>
          <span style="font-size:10px; color:#94a3b8; margin-left:auto;">
            ${luckActive > 0 ? `✨ Special Casino Day (+${luckActive}% Luck)` : 'Tap any 2.5D table or elevator below'}
          </span>
        </div>
      </div>
      ${floorMapHtml}
    `);
  }


  // ==================== HOTEL TWO (50 ROOMS & 10 SUITES) ====================
  bookHotelStay(tierId, nights = 3, useCreditCard = false) {
    this._ensureCasinoAndHotelState();
    const hotel = this.state.hotelTwo;
    if (hotel.activeStay) {
      return this.h.addToast('🏨 You already have an active stay at Hotel Two! Check out first.', '#F59E0B');
    }

    const spec = HOTEL_TWO_TIERS.find((t) => t.id === tierId);
    if (!spec) return;

    const occupied = hotel.occupiedByTier[spec.id] || 0;
    if (occupied >= spec.totalKeys) {
      return this.h.addToast(`🏨 All ${spec.totalKeys} ${spec.name} keys are currently booked!`, '#F59E0B');
    }

    const totalCost = nights === 7 ? spec.weeklyRate : (nights === 3 ? spec.threeNightRate : spec.nightlyRate * nights);
    if (useCreditCard && BankingAndCreditEngine?.chargeCreditCard) {
      const res = BankingAndCreditEngine.chargeCreditCard(
        this.state,
        totalCost,
        `Hotel Two (${spec.name} • ${nights}n)`,
        'residence'
      );
      if (!res.ok) return this.h.addToast(`💳 ${res.reason}`, '#F59E0B');
    } else {
      if ((this.state.cash || 0) < totalCost) {
        return this.h.addToast(`💵 Need $${totalCost.toLocaleString()} Wallet Cash for ${nights} nights in ${spec.name}!`, '#F59E0B');
      }
      this.h.logTx(`Hotel Two (${spec.name} • ${nights}n)`, -totalCost);
    }

    hotel.occupiedByTier[spec.id] = occupied + 1;
    const now = Date.now();
    const fullPerksUnlocked = nights >= spec.minNightsForPerks;
    const qualifiesForGiftBag = nights >= 7;

    hotel.activeStay = {
      tierId: spec.id,
      nightsBooked: nights,
      fullPerksUnlocked,
      qualifiesForGiftBag,
      checkedInAt: now,
      checkOutAt: now + nights * DAY_MS,
      lastDailyPerkDateEST: '',
      lastGymWorkoutDateEST: '',
      gymUsedCount: 0,
      assignedPetIds: []
    };

    const statusMsg = qualifiesForGiftBag
      ? '✨ All Room Perks ACTIVE + Checkout Welcome Gift Bag unlocked at end of week!'
      : (fullPerksUnlocked
        ? '✨ All Room Perks ACTIVE (50% Transit, Pet Perk, Gym & Daily Drink/Meal)!'
        : '✨ Includes 1-Day Free Gym + Daily Drink Buff (Book 3+ nights for 50% Transit & Pet Perk)!');

    this.h.addToast(`🏨 Checked into <strong>${spec.name}</strong> (${nights} night${nights > 1 ? 's' : ''})! ${statusMsg}`, '#10B981');
    window.saveState?.();
    this.openHotelLobby();
  }
  claimDailyHotelPerk() {
    this._ensureCasinoAndHotelState();
    const { stay, spec, fullPerksUnlocked, tier1Day1Active } = this._getActiveHotelStayAndSpec();
    if (!stay || !spec) return;

    const canClaimDaily = fullPerksUnlocked || tier1Day1Active;
    if (!canClaimDaily) {
      return this.h.addToast(`🔒 ${spec.name} requires a ${spec.minNightsForPerks}-night minimum stay for ongoing daily buffs!`, '#F59E0B');
    }

    const todayEst = DailyResetManager?.getEstDateKey
      ? DailyResetManager.getEstDateKey(0)
      : new Date().toLocaleDateString('en-US', { timeZone: 'America/New_York' });

    if (stay.lastDailyPerkDateEST === todayEst) {
      return this.h.addToast('🍽️ Already claimed today’s complimentary meal/drink buff! Resets at Midnight EST.', '#F59E0B');
    }

    stay.lastDailyPerkDateEST = todayEst;
    this.h.grantSkillXp?.('stamina', spec.dailyXpGain, `Hotel Two Perk: ${spec.name}`);
    this.h.grantSkillXp?.('focus', spec.dailyXpGain, `Hotel Two Perk: ${spec.name}`);
    this.h.addToast(`🥂 Enjoyed <strong>${spec.dailyPerkLabel}</strong> (+${spec.dailyXpGain} Stamina &amp; Focus XP)!`, '#10B981');
    window.saveState?.();
    this.openHotelLobby();
  }

  useHotelFreeGym() {
    this._ensureCasinoAndHotelState();
    const { stay, spec, fullPerksUnlocked, tier1Day1Active } = this._getActiveHotelStayAndSpec();
    if (!stay || !spec) return;

    const canUseGym = fullPerksUnlocked || (tier1Day1Active && (stay.gymUsedCount || 0) < 1);
    if (!canUseGym) {
      return this.h.addToast(`🔒 ${spec.name} includes 1 free gym day on short stays (book 3+ nights for daily access)!`, '#F59E0B');
    }

    const todayEst = DailyResetManager?.getEstDateKey
      ? DailyResetManager.getEstDateKey(0)
      : new Date().toLocaleDateString('en-US', { timeZone: 'America/New_York' });

    if (stay.lastGymWorkoutDateEST === todayEst) {
      return this.h.addToast('🏋️ You already completed your free daily Hotel Two Fitness Gym session today!', '#F59E0B');
    }

    stay.lastGymWorkoutDateEST = todayEst;
    stay.gymUsedCount = (stay.gymUsedCount || 0) + 1;
    const gymXp = 60 + spec.tier * 25;
    this.h.grantSkillXp?.('stamina', gymXp, 'Hotel Two Fitness Gym');
    this.h.grantSkillXp?.('strength', gymXp, 'Hotel Two Fitness Gym');
    this.h.addToast(`🏋️ Free Hotel Two Gym Workout complete (+${gymXp} Stamina &amp; +${gymXp} Strength XP)!`, '#10B981');
    window.saveState?.();
    this.openHotelLobby();
  }
  checkoutHotelStay(forceEarlyCheckout = false) {
    this._ensureCasinoAndHotelState();
    const hotel = this.state.hotelTwo;
    const { stay, spec } = this._getActiveHotelStayAndSpec();
    if (!stay || !spec) return;

    const now = Date.now();
    const stayCompleted = now >= stay.checkOutAt;

    if (!stayCompleted && !forceEarlyCheckout) {
      return this.h.addToast('⏳ Your stay is still active! Checking out early forfeits your 7-Night Checkout Gift Bag.', '#F59E0B');
    }

    hotel.occupiedByTier[spec.id] = Math.max(0, (hotel.occupiedByTier[spec.id] || 1) - 1);
    hotel.activeStay = null;

    const canClaimMonthlyBag = (now - (hotel.lastGiftBagClaimedAt || 0)) >= GIFTBAG_COOLDOWN_MS;
    if (stayCompleted && stay.qualifiesForGiftBag && canClaimMonthlyBag) {
      hotel.lastGiftBagClaimedAt = now;
      hotel.totalWeeklyStays = (hotel.totalWeeklyStays || 0) + 1;

      const bag = spec.giftBag;
      this.state.ownedOutfitIds = this.state.ownedOutfitIds || ['fit_plaza_casual'];
      if (!this.state.ownedOutfitIds.includes(bag.outfit.id)) {
        this.state.ownedOutfitIds.push(bag.outfit.id);
      }
      hotel.nonSellableBagItems.push({ ...bag.outfit, kind: 'CLOTHING', earnedAt: now });

      this.state.ownedPetApparel = this.state.ownedPetApparel || [];
      if (!this.state.ownedPetApparel.some((a) => a.id === bag.petAccessory.id)) {
        this.state.ownedPetApparel.push({ ...bag.petAccessory });
      }
      hotel.nonSellableBagItems.push({ ...bag.petAccessory, kind: 'PET_ACCESSORY', earnedAt: now });

      for (const drk of bag.drinks) {
        hotel.consumableDrinks.push({ ...drk, uid: `drk_${now}_${Math.random()}`, nonSellable: true });
      }

      this.h.addToast(
        `🎁 <strong>Checkout Gift Bag Claimed (${bag.name})!</strong> Unlocked non-sellable <strong>${bag.outfit.name}</strong>, <strong>${bag.petAccessory.name}</strong> &amp; ${bag.drinks.length}x Drink Buffs!`,
        '#F59E0B'
      );
    } else if (stayCompleted && stay.qualifiesForGiftBag && !canClaimMonthlyBag) {
      const daysLeft = Math.ceil((GIFTBAG_COOLDOWN_MS - (now - hotel.lastGiftBagClaimedAt)) / DAY_MS);
      this.h.addToast(`🏨 Checked out of ${spec.name}. Monthly Gift Bag cooldown active (${daysLeft}d remaining).`, '#38BDF8');
    } else if (stayCompleted && !stay.qualifiesForGiftBag) {
      this.h.addToast(`🏨 Checked out of ${spec.name} (Book a 7-night week stay to earn a Checkout Gift Bag).`, '#38BDF8');
    } else {
      this.h.addToast(`🏨 Checked out early from ${spec.name} (Checkout Gift Bag requires completing a full 7-night stay).`, '#94a3b8');
    }

    window.saveState?.();
    this.openHotelLobby();
  }

  useHotelDrinkBuff(drinkUid) {
    this._ensureCasinoAndHotelState();
    const drinks = this.state.hotelTwo.consumableDrinks || [];
    const idx = drinks.findIndex((d) => d.uid === drinkUid);
    if (idx === -1) return;

    const [drink] = drinks.splice(idx, 1);
    if (drink.luckBonus > 0) {
      this.state.activeBuffs = this.state.activeBuffs || [];
      this.state.activeBuffs.push({
        source: `${drink.name} (Non-Sellable)`,
        luckPercent: drink.luckBonus,
        expiresAt: Date.now() + drink.durationMin * 60000
      });
    }
    const xpBurst = Math.round(75 * drink.xpMult);
    this.h.grantSkillXp?.('focus', xpBurst, drink.name);
    this.h.grantSkillXp?.('stamina', xpBurst, drink.name);
    this.h.addToast(`🍹 Consumed <strong>${drink.name}</strong> (+${xpBurst} Focus &amp; Stamina XP${drink.luckBonus ? ` +${drink.luckBonus}% Luck` : ''})!`, '#10B981');
    window.saveState?.();
    this.openHotelLobby();
  }
   openHotelLobby(pageIdx = 0) {
    this._ensureCasinoAndHotelState();

    // One-tap pretend sign-in gate for Hotel Two App
    if (!this._hotelSignedIn) {
      const user = this.state.playerName || 'DistrictGuest_202';
      window._hotelSignInNow = () => {
        this._hotelSignedIn = true;
        this.openHotelLobby(0);
      };
      return this.h.openModal('🏨 Hotel Two Guest Portal', `
        <div style="background:linear-gradient(160deg,#1e1b4b,#311042); border:1.5px solid #a855f7; border-radius:14px; padding:16px; text-align:center;">
          <div style="font-size:10px; font-weight:800; color:#d8b4fe; letter-spacing:0.1em;">HOTEL TWO DIGITAL KEY</div>
          <h3 style="margin:6px 0 2px; color:#fff;">Welcome to Hotel Two</h3>
          <p style="font-size:11px; color:#cbd5e1; margin-bottom:12px;">Sign in to browse suites, compare perks, and view seasonal offers.</p>
          <div style="text-align:left; background:#090d16; border:1px solid #4c1d95; border-radius:9px; padding:8px 10px; margin-bottom:8px;">
            <div style="font-size:9.5px; color:#94a3b8;">GUEST USERNAME</div>
            <div style="font-size:12.5px; font-weight:700; color:#f8fafc;">${user}</div>
          </div>
          <div style="text-align:left; background:#090d16; border:1px solid #4c1d95; border-radius:9px; padding:8px 10px; margin-bottom:12px;">
            <div style="font-size:9.5px; color:#94a3b8;">SAVED PASSKEY</div>
            <div style="font-size:12.5px; font-weight:700; color:#c084fc; letter-spacing:0.15em;">••••••••••••</div>
          </div>
          <button class="btn active" style="width:100%; padding:10px; background:#7e22ce; border-color:#c084fc;" onclick="window._hotelSignInNow()">
            🔑 Sign In as ${user}
          </button>
        </div>
      `);
    }

    const tiers = Object.values(HOTEL_TWO_TIERS);
    const totalPages = tiers.length + 2; // 5 Room Pages + Comparison Page + Special Offers Page
    const idx = ((pageIdx % totalPages) + totalPages) % totalPages;
    const { stay, spec: activeSpec } = this._getActiveHotelStayAndSpec();

       const ROOM_ART = {
      standard_room:   { grad: 'linear-gradient(135deg,#0284c7,#1e293b)', scene: '🛏️ 🪴 📺 ☕', label: 'CITY VIEW • PLUSH KING SUITE',      bullets: new Array('4K Smart TV & Plush King Bed', 'Daily Breakfast & Espresso Bar', '50% Transit Discount (3+ Nights)') },
      junior_suite:    { grad: 'linear-gradient(135deg,#2563eb,#1e1b4b)', scene: '🛋️ 📺 🛁 🥂', label: 'CORNER LOUNGE • RAINFOREST SPA',   bullets: new Array('Dual 4K TVs & Velvet Lounge Sofa', 'Rainforest Spa & Mini-Bar Access', '50% Transit + 10% Event Discount') },
      executive_suite: { grad: 'linear-gradient(135deg,#7c3aed,#311042)', scene: '👑 🖥️ 🍸 🎰', label: 'VIP FLOOR • 65" 8K THEATER WALL',  bullets: new Array('Crown Vault VIP Casino Pass', '65" 8K Wall Display & Wet Bar', '50% Transit + 10% Event Discount') },
      royal_suite:     { grad: 'linear-gradient(135deg,#d97706,#451a03)', scene: '💎 🌆 🚘 👜', label: 'SKY BALCONY • CHAUFFEUR DESK',     bullets: new Array('Private Skyline Balcony & Chauffeur', 'Crown Vault VIP + Dual 8K Screens', '7-Night Stay: Exclusive Designer Bag') },
      master_penthouse:{ grad: 'linear-gradient(135deg,#e11d48,#4c0519)', scene: '🏆 ✨ 🌇 🐾', label: '360° TOP-FLOOR PANORAMIC GLASS',   bullets: new Array('360° Top-Floor Panoramic Glass', 'Crown Vault VIP + 15% Event Discount', '7-Night Stay: Crown Jewel Bag & Pet Gear') }
    };


    let pageLabel = '';
    let contentHtml = '';

    if (idx < tiers.length) {
      const t = tiers[idx];
      const art = ROOM_ART[t.id] || ROOM_ART.standard_room;
      pageLabel = `Room ${idx + 1} of ${tiers.length} • ${t.name}`;
      contentHtml = `
        <div style="background:${art.grad}; border:2px solid #f59e0b; border-radius:14px; padding:14px; margin-bottom:10px; box-shadow:0 10px 20px rgba(0,0,0,0.6);">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:10px; font-weight:800; color:#fbbf24; background:rgba(0,0,0,0.45); padding:3px 9px; border-radius:999px;">${art.badge}</span>
            <span style="font-size:15px; font-weight:900; color:#34d399;">$${t.nightlyRate.toLocaleString()}<span style="font-size:10px; color:#cbd5e1;"> / night</span></span>
          </div>
                    <div style="margin:8px 0 6px; padding:12px 8px; border-radius:11px; background:rgba(9,13,22,0.42); border:1px solid rgba(255,255,255,0.22); text-align:center;">
            <div style="font-size:28px; letter-spacing:0.22em; filter:drop-shadow(0 3px 6px rgba(0,0,0,0.65));">${art.scene}</div>
            <div style="font-size:9.5px; font-weight:800; color:#fde68a; letter-spacing:0.1em; margin-top:4px;">${art.label}</div>
          </div>

          <h3 style="margin:8px 0 6px; color:#fff;">${t.name}</h3>
          <ul style="margin:0; padding-left:18px; font-size:11.5px; color:#f1f5f9; line-height:1.6;">
            ${art.bullets.map((b) => `<li>${b}</li>`).join('')}
          </ul>
          <div style="display:flex; gap:8px; margin-top:12px;">
            <button class="btn" style="flex:1;" onclick="window.casinoUI.bookHotelStay('${t.id}', 3)">
              Book 3 Nights ($${(t.nightlyRate * 3).toLocaleString()})
            </button>
            <button class="btn active" style="flex:1; border-color:#F59E0B;" onclick="window.casinoUI.bookHotelStay('${t.id}', 7)">
              Book 7 Nights ($${(t.nightlyRate * 7).toLocaleString()})
            </button>
          </div>
        </div>
      `;
    } else if (idx === tiers.length) {
      pageLabel = 'Suite Comparison Guide';
      contentHtml = `
        <div class="card" style="cursor:default; border-color:#38BDF8;">
          <h4 style="color:#38BDF8; margin-bottom:6px;">📊 Room &amp; Suite Comparison</h4>
          ${tiers.map((t) => `
            <div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #1e293b; font-size:11px;">
              <div>
                <strong>${t.name}</strong><br/>
                <span style="font-size:9.5px; color:#94a3b8;">${t.vipAccess ? '👑 VIP Casino Pass • ' : ''}${Math.round((1 - t.eventMult) * 100)}% Event Off • 50% Transit</span>
              </div>
              <strong class="emerald">$${t.nightlyRate.toLocaleString()}/nt</strong>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      pageLabel = 'Special Offers & VIP Packages';
      contentHtml = `
        <div class="card" style="cursor:default; border-color:#F59E0B; text-align:center; padding:18px 12px;">
          <div style="font-size:24px; margin-bottom:6px;">🎁</div>
          <h4 style="color:#fbbf24;">Hotel Two Special Offers</h4>
          <p style="font-size:11px; color:#cbd5e1; margin-top:4px;">
            Seasonal weekend packages, High-Roller comped nights, and Channel 1 Lucky Night bundles will appear here soon.
          </p>
        </div>
      `;
    }

    this.h.openModal('🏨 Hotel Two — Suites & Concierge', `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; font-size:11px;">
        <button class="btn" style="padding:4px 10px;" onclick="window.casinoUI.openHotelLobby(${idx - 1})">← Swipe Left</button>
        <strong class="gold">${pageLabel}</strong>
        <button class="btn active" style="padding:4px 10px;" onclick="window.casinoUI.openHotelLobby(${idx + 1})">Swipe Right →</button>
      </div>
      ${activeSpec ? `<div style="font-size:10.5px; color:#34d399; text-align:center; margin-bottom:6px;">✅ Active Stay: <strong>${activeSpec.name}</strong> (${stay.nightsRemaining} nights left)</div>` : ''}
      ${contentHtml}
    `);
  }


   // ==================== 1. HIGH-STAKES 21 (2.5D EMERALD FELT TABLE) ====================
  openBlackjack() {
    const lim = this._getActiveRoomLimits();
    const chips = lim.tier === 'VIP' ? new Array(100, 250, 500, 1000, 2500) : new Array(10, 25, 100, 250, 500);

    window._bjDeal = (wager) => {
      if (!this._canWager(wager)) return;
      this.h.logTx('Chroma High-Stakes 21 Bet', -wager);
      const deck = this._drawDeck();
      const player = [deck.pop(), deck.pop()];
      const dealer = [deck.pop(), deck.pop()];
      this.bj = { deck, player, dealer, bet: wager, done: false, msg: 'Hit, Stand, or Double Down?' };
      if (this._bjVal(player) === 21) return window._bjStand();
      this.openBlackjack();
    };

    window._bjHit = () => {
      if (!this.bj || this.bj.done) return;
      this.bj.player.push(this.bj.deck.pop());
      if (this._bjVal(this.bj.player) > 21) {
        this.bj.done = true;
        this.bj.msg = '💥 BUST! Dealer takes the hand.';
        this._recordOutcome('High-Stakes 21', this.bj.bet, 0);
      }
      this.openBlackjack();
    };

    window._bjDouble = () => {
      if (!this.bj || this.bj.done || this.bj.player.length !== 2) return;
      if ((this.state.cash || 0) < this.bj.bet) {
        return this.h.addToast(`💵 Need $${this.bj.bet.toLocaleString()} Wallet Cash to Double Down!`, '#F59E0B');
      }
      this.h.logTx('Chroma High-Stakes 21 Double', -this.bj.bet);
      this.bj.bet *= 2;
      this.bj.player.push(this.bj.deck.pop());
      if (this._bjVal(this.bj.player) > 21) {
        this.bj.done = true;
        this.bj.msg = '💥 BUST on Double Down!';
        this._recordOutcome('High-Stakes 21', this.bj.bet, 0);
        return this.openBlackjack();
      }
      window._bjStand();
    };

    window._bjStand = () => {
      if (!this.bj || this.bj.done) return;
      this.bj.done = true;
      while (this._bjVal(this.bj.dealer) < 17) {
        this.bj.dealer.push(this.bj.deck.pop());
      }
      const pVal = this._bjVal(this.bj.player);
      const dVal = this._bjVal(this.bj.dealer);
      let rawPay = 0;
      if (pVal === 21 && this.bj.player.length === 2 && dVal !== 21) {
        rawPay = Math.round(this.bj.bet * 2.2);
        const paid = this._recordOutcome('High-Stakes 21', this.bj.bet, rawPay);
        this.bj.msg = `👑 NATURAL 21 (6:5)! Paid +$${paid.toLocaleString()}!`;
      } else if (dVal > 21 || pVal > dVal) {
        rawPay = this.bj.bet * 2;
        const paid = this._recordOutcome('High-Stakes 21', this.bj.bet, rawPay);
        this.bj.msg = `✅ YOU WIN (${pVal} vs ${dVal})! Paid +$${paid.toLocaleString()}.`;
      } else if (pVal === dVal) {
        rawPay = this.bj.bet;
        this._recordOutcome('High-Stakes 21', this.bj.bet, rawPay);
        this.bj.msg = `🤝 PUSH (${pVal}). Wager returned.`;
      } else {
        this._recordOutcome('High-Stakes 21', this.bj.bet, 0);
        this.bj.msg = `❌ DEALER WINS (${dVal} vs ${pVal}).`;
      }
      this.openBlackjack();
    };

    const g = this.bj;
    const chipBtns = chips.filter((c) => c <= lim.maxBet).map((c) => `<button class="btn active" onclick="window._bjDeal(${c})">Deal $${c}</button>`).join('');

    const tableBody = g ? `
      <div style="text-align:center;">
        <div style="font-size:10.5px; color:#a7f3d0; font-weight:700;">DEALER HAND (${g.done ? this._bjVal(g.dealer) : '?'})</div>
        ${this._render25DCardHand(g.dealer, !g.done)}
        <div style="margin:8px auto; width:75%; border-top:1px dashed rgba(251,191,36,0.45); padding-top:6px; font-size:9.5px; color:#fde68a; letter-spacing:0.1em;">
          BLACKJACK PAYS 6 TO 5 • DEALER HITS SOFT 17
        </div>
        ${this._render25DCardHand(g.player, false)}
        <div style="font-size:11px; color:#e0f2fe; font-weight:700; margin-top:4px;">
          YOUR HAND (${this._bjVal(g.player)}) • Wager: <span style="color:#fbbf24;">$${g.bet.toLocaleString()}</span>
        </div>
        <div style="margin-top:8px; padding:6px 10px; border-radius:8px; background:rgba(9,13,22,0.78); color:#fbbf24; font-size:12px; font-weight:800;">
          ${g.msg}
        </div>
      </div>
    ` : `
      <div style="text-align:center; padding:18px 8px; color:#d1fae5;">
        <div style="font-size:13px; font-weight:800; letter-spacing:0.08em;">SELECT CHIP WAGER TO DEAL</div>
        <div style="font-size:10.5px; color:#a7f3d0; margin-top:4px;">6-Deck Shoe • Natural 21 Pays 6:5</div>
      </div>
    `;

    this.h.openModal(`🃏 High-Stakes 21 (${lim.label})`, `
      <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:11px;">
        <button class="btn" style="padding:3px 9px;" onclick="window.casinoUI.openCasinoHub()">← Casino Floor</button>
        <span>Wallet: <strong class="emerald">$${(this.state.cash || 0).toLocaleString()}</strong></span>
      </div>
      ${this._wrap25DTable('EMERALD', `2.5D HIGH-STAKES 21 • ${lim.label}`, tableBody)}
      <div style="display:flex; gap:6px; justify-content:center; flex-wrap:wrap;">
        ${!g || g.done ? chipBtns : `
          <button class="btn active" onclick="window._bjHit()">Hit</button>
          <button class="btn" onclick="window._bjStand()">Stand</button>
          ${g.player.length === 2 ? `<button class="btn" style="border-color:#F59E0B;" onclick="window._bjDouble()">Double Down</button>` : ''}
        `}
      </div>
    `);
  }
  // ==================== 2. DISTRICT DOUBLE-ZERO WHEEL (2.5D ROULETTE TABLE) ====================
  openRoulette(selectedBet = null, lastResult = 'Select an Outside or Straight-Up bet to spin!', lastPocket = '00') {
    const lim = this._getActiveRoomLimits();
    const wager = selectedBet ?? lim.minBet;
    const chips = lim.tier === 'VIP' ? new Array(100, 250, 500, 1000, 2500) : new Array(10, 25, 100, 250, 500);

    window._spinRoulette = (betType, amt) => {
      const isStraight = betType === 'ZERO' || betType.startsWith('NUM_');
      const maxAllowed = isStraight ? lim.rouletteStraightMax : lim.maxBet;
      if (!this._canWager(amt, lim.minBet, maxAllowed)) return;

      this.h.logTx(`Chroma Roulette (${betType})`, -amt);
      const pockets = ['0', '00'];
      for (let i = 1; i <= 36; i++) pockets.push(String(i));
      const landed = pockets[Math.floor(Math.random() * pockets.length)];
      const num = Number(landed);
      const isZero = landed === '0' || landed === '00';
      const isRed = !isZero && ROULETTE_REDS.has(num);

      let rawPay = 0;
      if (betType === 'RED' && isRed) rawPay = amt * 2;
      else if (betType === 'BLACK' && !isZero && !isRed) rawPay = amt * 2;
      else if (betType === 'EVEN' && !isZero && num % 2 === 0) rawPay = amt * 2;
      else if (betType === 'ODD' && !isZero && num % 2 === 1) rawPay = amt * 2;
      else if (betType === 'ZERO' && isZero) rawPay = amt * 18;
      else if (betType === 'NUM_7' && landed === '7') rawPay = amt * 36;

      const paid = this._recordOutcome('Double-Zero Wheel', amt, rawPay, isStraight && rawPay > 0);
      const colorTag = isZero ? '🟢 GREEN' : (isRed ? '🔴 RED' : '⚫ BLACK');
      const msg = paid > 0
        ? `Landed ${colorTag} <strong>${landed}</strong> — Paid <strong>+$${paid.toLocaleString()}</strong>!`
        : `Landed ${colorTag} <strong>${landed}</strong> — House clears the board.`;
      this.openRoulette(amt, msg, landed);
    };

    const chipBtns = chips.filter((c) => c <= lim.maxBet).map((c) => `
      <button class="btn ${wager === c ? 'active' : ''}" style="padding:4px 9px;" onclick="window.casinoUI.openRoulette(${c})">$${c}</button>
    `).join('');

    const straightAmt = Math.min(wager, lim.rouletteStraightMax);
    const pNum = Number(lastPocket);
    const pBg = (lastPocket === '0' || lastPocket === '00') ? '#059669' : (ROULETTE_REDS.has(pNum) ? '#dc2626' : '#0f172a');

    const wheelVisual = `
      <div style="display:flex; align-items:center; justify-content:center; gap:14px; flex-wrap:wrap;">
        <div style="
          width:86px; height:86px; border-radius:50%;
          background: conic-gradient(#059669 0deg 18deg, #dc2626 18deg 54deg, #0f172a 54deg 90deg, #dc2626 90deg 126deg, #0f172a 126deg 162deg, #059669 162deg 180deg, #dc2626 180deg 216deg, #0f172a 216deg 252deg, #dc2626 252deg 288deg, #0f172a 288deg 324deg, #dc2626 324deg 360deg);
          border: 4px solid #f59e0b;
          box-shadow: 0 8px 18px rgba(0,0,0,0.75), inset 0 0 12px rgba(0,0,0,0.8);
          display:flex; align-items:center; justify-content:center;
        ">
          <div style="
            width:46px; height:46px; border-radius:50%; background:${pBg};
            border:2.5px solid #fde68a; display:flex; align-items:center; justify-content:center;
            font-size:15px; font-weight:900; color:#fff; box-shadow:0 2px 8px rgba(0,0,0,0.8);
          ">${lastPocket}</div>
        </div>
        <div style="flex:1; min-width:190px; text-align:center;">
          <div style="font-size:12px; color:#fef3c7; background:rgba(9,13,22,0.75); padding:7px 10px; border-radius:9px; border:1px solid #f59e0b55;">
            ${lastResult}
          </div>
          <div style="margin-top:8px; display:flex; justify-content:center; gap:5px; flex-wrap:wrap;">${chipBtns}</div>
        </div>
      </div>
    `;

    this.h.openModal(`🎡 District Double-Zero Wheel (${lim.label})`, `
      <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:11px;">
        <button class="btn" style="padding:3px 9px;" onclick="window.casinoUI.openCasinoHub()">← Casino Floor</button>
        <span>Wallet: <strong class="emerald">$${(this.state.cash || 0).toLocaleString()}</strong></span>
      </div>
      ${this._wrap25DTable('CRIMSON', 'AMERICAN 0 & 00 ROULETTE WHEEL', wheelVisual)}
      <div class="grid-2">
        <button class="btn" style="border-color:#ef4444;" onclick="window._spinRoulette('RED', ${wager})">🔴 Red ($${wager} → 1:1)</button>
        <button class="btn" onclick="window._spinRoulette('BLACK', ${wager})">⚫ Black ($${wager} → 1:1)</button>
        <button class="btn" onclick="window._spinRoulette('EVEN', ${wager})">2️⃣ Even ($${wager} → 1:1)</button>
        <button class="btn" onclick="window._spinRoulette('ODD', ${wager})">1️⃣ Odd ($${wager} → 1:1)</button>
        <button class="btn" style="border-color:#10B981;" onclick="window._spinRoulette('ZERO', ${straightAmt})">🟢 Split 0/00 ($${straightAmt} → 17:1)</button>
        <button class="btn active" onclick="window._spinRoulette('NUM_7', ${straightAmt})">7️⃣ Straight #7 ($${straightAmt} → 35:1)</button>
      </div>
    `);
  }

    // ==================== 3. HEAD-TO-HEAD HIGH-LOW DICE (2.5D DICE TRAY) ====================
  openHighLowDice(mode = 'HOUSE', selectedBet = null, lastHtml = null, diceSnap = null) {
    const lim = this._getActiveRoomLimits();
    const minDice = Math.max(25, lim.minBet);
    const wager = Math.max(minDice, selectedBet ?? minDice);
    const chips = lim.tier === 'VIP' ? new Array(100, 250, 500, 1000, 2500) : new Array(25, 50, 100, 250, 500);

    window._rollH2HDice = (activeMode, amt) => {
      if (!this._canWager(amt, minDice, lim.maxBet)) return;
      this.h.logTx(`Chroma High-Low Dice (${activeMode})`, -amt);

      const rollTwo = () => [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)];
      let [p1, p2] = rollTwo();
      let [o1, o2] = rollTwo();
      let pTot = p1 + p2;
      let oTot = o1 + o2;
      let tieNote = '';

      const rival = PVP_DICE_RIVALS[Math.floor(Math.random() * PVP_DICE_RIVALS.length)];
      const oppLabel = activeMode === 'PVP' ? `${rival.name} (${rival.tag})` : 'House Dealer';

      if (activeMode === 'PVP') {
        let rounds = 0;
        while (pTot === oTot && rounds < 5) {
          rounds += 1;
          [p1, p2] = rollTwo();
          [o1, o2] = rollTwo();
          pTot = p1 + p2;
          oTot = o1 + o2;
          tieNote = ` (Tie-Breaker Roll-Off #${rounds}!)`;
        }
        const won = pTot > oTot;
        const rawPay = won ? Math.floor(amt * 2 * 0.95) : 0;
        const paid = this._recordOutcome('High-Low PvP Dice', amt, rawPay);
        const msg = won
          ? `Won <strong>+$${paid.toLocaleString()}</strong> vs. ${oppLabel}${tieNote} (after 5% rake)!`
          : `${rival.name} takes the pot${tieNote}.`;
        return this.openHighLowDice(activeMode, amt, msg, { p1, p2, o1, o2, oppName: rival.name });
      }

      const won = pTot > oTot;
      const rawPay = won ? Math.round(amt * 1.9) : 0;
      const paid = this._recordOutcome('High-Low House Dice', amt, rawPay);
      const msg = won
        ? `Won <strong>+$${paid.toLocaleString()}</strong> (1.9x) vs. House Dealer!`
        : `${pTot === oTot ? 'Exact Tie — House wins!' : 'House Dealer rolled higher.'}`;
      this.openHighLowDice(activeMode, amt, msg, { p1, p2, o1, o2, oppName: 'House Dealer' });
    };

    const chipBtns = chips.filter((c) => c <= lim.maxBet).map((c) => `
      <button class="btn ${wager === c ? 'active' : ''}" style="padding:4px 9px;" onclick="window.casinoUI.openHighLowDice('${mode}', ${c})">$${c}</button>
    `).join('');

    const snap = diceSnap || { p1: 5, p2: 6, o1: 3, o2: 4, oppName: mode === 'PVP' ? 'District Rival' : 'House Dealer' };
    const defaultBanner = mode === 'PVP'
      ? 'Challenge a District Player: Highest 2-dice total takes 95% of pot (5% House Rake, ties re-roll)!'
      : 'Challenge the House Dealer: Beat the Dealer total for 1.9x payout (ties go to House)!';

    const diceTrayHtml = `
      <div style="display:grid; grid-template-columns:1fr auto 1fr; gap:10px; align-items:center; text-align:center;">
        <div style="background:rgba(9,13,22,0.65); border:1px solid #38bdf866; border-radius:12px; padding:8px;">
          <div style="font-size:10px; color:#38bdf8; font-weight:800; margin-bottom:6px;">YOU (${snap.p1 + snap.p2})</div>
          <div style="display:flex; justify-content:center; gap:8px;">
            ${this._render25DDie(snap.p1, '#ffffff')}
            ${this._render25DDie(snap.p2, '#ffffff')}
          </div>
        </div>
        <div style="font-size:13px; font-weight:900; color:#fbbf24;">VS</div>
        <div style="background:rgba(9,13,22,0.65); border:1px solid #f43f5e66; border-radius:12px; padding:8px;">
          <div style="font-size:10px; color:#fda4af; font-weight:800; margin-bottom:6px;">${snap.oppName.toUpperCase()} (${snap.o1 + snap.o2})</div>
          <div style="display:flex; justify-content:center; gap:8px;">
            ${this._render25DDie(snap.o1, '#fef3c7')}
            ${this._render25DDie(snap.o2, '#fef3c7')}
          </div>
        </div>
      </div>
      <div style="margin-top:9px; text-align:center; font-size:12px; color:#fde68a; background:rgba(9,13,22,0.75); padding:6px 10px; border-radius:8px;">
        ${lastHtml || defaultBanner}
      </div>
      <div style="margin-top:8px; display:flex; justify-content:center; gap:5px; flex-wrap:wrap;">${chipBtns}</div>
    `;

    this.h.openModal(`🎲 Head-to-Head High-Low Dice (${lim.label})`, `
      <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:11px;">
        <button class="btn" style="padding:3px 9px;" onclick="window.casinoUI.openCasinoHub()">← Casino Floor</button>
        <span>Wallet: <strong class="emerald">$${(this.state.cash || 0).toLocaleString()}</strong></span>
      </div>
      <div style="display:flex; gap:6px; margin-bottom:8px;">
        <button class="btn ${mode === 'HOUSE' ? 'active' : ''}" style="flex:1;" onclick="window.casinoUI.openHighLowDice('HOUSE', ${wager})">🏦 vs. House Dealer (1.9x)</button>
        <button class="btn ${mode === 'PVP' ? 'active' : ''}" style="flex:1; border-color:#10B981;" onclick="window.casinoUI.openHighLowDice('PVP', ${wager})">👥 vs. District Players (95% Pot)</button>
      </div>
      ${this._wrap25DTable('ROYAL', '2.5D VELVET DICE PIT', diceTrayHtml)}
      <button class="btn active" style="width:100%; padding:10px; font-size:13px;" onclick="window._rollH2HDice('${mode}', ${wager})">
        🎲 Roll Two Dice ($${wager.toLocaleString()} Wager)
      </button>
    `);
  }

   // ==================== 4. CHROMA NEON SLOTS (2.5D CHROME & NEON CABINET) ====================
  openSlots(reels = ['🍒', '💎', '👑'], msg = 'Line up 3 matching symbols — 👑-👑-👑 hits the 25x Jackpot!') {
    const lim = this._getActiveRoomLimits();
    const spinOptions = lim.tier === 'VIP' ? new Array(50, 100, 250) : new Array(10, 20, 50);

    window._spinSlots = (wager) => {
      if (!this._canWager(wager, 10, lim.slotsMax)) return;
      this.h.logTx('Chroma Neon Slots Spin', -wager);
      const luckNudge = this._getSpecialDayLuckBonus() * 0.015;

      const pickReel = () => {
        if (luckNudge > 0 && Math.random() < luckNudge) return '👑';
        return SLOT_STRIP[Math.floor(Math.random() * SLOT_STRIP.length)];
      };

      const r0 = pickReel();
      const r1 = pickReel();
      const r2 = pickReel();
      const r = [r0, r1, r2];

      let rawPay = 0;
      let jackpot = false;
      if (r0 === '👑' && r1 === '👑' && r2 === '👑') { rawPay = wager * 25; jackpot = true; }
      else if (r0 === '💎' && r1 === '💎' && r2 === '💎') { rawPay = wager * 10; jackpot = true; }
      else if (r0 === '🔔' && r1 === '🔔' && r2 === '🔔') rawPay = wager * 5;
      else if (r0 === r1 && r1 === r2) rawPay = wager * 3;
      else if (r.filter((s) => s === '🍒').length === 2) rawPay = wager;

      const paid = this._recordOutcome('Chroma Neon Slots', wager, rawPay, jackpot);
      const status = paid > 0 ? `🎉 LINE HIT! Won <strong>+$${paid.toLocaleString()}</strong>!` : 'No match — pull again!';
      this.openSlots(r, status);
    };

    const spinBtns = spinOptions.map((amt) => `
      <button class="btn active" style="border-color:${amt === lim.slotsMax ? '#F59E0B' : '#38BDF8'};" onclick="window._spinSlots(${amt})">🎰 Spin $${amt}</button>
    `).join('');

    const cabinetHtml = `
      <div style="
        background: linear-gradient(180deg, #1e1b4b 0%, #090d16 100%);
        border: 3px solid #f59e0b; border-radius: 16px; padding: 12px;
        box-shadow: inset 0 0 24px rgba(245,158,11,0.28), 0 10px 20px rgba(0,0,0,0.75);
      ">
        <div style="display:flex; justify-content:center; gap:10px; margin:4px 0 10px;">
          ${reels.map((sym) => `
            <div style="
              width:74px; height:84px; border-radius:12px;
              background: linear-gradient(180deg, #cbd5e1 0%, #ffffff 28%, #ffffff 72%, #94a3b8 100%);
              border: 3px solid #d97706;
              box-shadow: inset 0 8px 10px rgba(0,0,0,0.35), inset 0 -8px 10px rgba(0,0,0,0.35), 0 4px 10px rgba(0,0,0,0.6);
              display:flex; align-items:center; justify-content:center; font-size:38px;
              position:relative;
            ">
              <div style="position:absolute; left:0; right:0; top:50%; height:2px; background:rgba(239,68,68,0.45);"></div>
              ${sym}
            </div>
          `).join('')}
        </div>
        <div style="text-align:center; font-size:12px; color:#fde68a; font-weight:700;">${msg}</div>
        <div style="text-align:center; font-size:10px; color:#94a3b8; margin-top:4px;">👑x3 = 25x • 💎x3 = 10x • 🔔x3 = 5x • Fruit x3 = 3x • 2x 🍒 = 1x Refund</div>
      </div>
    `;

    this.h.openModal(`🎰 Chroma Neon Slots (${lim.label})`, `
      <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:11px;">
        <button class="btn" style="padding:3px 9px;" onclick="window.casinoUI.openCasinoHub()">← Casino Floor</button>
        <span>Wallet: <strong class="emerald">$${(this.state.cash || 0).toLocaleString()}</strong></span>
      </div>
      ${this._wrap25DTable('CRIMSON', '2.5D CHROMA NEON REEL CABINET', cabinetHtml)}
      <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">${spinBtns}</div>
    `);
  }

   // ==================== 5. GRAND FORTUNE WHEEL (2.5D 54-PEG WHEEL) ====================
  openFortuneWheel(selectedSliceId = 'bronze', selectedBet = null, lastHtml = 'Inspect exact 54-peg odds & payouts below, then spin!', landedSlice = null) {
    const lim = this._getActiveRoomLimits();
    const wager = Math.min(lim.wheelMax, Math.max(lim.minBet, selectedBet ?? lim.minBet));
    const chips = lim.tier === 'VIP' ? new Array(50, 100, 250, 500, 1000) : new Array(10, 25, 50, 100, 250);

    window._spinFortuneWheel = (sliceId, amt) => {
      if (!this._canWager(amt, lim.minBet, lim.wheelMax)) return;
      const picked = FORTUNE_WHEEL_SLICES.find((s) => s.id === sliceId) || FORTUNE_WHEEL_SLICES.at(0);
      this.h.logTx(`Grand Fortune Wheel (${picked.label})`, -amt);

      const wheelPegs = [];
      for (const s of FORTUNE_WHEEL_SLICES) {
        for (let i = 0; i < s.pegs; i++) wheelPegs.push(s);
      }
      const landed = wheelPegs[Math.floor(Math.random() * wheelPegs.length)];
      const won = landed.id === picked.id;
      const rawPay = won ? Math.round(amt * landed.mult) : 0;
      const paid = this._recordOutcome('Grand Fortune Wheel', amt, rawPay, won && landed.mult >= 24);

      const resHtml = won
        ? `🎡 Pointer stopped on <strong style="color:${landed.color};">${landed.label}</strong>! Paid <strong>+$${paid.toLocaleString()}</strong> (${landed.mult}x)!`
        : `🎡 Pointer stopped on <strong style="color:${landed.color};">${landed.label}</strong> — House collects.`;
      this.openFortuneWheel(sliceId, amt, resHtml, landed);
    };

    const slicesHtml = FORTUNE_WHEEL_SLICES.map((s) => {
      const pct = ((s.pegs / 54) * 100).toFixed(1);
      const selected = s.id === selectedSliceId;
      return `
        <div onclick="window.casinoUI.openFortuneWheel('${s.id}', ${wager})"
             style="background:rgba(9,13,22,0.82); border:1.5px solid ${selected ? s.color : '#334155'}; border-radius:9px; padding:6px 9px; cursor:pointer;">
          <div style="display:flex; justify-content:space-between; font-size:11px;">
            <strong style="color:${s.color};">${s.label}</strong>
            <strong>${s.mult.toFixed(1)}x</strong>
          </div>
          <div style="font-size:10px; color:#94a3b8; margin-top:2px;">
            Odds: <strong>${s.pegs}/54</strong> (${pct}%) • Est: <strong>$${Math.round(wager * s.mult).toLocaleString()}</strong>
          </div>
        </div>
      `;
    }).join('');

    const chipBtns = chips.filter((c) => c <= lim.wheelMax).map((c) => `
      <button class="btn ${wager === c ? 'active' : ''}" style="padding:4px 9px;" onclick="window.casinoUI.openFortuneWheel('${selectedSliceId}', ${c})">$${c}</button>
    `).join('');

    const activeStop = landedSlice || FORTUNE_WHEEL_SLICES.find((s) => s.id === selectedSliceId) || FORTUNE_WHEEL_SLICES.at(0);
    const wheelStage = `
      <div style="display:flex; align-items:center; justify-content:center; gap:12px; flex-wrap:wrap; margin-bottom:8px;">
        <div style="position:relative; width:84px; height:84px; flex-shrink:0;">
          <div style="position:absolute; top:-8px; left:50%; transform:translateX(-50%); color:#facc15; font-size:14px; z-index:2;">▼</div>
          <div style="
            width:84px; height:84px; border-radius:50%;
            background: conic-gradient(#d97706 0deg 160deg, #10B981 160deg 260deg, #38BDF8 260deg 313deg, #F59E0B 313deg 340deg, #a855f7 340deg 353deg, #f43f5e 353deg 360deg);
            border: 4px solid #fde68a; box-shadow: 0 8px 18px rgba(0,0,0,0.75);
            display:flex; align-items:center; justify-content:center;
          ">
            <div style="width:42px; height:42px; border-radius:50%; background:#090d16; border:2px solid ${activeStop.color}; display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:900; color:${activeStop.color};">
              ${activeStop.mult}x
            </div>
          </div>
        </div>
        <div style="flex:1; min-width:190px; text-align:center;">
          <div style="font-size:11.5px; color:#fef3c7; background:rgba(9,13,22,0.78); padding:6px 9px; border-radius:8px;">${lastHtml}</div>
          <div style="margin-top:6px; display:flex; justify-content:center; gap:5px; flex-wrap:wrap;">${chipBtns}</div>
        </div>
      </div>
      <div class="grid-2">${slicesHtml}</div>
    `;

    this.h.openModal(`🎡 Grand Fortune Wheel (${lim.label})`, `
      <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:11px;">
        <button class="btn" style="padding:3px 9px;" onclick="window.casinoUI.openCasinoHub()">← Casino Floor</button>
        <span>Wallet: <strong class="emerald">$${(this.state.cash || 0).toLocaleString()}</strong></span>
      </div>
      ${this._wrap25DTable('ROYAL', '2.5D GRAND 54-PEG FORTUNE WHEEL', wheelStage)}
      <button class="btn active" style="width:100%; padding:10px;" onclick="window._spinFortuneWheel('${selectedSliceId}', ${wager})">
        🎡 Spin 54-Peg Wheel ($${wager.toLocaleString()})
      </button>
    `);
  }

  // ==================== 6. THREE-CARD POKER (ANTE / PLAY + PAIR PLUS) ====================
  _evalThreeCardHand(cards) {
    const order = { '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10, J: 11, Q: 12, K: 13, A: 14 };
    const nums = cards.map((c) => order[c.r]).sort((a, b) => b - a);
    const isFlush = new Set(cards.map((c) => c.s)).size === 1;
    const isWheel = nums.join(',') === '14,3,2';
    const isStraight = isWheel || (nums.at(0) - nums.at(1) === 1 && nums.at(1) - nums.at(2) === 1);
    const counts = {};
    for (const n of nums) counts[n] = (counts[n] || 0) + 1;
    const freq = Object.values(counts).sort((a, b) => b - a);

    if (isFlush && isStraight) return { rank: 6, label: 'Straight Flush', ppMult: 40, tieBreaker: isWheel ? new Array(3, 2, 1) : nums };
    if (freq.at(0) === 3) return { rank: 5, label: 'Three of a Kind', ppMult: 30, tieBreaker: nums };
    if (isStraight) return { rank: 4, label: 'Straight', ppMult: 6, tieBreaker: isWheel ? new Array(3, 2, 1) : nums };
    if (isFlush) return { rank: 3, label: 'Flush', ppMult: 3, tieBreaker: nums };
    if (freq.at(0) === 2) {
      const pairVal = Number(Object.keys(counts).find((k) => counts[k] === 2));
      const kicker = Number(Object.keys(counts).find((k) => counts[k] === 1));
      return { rank: 2, label: 'Pair', ppMult: 1, tieBreaker: [pairVal, kicker, 0] };
    }
    return { rank: 1, label: `${cards.find((c) => order[c.r] === nums.at(0))?.r || 'High'}-High`, ppMult: 0, tieBreaker: nums };
  }

  _compareThreeCard(pEval, dEval) {
    if (pEval.rank !== dEval.rank) return pEval.rank > dEval.rank ? 1 : -1;
    for (let i = 0; i < 3; i++) {
      if (pEval.tieBreaker[i] !== dEval.tieBreaker[i]) return pEval.tieBreaker[i] > dEval.tieBreaker[i] ? 1 : -1;
    }
    return 0;
  }

   openThreeCardPoker(pairPlusSide = 0) {
    const lim = this._getActiveRoomLimits();
    const minAnte = Math.max(15, lim.minBet);
    const antes = lim.tier === 'VIP' ? new Array(100, 250, 500, 1250) : new Array(15, 25, 50, 100, 250);

    window._tcpDeal = (ante, ppBet) => {
      if (!this._canWager(ante, minAnte, lim.threeCardAnteMax)) return;
      if (ppBet > 0 && !this._canWager(ppBet, 10, lim.pairPlusMax)) return;
      const totalUpfront = ante + ppBet;
      if ((this.state.cash || 0) < totalUpfront) {
        return this.h.addToast(`💵 Need $${totalUpfront.toLocaleString()} Wallet Cash for Ante + Pair Plus!`, '#F59E0B');
      }
      this.h.logTx('Three-Card Poker Ante', -totalUpfront);
      const deck = this._drawDeck();
      this.threeCard = {
        player: [deck.pop(), deck.pop(), deck.pop()],
        dealer: [deck.pop(), deck.pop(), deck.pop()],
        ante,
        ppBet,
        done: false,
        msg: 'Play (matches Ante) or Fold?'
      };
      this.openThreeCardPoker(ppBet);
    };

    window._tcpFold = () => {
      if (!this.threeCard || this.threeCard.done) return;
      this.threeCard.done = true;
      this._recordOutcome('Three-Card Poker', this.threeCard.ante + this.threeCard.ppBet, 0);
      this.threeCard.msg = '🏳️ Folded hand — Dealer collects Ante & Pair Plus.';
      this.openThreeCardPoker(this.threeCard.ppBet);
    };

    window._tcpPlay = () => {
      if (!this.threeCard || this.threeCard.done) return;
      const g = this.threeCard;
      if ((this.state.cash || 0) < g.ante) {
        return this.h.addToast(`💵 Need $${g.ante.toLocaleString()} Wallet Cash to place the Play bet!`, '#F59E0B');
      }
      this.h.logTx('Three-Card Poker Play Bet', -g.ante);
      g.done = true;

      const pEval = this._evalThreeCardHand(g.player);
      const dEval = this._evalThreeCardHand(g.dealer);
      const dealerQualifies = dEval.rank >= 2 || dEval.tieBreaker.at(0) >= 12;
      const cmp = this._compareThreeCard(pEval, dEval);

      let rawPay = 0;
      const notes = [];

      if (g.ppBet > 0 && pEval.ppMult > 0) {
        const ppWin = g.ppBet * (pEval.ppMult + 1);
        rawPay += ppWin;
        notes.push(`Pair Plus (${pEval.label} ${pEval.ppMult}:1): +$${ppWin}`);
      }

      if (!dealerQualifies) {
        rawPay += g.ante * 3;
        notes.push(`Dealer didn't qualify (${dEval.label}) — Ante pays 1:1, Play returned`);
      } else if (cmp > 0) {
        rawPay += g.ante * 4;
        notes.push(`Beat Dealer (${pEval.label} vs ${dEval.label}) — Ante & Play pay 1:1`);
      } else if (cmp === 0) {
        rawPay += g.ante * 2;
        notes.push(`Push (${pEval.label}) — Ante & Play returned`);
      } else {
        notes.push(`Dealer wins (${dEval.label} vs ${pEval.label})`);
      }

      const paid = this._recordOutcome('Three-Card Poker', g.ante * 2 + g.ppBet, rawPay, pEval.ppMult >= 30);
      g.msg = `${notes.join(' • ')}${paid > 0 ? ` → Total Paid: +$${paid.toLocaleString()}` : ''}`;
      this.openThreeCardPoker(g.ppBet);
    };

    const g = this.threeCard;
    const anteBtns = antes.filter((a) => a <= lim.threeCardAnteMax).map((a) => `
      <button class="btn active" onclick="window._tcpDeal(${a}, ${pairPlusSide})">Ante $${a}</button>
    `).join('');

    const hiddenDealerHtml = `
      <div style="display:flex; justify-content:center; gap:8px; margin:6px 0;">
        ${new Array(-3.2, 0, 3.2).map((tilt) => `
          <div style="
            width:54px; height:76px; border-radius:8px;
            background: repeating-linear-gradient(45deg, #1e1b4b, #1e1b4b 5px, #312e81 5px, #312e81 10px);
            border:2px solid #f59e0b; box-shadow: 0 6px 12px rgba(0,0,0,0.65);
            transform: rotate(${tilt}deg); display:flex; align-items:center; justify-content:center;
          "><span style="color:#fbbf24; font-size:14px;">✦</span></div>
        `).join('')}
      </div>
    `;

    const pokerTableHtml = g ? `
      <div style="text-align:center;">
        <div style="font-size:10.5px; color:#a7f3d0; font-weight:700;">DEALER (Qualifies with Queen-High+)</div>
        ${g.done ? this._render25DCardHand(g.dealer, false) : hiddenDealerHtml}
        <div style="display:flex; justify-content:center; gap:10px; margin:8px 0;">
          <span style="padding:3px 10px; border-radius:999px; border:1.5px solid #fbbf24; background:rgba(9,13,22,0.75); font-size:10px; color:#fde68a;">ANTE: $${g.ante}</span>
          <span style="padding:3px 10px; border-radius:999px; border:1.5px solid #38bdf8; background:rgba(9,13,22,0.75); font-size:10px; color:#bae6fd;">PAIR PLUS: $${g.ppBet}</span>
        </div>
        ${this._render25DCardHand(g.player, false)}
        <div style="font-size:11px; color:#e0f2fe; font-weight:700; margin-top:4px;">YOUR HAND (${this._evalThreeCardHand(g.player).label})</div>
        <div style="margin-top:8px; padding:6px 10px; border-radius:8px; background:rgba(9,13,22,0.78); color:#fbbf24; font-size:11.5px; font-weight:700;">${g.msg}</div>
      </div>
    ` : `
      <div style="text-align:center; padding:16px 8px; color:#d1fae5;">
        <div style="font-size:13px; font-weight:800; letter-spacing:0.08em;">PLACE ANTE &amp; OPTIONAL PAIR PLUS</div>
        <div style="font-size:10.5px; color:#a7f3d0; margin-top:4px;">Pair Plus Pays up to 40:1 on Straight Flush</div>
      </div>
    `;

    this.h.openModal(`♠️ Three-Card Poker (${lim.label})`, `
      <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:11px;">
        <button class="btn" style="padding:3px 9px;" onclick="window.casinoUI.openCasinoHub()">← Casino Floor</button>
        <span>Wallet: <strong class="emerald">$${(this.state.cash || 0).toLocaleString()}</strong></span>
      </div>
      ${this._wrap25DTable('EMERALD', `2.5D THREE-CARD POKER • ${lim.label}`, pokerTableHtml)}
      ${!g || g.done ? `
        <div style="display:flex; justify-content:center; gap:6px; align-items:center; margin-bottom:8px; font-size:11px;">
          <span style="color:#94a3b8;">Pair Plus Side Bet:</span>
          <button class="btn ${pairPlusSide === 0 ? 'active' : ''}" style="padding:3px 8px;" onclick="window.casinoUI.openThreeCardPoker(0)">Off</button>
          <button class="btn ${pairPlusSide === 25 ? 'active' : ''}" style="padding:3px 8px;" onclick="window.casinoUI.openThreeCardPoker(25)">+$25</button>
          ${lim.pairPlusMax >= 100 ? `<button class="btn ${pairPlusSide === 100 ? 'active' : ''}" style="padding:3px 8px;" onclick="window.casinoUI.openThreeCardPoker(100)">+$100</button>` : ''}
        </div>
        <div style="display:flex; gap:6px; justify-content:center; flex-wrap:wrap;">${anteBtns}</div>
      ` : `
        <div style="display:flex; gap:8px; justify-content:center;">
          <button class="btn active" onclick="window._tcpPlay()">♠️ Play ($${g.ante})</button>
          <button class="btn danger" onclick="window._tcpFold()">🏳️ Fold</button>
        </div>
      `}
    `);
  }

  // ==================== 7. TURF DERBY (8 HORSES — WIN / PLACE / SHOW 1ST–3RD ONLY) ====================
  _getTicketOdds(horse, ticketType) {
    if (ticketType === 'PLACE') return Number(Math.max(1.25, horse.winOdds * 0.55).toFixed(2));
    if (ticketType === 'SHOW') return Number(Math.max(1.15, horse.winOdds * 0.35).toFixed(2));
    return horse.winOdds;
  }

    openTurfDerby(selectedHorseId = 'h1', ticketType = 'WIN', selectedBet = null, raceState = null) {
    const lim = this._getActiveRoomLimits();
    const minDerby = Math.max(25, lim.minBet);
    const wager = Math.max(minDerby, selectedBet ?? minDerby);
    const chips = lim.tier === 'VIP' ? new Array(100, 250, 500, 1000, 2500) : new Array(25, 50, 100, 250, 500);

    window._startDerbyRace = (horseId, tType, amt) => {
      if (this.derbyTimer) return;
      if (!this._canWager(amt, minDerby, lim.maxBet)) return;
      const picked = DERBY_HORSES.find((h) => h.id === horseId) || DERBY_HORSES.at(0);
      this.h.logTx(`Turf Derby ${tType} (${picked.name})`, -amt);

      const luckBoost = this._getSpecialDayLuckBonus();
      const remaining = DERBY_HORSES.map((h) => ({
        ...h,
        adjWeight: h.id === picked.id && luckBoost > 0 ? h.weight * (1 + luckBoost * 0.03) : h.weight
      }));
      const finishOrder = [];
      while (remaining.length > 0) {
        const sumW = remaining.reduce((acc, h) => acc + h.adjWeight, 0);
        let r = Math.random() * sumW;
        let idx = 0;
        for (let i = 0; i < remaining.length; i++) {
          r -= remaining[i].adjWeight;
          if (r <= 0) { idx = i; break; }
        }
        finishOrder.push(remaining.splice(idx, 1).at(0));
      }

      const progress = { h1: 0, h2: 0, h3: 0, h4: 0, h5: 0, h6: 0, h7: 0, h8: 0 };
      let step = 0;

      this.derbyTimer = setInterval(() => {
        step += 1;
        for (let pos = 0; pos < finishOrder.length; pos++) {
          const h = finishOrder[pos];
          const paceBonus = (8 - pos) * 0.45;
          progress[h.id] = Math.min(98, progress[h.id] + 4.2 + paceBonus + Math.random() * 4.5);
        }

        if (step >= 12) {
          this._clearDerbyTimer();
          finishOrder.forEach((h, idx) => {
            progress[h.id] = idx === 0 ? 100 : (idx === 1 ? 96 : (idx === 2 ? 93 : Math.min(90, progress[h.id])));
          });

          const placeIndex = finishOrder.findIndex((h) => h.id === picked.id);
          const won =
            (tType === 'WIN' && placeIndex === 0) ||
            (tType === 'PLACE' && placeIndex >= 0 && placeIndex <= 1) ||
            (tType === 'SHOW' && placeIndex >= 0 && placeIndex <= 2);

          const appliedOdds = this._getTicketOdds(picked, tType);
          const rawPay = won ? Math.round(amt * appliedOdds) : 0;
          const paid = this._recordOutcome('Turf Derby', amt, rawPay, won && appliedOdds >= 10);

          const podiumStr = `🥇 ${finishOrder.at(0).name} • 🥈 ${finishOrder.at(1).name} • 🥉 ${finishOrder.at(2).name}`;
          const summary = won
            ? `🏆 <strong>${picked.name}</strong> finished <strong>#${placeIndex + 1}</strong>! ${tType} ticket paid <strong>+$${paid.toLocaleString()}</strong> (${appliedOdds}x)!<br/><span style="font-size:10.5px; color:#cbd5e1;">${podiumStr}</span>`
            : `🏁 <strong>${picked.name}</strong> finished #${placeIndex + 1} (No payout).<br/><span style="font-size:10.5px; color:#cbd5e1;">${podiumStr}</span>`;

          this.openTurfDerby(horseId, tType, amt, { racing: false, progress, podiumIds: new Array(finishOrder.at(0).id, finishOrder.at(1).id, finishOrder.at(2).id), summary });
        } else {
          this.openTurfDerby(horseId, tType, amt, { racing: true, progress, podiumIds: new Array(), summary: '🏇 Eight horses thundering down the final stretch...' });
        }
      }, 210);
    };

    const isRacing = Boolean(raceState?.racing);
    const prog = raceState?.progress || {};
    const podiumIds = raceState?.podiumIds || new Array();

    const lanesHtml = DERBY_HORSES.map((h) => {
      const selected = h.id === selectedHorseId;
      const pct = Math.min(100, Math.round(prog[h.id] || 0));
      const podiumRank = podiumIds.indexOf(h.id);
      const badge = podiumRank === 0 ? '🥇 1ST' : (podiumRank === 1 ? '🥈 2ND' : (podiumRank === 2 ? '🥉 3RD' : ''));
      const activeOdds = this._getTicketOdds(h, ticketType);

      return `
        <div onclick="${isRacing ? '' : `window.casinoUI.openTurfDerby('${h.id}', '${ticketType}', ${wager})`}"
             style="background:rgba(9,13,22,0.82); border:1.5px solid ${podiumRank === 0 ? '#F59E0B' : (selected ? h.color : '#334155')}; border-radius:8px; padding:5px 9px; margin-bottom:4px; cursor:${isRacing ? 'default' : 'pointer'};">
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:10.5px; margin-bottom:3px;">
            <span><strong>#${h.lane} ${h.name}</strong> ${selected ? '<span class="cyan">[PICKED]</span>' : ''} <span class="gold">${badge}</span></span>
            <strong style="color:${h.color};">${ticketType}: ${activeOdds.toFixed(2)}x <span style="color:#94a3b8; font-weight:400;">(Win ${h.winOdds}x)</span></strong>
          </div>
          <div style="position:relative; height:14px; background:linear-gradient(180deg, #451a03 0%, #78350f 100%); border:1px solid #92400e; border-radius:999px; overflow:hidden;">
            <div style="width:${pct}%; height:100%; background:${h.color}; transition:width 0.18s linear;"></div>
            <span style="position:absolute; left:calc(${Math.min(90, pct)}% + 2px); top:-2px; font-size:11px; transform:scaleX(-1);">🐎</span>
            <span style="position:absolute; right:5px; top:-1px; font-size:9px;">🏁</span>
          </div>
        </div>
      `;
    }).join('');

    const ticketBtns = new Array(
      { id: 'WIN', label: '🥇 Win (1st Only)' },
      { id: 'PLACE', label: '🥈 Place (1st–2nd)' },
      { id: 'SHOW', label: '🥉 Show (1st–3rd)' }
    ).map((t) => `
      <button class="btn ${ticketType === t.id ? 'active' : ''}" ${isRacing ? 'disabled' : ''} style="flex:1; padding:5px 6px; font-size:10.5px;"
              onclick="window.casinoUI.openTurfDerby('${selectedHorseId}', '${t.id}', ${wager})">${t.label}</button>
    `).join('');

    const chipBtns = chips.filter((c) => c <= lim.maxBet).map((c) => `
      <button class="btn ${wager === c ? 'active' : ''}" ${isRacing ? 'disabled' : ''} style="padding:4px 9px;"
              onclick="window.casinoUI.openTurfDerby('${selectedHorseId}', '${ticketType}', ${c})">$${c}</button>
    `).join('');

    const activeHorse = DERBY_HORSES.find((h) => h.id === selectedHorseId) || DERBY_HORSES.at(0);
    const estOdds = this._getTicketOdds(activeHorse, ticketType);

    const trackStageHtml = `
      <div style="display:flex; gap:6px; margin-bottom:6px;">${ticketBtns}</div>
      <div style="max-height:230px; overflow-y:auto;">${lanesHtml}</div>
    `;

    this.h.openModal(`🏇 Turf Derby — 8-Horse Track (${lim.label})`, `
      <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:11px;">
        <button class="btn" style="padding:3px 9px;" onclick="window.casinoUI.openCasinoHub()">← Casino Floor</button>
        <span>Wallet: <strong class="emerald">$${(this.state.cash || 0).toLocaleString()}</strong></span>
      </div>
      ${this._wrap25DTable('TURF', '2.5D TURF DERBY • 8-HORSE PODIUM TRACK', trackStageHtml)}
      <div class="card" style="cursor:default; border-color:#facc15; text-align:center;">
        <div style="font-size:11.5px; color:#fde68a; margin-bottom:7px;">
          ${raceState?.summary || `<strong>${activeHorse.name}</strong> • ${ticketType} (${estOdds.toFixed(2)}x) • Est. Return: <strong>$${Math.round(wager * estOdds).toLocaleString()}</strong>`}
        </div>
        <div style="display:flex; justify-content:center; gap:5px; flex-wrap:wrap; align-items:center;">
          ${chipBtns}
          <button class="btn active" ${isRacing ? 'disabled' : ''} style="background:#ea580c; border-color:#F59E0B; padding:6px 14px;"
                  onclick="window._startDerbyRace('${selectedHorseId}', '${ticketType}', ${wager})">
            ${isRacing ? '🏇 Racing...' : `🏁 Place $${wager.toLocaleString()} ${ticketType} Ticket`}
          </button>
        </div>
      </div>
    `);
  }
}
window.HOTEL_TWO_TIERS = HOTEL_TWO_TIERS;
window.CasinoHubUI = CasinoHubUI;
