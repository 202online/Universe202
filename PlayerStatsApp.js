// Universe202/UI/PlayerStatsApp.js
import { WILD_FISH_SPECIES } from '../Core/WildlifeAndFishCatalog.js';

const FISHING_SAVE_KEY = 'u202_fishing_records_v1';

export class PlayerStatsApp {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
  }

  _getHydratedFishingStats() {
    try {
      const saved = JSON.parse(localStorage.getItem(FISHING_SAVE_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        this.state.fishing = { ...(this.state.fishing || {}), ...saved };
      }
    } catch (_) {}

    const f = this.state.fishing || {};
    const st = f.stats || {};
    return {
      totalCaught: st.totalCaught || 0,
      totalReleased: st.totalReleased || 0,
      totalSoldCash: st.totalSoldCash || 0,
      cratesOpened: st.cratesOpened || 0,
      byTier: { Common: 0, Uncommon: 0, Rare: 0, Legendary: 0, Mythic: 0, ...(st.byTier || {}) },
      byLocation: { SW_PIER: 0, NW_CREEK: 0, NE_LAKE: 0, SE_RIVER: 0, ...(st.byLocation || {}) },
      byTrait: { Standard: 0, 'River-Striped': 0, 'Golden-Scale': 0, 'Neo-202 Iridescent': 0, ...(st.byTrait || {}) },
      bySpecies: st.bySpecies || {},
      uniqueSpeciesCount: Object.keys(st.bySpecies || {}).length,
      totalCatalogSpecies: WILD_FISH_SPECIES.length,
      highScoreCatch: st.highScoreCatch || null,
      heaviestCatch: st.heaviestCatch || null,
      recentHistory: st.recentHistory || []
    };
  }

  openStatsApp(activeTab = 'OVERVIEW') {
    const fishStats = this._getHydratedFishingStats();
    const zimu = this.state.zimuStats || this.state.zimu || {};
    const arcade = this.state.arcadeStats || { gamesPlayed: 0, topScore: 0, secondsPlayed: 0 };

    const tabs = [
      { id: 'OVERVIEW', label: '🏆 Overview & Records' },
      { id: 'SPECIES', label: `🐟 Fish Dex (${fishStats.uniqueSpeciesCount}/${fishStats.totalCatalogSpecies})` },
      { id: 'ZIMU', label: '🃏 ZIMU & Arcade' },
      { id: 'HISTORY', label: '📜 Catch Log' }
    ];

    const tabsHtml = tabs.map((t) => `
      <button class="btn ${activeTab === t.id ? 'active' : ''}" style="font-size:11px; padding:5px 10px;" onclick="window.statsApp.openStatsApp('${t.id}')">
        ${t.label}
      </button>
    `).join('');
    let bodyHtml = '';

    if (activeTab === 'OVERVIEW') {
      const hi = fishStats.highScoreCatch;
      const hv = fishStats.heaviestCatch;
      bodyHtml = `
        <div class="grid-2" style="margin-bottom:10px;">
          <div class="card" style="cursor:default; border-color:#F59E0B;">
            <div style="font-size:10px; color:#94a3b8; font-weight:700;">🏆 ALL-TIME HIGH SCORE CATCH</div>
            ${hi
              ? `<h4 style="margin-top:4px; color:#F59E0B;">${hi.score.toLocaleString()} PTS</h4>
                 <p style="font-size:11px; color:#f8fafc; margin-top:2px;"><strong>${hi.name}</strong> (${hi.rarity})</p>
                 <p style="font-size:10px; color:#94a3b8; margin-top:2px;">${hi.weightLbs} lbs • ${hi.traitLabel} • $${hi.cashValue}</p>`
              : `<p style="font-size:11px; color:#94a3b8; margin-top:6px;">No catches recorded yet.</p>`}
          </div>

          <div class="card" style="cursor:default; border-color:#38BDF8;">
            <div style="font-size:10px; color:#94a3b8; font-weight:700;">⚖️ HEAVIEST SINGLE CATCH</div>
            ${hv
              ? `<h4 style="margin-top:4px; color:#38BDF8;">${hv.weightLbs} LBS</h4>
                 <p style="font-size:11px; color:#f8fafc; margin-top:2px;"><strong>${hv.name}</strong> (${hv.rarity})</p>
                 <p style="font-size:10px; color:#94a3b8; margin-top:2px;">${hv.score.toLocaleString()} pts • ${hv.traitLabel}</p>`
              : `<p style="font-size:11px; color:#94a3b8; margin-top:6px;">No catches recorded yet.</p>`}
          </div>
        </div>

        <div class="card" style="cursor:default; margin-bottom:10px;">
          <h4 style="font-size:12px; margin-bottom:6px;">🎣 Lifetime Fishing Totals</h4>
          <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:6px; font-size:11px; text-align:center;">
            <div style="background:#0f172a; padding:6px; border-radius:8px;"><div style="color:#94a3b8; font-size:10px;">CAUGHT</div><strong>${fishStats.totalCaught}</strong></div>
            <div style="background:#0f172a; padding:6px; border-radius:8px;"><div style="color:#94a3b8; font-size:10px;">SPECIES</div><strong class="cyan">${fishStats.uniqueSpeciesCount}/${fishStats.totalCatalogSpecies}</strong></div>
            <div style="background:#0f172a; padding:6px; border-radius:8px;"><div style="color:#94a3b8; font-size:10px;">RELEASED</div><strong>${fishStats.totalReleased}</strong></div>
            <div style="background:#0f172a; padding:6px; border-radius:8px;"><div style="color:#94a3b8; font-size:10px;">FISH SALES</div><strong class="emerald">$${fishStats.totalSoldCash.toLocaleString()}</strong></div>
          </div>
        </div>

        <div class="grid-2">
          <div class="card" style="cursor:default;">
            <h4 style="font-size:11.5px; margin-bottom:6px;">📊 Catches by Rarity Tier</h4>
            ${['Common', 'Uncommon', 'Rare', 'Legendary', 'Mythic'].map((tier) => `
              <div style="display:flex; justify-content:space-between; font-size:11px; padding:3px 0; border-bottom:1px solid #1e293b;">
                <span>${tier}</span><strong>${fishStats.byTier[tier] || 0}</strong>
              </div>
            `).join('')}
          </div>

          <div class="card" style="cursor:default;">
            <h4 style="font-size:11.5px; margin-bottom:6px;">✨ Catches by Scale Trait &amp; Water</h4>
            ${Object.entries(fishStats.byTrait).map(([trait, cnt]) => `
              <div style="display:flex; justify-content:space-between; font-size:11px; padding:3px 0; border-bottom:1px solid #1e293b;">
                <span>${trait}</span><strong>${cnt}</strong>
              </div>
            `).join('')}
            <div style="margin-top:6px; font-size:10px; color:#94a3b8;">
              SW: ${fishStats.byLocation.SW_PIER || 0} • NW: ${fishStats.byLocation.NW_CREEK || 0} • NE: ${fishStats.byLocation.NE_LAKE || 0} • SE: ${fishStats.byLocation.SE_RIVER || 0} • Crates: ${fishStats.cratesOpened}
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === 'SPECIES') {
      const rows = WILD_FISH_SPECIES.map((sp) => {
        const rec = fishStats.bySpecies[sp.id];
        return `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:5px 0; border-bottom:1px solid #1e293b; font-size:11px; opacity:${rec ? '1' : '0.45'};">
            <span><strong>${rec ? sp.name : '??? Undiscovered'}</strong> <span style="color:#94a3b8;">(${sp.rarity})</span></span>
            <span>${rec ? `Caught: <strong>${rec.count}</strong> • Max: <strong>${rec.heaviestLbs} lbs</strong> • ${rec.bestScore.toLocaleString()} pts` : 'Not caught yet'}</span>
          </div>
        `;
      }).join('');
      bodyHtml = `
        <div class="card" style="cursor:default;">
          <div style="font-size:11px; color:#38BDF8; margin-bottom:6px;">Discovered <strong>${fishStats.uniqueSpeciesCount} of ${fishStats.totalCatalogSpecies}</strong> District Fish Species</div>
          <div style="max-height:280px; overflow-y:auto;">${rows}</div>
        </div>
      `;
    } else if (activeTab === 'ZIMU') {
      const wins = zimu.wins || 0;
      const losses = zimu.losses || 0;
      const totalDuels = wins + losses;
      const winPct = totalDuels > 0 ? Math.round((wins / totalDuels) * 100) : 0;
      const ownedCards = Array.isArray(this.state.zimuDeck) ? this.state.zimuDeck.length : (Array.isArray(this.state.ownedZimuCards) ? this.state.ownedZimuCards.length : 0);

      bodyHtml = `
        <div class="grid-2" style="margin-bottom:10px;">
          <div class="card" style="cursor:default; border-color:#a855f7;">
            <h4 style="font-size:12px; color:#c084fc;">🃏 ZIMU TCG Record</h4>
            <p style="font-size:12px; margin-top:6px;">Record: <strong>${wins}W – ${losses}L</strong> (${winPct}% Win Rate)</p>
            <p style="font-size:11px; color:#94a3b8; margin-top:4px;">Cards Collected: <strong>${ownedCards}</strong> • Win Streak: <strong>${zimu.streak || 0}</strong></p>
          </div>

          <div class="card" style="cursor:default; border-color:#F59E0B;">
            <h4 style="font-size:12px; color:#F59E0B;">🕹️ Arcade Cabinet Records</h4>
            <p style="font-size:12px; margin-top:6px;">High Score: <strong>${(arcade.topScore || 0).toLocaleString()} PTS</strong></p>
            <p style="font-size:11px; color:#94a3b8; margin-top:4px;">Games Played: <strong>${arcade.gamesPlayed || 0}</strong> • Tickets: <strong>${(this.state.arcadeTickets || 0).toLocaleString()}</strong></p>
          </div>
        </div>
      `;
    } else {
      const hist = fishStats.recentHistory;
      bodyHtml = `
        <div class="card" style="cursor:default;">
          <h4 style="font-size:12px; margin-bottom:6px;">📜 Recent Catches (Last ${hist.length})</h4>
          <div style="max-height:280px; overflow-y:auto;">
            ${hist.length === 0
              ? `<p style="font-size:11px; color:#94a3b8;">No catches yet — head to any quadrant fishing spot to cast!</p>`
              : hist.map((c) => `
                  <div style="display:flex; justify-content:space-between; padding:5px 0; border-bottom:1px solid #1e293b; font-size:11px;">
                    <span><strong>${c.name}</strong> <span style="color:#94a3b8;">(${c.rarity} • ${c.weightLbs} lbs • ${c.traitLabel})</span></span>
                    <span class="gold"><strong>${c.score.toLocaleString()} pts</strong> ($${c.cashValue})</span>
                  </div>
                `).join('')}
          </div>
        </div>
      `;
    }

    this.h.openModal('🏆 Universe #202 Player Records & Stats', `
      <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:10px;">${tabsHtml}</div>
      ${bodyHtml}
    `);
  }
}

window.PlayerStatsApp = PlayerStatsApp;
