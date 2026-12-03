// Universe202/UI/GoGoCarryoutRun.js
const DIFFICULTIES = [
  { stars: 1, label: '★ REGULAR', speedMult: 1.0, burnMult: 1.0, timeBonus: 0, color: '#10B981' },
  { stars: 2, label: '★★ EXTRA MUMBO', speedMult: 1.16, burnMult: 1.22, timeBonus: -1.5, color: '#F59E0B' },
  { stars: 3, label: '★★★ GO-GO OVERDRIVE', speedMult: 1.32, burnMult: 1.42, timeBonus: -3.0, color: '#f43f5e' }
];

const LEVELS = [
  {
    id: 1, name: 'Cherry Blossom Parkway', tag: 'STAGE 1', accent: '#f472b6',
    skyTop: '#ff9a8b', skyMid: '#ff6a88', skyBot: '#ffd194',
    buildingPalette: ['#be123c', '#0f766e', '#b45309', '#4338ca'],
    startTime: 20, burnRate: 5.6, baseSpeed: 445, targetDist: 24500, maxScoreRef: 6500, maxTickets: 45,
    desc: 'Cruise past the Tidal Basin blossoms & U Street carryout row.'
  },
  {
    id: 2, name: 'Monument Overpass', tag: 'STAGE 2', accent: '#a855f7',
    skyTop: '#1e1b4b', skyMid: '#6b21a8', skyBot: '#f97316',
    buildingPalette: ['#334155', '#475569', '#1e293b', '#312e81'],
        startTime: 16.5, burnRate: 7.3, baseSpeed: 515, targetDist: 31000, maxScoreRef: 8000, maxTickets: 60,
    desc: 'Dusk run across the Potomac bridges and elevated highway decks.'
  },
  {
    id: 3, name: 'Neon Harbor & Pier', tag: 'STAGE 3', accent: '#38BDF8',
    skyTop: '#020617', skyMid: '#0f172a', skyBot: '#1e3a8a',
    buildingPalette: ['#0f172a', '#1e293b', '#172554', '#111827'],
    startTime: 17.5, burnRate: 8.0, baseSpeed: 555, targetDist: 35500, maxScoreRef: 9500, maxTickets: 75,
    desc: 'Nighttime waterfront dash past the Ferris wheel & Wharf piers.'
  },
  {
    id: 4, name: 'Chocolate City Central', tag: 'BOSS STAGE', accent: '#F59E0B',
    skyTop: '#180828', skyMid: '#4c1d95', skyBot: '#b91c1c',
    buildingPalette: ['#7f1d1d', '#581c87', '#9a3412', '#1e1b4b'],
    startTime: 16.5, burnRate: 9.4, baseSpeed: 610, targetDist: 41000, maxScoreRef: 12000, maxTickets: 95,
    desc: 'Finale through Downtown DC — survive a 20s MPD & Chopper trick pursuit!'
  },
  {
    id: 5, name: '202 Freestyle Park', tag: 'SECRET BONUS', accent: '#facc15', isBonus: true,
    skyTop: '#090d16', skyMid: '#311042', skyBot: '#854d0e',
    buildingPalette: ['#713f12', '#581c87', '#1e293b', '#0f766e'],
    startTime: 25, burnRate: 4.5, baseSpeed: 520, targetDist: 999999, maxScoreRef: 15000, maxTickets: 90,
    desc: 'Non-stop ramps, grinds & trick chains! Rack up a ranked high score before time or 3 hits!'
  }
];

const VEHICLES = [
  { tier: 0, name: 'Roller Skates', speedMult: 1.0, jumpForce: -660, maxJumps: 2, smashLevel: 0, color: '#38BDF8' },
  { tier: 1, name: 'Skateboard', speedMult: 1.15, jumpForce: -720, maxJumps: 2, smashLevel: 0, color: '#10B981' },
  { tier: 2, name: 'BMX Bike', speedMult: 1.32, jumpForce: -760, maxJumps: 2, smashLevel: 1, color: '#a855f7' },
  { tier: 3, name: 'Dirt Bike', speedMult: 1.52, jumpForce: -780, maxJumps: 2, smashLevel: 2, color: '#f97316' },
  { tier: 4, name: 'ATV Overdrive', speedMult: 1.75, jumpForce: -800, maxJumps: 2, smashLevel: 3, color: '#ef4444' }
];

export class GoGoCarryoutRun {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
    this.rafId = null;
    this.autoAdvanceTimer = null;
    this.keyDownHandler = null;
    this.keyUpHandler = null;
    this.audioCtx = null;
    this.muted = false;
  }

  _beep(freq, type = 'sine', duration = 0.08, vol = 0.08) {
    if (this.muted) return;
    try {
      if (!this.audioCtx) this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
      gain.gain.setValueAtTime(vol, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + duration);
    } catch {}
  }

  destroy() {
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
    if (this.autoAdvanceTimer) { clearTimeout(this.autoAdvanceTimer); this.autoAdvanceTimer = null; }
    if (this.keyDownHandler) window.removeEventListener('keydown', this.keyDownHandler);
    if (this.keyUpHandler) window.removeEventListener('keyup', this.keyUpHandler);
  }
  _getStarProgress() {
    this.state.sauceRunStars = this.state.sauceRunStars || {};
    let total = 0;
    for (let id = 1; id <= 4; id++) {
      const rec = this.state.sauceRunStars[id] || {};
      if (rec[1]) total += 1;
      if (rec[2]) total += 2;
      if (rec[3]) total += 3;
    }
    return total;
  }

  _isStageCleared(stageId) {
    const rec = (this.state.sauceRunStars || {})[stageId] || {};
    return Boolean(rec[1] || rec[2] || rec[3]);
  }

  _isStageUnlocked(idx) {
    if (idx === 0) return true;
    const lvl = LEVELS.at(idx);
    if (lvl?.isBonus) return this._getStarProgress() >= 12;
    return this._isStageCleared(idx);
  }

  openLauncher(returnCallback = null, initialStageIdx = null) {
    this.destroy();
    const win = document.getElementById('modal-window');
    if (win) win.style.maxWidth = '960px';

    let view = initialStageIdx !== null ? 'STAGE_DETAIL' : 'TITLE';
    let stageIdx = initialStageIdx !== null ? initialStageIdx : 0;
    let stageTab = 'PLAY';
    let diffIdx = 0;
    let gender = this.state.sauceRunGender || 'BOY';

    const render = () => {
      const totalStars = this._getStarProgress();
      const bonusUnlocked = totalStars >= 12;
      const visibleStages = LEVELS.filter((l) => !l.isBonus || bonusUnlocked);

      if (view === 'TITLE') {
        this.h.openModal('🕹️ GO-GO CARRYOUT RUN — ARCADE CABINET', `
          <div style="background:radial-gradient(circle at top, #4c1d95 0%, #0f172a 72%); border:2px solid #F59E0B; border-radius:14px; padding:30px 20px; text-align:center;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:18px;">
              <span style="background:#090d16; border:1px solid #facc15; color:#facc15; padding:5px 12px; border-radius:999px; font-size:11.5px; font-weight:800;">
                ⭐ STARS EARNED: ${totalStars} / 24
              </span>
              <span style="background:#090d16; border:1px solid ${bonusUnlocked ? '#10B981' : '#64748b'}; color:${bonusUnlocked ? '#10B981' : '#94a3b8'}; padding:5px 12px; border-radius:999px; font-size:11.5px; font-weight:800;">
                ${bonusUnlocked ? '🔓 SECRET BONUS UNLOCKED!' : '🔒 SECRET BONUS AT 12 ⭐'}
              </span>
            </div>
            <h2 style="font-size:28px; letter-spacing:1.2px; color:#F59E0B; text-shadow:0 2px 12px rgba(245,158,11,0.45);">🔥 GO-GO CARRYOUT RUN 🔥</h2>
            <p style="font-size:13px; color:#e2e8f0; max-width:520px; margin:10px auto 22px;">
              Deliver hot Mumbo wings across DC, chain 202 Bar tricks, and outrun MPD pursuit!
            </p>
            <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
              <button id="sr-arcade-play" class="btn active" style="padding:14px 38px; font-size:16px; font-weight:800; background:#ea580c; border-color:#F59E0B;">
                ▶ PLAY NOW
              </button>
              ${returnCallback ? `<button id="sr-exit-arcade" class="btn" style="padding:14px 18px;">← Exit Cabinet</button>` : ''}
            </div>
          </div>
        `);

        document.getElementById('sr-arcade-play')?.addEventListener('click', () => { stageIdx = 0; view = 'STAGE_DETAIL'; stageTab = 'PLAY'; render(); });
        document.getElementById('sr-exit-arcade')?.addEventListener('click', () => { this.destroy(); returnCallback(); });
        return;
      }
      const lvl = visibleStages.at(stageIdx) || visibleStages.at(0);
      const unlocked = this._isStageUnlocked(stageIdx);
      const rec = (this.state.sauceRunStars || {})[lvl.id] || {};
      const stageScores = ((this.state.sauceRunHighScores || {})[lvl.id] || []).slice(0, 5);

      if (view === 'CHAR_SELECT') {
        const diffLabel = lvl.isBonus ? 'RANKED FREESTYLE' : DIFFICULTIES.at(diffIdx).label;
        this.h.openModal(`🧢 CHOOSE YOUR RIDER — ${lvl.name.toUpperCase()}`, `
          <div style="background:linear-gradient(135deg, ${lvl.skyTop}55 0%, ${lvl.skyMid}66 50%, #0f172a 100%); border:2px solid ${lvl.accent}; border-radius:14px; padding:20px; text-align:center;">
            <span style="font-size:11px; font-weight:800; color:${lvl.accent};">${lvl.tag} • ${diffLabel}</span>
            <h3 style="font-size:22px; color:#f8fafc; margin-top:4px;">SELECT YOUR RIDER</h3>
            <p style="font-size:12px; color:#cbd5e1; margin-top:4px;">Choose who is making the hot carryout run on <strong>${lvl.name}</strong>:</p>
            <div class="grid-2" style="max-width:520px; margin:18px auto;">
              <div class="card" id="sr-char-boy" style="border:2px solid ${gender === 'BOY' ? '#38BDF8' : '#334155'}; background:${gender === 'BOY' ? '#1e293b' : '#0f172a'}; padding:18px; text-align:center;">
                <div style="font-size:40px;">🧢</div>
                <h4 style="font-size:15px; color:#f8fafc; margin-top:6px;">BOY RIDER</h4>
                <p style="font-size:11px; color:#94a3b8; margin-top:4px;">Classic DC snapback &amp; fresh kicks</p>
              </div>
              <div class="card" id="sr-char-girl" style="border:2px solid ${gender === 'GIRL' ? '#ec4899' : '#334155'}; background:${gender === 'GIRL' ? '#1e293b' : '#0f172a'}; padding:18px; text-align:center;">
                <div style="font-size:40px;">🎀</div>
                <h4 style="font-size:15px; color:#f8fafc; margin-top:6px;">GIRL RIDER</h4>
                <p style="font-size:11px; color:#94a3b8; margin-top:4px;">Signature pink fit &amp; high-speed style</p>
              </div>
            </div>
            <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
              <button id="sr-back-stage" class="btn" style="padding:12px 18px;">← Back to Stage</button>
              <button id="sr-launch-run" class="btn active" style="padding:12px 32px; font-size:15px; font-weight:800; background:#ea580c; border-color:#F59E0B;">
                🚀 START RUN (${gender})
              </button>
            </div>
          </div>
        `);

        document.getElementById('sr-char-boy')?.addEventListener('click', () => { gender = 'BOY'; this.state.sauceRunGender = 'BOY'; render(); });
        document.getElementById('sr-char-girl')?.addEventListener('click', () => { gender = 'GIRL'; this.state.sauceRunGender = 'GIRL'; render(); });
        document.getElementById('sr-back-stage')?.addEventListener('click', () => { view = 'STAGE_DETAIL'; render(); });
        document.getElementById('sr-launch-run')?.addEventListener('click', () => this._startCanvasRun(stageIdx, diffIdx, gender, returnCallback));
        return;
      }

      const stepStage = (delta) => {
        stageIdx = (stageIdx + delta + visibleStages.length) % visibleStages.length;
        render();
      };

      const dotsHtml = visibleStages.map((st, idx) => `
        <span data-dot-idx="${idx}" style="cursor:pointer; display:inline-block; width:${idx === stageIdx ? '22px' : '9px'}; height:9px; border-radius:999px; background:${idx === stageIdx ? lvl.accent : '#475569'}; transition:all 0.2s;"></span>
      `).join('');

      const diffCards = lvl.isBonus ? `
        <div class="card active" style="cursor:default; border:2px solid #facc15; text-align:center;">
          <strong style="color:#facc15; font-size:13px;">🔥 FREESTYLE RANKED MODE</strong>
          <p style="font-size:11px; color:#cbd5e1; margin-top:4px;">Chain tricks, grinds &amp; cup combos before time expires or 3 hits!</p>
        </div>
      ` : DIFFICULTIES.map((d, idx) => {
        const clearedThis = Boolean(rec[d.stars]);
        return `
          <div class="card" data-sel-diff="${idx}" style="border:2px solid ${idx === diffIdx ? d.color : '#334155'}; background:${idx === diffIdx ? '#1e293b' : '#0f172a'}; text-align:center;">
            <div style="font-size:13px; font-weight:800; color:${d.color};">${d.label}</div>
            <div style="font-size:11px; color:#facc15; margin-top:4px;">${clearedThis ? `✅ EARNED +${d.stars} ⭐` : `REWARD: +${d.stars} ⭐`}</div>
            <div style="font-size:10px; color:#94a3b8; margin-top:3px;">Clock: ${Math.max(12, lvl.startTime + d.timeBonus)}s</div>
          </div>
        `;
      }).join('');

      const tabBody = stageTab === 'SCORES' ? `
        <div class="card" style="cursor:default; border-color:${lvl.accent}; padding:14px;">
          <h4 style="font-size:13px; color:${lvl.accent}; margin-bottom:10px;">🏆 ${lvl.name.toUpperCase()} — TOP PERFORMANCE SCORES</h4>
          ${stageScores.length === 0
            ? `<p style="font-size:12px; color:#94a3b8;">No runs recorded on this stage yet. Drop in and set the #1 record!</p>`
            : stageScores.map((s, rIdx) => `
              <div style="display:flex; justify-content:space-between; align-items:center; padding:7px 10px; border-bottom:1px solid #1e293b; font-size:12px;">
                <span><strong style="color:${rIdx === 0 ? '#facc15' : '#38BDF8'};">#${rIdx + 1}</strong> • ${s.rank} • 🧴${s.cups} • 🤸${s.tricks} tricks • 💥${s.crashes} hits</span>
                <strong style="color:#f8fafc;">${s.score.toLocaleString()} PTS</strong>
              </div>
            `).join('')}
        </div>
      ` : `
        <div style="font-size:11px; font-weight:800; color:#cbd5e1; margin-bottom:6px;">SELECT DIFFICULTY (${lvl.isBonus ? 'RANKED' : `${(rec?1:0)+(rec?2:0)+(rec?3:0)} / 6 ⭐ EARNED`}):</div>
        <div class="${lvl.isBonus ? '' : 'grid-3'}" style="margin-bottom:14px;">${diffCards}</div>
        ${unlocked
          ? `<button id="sr-select-stage" class="btn active" style="width:100%; padding:12px; font-size:14px; font-weight:800; background:#ea580c; border-color:#F59E0B;">
              ▶ SELECT STAGE — ${lvl.name.toUpperCase()}
             </button>`
          : `<div class="card" style="cursor:default; border-color:#f43f5e; text-align:center; padding:12px;">
              <strong style="color:#f43f5e; font-size:12.5px;">🔒 STAGE LOCKED</strong>
              <p style="font-size:11px; color:#cbd5e1; margin-top:4px;">Beat <strong>${LEVELS.at(stageIdx - 1).name}</strong> first to unlock this stage!</p>
             </div>`
        }
      `;

      this.h.openModal(`${lvl.tag}: ${lvl.name}`, `
        <div id="sr-stage-swipe-card" style="background:linear-gradient(135deg, ${lvl.skyTop}55 0%, ${lvl.skyMid}66 50%, #0f172a 100%); border:2px solid ${lvl.accent}; border-radius:12px; padding:16px; margin-bottom:12px; user-select:none; touch-action:pan-y;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
            <button id="sr-prev-stage" class="btn" style="padding:10px 14px; font-size:16px; font-weight:800;">◀</button>
            <div style="text-align:center; flex:1;">
              <span style="font-size:10px; font-weight:800; color:${lvl.accent};">${lvl.tag} • ⭐ ${totalStars}/24 TOTAL</span>
              <h3 style="font-size:20px; color:#f8fafc; margin-top:2px;">${unlocked ? '' : '🔒 '}${lvl.name}</h3>
              <p style="font-size:11.5px; color:#e2e8f0; margin-top:3px;">${lvl.desc}</p>
            </div>
            <button id="sr-next-stage" class="btn" style="padding:10px 14px; font-size:16px; font-weight:800;">▶</button>
          </div>
          <div style="display:flex; justify-content:center; align-items:center; gap:6px; margin-top:10px;">${dotsHtml}</div>
          <div style="text-align:center; font-size:10px; color:#94a3b8; margin-top:4px;">Swipe card left/right or tap ◀ ▶ to switch stages</div>
          <div style="display:flex; gap:8px; margin-top:12px;">
            <button id="sr-tab-play" class="btn ${stageTab === 'PLAY' ? 'active' : ''}" style="padding:6px 14px;">🎮 Stage Setup</button>
            <button id="sr-tab-scores" class="btn ${stageTab === 'SCORES' ? 'active' : ''}" style="padding:6px 14px;">🏆 High Scores (${stageScores.length})</button>
            <button id="sr-back-title" class="btn" style="margin-left:auto; padding:6px 12px;">🏛️ Title</button>
          </div>
        </div>
        ${tabBody}
      `);

      const swipeCard = document.getElementById('sr-stage-swipe-card');
      let cardStartX = 0;
      swipeCard?.addEventListener('pointerdown', (e) => { cardStartX = e.clientX; });
      swipeCard?.addEventListener('pointerup', (e) => {
        const dx = e.clientX - cardStartX;
        if (Math.abs(dx) >= 42) stepStage(dx < 0 ? 1 : -1);
      });

      document.getElementById('sr-tab-play')?.addEventListener('click', () => { stageTab = 'PLAY'; render(); });
      document.getElementById('sr-tab-scores')?.addEventListener('click', () => { stageTab = 'SCORES'; render(); });
      document.getElementById('sr-back-title')?.addEventListener('click', () => { view = 'TITLE'; render(); });
      document.getElementById('sr-prev-stage')?.addEventListener('click', () => stepStage(-1));
      document.getElementById('sr-next-stage')?.addEventListener('click', () => stepStage(1));
      document.querySelectorAll('[data-dot-idx]').forEach((el) => {
        el.addEventListener('click', () => { stageIdx = Number(el.getAttribute('data-dot-idx')); render(); });
      });
      document.querySelectorAll('[data-sel-diff]').forEach((el) => {
        el.addEventListener('click', () => { diffIdx = Number(el.getAttribute('data-sel-diff')); render(); });
      });
document.getElementById('sr-select-stage')?.addEventListener('click', () => { view = 'CHAR_SELECT'; render(); });
};
render();
}  _startCanvasRun(levelIdx, diffIdx, gender, returnCallback) {
    this.destroy();
    const level = LEVELS.at(levelIdx) || LEVELS.at(0);
    const isFreestyle = Boolean(level.isBonus);
    const diff = isFreestyle ? DIFFICULTIES.at(1) : (DIFFICULTIES.at(diffIdx) || DIFFICULTIES.at(0));
    const effStartTime = Math.max(12, level.startTime + diff.timeBonus);
    const effBurnRate = level.burnRate * diff.burnMult;
    const effBaseSpeed = level.baseSpeed * diff.speedMult;

    const win = document.getElementById('modal-window');
    if (win) win.style.maxWidth = '960px';

    this.h.openModal(`🔥 ${level.name}${isFreestyle ? '' : ` • ${diff.label}`}`, `
      <div style="position:relative; width:100%; border-radius:12px; overflow:hidden; border:2px solid ${level.accent}; background:#070b14; touch-action:none; user-select:none; -webkit-user-select:none;">
        <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 10px; background:#0f172a; font-size:11px; color:#cbd5e1;">
          <span>${isFreestyle ? '🔥 <strong>FREESTYLE:</strong> Chain Tricks, Grinds &amp; Cups for a Ranked Score!' : '🍫 Grab the rare <strong>202 Bar</strong> → Hit Ramp → Match the <strong>Trick QTE Prompt</strong>!'}</span>
          <div style="display:flex; gap:6px;">
            <button id="sr-mute-btn" class="btn" style="padding:4px 10px;">🔊 SFX</button>
            <button id="sr-quit-btn" class="btn danger" style="padding:4px 10px;">Quit</button>
          </div>
        </div>
        <canvas id="sauce-run-canvas" width="920" height="440" style="width:100%; height:auto; display:block; touch-action:none;"></canvas>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; padding:8px; background:#0f172a;">
          <button id="sr-duck-pad" class="btn" style="height:54px; font-size:14px; font-weight:800; background:#1e293b; border:2px solid #38BDF8; color:#38BDF8; touch-action:none;">⬇️ DUCK (HOLD)</button>
          <button id="sr-jump-pad" class="btn" style="height:54px; font-size:14px; font-weight:800; background:#1e293b; border:2px solid #10B981; color:#10B981; touch-action:none;">⬆️ JUMP (x2)</button>
        </div>
      </div>
    `);

    const canvas = document.getElementById('sauce-run-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height, GROUND_Y = 365;

    let timeLeft = effStartTime, sauce = 14, distance = 0, nextCheckpoint = 5200;
    let countdownTimer = 3.0, lastBeepNum = 4, goBannerTimer = 0;
    let jarsCollected = 0, halfHalfsCollected = 0, tricksLanded = 0, specialTricksLanded = 0, grindsLanded = 0, crashCount = 0;
    let boostTimer = 0, upgradeMagnetTimer = 0, invulnTimer = 0;
    let trickWindowTimer = 0, trickGraceTimer = 0, trickPromptDir = null, shakeTimer = 0, flashColor = null, flashTimer = 0, gameEnded = false, spawnCursor = 750;
    let halfAndHalfsSpawned = 0, chocoBarsSpawned = 0, stageUpgraded = false;
    let bossChaseActive = false, bossChaseTimer = 0, freestyleDamage = 0;

    const startTier = isFreestyle ? 2 : Math.min(3, levelIdx);
    const maxStageTier = isFreestyle ? 4 : Math.min(4, levelIdx + 1);

    const player = { x: 140, y: GROUND_Y, vy: 0, w: 36, h: 52, jumpsUsed: 0, ducking: false, flipAngle: 0, spinDir: 1, bailing: false, grinding: false, crashType: null, activeTrick: null, onBoostProp: null, hasChocoTrick: false, trickDone: false };
    const jars = [], obstacles = [], props = [], particles = [], floaters = [], halfAndHalfs = [], chocoBars = [];

    const addFloater = (x, y, text, color = '#F59E0B') => floaters.push({ x, y, text, color, life: 1.05 });
    const getVehicle = () => {
      if (sauce >= 60) stageUpgraded = true;
      const tier = stageUpgraded ? maxStageTier : startTier;
      const baseVeh = VEHICLES.at(tier) || VEHICLES.at(0);
      const scaleMult = stageUpgraded
        ? 1 + (Math.max(0, sauce - 60) / 40) * 0.18
        : 1 + (Math.min(60, sauce) / 60) * 0.14;
      return { ...baseVeh, speedMult: baseVeh.speedMult * scaleMult };
    };
    const spawnParticles = (x, y, color, count = 12, speed = 220) => {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2, spd = 40 + Math.random() * speed;
        particles.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 60, life: 0.45, maxLife: 0.45, color, size: 4 });
      }
    };
    const triggerFlash = (color, dur = 0.16) => { flashColor = color; flashTimer = dur; };
    const populateTrackAhead = () => {
           const gapScale = isFreestyle ? 0.92 : (level.id === 2 ? 0.90 : Math.max(0.84, 1.0 - (level.id - 1) * 0.05 - diffIdx * 0.04));
      while (spawnCursor < distance + W + 950 && (isFreestyle || spawnCursor < level.targetDist - 550)) {
        const wantHalfAndHalf = !isFreestyle && (
          (halfAndHalfsSpawned === 0 && spawnCursor >= level.targetDist * 0.28) ||
          (halfAndHalfsSpawned === 1 && spawnCursor >= level.targetDist * 0.72)
        );
        const wantChocoBar = !isFreestyle && chocoBarsSpawned === 0 && spawnCursor >= level.targetDist * 0.46;
        const pattern = isFreestyle
          ? (Math.random() < 0.55 ? 0.10 : 0.30)
          : ((wantHalfAndHalf || wantChocoBar) ? (wantHalfAndHalf && halfAndHalfsSpawned === 1 ? 0.30 : 0.10) : Math.random());

        if (pattern < 0.24) {
          if (wantChocoBar) {
            chocoBars.push({ x: spawnCursor - 55, y: GROUND_Y - 28, collected: false });
            chocoBarsSpawned += 1;
          }
          props.push({ type: 'RAMP', x: spawnCursor, y: GROUND_Y, w: 92, h: 42 });
          if (!wantChocoBar && !isFreestyle) {
            obstacles.push({ type: 'POTHOLE', x: spawnCursor + 260, y: GROUND_Y, w: 95, h: 14, reqSmash: 99 });
            obstacles.push({ type: 'BARRICADE', x: spawnCursor + 425, y: GROUND_Y, w: 38, h: 46, reqSmash: 3 });
          }
          const arcOffsets = [{ dx: 95, dy: 95 }, { dx: 185, dy: 190 }, { dx: 275, dy: 225 }, { dx: 365, dy: 175 }, { dx: 455, dy: 80 }];
          arcOffsets.forEach((pt, idx) => {
            if ((wantHalfAndHalf || (isFreestyle && Math.random() < 0.12)) && idx === 2) {
              halfAndHalfs.push({ x: spawnCursor + pt.dx, y: GROUND_Y - pt.dy, collected: false });
              halfAndHalfsSpawned += 1;
            } else {
              jars.push({ x: spawnCursor + pt.dx, y: GROUND_Y - pt.dy, collected: false });
            }
          });
          spawnCursor += Math.round((wantChocoBar ? 980 : 860) * gapScale);
        } else if (pattern < 0.44) {
          props.push({ type: 'HYDRANT', x: spawnCursor, y: GROUND_Y, w: 32, h: 36 });
          const platX = spawnCursor + 120;
          props.push({ type: 'PLATFORM', x: platX, y: 235, w: 270, h: 16 });
          for (let i = 0; i < 3; i++) {
            const jx = platX + 45 + i * 90;
            if (wantHalfAndHalf && i === 1) { halfAndHalfs.push({ x: jx, y: 205, collected: false }); halfAndHalfsSpawned += 1; }
            else jars.push({ x: jx, y: 209, collected: false });
          }
          if (!isFreestyle) obstacles.push({ type: 'VAN', x: platX + 100, y: GROUND_Y, w: 86, h: 64, reqSmash: 3 });
          if (level.id >= 3 && !isFreestyle) {
            obstacles.push({ type: 'POTHOLE', x: platX + 360, y: GROUND_Y, w: 85, h: 14, reqSmash: 99 });
          }
          spawnCursor += Math.round(880 * gapScale);
        } else if (pattern < 0.72) {
          const firstHaz = Math.random() < 0.5
            ? { type: 'POTHOLE', x: spawnCursor, y: GROUND_Y, w: 86, h: 14, reqSmash: 99 }
            : { type: 'CONE', x: spawnCursor, y: GROUND_Y, w: 28, h: 32, reqSmash: 3 };
          obstacles.push(firstHaz);
          jars.push({ x: spawnCursor + 24, y: GROUND_Y - 108, collected: false });
          obstacles.push({ type: 'AWNING', x: spawnCursor + 285, y: GROUND_Y - 36, w: 115, h: GROUND_Y - 36, reqSmash: 99 });
          jars.push({ x: spawnCursor + 340, y: GROUND_Y - 18, collected: false });
          if (level.id >= 3 || diffIdx >= 1) {
            obstacles.push({ type: 'BARRICADE', x: spawnCursor + 585, y: GROUND_Y, w: 38, h: 46, reqSmash: 3 });
            jars.push({ x: spawnCursor + 604, y: GROUND_Y - 115, collected: false });
            spawnCursor += Math.round(1000 * gapScale);
          } else {
            spawnCursor += Math.round(800 * gapScale);
          }
        } else {
          obstacles.push({ type: 'SCAFFOLD', x: spawnCursor + 40, y: GROUND_Y - 36, w: 115, h: GROUND_Y - 36, reqSmash: 99 });
          jars.push({ x: spawnCursor + 95, y: GROUND_Y - 18, collected: false });
          obstacles.push({ type: 'POTHOLE', x: spawnCursor + 315, y: GROUND_Y, w: 88, h: 14, reqSmash: 99 });
          jars.push({ x: spawnCursor + 358, y: GROUND_Y - 112, collected: false });
          if (level.id >= 3 || (level.id === 2 && diffIdx >= 2)) {
            obstacles.push({ type: 'AWNING', x: spawnCursor + 600, y: GROUND_Y - 36, w: 115, h: GROUND_Y - 36, reqSmash: 99 });
            jars.push({ x: spawnCursor + 655, y: GROUND_Y - 18, collected: false });
            spawnCursor += Math.round(1040 * gapScale);
          } else {
            spawnCursor += Math.round(800 * gapScale);
          }
        }
      }
    };
    const startDuck = () => {
      if (gameEnded || countdownTimer > 0) return;
      player.ducking = true;
      if (player.y < GROUND_Y) player.vy = Math.max(player.vy, 720);
    };
    const stopDuck = () => { player.ducking = false; };

    const performTrick = (dir) => {
      if (gameEnded || countdownTimer > 0 || trickWindowTimer <= 0 || player.trickDone) return false;
      player.trickDone = true;
      player.hasChocoTrick = false;
      trickWindowTimer = 0;

      if (trickPromptDir && dir !== trickPromptDir) {
        trickPromptDir = null;
        addFloater(player.x, player.y - 74, `❌ MISSED PROMPT! (NEEDED ${dir})`, '#f43f5e');
        this._beep(160, 'sawtooth', 0.16, 0.10);
        return true;
      }

      const isSpecial = sauce >= 92;
      trickPromptDir = null;
      upgradeMagnetTimer = 2.2;
      trickGraceTimer = 1.6;
      for (const ob of obstacles) {
        if (!ob.smashed && ob.x > distance - 40 && ob.x < distance + 460) ob.smashed = true;
      }

      player.bailing = true;
      player.crashType = null;
      player.activeTrick = isSpecial ? 'SPECIAL' : dir;
      player.flipAngle = 0;
      player.spinDir = dir === 'LEFT' ? -1 : 1;
      if (dir === 'DOWN') player.grinding = true;
      if (player.onBoostProp === 'RAMP' || player.y >= GROUND_Y - 46) {
        player.vy = -850;
        player.jumpsUsed = 1;
        player.ducking = false;
      }

      const trickNames = {
        UP: '⬆️ ANACOSTIA SUPERMAN AIR!',
        DOWN: '⬇️ U-STREET UNDERFLIP!',
        LEFT: '⬅️ 202 TAILWHIP!',
        RIGHT: '➡️ CAPITAL KICKFLIP!'
      };
      const label = isSpecial ? '👑 CHOCOLATE CITY 720° SPECIAL!' : (trickNames[dir] || '🔥 202 RAMP TRICK!');
      const bonusMult = isSpecial ? 2 : 1;

      tricksLanded += 1;
      if (isSpecial) specialTricksLanded += 1;
      jarsCollected += bonusMult;
      sauce = Math.min(100, sauce + 7.5 * bonusMult);
      timeLeft += 0.18 * bonusMult;
      triggerFlash(isSpecial ? 'rgba(250, 204, 21, 0.28)' : 'rgba(245, 158, 11, 0.18)', 0.18);
      spawnParticles(player.x, player.y - 28, isSpecial ? '#facc15' : '#F59E0B', isSpecial ? 22 : 14, 230);
      addFloater(player.x, player.y - 74, `${label} +${(0.18 * bonusMult).toFixed(2)}s & MAGNET`, isSpecial ? '#facc15' : '#F59E0B');
      this._beep(isSpecial ? 820 : 680, 'triangle', 0.14, 0.10);
      return true;
    };

    const doJump = () => {
      if (gameEnded || countdownTimer > 0) return;
      const veh = getVehicle();
      if (player.grinding) {
        player.grinding = false;
        player.vy = -820; player.jumpsUsed = 1; player.ducking = false; player.bailing = true; player.crashType = null; player.activeTrick = null; player.flipAngle = 0;
        addFloater(player.x, player.y - 65, '⚡ GRIND LAUNCH!', '#38BDF8');
        spawnParticles(player.x, player.y, '#38BDF8', 16, 230);
        this._beep(580, 'triangle', 0.12, 0.09); return;
      }
      if (player.onBoostProp === 'RAMP') {
        player.vy = -850; player.jumpsUsed = 1; player.ducking = false; player.bailing = false; player.crashType = null; player.activeTrick = null; player.flipAngle = 0;
        addFloater(player.x, player.y - 65, 'RAMP LAUNCH!', '#F59E0B'); spawnParticles(player.x, player.y, '#F59E0B', 14, 220);
        this._beep(490, 'triangle', 0.11, 0.09); return;
      }
      if (player.onBoostProp === 'HYDRANT') {
        player.vy = -910; player.jumpsUsed = 1; player.ducking = false; player.bailing = false; player.crashType = null; player.activeTrick = null; player.flipAngle = 0;
        addFloater(player.x, player.y - 65, 'HYDRANT LAUNCH!', '#38BDF8'); spawnParticles(player.x, player.y, '#38BDF8', 16, 240);
        this._beep(610, 'sine', 0.12, 0.09); return;
      }
      if (player.jumpsUsed < veh.maxJumps) {
        player.vy = player.jumpsUsed === 1 ? veh.jumpForce * 0.92 : veh.jumpForce;
        player.jumpsUsed += 1; player.ducking = false;
        if (player.jumpsUsed === 2 || veh.tier === 1) { player.bailing = true; player.crashType = null; player.activeTrick = null; player.flipAngle = 0; }
        spawnParticles(player.x, player.y, veh.color, 10, 150);
        this._beep(player.jumpsUsed === 1 ? 340 : 560, 'triangle', 0.09, 0.08);
      }
    };

    this.keyDownHandler = (e) => {
      if (!document.getElementById('sauce-run-canvas') || e.repeat || countdownTimer > 0) return;
      const k = e.key.toLowerCase();
      if (trickWindowTimer > 0 && !player.trickDone) {
        if (k === 'arrowup' || k === 'w') { e.preventDefault(); performTrick('UP'); return; }
        if (k === 'arrowdown' || k === 's') { e.preventDefault(); performTrick('DOWN'); return; }
        if (k === 'arrowleft' || k === 'a') { e.preventDefault(); performTrick('LEFT'); return; }
        if (k === 'arrowright' || k === 'd') { e.preventDefault(); performTrick('RIGHT'); return; }
      }
      if (k === ' ' || k === 'arrowup' || k === 'w') { e.preventDefault(); doJump(); }
      else if (k === 'arrowdown' || k === 's') { e.preventDefault(); startDuck(); }
    };
    this.keyUpHandler = (e) => { if (['arrowdown', 's'].includes(e.key.toLowerCase())) stopDuck(); };

    window.addEventListener('keydown', this.keyDownHandler);
    window.addEventListener('keyup', this.keyUpHandler);

    const duckPad = document.getElementById('sr-duck-pad');
    const jumpPad = document.getElementById('sr-jump-pad');
    duckPad?.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!performTrick('DOWN')) startDuck(); });
    duckPad?.addEventListener('pointerup', (e) => { e.preventDefault(); stopDuck(); });
    duckPad?.addEventListener('pointerleave', () => stopDuck());
    duckPad?.addEventListener('pointercancel', () => stopDuck());
    jumpPad?.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!performTrick('UP')) doJump(); });

    let swipeStartX = 0, swipeStartY = 0, swipeConsumed = false;
    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault(); swipeStartX = e.clientX; swipeStartY = e.clientY; swipeConsumed = false;
      if (trickWindowTimer <= 0) doJump();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (e.buttons <= 0 || swipeConsumed) return;
      const dx = e.clientX - swipeStartX, dy = e.clientY - swipeStartY;
      if (Math.hypot(dx, dy) < 24) return;
      swipeConsumed = true;
      const dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'LEFT' : 'RIGHT') : (dy < 0 ? 'UP' : 'DOWN');
      if (!performTrick(dir)) { if (dir === 'DOWN') startDuck(); else if (dir === 'UP') doJump(); }
    });
    canvas.addEventListener('pointerup', () => { if (trickWindowTimer > 0 && !swipeConsumed) performTrick('UP'); stopDuck(); });

    document.getElementById('sr-mute-btn')?.addEventListener('click', (e) => { this.muted = !this.muted; e.target.textContent = this.muted ? '🔇 OFF' : '🔊 SFX'; });
    document.getElementById('sr-quit-btn')?.addEventListener('click', () => { this.destroy(); this.openLauncher(returnCallback, levelIdx); });
    const finishRun = (cleared) => {
      if (gameEnded) return;
      gameEnded = true;
      this.destroy();

      const cupPts = jarsCollected * 35;
      const hhPts = halfHalfsCollected * 250;
      const trickPts = tricksLanded * 350 + specialTricksLanded * 400 + grindsLanded * 150;
      const distPts = Math.round(distance * 0.08);
      const timePts = cleared && !isFreestyle ? Math.round(timeLeft * 45) : 0;
      const cleanBonus = cleared && crashCount === 0 ? 1000 : 0;
      const crashPenalty = crashCount * 250;
      const rawScore = Math.max(0, cupPts + hhPts + trickPts + distPts + timePts + cleanBonus - crashPenalty);

      const rank = rawScore >= level.maxScoreRef * 0.9 ? 'S+ LEGEND'
        : rawScore >= level.maxScoreRef * 0.7 ? 'A+ PRO'
        : rawScore >= level.maxScoreRef * 0.5 ? 'B HUSTLER' : 'C ROOKIE';

      const scoreRatio = Math.min(1, rawScore / level.maxScoreRef);
      const baseTickets = cleared
        ? Math.min(level.maxTickets, Math.max(10, Math.round(scoreRatio * level.maxTickets)))
        : Math.min(Math.round(level.maxTickets * 0.25), Math.max(3, Math.round(scoreRatio * level.maxTickets * 0.4)));

      this.state.sauceRunStars = this.state.sauceRunStars || {};
      let newlyEarnedStars = 0;
      if (cleared && !isFreestyle) {
        this.state.sauceRunStars[level.id] = this.state.sauceRunStars[level.id] || {};
        if (!this.state.sauceRunStars[level.id][diff.stars]) {
          this.state.sauceRunStars[level.id][diff.stars] = true;
          newlyEarnedStars = diff.stars;
        }
      }

      this.state.sauceRunHighScores = this.state.sauceRunHighScores || {};
      this.state.sauceRunHighScores[level.id] = this.state.sauceRunHighScores[level.id] || [];
      if (rawScore > 0) {
        this.state.sauceRunHighScores[level.id].push({
          score: rawScore,
          rank,
          cups: jarsCollected,
          tricks: tricksLanded,
          crashes: crashCount
        });
        this.state.sauceRunHighScores[level.id].sort((a, b) => b.score - a.score);
        this.state.sauceRunHighScores[level.id] = this.state.sauceRunHighScores[level.id].slice(0, 10);
      }

      this.state.arcadeTickets = (this.state.arcadeTickets || 0) + baseTickets;
      this.state.arcadeStats = this.state.arcadeStats || { secondsPlayed: 0, topScore: 0, gamesPlayed: 0 };
      this.state.arcadeStats.gamesPlayed += 1;
      this.state.arcadeStats.secondsPlayed += 45;
      if (rawScore > this.state.arcadeStats.topScore) this.state.arcadeStats.topScore = rawScore;

      this.h.grantSkillXp?.('stamina', cleared ? 85 : 35, 'Go-Go Carryout Run');
      this.h.grantSkillXp?.('focus', cleared ? 75 : 30, 'Go-Go Carryout Run');
      if (cleared) this.h.grantSkillXp?.('swagger', 60, `Cleared ${level.name}`);
      this.h.refreshHud?.();
      window.saveState?.();

      const totalStars = this._getStarProgress();
      const hasNextStage = cleared && !isFreestyle && levelIdx + 1 < 4;
      const nextLevel = hasNextStage ? LEVELS.at(levelIdx + 1) : null;

      this.h.addToast(
        cleared
          ? `🔥 <strong>${isFreestyle ? 'Freestyle Complete' : 'Carryout Delivered'}!</strong> Rank <strong>${rank}</strong> (+${baseTickets} 🎟️)`
          : `⏰ <strong>Time Expired!</strong> Won <strong>+${baseTickets} 🎟️</strong>`,
        cleared ? '#10B981' : '#F59E0B'
      );

      this.h.openModal(cleared ? (isFreestyle ? '🔥 FREESTYLE RANKED SUMMARY' : '🏆 CARRYOUT DELIVERED!') : '⏰ TIME EXPIRED — RUN SUMMARY', `
        <div class="card" style="cursor:default; border-color:${cleared ? '#10B981' : '#F59E0B'}; text-align:center; padding:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
            <span style="font-size:11px; font-weight:800; color:#facc15;">⭐ TOTAL STARS: ${totalStars} / 24 ${newlyEarnedStars > 0 ? `(+${newlyEarnedStars} NEW!)` : ''}</span>
            <span style="font-size:12px; font-weight:800; color:#38BDF8;">RANK: ${rank}</span>
          </div>
          <h3 style="font-size:18px; color:${cleared ? '#10B981' : '#F59E0B'};">${cleared ? `${level.name.toUpperCase()}${isFreestyle ? '' : ` (${diff.label})`}` : `OUT OF TIME ON ${level.name.toUpperCase()}`}</h3>
          <div class="grid-4" style="margin:12px 0;">
            <div class="card" style="cursor:default;"><div style="font-size:10px; color:#94a3b8;">MUMBO &amp; H&amp;H</div><strong style="font-size:14px; color:#f97316;">🧴${jarsCollected} • 🥤${halfHalfsCollected}</strong></div>
            <div class="card" style="cursor:default;"><div style="font-size:10px; color:#94a3b8;">TRICKS &amp; GRINDS</div><strong style="font-size:14px; color:#a855f7;">🤸${tricksLanded} • ⚡${grindsLanded}</strong></div>
            <div class="card" style="cursor:default;"><div style="font-size:10px; color:#94a3b8;">HITS / TIME LEFT</div><strong style="font-size:14px; color:${crashCount === 0 ? '#10B981' : '#f43f5e'};">💥${crashCount} • ${Math.max(0, timeLeft).toFixed(1)}s</strong></div>
            <div class="card" style="cursor:default; border-color:#F59E0B;"><div style="font-size:10px; color:#94a3b8;">SCORE / TICKETS</div><strong style="font-size:14px; color:#F59E0B;">${rawScore.toLocaleString()} (+${baseTickets}🎟️)</strong></div>
          </div>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            ${hasNextStage ? `<button id="sr-next-btn" class="btn active">⏭️ Next Stage (${nextLevel.name})</button>` : ''}
            <button id="sr-retry-btn" class="btn ${hasNextStage ? '' : 'active'}">🔄 Replay</button>
            <button id="sr-stage-screen-btn" class="btn">🏆 Stage Screen &amp; Scores</button>
          </div>
        </div>
      `);

      document.getElementById('sr-next-btn')?.addEventListener('click', () => { this.destroy(); this._startCanvasRun(levelIdx + 1, diffIdx, gender, returnCallback); });
      document.getElementById('sr-retry-btn')?.addEventListener('click', () => { this.destroy(); this._startCanvasRun(levelIdx, diffIdx, gender, returnCallback); });
      document.getElementById('sr-stage-screen-btn')?.addEventListener('click', () => { this.destroy(); this.openLauncher(returnCallback, levelIdx); });
    };
        const drawBackground = () => {
      const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      sky.addColorStop(0, level.skyTop); sky.addColorStop(0.55, level.skyMid); sky.addColorStop(1, level.skyBot);
      ctx.fillStyle = sky; ctx.fillRect(0, 0, W, GROUND_Y);

      // Sun / Moon & Radial Halo
      const orbX = W - 150, orbY = 86;
      const halo = ctx.createRadialGradient(orbX, orbY, 8, orbX, orbY, 95);
      halo.addColorStop(0, level.id >= 3 ? 'rgba(254, 240, 138, 0.85)' : 'rgba(255, 251, 235, 0.75)');
      halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(orbX, orbY, 95, 0, Math.PI * 2); ctx.fill();

      // Parallax Layer 1: Soft Clouds
      const cloudScroll = (distance * 0.025) % 960;
      ctx.fillStyle = level.id >= 3 ? 'rgba(148, 163, 184, 0.14)' : 'rgba(255, 255, 255, 0.28)';
      for (let c = 0; c < 4; c++) {
        const cx = ((c * 260 - cloudScroll + 960) % 960) - 60;
        const cy = 62 + (c % 2) * 30;
        ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.arc(cx + 22, cy - 6, 26, 0, Math.PI * 2); ctx.arc(cx + 46, cy, 20, 0, Math.PI * 2); ctx.fill();
      }

      // Parallax Layer 2: Far DC Skyline Silhouettes (Capitol, Washington Monument, Lincoln Memorial, Bridge)
      const monoScroll = (distance * 0.05) % 960;
      ctx.fillStyle = level.id >= 3 ? 'rgba(30, 58, 138, 0.42)' : 'rgba(30, 27, 75, 0.24)';
      for (let rep = 0; rep < 2; rep++) {
        const bx = 140 - monoScroll + rep * 960;
        ctx.fillRect(bx + 20, GROUND_Y - 68, 176, 68);
        ctx.fillRect(bx + 66, GROUND_Y - 102, 84, 34);
        ctx.beginPath(); ctx.arc(bx + 108, GROUND_Y - 102, 42, Math.PI, 0); ctx.fill();
        ctx.fillRect(bx + 104, GROUND_Y - 156, 8, 18);
        ctx.beginPath(); ctx.moveTo(bx + 278, GROUND_Y); ctx.lineTo(bx + 288, 114); ctx.lineTo(bx + 298, 88); ctx.lineTo(bx + 308, 114); ctx.lineTo(bx + 318, GROUND_Y); ctx.fill();
        if (Math.floor(performance.now() / 450) % 2 === 0) {
          ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(bx + 298, 92, 3, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = level.id >= 3 ? 'rgba(30, 58, 138, 0.42)' : 'rgba(30, 27, 75, 0.24)';
        }
        ctx.fillRect(bx + 410, GROUND_Y - 58, 126, 58);
        ctx.fillRect(bx + 422, GROUND_Y - 74, 102, 16);
        if (level.id === 3) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(bx + 680, GROUND_Y - 102, 68, 0, Math.PI * 2); ctx.stroke();
        } else {
          ctx.fillRect(bx + 610, GROUND_Y - 38, 220, 12);
        }
      }

      // Parallax Layer 3: 2.5D Extruded DC Rowhouses & Carryout Storefronts
      const bScroll = (distance * 0.28) % 920;
      for (let i = -1; i < 9; i++) {
        const bx = i * 115 - bScroll;
        const bh = 136 + ((Math.abs(i * 37) % 4) * 28);
        const by = GROUND_Y - 18 - bh;
        const baseCol = level.buildingPalette.at(Math.abs(i) % level.buildingPalette.length);

        ctx.fillStyle = 'rgba(9, 13, 22, 0.65)';
        ctx.fillRect(bx + 96, by + 6, 14, bh - 6);

        ctx.fillStyle = baseCol;
        ctx.fillRect(bx, by, 96, bh);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
        ctx.fillRect(bx - 3, by, 102, 7);

        for (let wy = by + 16; wy < GROUND_Y - 72; wy += 24) {
          for (let wx = bx + 12; wx < bx + 82; wx += 22) {
            const lit = ((Math.abs(i * 13 + wy + wx) % 4) !== 0);
            ctx.fillStyle = lit ? (level.id >= 3 ? 'rgba(250, 204, 21, 0.80)' : 'rgba(254, 249, 195, 0.68)') : 'rgba(15, 23, 42, 0.50)';
            ctx.fillRect(wx, wy, 12, 15);
          }
        }

        if (Math.abs(i) % 3 === 1) {
          ctx.fillStyle = '#090d16'; ctx.fillRect(bx + 5, GROUND_Y - 64, 86, 24);
          ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 1.5; ctx.strokeRect(bx + 5, GROUND_Y - 64, 86, 24);
          ctx.fillStyle = '#F59E0B'; ctx.font = 'bold 8.5px sans-serif'; ctx.fillText('202 CARRYOUT', bx + 11, GROUND_Y - 49);
        }
      }

      // Stage 1 Drifting Cherry Blossom Petals
      if (level.id === 1) {
        ctx.fillStyle = 'rgba(251, 207, 232, 0.88)';
        for (let p = 0; p < 20; p++) {
          const px = ((p * 67 - distance * 0.45) % W + W) % W;
          const py = ((p * 43 + performance.now() * 0.04) % (GROUND_Y - 24));
          ctx.beginPath(); ctx.ellipse(px, py, 4.5, 2.5, p, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Foreground 2.5D Sidewalk Deck, Curb & Perspective Roadway
      ctx.fillStyle = '#475569'; ctx.fillRect(0, GROUND_Y - 18, W, 14);
      ctx.fillStyle = '#64748b'; ctx.fillRect(0, GROUND_Y - 4, W, 4);
      const sidewalkScroll = (distance * 0.55) % 80;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.45)'; ctx.lineWidth = 1.5;
      for (let sw = -sidewalkScroll; sw < W + 80; sw += 80) {
        ctx.beginPath(); ctx.moveTo(sw + 10, GROUND_Y - 18); ctx.lineTo(sw, GROUND_Y - 4); ctx.stroke();
      }

      // Streetlamps + Warm Light Cones
      const lampScroll = (distance * 0.55) % 240;
      for (let lx = -lampScroll; lx < W + 40; lx += 240) {
        const cone = ctx.createLinearGradient(lx, GROUND_Y - 76, lx, GROUND_Y + 35);
        cone.addColorStop(0, 'rgba(254, 240, 138, 0.22)'); cone.addColorStop(1, 'rgba(254, 240, 138, 0)');
        ctx.fillStyle = cone;
        ctx.beginPath(); ctx.moveTo(lx + 2, GROUND_Y - 76); ctx.lineTo(lx - 42, GROUND_Y + 35); ctx.lineTo(lx + 46, GROUND_Y + 35); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#090d16'; ctx.fillRect(lx, GROUND_Y - 76, 4, 62);
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(lx + 2, GROUND_Y - 78, 5.5, 0, Math.PI * 2); ctx.fill();
      }

      // 2.5D Multi-Tone Asphalt Roadway
      const roadGrad = ctx.createLinearGradient(0, GROUND_Y, 0, H);
      roadGrad.addColorStop(0, '#0f172a'); roadGrad.addColorStop(0.25, '#1e293b'); roadGrad.addColorStop(1, '#090d16');
      ctx.fillStyle = roadGrad; ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
      ctx.fillStyle = level.accent; ctx.fillRect(0, GROUND_Y, W, 3.5);
      ctx.fillStyle = '#facc15';
      for (let sx = -(distance % 96); sx < W; sx += 96) ctx.fillRect(sx, GROUND_Y + 32, 48, 5);
    };
    const drawVehicle = (veh, bodyH, flipScaleX = 1, flipScaleY = 1) => {
      const baseY = bodyH * 0.5;
      ctx.save();
      ctx.scale(flipScaleX, flipScaleY);

      if (veh.tier === 0) {
        ctx.fillStyle = '#1e293b'; ctx.fillRect(-13, baseY - 12, 10, 7); ctx.fillRect(3, baseY - 12, 10, 7);
        ctx.fillStyle = veh.color;
        [-11, -5, 5, 11].forEach((wx) => { ctx.beginPath(); ctx.arc(wx, baseY - 3, 3.2, 0, Math.PI * 2); ctx.fill(); });
      } else if (veh.tier === 1) {
        ctx.strokeStyle = veh.color; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-22, baseY - 11); ctx.lineTo(-15, baseY - 7); ctx.lineTo(15, baseY - 7); ctx.lineTo(22, baseY - 11); ctx.stroke();
        ctx.fillStyle = '#94a3b8'; ctx.fillRect(-13, baseY - 7, 5, 3); ctx.fillRect(8, baseY - 7, 5, 3);
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.arc(-11, baseY - 3, 3.5, 0, Math.PI * 2); ctx.arc(11, baseY - 3, 3.5, 0, Math.PI * 2); ctx.fill();
      } else if (veh.tier === 2) {
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(-15, baseY - 7, 7, 0, Math.PI * 2); ctx.arc(15, baseY - 7, 7, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = veh.color; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-15, baseY - 7); ctx.lineTo(-3, baseY - 16); ctx.lineTo(10, baseY - 16); ctx.lineTo(15, baseY - 7);
        ctx.moveTo(-3, baseY - 16); ctx.lineTo(2, baseY - 7); ctx.lineTo(-15, baseY - 7);
        ctx.moveTo(10, baseY - 16); ctx.lineTo(7, baseY - 23); ctx.stroke();
      } else if (veh.tier === 3) {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(-16, baseY - 8, 8, 0, Math.PI * 2); ctx.arc(16, baseY - 8, 8, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(-16, baseY - 8, 4.5, 0, Math.PI * 2); ctx.arc(16, baseY - 8, 4.5, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = veh.color;
        ctx.beginPath(); ctx.moveTo(-20, baseY - 14); ctx.lineTo(-4, baseY - 21); ctx.lineTo(13, baseY - 20); ctx.lineTo(22, baseY - 15); ctx.lineTo(8, baseY - 11); ctx.lineTo(-14, baseY - 11); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(16, baseY - 8); ctx.lineTo(10, baseY - 25); ctx.stroke();
      } else {
        ctx.fillStyle = '#090d16';
        ctx.beginPath(); ctx.arc(-15, baseY - 8, 8.5, 0, Math.PI * 2); ctx.arc(15, baseY - 8, 8.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(-15, baseY - 8, 4, 0, Math.PI * 2); ctx.arc(15, baseY - 8, 4, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = veh.color; ctx.fillRect(-21, baseY - 18, 42, 9);
        ctx.fillStyle = '#1e293b'; ctx.fillRect(-10, baseY - 23, 18, 5);
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.strokeRect(17, baseY - 17, 6, 7);
      }
      ctx.restore();
    };

    const drawPlayer = (veh) => {
      if (invulnTimer > 0 && boostTimer <= 0 && Math.floor(invulnTimer * 16) % 2 === 0) return;
      ctx.save();
      const isBonked = player.bailing && player.crashType === 'BONK';
      const bodyH = (player.ducking || isBonked) ? 24 : player.h;
      ctx.translate(player.x, player.y - bodyH * 0.5);

      let boardScaleX = 1, boardScaleY = 1;
      if (player.bailing) {
        if (player.crashType === 'BONK') ctx.scale(1.22, 0.72);
        else if (player.activeTrick === 'UP') { ctx.rotate(-0.42); ctx.scale(1.26, 0.86); }
        else if (player.activeTrick === 'LEFT') boardScaleX = Math.cos(player.flipAngle * 2.2);
        else if (player.activeTrick === 'RIGHT') { ctx.rotate(Math.sin(player.flipAngle) * 0.25); boardScaleY = Math.cos(player.flipAngle * 2.6); }
        else ctx.rotate(player.flipAngle * (player.spinDir || 1));
      } else if (player.grinding) {
        ctx.rotate(-0.14);
      }

      drawVehicle(veh, bodyH, boardScaleX, boardScaleY);

      ctx.fillStyle = gender === 'GIRL' ? '#ec4899' : '#e2e8f0';
      ctx.fillRect(-10, -bodyH * 0.25, 20, bodyH * 0.42);
      ctx.fillStyle = '#7c4a2d';
      ctx.beginPath(); ctx.arc(2, -bodyH * 0.42, 10.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath(); ctx.arc(2, -bodyH * 0.45, 11, Math.PI, 0); ctx.fill();

      if (player.grinding) { ctx.fillStyle = '#facc15'; ctx.fillRect(-18, bodyH * 0.5 - 3, 36, 3.5); }
      if (boostTimer > 0 || upgradeMagnetTimer > 0 || invulnTimer > 0 || player.hasChocoTrick) {
        ctx.strokeStyle = (boostTimer > 0 || player.hasChocoTrick || player.activeTrick === 'SPECIAL') ? 'rgba(250, 204, 21, 0.85)' : 'rgba(56, 189, 248, 0.8)';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(0, 0, 35, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    };

    const drawHud = (veh) => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.90)'; ctx.fillRect(14, 10, 260, 56);
      ctx.fillStyle = level.accent; ctx.font = 'bold 11px sans-serif'; ctx.fillText(`${level.tag}: ${level.name.toUpperCase()}`, 22, 27);
      ctx.fillStyle = '#334155'; ctx.fillRect(22, 34, 240, 10);
      const barRatio = isFreestyle ? Math.max(0, (3 - freestyleDamage) / 3) : (bossChaseActive ? Math.max(0, bossChaseTimer / 20) : Math.min(1, distance / level.targetDist));
      ctx.fillStyle = bossChaseActive ? '#f43f5e' : '#10B981'; ctx.fillRect(22, 34, 240 * barRatio, 10);
      ctx.fillStyle = diff.color; ctx.font = 'bold 10px sans-serif';
      const leftSub = isFreestyle ? `TRICKS: ${tricksLanded} • HITS: ${freestyleDamage}/3` : (bossChaseActive ? '🚨 SURVIVE MPD & CHOPPER TRICK PURSUIT!' : `${diff.label} • CHECKPOINT: ${Math.max(0, Math.round(nextCheckpoint - distance))}m`);
      ctx.fillText(leftSub, 22, 58);

      const activeClock = bossChaseActive ? bossChaseTimer : timeLeft;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)'; ctx.fillRect(W * 0.5 - 82, 10, 164, 56);
      ctx.strokeStyle = bossChaseActive ? '#f43f5e' : (activeClock <= 6 ? '#ef4444' : '#38BDF8'); ctx.lineWidth = 2; ctx.strokeRect(W * 0.5 - 82, 10, 164, 56);
      ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 9.5px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(bossChaseActive ? '🚨 PURSUIT CLOCK' : (isFreestyle ? 'FREESTYLE CLOCK' : 'HOT CARRYOUT CLOCK'), W * 0.5, 24);
      ctx.fillStyle = activeClock <= 6 ? '#f43f5e' : '#38BDF8'; ctx.font = 'bold 24px monospace'; ctx.fillText(Math.max(0, activeClock).toFixed(1) + 's', W * 0.5, 50);
      ctx.textAlign = 'left';

      ctx.fillStyle = 'rgba(15, 23, 42, 0.90)'; ctx.fillRect(W - 274, 10, 260, 56);
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 11px sans-serif'; ctx.fillText(`${gender === 'GIRL' ? '🎀' : '🧢'} ${veh.name.toUpperCase()} (TIER ${veh.tier + 1}/5)`, W - 264, 27);
      ctx.fillStyle = '#334155'; ctx.fillRect(W - 264, 34, 240, 10);
      ctx.fillStyle = sauce >= 95 ? '#facc15' : veh.color; ctx.fillRect(W - 264, 34, 240 * (sauce / 100), 10);
      ctx.fillStyle = sauce >= 95 ? '#facc15' : (stageUpgraded ? '#10B981' : '#F59E0B');
      ctx.font = '10px sans-serif';
      const hudStatus = sauce >= 95
        ? '👑 METER FULL! RAMP QTE = 720° SPECIAL!'
        : (stageUpgraded
          ? `🔒 ${veh.name.toUpperCase()} LOCKED • 60-100% SPEED BOOST!`
          : `SAUCE: ${Math.round(sauce)}% • HIT 60% FOR ${VEHICLES.at(maxStageTier).name.toUpperCase()}!`);
      ctx.fillText(hudStatus, W - 264, 58);
    };
    let lastTs = performance.now();
    const tick = (now) => {
      if (gameEnded || !document.getElementById('sauce-run-canvas')) return;
      const rawDt = Math.min(0.05, (now - lastTs) / 1000); lastTs = now;

      const prevVeh = getVehicle();
      const obstacleAheadSoon = obstacles.some((ob) => !ob.smashed && ob.x >= distance - 20 && ob.x <= distance + 450);
      const tailSloMo = (boostTimer > 0 && boostTimer <= 1.25) || (trickGraceTimer > 0 && obstacleAheadSoon);
      const dt = countdownTimer > 0 ? 0 : (trickWindowTimer > 0 ? rawDt * 0.16 : (tailSloMo ? rawDt * 0.45 : rawDt));

      if (countdownTimer > 0) {
        populateTrackAhead();
        const ceilNum = Math.ceil(countdownTimer);
        if (ceilNum < lastBeepNum && ceilNum >= 1) { lastBeepNum = ceilNum; this._beep(440, 'triangle', 0.12, 0.09); }
        countdownTimer = Math.max(0, countdownTimer - rawDt);
        if (countdownTimer === 0) { goBannerTimer = 0.75; this._beep(760, 'square', 0.18, 0.10); }
      } else {
        if (goBannerTimer > 0) goBannerTimer = Math.max(0, goBannerTimer - rawDt);
        sauce = Math.max(0, sauce - (isFreestyle ? effBurnRate * 0.55 : effBurnRate) * dt);
        const curVeh = getVehicle();
        if (curVeh.tier > prevVeh.tier) {
          upgradeMagnetTimer = 1.8;
          spawnParticles(player.x, player.y - 20, curVeh.color, 18, 240);
          addFloater(player.x, player.y - 68, `🔒 UNLOCKED: ${curVeh.name.toUpperCase()}! (PERMANENT)`, curVeh.color);
          this._beep(660, 'square', 0.14, 0.09);
        }

        if (bossChaseActive) {
          bossChaseTimer -= dt;
          if (bossChaseTimer <= 0) { bossChaseTimer = 0; return finishRun(true); }
          if (trickWindowTimer <= 0 && !player.trickDone && bossChaseTimer > 1.2) {
            trickWindowTimer = 2.6;
            const dirs = ['UP', 'DOWN', 'LEFT', 'RIGHT'];
            trickPromptDir = dirs.at(Math.floor(Math.random() * dirs.length));
            this._beep(640, 'sawtooth', 0.12, 0.09);
          }
        } else {
          timeLeft -= dt;
          if (timeLeft <= 0) { timeLeft = 0; return finishRun(isFreestyle); }
        }

        if (boostTimer > 0) boostTimer = Math.max(0, boostTimer - rawDt);
        if (trickWindowTimer > 0) trickWindowTimer = Math.max(0, trickWindowTimer - rawDt);
        if (trickGraceTimer > 0) trickGraceTimer = Math.max(0, trickGraceTimer - rawDt);
        if (upgradeMagnetTimer > 0) upgradeMagnetTimer = Math.max(0, upgradeMagnetTimer - rawDt);
        if (invulnTimer > 0) invulnTimer = Math.max(0, invulnTimer - rawDt);
        if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - rawDt);
        if (flashTimer > 0) flashTimer = Math.max(0, flashTimer - rawDt);

        const speedBoostMult = boostTimer > 0 ? (tailSloMo ? 1.0 : 1.35) : (player.grinding ? 1.28 : 1.0);
        distance += effBaseSpeed * curVeh.speedMult * speedBoostMult * dt;
        if (distance >= nextCheckpoint) {
          nextCheckpoint += 5200;
          timeLeft += isFreestyle ? 8 : 6;
          triggerFlash('rgba(16, 185, 129, 0.25)', 0.2);
          addFloater(player.x + 20, player.y - 80, isFreestyle ? 'FREESTYLE ZONE! +8s' : 'CHECKPOINT! +6s', '#10B981');
          this._beep(780, 'triangle', 0.14, 0.09);
        }

        if (!isFreestyle && !bossChaseActive && distance >= level.targetDist) {
          if (level.id === 4) {
            bossChaseActive = true;
            bossChaseTimer = 20.0;
            player.trickDone = false;
            for (const ob of obstacles) { if (ob.x >= distance - 40) ob.smashed = true; }
            triggerFlash('rgba(239, 68, 68, 0.35)', 0.3);
            addFloater(player.x + 30, player.y - 84, '🚨 MPD & CHOPPER PURSUIT! CHAIN TRICKS FOR 20s!', '#f43f5e');
            this._beep(520, 'sawtooth', 0.25, 0.12);
          } else {
            return finishRun(true);
          }
        }

        populateTrackAhead();
        const prevY = player.y;
        player.vy += 1780 * dt; player.y += player.vy * dt;
        if (player.bailing) {
          const spinRate = player.crashType === 'POTHOLE' ? 18 : (player.crashType === 'CRASH' ? -15 : 12);
          player.flipAngle += spinRate * dt;
        }
        player.onBoostProp = null;

        let floorY = GROUND_Y;
        let onPlatform = false;
        for (const pr of props) {
          const sx = pr.x - distance + player.x;
          if (sx + pr.w < player.x - 24 || sx > player.x + 24) continue;
          if (pr.type === 'RAMP') {
            const progress = Math.max(0, Math.min(1, (player.x - sx) / pr.w));
            const slopeY = pr.y - progress * pr.h;
            if (player.y >= slopeY - 12 && player.vy >= -120) {
              floorY = Math.min(floorY, slopeY);
              player.onBoostProp = 'RAMP';
              if ((player.hasChocoTrick || isFreestyle) && trickWindowTimer <= 0 && !player.trickDone) {
                trickWindowTimer = isFreestyle ? 2.4 : 3.5;
                const dirs = ['UP', 'DOWN', 'LEFT', 'RIGHT'];
                trickPromptDir = dirs.at(Math.floor(Math.random() * dirs.length));
                this._beep(560, 'sine', 0.14, 0.10);
              }
            }
          } else if (pr.type === 'HYDRANT' && Math.abs(player.y - pr.y) < 30) {
            player.onBoostProp = 'HYDRANT';
          } else if (pr.type === 'GOGO_PAD' && Math.abs(player.y - pr.y) < 24 && boostTimer <= 0) {
            boostTimer = 1.1; sauce = Math.min(100, sauce + 4); addFloater(player.x, player.y - 55, 'GO-GO BOOST!', '#a855f7');
          } else if (pr.type === 'PLATFORM') {
            if (player.vy >= 0 && prevY <= pr.y + 8 && player.y >= pr.y) { floorY = Math.min(floorY, pr.y); onPlatform = true; }
          }
        }
        if (player.y >= floorY) {
          if (onPlatform && (prevY < floorY - 4 || player.ducking || player.grinding)) {
            if (!player.grinding) {
              grindsLanded += 1;
              addFloater(player.x, floorY - 58, '⚡ MOMENTUM GRIND! +150', '#38BDF8');
              this._beep(520, 'sawtooth', 0.08, 0.06);
            }
            player.grinding = true;
            if (Math.random() < 0.65) spawnParticles(player.x - 10, floorY - 2, '#facc15', 2, 110);
          } else if (!onPlatform) {
            player.grinding = false;
          }
          player.y = floorY; player.vy = 0; player.jumpsUsed = 0; player.bailing = false; player.crashType = null; player.activeTrick = null; player.flipAngle = 0;
          if (bossChaseActive) player.trickDone = false;
        } else if (!onPlatform) {
          player.grinding = false;
        }
        const pTop = player.y - (player.ducking ? 28 : player.h);
        const magnetActive = boostTimer > 0 || upgradeMagnetTimer > 0;
        const isAirborne = player.y < GROUND_Y - 8;
        const pCenterY = player.y - (player.ducking ? 14 : player.h * 0.5);

        for (const cb of chocoBars) {
          if (cb.collected) continue;
          const cx = cb.x - distance + player.x;
          if (Math.abs(cx - player.x) < 40 && cb.y >= pTop - 24 && cb.y <= player.y + 18) {
            cb.collected = true; player.hasChocoTrick = true; player.trickDone = false;
            spawnParticles(cx, cb.y, '#92400e', 14, 200);
            addFloater(player.x, pTop - 20, '🍫 202 BAR ARMED! HIT RAMP!', '#F59E0B');
            this._beep(620, 'triangle', 0.10, 0.09);
          }
        }

        for (const j of jars) {
          if (j.collected) continue;
          let jx = j.x - distance + player.x;
          if (magnetActive && Math.hypot(jx - player.x, j.y - pCenterY) < 270) {
            j.x += (distance - j.x) * Math.min(1, 14 * rawDt);
            j.y += (pCenterY - j.y) * Math.min(1, 14 * rawDt);
            jx = j.x - distance + player.x;
          }
          const hitX = magnetActive ? 48 : (isAirborne ? 40 : 28);
          const padTop = magnetActive ? 38 : (isAirborne ? 28 : 14);
          const padBot = magnetActive ? 26 : (isAirborne ? 22 : 8);
          if (Math.abs(jx - player.x) < hitX && j.y >= pTop - padTop && j.y <= player.y + padBot) {
            j.collected = true; jarsCollected += 1; sauce = Math.min(100, sauce + 5.8); timeLeft += 0.16;
            spawnParticles(jx, j.y, '#f97316', 6, 130);
            if (jarsCollected % 5 === 0) addFloater(player.x, pTop - 16, '+0.16s & +SAUCE!', '#F59E0B');
            this._beep(540, 'sine', 0.05, 0.06);
          }
        }

        for (const hh of halfAndHalfs) {
          if (hh.collected) continue;
          const hx = hh.x - distance + player.x;
          const hhHitX = isAirborne ? 46 : 36;
          if (Math.abs(hx - player.x) < hhHitX && hh.y >= pTop - 28 && hh.y <= player.y + 22) {
            hh.collected = true; halfHalfsCollected += 1; sauce = Math.min(100, sauce + 45); timeLeft += 3.0; boostTimer = 2.8; invulnTimer = 3.4;
            for (const ob of obstacles) { if (!ob.smashed && ob.x > distance - 20 && ob.x < distance + 280) ob.smashed = true; }
            triggerFlash('rgba(250, 204, 21, 0.30)', 0.22); spawnParticles(hx, hh.y, '#facc15', 22, 260);
            addFloater(player.x, pTop - 28, '🥤 HALF & HALF! SHIELD + MAGNET + SLO-MO EXIT', '#facc15'); this._beep(740, 'square', 0.16, 0.10);
          }
        }

        for (const ob of obstacles) {
          if (ob.smashed || bossChaseActive) continue;
          const ox = ob.x - distance + player.x;
          if (ox + ob.w < player.x - 14 || ox > player.x + 14) continue;
          const hitPothole = ob.type === 'POTHOLE' && player.y >= GROUND_Y - 6 && player.x > ox + 10 && player.x < ox + ob.w - 10;
          const hitSolid = ob.type !== 'POTHOLE' && player.y > ob.y - ob.h + 6 && pTop < ob.y - 4;
          if (hitPothole || hitSolid) {
            if (boostTimer > 0 || (!hitPothole && curVeh.smashLevel >= ob.reqSmash)) {
              ob.smashed = true; spawnParticles(ox, ob.y - 20, '#F59E0B', 14, 240); addFloater(ox, ob.y - 36, 'SMASH!', '#F59E0B');
            } else if (invulnTimer <= 0) {
              ob.smashed = true; crashCount += 1; invulnTimer = 1.4; shakeTimer = 0.35; player.grinding = false; player.bailing = true; player.flipAngle = 0;
              const isOverhang = ob.type === 'AWNING' || ob.type === 'SCAFFOLD';
              player.crashType = hitPothole ? 'POTHOLE' : (isOverhang ? 'BONK' : 'CRASH');
              player.vy = hitPothole ? -290 : (isOverhang ? 240 : -520);
              spawnParticles(player.x, player.y - 20, hitPothole ? '#64748b' : '#f43f5e', 16, 220);
              triggerFlash('rgba(244, 63, 94, 0.45)', 0.28); this._beep(hitPothole ? 95 : 130, 'sawtooth', 0.22, 0.12);
              const reason = hitPothole ? 'POTHOLE TRIP' : (isOverhang ? 'OVERHANG BONK' : 'CRASH');
              if (isFreestyle) {
                freestyleDamage += 1;
                timeLeft = Math.max(0.5, timeLeft - 2.5);
                addFloater(player.x, pTop - 24, `${reason}! HITS: ${freestyleDamage}/3`, '#f43f5e');
                if (freestyleDamage >= 3) return finishRun(true);
              } else if (sauce > 15 || stageUpgraded) {
                sauce = Math.max(0, sauce - 25); timeLeft = Math.max(0.5, timeLeft - 3);
                addFloater(player.x, pTop - 24, `${reason}! -3s & -25% SAUCE`, '#f43f5e');
              } else {
                sauce = 0; timeLeft = Math.max(0.5, timeLeft - 4); distance = Math.max(0, distance - 120);
                addFloater(player.x, pTop - 24, `${reason} WIPEOUT! -4s`, '#f43f5e');
              }
            }
          }
        }
      }
      const curVeh = getVehicle();
      for (let i = particles.length - 1; i >= 0; i--) { const pt = particles.at(i); pt.x += pt.vx * rawDt; pt.y += pt.vy * rawDt; pt.life -= rawDt; if (pt.life <= 0) particles.splice(i, 1); }
      for (let i = floaters.length - 1; i >= 0; i--) { floaters.at(i).y -= 36 * rawDt; floaters.at(i).life -= rawDt; if (floaters.at(i).life <= 0) floaters.splice(i, 1); }

      ctx.save();
      if (shakeTimer > 0) ctx.translate((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
      drawBackground();

      const cpX = nextCheckpoint - distance + player.x;
      if (cpX > -60 && cpX < W + 60 && (isFreestyle || nextCheckpoint < level.targetDist)) {
        ctx.fillStyle = '#10B981'; ctx.fillRect(cpX - 4, GROUND_Y - 130, 8, 130); ctx.fillRect(cpX - 45, GROUND_Y - 135, 90, 22);
        ctx.fillStyle = '#090d16'; ctx.font = 'bold 10px sans-serif'; ctx.fillText(isFreestyle ? 'FREESTYLE +8s' : 'CHECKPOINT +6s', cpX - 40, GROUND_Y - 120);
      }
      const finX = level.targetDist - distance + player.x;
      if (!isFreestyle && !bossChaseActive && finX > -80 && finX < W + 120) {
        ctx.fillStyle = '#F59E0B'; ctx.fillRect(finX - 6, GROUND_Y - 160, 12, 160); ctx.fillRect(finX - 70, GROUND_Y - 165, 140, 26);
        ctx.fillStyle = '#090d16'; ctx.font = 'bold 11px sans-serif'; ctx.fillText(level.id === 4 ? '🚨 MPD PURSUIT LINE' : '🏁 CARRYOUT DROP-OFF', finX - 63, GROUND_Y - 148);
      }

      for (const pr of props) {
        const sx = pr.x - distance + player.x; if (sx + pr.w < -80 || sx > W + 80) continue;
        if (pr.type === 'RAMP') {
          ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.moveTo(sx, pr.y); ctx.lineTo(sx + pr.w, pr.y - pr.h); ctx.lineTo(sx + pr.w, pr.y); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2; ctx.stroke();
        } else if (pr.type === 'HYDRANT') {
          ctx.fillStyle = '#38BDF8'; ctx.fillRect(sx + 11, pr.y - 58, 10, 32);
          ctx.fillStyle = '#ef4444'; ctx.fillRect(sx + 8, pr.y - 26, 16, 26); ctx.fillRect(sx + 4, pr.y - 18, 24, 6);
        } else if (pr.type === 'GOGO_PAD') {
          ctx.fillStyle = '#7e22ce'; ctx.beginPath(); ctx.ellipse(sx + pr.w * 0.5, pr.y - 5, pr.w * 0.5, 9, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.5; ctx.stroke();
        } else if (pr.type === 'PLATFORM') {
          ctx.fillStyle = '#334155'; ctx.fillRect(sx + 14, pr.y + pr.h, 10, GROUND_Y - pr.y - pr.h); ctx.fillRect(sx + pr.w - 24, pr.y + pr.h, 10, GROUND_Y - pr.y - pr.h);
          ctx.fillStyle = '#64748b'; ctx.fillRect(sx, pr.y, pr.w, pr.h); ctx.fillStyle = level.accent; ctx.fillRect(sx, pr.y, pr.w, 4);
        }
      }

      for (const j of jars) {
        if (j.collected) continue; const jx = j.x - distance + player.x; if (jx < -30 || jx > W + 30) continue;
        ctx.fillStyle = '#ea580c'; ctx.beginPath(); ctx.roundRect(jx - 8, j.y - 11, 16, 22, 4); ctx.fill();
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(jx - 7, j.y - 14, 14, 4);
      }

      for (const cb of chocoBars) {
        if (cb.collected) continue; const cx = cb.x - distance + player.x; if (cx < -50 || cx > W + 50) continue;
        ctx.fillStyle = 'rgba(245, 158, 11, 0.25)'; ctx.beginPath(); ctx.arc(cx, cb.y, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#451a03'; ctx.fillRect(cx - 16, cb.y - 10, 32, 20);
        ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2; ctx.strokeRect(cx - 16, cb.y - 10, 32, 20);
        ctx.fillStyle = '#F59E0B'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('202', cx, cb.y + 4); ctx.textAlign = 'left';
      }

      for (const hh of halfAndHalfs) {
        if (hh.collected) continue; const hx = hh.x - distance + player.x; if (hx < -50 || hx > W + 50) continue;
        ctx.fillStyle = 'rgba(250, 204, 21, 0.24)'; ctx.beginPath(); ctx.arc(hx, hh.y, 26, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef08a'; ctx.fillRect(hx - 10, hh.y - 16, 20, 16);
        ctx.fillStyle = '#92400e'; ctx.fillRect(hx - 10, hh.y, 20, 16);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.strokeRect(hx - 10, hh.y - 16, 20, 32);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(hx + 2, hh.y - 24, 3, 10);
        ctx.fillStyle = '#facc15'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('HALF & HALF', hx, hh.y - 26); ctx.textAlign = 'left';
      }

      for (const ob of obstacles) {
        if (ob.smashed || bossChaseActive) continue; const ox = ob.x - distance + player.x; if (ox + ob.w < -60 || ox > W + 60) continue;
              for (const ob of obstacles) {
        if (ob.smashed || bossChaseActive) continue;
        const ox = ob.x - distance + player.x;
        if (ox + ob.w < -60 || ox > W + 60) continue;

        if (ob.type === 'POTHOLE') {
          // 2.5D Deep Crater + Glowing Orange Warning Rim
          ctx.fillStyle = '#020617';
          ctx.beginPath(); ctx.ellipse(ox + ob.w * 0.5, GROUND_Y + 7, ob.w * 0.52, 11, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#1e293b';
          ctx.beginPath(); ctx.ellipse(ox + ob.w * 0.5, GROUND_Y + 9, ob.w * 0.42, 6, 0, 0, Math.PI); ctx.fill();
          ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.ellipse(ox + ob.w * 0.5, GROUND_Y + 7, ob.w * 0.52, 11, 0, 0, Math.PI * 2); ctx.stroke();
        } else if (ob.type === 'CONE') {
          // Ground Shadow + 3D Shaded Cone + White Collar
          ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.ellipse(ox + ob.w * 0.5, ob.y + 3, ob.w * 0.65, 5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ea580c'; ctx.fillRect(ox - 2, ob.y - 4, ob.w + 4, 5);
          ctx.fillStyle = '#f97316';
          ctx.beginPath(); ctx.moveTo(ox + 2, ob.y - 3); ctx.lineTo(ox + ob.w * 0.5, ob.y - ob.h); ctx.lineTo(ox + ob.w - 2, ob.y - 3); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.5; ctx.stroke();
          ctx.fillStyle = '#ffffff'; ctx.fillRect(ox + 7, ob.y - 18, ob.w - 14, 6);
        } else if (ob.type === 'BARRICADE') {
          // Ground Shadow + 2.5D Side Posts + High-Vis Hazard Stripes + Amber Beacons
          ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(ox - 3, ob.y - 2, ob.w + 10, 6);
          ctx.fillStyle = '#64748b'; ctx.fillRect(ox + 5, ob.y - ob.h, 6, ob.h); ctx.fillRect(ox + ob.w - 8, ob.y - ob.h, 6, ob.h);
          ctx.fillStyle = '#facc15'; ctx.fillRect(ox - 2, ob.y - ob.h + 5, ob.w + 4, 18);
          ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.5; ctx.strokeRect(ox - 2, ob.y - ob.h + 5, ob.w + 4, 18);
          ctx.fillStyle = '#090d16';
          ctx.fillRect(ox + 4, ob.y - ob.h + 8, 8, 12); ctx.fillRect(ox + 18, ob.y - ob.h + 8, 8, 12); ctx.fillRect(ox + 32, ob.y - ob.h + 8, 6, 12);
          ctx.fillStyle = '#fb923c'; ctx.beginPath(); ctx.arc(ox + 6, ob.y - ob.h + 2, 4, 0, Math.PI * 2); ctx.arc(ox + ob.w - 6, ob.y - ob.h + 2, 4, 0, Math.PI * 2); ctx.fill();
        } else if (ob.type === 'VAN') {
          // Ground Shadow + 2.5D Roof Extrusion + High-Contrast Delivery Van
          ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(ox - 4, ob.y - 3, ob.w + 12, 7);
          ctx.fillStyle = '#cbd5e1'; ctx.fillRect(ox + 6, ob.y - ob.h - 5, ob.w - 4, 8);
          ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(ox, ob.y - ob.h, ob.w, ob.h - 10, 6); ctx.fill();
          ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = '#0284c7'; ctx.fillRect(ox + 8, ob.y - ob.h + 10, 26, 19);
          ctx.fillStyle = '#f97316'; ctx.fillRect(ox + 38, ob.y - 34, 42, 10);
          ctx.fillStyle = '#090d16'; ctx.beginPath(); ctx.arc(ox + 19, ob.y - 9, 9.5, 0, Math.PI * 2); ctx.arc(ox + ob.w - 19, ob.y - 9, 9.5, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ox + 19, ob.y - 9, 4.5, 0, Math.PI * 2); ctx.arc(ox + ob.w - 19, ob.y - 9, 4.5, 0, Math.PI * 2); ctx.stroke();
        } else if (ob.type === 'AWNING') {
          // 2.5D Hanging Awning + Glowing Cyan Duck Clearance Bar
          ctx.fillStyle = '#450a0a'; ctx.fillRect(ox + 12, 0, ob.w - 18, ob.y - 18);
          for (let s = 0; s < 6; s++) { ctx.fillStyle = s % 2 === 0 ? '#f97316' : '#fef08a'; ctx.fillRect(ox + s * (ob.w / 6), ob.y - 24, ob.w / 6, 24); }
          ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.5; ctx.strokeRect(ox, ob.y - 24, ob.w, 24);
          ctx.fillStyle = '#38BDF8'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('⬇ DUCK', ox + ob.w * 0.5, ob.y - 8); ctx.textAlign = 'left';
        } else if (ob.type === 'SCAFFOLD') {
          // 2.5D Steel Truss + Glowing Cyan Duck Clearance Deck
          ctx.fillStyle = '#475569'; ctx.fillRect(ox + 6, 0, 6, GROUND_Y); ctx.fillRect(ox + ob.w - 12, 0, 6, GROUND_Y);
          ctx.fillStyle = '#f59e0b'; ctx.fillRect(ox, ob.y - 16, ob.w, 16);
          ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.5; ctx.strokeRect(ox, ob.y - 16, ob.w, 16);
          ctx.fillStyle = '#94a3b8'; ctx.fillRect(ox + 6, 80, ob.w - 12, 6); ctx.fillRect(ox + 6, 170, ob.w - 12, 6);
          ctx.fillStyle = '#090d16'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('⬇ DUCK', ox + ob.w * 0.5, ob.y - 4); ctx.textAlign = 'left';
        }
      }
            }

      if (bossChaseActive) {
        const pulse = Math.sin(performance.now() * 0.015);
        const copX = 52 + pulse * 8;
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.roundRect(copX - 38, GROUND_Y - 34, 76, 26, 5); ctx.fill();
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(copX - 18, GROUND_Y - 46, 38, 14);
        ctx.fillStyle = pulse > 0 ? '#ef4444' : '#38BDF8'; ctx.fillRect(copX - 6, GROUND_Y - 51, 14, 5);
        ctx.fillStyle = '#090d16'; ctx.beginPath(); ctx.arc(copX - 20, GROUND_Y - 8, 8, 0, Math.PI * 2); ctx.arc(copX + 20, GROUND_Y - 8, 8, 0, Math.PI * 2); ctx.fill();

        const heliX = 240 + Math.cos(performance.now() * 0.004) * 35;
        const heliY = 108 + Math.sin(performance.now() * 0.006) * 10;
        ctx.fillStyle = 'rgba(254, 240, 138, 0.14)';
        ctx.beginPath(); ctx.moveTo(heliX, heliY + 12); ctx.lineTo(player.x - 45, GROUND_Y); ctx.lineTo(player.x + 55, GROUND_Y); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.ellipse(heliX, heliY, 34, 13, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(heliX - 58, heliY - 4, 28, 6);
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(heliX - 46, heliY - 16); ctx.lineTo(heliX + 46, heliY - 16); ctx.stroke();
      }
      drawPlayer(curVeh);
      particles.forEach((pt) => { ctx.fillStyle = pt.color; ctx.fillRect(pt.x, pt.y, pt.size, pt.size); });
      floaters.forEach((fl) => { ctx.globalAlpha = Math.min(1, fl.life * 1.4); ctx.fillStyle = fl.color; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(fl.text, fl.x, fl.y); ctx.textAlign = 'left'; });
      ctx.globalAlpha = 1;

      if (trickWindowTimer > 0) {
        const ARROW_MAP = { UP: '⬆️ UP', DOWN: '⬇️ DOWN', LEFT: '⬅️ LEFT', RIGHT: '➡️ RIGHT' };
        ctx.fillStyle = 'rgba(245, 158, 11, 0.16)'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.94)'; ctx.fillRect(W * 0.5 - 175, 86, 350, 88);
        ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 3; ctx.strokeRect(W * 0.5 - 175, 86, 350, 88);
        ctx.fillStyle = '#fef08a'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(bossChaseActive ? '🚨 EVADE PURSUIT! PRESS OR SWIPE:' : (sauce >= 95 ? '👑 FULL METER! SWIPE OR PRESS FOR 720° SPECIAL:' : '🍫 #202 TRICK QTE — PRESS OR SWIPE:'), W * 0.5, 108);
        ctx.fillStyle = '#F59E0B'; ctx.font = 'bold 30px sans-serif';
        ctx.fillText(ARROW_MAP[trickPromptDir] || '⬆️ UP', W * 0.5, 144);
        ctx.fillStyle = '#38BDF8'; ctx.font = 'bold 11px monospace';
        ctx.fillText(trickWindowTimer.toFixed(1) + 's', W * 0.5, 165);
        ctx.textAlign = 'left';
      } else if (tailSloMo) {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.14)'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#38BDF8'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('⏱️ SLO-MO EXIT — LINE UP NEXT OBSTACLE!', W * 0.5, 92); ctx.textAlign = 'left';
      }
      if (countdownTimer > 0) {
        ctx.fillStyle = 'rgba(7, 11, 20, 0.52)'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#F59E0B'; ctx.font = 'bold 76px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(String(Math.ceil(countdownTimer)), W * 0.5, H * 0.5 + 18);
        ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 14px sans-serif';
        ctx.fillText('GET READY TO DELIVER!', W * 0.5, H * 0.5 + 52); ctx.textAlign = 'left';
      } else if (goBannerTimer > 0) {
        ctx.fillStyle = '#10B981'; ctx.font = 'bold 64px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('GO!', W * 0.5, H * 0.5 + 15); ctx.textAlign = 'left';
      }

      if (flashTimer > 0 && flashColor) { ctx.fillStyle = flashColor; ctx.fillRect(0, 0, W, H); }
      drawHud(curVeh);
      ctx.restore();
      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }
}
window.GoGoCarryoutRun = GoGoCarryoutRun;
