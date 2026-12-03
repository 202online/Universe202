// Universe202/UI/Channel1Broadcast.js
// CHANNEL 1 LIVE BROADCAST (:45 DISTRICT NEWS, :50 HUSTLE INTERMISSION) & MAYORAL ELECTIONS

export const MAYORAL_CANDIDATES = [
  {
    id: 'cand_marcus',
    name: 'Marcus Vance-Sterling',
    platform: 'Trade & Infrastructure Expansion',
    decreeTitle: 'District Infrastructure Boom',
    decreePerk: '+15% Trade Shift XP across all 12 Physical Trades',
    slogan: 'Building Twooh Two from the Metro rails up.'
  },
  {
    id: 'cand_elena',
    name: 'Elena Brooks-Chen',
    platform: 'Youth, Arcade & Innovation',
    decreeTitle: 'Origin Square Tech & Arcade Grant',
    decreePerk: '+20% Arcade Tickets & FLUX POINT: ZIMU XP',
    slogan: 'Investing in every creator and duelist in the District.'
  },
  {
    id: 'cand_devon',
    name: 'Devon "Big D" Holloway',
    platform: 'Waterfront, Transit & Small Business',
    decreeTitle: 'Potomac Commerce & Transit Relief',
    decreePerk: 'Free District Metro Rail + +15% SW Pier Angler Tokens',
    slogan: 'Keeping Twooh Two moving and small businesses thriving.'
  }
];

export const DISTRICT_NEWS_BULLETINS = [
  '📡 CHANNEL 1 BREAKING (:45): Go-Go brass echoing across Chuck Brown Plaza as evening crowds gather near the main stage!',
  '📡 CHANNEL 1 BREAKING (:45): High-rarity morphs spotted in the upcoming Twooh Two Pets restock at Origin Square!',
  '📡 CHANNEL 1 BREAKING (:45): Gridlock Coliseum pit crews report record lap times on wet Foundry Row asphalt!',
  '📡 CHANNEL 1 BREAKING (:45): Captain Vance confirms calm tides off the Southwest Pier for deep-channel anglers!',
  '📡 CHANNEL 1 BREAKING (:45): Central Bank reminds cardholders that on-time weekly payoffs unlock higher credit tiers!'
];

export class Channel1BroadcastController {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
    this._lastTriggeredMinuteKey = '';
    this._ensureCivicState();
  }

  _ensureCivicState() {
    this.state.civicVotes = this.state.civicVotes || {
      cand_marcus: 142,
      cand_elena: 138,
      cand_devon: 151
    };
    this.state.playerVotedCandidateId = this.state.playerVotedCandidateId || null;
    this.state.activeMayorId = this.state.activeMayorId || 'cand_devon';
  }

  tick() {
    const now = new Date();
    const min = now.getMinutes();
    const key = `${now.getHours()}:${min}`;
    if (this._lastTriggeredMinuteKey === key) return;

    if (min === 45) {
      this._lastTriggeredMinuteKey = key;
      const headline = DISTRICT_NEWS_BULLETINS[Math.floor(Math.random() * DISTRICT_NEWS_BULLETINS.length)];
      this.h?.addToast?.(headline, '#38BDF8');
    } else if (min === 50) {
      this._lastTriggeredMinuteKey = key;
      this.h?.addToast?.(
        '🎙️ <strong>CHANNEL 1 (:50 HUSTLE INTERMISSION):</strong> Complete your 3 daily shifts (Lv.1 + Lv.2 + Lv.3) before Midnight EST to unlock tomorrow\'s Specialty Cash & Cross-Train XP multipliers!',
        '#F59E0B'
      );
    }
  }
  castMayoralVote(candidateId) {
    this._ensureCivicState();
    const cand = MAYORAL_CANDIDATES.find((c) => c.id === candidateId);
    if (!cand) return;

    if (this.state.playerVotedCandidateId === candidateId) {
      return this.h.addToast(`🗳️ Your ballot is already cast for ${cand.name}!`, '#38BDF8');
    }

    if (this.state.playerVotedCandidateId && this.state.civicVotes[this.state.playerVotedCandidateId] > 0) {
      this.state.civicVotes[this.state.playerVotedCandidateId] -= 1;
    }

    this.state.playerVotedCandidateId = candidateId;
    this.state.civicVotes[candidateId] = (this.state.civicVotes[candidateId] || 0) + 1;

    // Update leading Mayor
    let leaderId = candidateId;
    let topVotes = -1;
    for (const [id, count] of Object.entries(this.state.civicVotes)) {
      if (count > topVotes) {
        topVotes = count;
        leaderId = id;
      }
    }
    this.state.activeMayorId = leaderId;

    this.h.grantSkillXp?.('civic_leadership', 120, 'Cast Mayoral Ballot');
    this.h.grantSkillXp?.('law_policy', 80, 'District Civic Participation');
    this.h.addToast(`🗳️ <strong>Ballot Recorded!</strong> Voted for <strong>${cand.name}</strong> (+120 Civic XP &amp; +80 Law/Policy XP)!`, '#10B981');
    this.openChannel1Hub();
  }

  triggerTestBroadcast() {
    const headline = DISTRICT_NEWS_BULLETINS[Math.floor(Math.random() * DISTRICT_NEWS_BULLETINS.length)];
    this.h.grantSkillXp?.('journalism', 65, 'Channel 1 Live Feed');
    this.h.addToast(`${headline} <span class="emerald">(+65 Journalism XP)</span>`, '#38BDF8');
  }

  openChannel1Hub() {
    this._ensureCivicState();
    const activeMayor = MAYORAL_CANDIDATES.find((c) => c.id === this.state.activeMayorId) || MAYORAL_CANDIDATES[0];
    const now = new Date();
    const min = now.getMinutes();
    const nextNewsMin = min < 45 ? 45 - min : (60 - min) + 45;

    const candidatesHtml = MAYORAL_CANDIDATES.map((c) => {
      const votes = this.state.civicVotes[c.id] || 0;
      const isVoted = this.state.playerVotedCandidateId === c.id;
      const isMayor = this.state.activeMayorId === c.id;
      return `
        <div class="card" style="cursor:default; border-color:${isMayor ? '#F59E0B' : (isVoted ? '#10B981' : '#334155')};">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
            <h4 style="font-size:12.5px;">${isMayor ? '👑 ' : ''}${c.name}</h4>
            <span class="gold" style="font-size:11px;">${votes} Votes</span>
          </div>
          <p style="font-size:10.5px; color:#38BDF8; margin-top:2px;">Platform: <strong>${c.platform}</strong></p>
          <p style="font-size:11px; color:#cbd5e1; margin-top:3px;">"${c.slogan}"</p>
          <p style="font-size:10.5px; color:#10B981; margin-top:4px;">★ Decree: ${c.decreePerk}</p>
          <button class="btn ${isVoted ? '' : 'active'}" style="margin-top:8px; width:100%;"
                  onclick="window.channel1UI.castMayoralVote('${c.id}')">
            ${isVoted ? '✓ Your Active Ballot' : `🗳️ Vote for ${c.name.split(' ')[0]}`}
          </button>
        </div>
      `;
    }).join('');

    this.h.openModal('📺 Channel 1 Live & City Hall Civic Desk', `
      <div class="card" style="cursor:default; border-color:#38BDF8; margin-bottom:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <h4>📡 Channel 1 Live Studio • Next :45 Broadcast in <span class="gold">${nextNewsMin}m</span></h4>
            <p style="font-size:11px; color:#cbd5e1; margin-top:3px;">
              Current District Mayor: <strong class="gold">${activeMayor.name}</strong> • Active Decree: <strong class="emerald">${activeMayor.decreeTitle}</strong> (${activeMayor.decreePerk})
            </p>
          </div>
          <button class="btn active" onclick="window.channel1UI.triggerTestBroadcast()">📡 Tune In Live</button>
        </div>
      </div>
      <h4 style="font-size:11.5px; color:#F59E0B; margin-bottom:6px;">LIVE DISTRICT MAYORAL ELECTION</h4>
      <div class="grid-3">${candidatesHtml}</div>
    `);
  }
}

window.MAYORAL_CANDIDATES = MAYORAL_CANDIDATES;
window.Channel1BroadcastController = Channel1BroadcastController;
