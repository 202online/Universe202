// Universe202/Core/CrewTurfSystem.js
// DISTRICT #202 CREWS ([4-CHAR] TAGS) & QUADRANT TURF CONTROL (5% LOCAL SHOP DISCOUNT)

export const DISTRICT_QUADRANTS = [
  {
    id: 'NW',
    name: 'Northwest Quadrant (Blossom Heights & Super Dome)',
    rivalCrew: 'BLSM',
    rivalLabel: 'Blossom Block Syndicate',
    discountPerk: '5% off Blossom Heights Dining, Super Dome & NW Realty',
    coords: { x: -110, z: 110 }
  },
  {
    id: 'NE',
    name: 'Northeast Quadrant (Origin Square & Ourboretum)',
    rivalCrew: 'FLUX',
    rivalLabel: 'Origin Flux Collective',
    discountPerk: '5% off Grand Twooh Two Arcade, ZIMU Packs & Pet Shop',
    coords: { x: 110, z: 110 }
  },
  {
    id: 'SW',
    name: 'Southwest Quadrant (The Waterfront & X Games Pier)',
    rivalCrew: 'TIDE',
    rivalLabel: 'Potomac Pier Mariners',
    discountPerk: '5% off Waterfront Boats, Tackle & SW Ferry Supplies',
    coords: { x: -110, z: -110 }
  },
  {
    id: 'SE',
    name: 'Southeast Quadrant (Gridlock Coliseum & Foundry Row)',
    rivalCrew: 'GEAR',
    rivalLabel: 'Foundry Iron Tuners',
    discountPerk: '5% off Chop-Shop Mods, Foundry Auto & Coliseum Entry',
    coords: { x: 110, z: -110 }
  }
];

export class CrewTurfController {
  constructor(state, avatarMgr, helpers) {
    this.state = state;
    this.avatarMgr = avatarMgr;
    this.h = helpers;
    this._ensureCrewState();
  }

  _ensureCrewState() {
    this.state.crewTag = this.state.crewTag || null;
    this.state.crewName = this.state.crewName || null;
    this.state.crewReputation = this.state.crewReputation || 0;
    this.state.quadrantControllers = this.state.quadrantControllers || {
      NW: 'BLSM',
      NE: 'FLUX',
      SW: 'TIDE',
      SE: 'GEAR'
    };
  }

  getActiveQuadrantId() {
    const pos = this.avatarMgr?.playerRoot?.position;
    if (!pos) return 'NW';
    const isNorth = pos.z >= 0;
    const isEast = pos.x >= 0;
    if (isNorth && !isEast) return 'NW';
    if (isNorth && isEast) return 'NE';
    if (!isNorth && !isEast) return 'SW';
    return 'SE';
  }

  getLocalShopMultiplier(quadrantId = null) {
    this._ensureCrewState();
    if (!this.state.crewTag) return 1.0;
    const qId = quadrantId || this.getActiveQuadrantId();
    return this.state.quadrantControllers[qId] === this.state.crewTag ? 0.95 : 1.0;
  }

  promptCreateCrew() {
    const rawTag = prompt('Enter a 4-character Crew Tag (e.g., D202, NOVA, PGMD):');
    if (!rawTag) return;
    const cleanTag = rawTag.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 4);
    if (cleanTag.length < 2) {
      return this.h.addToast('Crew tag must be 2–4 letters or numbers!', '#F59E0B');
    }

    const rawName = prompt(`Enter full Crew Name for [${cleanTag}]:`) || `${cleanTag} District Crew`;
    const cleanName = rawName.trim().slice(0, 28) || `${cleanTag} District Crew`;

    this.state.crewTag = cleanTag;
    this.state.crewName = cleanName;
    this.state.crewReputation = Math.max(100, this.state.crewReputation || 0);
    if (this.state.unlockedPhoneApps) this.state.unlockedPhoneApps.crews = true;

    this.h.grantSkillXp?.('civic_leadership', 150, `Founded Crew [${cleanTag}]`);
    this.h.addToast(`🛡️ Founded <strong>[${cleanTag}] ${cleanName}</strong>! 202-OS Crew App Unlocked.`, '#10B981');
    this.openCrewHub();
  }
  claimQuadrantTurf(quadrantId) {
    this._ensureCrewState();
    if (!this.state.crewTag) {
      return this.h.addToast('Found or join a [4-CHAR] Crew first before contesting Quadrant turf!', '#F59E0B');
    }

    const quad = DISTRICT_QUADRANTS.find((q) => q.id === quadrantId);
    if (!quad) return;

    if (this.state.quadrantControllers[quadrantId] === this.state.crewTag) {
      return this.h.addToast(`[${this.state.crewTag}] already controls ${quad.id} Quadrant (5% discount active)!`, '#10B981');
    }

    const civicLv = window.skillsMgr?.getProgressInfo ? (window.skillsMgr.getProgressInfo('civic_leadership').level || 1) : 1;
    const winChance = Math.min(88, 52 + civicLv * 0.5 + (this.state.crewReputation || 0) * 0.02);

    if (Math.random() * 100 <= winChance) {
      this.state.quadrantControllers[quadrantId] = this.state.crewTag;
      this.state.crewReputation = (this.state.crewReputation || 0) + 125;
      this.h.grantSkillXp?.('civic_leadership', 220, `Captured ${quad.id} Quadrant Turf`);
      this.h.addToast(
        `🏴 <strong>Turf Captured!</strong> [${this.state.crewTag}] now controls <strong>${quad.id} Quadrant</strong> (5% Local Shop Discount Active)!`,
        '#10B981'
      );
    } else {
      this.state.crewReputation = (this.state.crewReputation || 0) + 30;
      this.h.grantSkillXp?.('civic_leadership', 65, 'Turf Skirmish');
      this.h.addToast(`🛡️ ${quad.rivalLabel} [${quad.rivalCrew}] held ${quad.id} Quadrant! Gained +30 Crew Rep—try again!`, '#F59E0B');
    }

    this.openCrewHub();
  }

  openCrewHub() {
    this._ensureCrewState();
    const tag = this.state.crewTag;
    const currentQuad = this.getActiveQuadrantId();

    const bannerHtml = tag ? `
      <div class="card" style="cursor:default; border-color:#10B981; margin-bottom:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <h4>🛡️ Active Crew: <span class="gold">[${tag}]</span> ${this.state.crewName}</h4>
            <p style="font-size:11px; color:#cbd5e1; margin-top:2px;">
              Crew Reputation: <strong class="emerald">${this.state.crewReputation} Rep</strong> • Current Location: <strong class="cyan">${currentQuad} Quadrant</strong>
            </p>
          </div>
          <button class="btn" onclick="window.crewSystem.promptCreateCrew()">Rename [4-CHAR] Crew</button>
        </div>
      </div>
    ` : `
      <div class="card" style="cursor:default; border-color:#F59E0B; margin-bottom:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <h4>🛡️ No Active District Crew</h4>
            <p style="font-size:11px; color:#cbd5e1; margin-top:2px;">Create a <strong>[4-CHAR] Crew</strong> to capture Quadrants and unlock a <strong>5% local shop discount</strong>.</p>
          </div>
          <button class="btn active" onclick="window.crewSystem.promptCreateCrew()">+ Form [4-CHAR] Crew</button>
        </div>
      </div>
    `;

    const quadsHtml = DISTRICT_QUADRANTS.map((q) => {
      const holder = this.state.quadrantControllers[q.id] || q.rivalCrew;
      const isOurs = tag && holder === tag;
      return `
        <div class="card" style="cursor:default; border-color:${isOurs ? '#10B981' : '#334155'};">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
            <h4 style="font-size:12px;">${q.name}</h4>
            <span class="${isOurs ? 'emerald' : 'gold'}" style="font-size:11px;">[${holder}]</span>
          </div>
          <p style="font-size:10.5px; color:#94a3b8; margin-top:3px;">★ ${q.discountPerk}</p>
          <button class="btn ${isOurs ? '' : 'active'}" style="margin-top:8px; width:100%;"
                  onclick="window.crewSystem.claimQuadrantTurf('${q.id}')">
            ${isOurs ? '✓ Controlled (5% Discount Active)' : `🏴 Contest ${q.id} Turf vs [${holder}]`}
          </button>
        </div>
      `;
    }).join('');

    this.h.openModal('🛡️ District #202 Crews & Quadrant Turf', bannerHtml + `<div class="grid-2">${quadsHtml}</div>`);
  }
}

window.DISTRICT_QUADRANTS = DISTRICT_QUADRANTS;
window.CrewTurfController = CrewTurfController;
