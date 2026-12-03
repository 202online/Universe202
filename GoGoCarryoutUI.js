// Universe202/UI/GoGoCarryoutUI.js
// GO-GO CARRYOUT ($500-$5,000) & TWOOH TWO GALLERIA MALL CENTRAL SHOPPING HUB (+2% FOOD COURT)

export const CARRYOUT_UNIVERSAL_ITEMS = [
  {
    id: 'food_mumbo_wings',
    name: '4-Piece Chicken Wings & Fries w/ Mumbo Sauce',
    basePrice: 5000,
    buffLabel: 'TOP FOOD BUFF • +100 Energy & Max Activity XP Boost (25m)',
    energy: 100,
    xpBoostPct: 12,
    durationMins: 25
  },
  {
    id: 'food_half_half',
    name: 'Large Half & Half',
    basePrice: 3500,
    buffLabel: 'TOP DRINK BUFF • Full Stamina, +15% Sprint & Cooldown Cut (25m)',
    energy: 85,
    speedBoostPct: 15,
    durationMins: 25
  },
  {
    id: 'food_steak_cheese',
    name: 'Steak & Cheese Sub ("Fully Loaded" w/ Hots)',
    basePrice: 2400,
    buffLabel: 'HIGH BUFF • +75 Energy & +8% Hustle Payouts (20m)',
    energy: 75,
    xpBoostPct: 8,
    durationMins: 20
  },
  {
    id: 'food_half_smoke',
    name: 'All-Beef Half-Smoke w/ Chili, Mustard & Onions',
    basePrice: 1800,
    buffLabel: 'MID-HIGH BUFF • +60 Energy & +6% Activity XP (15m)',
    energy: 60,
    xpBoostPct: 6,
    durationMins: 15
  }
];

export const CARRYOUT_QUAD_SPECIALTIES = {
  NE: [
    { id: 'food_steamed_shrimp', name: 'Old Bay Steamed Shrimp Basket (1/2 lb)', basePrice: 3200, buffLabel: 'HIGH BUFF • +80 Energy & +9% Activity XP (20m)', energy: 80, xpBoostPct: 9, durationMins: 20 },
    { id: 'food_lake_trout', name: 'Crispy Lake Trout Box', basePrice: 2100, buffLabel: 'MID-HIGH BUFF • +65 Energy & +7% Activity XP (15m)', energy: 65, xpBoostPct: 7, durationMins: 15 },
    { id: 'food_chopped_cheese', name: 'Loaded Chopped Cheese Hero', basePrice: 1500, buffLabel: 'MID BUFF • +50 Energy & +5% Activity XP (15m)', energy: 50, xpBoostPct: 5, durationMins: 15 },
    { id: 'food_sp_fries', name: 'Seasoned Fries w/ Salt, Pepper & Ketchup', basePrice: 500, buffLabel: 'STARTER BUFF • +25 Energy & +3% Sprint Speed (10m)', energy: 25, speedBoostPct: 3, durationMins: 10 }
  ],
  NW: [
    { id: 'food_crab_cake', name: 'Jumbo Lump Crab Cake Platter', basePrice: 4200, buffLabel: 'ELITE BUFF • +90 Energy & +10% Activity XP (20m)', energy: 90, xpBoostPct: 10, durationMins: 20 },
    { id: 'food_beef_tibs', name: 'Spiced Beef Tibs & Injera Platter', basePrice: 2800, buffLabel: 'HIGH BUFF • +75 Energy & +8% Activity XP (20m)', energy: 75, xpBoostPct: 8, durationMins: 20 },
    { id: 'food_rotisserie_half', name: 'Charcoal Rotisserie Half-Chicken & Yuca', basePrice: 2200, buffLabel: 'MID-HIGH BUFF • +65 Energy & +7% Activity XP (15m)', energy: 65, xpBoostPct: 7, durationMins: 15 },
    { id: 'food_ham_biscuits', name: 'Country Ham & Cheddar Biscuits (2-Pc)', basePrice: 850, buffLabel: 'LIGHT BUFF • +35 Energy & +4% Activity XP (10m)', energy: 35, xpBoostPct: 4, durationMins: 10 }
  ],
  SW: [
    { id: 'food_softshell_crab', name: 'Crispy Soft-Shell Crab Sandwich', basePrice: 3800, buffLabel: 'ELITE BUFF • +88 Energy & +10% Activity XP (20m)', energy: 88, xpBoostPct: 10, durationMins: 20 },
    { id: 'food_oyster_poboy', name: 'Fried Oyster & Shrimp Po\'Boy', basePrice: 3000, buffLabel: 'HIGH BUFF • +78 Energy & +9% Activity XP (20m)', energy: 78, xpBoostPct: 9, durationMins: 20 },
    { id: 'food_oldbay_wings', name: 'Old Bay Honey Butter Chicken Box', basePrice: 1900, buffLabel: 'MID-HIGH BUFF • +60 Energy & +6% Activity XP (15m)', energy: 60, xpBoostPct: 6, durationMins: 15 },
    { id: 'food_whiting_sub', name: 'Crispy Fried Whiting Fish Sub', basePrice: 1600, buffLabel: 'MID BUFF • +52 Energy & +5% Activity XP (15m)', energy: 52, xpBoostPct: 5, durationMins: 15 }
  ],
  SE: [
    { id: 'food_oxtails_mac', name: 'Braised Oxtails & Baked Mac Platter', basePrice: 4500, buffLabel: 'ELITE BUFF • +95 Energy & +11% Activity XP (25m)', energy: 95, xpBoostPct: 11, durationMins: 25 },
    { id: 'food_pit_beef', name: 'Pit Beef Sandwich w/ Tiger Sauce', basePrice: 2600, buffLabel: 'HIGH BUFF • +72 Energy & +8% Activity XP (20m)', energy: 72, xpBoostPct: 8, durationMins: 20 },
    { id: 'food_pulled_pork', name: 'Hickory Pulled Pork & Vinegar BBQ Plate', basePrice: 2000, buffLabel: 'MID-HIGH BUFF • +62 Energy & +7% Activity XP (15m)', energy: 62, xpBoostPct: 7, durationMins: 15 },
    { id: 'food_hot_tenders', name: 'Spicy Hot Chicken Tenders', basePrice: 1200, buffLabel: 'MID BUFF • +45 Energy & +5% Activity XP (12m)', energy: 45, xpBoostPct: 5, durationMins: 12 }
  ]
};
export class GoGoCarryoutController {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
  }

  _getMenuForLocation(quad = 'NE', isMall = false) {
    const markup = isMall ? 1.02 : 1.0;
    const specialties = isMall
      ? [
          ...CARRYOUT_QUAD_SPECIALTIES.NE,
          ...CARRYOUT_QUAD_SPECIALTIES.NW,
          ...CARRYOUT_QUAD_SPECIALTIES.SW,
          ...CARRYOUT_QUAD_SPECIALTIES.SE
        ]
      : (CARRYOUT_QUAD_SPECIALTIES[quad] || CARRYOUT_QUAD_SPECIALTIES.NE);

    return [...CARRYOUT_UNIVERSAL_ITEMS, ...specialties].map((item) => ({
      ...item,
      finalPrice: Math.round(item.basePrice * markup)
    }));
  }

  buyFoodItem(itemId, quad = 'NE', isMall = false, useCreditCard = false) {
    const menu = this._getMenuForLocation(quad, isMall);
    const item = menu.find((i) => i.id === itemId);
    if (!item) return;

    const label = isMall ? `Galleria Food Court: ${item.name}` : `Go-Go Carryout (${quad}): ${item.name}`;
    if (useCreditCard && window.BankingAndCreditEngine) {
      const res = window.BankingAndCreditEngine.chargeCreditCard(this.state, item.finalPrice, label);
      if (!res.ok) return this.h.addToast(`💳 ${res.reason}`, '#F59E0B');
    } else {
      if ((this.state.cash || 0) < item.finalPrice) {
        return this.h.addToast(`🍗 Need $${item.finalPrice.toLocaleString()} Wallet Cash for ${item.name}!`, '#F59E0B');
      }
      this.h.logTx(label, -item.finalPrice);
    }

    this.state.energy = Math.min(100, (this.state.energy || 70) + (item.energy || 50));
    this.state.activeFoodBuff = {
      name: item.name,
      xpBoostPct: item.xpBoostPct || 0,
      speedBoostPct: item.speedBoostPct || 0,
      expiresAt: Date.now() + (item.durationMins || 15) * 60000
    };

    this.h.addToast(`🍗 Ate <strong>${item.name}</strong>! (${item.buffLabel})`, '#10B981');
    if (isMall) this.openMallHub('food');
    else this.openMenu(quad);
  }

  openMenu(quad = 'NE') {
    const q = ['NE', 'NW', 'SW', 'SE'].includes(quad) ? quad : 'NE';
    const menu = this._getMenuForLocation(q, false);
    const hasCard = Boolean(window.BankingAndCreditEngine?.getActiveCard?.(this.state));

    const cardsHtml = menu.map((item) => `
      <div class="card" style="cursor:default; border-color:${item.basePrice >= 3500 ? '#F59E0B' : '#334155'};">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
          <h4 style="font-size:12px;">${item.name}</h4>
          <span class="gold" style="font-size:11.5px;">$${item.finalPrice.toLocaleString()}</span>
        </div>
        <p style="font-size:10px; color:#38BDF8; margin-top:3px; font-weight:700;">${item.buffLabel}</p>
        <div style="display:flex; gap:6px; margin-top:7px;">
          <button class="btn active" style="padding:4px 9px;" onclick="window.goGoCarryout.buyFoodItem('${item.id}', '${q}', false, false)">Order Cash</button>
          ${hasCard ? `<button class="btn" style="padding:4px 9px;" onclick="window.goGoCarryout.buyFoodItem('${item.id}', '${q}', false, true)">💳 Card</button>` : ''}
        </div>
      </div>
    `).join('');

    this.h.openModal(`🍗 Go-Go Carryout & Grill (${q})`, `
      <p style="font-size:11px; color:#94a3b8; margin-bottom:8px;">Fresh hot plates & Half &amp; Halfs. Every quadrant stocks Mumbo Sauce Wings, Half &amp; Half, and D.C. staples plus rotating specials.</p>
      <div class="grid-2" style="max-height:360px; overflow-y:auto;">${cardsHtml}</div>
    `);
  }

  openMallHub(tab = 'food') {
    const hasCard = Boolean(window.BankingAndCreditEngine?.getActiveCard?.(this.state));
    const fullMenu = this._getMenuForLocation('NE', true);

    const foodHtml = fullMenu.map((item) => `
      <div class="card" style="cursor:default; border-color:${item.basePrice >= 3500 ? '#F59E0B' : '#334155'};">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
          <h4 style="font-size:12px;">${item.name}</h4>
          <span class="gold" style="font-size:11.5px;">$${item.finalPrice.toLocaleString()}</span>
        </div>
        <p style="font-size:10px; color:#38BDF8; margin-top:3px; font-weight:700;">${item.buffLabel}</p>
        <div style="display:flex; gap:6px; margin-top:7px;">
          <button class="btn active" style="padding:4px 9px;" onclick="window.goGoCarryout.buyFoodItem('${item.id}', 'NE', true, false)">Order Cash</button>
          ${hasCard ? `<button class="btn" style="padding:4px 9px;" onclick="window.goGoCarryout.buyFoodItem('${item.id}', 'NE', true, true)">💳 Card</button>` : ''}
        </div>
      </div>
    `).join('');

    this.h.openModal('🏬 Twooh Two Galleria — Central Shopping Hub', `
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
        <button class="btn ${tab === 'food' ? 'active' : ''}" onclick="window.goGoCarryout.openMallHub('food')">🍗 Master Food Court (+2%)</button>
        <button class="btn" onclick="window.wardrobeUI?.openWardrobeHub('Tops', 'ALL')">👕 202 Threads &amp; Kicks</button>
        <button class="btn" onclick="window.wardrobeUI?.openWardrobeHub('Accessories', 'Chains')">💎 Fine Jewelry Vault</button>
        <button class="btn" onclick="window.petShopUI?.openPetShopHub?.()">🐾 Pet Gear &amp; Care</button>
        <button class="btn" onclick="window.interiorDecorator?.openCatalogModal?.()">🛋️ Home &amp; $10k+ Arcades</button>
      </div>
      <p style="font-size:11px; color:#94a3b8; margin-bottom:8px;">Central Galleria Food Court stocks <strong>all 20 Carryout dishes</strong> from every quadrant in one place (+2% convenience markup).</p>
      <div class="grid-2" style="max-height:330px; overflow-y:auto;">${foodHtml}</div>
    `);
  }
}

window.CARRYOUT_UNIVERSAL_ITEMS = CARRYOUT_UNIVERSAL_ITEMS;
window.CARRYOUT_QUAD_SPECIALTIES = CARRYOUT_QUAD_SPECIALTIES;
window.GoGoCarryoutController = GoGoCarryoutController;
