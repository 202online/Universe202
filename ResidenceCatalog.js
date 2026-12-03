// Universe202/Housing/ResidenceCatalog.js
// UNIVERSE #202 HOUSING & RESIDENCE CATALOG (TIERS 1–5)
// UNLOCKS MY RESIDENCE APP ON 202-OS SMARTPHONE, GARAGE SLOTS & HOME SPAWN TOGGLE
export const QUADRANT_RESIDENCE_ZONES = {
  NW: { code: 'NW', label: 'Northwest (Uptown Ridge)',      spawnCoords: { x: -145, y: 0.25, z: 224 } },
  NE: { code: 'NE', label: 'Northeast (The Norf)',          spawnCoords: { x: 145,  y: 0.25, z: 224 } },
  SW: { code: 'SW', label: 'Southwest (Southside Harbor)',  spawnCoords: { x: -145, y: 0.25, z: -224 } },
  SE: { code: 'SE', label: 'Southeast (Southside Foundry)', spawnCoords: { x: 145,  y: 0.25, z: -224 } }
};

export const RESIDENCE_TIERS = [
  {
    tier: 1,
    id: 'res_t1_studio',
    name: 'Metro Line Studio',
    neighborhood: 'Chuck Brown Plaza (Central)',
    price: 8500,
    garageSlots: 1,
    spawnCoords: { x: -18, y: 0.25, z: -38 },
    perks: 'Unlocks My Residence app on 202-OS • 1-Car Street Bay • Home Spawn Toggle',
    desc: 'Compact modern studio steps from the Central Metro concourse.'
  },
  {
    tier: 2,
    id: 'res_t2_rowhouse',
    name: 'Blossom Heights Rowhouse',
    neighborhood: 'Blossom Heights (NW)',
    price: 28000,
    garageSlots: 2,
    spawnCoords: { x: -88, y: 0.25, z: 78 },
    perks: '2-Car Private Driveway • Home Kitchen Prep Counter (+10% Culinary XP)',
    desc: 'Classic brick District rowhouse with a front stoop and private two-car pad.'
  },
  {
    tier: 3,
    id: 'res_t3_loft',
    name: 'Foundry Industrial Loft',
    neighborhood: 'Foundry Row (SE)',
    price: 75000,
    garageSlots: 4,
    spawnCoords: { x: 88, y: 0.25, z: -85 },
    perks: '4-Vehicle Chop-Shop Lift Garage • In-House Arcade Cabinet & ZIMU Table',
    desc: 'Converted brick warehouse loft with roll-up garage doors and workshop bay.'
  },
  {
    tier: 4,
    id: 'res_t4_waterfront',
    name: 'Harbor Point Villa',
    neighborhood: 'The Waterfront (SW)',
    price: 210000,
    garageSlots: 6,
    spawnCoords: { x: -155, y: 0.25, z: -115 },
    perks: '6-Vehicle Garage + Private Boat Slip • +1% Passive Home Comfort Luck',
    desc: 'Glass-walled waterfront villa overlooking the Southwest Pier and marina.'
  },
  {
    tier: 5,
    id: 'res_t5_penthouse',
    name: 'Twooh Two Sky Penthouse',
    neighborhood: 'Origin Square (NE)',
    price: 650000,
    garageSlots: 10,
    spawnCoords: { x: 85, y: 0.25, z: 85 },
    perks: '10-Vehicle Vault Garage + Private Rooftop Helipad • +2% Penthouse VIP Luck',
    desc: 'Full-floor panoramic penthouse crowning Origin Square with private helipad.'
  }
];
export class ResidenceManager {
  constructor(state, avatarMgr, helpers) {
    this.state = state;
    this.avatarMgr = avatarMgr;
    this.h = helpers;
  }

  getOwnedTier() {
    return this.state.ownedResidenceTier || 0;
  }

  getCurrentResidence() {
    const t = this.getOwnedTier();
    return RESIDENCE_TIERS.find((r) => r.tier === t) || null;
  }

  getGarageCapacity() {
    const res = this.getCurrentResidence();
    return res ? res.garageSlots : 0;
  }

  purchaseResidence(tierNum, useCreditCard = false) {
    const target = RESIDENCE_TIERS.find((r) => r.tier === tierNum);
    if (!target) return;

    const currentTier = this.getOwnedTier();
    if (tierNum <= currentTier) {
      return this.h.addToast(`🏠 You already own Tier ${currentTier} (${this.getCurrentResidence().name})!`, '#F59E0B');
    }

    // Trade-in credit of 50% from previously owned residence
    const prevRes = this.getCurrentResidence();
    const tradeInCredit = prevRes ? Math.round(prevRes.price * 0.5) : 0;
    const netCost = Math.max(500, target.price - tradeInCredit);

    if (useCreditCard && window.BankingAndCreditEngine) {
      const chargeRes = window.BankingAndCreditEngine.chargeCreditCard(
        this.state,
        netCost,
        `Realty: ${target.name}`,
        'housing'
      );
      if (!chargeRes.ok) {
        return this.h.addToast(`💳 ${chargeRes.reason}`, '#F59E0B');
      }
    } else {
      if ((this.state.cash || 0) < netCost) {
        return this.h.addToast(`🏠 Need $${netCost.toLocaleString()} Wallet Cash for ${target.name}!`, '#F59E0B');
      }
      this.h.logTx(`Residence Purchase: ${target.name}`, -netCost);
    }

    this.state.ownedResidenceTier = target.tier;
    this.state.spawnLocation = 'MY_HOME';
    if (this.state.unlockedPhoneApps) this.state.unlockedPhoneApps.residence = true;

    this.h.grantSkillXp?.('urban_planning', 150 * target.tier, `Acquired ${target.name}`);
    this.h.addToast(
      `🏠 <strong>Welcome Home!</strong> Purchased <strong>${target.name}</strong> (${target.garageSlots} Garage Slots) • 202-OS My Residence App Unlocked!`,
      '#10B981'
    );
    this.openRealtyHub();
  }

  teleportToHome() {
    const res = this.getCurrentResidence();
    if (!res) {
      return this.h.addToast('Purchase a Tier 1+ Residence first!', '#F59E0B');
    }
    if (this.avatarMgr?.playerRoot) {
      this.avatarMgr.playerRoot.position.set(res.spawnCoords.x, res.spawnCoords.y, res.spawnCoords.z);
      window.vehicleMgr?.snapToNearestRoad?.();
    }
    this.h.addToast(`🏠 Arrived at <strong>${res.name}</strong> (${res.neighborhood})!`, '#38BDF8');
    this.h.closeModal();
  }

  toggleSpawnPreference() {
    if (this.getOwnedTier() < 1) {
      return this.h.addToast('Purchase a Tier 1+ Residence first!', '#F59E0B');
    }
    this.state.spawnLocation = this.state.spawnLocation === 'MY_HOME' ? 'CHUCK_BROWN_PLAZA' : 'MY_HOME';
    this.h.addToast(
      `📍 Default Spawn set to <strong>${this.state.spawnLocation === 'MY_HOME' ? 'My Residence' : 'Chuck Brown Plaza'}</strong>.`,
      '#10B981'
    );
    this.openRealtyHub();
  }

  openRealtyHub() {
    const currentTier = this.getOwnedTier();
    const currentRes = this.getCurrentResidence();
    const hasCard = Boolean(window.BankingAndCreditEngine?.getActiveCard?.(this.state));
    const ownedVehiclesCount = (this.state.ownedVehicles || []).length;

    const statusBanner = currentRes ? `
      <div class="card" style="cursor:default; border-color:#10B981; margin-bottom:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <h4>🏠 Current Home: <span class="emerald">${currentRes.name} (Tier ${currentRes.tier})</span></h4>
            <p style="font-size:11px; color:#cbd5e1; margin-top:2px;">
              📍 ${currentRes.neighborhood} • Garage: <strong>${ownedVehiclesCount} / ${currentRes.garageSlots} Slots</strong> •
              Default Spawn: <strong class="cyan">${this.state.spawnLocation === 'MY_HOME' ? 'My Residence' : 'Chuck Brown Plaza'}</strong>
            </p>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button class="btn active" onclick="window.residenceMgr.teleportToHome()">🚪 Go Home</button>
            <button class="btn active" style="border-color:#F59E0B;" onclick="window.helpers?.closeModal?.(); window.interiorDecorator?.open?.()">🛋️ Decorate Interior</button>
            <button class="btn" onclick="window.residenceMgr.toggleSpawnPreference()">Toggle Spawn</button>
          </div>
        </div>
      </div>
    ` : `
      <div class="card" style="cursor:default; border-color:#F59E0B; margin-bottom:12px;">
        <h4>🏙️ District #202 Realty &amp; Housing Market</h4>
        <p style="font-size:11px; color:#cbd5e1; margin-top:2px;">
          Purchase your first Tier 1 residence to unlock the <strong>🏠 My Residence</strong> app on your 202-OS Smartphone, private garage storage, and home spawn points!
        </p>
      </div>
    `;

    const tiersHtml = RESIDENCE_TIERS.map((r) => {
      const owned = currentTier >= r.tier;
      const isCurrent = currentTier === r.tier;
      const tradeIn = currentRes && !owned ? Math.round(currentRes.price * 0.5) : 0;
      const netPrice = Math.max(500, r.price - tradeIn);

      return `
        <div class="card" style="cursor:default; border-color:${isCurrent ? '#10B981' : (owned ? '#334155' : '#38BDF8')};">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
            <h4 style="font-size:12.5px;">Tier ${r.tier}: ${r.name}</h4>
            <span class="gold" style="font-size:11px;">$${netPrice.toLocaleString()}${tradeIn > 0 ? ' (w/ Trade-In)' : ''}</span>
          </div>
          <p style="font-size:10.5px; color:#94a3b8; margin-top:2px;">📍 ${r.neighborhood} • 🚗 <strong>${r.garageSlots} Garage Slots</strong></p>
          <p style="font-size:11px; color:#cbd5e1; margin-top:4px;">${r.desc}</p>
          <p style="font-size:10.5px; color:#10B981; margin-top:4px;">★ ${r.perks}</p>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;">
            ${owned
              ? `<span class="emerald" style="font-size:11px;">${isCurrent ? '✓ Current Residence' : '✓ Surpassed Tier'}</span>`
              : `
                <button class="btn active" style="padding:4px 10px;" onclick="window.residenceMgr.purchaseResidence(${r.tier}, false)">Buy Cash</button>
                ${hasCard ? `<button class="btn" style="padding:4px 10px;" onclick="window.residenceMgr.purchaseResidence(${r.tier}, true)">💳 Credit Card</button>` : ''}
              `
            }
          </div>
        </div>
      `;
    }).join('');

    this.h.openModal('🏠 District #202 Housing & Realty', statusBanner + `<div class="grid-2">${tiersHtml}</div>`);
  }
}

window.RESIDENCE_TIERS = RESIDENCE_TIERS;
window.ResidenceManager = ResidenceManager;
window.QUADRANT_RESIDENCE_ZONES = QUADRANT_RESIDENCE_ZONES;
