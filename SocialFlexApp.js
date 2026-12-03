// Universe202/UI/SocialFlexApp.js
// 202-OS SOCIAL SHOWCASE APP ("CHOCOLATE CITY FLEX")
// HORIZONTAL SWIPE FOR MAIN CATEGORIES + TOP DROPDOWNS FOR SUB-CATEGORIES
// STANDALONE READ-ONLY OVERLAY — DOES NOT MODIFY ANY WORLD BUILDINGS OR PORTALS

import { SKILL_CATEGORIES, SkillsManager } from '../Core/SkillsManager.js';
import { RARITY_CONFIG, SPECIES_CONFIG } from '../Core/PetCareAndSitterSystem.js';
import { BankingAndCreditEngine } from '../Core/BankingAndCreditSystem.js';
import { WILD_FISH_SPECIES, AQUARIUM_PET_FISH } from '../Core/WildlifeAndFishCatalog.js';
import { GridlockGarageManager } from '../Core/GridlockGarageCatalog.js';
import { MAYORAL_CANDIDATES } from './Channel1Broadcast.js';
import { ZIMU_100_CARDS } from './ZimuDuelBoard.js';

const FISHING_SAVE_KEY = 'u202_fishing_records_v1';

export const SOCIAL_MAIN_CATEGORIES = [
  {
    id: 'fishing',
    label: '🎣 Fishing & Aquarium',
    subCategories: [
      { id: 'overview', label: 'All Fishing Records' },
      { id: 'rarest', label: 'Rarest (Mythic / Legendary)' },
      { id: 'dex', label: 'Wild Fish Dex (36)' },
      { id: 'aquarium', label: 'Home Aquarium Tank' }
    ]
  },
  {
    id: 'arcade',
    label: '🕹️ Arcade & Tourneys',
    subCategories: [
      { id: 'overview', label: 'All Arcade & Tourneys' },
      { id: 'zimu', label: 'FLUX POINT: ZIMU & Tourneys' },
      { id: 'sauce_run', label: 'Go-Go Carryout Run (1–5)' },
      { id: 'cabinets', label: 'Arcade Cabinets & Tickets' }
    ]
  },
  {
    id: 'pets',
    label: '🐾 Pet Showcase',
    subCategories: [
      { id: 'all', label: 'All Owned Pets' },
      { id: 'rarest', label: 'Rarest Genetics (1-in-X)' },
      { id: 'levels', label: 'Highest Levels & Bond' },
      { id: 'mastery', label: 'Certified Specialists' }
    ]
  },
  {
    id: 'events',
    label: '🏆 Events, Leagues & Flex',
    subCategories: [
      { id: 'racing_derby', label: 'Racing Leagues & Demolition' },
      { id: 'chess_trivia', label: 'Chess, Trivia & Brain Games' },
      { id: 'arena_rpg', label: 'Super Dome, X-Games & RPG' },
         { id: 'turf_civic', label: 'Crew Turf & Civic Events' },
      { id: 'bank_trades', label: 'Central Bank & 12 Trades' },
      { id: 'casino_hotel', label: 'Chroma Club & Hotel Two' }
    ]
  }
];
export class SocialFlexApp {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
    this.activeMainIndex = 0;
    this.selectedSubByMain = {
      fishing: 'overview',
      arcade: 'overview',
      pets: 'all',
      events: 'racing_derby'
    };
    this.reactions = {
      fishing: { fire: 14, trophy: 8, gem: 6 },
      arcade: { fire: 22, trophy: 15, gem: 9 },
      pets: { fire: 19, trophy: 11, gem: 12 },
      events: { fire: 27, trophy: 18, gem: 10 }
    };
  }

  getActiveCategory() {
    return SOCIAL_MAIN_CATEGORIES[this.activeMainIndex] || SOCIAL_MAIN_CATEGORIES[0];
  }

  setMainIndex(idx) {
    const total = SOCIAL_MAIN_CATEGORIES.length;
    this.activeMainIndex = ((idx % total) + total) % total;
    this.openSocialApp();
  }

  setSubCategory(subId) {
    const cat = this.getActiveCategory();
    this.selectedSubByMain[cat.id] = subId;
    this.openSocialApp();
  }

  bumpReaction(catId, key) {
    if (!this.reactions[catId]) this.reactions[catId] = { fire: 1, trophy: 1, gem: 1 };
    this.reactions[catId][key] = (this.reactions[catId][key] || 0) + 1;
    this.openSocialApp();
  }

  _renderReactionStrip(catId) {
    const r = this.reactions[catId] || { fire: 10, trophy: 5, gem: 3 };
    return `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; padding-top:7px; border-top:1px solid rgba(251,191,36,0.22);">
        <span style="font-size:9.5px; color:#e7cba9; letter-spacing:0.04em;">💬 202 ("2") &amp; BlossomKiki hyped this</span>
        <div style="display:flex; gap:5px;">
          <button onclick="window.socialApp.bumpReaction('${catId}','fire')" style="background:#3d1624; border:1px solid #f59e0b; color:#fde68a; border-radius:999px; padding:2px 8px; font-size:10px; cursor:pointer;">🔥 ${r.fire}</button>
          <button onclick="window.socialApp.bumpReaction('${catId}','trophy')" style="background:#3d1624; border:1px solid #f59e0b; color:#fde68a; border-radius:999px; padding:2px 8px; font-size:10px; cursor:pointer;">🏆 ${r.trophy}</button>
          <button onclick="window.socialApp.bumpReaction('${catId}','gem')" style="background:#3d1624; border:1px solid #f59e0b; color:#fde68a; border-radius:999px; padding:2px 8px; font-size:10px; cursor:pointer;">💎 ${r.gem}</button>
        </div>
      </div>
    `;
  }

  _svgFishBadge(traitLabel = 'Standard') {
    const fill =
      traitLabel === 'Neo-202 Iridescent' ? '#e879f9' :
      traitLabel === 'Golden-Scale' ? '#fbbf24' :
      traitLabel === 'River-Striped' ? '#38bdf8' : '#d97706';
    return `
      <svg width="58" height="42" viewBox="0 0 64 44" style="flex-shrink:0; filter:drop-shadow(0 0 8px ${fill}66);">
        <ellipse cx="30" cy="22" rx="20" ry="11" fill="${fill}" />
        <polygon points="48,22 61,11 58,22 61,33" fill="${fill}" />
        <polygon points="26,11 34,4 37,12" fill="#fde68a" opacity="0.85" />
        <circle cx="17" cy="19" r="2.3" fill="#160b10" />
        <path d="M24 14 Q28 22 24 30 M32 13 Q36 22 32 31" stroke="#160b10" stroke-width="1.6" fill="none" opacity="0.45" />
      </svg>
    `;
  }

  _svgDexRing(current, total, label = 'DEX') {
    const pct = total > 0 ? Math.min(1, current / total) : 0;
    const r = 22;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - pct);
    return `
      <svg width="58" height="58" viewBox="0 0 58 58" style="flex-shrink:0;">
        <circle cx="29" cy="29" r="${r}" stroke="#4a1d2e" stroke-width="5" fill="none" />
        <circle cx="29" cy="29" r="${r}" stroke="#fbbf24" stroke-width="5" fill="none"
                stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
                stroke-linecap="round" transform="rotate(-90 29 29)" />
        <text x="29" y="28" text-anchor="middle" fill="#fef3c7" font-size="11" font-weight="800">${current}/${total}</text>
        <text x="29" y="39" text-anchor="middle" fill="#f59e0b" font-size="7.5" font-weight="700">${label}</text>
      </svg>
    `;
  }
  _getFishingStats() {
    try {
      const saved = JSON.parse(localStorage.getItem(FISHING_SAVE_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        this.state.fishing = { ...(this.state.fishing || {}), ...saved };
      }
    } catch (_) {}

    const st = this.state.fishing?.stats || {};
    return {
      totalCaught: st.totalCaught || 0,
      totalReleased: st.totalReleased || 0,
      totalSoldCash: st.totalSoldCash || 0,
      cratesOpened: st.cratesOpened || 0,
      byTier: { Common: 0, Uncommon: 0, Rare: 0, Legendary: 0, Mythic: 0, ...(st.byTier || {}) },
      byTrait: { Standard: 0, 'River-Striped': 0, 'Golden-Scale': 0, 'Neo-202 Iridescent': 0, ...(st.byTrait || {}) },
      bySpecies: st.bySpecies || {},
      uniqueSpeciesCount: Object.keys(st.bySpecies || {}).length,
      totalCatalogSpecies: WILD_FISH_SPECIES.length,
      highScoreCatch: st.highScoreCatch || null,
      heaviestCatch: st.heaviestCatch || null,
      recentHistory: st.recentHistory || []
    };
  }

  _getUnifiedPets() {
    const sysPets = (this.state.petSystem?.pets || []).map((p) => ({
      id: p.id,
      name: p.name,
      speciesLabel: SPECIES_CONFIG[p.species]?.name || p.species,
      icon: SPECIES_CONFIG[p.species]?.icon || '🐾',
      rarityKey: (p.rarity || 'common').toLowerCase(),
      stamp: p.rarityStamp || 'Standard',
      level: p.level || 1,
      xp: p.xp || 0,
      bond: p.bond || 80,
      aura: p.genetics?.aura?.name || 'None',
      detailLine: `Age: ${p.ageLabel || 'Young'} • Aura: ${p.genetics?.aura?.name || 'None'}`
    }));

    const shopPets = (this.state.ownedPets || []).map((p) => {
      const tierToKey = { 1: 'common', 2: 'uncommon', 3: 'rare', 4: 'epic', 5: 'legendary', 6: 'mythic' };
      const rKey = tierToKey[p.species?.tier] || 'common';
      return {
        id: p.uid,
        name: `${p.isBaby ? 'Baby ' : ''}${p.species?.name || 'Pet'}`,
        speciesLabel: p.species?.category || 'Companion',
        icon: '🐾',
        rarityKey: rKey,
        stamp: `${p.traitRarityPct || 0}% Rare`,
        level: p.level || 1,
        xp: p.xp || 0,
        bond: 100,
        aura: p.traitRarityPct > 75 ? '202 Crown Halo' : 'Warm Sunbeam',
        detailLine: p.traitRarityPct > 75 ? '★ +1% Companion Luck Buff Active' : 'Standard Companion'
      };
    });

    return [...sysPets, ...shopPets];
  }

  _getSkillLv(key) {
    const entry = this.state.skills?.[key];
    const xp = typeof entry === 'object' ? (entry.xp || 0) : (Number(entry) || 0);
    return SkillsManager.levelFromXp(xp);
  }
  _renderFishingScreen(subId) {
    const fs = this._getFishingStats();
    const hi = fs.highScoreCatch;
    const hv = fs.heaviestCatch;

    if (subId === 'aquarium') {
      const aq = this.state.ownedAquariumFish || [];
      const rows = aq.length
        ? aq.map((item) => {
            const id = typeof item === 'object' ? item.id : item;
            const spec = AQUARIUM_PET_FISH.find((f) => f.id === id) || (typeof item === 'object' ? item : { name: id, price: 0 });
            return `
              <div style="background:#2a121b; border:1px solid #f59e0b; border-radius:10px; padding:9px;">
                <div style="font-size:12px; font-weight:700; color:#fef3c7;">🐠 ${spec.name}</div>
                <div style="font-size:10.5px; color:#34d399; margin-top:2px;">Tank Value: $${(spec.price || 0).toLocaleString()}</div>
              </div>
            `;
          }).join('')
        : `<p style="font-size:11px; color:#d6b89c; text-align:center; padding:14px;">No Aquarium Pet Fish purchased yet. Visit Twooh Two Pets in Origin Square!</p>`;

      return `
        <div style="background:linear-gradient(135deg,#3b1524,#220f17); border:1.5px solid #fbbf24; border-radius:12px; padding:12px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="font-size:10px; color:#fbbf24; font-weight:800; letter-spacing:0.06em;">RESIDENCE AQUARIUM SHOWCASE</div>
            <div style="font-size:18px; font-weight:900; color:#fffbeb; margin-top:2px;">${aq.length} / ${AQUARIUM_PET_FISH.length} Species</div>
          </div>
          ${this._svgDexRing(aq.length, AQUARIUM_PET_FISH.length, 'TANK')}
        </div>
        <div class="grid-2">${rows}</div>
      `;
    }

    if (subId === 'dex') {
      const rows = WILD_FISH_SPECIES.map((sp) => {
        const rec = fs.bySpecies[sp.id];
        return `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:5px 0; border-bottom:1px solid #3f1928; font-size:11px; opacity:${rec ? '1' : '0.45'};">
            <span><strong style="color:#fef3c7;">${rec ? sp.name : '??? Undiscovered'}</strong> <span style="color:#d6b89c;">(${sp.rarity})</span></span>
            <span style="color:#fde68a;">${rec ? `${rec.count}x • <strong>${rec.heaviestLbs} lbs</strong> • ${rec.bestScore.toLocaleString()} pts` : '—'}</span>
          </div>
        `;
      }).join('');

      return `
        <div style="background:linear-gradient(135deg,#3b1524,#220f17); border:1.5px solid #fbbf24; border-radius:12px; padding:10px 12px; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="font-size:10px; color:#fbbf24; font-weight:800;">POTOMAC &amp; ANACOSTIA FISH DEX</div>
            <div style="font-size:14px; font-weight:800; color:#fffbeb;">${fs.uniqueSpeciesCount} of ${fs.totalCatalogSpecies} Discovered</div>
          </div>
          ${this._svgDexRing(fs.uniqueSpeciesCount, fs.totalCatalogSpecies, 'WILD')}
        </div>
        <div style="background:#261019; border:1px solid #592338; border-radius:10px; padding:8px 10px; max-height:230px; overflow-y:auto;">${rows}</div>
      `;
    }

    if (subId === 'rarest') {
      const apexCatches = fs.recentHistory.filter((c) => ['Mythic', 'Legendary', 'Rare'].includes(c.rarity));
      const rows = apexCatches.length
        ? apexCatches.map((c) => `
            <div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #3f1928; font-size:11px;">
              <span style="color:#fef3c7;"><strong>${c.name}</strong> <span style="color:#fbbf24;">[${c.rarity}]</span> • ${c.weightLbs} lbs (${c.traitLabel})</span>
              <span style="color:#34d399;"><strong>${c.score.toLocaleString()} pts</strong></span>
            </div>
          `).join('')
        : `<p style="font-size:11px; color:#d6b89c; padding:10px 0;">No Rare, Legendary, or Mythic catches logged yet.</p>`;

      return `
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px; margin-bottom:10px; text-align:center;">
          <div style="background:#2a121b; border:1px solid #f43f5e; border-radius:10px; padding:7px;"><div style="font-size:9.5px; color:#fda4af;">MYTHIC</div><strong style="color:#fb7185; font-size:16px;">${fs.byTier.Mythic || 0}</strong></div>
          <div style="background:#2a121b; border:1px solid #fbbf24; border-radius:10px; padding:7px;"><div style="font-size:9.5px; color:#fde68a;">LEGENDARY</div><strong style="color:#fbbf24; font-size:16px;">${fs.byTier.Legendary || 0}</strong></div>
          <div style="background:#2a121b; border:1px solid #38bdf8; border-radius:10px; padding:7px;"><div style="font-size:9.5px; color:#bae6fd;">RARE</div><strong style="color:#38bdf8; font-size:16px;">${fs.byTier.Rare || 0}</strong></div>
        </div>
        <div style="background:#261019; border:1px solid #592338; border-radius:10px; padding:9px;">
          <div style="font-size:11px; font-weight:800; color:#fbbf24; margin-bottom:4px;">👑 TROPHY &amp; RARE CATCH HIGHLIGHTS</div>
          <div style="max-height:190px; overflow-y:auto;">${rows}</div>
        </div>
      `;
    }

    return `
      <div style="background:linear-gradient(135deg,#431627 0%,#240f18 100%); border:1.5px solid #fbbf24; border-radius:12px; padding:11px; margin-bottom:8px; box-shadow:0 6px 18px rgba(245,158,11,0.16);">
        <div style="display:flex; align-items:center; gap:10px;">
          ${this._svgFishBadge(hi?.traitLabel || 'Golden-Scale')}
          <div style="flex:1;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:9.5px; font-weight:800; color:#fbbf24; letter-spacing:0.06em;">👑 ALL-TIME HIGH SCORE CATCH</span>
              <span style="font-size:9.5px; padding:1px 7px; border-radius:999px; background:#78350f; color:#fde68a; font-weight:700;">${hi ? hi.rarity : 'READY'}</span>
            </div>
            ${hi
              ? `<div style="font-size:19px; font-weight:900; color:#fffbeb; margin-top:2px;">${hi.score.toLocaleString()} <span style="font-size:11px; color:#fbbf24;">PTS</span></div>
                 <div style="font-size:11px; color:#f3e8d2;"><strong>${hi.name}</strong> • ${hi.weightLbs} lbs • ${hi.traitLabel}</div>`
              : `<div style="font-size:13px; font-weight:700; color:#fffbeb; margin-top:3px;">Cast at Any Quadrant Pier</div>
                 <div style="font-size:10.5px; color:#d6b89c;">SW Main Pier • NW Creek • NE Lotus Lake • SE River</div>`}
          </div>
        </div>
        ${this._renderReactionStrip('fishing')}
      </div>

      <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:6px; margin-bottom:8px; text-align:center;">
        <div style="background:#2a121b; border:1px solid #592338; border-radius:9px; padding:6px;"><div style="font-size:9px; color:#d6b89c;">CAUGHT</div><strong style="color:#fffbeb;">${fs.totalCaught}</strong></div>
        <div style="background:#2a121b; border:1px solid #592338; border-radius:9px; padding:6px;"><div style="font-size:9px; color:#d6b89c;">HEAVIEST</div><strong style="color:#38bdf8;">${hv ? `${hv.weightLbs}lb` : '0lb'}</strong></div>
        <div style="background:#2a121b; border:1px solid #592338; border-radius:9px; padding:6px;"><div style="font-size:9px; color:#d6b89c;">DEX</div><strong style="color:#fbbf24;">${fs.uniqueSpeciesCount}/${fs.totalCatalogSpecies}</strong></div>
        <div style="background:#2a121b; border:1px solid #592338; border-radius:9px; padding:6px;"><div style="font-size:9px; color:#d6b89c;">SALES</div><strong style="color:#34d399;">$${fs.totalSoldCash.toLocaleString()}</strong></div>
      </div>

      <div style="background:#261019; border:1px solid #592338; border-radius:10px; padding:8px 10px;">
        <div style="font-size:10px; font-weight:800; color:#f59e0b; margin-bottom:4px;">✨ SCALE VARIANTS LOGGED</div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:4px; font-size:10.5px; color:#f3e8d2;">
          ${Object.entries(fs.byTrait).map(([k, v]) => `<div>${k}: <strong style="color:#fde68a;">${v}</strong></div>`).join('')}
        </div>
      </div>
    `;
  }
  _renderArcadeScreen(subId) {
    const sauceScores = this.state.sauceRunHighScores || {};
    const sauceStars = this.state.sauceRunStars || {};
    let totalStars = 0;
    for (let id = 1; id <= 4; id++) {
      const rec = sauceStars[id] || {};
      if (rec[1]) totalStars += 1;
      if (rec[2]) totalStars += 2;
      if (rec[3]) totalStars += 3;
    }

    const stageNames = {
      1: 'Stage 1: Cherry Blossom Parkway',
      2: 'Stage 2: Monument Overpass',
      3: 'Stage 3: Neon Harbor & Pier',
      4: 'Stage 4: Chocolate City Central',
      5: 'Bonus: 202 Freestyle Park'
    };

    const bestSauceScore = Object.values(sauceScores)
      .flat()
      .reduce((max, r) => Math.max(max, r?.score || 0), 0);

    const zimuRankedWins = this.state.zimuRankedWins || 0;
    const zimuUnrankedWins = this.state.zimuUnrankedWins || 0;
    const zimuWins = zimuRankedWins + zimuUnrankedWins;
    const zimuPlayed = this.state.zimuGamesPlayed || zimuWins;
    const zimuTourneyWins = this.state.zimuTournamentsWon || 0;
    const zimuTourneyEntered = this.state.zimuTournamentsEntered || 0;
    const zimuUnique = Object.keys(this.state.zimuCollection || {}).filter((k) => this.state.zimuCollection[k] > 0).length;
    const arcadeStats = this.state.arcadeStats || { gamesPlayed: 0, topScore: 0, secondsPlayed: 0 };

    if (subId === 'sauce_run') {
      const stagesHtml = [1, 2, 3, 4, 5].map((id) => {
        const top = (sauceScores[id] || [])[0];
        return `
          <div style="background:#2a121b; border:1px solid ${top ? '#fbbf24' : '#4a1d2e'}; border-radius:10px; padding:8px 10px; margin-bottom:6px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:11.5px; color:#fffbeb;">🔥 ${stageNames[id]}</strong>
              <span style="color:#fbbf24; font-weight:800; font-size:12px;">${top ? `${top.score.toLocaleString()} PTS` : 'No Record'}</span>
            </div>
            <div style="font-size:10px; color:#e7cba9; margin-top:2px;">
              ${top ? `Rank: <strong style="color:#38bdf8;">${top.rank}</strong> • 🧴${top.cups} Cups • 🤸${top.tricks} Tricks • 💥${top.crashes} Hits` : 'Play Go-Go Carryout Run at any Arcade cabinet.'}
            </div>
          </div>
        `;
      }).join('');

      return `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; font-size:11px; background:#2a121b; padding:7px 10px; border-radius:8px; border:1px solid #f59e0b;">
          <span style="color:#fbbf24;">⭐ STARS: <strong>${totalStars} / 24</strong></span>
          <span style="color:#34d399;">BEST RUN: <strong>${bestSauceScore.toLocaleString()} PTS</strong></span>
        </div>
        <div style="max-height:255px; overflow-y:auto;">${stagesHtml}</div>
      `;
    }

    if (subId === 'zimu') {
      const zimuLv = this._getSkillLv('flux_point_zimu');
      return `
        <div style="background:linear-gradient(135deg,#431627,#240f18); border:1.5px solid #fbbf24; border-radius:12px; padding:11px; margin-bottom:8px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:10px; font-weight:800; color:#fbbf24; letter-spacing:0.06em;">🏆 OFFICIAL FLAGSHIP TOURNAMENTS</span>
            <span style="font-size:10.5px; color:#d8b4fe; font-weight:700;">Duelist Lv.${zimuLv}/100</span>
          </div>
          <div style="font-size:20px; font-weight:900; color:#fffbeb; margin-top:3px;">${zimuTourneyWins} <span style="font-size:12px; color:#fbbf24;">CHAMPIONSHIPS</span> <span style="font-size:11px; color:#d6b89c;">(${zimuTourneyEntered} Entered)</span></div>
          <div style="font-size:11px; color:#f3e8d2; margin-top:3px;">
            Ranked Wins: <strong style="color:#34d399;">${zimuRankedWins}</strong> • Casual Wins: <strong>${zimuUnrankedWins}</strong> (${zimuPlayed} Total Matches)
          </div>
        </div>
        <div class="grid-2">
          <div style="background:#2a121b; border:1px solid #592338; border-radius:10px; padding:9px;">
            <div style="font-size:9.5px; color:#d6b89c;">ZIMU CARD DEX</div>
            <div style="font-size:17px; font-weight:800; color:#38bdf8; margin-top:2px;">${zimuUnique} / ${ZIMU_100_CARDS.length}</div>
            <div style="font-size:10px; color:#e7cba9; margin-top:2px;">Packs Opened: ${this.state.zimuPacksOpened || 0}</div>
          </div>
          <div style="background:#2a121b; border:1px solid #592338; border-radius:10px; padding:9px;">
            <div style="font-size:9.5px; color:#d6b89c;">ACTIVE 48-DECK</div>
            <div style="font-size:17px; font-weight:800; color:#fbbf24; margin-top:2px;">${(this.state.zimuActiveDeck || []).length} / 48</div>
            <div style="font-size:10px; color:#e7cba9; margin-top:2px;">Duelists Beaten: ${(this.state.zimuDefeatedDuelists || []).length}</div>
          </div>
        </div>
      `;
    }

    if (subId === 'cabinets') {
      return `
        <div style="background:linear-gradient(135deg,#431627,#240f18); border:1.5px solid #38bdf8; border-radius:12px; padding:12px; margin-bottom:8px;">
          <div style="font-size:10px; color:#38bdf8; font-weight:800;">NE FLAGSHIP &amp; QUADRANT CABINET RECORD</div>
          <div style="font-size:22px; font-weight:900; color:#fbbf24; margin-top:2px;">${(arcadeStats.topScore || 0).toLocaleString()} <span style="font-size:12px;">PTS</span></div>
          <div style="font-size:11px; color:#f3e8d2; margin-top:4px;">
            Games Played: <strong>${arcadeStats.gamesPlayed || 0}</strong> • Prize Tickets: <strong style="color:#fbbf24;">🎟️ ${(this.state.arcadeTickets || 0).toLocaleString()}</strong>
          </div>
        </div>
        <div style="background:#261019; border:1px solid #592338; border-radius:10px; padding:9px; font-size:10.5px; color:#e7cba9;">
          Covers Twooh Two Alley Hoop-Shoot, Potomac Claw Crane, Foundry Row Outrun Drift, Super Dome Heavy Bag Boxer, Abyssal Kraken &amp; Go-Go Pocket Beat.
        </div>
      `;
    }

    return `
      <div style="background:linear-gradient(135deg,#431627 0%,#240f18 100%); border:1.5px solid #fbbf24; border-radius:12px; padding:11px; margin-bottom:8px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:9.5px; font-weight:800; color:#fbbf24; letter-spacing:0.06em;">🏆 ARCADE &amp; TOURNAMENT CROWN</span>
          <span style="font-size:10px; background:#78350f; color:#fde68a; padding:2px 8px; border-radius:999px; font-weight:700;">🎟️ ${(this.state.arcadeTickets || 0).toLocaleString()}</span>
        </div>
        <div style="font-size:19px; font-weight:900; color:#fffbeb; margin-top:4px;">
          ${zimuTourneyWins} Tourney Titles • ${bestSauceScore.toLocaleString()} Run Best
        </div>
        <div style="font-size:11px; color:#f3e8d2; margin-top:2px;">
          ZIMU Wins: <strong style="color:#34d399;">${zimuWins}</strong> • Go-Go Stars: <strong style="color:#fbbf24;">⭐ ${totalStars}/24</strong> • Cabinet Best: <strong>${(arcadeStats.topScore || 0).toLocaleString()}</strong>
        </div>
        ${this._renderReactionStrip('arcade')}
      </div>

      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px; text-align:center;">
        <div style="background:#2a121b; border:1px solid #592338; border-radius:9px; padding:7px;">
          <div style="font-size:9px; color:#d6b89c;">ZIMU DEX</div>
          <strong style="color:#d8b4fe; font-size:14px;">${zimuUnique}/100</strong>
        </div>
        <div style="background:#2a121b; border:1px solid #592338; border-radius:9px; padding:7px;">
          <div style="font-size:9px; color:#d6b89c;">RANKED WINS</div>
          <strong style="color:#34d399; font-size:14px;">${zimuRankedWins}</strong>
        </div>
        <div style="background:#2a121b; border:1px solid #592338; border-radius:9px; padding:7px;">
          <div style="font-size:9px; color:#d6b89c;">CABINET PLAYS</div>
          <strong style="color:#38bdf8; font-size:14px;">${arcadeStats.gamesPlayed || 0}</strong>
        </div>
      </div>
    `;
  }
  _renderPetsScreen(subId) {
    const pets = this._getUnifiedPets();

    if (subId === 'mastery') {
      const mastery = this.state.petSystem?.specialistMastery || { dog: 0, cat: 0, bird: 0, snake: 0, fish: 0 };
      const compLv = this.state.skills?.companionship?.level || 1;
      return `
        <div style="background:linear-gradient(135deg,#431627,#240f18); border:1.5px solid #fbbf24; border-radius:12px; padding:10px 12px; margin-bottom:8px;">
          <div style="font-size:12.5px; font-weight:800; color:#fffbeb;">★ Species Mastery &amp; Companionship (<span style="color:#34d399;">Lv.${compLv}/99</span>)</div>
          <div style="font-size:10.5px; color:#e7cba9; margin-top:2px;">Reach 50 pts in any species to earn Certified Specialist status.</div>
        </div>
        <div class="grid-2">
          ${Object.entries(SPECIES_CONFIG).map(([key, spec]) => {
            const pts = mastery[key] || 0;
            const certified = pts >= 50;
            return `
              <div style="background:#2a121b; border:1px solid ${certified ? '#10b981' : '#592338'}; border-radius:10px; padding:8px;">
                <strong style="font-size:12px; color:#fffbeb;">${spec.icon} ${spec.name}</strong>
                <div style="font-size:10.5px; color:${certified ? '#34d399' : '#d6b89c'}; margin-top:2px;">
                  ${pts} / 50 pts ${certified ? '• ★ Certified' : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    if (!pets.length) {
      return `<div style="background:#2a121b; border:1px solid #592338; border-radius:12px; text-align:center; padding:18px; color:#e7cba9; font-size:11.5px;">No pets owned yet. Adopt a companion at Twooh Two Pets in Origin Square!</div>`;
    }

    if (subId === 'rarest') {
      pets.sort((a, b) => (RARITY_CONFIG[b.rarityKey]?.rank || 0) - (RARITY_CONFIG[a.rarityKey]?.rank || 0));
    } else if (subId === 'levels') {
      pets.sort((a, b) => b.level - a.level || b.xp - a.xp);
    }

    const hero = pets[0];
    const heroRar = RARITY_CONFIG[hero.rarityKey] || RARITY_CONFIG.common;

    const gridHtml = pets.map((p) => {
      const rar = RARITY_CONFIG[p.rarityKey] || RARITY_CONFIG.common;
      return `
        <div style="background:#2a121b; border:1px solid ${rar.border}; border-radius:10px; padding:8px;">
          <div style="display:flex; justify-content:space-between; font-size:10px;">
            <span style="color:${rar.color}; font-weight:800;">${rar.label}</span>
            <span style="color:#fde68a;">Lv.${p.level}</span>
          </div>
          <div style="font-size:12px; font-weight:700; color:#fffbeb; margin-top:2px;">${p.icon} ${p.name}</div>
          <div style="font-size:10px; color:#e7cba9; margin-top:2px;">${p.stamp}</div>
        </div>
      `;
    }).join('');

    return `
      <div style="background:linear-gradient(135deg,#431627,#240f18); border:1.5px solid ${heroRar.border}; border-radius:12px; padding:11px; margin-bottom:8px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:9.5px; font-weight:800; color:${heroRar.color}; letter-spacing:0.06em; text-transform:uppercase;">
            ${subId === 'levels' ? '⭐ HIGHEST LEVEL COMPANION' : '💎 TOP PET FLEX'}
          </span>
          <span style="font-size:9.5px; padding:2px 8px; border-radius:999px; background:${heroRar.bg}; color:${heroRar.color}; font-weight:700;">
            ${heroRar.label} • ${hero.stamp}
          </span>
        </div>
        <div style="font-size:16px; font-weight:900; color:#fffbeb; margin-top:4px;">${hero.icon} ${hero.name} <span style="font-size:11.5px; color:#fbbf24;">(Lv.${hero.level}/20)</span></div>
        <div style="font-size:10.5px; color:#f3e8d2; margin-top:2px;">${hero.detailLine} • Bond: <strong>${hero.bond}%</strong></div>
        ${this._renderReactionStrip('pets')}
      </div>
      <div class="grid-2" style="max-height:195px; overflow-y:auto;">${gridHtml}</div>
    `;
  }
  _renderEventsAndFlexScreen(subId) {
    if (subId === 'racing_derby') {
      const rl = this.state.racingLeagueStats || this.state.racingStats || {};
      const da = this.state.demolitionStats || this.state.derbyStats || {};
      const drvLv = this._getSkillLv('driving');
      const gridlockLv = this._getSkillLv('gridlock_driving');
      const build = GridlockGarageManager.getBuildStatTotals(this.state, 'default_ride');

      const leagueWins = rl.wins || rl.leagueWins || 0;
      const bestLap = rl.bestLapSec ? `${rl.bestLapSec.toFixed(2)}s` : (rl.bestLap || '—');
      const leagueTier = rl.division || rl.tier || (leagueWins >= 10 ? 'Chocolate City Pro' : 'Foundry Street');
      const derbyWins = da.wins || da.derbyWins || 0;
      const knockouts = da.knockouts || da.wrecks || 0;

      return `
        <div style="background:linear-gradient(135deg,#431627,#240f18); border:1.5px solid #fbbf24; border-radius:12px; padding:11px; margin-bottom:8px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:9.5px; font-weight:800; color:#fbbf24; letter-spacing:0.06em;">🏁 GRIDLOCK COLISEUM MOTORSPORTS</span>
            <span style="font-size:10px; background:#78350f; color:#fde68a; padding:2px 8px; border-radius:999px; font-weight:700;">${leagueTier}</span>
          </div>
          <div style="font-size:18px; font-weight:900; color:#fffbeb; margin-top:4px;">
            ${leagueWins} League Wins • ${derbyWins} Derby Titles
          </div>
          <div style="font-size:10.5px; color:#f3e8d2; margin-top:2px;">
            Driving Lv.${drvLv} • Gridlock Lv.${gridlockLv} • Paint: <strong>${build.paint.name}</strong>
          </div>
          ${this._renderReactionStrip('events')}
        </div>

        <div class="grid-2" style="margin-bottom:8px;">
          <div style="background:#2a121b; border:1px solid #38bdf8; border-radius:10px; padding:9px;">
            <div style="font-size:10px; font-weight:800; color:#38bdf8;">🏎️ RACING LEAGUE</div>
            <div style="font-size:15px; font-weight:800; color:#fffbeb; margin-top:3px;">${leagueWins} Wins</div>
            <div style="font-size:10px; color:#e7cba9; margin-top:2px;">Best Lap: <strong>${bestLap}</strong> • Speed +${build.speedBonus}</div>
          </div>
          <div style="background:#2a121b; border:1px solid #f43f5e; border-radius:10px; padding:9px;">
            <div style="font-size:10px; font-weight:800; color:#fb7185;">💥 DEMOLITION ARENA</div>
            <div style="font-size:15px; font-weight:800; color:#fffbeb; margin-top:3px;">${derbyWins} Wins</div>
            <div style="font-size:10px; color:#e7cba9; margin-top:2px;">Knockouts: <strong>${knockouts}</strong> • Armor +${build.armorBonus}</div>
          </div>
        </div>
      `;
    }

    if (subId === 'chess_trivia') {
      const chess = this.state.chessStats || {};
      const trivia = this.state.triviaStats || {};
      const intLv = this._getSkillLv('intellect');

      const chessWins = chess.wins || 0;
      const chessLosses = chess.losses || 0;
      const chessElo = chess.elo || chess.rating || (1200 + chessWins * 18 - chessLosses * 12);
      const triviaHigh = trivia.highScore || trivia.bestScore || 0;
      const triviaCorrect = trivia.correctAnswers || trivia.wins || 0;
      const triviaStreak = trivia.bestStreak || 0;

      return `
        <div style="background:linear-gradient(135deg,#431627,#240f18); border:1.5px solid #fbbf24; border-radius:12px; padding:11px; margin-bottom:8px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:9.5px; font-weight:800; color:#fbbf24; letter-spacing:0.06em;">🧠 DISTRICT LIBRARY &amp; PLAZA MIND SPORTS</span>
            <span style="font-size:10px; color:#d8b4fe; font-weight:700;">Intellect Lv.${intLv}/100</span>
          </div>
          <div style="font-size:18px; font-weight:900; color:#fffbeb; margin-top:4px;">
            ${chessElo} Chess ELO • ${triviaHigh.toLocaleString()} Trivia Best
          </div>
        </div>

        <div class="grid-2">
          <div style="background:#2a121b; border:1px solid #fbbf24; border-radius:10px; padding:10px;">
            <div style="font-size:11px; font-weight:800; color:#fbbf24;">♟️ CHESS CLUB</div>
            <div style="font-size:16px; font-weight:800; color:#fffbeb; margin-top:4px;">${chessWins}W – ${chessLosses}L</div>
            <div style="font-size:10px; color:#e7cba9; margin-top:3px;">Rating: <strong>${chessElo} ELO</strong></div>
          </div>
          <div style="background:#2a121b; border:1px solid #38bdf8; border-radius:10px; padding:10px;">
            <div style="font-size:11px; font-weight:800; color:#38bdf8;">❓ DISTRICT TRIVIA</div>
            <div style="font-size:16px; font-weight:800; color:#fffbeb; margin-top:4px;">${triviaHigh.toLocaleString()} PTS</div>
            <div style="font-size:10px; color:#e7cba9; margin-top:3px;">Correct: <strong>${triviaCorrect}</strong> • Streak: <strong>${triviaStreak}</strong></div>
          </div>
        </div>
      `;
    }
    if (subId === 'arena_rpg') {
      const bballLv = this._getSkillLv('basketball_33');
      const mmaLv = this._getSkillLv('mma_combat');
      const skateLv = this._getSkillLv('skate_bmx');
      const rpgLv = this._getSkillLv('rpg_elemental');

      return `
        <div class="grid-2" style="margin-bottom:8px;">
          <div style="background:#2a121b; border:1px solid #f59e0b; border-radius:10px; padding:9px;">
            <div style="font-size:11px; font-weight:800; color:#fbbf24;">🏀 SUPER DOME 3V3</div>
            <div style="font-size:14px; font-weight:800; color:#fffbeb; margin-top:3px;">Hoops Lv.${bballLv}</div>
            <div style="font-size:10px; color:#e7cba9; margin-top:2px;">Wins: <strong>${this.state.basketballWins || 0}</strong></div>
          </div>
          <div style="background:#2a121b; border:1px solid #f43f5e; border-radius:10px; padding:9px;">
            <div style="font-size:11px; font-weight:800; color:#fb7185;">🥊 MMA FIGHT NIGHT</div>
            <div style="font-size:14px; font-weight:800; color:#fffbeb; margin-top:3px;">Combat Lv.${mmaLv}</div>
            <div style="font-size:10px; color:#e7cba9; margin-top:2px;">KO Wins: <strong>${this.state.mmaWins || 0}</strong></div>
          </div>
          <div style="background:#2a121b; border:1px solid #38bdf8; border-radius:10px; padding:9px;">
            <div style="font-size:11px; font-weight:800; color:#38bdf8;">🛹 X-GAMES SKATE/BMX</div>
            <div style="font-size:14px; font-weight:800; color:#fffbeb; margin-top:3px;">Park Lv.${skateLv}</div>
            <div style="font-size:10px; color:#e7cba9; margin-top:2px;">Runs: <strong>${this.state.skateRuns || 0}</strong></div>
          </div>
          <div style="background:#2a121b; border:1px solid #10b981; border-radius:10px; padding:9px;">
            <div style="font-size:11px; font-weight:800; color:#34d399;">⚔️ RPG ISLAND</div>
            <div style="font-size:14px; font-weight:800; color:#fffbeb; margin-top:3px;">RPG Lv.${rpgLv}</div>
            <div style="font-size:10px; color:#e7cba9; margin-top:2px;">Caverns: <strong>${this.state.rpgCavernsCleared || 0}</strong> • ${(this.state.rpgCoins || 0)} RC</div>
          </div>
        </div>
      `;
    }

    if (subId === 'turf_civic') {
      const tag = this.state.crewTag;
      const quads = this.state.quadrantControllers || { NW: 'BLSM', NE: 'FLUX', SW: 'TIDE', SE: 'GEAR' };
      const mayor = MAYORAL_CANDIDATES.find((c) => c.id === (this.state.activeMayorId || 'cand_devon')) || MAYORAL_CANDIDATES[0];

      return `
        <div style="background:#2a121b; border:1px solid ${tag ? '#10b981' : '#fbbf24'}; border-radius:11px; padding:10px; margin-bottom:8px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-size:13px; color:#fffbeb;">🛡️ ${tag ? `[${tag}] ${this.state.crewName}` : 'Solo Free Agent'}</strong>
            <span style="font-size:11px; color:#34d399; font-weight:700;">${this.state.crewReputation || 0} Rep</span>
          </div>
          <div style="font-size:10.5px; color:#e7cba9; margin-top:3px;">📺 Channel 1 Mayor: <strong style="color:#fbbf24;">${mayor.name}</strong></div>
        </div>

        <div style="font-size:10px; font-weight:800; color:#fbbf24; margin-bottom:5px;">🗺️ 2x2 QUADRANT TURF MAP (5% SHOP DISCOUNT WHEN CONTROLLED)</div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
          ${['NW', 'NE', 'SW', 'SE'].map((q) => {
            const holder = quads[q] || '—';
            const ours = tag && holder === tag;
            return `
              <div style="background:${ours ? '#064e3b' : '#2a121b'}; border:1.5px solid ${ours ? '#10b981' : '#592338'}; border-radius:9px; padding:9px; text-align:center;">
                <div style="font-size:10px; color:#d6b89c; font-weight:700;">${q} QUADRANT</div>
                <div style="font-size:15px; font-weight:900; color:${ours ? '#34d399' : '#fbbf24'}; margin-top:2px;">[${holder}]</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
    if (subId === 'casino_hotel') {
      const cs = this.state.casinoStats || { handsPlayed: 0, lifetimeNetProfit: 0, biggestWin: 0, jackpotsHit: 0, dailyNetProfit: 0 };
      const ht = this.state.hotelTwo || { totalWeeklyStays: 0, nonSellableBagItems: [], activeStay: null };
      const activeRoom = ht.activeStay ? ht.activeStay.tierId.replace(/_/g, ' ').toUpperCase() : 'No Active Stay';

      return `
        <div style="background:linear-gradient(135deg,#431627,#240f18); border:1.5px solid #fbbf24; border-radius:12px; padding:11px; margin-bottom:8px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:9.5px; font-weight:800; color:#fbbf24; letter-spacing:0.06em;">🎰 CHROMA CLUB HIGH-ROLLER FLEX</span>
            <span style="font-size:10px; background:#78350f; color:#fde68a; padding:2px 8px; border-radius:999px; font-weight:700;">${cs.jackpotsHit || 0} Jackpots</span>
          </div>
          <div style="font-size:18px; font-weight:900; color:#fffbeb; margin-top:4px;">
            Best Win: $${(cs.biggestWin || 0).toLocaleString()}
          </div>
          <div style="font-size:10.5px; color:#f3e8d2; margin-top:2px;">
            Plays: <strong>${cs.handsPlayed || 0}</strong> • Lifetime Net: <strong style="color:${(cs.lifetimeNetProfit || 0) >= 0 ? '#34d399' : '#fb7185'};">${(cs.lifetimeNetProfit || 0) >= 0 ? '+' : ''}$${(cs.lifetimeNetProfit || 0).toLocaleString()}</strong>
          </div>
          ${this._renderReactionStrip('events')}
        </div>

        <div class="grid-2">
          <div style="background:#2a121b; border:1px solid #a855f7; border-radius:10px; padding:9px;">
            <div style="font-size:10px; font-weight:800; color:#d8b4fe;">🏨 HOTEL TWO STATUS</div>
            <div style="font-size:13px; font-weight:800; color:#fffbeb; margin-top:3px;">${activeRoom}</div>
            <div style="font-size:10px; color:#e7cba9; margin-top:2px;">7-Night Stays: <strong>${ht.totalWeeklyStays || 0}</strong></div>
          </div>
          <div style="background:#2a121b; border:1px solid #f59e0b; border-radius:10px; padding:9px;">
            <div style="font-size:10px; font-weight:800; color:#fbbf24;">🎁 NON-SELLABLE BAGS</div>
            <div style="font-size:13px; font-weight:800; color:#fffbeb; margin-top:3px;">${(ht.nonSellableBagItems || []).length} Exclusives</div>
            <div style="font-size:10px; color:#e7cba9; margin-top:2px;">Apparel &amp; Pet Gear</div>
          </div>
        </div>
      `;
    }

    const bank = BankingAndCreditEngine.ensureBankState(this.state);
    const card = BankingAndCreditEngine.getActiveCard(this.state);
    const rating = BankingAndCreditEngine.getCreditRatingLabel(bank.creditScore);
    const tradeKeys = SKILL_CATEGORIES.trade.skills;

    return `
      <div style="background:#2a121b; border:1.5px solid ${rating.color}; border-radius:11px; padding:10px; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center;">
        <div>
          <div style="font-size:9.5px; color:#d6b89c; font-weight:700;">TWOOH TWO CENTRAL BANK</div>
          <div style="font-size:18px; font-weight:900; color:${rating.color};">${bank.creditScore} <span style="font-size:11px;">(${rating.label})</span></div>
          <div style="font-size:10px; color:#f3e8d2;">Card: <strong>${card ? card.name : 'None'}</strong> • Savings: <strong style="color:#38bdf8;">$${(bank.savings || 0).toLocaleString()}</strong></div>
        </div>
        <div style="text-align:right; font-size:10.5px; color:#fde68a;">
          <div>Autos: <strong>${(this.state.ownedVehicles || []).length}</strong></div>
          <div>Outfits: <strong>${(this.state.ownedOutfitIds || ['fit_plaza_casual']).length}</strong></div>
        </div>
      </div>

      <div class="grid-2" style="max-height:175px; overflow-y:auto;">
        ${tradeKeys.map((key) => {
          const lv = this._getSkillLv(key);
          const label = key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
          return `
            <div style="background:#261019; border:1px solid #4a1d2e; border-radius:8px; padding:6px 8px;">
              <div style="display:flex; justify-content:space-between; font-size:10.5px; color:#fffbeb;">
                <span>${label}</span>
                <strong style="color:#fbbf24;">Lv.${lv}</strong>
              </div>
              <div style="height:4px; background:#160b10; border-radius:4px; margin-top:4px;">
                <div style="width:${lv}%; height:100%; background:linear-gradient(90deg,#be123c,#fbbf24);"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }
    openSocialApp() {
    const activeCat = this.getActiveCategory();
    const activeSubId = this.selectedSubByMain[activeCat.id] || activeCat.subCategories.id;

    const mainOptions = SOCIAL_MAIN_CATEGORIES.map((c, idx) =>
      `<option value="${idx}" ${idx === this.activeMainIndex ? 'selected' : ''}>${c.label}</option>`
    ).join('');

    const subOptions = activeCat.subCategories.map((s) =>
      `<option value="${s.id}" ${s.id === activeSubId ? 'selected' : ''}>${s.label}</option>`
    ).join('');

    let bodyHtml = '';
    if (activeCat.id === 'fishing') bodyHtml = this._renderFishingScreen(activeSubId);
    else if (activeCat.id === 'arcade') bodyHtml = this._renderArcadeScreen(activeSubId);
    else if (activeCat.id === 'pets') bodyHtml = this._renderPetsScreen(activeSubId);
    else bodyHtml = this._renderEventsAndFlexScreen(activeSubId);

    const dotsHtml = SOCIAL_MAIN_CATEGORIES.map((_, idx) => `
      <span onclick="window.socialApp.setMainIndex(${idx})"
            style="display:inline-block; width:${idx === this.activeMainIndex ? '20px' : '8px'}; height:8px; border-radius:999px; background:${idx === this.activeMainIndex ? '#fbbf24' : '#592338'}; cursor:pointer; transition:0.2s;"></span>
    `).join('');

    this.h.openModal('📱 202-OS • Social Flex', `
      <div id="u202-social-shell" style="max-width:445px; margin:0 auto; background:linear-gradient(165deg,#2a1019 0%,#160b10 55%,#231118 100%); border:2px solid #fbbf24; border-radius:22px; padding:13px; color:#fffbeb; user-select:none; touch-action:pan-y; box-shadow:0 14px 36px rgba(0,0,0,0.75);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:9px; padding-bottom:7px; border-bottom:1px solid rgba(251,191,36,0.28); font-size:11px;">
          <button class="btn" style="padding:3px 9px; background:#3b1524; border-color:#f59e0b; color:#fde68a;" onclick="window.phone202?.openPhone?.('drawer_0')">← Apps</button>
          <span style="font-weight:900; letter-spacing:0.08em; color:#fbbf24; text-shadow:0 0 10px rgba(251,191,36,0.45);">✦ SOCIAL FLEX ✦</span>
          <button class="btn" style="padding:3px 8px; background:#3b1524; border-color:#f59e0b; color:#fde68a;" onclick="window.phone202?.openPhone?.('home')">⌂</button>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:7px; margin-bottom:10px;">
          <select onchange="window.socialApp.setMainIndex(Number(this.value))"
                  style="background:#2a121b; color:#fef3c7; border:1.5px solid #fbbf24; border-radius:9px; padding:6px 7px; font-size:11.5px; font-weight:800; cursor:pointer;">
            ${mainOptions}
          </select>
          <select onchange="window.socialApp.setSubCategory(this.value)"
                  style="background:#2a121b; color:#fde68a; border:1px solid #9f1239; border-radius:9px; padding:6px 7px; font-size:11.5px; font-weight:600; cursor:pointer;">
            ${subOptions}
          </select>
        </div>

        <div id="u202-social-swipe-area" style="min-height:290px;">
          ${bodyHtml}
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px; padding-top:8px; border-top:1px solid rgba(251,191,36,0.25);">
          <button class="btn" style="padding:4px 11px; background:#3b1524; border-color:#f59e0b; color:#fde68a;" onclick="window.socialApp.setMainIndex(${this.activeMainIndex - 1})">◀</button>
          <div style="display:flex; gap:6px; align-items:center;">${dotsHtml}</div>
          <button class="btn" style="padding:4px 11px; background:#3b1524; border-color:#f59e0b; color:#fde68a;" onclick="window.socialApp.setMainIndex(${this.activeMainIndex + 1})">▶</button>
        </div>
      </div>
    `);

    const swipeArea = document.getElementById('u202-social-swipe-area');
    if (swipeArea) {
      let startX = 0;
      let startY = 0;
      swipeArea.addEventListener('pointerdown', (e) => {
        startX = e.clientX;
        startY = e.clientY;
      });
      swipeArea.addEventListener('pointerup', (e) => {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          this.setMainIndex(this.activeMainIndex + (dx < 0 ? 1 : -1));
        }
      });
    }
  }
}

window.SocialFlexApp = SocialFlexApp;

