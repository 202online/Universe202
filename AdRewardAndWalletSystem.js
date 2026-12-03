// World/AdRewardAndWalletSystem.js — Part 1 of 3
// Clean Wallet item-holder (cash, creditCards, smartTripCard, coupons, lotteryTickets, buffTickets)
// + Reusable Ad & Reward Engine + Global Settings synced to Main Game Settings & Phone Settings.

const STORAGE_KEY = 'u202_wallet_and_ads_v1';

export const AD_REWARD_TIERS = {
  15: {
    seconds: 15,
    label: '15s Quick Ad',
    cash: 200,
    cashPct: 2,
    luckPct: 2,
    durationMs: 3600000,
    coupons: { low: 1, mid: 0, premium: 0 },
    lotteryTickets: 2
  },
  30: {
    seconds: 30,
    label: '30s Standard Ad',
    cash: 500,
    cashPct: 3,
    luckPct: 3,
    durationMs: 3600000,
    coupons: { low: 1, mid: 1, premium: 0 },
    lotteryTickets: 5
  },
  60: {
    seconds: 60,
    label: '60s Feature Ad',
    cash: 1200,
    cashPct: 5,
    luckPct: 5,
    durationMs: 3600000,
    coupons: { low: 1, mid: 1, premium: 1 },
    lotteryTickets: 10
  }
};

export class AdRewardAndWalletSystem {
  constructor(state, helpers) {
    this.state = state || (window.state = window.state || {});
    this.helpers = helpers;

    this.wallet = {
      smartTripCard: false,
      smartTripBalance: 0,
      creditCards: ['202 Starter Debit'],
      coupons: { low: 0, mid: 0, premium: 0 },
      lotteryTickets: 0,
      buffTickets: 0
    };

    // Active buffs & unlocked shop sales tracked separately from Wallet items
    this.activeBuffs = [];
    this.unlockedAdDeals = [];

    this.settings = {
      defaultTravelMode: 'ask',   // 'ask' | 'ads' | 'minigame' | 'scenic' | 'express'
      preferredAdDuration: 30,    // 15 | 30 | 60
      adContentType: 'both',      // 'both' | 'paid' | 'ingame'
      theaterAdMode: 'ads',       // ready for Theater Two & Library 202 reuse
      afkJobAdMode: 'ads'         // ready for future Metro Bus Driver career
    };

    this._load();
    this._exposeGlobals();
    this._injectSettingsHooks();
  }

  _load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.wallet) Object.assign(this.wallet, parsed.wallet);
      if (parsed.settings) Object.assign(this.settings, parsed.settings);
      if (Array.isArray(parsed.unlockedAdDeals)) this.unlockedAdDeals = parsed.unlockedAdDeals;
      if (Array.isArray(parsed.activeBuffs)) {
        const now = Date.now();
        this.activeBuffs = parsed.activeBuffs.filter((b) => b.expiresAt > now);
      }
    } catch (_) {}
  }

  _save() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          wallet: this.wallet,
          settings: this.settings,
          unlockedAdDeals: this.unlockedAdDeals,
          activeBuffs: this.activeBuffs
        })
      );
    } catch (_) {}
  }

  _exposeGlobals() {
    // Clean Wallet Item API (items only — no active buffs or bank logs)
    window.playerWallet = {
      getInventory: () => ({
        cash: Number(this.state?.cash || 0),
        creditCards: [...this.wallet.creditCards],
        smartTripCard: this.wallet.smartTripCard,
        smartTripBalance: this.wallet.smartTripBalance,
        coupons: { ...this.wallet.coupons },
        lotteryTickets: this.wallet.lotteryTickets,
        buffTickets: this.wallet.buffTickets
      }),
      addCoupon: (tier, qty = 1) => {
        if (tier in this.wallet.coupons) {
          this.wallet.coupons[tier] += qty;
          this._save();
        }
      },
      useCoupon: (tier) => {
        if ((this.wallet.coupons[tier] || 0) <= 0) return false;
        this.wallet.coupons[tier] -= 1;
        this._save();
        return true;
      },
      addLotteryTickets: (qty = 1) => {
        this.wallet.lotteryTickets += qty;
        this._save();
      },
      addBuffTickets: (qty = 1) => {
        this.wallet.buffTickets += qty;
        this._save();
      }
    };

    window.adRewardEngine = this;
  }
// World/AdRewardAndWalletSystem.js — Part 2 of 3
  activateSmartTrip(loadAmount = 25) {
    const cost = 10 + loadAmount;
    if (typeof this.state.cash === 'number' && this.state.cash < cost) {
      this.helpers?.addToast?.(`❌ Need <strong>$${cost}</strong> cash for SmarTrip Card + load.`, '#EF4444');
      return false;
    }
    if (typeof this.state.cash === 'number') this.state.cash -= cost;
    this.wallet.smartTripCard = true;
    this.wallet.smartTripBalance += loadAmount;
    this._save();
    this.helpers?.addToast?.(`💳 <strong>202 SmarTrip Card</strong> activated ($${this.wallet.smartTripBalance.toFixed(2)} loaded)!`, '#10B981');
    return true;
  }

  updateSettings(patch) {
    Object.assign(this.settings, patch);
    this._save();
  }

  grantAdTierRewards(seconds = 30, dealId = null) {
    const tier = AD_REWARD_TIERS[seconds] || AD_REWARD_TIERS[30];

    // 1. Cash payout
    if (typeof this.state.cash === 'number') {
      this.state.cash = Number((this.state.cash + tier.cash).toFixed(2));
    }

    // 2. Stacked Coupons (higher tiers include lower tier coupons)
    this.wallet.coupons.low += tier.coupons.low;
    this.wallet.coupons.mid += tier.coupons.mid;
    this.wallet.coupons.premium += tier.coupons.premium;

    // 3. Non-stacking exact Lottery Tickets for chosen tier (2, 5, or 10)
    this.wallet.lotteryTickets += tier.lotteryTickets;

    // 4. 1-Hour Cash & Luck Buffs (tracked separately from Wallet items)
    const expiresAt = Date.now() + tier.durationMs;
    this.activeBuffs = this.activeBuffs.filter((b) => b.expiresAt > Date.now());
    this.activeBuffs.push({
      id: `ad_${tier.seconds}s_${Date.now()}`,
      label: `${tier.label} Boost (+${tier.cashPct}% Cash, +${tier.luckPct}% Luck)`,
      cashPct: tier.cashPct,
      luckPct: tier.luckPct,
      expiresAt
    });

    // 5. Exclusive In-Game Shop Deal Unlock
    if (dealId && !this.unlockedAdDeals.includes(dealId)) {
      this.unlockedAdDeals.push(dealId);
    }

    this._save();
    return tier;
  }

  getActiveBonusTotals() {
    const now = Date.now();
    this.activeBuffs = this.activeBuffs.filter((b) => b.expiresAt > now);
    let cashPct = 0;
    let luckPct = 0;
    for (const b of this.activeBuffs) {
      cashPct += b.cashPct || 0;
      luckPct += b.luckPct || 0;
    }
    return { cashPct, luckPct };
  }

  playAdCutscene({ seconds = 15, contextTitle = '202 Transit Network', onComplete }) {
    const tier = AD_REWARD_TIERS[seconds] || AD_REWARD_TIERS[15];
    const deals = [
      { id: 'DEAL_GALLERIA_25', brand: 'TWOOH TWO GALLERIA', offer: '25% OFF Championship Streetwear (Ad-Unlocked Exclusive)', icon: '🛍️', color: '#10B981' },
      { id: 'DEAL_GARAGE_TUNING', brand: 'GRIDLOCK GARAGE', offer: '20% OFF Twin-Turbo & Suspension Kits (Ad-Unlocked Exclusive)', icon: '🏎️', color: '#F59E0B' },
      { id: 'DEAL_GOGO_COMBO', brand: 'GO-GO CARRYOUT', offer: 'Buy 1 Get 1 Mumbo Wing Box (Ad-Unlocked Exclusive)', icon: '🍗', color: '#F43F5E' },
      { id: 'DEAL_PETSHOP_VIP', brand: '202 PET SHOP', offer: '30% OFF Exotic Pet Accessories (Ad-Unlocked Exclusive)', icon: '🐾', color: '#38BDF8' }
    ];
    const deal = deals[Math.floor(Math.random() * deals.length)];

    const overlay = document.createElement('div');
    overlay.style.cssText =
      'position:fixed;inset:0;z-index:85;background:rgba(2,6,23,0.95);display:flex;align-items:center;justify-content:center;';

    let remaining = Math.min(seconds, 15); // crisp visual countdown scaled smoothly
    const couponSummary = [
      tier.coupons.premium ? '1× Premium Coupon' : '',
      tier.coupons.mid ? '1× Mid Coupon' : '',
      tier.coupons.low ? '1× Low Coupon' : ''
    ].filter(Boolean).join(' + ');

    overlay.innerHTML = `
      <div style="max-width:480px;width:92vw;background:#0f172a;border:2px solid ${deal.color};border-radius:18px;padding:22px;text-align:center;color:#f8fafc;box-shadow:0 24px 60px rgba(0,0,0,0.85);">
        <div style="font-size:11px;letter-spacing:1.5px;color:${deal.color};font-weight:800;">📺 ${contextTitle.toUpperCase()} • ${tier.label.toUpperCase()}</div>
        <div style="font-size:46px;margin:10px 0;">${deal.icon}</div>
        <h3 style="margin:4px 0;font-size:20px;">${deal.brand}</h3>
        <div style="font-size:12.5px;font-weight:800;color:#fbbf24;margin-bottom:8px;">${deal.offer}</div>
        <div style="background:rgba(15,23,42,0.85);border:1px solid #1e293b;border-radius:12px;padding:10px;font-size:12px;color:#cbd5e1;margin-bottom:14px;">
          <div><strong>Rewards:</strong> +$${tier.cash.toLocaleString()} Cash • +${tier.cashPct}% Cash & +${tier.luckPct}% Luck (1 hr)</div>
          <div style="margin-top:4px;color:#38BDF8;"><strong>Wallet Items:</strong> ${couponSummary} • ${tier.lotteryTickets}× Free Lottery Tickets</div>
        </div>
        <button id="u202-ad-claim-btn" disabled style="width:100%;padding:10px;border-radius:10px;border:none;background:#334155;color:#94a3b8;font-weight:800;font-size:13px;cursor:not-allowed;">
          Playing Ad (${remaining}s)...
        </button>
      </div>
    `;
    document.body.appendChild(overlay);

    const claimBtn = overlay.querySelector('#u202-ad-claim-btn');
    const timer = setInterval(() => {
      remaining -= 1;
      if (remaining > 0) {
        claimBtn.textContent = `Playing Ad (${remaining}s)...`;
      } else {
        clearInterval(timer);
        claimBtn.disabled = false;
        claimBtn.style.background = 'linear-gradient(90deg,#0284c7,#10b981)';
        claimBtn.style.color = '#fff';
        claimBtn.style.cursor = 'pointer';
        claimBtn.textContent = `🎁 Claim +$${tier.cash.toLocaleString()} & Wallet Perks →`;
      }
    }, 1000);

    claimBtn.onclick = () => {
      clearInterval(timer);
      this.grantAdTierRewards(seconds, deal.id);
      overlay.remove();
      this.helpers?.addToast?.(
        `🎁 Claimed <strong>+$${tier.cash.toLocaleString()}</strong>, <strong>${tier.lotteryTickets} Lottery Tickets</strong> & Shop Coupons!`,
        '#10B981'
      );
      if (typeof onComplete === 'function') onComplete(tier);
    };
  }
// World/AdRewardAndWalletSystem.js — Part 3 of 3
  renderSettingsMarkup(prefix = 'global') {
    const s = this.settings;
    return `
      <div class="card" style="border-color:#38BDF8;margin-top:8px;">
        <h4 style="color:#38BDF8;margin-bottom:6px;">📺 Global Ad, Transit & Perks Settings</h4>
        <div style="display:flex;flex-direction:column;gap:8px;font-size:12px;">
          <label style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span>Default Transit Experience:</span>
            <select id="${prefix}-ad-travel-mode" style="background:#0f172a;color:#f8fafc;border:1px solid #475569;border-radius:6px;padding:4px 8px;">
              <option value="ask" ${s.defaultTravelMode === 'ask' ? 'selected' : ''}>Ask Every Ride</option>
              <option value="ads" ${s.defaultTravelMode === 'ads' ? 'selected' : ''}>📺 Watch Ads (Earn Cash & Perks)</option>
              <option value="minigame" ${s.defaultTravelMode === 'minigame' ? 'selected' : ''}>🎮 On-Board Mini-Games</option>
              <option value="scenic" ${s.defaultTravelMode === 'scenic' ? 'selected' : ''}>🌆 Scenic Ride (Free)</option>
              <option value="express" ${s.defaultTravelMode === 'express' ? 'selected' : ''}>⚡ Instant Express ($1,000)</option>
            </select>
          </label>
          <label style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span>Bus / Rideshare Ad Length:</span>
            <select id="${prefix}-ad-duration" style="background:#0f172a;color:#f8fafc;border:1px solid #475569;border-radius:6px;padding:4px 8px;">
              <option value="15" ${Number(s.preferredAdDuration) === 15 ? 'selected' : ''}>15s ($200 + Low Coupon + 2 Tickets)</option>
              <option value="30" ${Number(s.preferredAdDuration) === 30 ? 'selected' : ''}>30s ($500 + Mid/Low + 5 Tickets)</option>
              <option value="60" ${Number(s.preferredAdDuration) === 60 ? 'selected' : ''}>60s ($1,200 + All Coupons + 10 Tickets)</option>
            </select>
          </label>
          <label style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span>Ad Content Preference:</span>
            <select id="${prefix}-ad-content" style="background:#0f172a;color:#f8fafc;border:1px solid #475569;border-radius:6px;padding:4px 8px;">
              <option value="both" ${s.adContentType === 'both' ? 'selected' : ''}>Both Paid & In-Game Deals</option>
              <option value="paid" ${s.adContentType === 'paid' ? 'selected' : ''}>Paid Sponsored Perks Only</option>
              <option value="ingame" ${s.adContentType === 'ingame' ? 'selected' : ''}>In-Game Store Sales Only</option>
            </select>
          </label>
          <label style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span>Theater / Library / AFK Modes:</span>
            <select id="${prefix}-ad-other" style="background:#0f172a;color:#f8fafc;border:1px solid #475569;border-radius:6px;padding:4px 8px;">
              <option value="ads" ${s.theaterAdMode === 'ads' ? 'selected' : ''}>Enabled (Earn Perks)</option>
              <option value="minigame" ${s.theaterAdMode === 'minigame' ? 'selected' : ''}>Mini-Game Alternative</option>
              <option value="off" ${s.theaterAdMode === 'off' ? 'selected' : ''}>Skip Ads</option>
            </select>
          </label>
        </div>
      </div>
    `;
  }

  bindSettingsListeners(prefix = 'global') {
    const modeEl = document.getElementById(`${prefix}-ad-travel-mode`);
    const durEl = document.getElementById(`${prefix}-ad-duration`);
    const contentEl = document.getElementById(`${prefix}-ad-content`);
    const otherEl = document.getElementById(`${prefix}-ad-other`);

    modeEl?.addEventListener('change', () => {
      this.updateSettings({ defaultTravelMode: modeEl.value });
      this.helpers?.addToast?.('✅ Saved Global Transit Preference!', '#10B981');
    });
    durEl?.addEventListener('change', () => {
      this.updateSettings({ preferredAdDuration: Number(durEl.value) });
      this.helpers?.addToast?.(`✅ Saved Default Ad Length (${durEl.value}s)!`, '#10B981');
    });
    contentEl?.addEventListener('change', () => {
      this.updateSettings({ adContentType: contentEl.value });
      this.helpers?.addToast?.('✅ Saved Ad Content Preference!', '#10B981');
    });
    otherEl?.addEventListener('change', () => {
      this.updateSettings({ theaterAdMode: otherEl.value, afkJobAdMode: otherEl.value });
      this.helpers?.addToast?.('✅ Saved Theater/Library Ad Preference!', '#10B981');
    });
  }

  openGlobalSettingsModal() {
    const html = `
      <div>
        <p style="font-size:12px;color:#94a3b8;margin-bottom:6px;">
          Changes here sync automatically with your <strong>202-OS Phone Settings</strong> and all Transit / Theater / Library venues.
        </p>
        ${this.renderSettingsMarkup('modal')}
      </div>
    `;
    this.helpers?.openModal?.('⚙️ Global Ad & Transit Settings', html);
    setTimeout(() => this.bindSettingsListeners('modal'), 30);
  }

  _injectSettingsHooks() {
    // Expose global opener & automatically attach into Main Game Settings or Phone Settings when opened
    window.openAdAndTransitSettings = () => this.openGlobalSettingsModal();

    const observer = new MutationObserver(() => {
      const modalBody = document.getElementById('modal-body');
      if (modalBody && /Graphics|Audio|Controls|Settings/i.test(modalBody.textContent || '') && !document.getElementById('game-ad-travel-mode')) {
        const wrap = document.createElement('div');
        wrap.innerHTML = this.renderSettingsMarkup('game');
        modalBody.appendChild(wrap);
        this.bindSettingsListeners('game');
      }

      const phoneScreen = document.querySelector('#phone-screen, .phone-screen, #smartphone-body');
      if (phoneScreen && /Settings|Wallpaper|Ringtone|Volume/i.test(phoneScreen.textContent || '') && !document.getElementById('phone-ad-travel-mode')) {
        const wrap = document.createElement('div');
        wrap.innerHTML = this.renderSettingsMarkup('phone');
        phoneScreen.appendChild(wrap);
        this.bindSettingsListeners('phone');
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
  }
}

export default AdRewardAndWalletSystem;
