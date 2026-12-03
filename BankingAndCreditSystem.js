// Universe202/Core/BankingAndCreditSystem.js
// TWOOH TWO CENTRAL BANK — SUNDAY BILL DAY, 5-TIER CARDS & UNDERWRITING ENGINE

export const CREDIT_CARD_TIERS = [
  {
    id: 'starter_202',
    tier: 1,
    name: 'Twooh Two Starter Card',
    baseLimit: 5000,
    minWeeklySpend: 500,
    upgradeWeeksReq: 2,
    apr: 0.249,
    baseCashback: 0.01,
    minScore: 580,
    minEarnedTotal: 5000,
    minWeeklyEarned: 0,
    minOnTimeCycles: 0,
    minSavings: 0,
    minTradeLevel: 0,
    depositRatio: 0.10,
    perkSummary: '1% Cashback on all purchases • Builds credit fast'
  },
  {
    id: 'silver_district',
    tier: 2,
    name: 'District Silver Card',
    baseLimit: 25000,
    minWeeklySpend: 2500,
    upgradeWeeksReq: 3,
    apr: 0.219,
    baseCashback: 0.02,
    minScore: 630,
    minEarnedTotal: 5000,
    minWeeklyEarned: 4000,
    minOnTimeCycles: 2,
    minSavings: 2000,
    minTradeLevel: 3,
    depositRatio: 0.10,
    perkSummary: '2% Cashback + 10% Off Twooh Two Metro & Rideshare'
  },
  {
    id: 'gold_monument',
    tier: 3,
    name: 'Monument Gold Card',
    baseLimit: 100000,
    minWeeklySpend: 10000,
    upgradeWeeksReq: 4,
    apr: 0.199,
    baseCashback: 0.03,
    minScore: 680,
    minEarnedTotal: 5000,
    minWeeklyEarned: 8000,
    minOnTimeCycles: 3,
    minSavings: 10000,
    minTradeLevel: 6,
    depositRatio: 0.10,
    perkSummary: '3% Cashback + 10% Off Auto Shop & Chop-Shop Mods'
  },
  {
    id: 'platinum_chocolate',
    tier: 4,
    name: 'Chocolate City Platinum',
    baseLimit: 400000,
    minWeeklySpend: 40000,
    upgradeWeeksReq: 5,
    apr: 0.179,
    baseCashback: 0.04,
    minScore: 740,
    minEarnedTotal: 5000,
    minWeeklyEarned: 15000,
    minOnTimeCycles: 4,
    minSavings: 35000,
    minTradeLevel: 10,
    depositRatio: 0.10,
    perkSummary: '4% Cashback + Free Twooh Two Rideshare + VIP Lounge'
  },
  {
    id: 'black_202',
    tier: 5,
    name: 'Twooh Two Black Card',
    baseLimit: 1000000,
    minWeeklySpend: 100000,
    upgradeWeeksReq: 5,
    apr: 0.149,
    baseCashback: 0.05,
    minScore: 800,
    minEarnedTotal: 5000,
    minWeeklyEarned: 25000,
    minOnTimeCycles: 5,
    minSavings: 100000,
    minTradeLevel: 15,
    depositRatio: 0.10,
    perkSummary: '5% Cashback + VIP Penthouse & Casino High-Roller Access'
  }
];
export const MORTGAGE_CREDIT_BRACKETS = [
  { id: 'rebuilding', label: 'Rebuilding (300–579)', minScore: 300, maxScore: 579, minDownPct: 0.70, apr: 0.115, termWeeks: 12 },
  { id: 'fair',       label: 'Fair (580–669)',       minScore: 580, maxScore: 669, minDownPct: 0.60, apr: 0.085, termWeeks: 16 },
  { id: 'good',       label: 'Good (670–739)',       minScore: 670, maxScore: 739, minDownPct: 0.50, apr: 0.062, termWeeks: 20 },
  { id: 'prime',      label: 'Prime (740–799)',      minScore: 740, maxScore: 799, minDownPct: 0.40, apr: 0.048, termWeeks: 24 },
  { id: 'elite_800',  label: '800+ Club (800–850)',  minScore: 800, maxScore: 850, minDownPct: 0.30, apr: 0.042, termWeeks: 28 }
];

export class BankingAndCreditEngine {
  static getNextSundayCloseMs(fromMs = Date.now()) {
    const d = new Date(fromMs);
    const day = d.getDay();
    const daysUntilSunday = (7 - day) % 7;
    const target = new Date(d);
    target.setDate(d.getDate() + daysUntilSunday);
    target.setHours(23, 59, 59, 999);
    if (target.getTime() <= fromMs) {
      target.setDate(target.getDate() + 7);
    }
    return target.getTime();
  }

  static isSundayBillDay(nowMs = Date.now()) {
    return new Date(nowMs).getDay() === 0;
  }

  static ensureBankState(state) {
    if (!state.bank) state.bank = {};
    const b = state.bank;
    if (typeof b.checking !== 'number') b.checking = 0;
    if (typeof b.savings !== 'number') b.savings = 0;
    if (typeof b.creditScore !== 'number') b.creditScore = 620;
    if (b.activeCardId === undefined) b.activeCardId = null;
    if (typeof b.statementBalance !== 'number') b.statementBalance = 0;
    if (typeof b.weeklySpendTotal !== 'number') b.weeklySpendTotal = 0;
    if (typeof b.bonusCreditLimit !== 'number') b.bonusCreditLimit = 0;
    if (typeof b.securityDepositHeld !== 'number') b.securityDepositHeld = 0;
    if (typeof b.cashbackPool !== 'number') b.cashbackPool = 0;
    if (typeof b.consecutiveOnTimeCount !== 'number') b.consecutiveOnTimeCount = 0;
    if (typeof b.delinquentCycles !== 'number') b.delinquentCycles = 0;
    if (typeof b.collectionsBalance !== 'number') b.collectionsBalance = 0;
    if (typeof b.lastManualPayAt !== 'number') b.lastManualPayAt = 0;
    if (typeof b.manualPaidThisCycle !== 'boolean') b.manualPaidThisCycle = false;
    if (typeof b.frozen !== 'boolean') b.frozen = false;
    if (!Array.isArray(b.inquiries)) b.inquiries = [];
    if (!Array.isArray(b.earningsLog)) b.earningsLog = [];
    if (typeof b.totalEarnedLifetime !== 'number') b.totalEarnedLifetime = state.totalCashEarned || 0;
    if (!b.cycleDueAt || b.cycleDueAt < Date.now() - 14 * 86400000) {
      b.cycleDueAt = this.getNextSundayCloseMs();
    }
    if (!b.lastInterestClaimAt) b.lastInterestClaimAt = Date.now();
    return b;
  }

  static recordVerifiedEarnings(state, amount) {
    const b = this.ensureBankState(state);
    const clean = Math.max(0, Math.round(amount || 0));
    if (clean <= 0) return;
    b.totalEarnedLifetime = (b.totalEarnedLifetime || 0) + clean;
    b.earningsLog.push({ ts: Date.now(), amount: clean });
    const cutoff = Date.now() - 7 * 86400000;
    b.earningsLog = b.earningsLog.filter((e) => e.ts >= cutoff);
  }

  static getVerifiedWeeklyEarned(state) {
    const b = this.ensureBankState(state);
    const cutoff = Date.now() - 7 * 86400000;
    b.earningsLog = (b.earningsLog || []).filter((e) => e.ts >= cutoff);
    return b.earningsLog.reduce((sum, e) => sum + (e.amount || 0), 0);
  }

  static getCreditRatingLabel(score) {
    if (score >= 800) return { label: 'Exceptional', color: '#34D399' };
    if (score >= 740) return { label: 'Very Good', color: '#38BDF8' };
    if (score >= 680) return { label: 'Good', color: '#FBBF24' };
    if (score >= 580) return { label: 'Fair', color: '#FB923C' };
    return { label: 'Rebuilding', color: '#FB7185' };
  }

  static getActiveCard(state) {
    const b = this.ensureBankState(state);
    if (!b.activeCardId) return null;
    return CREDIT_CARD_TIERS.find((c) => c.id === b.activeCardId) || null;
  }

  static getEffectiveCreditLimit(state) {
    const b = this.ensureBankState(state);
    const card = this.getActiveCard(state);
    if (!card) return 0;
    return (card.baseLimit || 0) + (b.bonusCreditLimit || 0);
  }

  static getSkillLevelsSnapshot(state) {
    const skills = state.skills || {};
    let highestTradeLv = 1;
    let civicLv = state.civicLevel || 1;
    for (const [key, val] of Object.entries(skills)) {
      const kLower = key.toLowerCase();
      const xp = (val && typeof val === 'object') ? (val.xp || 0) : (Number(val) || 0);
      const lv = window.skillsMgr?.getLevel
        ? window.skillsMgr.getLevel(key)
        : (val && typeof val === 'object' && val.level ? val.level : Math.min(100, Math.floor(Math.sqrt(Math.max(0, xp) / 100000) * 99) + 1));
      if (kLower.includes('civic') || kLower.includes('intellect') || kLower.includes('law') || kLower.includes('journalism')) {
        if (lv > civicLv) civicLv = lv;
      } else if (!kLower.includes('arcade') && !kLower.includes('sport') && !kLower.includes('zimu')) {
        if (lv > highestTradeLv) highestTradeLv = lv;
      }
    }
    return { highestTradeLv, civicLv };
  }
  static checkCardEligibility(state, cardId) {
    const b = this.ensureBankState(state);
    const card = CREDIT_CARD_TIERS.find((c) => c.id === cardId);
    if (!card) return { eligible: false, reasons: ['Invalid card tier'], requiredDeposit: 0 };

    const activeCard = this.getActiveCard(state);
    const { highestTradeLv } = this.getSkillLevelsSnapshot(state);
    const weeklyEarned = this.getVerifiedWeeklyEarned(state);
    const totalEarned = Math.max(b.totalEarnedLifetime || 0, state.totalCashEarned || 0, state.cash || 0);
    const requiredDeposit = Math.round(card.baseLimit * (card.depositRatio || 0.10));
    const reasons = [];

    if ((b.collectionsBalance || 0) > 0) reasons.push(`Settle $${b.collectionsBalance.toLocaleString()} Collections balance first`);
    if (b.delinquentCycles > 0 || b.frozen) reasons.push('Clear active past-due balance first');
    if (b.creditScore < card.minScore) reasons.push(`Score ${card.minScore}+ required (You: ${b.creditScore})`);
    if (totalEarned < (card.minEarnedTotal || 0)) reasons.push(`$${card.minEarnedTotal.toLocaleString()}+ total earned required`);
    if (weeklyEarned < (card.minWeeklyEarned || 0)) reasons.push(`$${card.minWeeklyEarned.toLocaleString()}/wk earned required (You: $${weeklyEarned.toLocaleString()})`);
    if ((b.savings || 0) < (card.minSavings || 0)) reasons.push(`$${card.minSavings.toLocaleString()}+ Savings required`);
    if (highestTradeLv < (card.minTradeLevel || 0)) reasons.push(`Trade Level ${card.minTradeLevel}+ required (You: Lv.${highestTradeLv})`);

    if (card.tier > 1) {
      const prevTier = CREDIT_CARD_TIERS.find((c) => c.tier === card.tier - 1);
      if (!activeCard || activeCard.tier < card.tier - 1) {
        reasons.push(`Hold ${prevTier?.name || 'previous tier'} first`);
      } else if ((b.consecutiveOnTimeCount || 0) < (prevTier?.upgradeWeeksReq || 2)) {
        reasons.push(`${prevTier?.upgradeWeeksReq || 2} on-time weeks on ${prevTier?.name} required (${b.consecutiveOnTimeCount}/${prevTier?.upgradeWeeksReq || 2})`);
      }
    }

    return {
      eligible: reasons.length === 0,
      underwritingMet: reasons.length === 0,
      reasons,
      requiredDeposit,
      weeklyEarned
    };
  }

  static applyForCard(state, cardId, helpers) {
    const b = this.ensureBankState(state);
    const card = CREDIT_CARD_TIERS.find((c) => c.id === cardId);
    if (!card) return { ok: false, reason: 'Card tier not found.' };

    const now = Date.now();
    b.inquiries = (b.inquiries || []).filter((ts) => now - ts < 14 * 86400000);
    const recent7d = b.inquiries.filter((ts) => now - ts < 7 * 86400000).length;
    const inquiryDrop = recent7d >= 2 ? 6 : 3;
    b.inquiries.push(now);
    b.creditScore = Math.max(300, (b.creditScore || 620) - inquiryDrop);

    const check = this.checkCardEligibility(state, cardId);
    if (!check.eligible) {
      return { ok: false, reason: `${check.reasons.join(' • ')} (-${inquiryDrop} pt Hard Inquiry)` };
    }

    const totalLiquid = (b.checking || 0) + (state.cash || 0) + (b.savings || 0);
    if (totalLiquid < check.requiredDeposit) {
      return { ok: false, reason: `Need $${check.requiredDeposit.toLocaleString()} for refundable security deposit (-${inquiryDrop} pt Hard Inquiry).` };
    }

    if (b.securityDepositHeld > 0) {
      b.checking = (b.checking || 0) + b.securityDepositHeld;
    }

    this._draftWaterfall(state, check.requiredDeposit, helpers, `Security Deposit: ${card.name}`);
    b.securityDepositHeld = check.requiredDeposit;
    b.activeCardId = card.id;
    b.consecutiveOnTimeCount = 0;
    b.weeklySpendTotal = 0;
    b.manualPaidThisCycle = false;
    b.frozen = false;
    b.cycleDueAt = this.getNextSundayCloseMs(now);

    return { ok: true, card, requiredDeposit: check.requiredDeposit, inquiryDrop };
  }

  static _draftWaterfall(state, amount, helpers, label = '202 Bank Draft') {
    const b = this.ensureBankState(state);
    let rem = Math.max(0, Math.round(amount));
    if (rem === 0) return 0;

    const fromChecking = Math.min(b.checking || 0, rem);
    b.checking -= fromChecking;
    rem -= fromChecking;

    const fromWallet = Math.min(state.cash || 0, rem);
    if (fromWallet > 0) {
      if (helpers?.logTx) helpers.logTx(`${label} (Wallet)`, -fromWallet);
      else state.cash -= fromWallet;
      rem -= fromWallet;
    }

    const fromSavings = Math.min(b.savings || 0, rem);
    b.savings -= fromSavings;
    rem -= fromSavings;

    return amount - rem;
  }
  static chargePurchase(state, amount, merchantName = 'District Purchase') {
    const b = this.ensureBankState(state);
    const card = this.getActiveCard(state);
    const clean = Math.max(1, Math.round(amount || 0));
    if (!card) return { ok: false, reason: 'No active credit card.' };
    if (b.frozen) return { ok: false, reason: 'Card is frozen due to past-due balance.' };

    const limit = this.getEffectiveCreditLimit(state);
    const avail = Math.max(0, limit - (b.statementBalance || 0));
    if (clean > avail) {
      return { ok: false, reason: `Declined: Exceeds available credit ($${avail.toLocaleString()} left).` };
    }

    b.statementBalance += clean;
    b.weeklySpendTotal = (b.weeklySpendTotal || 0) + clean;
    const cb = Number((clean * (card.baseCashback || 0.01)).toFixed(2));
    b.cashbackPool = Number(((b.cashbackPool || 0) + cb).toFixed(2));

    if (b.statementBalance / limit > 0.70 && !b.highUtilDippedThisCycle) {
      b.highUtilDippedThisCycle = true;
      b.creditScore = Math.max(300, b.creditScore - 5);
    }

     return { ok: true, charged: clean, cardName: card.name, cashbackEarned: cb, merchantName };
  }

  static chargeCreditCard(state, amount, merchantName = 'District Purchase') {
    return this.chargePurchase(state, amount, merchantName);
  }

  static payManualChunk(state, amount, helpers) {

    const b = this.ensureBankState(state);
    const card = this.getActiveCard(state);
    if (!card) return { ok: false, reason: 'No active credit card.' };
    if ((b.statementBalance || 0) <= 0) return { ok: false, reason: 'Your balance is already $0!' };

    const now = Date.now();
    const cooldownMs = 24 * 60 * 60 * 1000;
    if (b.lastManualPayAt && now - b.lastManualPayAt < cooldownMs) {
      const hrsLeft = Math.ceil((cooldownMs - (now - b.lastManualPayAt)) / 3600000);
      return { ok: false, reason: `1 manual payment allowed per 24h (${hrsLeft}h remaining).` };
    }

    const desired = Math.min(b.statementBalance, Math.max(1, Math.round(amount || b.statementBalance)));
    const totalLiquid = (b.checking || 0) + (state.cash || 0) + (b.savings || 0);
    if (totalLiquid < desired) {
      return { ok: false, reason: `Insufficient combined funds across Checking + Wallet + Savings ($${totalLiquid.toLocaleString()} available).` };
    }

    this._draftWaterfall(state, desired, helpers, `Card Payment (${card.name})`);
    b.statementBalance = Math.max(0, b.statementBalance - desired);
    b.lastManualPayAt = now;
    b.manualPaidThisCycle = true;
    if (b.statementBalance === 0) b.frozen = false;

    return { ok: true, paid: desired, remaining: b.statementBalance };
  }

  static redeemCashback(state, helpers) {
    const b = this.ensureBankState(state);
    const payout = Math.floor(b.cashbackPool || 0);
    if (payout < 1) return { ok: false, reason: 'Earn at least $1.00 in cashback first.' };
    b.cashbackPool = Number((b.cashbackPool - payout).toFixed(2));
    if (helpers?.logTx) helpers.logTx('Credit Card Cashback Redeemed', payout);
    else state.cash = (state.cash || 0) + payout;
    return { ok: true, payout };
  }

  static getPendingSavingsInterest(state) {
    const b = this.ensureBankState(state);
    const now = Date.now();
    if (!b.lastInterestClaimAt) b.lastInterestClaimAt = now;
    const elapsedDays = Math.floor((now - b.lastInterestClaimAt) / 86400000);
    const cappedDays = Math.min(7, Math.max(0, elapsedDays));
    const amount = Math.floor((b.savings || 0) * 0.02 * cappedDays);
    return { days: cappedDays, amount };
  }

  static claimSavingsInterest(state, helpers) {
    const b = this.ensureBankState(state);
    const pending = this.getPendingSavingsInterest(state);
    if (pending.days < 1 || pending.amount < 1) {
      return { ok: false, reason: 'Interest accrues 2% every 24h (up to 7 days max). Check back tomorrow!' };
    }
    b.savings = (b.savings || 0) + pending.amount;
    b.lastInterestClaimAt = Date.now();
    if (helpers?.logTx) helpers.logTx(`Savings 2% Daily Interest (${pending.days}d)`, 0);
    return { ok: true, days: pending.days, amount: pending.amount };
  }

  static transferFunds(state, direction, amount, helpers) {
    const b = this.ensureBankState(state);
    const clean = Math.max(1, Math.round(amount));
    if (direction === 'WALLET_TO_CHECKING') {
      if ((state.cash || 0) < clean) return { ok: false, reason: 'Insufficient Wallet Cash.' };
      if (helpers?.logTx) helpers.logTx('Deposit to 202 Checking', -clean);
      else state.cash -= clean;
      b.checking += clean;
      return { ok: true, moved: clean };
    }
    if (direction === 'CHECKING_TO_WALLET') {
      if ((b.checking || 0) < clean) return { ok: false, reason: 'Insufficient Checking balance.' };
      b.checking -= clean;
      if (helpers?.logTx) helpers.logTx('Withdrawal from 202 Checking', clean);
      else state.cash += clean;
      return { ok: true, moved: clean };
    }
    if (direction === 'WALLET_TO_SAVINGS') {
      if ((state.cash || 0) < clean) return { ok: false, reason: 'Insufficient Wallet Cash.' };
      if (helpers?.logTx) helpers.logTx('Deposit to High-Yield Savings (2%/day)', -clean);
      else state.cash -= clean;
      b.savings += clean;
      return { ok: true, moved: clean };
    }
    if (direction === 'SAVINGS_TO_WALLET') {
      if ((b.savings || 0) < clean) return { ok: false, reason: 'Insufficient Savings balance.' };
      b.savings -= clean;
      if (helpers?.logTx) helpers.logTx('Withdrawal from High-Yield Savings', clean);
      else state.cash += clean;
      return { ok: true, moved: clean };
    }
    return { ok: false, reason: 'Invalid transfer direction.' };
  }

  static processBillingCycleCheck(state, helpers) {
    const b = this.ensureBankState(state);
    const card = this.getActiveCard(state);
    const now = Date.now();
    if (!card || now < b.cycleDueAt) return { checked: false };

    const limit = this.getEffectiveCreditLimit(state);
    const metMinSpend = (b.weeklySpendTotal || 0) >= (card.minWeeklySpend || 500);
    const lowUtilBonus = (b.weeklySpendTotal || 0) > 0 && (b.weeklySpendTotal / limit) <= 0.30 ? 4 : 0;

    if ((b.statementBalance || 0) <= 0) {
      let gain = 1;
      if (b.manualPaidThisCycle && metMinSpend) gain = 12 + lowUtilBonus;
      else if (b.manualPaidThisCycle && (b.weeklySpendTotal || 0) > 0) gain = 4;

      b.creditScore = Math.min(850, b.creditScore + gain);
      b.consecutiveOnTimeCount = (b.consecutiveOnTimeCount || 0) + 1;
      b.delinquentCycles = 0;
      b.frozen = false;
      b.weeklySpendTotal = 0;
      b.manualPaidThisCycle = false;
      b.highUtilDippedThisCycle = false;
      b.cycleDueAt = this.getNextSundayCloseMs(now);
      return { checked: true, paidOnTime: true, method: 'MANUAL', scoreGain: gain, newScore: b.creditScore };
    }

    const totalLiquid = (b.checking || 0) + (state.cash || 0) + (b.savings || 0);
    if (totalLiquid >= b.statementBalance) {
      const drafted = this._draftWaterfall(state, b.statementBalance, helpers, `Sunday Bill Day Auto-Pay (${card.name})`);
      b.statementBalance = 0;
      const gain = metMinSpend ? (8 + lowUtilBonus) : 3;
      b.creditScore = Math.min(850, b.creditScore + gain);
      b.consecutiveOnTimeCount = (b.consecutiveOnTimeCount || 0) + 1;
      b.delinquentCycles = 0;
      b.frozen = false;
      b.weeklySpendTotal = 0;
      b.manualPaidThisCycle = false;
      b.highUtilDippedThisCycle = false;
      b.cycleDueAt = this.getNextSundayCloseMs(now);
      return { checked: true, paidOnTime: true, method: 'AUTOPAY', drafted, scoreGain: gain, newScore: b.creditScore };
    }

    const nextWeekMissed = (b.delinquentCycles || 0) + 1;
    if (nextWeekMissed >= 4) {
      const seized = b.securityDepositHeld || 0;
      const unpaid = Math.max(0, b.statementBalance - seized);
      b.collectionsBalance = (b.collectionsBalance || 0) + unpaid;
      b.statementBalance = 0;
      b.securityDepositHeld = 0;
      b.activeCardId = null;
      b.bonusCreditLimit = 0;
      b.delinquentCycles = 0;
      b.consecutiveOnTimeCount = 0;
      b.frozen = false;
      b.creditScore = Math.max(300, b.creditScore - 35);
      b.cycleDueAt = this.getNextSundayCloseMs(now);
      return { checked: true, chargedOff: true, seizedDeposit: seized, collectionsAdded: unpaid, newScore: b.creditScore };
    }

    const lateFee = 250 * Math.pow(2, nextWeekMissed - 1);
    const scorePenalty = nextWeekMissed === 1 ? 12 : (nextWeekMissed === 2 ? 20 : 25);
    const interest = Math.ceil(b.statementBalance * ((card.apr || 0.24) / 52));
    b.statementBalance += lateFee + interest;
    b.creditScore = Math.max(300, b.creditScore - scorePenalty);
    b.delinquentCycles = nextWeekMissed;
    b.consecutiveOnTimeCount = 0;
    if (nextWeekMissed >= 2) b.frozen = true;
    b.weeklySpendTotal = 0;
    b.manualPaidThisCycle = false;
    b.highUtilDippedThisCycle = false;
    b.cycleDueAt = this.getNextSundayCloseMs(now);
    return { checked: true, delinquent: true, weekMissed: nextWeekMissed, lateFee, scorePenalty, newScore: b.creditScore };
  }
}

window.CREDIT_CARD_TIERS = CREDIT_CARD_TIERS;
window.BankingAndCreditEngine = BankingAndCreditEngine;
