import * as THREE from 'three';
// Universe202/UI/Smartphone202.js
// FULL 202-OS SMARTPHONE APP LAUNCHER + 202 TECH & ELECTRONICS STORE
import { SocialFlexApp } from './SocialFlexApp.js';

export const ELECTRONICS_CATALOG = [
  // Upgradeable Mobile Phones
  { id: 'phone_burner', name: 'Twooh Two Burner Flip Phone', cat: 'Mobile Phones', price: 450, desc: 'Compact hinged clamshell phone with tactile keypad & external caller display.' },
  { id: 'phone_groove', name: 'Groove Glide HD Smartphone', cat: 'Mobile Phones', price: 1800, desc: 'Edge-to-edge glass smartphone with triple-camera array & sleek aluminum frame.' },
  { id: 'phone_monument', name: 'Monument Pro Max Widescreen Phone', cat: 'Mobile Phones', price: 4500, desc: 'Titanium-frame OLED flagship with ultra-bright edge-to-edge display.' },
  { id: 'phone_crown_fold', name: 'Capital Crown Fold Unfolding Tablet Phone', cat: 'Mobile Phones', price: 9500, desc: 'Precision hinge-unfolding wide OLED tablet phone.' },
  // Portable & Wearable Electronics
  { id: 'elec_walkman', name: 'Wired Retro Clip-On Walkman & Foam Phones', cat: 'Portable Audio', price: 240, desc: 'Metallic cassette player belt-clip with retro orange foam headphones.' },
  { id: 'elec_fitband', name: 'Sport Fitness Band Tracker', cat: 'Wearable Tech', price: 280, desc: 'Contoured silicone wrist band with curved OLED step & pulse display.' },
  { id: 'elec_pill_spk', name: 'Compact Portable Pill Bluetooth Speaker', cat: 'Portable Audio', price: 350, desc: 'Cylindrical anodized aluminum speaker with passive bass radiators.' },
  { id: 'elec_cans_blk', name: 'Wireless Over-Ear Studio Headphones (Black)', cat: 'Portable Audio', price: 1450, desc: 'Cushioned headband, pivoting ear cups & glowing cyan LED rings.' },
  { id: 'elec_cans_rose', name: 'Wireless Over-Ear Studio Headphones (Rose/Gold)', cat: 'Portable Audio', price: 1450, desc: 'Soft-touch rose-pink cups with brushed-gold hinges & warm LED rings.' },
  { id: 'elec_handheld', name: 'Pocket Monochrome Brick Handheld', cat: 'Handheld Consoles', price: 260, desc: 'Classic vertical pocket handheld with D-pad & crisp LCD screen.' },
  { id: 'elec_handheld_col', name: 'Backlit Color Handheld Arcade Deck', cat: 'Handheld Consoles', price: 1450, desc: 'Wide-screen portable console with dual analog sticks & backlit display.' },
  { id: 'elec_handheld_oled', name: 'OLED Pro Handheld & Docking Station', cat: 'Handheld Consoles', price: 4200, desc: 'Flagship portable OLED deck with weighted home TV dock.' },
  { id: 'elec_boombox', name: 'Classic Street Boombox Stereo', cat: 'Portable Audio', price: 3400, desc: 'Sculpted chrome handle, dual 8-inch woofers & equalizer LED bars.' },
  { id: 'elec_ar_chrono', name: 'Twooh Two Holographic Wrist Chrono & AR Visor', cat: 'Wearable Tech', price: 7800, desc: 'Brand signature milled-gold smartwatch paired with a sleek wraparound AR visor.' }
];

export const DISTRICT_GPS_PINS = [

  { id: 'casino', name: 'Chroma Club Casino & Hotel Two (West Plaza)', x: -46, z: 0, color: '#F59E0B' },
  { id: 'dome', name: 'The 202 Super Dome (East Plaza)', x: 46, z: 0, color: '#38BDF8' },
  { id: 'casino', name: 'Chroma Club Casino & Hotel Two (Central)', x: 0, z: 36, color: '#F59E0B' },
  { id: 'museum', name: 'District Museum (NW)', x: -145, z: 75, color: '#94A3B8' },
  { id: 'arcade', name: 'Grand Twooh Two Arcade (NE Flagship)', x: 110, z: 110, color: '#a855f7' },
  { id: 'ourboretum', name: 'Ourboretum (NE)', x: 145, z: 75, color: '#10B981' },
  { id: 'xgames', name: 'X Games Pier (SW)', x: -110, z: -110, color: '#10B981' },
  { id: 'arcade_sw', name: 'SW Pier Mini-Arcade (SW)', x: -140, z: -110, color: '#a855f7' },
  { id: 'waterfront', name: 'The Waterfront Ferry Dock (SW)', x: -185, z: -135, color: '#38BDF8' },
  { id: 'gridlock', name: 'Gridlock Coliseum (SE)', x: 110, z: -110, color: '#F59E0B' },
  { id: 'arcade_se', name: 'SE Pit-Stop Mini-Arcade (SE)', x: 135, z: -110, color: '#a855f7' },
  { id: 'awakening', name: 'The Awakening Sculpture (SE)', x: 145, z: -75, color: '#D97706' }
];

export class Smartphone202UI {
  constructor(avatarMgr, state, helpers) {
    this.avatarMgr = avatarMgr;
    this.state = state;
    this.h = helpers;
    window.socialApp = window.socialApp || new SocialFlexApp(state, helpers);

    this.state.ownedPetApparel = this.state.ownedPetApparel || [];
        if (
      !Array.isArray(this.state.friendsList) ||
      this.state.friendsList.length === 0 ||
      this.state.friendsList.some((f) => !f || f.id === 'fr_bigtwo' || !f.dmvV4)
    ) {
      this.state.friendsList = [
        {
          id: 'fr_two',
          name: '202',
          nickname: '2',
          persona: 'ride_or_die',
          dmvV4: true,
          online: true,
          zone: 'Chuck Brown Plaza',
          x: 6,
          z: -42,
          note: '🌟 Nickname: "2" — Down for Mini-Arcades, NE Flagship, Hoops & Food!',
          chatLog: [
            { sender: '2', time: '10:15 AM', text: 'Kill, moe! It is 2—what is the move today? Hit one of the Quadrant Mini-Arcades, run 48-card ZIMU at the NE Flagship, or walk the Plaza, say less!' }
          ]
        },
        {
          id: 'fr_kiki',
          name: 'BlossomKiki_202',
          persona: 'duelist',
          dmvV4: true,
          online: true,
          zone: 'Grand Twooh Two Arcade (NE Flagship)',
          x: 110,
          z: 110,
          note: '🃏 FLUX POINT: ZIMU Circuit Ace (Overload Blitz 48)',
          chatLog: [
            { sender: 'BlossomKiki_202', time: '10:18 AM', text: 'You lunchin if you think your 48-card deck is surviving my Overload Blitz rush at the NE Flagship Arcade, moe!' }
          ]
        },
        {
          id: 'fr_sol',
          name: 'Sol_Tactician',
          persona: 'casual_duelist',
          dmvV4: true,
          online: true,
          zone: 'SE Pit-Stop Mini-Arcade',
          x: 135,
          z: -110,
          note: '🛡️ Occasional ZIMU Strategist (Immovable Bastion & Binder Reserves)',
          chatLog: [
            { sender: 'Sol_Tactician', time: '10:20 AM', text: 'I only step to the ZIMU table on occasion, but when I do, my 48-card Immovable Bastion wall breaks every blitz.' }
          ]
        },
        {
          id: 'fr_darius',
          name: 'GridlockDarius',
          persona: 'gearhead',
          dmvV4: true,
          online: true,
          zone: 'Gridlock Coliseum (SE)',
          x: 110,
          z: -110,
          note: '🏎️ Chop-Shop & Gridlock Coliseum Champ',
          chatLog: [
            { sender: 'GridlockDarius', time: '10:22 AM', text: 'Sweet! Just tuned that jont past The Awakening—hit the Chop-Shop before you carry yourself into the Coliseum pit, young!' }
          ]
        },
        {
          id: 'fr_auntiemae',
          name: 'Auntie Mae',
          persona: 'elder',
          dmvV4: true,
          online: true,
          zone: 'Blossom Heights (NW)',
          x: -95,
          z: 85,
          note: '🍲 Blossom Heights Kitchen & Wisdom',
          chatLog: [
            { sender: 'Auntie Mae', time: '10:25 AM', text: 'Stop by Blossom Heights whenever you are hungry—a warm meal keeps your energy up all day, sweetheart!' }
          ]
        },
        {
          id: 'fr_vance',
          name: 'Captain Vance',
          persona: 'mariner',
          dmvV4: true,
          online: true,
          zone: 'The Waterfront Ferry Dock (SW)',
          x: -185,
          z: -135,
          note: '⚓ SW Pier Ferry & Angler Guide',
          chatLog: [
            { sender: 'Captain Vance', time: '10:30 AM', text: 'Tide is high down at the Southwest Pier. Bring a rod for Angler Tokens or hop the ferry to RPG Island.' }
          ]
        }
      ];
    }


    this.state.phoneStats = this.state.phoneStats || {
      loginStreak: 1,
      lastSignInDate: '',
      activeSecondsToday: 0,
      claimedMilestones: [],
      lastAlertedRestockExpiry: 0,
      smsInbox: []
    };
    this._bindHotkey()
    this._buildCornerRadar();
}
  _bindHotkey() {
    window.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'p' && !this.state.pausedFor2DOverlay) {
        this.openPhone('home');
      }
    });
  }

  _syncProgressionUnlocks() {
    const u = this.state.unlockedPhoneApps;
    if ((this.state.ownedVehicles?.length || 0) > 0 || Boolean(window.vehicleMgr?.activeVehicle)) {
      u.chopShop = true;
    }
    const ownedCount = Object.keys(this.state.zimuCollection || {}).length;
    if ((this.state.zimuRankedWins || 0) > 0 || (this.state.zimuUnrankedWins || 0) > 0 || (this.state.zimuPacksOpened || 0) > 0 || ownedCount > 0) {
      u.zimu = true;
    }
    if ((this.state.rpgCoins || 0) > 0 || this.state.visitedRpgIsland) {
      u.rpgIsland = true;
    }
    if (this.state.crewTag) {
      u.crews = true;
    }
        if ((this.state.ownedResidenceTier || 0) >= 1) {
      u.residence = true;
    }
  }

  _getRadarTransform() {

    const size = 204;
    const half = size / 2;
    const pos = this.avatarMgr?.playerRoot?.position || { x: 0, z: 0 };
    const zoom = this._radarZoom || 2.0;
    const scale = (size / 440) * zoom;

    const isDriving = Boolean(window.vehicleMgr?.isDriving && window.vehicleMgr?.activeMesh);
    const yaw = isDriving
      ? (window.vehicleMgr.activeMesh.rotation.y || 0)
      : (this.avatarMgr?.playerRoot?.rotation?.y || 0);

    // Keep player centered when zoomed in (>1.1x) or rotating
    const rotate = zoom > 1.1;
    const centerWx = rotate ? pos.x : 0;
    const centerWz = rotate ? pos.z : 0;
    const theta = rotate ? (yaw - Math.PI) : 0;
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);

    const worldToScreen = (wx, wz) => {
      const dx = (wx - centerWx) * scale;
      const dz = (wz - centerWz) * scale;
      return {
        x: half + (dx * cos - dz * sin),
        y: half + (dx * sin + dz * cos)
      };
    };

    const screenToWorld = (sx, sy) => {
      const rx = sx - half;
      const ry = sy - half;
      const dx = (rx * cos + ry * sin) / scale;
      const dz = (-rx * sin + ry * cos) / scale;
      return {
        wx: Math.round(centerWx + dx),
        wz: Math.round(centerWz + dz)
      };
    };

    return { size, half, pos, scale, rotate, yaw, worldToScreen, screenToWorld };
  }

  _buildCornerRadar() {
    if (document.getElementById('u202-corner-radar')) return;
    this._radarZoom = 2.0;
    this._radarHoverPin = null;
    this._radarHoverCoords = null;

    const box = document.createElement('div');
    box.id = 'u202-corner-radar';
    box.style.cssText = 'position:fixed; bottom:112px; right:14px; z-index:95; background:rgba(15,23,42,0.92); border:1.5px solid #38BDF8; border-radius:14px; padding:8px; text-align:center; backdrop-filter:blur(8px); box-shadow:0 8px 22px rgba(0,0,0,0.6);';
    box.innerHTML = `
      <div style="position:relative; width:204px; height:204px;">
        <canvas id="u202-radar-cvs" width="204" height="204" style="display:block; border-radius:10px; background:#090d16; cursor:crosshair;"></canvas>
        <div id="u202-radar-hover" style="display:none; position:absolute; top:6px; left:6px; right:36px; font-size:9.5px; font-weight:800; color:#FBBF24; background:rgba(9,13,22,0.92); padding:3px 6px; border-radius:6px; border:1px solid #F59E0B; pointer-events:none; text-align:left; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"></div>
        <div style="position:absolute; top:6px; right:6px; display:flex; flex-direction:column; gap:4px; z-index:2;">
          <button id="u202-radar-zin" type="button" style="width:24px; height:24px; border-radius:6px; border:1px solid #38BDF8; background:rgba(15,23,42,0.9); color:#fff; font-weight:900; font-size:14px; line-height:1; cursor:pointer;">+</button>
          <button id="u202-radar-zout" type="button" style="width:24px; height:24px; border-radius:6px; border:1px solid #38BDF8; background:rgba(15,23,42,0.9); color:#fff; font-weight:900; font-size:14px; line-height:1; cursor:pointer;">−</button>
        </div>
        <div id="u202-radar-zbadge" style="position:absolute; bottom:6px; left:6px; font-size:9.5px; font-weight:800; color:#38bdf8; background:rgba(9,13,22,0.82); padding:2px 6px; border-radius:5px; border:1px solid #1e293b;">2.0x</div>
      </div>
      <div id="u202-radar-lbl" title="Click to open GPS App" style="font-size:10.5px; color:#F59E0B; font-weight:700; margin-top:5px; max-width:204px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; cursor:pointer;">🧭 Chuck Brown Plaza</div>
    `;

    const adjustZoom = (delta) => {
      this._radarZoom = Math.min(3.5, Math.max(1.0, Number(((this._radarZoom || 2.0) + delta).toFixed(1))));
      const zb = document.getElementById('u202-radar-zbadge');
      if (zb) zb.textContent = `${this._radarZoom.toFixed(1)}x`;
    };

    document.body.appendChild(box);
    document.getElementById('u202-radar-zin')?.addEventListener('click', (e) => { e.stopPropagation(); adjustZoom(0.5); });
    document.getElementById('u202-radar-zout')?.addEventListener('click', (e) => { e.stopPropagation(); adjustZoom(-0.5); });
    document.getElementById('u202-radar-lbl')?.addEventListener('click', () => this.openPhone('gps'));
    box.addEventListener('wheel', (e) => { e.preventDefault(); adjustZoom(e.deltaY < 0 ? 0.25 : -0.25); }, { passive: false });

    const cvs = box.querySelector('#u202-radar-cvs');
    const hoverTip = box.querySelector('#u202-radar-hover');

    const getWorldFromMouse = (e) => {
      const rect = cvs.getBoundingClientRect();
      const mx = (e.clientX - rect.left) * (204 / rect.width);
      const my = (e.clientY - rect.top) * (204 / rect.height);
      const { worldToScreen, screenToWorld } = this._getRadarTransform();
      const { wx, wz } = screenToWorld(mx, my);

      let nearestPin = null;
      let bestDist = Infinity;
      for (const pin of DISTRICT_GPS_PINS) {
        const pt = worldToScreen(pin.x, pin.z);
        const d = Math.hypot(mx - pt.x, my - pt.y);
        if (d <= 14 && d < bestDist) {
          bestDist = d;
          nearestPin = pin;
        }
      }
      return { wx, wz, nearestPin };
    };

    cvs.addEventListener('mousemove', (e) => {
      const { wx, wz, nearestPin } = getWorldFromMouse(e);
      this._radarHoverPin = nearestPin;
      this._radarHoverCoords = { x: wx, z: wz };
      if (hoverTip) {
        hoverTip.style.display = 'block';
        hoverTip.textContent = nearestPin ? `📍 ${nearestPin.name}` : `🧭 (${wx}, ${wz})`;
      }
    });

    cvs.addEventListener('mouseleave', () => {
      this._radarHoverPin = null;
      this._radarHoverCoords = null;
      if (hoverTip) hoverTip.style.display = 'none';
    });

    cvs.addEventListener('click', (e) => {
      const { wx, wz, nearestPin } = getWorldFromMouse(e);
      const hasActivePin = Boolean(this.state.activeGpsPin || this.activePin);

      if (nearestPin) {
        this.activePin = nearestPin;
        this.state.activeGpsPin = nearestPin;
        this.h.addToast(`📍 GPS Route set to <strong>${nearestPin.name}</strong>!`, '#38BDF8');
      } else if (hasActivePin) {
        this.clearGpsPin();
      } else {
        const customPin = {
          id: `custom_${Date.now()}`,
          name: `Custom Pin (${wx}, ${wz})`,
          x: wx,
          z: wz,
          color: '#F59E0B'
        };
        this.activePin = customPin;
        this.state.activeGpsPin = customPin;
        this.h.addToast(`📍 Custom GPS Pin set at <strong>(${wx}, ${wz})</strong>!`, '#F59E0B');
      }
    });

    this.radarCtx = cvs.getContext('2d');
  }

  _playPhoneAlertChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const notes = new Array(587.33, 880.0);
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);
        gain.gain.setValueAtTime(0.08, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 0.26);
      });
    } catch {}
  }

  _checkRarePetRestockAlert(now) {
    const ps = this.state.phoneStats;
    const restock = this.state.petShopRestock;
    if (!restock || !restock.expiresAt) return;

    const timeUntilRestock = restock.expiresAt - now;
    if (timeUntilRestock > 0 && timeUntilRestock <= 5 * 60 * 1000 && ps.lastAlertedRestockExpiry !== restock.expiresAt) {
      ps.lastAlertedRestockExpiry = restock.expiresAt;
      this._playPhoneAlertChime();
      this.h.addToast(
        '🔔 <strong>202-OS My Pet App:</strong> Twooh Two Pets in Origin Square restocks in 5 minutes! Head over to check new arrivals.',
        '#F59E0B'
      );
    }
  }
  tick(dt) {
    const now = Date.now();
    const ps = this.state.phoneStats;
    ps.activeSecondsToday = (ps.activeSecondsToday || 0) + dt;
    const mins = ps.activeSecondsToday / 60;

    if (this.state.activePetUid && Array.isArray(this.state.ownedPets)) {
      const activePet = this.state.ownedPets.find((p) => p.uid === this.state.activePetUid);
      if (activePet) {
        activePet.xp = Math.min(25000, (activePet.xp || 0) + dt * 0.25);
        activePet.level = Math.min(50, Math.floor(Math.sqrt(activePet.xp / 25000) * 49) + 1);
      }
    }

    const milestones = [
      { id: 'm30', req: 30, luck: 1, dur: 15, label: '30m Playtime' },
      { id: 'm60', req: 60, luck: 2, dur: 20, label: '1h Playtime' },
      { id: 'm120', req: 120, luck: 3, dur: 25, label: '2h Playtime' },
      { id: 'm240', req: 240, luck: 4, dur: 30, label: '4h Playtime' }
    ];

    for (const m of milestones) {
      if (mins >= m.req && !ps.claimedMilestones.includes(m.id)) {
        ps.claimedMilestones.push(m.id);
        this._addLuckBuff(m.label, m.luck, m.dur);
        this.h.addToast(`📱 <strong>202-OS Milestone:</strong> ${m.label} (+${m.luck}% Luck for ${m.dur}m)!`, '#10B981');
      }
    }

    this._checkRarePetRestockAlert(now);
    this._renderRadar();
  }

  _addLuckBuff(source, luckPercent, durationMin) {
    const now = Date.now();
    this.state.activeBuffs = (this.state.activeBuffs || []).filter((b) => b.expiresAt > now);
    this.state.activeBuffs.push({ source, luckPercent, expiresAt: now + durationMin * 60000 });
  }

  _getEffectiveLuck() {
    const now = Date.now();
    this.state.activeBuffs = (this.state.activeBuffs || []).filter((b) => b.expiresAt > now);
    return Math.min(15, this.state.activeBuffs.reduce((sum, b) => sum + b.luckPercent, 0));
  }
  _renderRadar() {
    const radarBox = document.getElementById('u202-corner-radar');
    const modalOpen = Boolean(document.getElementById('modal-backdrop')?.style.display === 'flex' || document.getElementById('modal-window')?.offsetParent);
    const inInterior = Boolean(this.state?.currentInterior || this.state?.inBuilding || window.motorDistrictUI?.rafId);
    if (radarBox) {
      radarBox.style.display = (modalOpen || inInterior) ? 'none' : 'block';
    }
    if (modalOpen || inInterior) return;
    const ctx = this.radarCtx;
    if (!ctx || !this.avatarMgr?.playerRoot) return;

    const { size, pos, scale, rotate, yaw, worldToScreen } = this._getRadarTransform();

    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, size, size);

    // Rotated District Road Grid
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = Math.max(2, 5 * scale);
    [-154, -118, -84, 0, 84, 118, 154].forEach((coord) => {
      const a = worldToScreen(coord, -165), b = worldToScreen(coord, 165);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      const c = worldToScreen(-165, coord), d = worldToScreen(165, coord);
      ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.stroke();
    });

    const getSpecificEmoji = (pin) => {
      const key = `${pin.id || ''} ${pin.name || ''}`.toLowerCase();
      if (key.includes('custom')) return '📌';
      if (key.includes('fish') || key.includes('wharf') || key.includes('ferry') || key.includes('pier')) return '🐟';
      if (key.includes('arcade') || key.includes('club') || key.includes('game')) return '🕹️';
      if (key.includes('pet') || key.includes('animal')) return '🐾';
      if (key.includes('auto') || key.includes('car') || key.includes('garage') || key.includes('chop') || key.includes('gridlock')) return '🔧';
      if (key.includes('home') || key.includes('house') || key.includes('realty') || key.includes('residence')) return '🏠';
      if (key.includes('shop') || key.includes('wardrobe') || key.includes('store') || key.includes('fashion')) return '👟';
      if (key.includes('bank') || key.includes('vault')) return '🏦';
      if (key.includes('casino') || key.includes('hotel')) return '🎰';
      if (key.includes('theater') || key.includes('cinema')) return '🎬';
      if (key.includes('dome') || key.includes('arena')) return '🏟️';
      if (key.includes('sport') || key.includes('court') || key.includes('stadium')) return '🏀';
      if (key.includes('plaza') || key.includes('chuck')) return '🏛️';
      if (key.includes('skate') || key.includes('snow')) return '🛹';
      return '⭐';
    };

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const activeTarget = this.state.activeGpsPin || this.activePin;

    for (const pin of DISTRICT_GPS_PINS) {
      const pt = worldToScreen(pin.x, pin.z);
      if (pt.x < -14 || pt.x > size + 14 || pt.y < -14 || pt.y > size + 14) continue;
      const isSelected = activeTarget?.id === pin.id;
      const isHovered = this._radarHoverPin?.id === pin.id;
      if (isHovered || isSelected) {
        ctx.strokeStyle = isHovered ? '#38BDF8' : '#F59E0B';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 11, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.font = (isSelected || isHovered) ? '17px sans-serif' : '14px sans-serif';
      ctx.fillText(getSpecificEmoji(pin), pt.x, pt.y);
    }

    if (activeTarget && !DISTRICT_GPS_PINS.some((p) => p.id === activeTarget.id)) {
      const cpt = worldToScreen(activeTarget.x, activeTarget.z);
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cpt.x, cpt.y, 11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = '17px sans-serif';
      ctx.fillText('📌', cpt.x, cpt.y);
    }

    const carPos = window.vehicleMgr?.activeMesh?.position;
    if (carPos) {
      const cpt = worldToScreen(carPos.x, carPos.z);
      ctx.font = '16px sans-serif';
      ctx.fillText('🚘', cpt.x, cpt.y);
    }

    const me = worldToScreen(pos.x, pos.z);
    const lbl = document.getElementById('u202-radar-lbl');
    if (activeTarget) {
      const dest = worldToScreen(activeTarget.x, activeTarget.z);
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2;
      ctx.setLineDash(new Array(4, 3));
      ctx.beginPath();
      ctx.moveTo(me.x, me.y);
      ctx.lineTo(dest.x, dest.y);
      ctx.stroke();
      ctx.setLineDash(new Array());

      const dist = Math.round(Math.hypot(pos.x - activeTarget.x, pos.z - activeTarget.z));
      if (lbl) lbl.textContent = `${getSpecificEmoji(activeTarget)} ${activeTarget.name.split(' (').at(0)} (${dist}m)`;
    } else if (lbl) {
      lbl.textContent = `🧭 (${Math.round(pos.x)}, ${Math.round(pos.z)}) • Tap Map to Pin`;
    }

    // Directional Player Arrow
    ctx.save();
    ctx.translate(me.x, me.y);
    if (!rotate) ctx.rotate(Math.PI - yaw);
    ctx.fillStyle = '#38BDF8';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(5.5, 6);
    ctx.lineTo(0, 3);
    ctx.lineTo(-5.5, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  addFriendByPrompt() {
    const raw = prompt('Enter District #202 player username to add:');
    if (!raw || !raw.trim()) return;
    const clean = raw.trim().slice(0, 24);
    if (this.state.friendsList.some((f) => f && f.name.toLowerCase() === clean.toLowerCase())) {
      return this.h.addToast(`${clean} is already in your Contacts & Friends list!`, '#F59E0B');
    }
    const personas = new Array('ride_or_die', 'duelist', 'gearhead', 'elder', 'mariner');
    const chosenPersona = personas[Math.floor(Math.random() * personas.length)];
    this.state.friendsList.unshift({
      id: `fr_${Date.now()}`,
      name: clean,
      persona: chosenPersona,
      dmvV3: true,
      online: true,
      zone: 'Chuck Brown Plaza',
      x: 0,
      z: -48,
      note: 'Added District Friend',
      chatLog: [
        { sender: clean, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), text: 'Appreciate the add! Catch you around District #202.' }
      ]
    });
    this.h.addToast(`📇 Added <strong>${clean}</strong> to your Contacts & Friends!`, '#10B981');
    this.openPhone('contacts');
  }

  removeFriend(friendId) {
    this.state.friendsList = (this.state.friendsList || []).filter((f) => f && f.id !== friendId);
    this.h.addToast('Removed friend from Contacts.', '#94a3b8');
    this.openPhone('contacts');
  }

  routeToFriend(friendId) {
    const f = (this.state.friendsList || []).find((item) => item && item.id === friendId);
    if (!f) return;
    this.activePin = { id: f.id, name: `${f.nickname || f.name} (${f.zone})`, x: f.x || 0, z: f.z || -48, color: '#10B981' };
    this.h.addToast(`📍 GPS Waypoint set to <strong>${f.nickname || f.name}</strong> in ${f.zone}!`, '#10B981');
    this.h.closeModal();
  }

  _pickFreshReply(friend, pool) {
    const cleanPool = pool.filter((line) => line !== friend.lastReply);
    const source = cleanPool.length > 0 ? cleanPool : pool;
    const chosen = source[Math.floor(Math.random() * source.length)];
    friend.lastReply = chosen;
    return chosen;
  }
  _generateAiReply(friend, playerText) {
    const msg = playerText.toLowerCase();
    const activePet = (this.state.ownedPets || []).find((p) => p.uid === this.state.activePetUid);
    const petName = activePet ? activePet.species.name : null;
    const hasCar = (this.state.ownedVehicles || []).length > 0 || Boolean(window.vehicleMgr?.activeVehicle);
    const resTier = this.state.ownedResidenceTier || 0;
    const isRaining = document.getElementById('btn-rain-toggle')?.textContent?.includes('ON');
    const persona = friend.persona || 'ride_or_die';

    if (persona === 'ride_or_die') {
      if (msg.includes('car') || msg.includes('tune') || msg.includes('chop') || msg.includes('fast') || msg.includes('whip')) {
        return this._pickFreshReply(friend, [
          hasCar
            ? 'Call the Chop-Shop mechanic out your Contacts once you hop in that whip—turbo plus sticky tires handle great on wet asphalt.'
            : 'Once you pick up your first car, call the Chop-Shop mechanic out your Contacts and we can test it at the Coliseum, young!',
          'Sweet! Get that suspension dialed in before you test top speed down Foundry Row.'
        ]);
      }
      return this._pickFreshReply(friend, [
        'Gridlock Coliseum right past The Awakening is live! Bring heavy armor if you are stepping into the Derby pit.',
        isRaining
          ? 'Wet roads out here today—watch those corners cutting through Foundry Row, moe!'
          : 'Sweet! Roads are dry and fast today—come clock a lap at Gridlock Coliseum!',
        'I just clocked a personal best lap at Gridlock Coliseum—come try to beat it!'
      ]);
    }

    if (persona === 'gearhead') {
      if (msg.includes('car') || msg.includes('tune') || msg.includes('chop') || msg.includes('fast') || msg.includes('whip')) {
        return this._pickFreshReply(friend, [
          hasCar
            ? 'Call the Chop-Shop mechanic out your Contacts once you hop in that whip—turbo plus sticky tires handle great on wet asphalt.'
            : 'Once you pick up your first car, call the Chop-Shop mechanic out your Contacts and we can test it at the Coliseum, young!',
          'Sweet! Get that suspension dialed in before you test top speed down Foundry Row.'
        ]);
      }
      return this._pickFreshReply(friend, [
        'Gridlock Coliseum right past The Awakening is live! Bring heavy armor if you are stepping into the Derby pit.',
        isRaining
          ? 'Wet roads out here today—watch those corners cutting through Foundry Row, moe!'
          : 'Sweet! Roads are dry and fast today—come clock a lap at Gridlock Coliseum!',
        'I just clocked a personal best lap at Gridlock Coliseum—come try to beat it!'
      ]);
    }

    if (persona === 'elder') {
      return this._pickFreshReply(friend, [
        resTier >= 1
          ? 'Look at you settled into your own place in the District! Keep it tidy and stop by Blossom Heights for a warm meal.'
          : 'Stop by Blossom Heights if you are hungry—a good meal keeps your energy up all day, sweetheart!',
        petName
          ? `Look at you walking around with that sweet ${petName}! Make sure you both stay cozy out there.`
          : (isRaining
            ? 'Make sure you dress warm in this rain out there, baby!'
            : 'It is a lovely day in Blossom Heights—take a nice walk through the neighborhood!')
      ]);
    }

    return this._pickFreshReply(friend, [
      'Cast off the Southwest Pier at The Waterfront—great weather for fishing off the dock today!',
      'The Waterfront Ferry runs straight out from SW Pier to Elemental RPG Island whenever you are ready for adventure.',
      isRaining
        ? 'Choppy waters out past the Southwest Pier in this rain—watch your footing on the dock!'
        : 'Smooth sailing down here at the Southwest Pier! Swing by the Waterfront whenever you need a break from the city.'
    ]);
  }
  openTextThread(friendId) {
    const f = (this.state.friendsList || []).find((item) => item && item.id === friendId);
    if (!f) return;
    f.chatLog = f.chatLog || [];
    const headerTitle = f.nickname ? `${f.name} ("${f.nickname}")` : f.name;

    const bubblesHtml = f.chatLog.map((m) => {
      const isMe = m.sender === 'You';
      return `
        <div style="margin-bottom:8px; text-align:${isMe ? 'right' : 'left'};">
          <div style="display:inline-block; max-width:82%; padding:7px 10px; border-radius:10px; font-size:11.5px;
                      background:${isMe ? '#0284c7' : '#1e293b'}; border:1px solid ${isMe ? '#38BDF8' : '#334155'}; color:#f8fafc;">
            <div style="font-size:9.5px; color:${isMe ? '#bae6fd' : '#F59E0B'}; margin-bottom:2px;">
              <strong>${m.sender}</strong> • ${m.time}
            </div>
            ${m.text}
          </div>
        </div>
      `;
    }).join('') || '<p style="font-size:11px; color:#94a3b8;">No messages yet. Say hello!</p>';

    this.h.openModal(`💬 Texting ${headerTitle}`, `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; padding-bottom:6px; border-bottom:1px solid #1e293b; font-size:11px;">
        <span class="emerald">● ${f.zone}</span>
        <button type="button" id="u202-sms-back" class="btn" style="padding:3px 9px;">← Back to Contacts</button>
      </div>
      <div id="u202-sms-scroll" style="max-height:260px; overflow-y:auto; padding:6px; background:#090d16; border:1px solid #1e293b; border-radius:10px; margin-bottom:10px;">
        ${bubblesHtml}
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <input id="u202-sms-input" type="text" autocomplete="off" placeholder="Type a message to ${f.nickname || f.name}..."
               style="flex:1; min-width:180px; background:#1e293b; color:#f8fafc; border:1px solid #38BDF8; border-radius:8px; padding:7px 10px; font-size:12px;" />
        <button type="button" id="u202-sms-send" class="btn active">Send</button>
      </div>
    `);

    const modalBody = document.getElementById('modal-body');
    const backBtn = modalBody?.querySelector('#u202-sms-back');
    const scrollBox = modalBody?.querySelector('#u202-sms-scroll');
    const inputEl = modalBody?.querySelector('#u202-sms-input');
    const sendBtn = modalBody?.querySelector('#u202-sms-send');

    if (backBtn) backBtn.onclick = () => this.openPhone('contacts');
    if (scrollBox) scrollBox.scrollTop = scrollBox.scrollHeight;

    const triggerSend = () => {
      const val = inputEl ? inputEl.value.trim() : '';
      if (!val) return;
      inputEl.value = '';
      this.sendSmsReply(friendId, val);
    };

    if (sendBtn) sendBtn.onclick = triggerSend;
    if (inputEl) {
      inputEl.addEventListener('keydown', (e) => {
        e.stopPropagation();
        if (e.key === 'Enter') {
          e.preventDefault();
          triggerSend();
        }
      });
      inputEl.addEventListener('keyup', (e) => e.stopPropagation());
      setTimeout(() => inputEl.focus(), 20);
    }
  }

  sendSmsReply(friendId, directText = null) {
    const f = (this.state.friendsList || []).find((item) => item && item.id === friendId);
    const input = document.querySelector('#modal-body #u202-sms-input');
    const rawText = (directText !== null ? directText : (input?.value || '')).trim();
    if (!f || !rawText) return;

    const cleanMsg = rawText.slice(0, 160);
    const timeStr = this._getFormattedTime();
    f.chatLog = f.chatLog || [];
    f.chatLog.push({ sender: 'You', time: timeStr, text: cleanMsg });

    this.openTextThread(friendId);

    const aiEnabled = this.state.phoneSettings?.aiMessaging !== false;
    if (!aiEnabled) return;

    let aiReply = 'Say less, moe! What is the move—arcade, 3v3 hoops, grabbing some food, or walking the District?';
    try {
      aiReply = this._generateAiReply(f, cleanMsg);
    } catch (err) {
      console.warn('AI reply fallback:', err);
    }

    const displayName = f.nickname || f.name;
    const scrollBox = document.querySelector('#modal-body #u202-sms-scroll');
    if (scrollBox) {
      const typingEl = document.createElement('div');
      typingEl.id = 'u202-typing-indicator';
      typingEl.style.cssText = 'font-size:10.5px; color:#94a3b8; font-style:italic; margin:4px 0;';
      typingEl.textContent = `${displayName} is typing...`;
      scrollBox.appendChild(typingEl);
      scrollBox.scrollTop = scrollBox.scrollHeight;
    }

    window.setTimeout(() => {
      const replyTime = this._getFormattedTime();
      f.chatLog.push({ sender: displayName, time: replyTime, text: aiReply });
      if (f.chatLog.length > 30) f.chatLog.shift();

      this._playPhoneAlertChime();
      this.h?.addToast?.(`💬 <strong>${displayName}:</strong> ${aiReply}`, '#38BDF8');

      const liveScroll = document.querySelector('#modal-body #u202-sms-scroll');
      if (liveScroll) {
        const ind = liveScroll.querySelector('#u202-typing-indicator');
        if (ind) ind.remove();
        const bubble = document.createElement('div');
        bubble.style.cssText = 'margin-bottom:8px; text-align:left;';
        bubble.innerHTML = `
          <div style="display:inline-block; max-width:82%; padding:7px 10px; border-radius:10px; font-size:11.5px;
                      background:#1e293b; border:1px solid #334155; color:#f8fafc;">
            <div style="font-size:9.5px; color:#F59E0B; margin-bottom:2px;">
              <strong>${displayName}</strong> • ${replyTime}
            </div>
            ${aiReply}
          </div>
        `;
        liveScroll.appendChild(bubble);
        liveScroll.scrollTop = liveScroll.scrollHeight;
      }
    }, 700);
  }

  messageFriend(friendId) {
    this.openTextThread(friendId);
  }
  callChopShopContact() {
    this.h.closeModal();
    if (window.vehicleMgr?.openChopShopModal) {
      window.vehicleMgr.openChopShopModal();
    } else {
      this.h.addToast('Spawn or enter a vehicle first to call the Chop-Shop mechanic!', '#F59E0B');
    }
  }

   bookTwoohTwoRide(pinId, tier = 'STANDARD') {
    const pin = DISTRICT_GPS_PINS.find((p) => p.id === pinId) || DISTRICT_GPS_PINS.at(0);
    const baseFare = tier === 'XL' ? 32 : 18;
    const mult = window.BankingAndCreditEngine?.getRideshareFareMultiplier
      ? window.BankingAndCreditEngine.getRideshareFareMultiplier(this.state)
      : 1.0;
      const sitterDiscount = window.petEngine?.getTransitDiscountForDestination
      ? window.petEngine.getTransitDiscountForDestination(pin.id)
      : 0;
    const hotelTransitMult = window.casinoUI?.getHotelTransitMultiplier
      ? window.casinoUI.getHotelTransitMultiplier()
      : 1.0;
    const finalFare = Math.max(1, Math.round(baseFare * mult * (1 - sitterDiscount) * hotelTransitMult));


    if ((this.state.cash || 0) < finalFare) {
      return this.h.addToast(`🚖 Need $${finalFare} Wallet Cash for Twooh Two Ride ${tier}!`, '#F59E0B');
    }

    this.h.logTx(`Twooh Two Ride (${tier}) -> ${pin.name.split(' (').at(0)}`, -finalFare);
    if (this.avatarMgr?.playerRoot) {
      this.avatarMgr.playerRoot.position.set(pin.x, 0.25, pin.z);
      window.vehicleMgr?.snapToNearestRoad?.();
    }
    this.activePin = pin;
    this._addLuckBuff('Twooh Two Ride VIP Arrival', 2, 10);
    this.h.addToast(
      `🚖 <strong>Twooh Two Ride ${tier}:</strong> Arrived at <strong>${pin.name}</strong> ($${finalFare} fare • +2% VIP Arrival Luck for 10m)!`,
      '#10B981'
    );
    this.h.closeModal();
  }

  applyCreditCard(cardId, useMaxDeposit = false) {
    const Engine = window.BankingAndCreditEngine;
    if (!Engine) return this.h.addToast('Save Core/BankingAndCreditSystem.js first!', '#F59E0B');
    const card = (window.CREDIT_CARD_TIERS || []).find((c) => c.id === cardId);
    const targetDep = useMaxDeposit && card ? Engine.getMaxDeposit(card) : null;
    const res = Engine.applyForCard(this.state, cardId, this.h, targetDep);
    if (!res.ok) {
      this.h.addToast(`🏦 ${res.reason}`, '#F59E0B');
    } else {
      this.h.addToast(`💳 Approved for <strong>${res.card.name}</strong> (${res.oddsRange.band} outlook • $${res.requiredDeposit.toLocaleString()} Deposit Held)!`, '#10B981');
    }
    this.openPhone('bank');
  }

  payCardStatement(mode = 'FULL') {
    const Engine = window.BankingAndCreditEngine;
    if (!Engine) return;
    const bank = Engine.ensureBankState(this.state);
    if (bank.statementBalance <= 0) return this.h.addToast('No statement balance due!', '#94a3b8');
    let amount = bank.statementBalance;
    if (mode === 'MIN') {
      amount = Math.max(1, Math.ceil(bank.statementBalance * 0.10));
    } else if (mode === 'CUSTOM') {
      const raw = prompt(`Enter payment amount ($1 – $${bank.statementBalance.toLocaleString()}):`);
      if (!raw) return;
      amount = Math.max(1, Math.min(bank.statementBalance, Math.round(Number(raw) || 0)));
    }
    const res = Engine.payStatementBalance(this.state, amount, this.h);
    if (!res.ok) return this.h.addToast(`🏦 ${res.reason}`, '#F59E0B');
    const boostMsg = res.scoreGain > 0 ? ` (+${res.scoreGain} Credit Score -> ${res.newScore})` : '';
    const limitMsg = res.limitIncreasedBy > 0 ? ` • Limit increased +$${res.limitIncreasedBy.toLocaleString()}!` : '';
    this.h.addToast(`💳 Paid $${res.paid.toLocaleString()}${boostMsg}${limitMsg}`, '#10B981');
    this.openPhone('bank');
  }

  redeemBankCashback() {
    const Engine = window.BankingAndCreditEngine;
    if (!Engine) return;
    const res = Engine.redeemCashback(this.state, this.h);
    if (!res.ok) return this.h.addToast(`🏦 ${res.reason}`, '#F59E0B');
    this.h.addToast(`💵 Redeemed <strong>$${res.payout.toLocaleString()}</strong> Cashback Rewards to Wallet Cash!`, '#10B981');
    this.openPhone('bank');
  }

  transferSavings(direction) {
    const Engine = window.BankingAndCreditEngine;
    if (!Engine) return;
    const raw = prompt(direction === 'WALLET_TO_SAVINGS' ? 'Deposit amount to High-Yield Savings (2% APY):' : 'Withdraw amount from Savings to Wallet:');
    const amt = Math.round(Number(raw) || 0);
    if (amt <= 0) return;
    const res = Engine.transferFunds(this.state, direction, amt, this.h);
    if (!res.ok) return this.h.addToast(`🏦 ${res.reason}`, '#F59E0B');
    this.h.addToast(`🏦 Transferred <strong>$${res.moved.toLocaleString()}</strong>!`, '#10B981');
    this.openPhone('bank');
  }

  claimDailySignIn() {
    const ps = this.state.phoneStats;
    const today = new Date().toDateString();
    if (ps.lastSignInDate === today) {
      return this.h.addToast(`Already claimed Day ${ps.loginStreak} Sign-In today!`, '#F59E0B');
    }
    ps.lastSignInDate = today;
    const day = ps.loginStreak;
    const luck = day >= 30 ? 10 : (day >= 7 ? 3 : (day >= 3 ? 2 : 1));
    const durMin = day >= 30 ? 7 * 24 * 60 : 30;
    ps.loginStreak = day >= 30 ? 1 : day + 1;

    this._addLuckBuff(`Daily Sign-In (Day ${day})`, luck, durMin);
    this.h.addToast(`🍀 Claimed Day ${day} Sign-In: +${luck}% Luck (${day >= 30 ? '7 Days' : '30m'})!`, '#10B981');
    this.openPhone('luck');
  }

  equipPersonalPet(petUid) {
    if (window.petShop?.equipPet) {
      window.petShop.equipPet(petUid, true);
    } else {
      this.state.activePetUid = petUid;
    }
    this.openPhone('pets');
  }

  togglePetApparelOnActive(apparelId) {
    const ownedPets = this.state.ownedPets || [];
    const activePet = ownedPets.find((p) => p.uid === this.state.activePetUid);
    if (!activePet) return this.h.addToast('Equip an active pet first!', '#F59E0B');

    const item = (this.state.ownedPetApparel || []).find((a) => a.id === apparelId);
    if (!item) return;

    activePet.apparel = activePet.apparel || { collar: null, harness: null, clothing: null, accessory: null };
    const slotKey = item.slot || 'accessory';
    if (activePet.apparel[slotKey]?.id === item.id) {
      activePet.apparel[slotKey] = null;
      this.h.addToast(`Removed <strong>${item.name}</strong> from ${activePet.species.name}.`, '#94a3b8');
    } else {
      activePet.apparel[slotKey] = item;
      this.h.addToast(`👕 Equipped <strong>${item.name}</strong> on ${activePet.species.name}!`, '#10B981');
    }
    this.openPhone('pets');
  }

  setGpsPin(pinId) {
    const pin = DISTRICT_GPS_PINS.find((p) => p.id === pinId);
    if (!pin) return;
    this.activePin = pin;
    this.h.addToast(`📍 GPS Route set to <strong>${pin.name}</strong>!`, '#38BDF8');
    this.h.closeModal();
  }
  clearGpsPin() {
    this.activePin = null;
    this.state.activeGpsPin = null;
    const lbl = document.getElementById('u202-radar-lbl');
    if (lbl) lbl.textContent = '🧭 Chuck Brown Plaza';
    this.h.addToast('✖️ GPS Waypoint cleared.', '#94a3b8');
  }

  toggleSpawn() {
    if ((this.state.ownedResidenceTier || 0) < 1) {
      return this.h.addToast('Buy a Tier 1+ Residence (Metro Studio) first to unlock My Home spawn!', '#F59E0B');
    }
    this.state.spawnLocation = this.state.spawnLocation === 'CHUCK_BROWN_PLAZA' ? 'MY_HOME' : 'CHUCK_BROWN_PLAZA';
    this.h.addToast(`🏠 Spawn Location set to <strong>${this.state.spawnLocation === 'MY_HOME' ? 'My Residence' : 'Chuck Brown Plaza'}</strong>.`, '#10B981');
    this.openPhone('residence');
  }
   _launchWithBackButton(openFn, backTarget = 'drawer') {
    const origOpenModal = this.h.openModal.bind(this.h);
    this.h.openModal = (title, bodyHtml) => {
      const backStrip = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; padding-bottom:6px; border-bottom:1px solid #1e293b;">
          <button class="btn active" style="padding:4px 10px;" onclick="phone202.openPhone('${backTarget}')">← Back</button>
          <button class="btn" style="padding:4px 10px;" onclick="phone202.openPhone('home')">⌂ Home</button>
        </div>
      `;
      origOpenModal(title, backStrip + bodyHtml);
    };
    try {
      openFn();
    } finally {
      this.h.openModal = origOpenModal;
    }
  }

  _bindDrawerSwipe(currentPage, totalPages) {
    setTimeout(() => {
      const box = document.getElementById('u202-app-grid-wrap');
      if (!box) return;
      let startX = null;
      const onStart = (x) => { startX = x; };
      const onEnd = (x) => {
        if (startX === null) return;
        const diff = x - startX;
        startX = null;
        if (diff < -40 && currentPage < totalPages - 1) this.openPhone(`drawer_${currentPage + 1}`);
        if (diff > 40 && currentPage > 0) this.openPhone(`drawer_${currentPage - 1}`);
      };
      box.ontouchstart = (e) => onStart(e.touches.clientX);
      box.ontouchend = (e) => onEnd(e.changedTouches.clientX);
      box.onmousedown = (e) => onStart(e.clientX);
      box.onmouseup = (e) => onEnd(e.clientX);
    }, 0);
    
      }

  _getThemeColors() {
    const t = this.state.phoneSettings?.theme || 'default';
    const themes = {
      default: { bg: 'linear-gradient(160deg,#0f172a 0%,#1e1b4b 55%,#0c4a6e 100%)', border: '#38BDF8', accent: '#38BDF8' },
      chocolate: { bg: 'linear-gradient(165deg,#2a1019 0%,#160b10 55%,#231118 100%)', border: '#fbbf24', accent: '#fbbf24' },
      emerald: { bg: 'linear-gradient(160deg,#052e16 0%,#064e3b 55%,#0f172a 100%)', border: '#10B981', accent: '#10B981' },
      midnight: { bg: 'linear-gradient(160deg,#090d16 0%,#1e1b4b 55%,#311042 100%)', border: '#a855f7', accent: '#c084fc' }
    };
    return themes[t] || themes.default;
  }

  _getFormattedTime() {
    const is24 = Boolean(this.state.phoneSettings?.clock24h);
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: !is24 });
  }

  _getFormattedDate() {
    return new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }

  updatePhoneSetting(key, value) {
    this.state.phoneSettings = this.state.phoneSettings || {};
    this.state.phoneSettings[key] = value;
    window.saveState?.();
    this.openPhone('settings');
  }
  _getOrderedApps(u) {
    const defaultApps = [
      { id: 'flex', icon: '📸', name: 'Flex App', bg: '#881337', unlocked: true },
         { id: 'motorDistrict', icon: '🏁', name: 'Motor Dist.', bg: '#881337', unlocked: Boolean(this.state.motorDistrictDemolition?.appInstalled) },
       { id: 'housing',  icon: '🏠', name: 'Housing',   bg: '#ec4899', accent: '#f472b6', unlocked: true },
 { id: 'wardrobe', icon: '👟', name: '202 Shops', bg: '#f43f5e', accent: '#fda4af', unlocked: true },
 { id: 'garage',   icon: '🚘', name: 'Auto Shop', bg: '#ea580c', accent: '#fdba74', unlocked: true },
 { id: 'pets',     icon: '🐾', name: 'Pet Shop',  bg: '#14b8a6', accent: '#5eead4', unlocked: true },

          { id: 'casino', icon: '🎰', name: 'Chroma VIP', bg: '#78350f', unlocked: true },
      { id: 'techstore', icon: '🎧', name: '202 Tech', bg: '#0284c7', unlocked: true },
      { id: 'appstore', icon: '🛍️', name: 'App Store', bg: '#059669', unlocked: true },
      { id: 'travel', icon: '🧭', name: 'Travel', bg: '#0284c7', unlocked: true },
      { id: 'gps', icon: '📍', name: 'GPS', bg: '#d97706', unlocked: true },
      { id: 'skills', icon: '📘', name: 'Skills', bg: '#2563eb', unlocked: true },
      { id: 'bank', icon: '🏦', name: 'Bank', bg: '#0d9488', unlocked: true },
      { id: 'pets', icon: '🐾', name: 'Pets', bg: '#db2777', unlocked: true },
      { id: 'civic', icon: '📺', name: 'Channel 1', bg: '#dc2626', unlocked: true },
      { id: 'jobs', icon: '🛠️', name: 'Jobs', bg: '#ea580c', unlocked: true },
      { id: 'settings', icon: '⚙️', name: 'Settings', bg: '#475569', unlocked: true },
{ id: 'dealership', icon: '🚘', name: 'My Car', bg: '#0284c7', accent: '#38BDF8', unlocked: true },      { id: 'zimu', icon: '🃏', name: 'Zimu TCG', bg: '#9333ea', unlocked: u.zimu, lockHint: 'Unlock at Grand Twooh Two Arcade' },
      { id: 'rpg', icon: '🗺️', name: 'RPG Island', bg: '#0891b2', unlocked: false, lockHint: 'RPG Island is currently locked until discovered' },
      { id: 'crews', icon: '🛡️', name: 'Crews', bg: '#b45309', unlocked: u.crews, lockHint: 'Form or join a [4-CHAR] Crew' },
      { id: 'residence', icon: '🏠', name: 'Home', bg: '#15803d', unlocked: u.residence, lockHint: 'Purchase a Tier 1+ Residence' }
    ];
    const savedOrder = this.state.phoneSettings?.appOrder;
    if (!Array.isArray(savedOrder) || !savedOrder.length) return defaultApps;
    const map = new Map(defaultApps.map((a) => [a.id, a]));
    const ordered = [];
    for (const id of savedOrder) {
      if (map.has(id)) { ordered.push(map.get(id)); map.delete(id); }
    }
    for (const leftover of map.values()) ordered.push(leftover);
    return ordered;
  }

  moveAppOrder(appId, delta) {
    this._syncProgressionUnlocks();
    const list = this._getOrderedApps(this.state.unlockedPhoneApps).map((a) => a.id);
    const idx = list.indexOf(appId);
    const nextIdx = idx + delta;
    if (idx === -1 || nextIdx < 0 || nextIdx >= list.length) return;
    [list[idx], list[nextIdx]] = [list[nextIdx], list[idx]];
    this.state.phoneSettings = this.state.phoneSettings || {};
    this.state.phoneSettings.appOrder = list;
    window.saveState?.();
    this.openPhone('settings_reorder');
  }

  resetAppOrder() {
    if (this.state.phoneSettings) delete this.state.phoneSettings.appOrder;
    window.saveState?.();
    this.openPhone('settings_reorder');
  }
  _getSearchIndex() {
    return [
            { cat: '📱 Phone App', title: 'Chroma VIP (Casino & Hotel Two)', desc: 'App • 7 Table/Track Games, Crown Vault VIP & 50-Room/10-Suite Hotel', action: "phone202.openPhone('casino')" },

      { cat: '📖 Library Book', title: 'Foundations of District Trade & Craft', desc: 'Library Tome • Boosts Carpentry, Electrical, Plumbing & Welding XP', action: "phone202.openSearchGuide('book_trades')" },
      { cat: '📖 Library Book', title: 'Potomac & Anacostia Angler Almanac', desc: 'Library Tome • Fishing depths, baits, scale variants & 36 wild species', action: "phone202.openSearchGuide('book_fishing')" },
      { cat: '📖 Library Book', title: 'FLUX POINT: ZIMU Rulebook & Strategy', desc: 'Library Tome • 48-card deck building, element counters & ranked play', action: "phone202.openSearchGuide('book_zimu')" },
      { cat: '📘 District Guide', title: 'How to Build Credit Score (300–850)', desc: 'Guide • Weekly statement payoffs, security deposits & Black Card tiers', action: "phone202.openSearchGuide('guide_credit')" },
      { cat: '📘 District Guide', title: 'Pet Genetics, 20k Leveling & Sitter App', desc: 'Guide • 80/20 genetics, Home [E] mini-games & 5.0★ Sitter rates', action: "phone202.openSearchGuide('guide_pets')" },
      { cat: '📘 District Guide', title: 'Crew Turf & 5% Quadrant Discounts', desc: 'Guide • Forming a [4-CHAR] Crew & capturing NW/NE/SW/SE', action: "phone202.openSearchGuide('guide_turf')" },
      { cat: '🎣 Shop Item', title: 'Neo-202 Sovereign Rod ($2,800)', desc: 'Wharf Tackle Outfitter (SW Pier) • 95% Max Reach • +6% Rarity', action: "window.miniGames?.openTackleOutfitter?.('RODS')" },
      { cat: '🎣 Shop Item', title: 'Neo-202 Apex Jig Bait ($750)', desc: 'Wharf Tackle Outfitter (SW Pier) • Legendary & Mythic Lure', action: "window.miniGames?.openTackleOutfitter?.('BAIT')" },
      { cat: '🧊 Shop Item', title: 'Neo-202 Stasis Cooler ($3,200)', desc: 'Wharf Tackle Outfitter (SW Pier) • 20 Fish Cap • 1.40x Value', action: "window.miniGames?.openTackleOutfitter?.('COOLERS')" },
      { cat: '👕 Shop Item', title: 'Crown Vault Gala Tailored Suit ($5,500)', desc: 'District Wardrobe Boutique • Formal emerald-accented suit', action: "window.wardrobeUI?.openWardrobeHub?.()" },
      { cat: '👕 Shop Item', title: 'FLUX POINT: ZIMU Duelist Coat ($2,400)', desc: 'District Wardrobe Boutique • Holographic arcade finalist trench', action: "window.wardrobeUI?.openWardrobeHub?.()" },
      { cat: '🏎️ Shop Item', title: 'Crown Vault V12 Hybrid Crate ($16,500)', desc: 'Gridlock Chop-Shop • +32 Top Speed & +5 Handling', action: "phone202.callChopShopContact()" },
      { cat: '🐾 Shop Item', title: 'Twooh Two Pets 6-Hour Restock', desc: 'Origin Square (NE) • Adopt Dogs, Cats, Reptiles, Birds & Aquarium Fish', action: "window.petShop?.openPetShop?.('restock')" },
      { cat: '📍 Landmark', title: 'Grand Twooh Two Arcade (NE Flagship)', desc: 'GPS Route • All 7 Cabinets, Prize Counter & ZIMU Arena', action: "phone202.setGpsPin('arcade')" },
      { cat: '📍 Landmark', title: 'Gridlock Coliseum (SE)', desc: 'GPS Route • Racing Leagues, Wet Asphalt Circuit & Demolition Derby', action: "phone202.setGpsPin('gridlock')" },
      { cat: '📍 Landmark', title: 'Twooh Two Super Dome (NW)', desc: 'GPS Route • 3v3 Basketball Courts & MMA Fight Night', action: "phone202.setGpsPin('superdome')" },
      { cat: '📱 Phone App', title: 'Flex App (Social Showcase)', desc: 'App • High scores, rarest fish, pets, racing leagues, chess & trivia', action: "phone202.openPhone('flex')" }
    ];
  }

  openSearchGuide(guideId) {
    const guides = {
      book_trades: { title: '📖 Library Tome: District Trade & Craft', body: 'Complete <strong>1x Level 1 + 1x Level 2 + 1x Level 3</strong> shift daily at Chuck Brown Plaza to unlock tomorrow\'s <strong>1.2x/1.3x/1.4x Specialty Cash</strong> and <strong>1.3x/1.6x/1.8x Cross-Train XP</strong> multipliers.' },
      book_fishing: { title: '📖 Library Tome: Potomac & Anacostia Angler Almanac', body: 'Fish across <strong>4 Quadrant Waters</strong> (SW Main Pier, NW Rock Creek, NE Lotus Lake, SE Anacostia River) to discover all <strong>36 Wild Fish Species</strong> and 4 scale variants up to <strong>Neo-202 Iridescent (1.60x)</strong>.' },
      book_zimu: { title: '📖 Library Tome: FLUX POINT: ZIMU Rulebook', body: 'Build a <strong>48-card deck</strong> from the 100-card set, duel at Quadrant Mini-Arcades or the <strong>NE Flagship ZIMU Arena</strong>, and enter Flagship Tournaments for championship trophies.' },
      guide_credit: { title: '📘 Guide: Building Your 300–850 Credit Score', body: 'Open the <strong>Bank App</strong> to apply for secured cards starting at 580+ score. Pay off your weekly statement balance on time to climb toward the <strong>Twooh Two Black Card (835+ score)</strong>.' },
      guide_pets: { title: '📘 Guide: Pet Genetics, 20k Leveling & Sitter App', body: 'Visit your <strong>2.5D Home [E]</strong> daily to feed and play 5–8s skill mini-games for XP up to <strong>Level 20 (20,000 XP)</strong>, or complete the 7-day AI Trial in the <strong>Pets App</strong> to become a paid sitter.' },
      guide_turf: { title: '📘 Guide: Crew Turf & 5% Quadrant Discounts', body: 'Open the <strong>Crews App</strong> to form a <strong>[4-CHAR] Crew</strong> and contest NW, NE, SW, or SE Quadrant turf. Controlling a quadrant gives your crew a <strong>5% local shop discount</strong>.' }
    };
    const g = guides[guideId] || { title: '📘 District Guide', body: 'Explore District #202 landmarks and apps to level up your skills!' };
    this.h.openModal(g.title, `<div class="card" style="cursor:default;border-color:#38BDF8;padding:14px;"><p style="font-size:12px;color:#e2e8f0;line-height:1.6;">${g.body}</p><div style="margin-top:12px;text-align:right;"><button class="btn active" onclick="phone202.openPhone('home')">← Back to Phone</button></div></div>`);
  }

  runPhoneSearch(queryText) {
    const q = String(queryText || '').trim().toLowerCase();
    const resultsBox = document.getElementById('u202-phone-search-results');
    if (!resultsBox) return;
    if (!q) { resultsBox.style.display = 'none'; resultsBox.innerHTML = ''; return; }
    const matches = this._getSearchIndex().filter((item) => item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.cat.toLowerCase().includes(q)).slice(0, 6);
    resultsBox.style.display = 'block';
    resultsBox.innerHTML = matches.length
      ? matches.map((m) => `<div onclick="${m.action}" style="padding:7px 9px;border-bottom:1px solid #1e293b;cursor:pointer;text-align:left;"><div style="font-size:9.5px;color:#F59E0B;font-weight:700;">${m.cat}</div><div style="font-size:11.5px;font-weight:700;color:#f8fafc;">${m.title}</div><div style="font-size:10px;color:#94a3b8;">${m.desc}</div></div>`).join('')
      : `<div style="padding:10px;font-size:11px;color:#94a3b8;">No guides, books, or shop items matched "${queryText}".</div>`;
  }
    _renderAppArtBanner(gradient, icons, title, tagline, borderColor = '#38bdf8') {
    return `
      <div style="background:${gradient}; border:1.5px solid ${borderColor}; border-radius:13px; padding:11px 12px; margin-bottom:10px; box-shadow:0 6px 14px rgba(0,0,0,0.45); display:flex; align-items:center; justify-content:space-between; gap:10px;">
        <div>
          <div style="font-size:13px; font-weight:900; color:#fff; letter-spacing:0.03em;">${title}</div>
          <div style="font-size:10.5px; color:rgba(255,255,255,0.88); margin-top:2px;">${tagline}</div>
        </div>
        <div style="font-size:21px; letter-spacing:0.08em; background:rgba(9,13,22,0.38); padding:6px 10px; border-radius:10px; border:1px solid rgba(255,255,255,0.22); flex-shrink:0;">
          ${icons}
        </div>
      </div>
    `;
  }

      _renderSignInGate(appKey, appTitle, accentColor, subtitle, onUnlockFnStr) {
    this._signedInApps = this._signedInApps || {};
    if (this._signedInApps[appKey]) return null;

    const user = this.state.playerName || this.avatarMgr?.state?.name || 'DistrictCitizen_202';
    window._u202CompleteSignIn = (key, fnName) => {
      this._signedInApps[key] = true;
      if (typeof window[fnName] === 'function') window[fnName]();
    };

    const fnAlias = `_signInTarget_${appKey}`;
    window[fnAlias] = new Function(onUnlockFnStr);

    return `
      <div style="background:linear-gradient(160deg,#0f172a,#1e293b); border:1.5px solid ${accentColor}; border-radius:14px; padding:16px; text-align:center;">
        <div style="font-size:10px; font-weight:800; color:${accentColor}; letter-spacing:0.1em;">202-OS SECURE PASS</div>
        <h3 style="margin:6px 0 2px; color:#f8fafc;">${appTitle}</h3>
        <p style="font-size:11px; color:#94a3b8; margin-bottom:12px;">${subtitle}</p>
        <div style="text-align:left; background:#090d16; border:1px solid #334155; border-radius:9px; padding:8px 10px; margin-bottom:8px;">
          <div style="font-size:9.5px; color:#64748b;">PLAYER USERNAME</div>
          <div style="font-size:12.5px; font-weight:700; color:#e2e8f0;">${user}</div>
        </div>
        <div style="text-align:left; background:#090d16; border:1px solid #334155; border-radius:9px; padding:8px 10px; margin-bottom:12px;">
          <div style="font-size:9.5px; color:#64748b;">SAVED PASSKEY</div>
          <div style="font-size:12.5px; font-weight:700; color:#38bdf8; letter-spacing:0.15em;">••••••••••••</div>
        </div>
        <button class="btn active" style="width:100%; padding:10px; background:${accentColor}; border-color:${accentColor}; color:#fff; font-weight:800;"
                onclick="window._u202CompleteSignIn('${appKey}', '${fnAlias}')">
          🔓 Sign In as ${user}
        </button>
      </div>
    `;
  }

  _openAppStoreScreen() {
    this._syncProgressionUnlocks?.();
    const u = this.state.unlockedPhoneApps || {};
    const storeCatalog = [
      {
        id: 'rpg',
        icon: '⚔️',
        name: 'RPG Island Companion',
        cat: 'Adventure • Auto-Unlock',
        unlocked: Boolean(u.rpgIsland || this.state.visitedRpgIsland),
        req: 'Visit RPG Island via Potomac Express Ferry',
        launch: "phone202.openPhone('rpg')"
      },
      {
        id: 'zimu',
        icon: '🃏',
        name: 'Zimu TCG Arena',
        cat: 'Card Battler • Auto-Unlock',
        unlocked: Boolean(u.zimu || (this.state.zimu?.collection?.length || 0) > 0),
        req: 'Start your Zimu TCG journey in the District',
        launch: "phone202.openPhone('zimu')"
      },
      {
        id: 'chopShop',
        icon: '🔧',
        name: 'Gridlock Chop Shop',
        cat: 'Auto Tuning • Auto-Unlock',
        unlocked: Boolean(u.chopShop),
        req: 'Visit the Gridlock Auto & Trade Hub (SE)',
        launch: "phone202.openPhone('garage')"
      },
      {
        id: 'crews',
        icon: '🛡️',
        name: 'District Crews & Turf',
        cat: 'Social & Turf • Auto-Unlock',
        unlocked: Boolean(u.crews),
        req: 'Join or form a Crew at Chuck Brown Plaza',
        launch: "phone202.openPhone('crews')"
      },
      {
     id: 'motorDistrict',
     icon: '🏁',
     name: 'Motor District Demolition',
     cat: 'Core Motorsport • Free Download',
     unlocked: Boolean(this.state.motorDistrictDemolition?.appInstalled),
     req: 'Download for starter guide & telemetry',
     launch: "phone202.openPhone('motorDistrict')",
     downloadFn: 'window.motorDistrictUI?.installMddApp?.()'
   },

    ];

    const cards = storeCatalog.map((item) => `
      <div class="card" style="cursor:default; border-color:${item.unlocked ? '#10B981' : '#334155'}; margin-bottom:8px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div style="display:flex; align-items:center; gap:9px;">
            <span style="font-size:24px;">${item.icon}</span>
            <div>
              <div style="font-size:12.5px; font-weight:800; color:#f8fafc;">${item.name}</div>
              <div style="font-size:10px; color:#94a3b8;">${item.cat}</div>
              <div style="font-size:10px; color:${item.unlocked ? '#34d399' : '#fbbf24'}; margin-top:2px;">
                ${item.unlocked ? '✅ Installed & Unlocked' : `🔒 ${item.req}`}
              </div>
            </div>
          </div>
                 ${item.unlocked
         ? `<button class="btn active" style="padding:5px 11px;" onclick="${item.launch}">Open</button>`
         : item.downloadFn
           ? `<button class="btn active" style="padding:5px 11px; border-color:#FBBF24;" onclick="${item.downloadFn}">⬇ Download</button>`
           : `<span style="font-size:10px; padding:4px 8px; border-radius:6px; background:#1e293b; color:#94a3b8;">Locked</span>`}
        </div>
      </div>
    `).join('');

    this.h.openModal('🛍️ 202 App Store', `
      <div style="font-size:11px; color:#94a3b8; margin-bottom:8px;">
        Default-locked District apps live here and unlock automatically as you hit milestones across Universe #202.
      </div>
      ${cards}
    `);
  }

  _openSwipeGpsApp(pageIdx = 0) {
    const QUADRANTS = [
      {
        code: 'NW',
        name: 'Northwest Quadrant',
        theme: 'Athletics, Stadiums & Competition',
        color: '#38BDF8',
        spots: [
          { id: 'sports', name: 'NW Mega Sports Complex', x: -110, z: 110, desc: '8 playable sports arenas, streetball courts & pro training.' }
        ]
      },
      {
        code: 'NE',
        name: 'Northeast Quadrant',
        theme: 'Entertainment District, Arcades & Nightlife',
        color: '#10B981',
        spots: [
          { id: 'arcade', name: 'NE Flagship Entertainment Hub', x: 110, z: 110, desc: 'Multi-hall arcade, prize counter & late-night grill.' }
        ]
      },
      {
        code: 'SW',
        name: 'Southwest Quadrant',
        theme: 'The Wharf, Ferry, Residences & Pets',
        color: '#EC4899',
        spots: [
          { id: 'waterfront', name: 'SW Wharf & Potomac Ferry', x: -185, z: -135, desc: 'Southwest Waterfront fishing piers, Fish Market & ferry to RPG Island.' },
          { id: 'xgames', name: 'SW Luxury Residences & X Games Pier', x: -110, z: -110, desc: 'Your customizable home, skatepark & pet grooming lounge.' }
        ]
      },
      {
        code: 'SE',
        name: 'Southeast Quadrant',
        theme: 'Motor District Arena, Garages & Trade Yards',
        color: '#F59E0B',
        spots: [
          { id: 'gridlock', name: 'Motor District Demolition Arena (SE)', x: 110, z: -110, desc: '3-Lap Circuit Racing, Demolition Pit & isolated Arena Chop-Shop.' }
        ]
      }
    ];

    const CENTRAL_SPOTS = [
      { id: 'plaza', name: 'Chuck Brown Plaza (South)', x: 0, z: -46, desc: 'Live go-go stage, Trade Career Desk & Twooh Two Central Bank.' },
      { id: 'theater', name: 'Theater Two (North)', x: 0, z: 46, desc: '5-week premieres & live cinema screenings.' },
      { id: 'casino', name: 'Chroma Club Casino & Hotel Two (West)', x: -46, z: 0, desc: '2.5D casino floor, Sportsbook Bar & 50-room/10-suite hotel.' },
      { id: 'dome', name: 'The 202 Super Dome (East)', x: 46, z: 0, desc: 'Championship events, concerts & major District gatherings.' }
    ];

    const ALL_ATTRACTIONS = [...CENTRAL_SPOTS, ...QUADRANTS.flatMap((q) => q.spots)];
    const totalPages = 2 + QUADRANTS.length + ALL_ATTRACTIONS.length;
    const idx = ((pageIdx % totalPages) + totalPages) % totalPages;
    const active = this.state.activeGpsPin || this.activePin;

    window._gpsGoPin = (pinId) => {
      const target = DISTRICT_GPS_PINS.find((p) => p.id === pinId) || ALL_ATTRACTIONS.find((a) => a.id === pinId);
      if (target) {
        this.activePin = target;
        this.state.activeGpsPin = target;
        this.h.addToast(`🧭 GPS Locked: <strong>${target.name}</strong> (${target.x}, ${target.z})`, '#38BDF8');
      }
      this.h.closeModal?.();
    };

    window._gpsRemovePin = () => {
      this.clearGpsPin();
      this._openSwipeGpsApp(idx);
    };

    const pPos = this.avatarMgr?.playerRoot?.position || { x: 0, z: -46 };
    const mapSize = 210;
    const toPx = (val) => Math.max(12, Math.min(mapSize - 12, ((val + 220) / 440) * mapSize));
    const px = toPx(pPos.x);
    const pz = toPx(pPos.z);

    const interactiveMapHtml = `
      <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; background:#090d16; border:1.5px solid #38BDF8; border-radius:12px; padding:9px; margin-bottom:8px;">
        <div style="position:relative; width:${mapSize}px; height:${mapSize}px; background:#0f172a; border:1.5px solid #334155; border-radius:10px; flex-shrink:0;">
          <div style="position:absolute; left:50%; top:0; bottom:0; width:2px; background:#1e293b;"></div>
          <div style="position:absolute; top:50%; left:0; right:0; height:2px; background:#1e293b;"></div>
          <span style="position:absolute; left:8px; top:6px; font-size:9px; color:#64748b; font-weight:800;">NW</span>
          <span style="position:absolute; right:8px; top:6px; font-size:9px; color:#64748b; font-weight:800;">NE</span>
          <span style="position:absolute; left:8px; bottom:6px; font-size:9px; color:#64748b; font-weight:800;">SW</span>
          <span style="position:absolute; right:8px; bottom:6px; font-size:9px; color:#64748b; font-weight:800;">SE</span>

          ${ALL_ATTRACTIONS.map((pin) => {
            const lx = toPx(pin.x);
            const lz = toPx(pin.z);
            const isSel = active?.id === pin.id;
            return `
              <div class="u202-gps-dot"
                   data-label="${pin.name} (${pin.x}, ${pin.z})"
                   onclick="window._gpsGoPin('${pin.id}')"
                   onmouseenter="const t=document.getElementById('u202-gps-hover-tip'); if(t){ t.textContent='📍 '+this.dataset.label; t.style.opacity='1'; }"
                   onmouseleave="const t=document.getElementById('u202-gps-hover-tip'); if(t){ t.style.opacity='0'; }"
                   style="position:absolute; left:${lx - 6}px; top:${lz - 6}px; width:12px; height:12px; border-radius:50%; background:${isSel ? '#F59E0B' : '#38BDF8'}; border:2px solid #090d16; cursor:pointer; transition:transform 0.12s; box-shadow:${isSel ? '0 0 10px #F59E0B' : 'none'};"
                   onmouseover="this.style.transform='scale(1.45)'"
                   onmouseout="this.style.transform='scale(1)'"></div>
            `;
          }).join('')}

          <div title="You" style="position:absolute; left:${px - 5}px; top:${pz - 5}px; width:10px; height:10px; border-radius:50%; background:#10B981; border:2px solid #fff;"></div>
        </div>

        <div style="flex:1; min-width:170px;">
          <div style="font-size:10px; color:#38BDF8; font-weight:800;">INTERACTIVE DISTRICT RADAR</div>
          <div id="u202-gps-hover-tip" style="min-height:18px; font-size:10.5px; color:#FBBF24; font-weight:700; margin-top:3px; opacity:0; transition:opacity 0.15s;">
            Hover over any dot to inspect
          </div>
          <div style="font-size:10.5px; color:#cbd5e1; margin-top:4px;">
            Click any pin on the map to set your GPS route immediately.
          </div>
          ${active ? `
            <div style="margin-top:8px; padding:6px 8px; background:#1e293b; border:1px solid #F59E0B; border-radius:8px; font-size:10.5px;">
              <div style="color:#FBBF24; font-weight:800;">🎯 ${active.name}</div>
              <button class="btn danger" style="margin-top:5px; width:100%; padding:4px; font-size:10px;" onclick="window._gpsRemovePin()">
                ✖ Remove GPS Pin
              </button>
            </div>
          ` : `<div style="margin-top:8px; font-size:10px; color:#64748b;">No active GPS pin set.</div>`}
        </div>
      </div>
    `;
    let pageTitle = '';
    let bodyHtml = '';

    if (idx === 0) {
      pageTitle = 'Page 1 • Interactive Map & Quick Pins';
      bodyHtml = `
        ${interactiveMapHtml}
        <div class="grid-2">
          ${CENTRAL_SPOTS.map((s) => `
            <button class="btn" style="text-align:left; padding:7px;" onclick="window._gpsGoPin('${s.id}')">
              📍 <strong>${s.name.split(' (').at(0)}</strong><br/><span style="font-size:9.5px; color:#94a3b8;">(${s.x}, ${s.z})</span>
            </button>
          `).join('')}
        </div>
      `;
    } else if (idx === 1) {
      pageTitle = 'Page 2 • 4-Quadrant District Outline';
      bodyHtml = `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;">
          ${QUADRANTS.map((q, qIdx) => `
            <div onclick="window.phone202._openSwipeGpsApp(${2 + qIdx})"
                 style="cursor:pointer; background:#0f172a; border:2px solid ${q.color}; border-radius:11px; padding:10px; text-align:center;">
              <div style="font-size:16px; font-weight:900; color:${q.color};">${q.code}</div>
              <div style="font-size:11px; font-weight:800; color:#f8fafc;">${q.name}</div>
              <div style="font-size:9.5px; color:#94a3b8; margin-top:2px;">${q.theme}</div>
            </div>
          `).join('')}
        </div>
        <div style="text-align:center; font-size:10.5px; color:#fde68a;">
          Center Hub: <strong>Central Plaza (0, 0)</strong> • Tap any quadrant or swipe right →
        </div>
      `;
    } else if (idx >= 2 && idx < 2 + QUADRANTS.length) {
      const q = QUADRANTS[idx - 2];
      pageTitle = `Page ${idx + 1} • ${q.code} Quadrant Attractions`;
      bodyHtml = `
        <div class="card" style="cursor:default; border-color:${q.color};">
          <div style="font-size:11px; font-weight:800; color:${q.color};">${q.code} — ${q.name.toUpperCase()}</div>
          <div style="font-size:10.5px; color:#94a3b8; margin-bottom:8px;">${q.theme}</div>
          ${q.spots.map((s) => `
            <div style="background:#090d16; border:1px solid #334155; border-radius:8px; padding:8px; margin-bottom:6px;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong style="font-size:11.5px; color:#fff;">${s.name}</strong>
                <button class="btn active" style="padding:3px 8px; font-size:10px;" onclick="window._gpsGoPin('${s.id}')">🧭 Route</button>
              </div>
              <div style="font-size:10px; color:#94a3b8; margin-top:2px;">${s.desc}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      const spot = ALL_ATTRACTIONS[idx - 2 - QUADRANTS.length];
      pageTitle = `Attraction ${idx - 1 - QUADRANTS.length} of ${ALL_ATTRACTIONS.length} • ${spot.name}`;
      bodyHtml = `
        <div class="card" style="cursor:default; border-color:#38BDF8; text-align:center; padding:14px;">
          <div style="font-size:10px; color:#38BDF8; font-weight:800;">DISTRICT LANDMARK SPOTLIGHT</div>
          <h3 style="margin:4px 0; color:#fff;">📍 ${spot.name}</h3>
          <p style="font-size:11.5px; color:#cbd5e1; margin:6px 0 10px;">${spot.desc}</p>
          <div style="font-size:11px; color:#fbbf24; margin-bottom:10px;">GPS Coordinates: <strong>(X: ${spot.x}, Z: ${spot.z})</strong></div>
          <button class="btn active" style="width:100%; padding:9px;" onclick="window._gpsGoPin('${spot.id}')">
            🧭 Set GPS Waypoint to ${spot.name}
          </button>
        </div>
      `;
    }

    this.h.openModal(`🧭 202 GPS Navigator (${idx + 1}/${totalPages})`, `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; font-size:11px;">
        <button class="btn" style="padding:4px 10px;" onclick="window.phone202._openSwipeGpsApp(${idx - 1})">← Swipe Left</button>
        <strong class="cyan">${pageTitle}</strong>
        <button class="btn active" style="padding:4px 10px;" onclick="window.phone202._openSwipeGpsApp(${idx + 1})">Swipe Right →</button>
      </div>
      ${bodyHtml}
    `);
  }


    
   summonVehicle3D(carId, name = 'Personal Ride', hex = '#38BDF8') {
    const sc = window.scene;
    if (!sc) return this.h.addToast('⚠️ 3D scene not ready yet.', '#EF4444');

    const pObj = this.avatarMgr?.playerRoot || this.avatarMgr?.root || this.avatarMgr?.group;
    const pPos = pObj?.position || { x: 0, z: 0 };

    if (window._playerActiveCar) sc.remove(window._playerActiveCar);
    if (window.vehicleMgr?.activeMesh) sc.remove(window.vehicleMgr.activeMesh);

    const carGrp = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.85, 4.5),
      new THREE.MeshStandardMaterial({ color: hex, metalness: 0.7, roughness: 0.25 })
    );
    body.position.y = 0.68;
    body.castShadow = true;

    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(1.85, 0.65, 2.2),
      new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.85, roughness: 0.15 })
    );
    cabin.position.set(0, 1.35, -0.2);
    cabin.castShadow = true;

    const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.35, 16);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.8 });
    [[-1.15, 0.42, 1.35], [1.15, 0.42, 1.35], [-1.15, 0.42, -1.35], [1.15, 0.42, -1.35]].forEach(([wx, wy, wz]) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(wx, wy, wz);
      carGrp.add(w);
    });

    carGrp.add(body, cabin);
    carGrp.position.set(pPos.x + 4.5, 0.12, pPos.z);
    sc.add(carGrp);

    window._playerActiveCar = carGrp;
    window._playerCarName = name;
    if (window.vehicleMgr) {
      window.vehicleMgr.activeMesh = carGrp;
      window.vehicleMgr.activeSpec = { id: carId, name, type: 'Car', topSpeed: 60 };
    }

    // Self-contained F-key Enter/Exit + WASD/Arrow driving loop (runs once)
    if (!window._carDriveLoopInstalled) {
      window._carDriveLoopInstalled = true;
      window._isDrivingCar = false;
      window._carSpeed = 0;
      const keys = {};

      window.addEventListener('keydown', (e) => {
        keys[e.code] = true;
        if (e.code === 'KeyF' && window._playerActiveCar && document.activeElement?.tagName !== 'INPUT') {
          const player = this.avatarMgr?.playerRoot || this.avatarMgr?.root || this.avatarMgr?.group;
          if (!player) return;
          if (!window._isDrivingCar) {
            if (player.position.distanceTo(window._playerActiveCar.position) > 9) {
              return this.h.addToast('🚶 Walk closer to your car first, then press <strong>F</strong>!', '#F59E0B');
            }
            window._isDrivingCar = true;
            window._carSpeed = 0;
            player.visible = false;
            this.h.addToast(`🏎️ Driving <strong>${window._playerCarName || 'Car'}</strong> • <strong>WASD / Arrows</strong> to drive • <strong>F</strong> to Exit`, '#10B981');
          } else {
            window._isDrivingCar = false;
            window._carSpeed = 0;
            player.visible = true;
            player.position.set(window._playerActiveCar.position.x + 2.6, 0.25, window._playerActiveCar.position.z);
            this.h.addToast('🅿️ Parked and exited car.', '#38BDF8');
          }
        }
      });
      window.addEventListener('keyup', (e) => { keys[e.code] = false; });

      let lastT = performance.now();
      const stepDrive = (now) => {
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        const car = window._playerActiveCar;
        const player = this.avatarMgr?.playerRoot || this.avatarMgr?.root || this.avatarMgr?.group;
        if (window._isDrivingCar && car && player) {
          const gas = keys['KeyW'] || keys['ArrowUp'];
          const rev = keys['KeyS'] || keys['ArrowDown'];
          const left = keys['KeyA'] || keys['ArrowLeft'];
          const right = keys['KeyD'] || keys['ArrowRight'];

          if (gas) window._carSpeed = Math.min(48, window._carSpeed + 34 * dt);
          else if (rev) window._carSpeed = Math.max(-22, window._carSpeed - 38 * dt);
          else window._carSpeed *= Math.pow(0.15, dt);

          if (Math.abs(window._carSpeed) > 0.4) {
            const turnDir = window._carSpeed >= 0 ? 1 : -1;
            if (left) car.rotation.y += 2.3 * dt * turnDir;
            if (right) car.rotation.y -= 2.3 * dt * turnDir;
          }

          car.position.x += Math.sin(car.rotation.y) * window._carSpeed * dt;
          car.position.z += Math.cos(car.rotation.y) * window._carSpeed * dt;
          player.position.copy(car.position);
        }
        requestAnimationFrame(stepDrive);
      };
      requestAnimationFrame(stepDrive);
    }

    this.h.closeModal?.();
    this.h.addToast(`🔑 Summoned <strong>${name}</strong> right beside you — Press <strong>F</strong> to Drive!`, '#38BDF8');
  }


  openPhone(app = 'home') {
    this.state.pausedFor2DOverlay = true;
    if (window.keys) Object.keys(window.keys).forEach((k) => { window.keys[k] = false; });

    window.phone202 = this;
    this.state.unlockedPhoneApps = this.state.unlockedPhoneApps || { chopShop: false, zimu: false, rpgIsland: false, crews: false, residence: false };
    this._syncProgressionUnlocks();
    const ps = this.state.phoneStats;
    const u = this.state.unlockedPhoneApps;
    const cfg = this.state.phoneSettings || {};
    const theme = this._getThemeColors();
    const luck = this._getEffectiveLuck();
    const mins = Math.floor((ps.activeSecondsToday || 0) / 60);
    const timeStr = this._getFormattedTime();
    const dateStr = this._getFormattedDate();
    const onlineFriends = (this.state.friendsList || []).filter((f) => f && f.online).length;

    const backTo = app.startsWith('drawer') ? 'home' : 'drawer';
    const topBar = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;padding-bottom:6px;border-bottom:1px solid #1e293b;">
        <div style="display:flex;align-items:center;gap:6px;">
          ${app !== 'home' ? `<button class="btn active" style="padding:3px 9px;" onclick="phone202.openPhone('${backTo}')">← Back</button>` : ''}
          <span style="font-size:11.5px;color:${theme.accent};font-weight:700;">📱 202-OS • ${timeStr}</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:11.5px;">Luck: <strong class="emerald">+${luck}%</strong></span>
          ${app !== 'home' ? `<button class="btn" style="padding:3px 8px;" onclick="phone202.openPhone('home')">⌂</button>` : ''}
        </div>
      </div>
    `;

    if (app === 'home') {
      const activePet = (this.state.ownedPets || []).find((p) => p.uid === this.state.activePetUid);
      const todayStr = new Date().toDateString();
      const signedInToday = ps.lastSignInDate === todayStr;

      setTimeout(() => {
        const sInput = document.getElementById('u202-phone-search-input');
        if (sInput) {
          sInput.addEventListener('keydown', (e) => e.stopPropagation());
          sInput.addEventListener('keyup', (e) => { e.stopPropagation(); this.runPhoneSearch(sInput.value); });
        }
      }, 0);

      return this.h.openModal('📱 202-OS Home', `
        <div style="max-width:345px;margin:0 auto;background:${theme.bg};border:2px solid ${theme.border};border-radius:26px;padding:16px;text-align:center;box-shadow:0 14px 34px rgba(0,0,0,0.65);">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:#94a3b8;margin-bottom:8px;">
            <span>5G • DISTRICT #202</span>
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="cursor:pointer;font-size:13px;" title="Phone Settings" onclick="phone202.openPhone('settings')">⚙️</span>
              <span>🔋 100%</span>
            </div>
          </div>
          <div style="position:relative;margin-bottom:10px;">
            <input id="u202-phone-search-input" type="text" autocomplete="off" placeholder="🔍 Search guides, library books, shop items..." style="width:100%;box-sizing:border-box;background:rgba(15,23,42,0.88);color:#f8fafc;border:1px solid ${theme.border};border-radius:999px;padding:7px 12px;font-size:11px;outline:none;" />
            <div id="u202-phone-search-results" style="display:none;position:absolute;left:0;right:0;top:34px;z-index:40;background:#0f172a;border:1px solid ${theme.border};border-radius:12px;max-height:210px;overflow-y:auto;box-shadow:0 10px 25px rgba(0,0,0,0.8);"></div>
          </div>
          <div style="font-size:32px;font-weight:800;letter-spacing:1px;color:#f8fafc;">${timeStr}</div>
          ${cfg.showDate !== false ? `<div style="font-size:11px;color:#cbd5e1;margin-top:1px;">${dateStr}</div>` : ''}
          <div style="font-size:11px;color:${theme.accent};margin-bottom:10px;">Chuck Brown Plaza • Day ${ps.loginStreak} Streak</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:9px;text-align:left;">
            <div style="background:rgba(15,23,42,0.75);border:1px solid #334155;border-radius:12px;padding:8px;"><div style="font-size:10px;color:#94a3b8;">WALLET CASH</div><div class="emerald" style="font-size:13px;font-weight:700;">$${(this.state.cash || 0).toLocaleString()}</div></div>
            <div style="background:rgba(15,23,42,0.75);border:1px solid #334155;border-radius:12px;padding:8px;"><div style="font-size:10px;color:#94a3b8;">TOTAL LUCK (${mins}m)</div><div class="gold" style="font-size:13px;font-weight:700;">+${luck}% / +15%</div></div>
          </div>
          <div style="background:rgba(15,23,42,0.72);border:1px solid #334155;border-radius:12px;padding:7px;font-size:11px;color:#cbd5e1;margin-bottom:10px;">${activePet ? `🐾 ${activePet.name}` : '🐾 No active pet'} • 📇 ${onlineFriends} Online</div>
          <button class="btn ${signedInToday ? '' : 'active'}" style="width:100%;padding:8px;font-size:12px;border-radius:12px;margin-bottom:9px;border-color:#10B981;" onclick="phone202.claimDailySignIn()">${signedInToday ? `✓ Daily Sign-In Claimed (Day ${ps.loginStreak}/30)` : `🎁 Daily Sign-In (Day ${ps.loginStreak}/30)`}</button>
                  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:4px;">
          <button onclick="phone202.openPhone('drawer_0')" style="aspect-ratio:1/1;border-radius:16px;background:linear-gradient(145deg,#2563eb,#1e1b4b);border:2px solid #60a5fa;box-shadow:0 6px 14px rgba(0,0,0,0.5);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;color:#fff;">
            <span style="font-size:22px;">📱</span>
            <span style="font-size:9px;font-weight:800;">All Apps</span>
          </button>
          <button onclick="phone202.openPhone('casino')" style="aspect-ratio:1/1;border-radius:16px;background:linear-gradient(145deg,#d97706,#451a03);border:2px solid #fbbf24;box-shadow:0 6px 14px rgba(0,0,0,0.5);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;color:#fff;">
            <span style="font-size:22px;">🏨</span>
            <span style="font-size:9px;font-weight:800;">Hotel Two</span>
          </button>
          <button onclick="phone202.openPhone('appstore')" style="aspect-ratio:1/1;border-radius:16px;background:linear-gradient(145deg,#059669,#064e3b);border:2px solid #34d399;box-shadow:0 6px 14px rgba(0,0,0,0.5);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;color:#fff;">
            <span style="font-size:22px;">🛍️</span>
            <span style="font-size:9px;font-weight:800;">App Store</span>
          </button>
          <button onclick="phone202.openPhone('gps')" style="aspect-ratio:1/1;border-radius:16px;background:linear-gradient(145deg,#0284c7,#0c4a6e);border:2px solid #38bdf8;box-shadow:0 6px 14px rgba(0,0,0,0.5);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;color:#fff;">
            <span style="font-size:22px;">🧭</span>
            <span style="font-size:9px;font-weight:800;">202 GPS</span>
          </button>
        </div>

      `);
    }
    if (app === 'drawer' || app.startsWith('drawer_')) {
      const page = app === 'drawer' ? 0 : Math.max(0, parseInt(app.replace('drawer_', ''), 10) || 0);
          const allApps = this._getOrderedApps(u).filter((a) => a.unlocked || a.id === 'appstore');
    const perPage = 9;
    const totalPages = Math.max(1, Math.ceil(allApps.length / perPage));
    const safePage = Math.min(page, totalPages - 1);
    const slice = allApps.slice(safePage * perPage, (safePage + 1) * perPage);
    this._bindDrawerSwipe(safePage, totalPages);

    const iconsHtml = slice.map((a) => `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;">
        <div onclick="phone202.openPhone('${a.id}')" style="width:64px;height:64px;border-radius:18px;background:linear-gradient(145deg,${a.bg || '#2563eb'},#0f172a);border:2px solid rgba(255,255,255,0.28);display:flex;align-items:center;justify-content:center;font-size:28px;box-shadow:0 8px 16px rgba(0,0,0,0.5),inset 0 1px 0 rgba(255,255,255,0.3);">
          ${a.icon}
        </div>
        <span style="font-size:11px;font-weight:700;color:#f8fafc;text-align:center;margin-top:5px;">${a.name}</span>
      </div>
    `).join('');

      const dotsHtml = Array.from({ length: totalPages }, (_, i) => `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;margin:0 3px;background:${i === safePage ? theme.accent : '#334155'};cursor:pointer;" onclick="phone202.openPhone('drawer_${i}')"></span>`).join('');

      return this.h.openModal('📱 202-OS Apps', topBar + `
        <div id="u202-app-grid-wrap" style="max-width:340px;margin:0 auto;background:${theme.bg};border:2px solid ${theme.border};border-radius:24px;padding:18px 14px;">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px 10px;min-height:265px;align-content:start;">${iconsHtml}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;padding-top:10px;border-top:1px solid #1e293b;">
            <button class="btn" style="padding:4px 10px;" ${safePage === 0 ? 'disabled style="opacity:0.35;padding:4px 10px;"' : `onclick="phone202.openPhone('drawer_${safePage - 1}')"`}>◀</button>
            <div>${dotsHtml}</div>
            <button class="btn" style="padding:4px 10px;" ${safePage >= totalPages - 1 ? 'disabled style="opacity:0.35;padding:4px 10px;"' : `onclick="phone202.openPhone('drawer_${safePage + 1}')"`}>▶</button>
          </div>
          <div style="text-align:center;font-size:10px;color:#94a3b8;margin-top:6px;">Swipe left/right or use ◀ ▶</div>
        </div>
      `);
    }
    if (app === 'settings' || app === 'settings_reorder') {
      if (app === 'settings_reorder') {
        const ordered = this._getOrderedApps(u);
        const rowsHtml = ordered.map((a, idx) => `
          <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(15,23,42,0.8);border:1px solid #334155;border-radius:9px;padding:6px 9px;margin-bottom:5px;">
            <span style="font-size:11.5px;font-weight:700;"><span style="color:#94a3b8;font-size:10px;">#${idx + 1} (P${Math.floor(idx / 9) + 1})</span> ${a.icon} ${a.name}</span>
            <div style="display:flex;gap:4px;">
              <button class="btn" style="padding:2px 8px;font-size:11px;" ${idx === 0 ? 'disabled style="opacity:0.35;padding:2px 8px;"' : `onclick="phone202.moveAppOrder('${a.id}', -1)"`}>▲</button>
              <button class="btn" style="padding:2px 8px;font-size:11px;" ${idx === ordered.length - 1 ? 'disabled style="opacity:0.35;padding:2px 8px;"' : `onclick="phone202.moveAppOrder('${a.id}', 1)"`}>▼</button>
            </div>
          </div>
        `).join('');
        return this.h.openModal('⚙️ Rearrange App Menu', topBar + `
          <div style="max-width:345px;margin:0 auto;background:${theme.bg};border:2px solid ${theme.border};border-radius:22px;padding:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <button class="btn active" style="padding:3px 9px;font-size:11px;" onclick="phone202.openPhone('settings')">← Settings</button>
              <button class="btn" style="padding:3px 9px;font-size:11px;" onclick="phone202.resetAppOrder()">Reset Default</button>
            </div>
            <div style="font-size:10.5px;color:#cbd5e1;margin-bottom:8px;">Slots #1–#9 appear on Page 1 of your App Menu:</div>
            <div style="max-height:270px;overflow-y:auto;">${rowsHtml}</div>
          </div>
        `);
      }

      const themeBtns = [
        { id: 'default', label: 'Potomac Cyan', swatch: '#38BDF8' },
        { id: 'chocolate', label: 'Chocolate & Gold', swatch: '#fbbf24' },
        { id: 'emerald', label: 'District Emerald', swatch: '#10B981' },
        { id: 'midnight', label: 'ZIMU Violet', swatch: '#a855f7' }
      ].map((t) => {
        const active = (cfg.theme || 'default') === t.id;
        return `<button class="btn ${active ? 'active' : ''}" style="display:flex;align-items:center;gap:6px;padding:7px 9px;font-size:11px;border-color:${active ? t.swatch : '#334155'};" onclick="phone202.updatePhoneSetting('theme', '${t.id}')"><span style="width:10px;height:10px;border-radius:50%;background:${t.swatch};display:inline-block;"></span>${t.label}</button>`;
      }).join('');

      const aiOn = cfg.aiMessaging !== false;
      const is24 = Boolean(cfg.clock24h);
      const showDate = cfg.showDate !== false;

      return this.h.openModal('⚙️ 202-OS Settings', topBar + `
        <div style="max-width:345px;margin:0 auto;background:${theme.bg};border:2px solid ${theme.border};border-radius:22px;padding:14px;">
          <div style="font-size:11px;font-weight:800;color:${theme.accent};margin-bottom:6px;">🎨 PHONE OVERLAY COLOR</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px;">${themeBtns}</div>
          <div style="font-size:11px;font-weight:800;color:${theme.accent};margin-bottom:6px;">⊞ HOME &amp; APP LAYOUT</div>
          <button class="btn active" style="width:100%;padding:8px;font-size:11.5px;margin-bottom:12px;" onclick="phone202.openPhone('settings_reorder')">↕️ Rearrange App Menu Order (Page 1 &amp; 2)</button>
          <div style="font-size:11px;font-weight:800;color:${theme.accent};margin-bottom:6px;">💬 CONTACTS &amp; MESSAGING</div>
          <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(15,23,42,0.75);border:1px solid #334155;border-radius:10px;padding:8px 10px;margin-bottom:12px;">
            <div><div style="font-size:11.5px;font-weight:700;">AI Contact Replies</div><div style="font-size:10px;color:#94a3b8;">Auto-responses from 202 ("2") &amp; friends</div></div>
            <button class="btn ${aiOn ? 'active' : ''}" style="padding:4px 11px;font-size:11px;" onclick="phone202.updatePhoneSetting('aiMessaging', ${!aiOn})">${aiOn ? 'ON' : 'OFF'}</button>
          </div>
          <div style="font-size:11px;font-weight:800;color:${theme.accent};margin-bottom:6px;">🕒 CLOCK &amp; DATE DISPLAY</div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(15,23,42,0.75);border:1px solid #334155;border-radius:10px;padding:7px 10px;">
              <span style="font-size:11.5px;font-weight:600;">Clock Format</span>
              <button class="btn" style="padding:4px 10px;font-size:11px;" onclick="phone202.updatePhoneSetting('clock24h', ${!is24})">${is24 ? '24-Hour' : '12-Hour (AM/PM)'}</button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(15,23,42,0.75);border:1px solid #334155;border-radius:10px;padding:7px 10px;">
              <span style="font-size:11.5px;font-weight:600;">Show Day &amp; Date on Lockscreen</span>
              <button class="btn ${showDate ? 'active' : ''}" style="padding:4px 10px;font-size:11px;" onclick="phone202.updatePhoneSetting('showDate', ${!showDate})">${showDate ? 'SHOWN' : 'HIDDEN'}</button>
            </div>
          </div>
        </div>
      `);
    }

    // ==================== 3. JOBS APP (LEFT: MAIN TRADE | RIGHT: SIDE TRADE) ====================
    if (app === 'jobs' || app.startsWith('jobs_complete_')) {
      const tradeBanner = this._renderAppArtBanner('linear-gradient(135deg,#d97706,#78350f)', '🛠️ ⚡ 🔧', 'DISTRICT TRADE & CRAFT', 'Main Specialty & Side Trade Contracts', '#fbbf24');

      const prettyTrade = (k) => String(k || 'carpentry').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      const mainTrade = this.state.chosenJobSpecialty || 'carpentry';
      const sideTrade = this.state.sideTradeSkill || null;

      const TRADE_CONTRACT_NAMES = {
        carpentry: ['Plaza Stage Framing', 'Custom Oak Millwork', 'Penthouse Roof Truss'],
        electrical: ['Arcade Breaker Panel', 'Neon Sign Transformer', 'Substation Grid Relay'],
        plumbing: ['Waterfront Mainline Fix', 'High-Rise Hydro Press', 'District Storm Conduit'],
        hvac: ['Super Dome Chiller Unit', 'Coliseum Vent Ducting', 'Tower Climate Core'],
        welding: ['Pier Steel Piercing', 'Derby Roll-Cage Rig', 'Bridge Girder Reinforcement'],
        masonry: ['Museum Stone Facade', 'Plaza Retaining Wall', 'Courthouse Marble Steps'],
        auto_mechanic: ['Chop-Shop Dyno Tune', 'Twin-Turbo Manifold', 'Coliseum Armor Chassis'],
        landscaping: ['Ourboretum Koi Terrace', 'Plaza Turf & Bonsai', 'Riverbank Erosion Guard'],
        commercial_driving: ['Night Freight Hauler', 'Armored Bank Escort', 'Oversized Crane Convoy'],
        line_work: ['High-Voltage Pole Splice', 'District Fiber Trunk', 'Storm Grid Restoration'],
        culinary_prep: ['Blossom Banquet Prep', 'VIP Lounge Tasting Menu', 'Festival Pit Catering'],
        sanitation_logistics: ['Arena Event Cleanup', 'Hazmat Depot Transfer', 'District Recycling Route']
      };

      const rollPay = (tier) => {
        const step = (min, max) => Math.round((min + Math.random() * (max - min)) / 50) * 50;
        if (tier === 3) return step(3050, 6000);
        if (tier === 2) return step(1550, 3000);
        return step(500, 1500);
      };

      if (app.startsWith('jobs_complete_')) {
        const parts = app.replace('jobs_complete_', '').split('__');
            const tKey = parts[0];
     const tierNum = Number(parts[1]) || 1;
     const payout = Number(parts[2]) || 500;
        const xpGain = tierNum === 3 ? 260 : (tierNum === 2 ? 150 : 85);

        this.h.logTx(`Trade Contract (${prettyTrade(tKey)} T${tierNum})`, payout);
        this.h.grantSkillXp?.(tKey, xpGain, `${prettyTrade(tKey)} Tier ${tierNum} Contract`);
        this.h.addToast(`🛠️ Completed <strong>${prettyTrade(tKey)}</strong> Tier ${tierNum} Contract! +$${payout.toLocaleString()} &amp; +${xpGain} XP`, '#10B981');
        return this.openPhone('jobs');
      }

      const buildPostings = (tradeKey) => {
        if (!tradeKey) {
          return `
            <div style="background:#090d16; border:1px dashed #334155; border-radius:10px; padding:12px; text-align:center; color:#94a3b8; font-size:11px;">
              No Side Trade selected yet.<br/>
              <button class="btn" style="margin-top:8px; font-size:10.5px;" onclick="phone202.openPhone('skills_trades')">Pick Side Trade in Skills</button>
            </div>
          `;
        }
        const titles = TRADE_CONTRACT_NAMES[tradeKey] || ['Tier 1 Shift', 'Tier 2 Contract', 'Tier 3 Masterwork'];
          return [1, 2, 3].map((tier) => {
          const pay = rollPay(tier);
          const rangeLbl = tier === 1 ? '$500–$1,500' : (tier === 2 ? '$1,550–$3,000' : '$3,050–$6,000');
          return `
            <div class="card" style="cursor:default; padding:8px 10px; margin-bottom:7px; border-color:${tier === 3 ? '#F59E0B' : (tier === 2 ? '#38BDF8' : '#334155')};">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong style="font-size:11.5px;">${titles[tier - 1]}</strong>
                <span class="emerald" style="font-size:11.5px; font-weight:800;">$${pay.toLocaleString()}</span>
              </div>
              <div style="font-size:10px; color:#94a3b8; margin:3px 0 6px;">
                Trade: <strong style="color:#cbd5e1;">${prettyTrade(tradeKey)}</strong> • Tier ${tier} (${rangeLbl})
              </div>
              <button class="btn active" style="width:100%; padding:4px 8px; font-size:10.5px;" onclick="phone202.openPhone('jobs_complete_${tradeKey}__${tier}__${pay}')">
                Accept &amp; Complete ($${pay.toLocaleString()})
              </button>
            </div>
          `;
        }).join('');
      };

      return this.h.openModal('🛠️ 202-OS Trade Contracts', topBar + `tradeBanner +
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; align-items:start;">
          <div style="background:#090d16; border:1px solid #F59E0B; border-radius:12px; padding:9px;">
            <div style="font-size:11.5px; font-weight:800; color:#F59E0B; margin-bottom:8px; text-align:center;">
              ⭐ MAIN: ${prettyTrade(mainTrade).toUpperCase()}
            </div>
            ${buildPostings(mainTrade)}
          </div>

          <div style="background:#090d16; border:1px solid #38BDF8; border-radius:12px; padding:9px;">
            <div style="font-size:11.5px; font-weight:800; color:#38BDF8; margin-bottom:8px; text-align:center;">
              🔧 SIDE: ${sideTrade ? prettyTrade(sideTrade).toUpperCase() : 'NONE'}
            </div>
            ${buildPostings(sideTrade)}
          </div>
        </div>
      `);
    }
    // ==================== 4. TRAVEL APP (LEFT: TWOOH TWO RIDE | RIGHT: TWOOH TWO METRO) ====================
    if (app === 'travel' || app === 'ride') {
      const rideRows = DISTRICT_GPS_PINS.map((p) => `
        <div style="background:#0f172a; border:1px solid #1e293b; border-radius:8px; padding:6px 8px; margin-bottom:6px;">
          <div style="font-size:11px; font-weight:700; color:#f8fafc; margin-bottom:4px;">${p.name}</div>
          <div style="display:flex; gap:5px;">
            <button class="btn active" style="flex:1; padding:3px 6px; font-size:10px;" onclick="phone202.bookTwoohTwoRide('${p.id}','STANDARD')">Ride ($18)</button>
            <button class="btn" style="flex:1; padding:3px 6px; font-size:10px;" onclick="phone202.bookTwoohTwoRide('${p.id}','XL')">XL ($32)</button>
          </div>
        </div>
      `).join('');

      const metroRows = DISTRICT_GPS_PINS.map((p) => `
        <div style="background:#0f172a; border:1px solid #1e293b; border-radius:8px; padding:6px 8px; margin-bottom:6px; display:flex; justify-content:space-between; align-items:center; gap:6px;">
          <span style="font-size:10.5px; font-weight:600; color:#cbd5e1;">${p.name}</span>
          <button class="btn" style="padding:3px 8px; font-size:10px; border-color:#10B981; color:#10B981; white-space:nowrap;" onclick="phone202.boardMetroRail?.('${p.id}') || phone202.bookTwoohTwoRide('${p.id}','STANDARD')">
            🚇 $3
          </button>
        </div>
      `).join('');

      return this.h.openModal('🧭 District Travel', topBar + `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; align-items:start;">
          <div style="background:#090d16; border:1px solid #38BDF8; border-radius:12px; padding:9px;">
            <div style="font-size:11.5px; font-weight:800; color:#38BDF8; margin-bottom:8px; text-align:center;">
              🚖 TWOOH TWO RIDE
            </div>
            <div style="max-height:290px; overflow-y:auto;">${rideRows}</div>
          </div>

          <div style="background:#090d16; border:1px solid #10B981; border-radius:12px; padding:9px;">
            <div style="font-size:11.5px; font-weight:800; color:#10B981; margin-bottom:8px; text-align:center;">
              🚇 TWOOH TWO METRO
            </div>
            <div style="max-height:290px; overflow-y:auto;">${metroRows}</div>
          </div>
        </div>
        <div style="margin-top:8px; background:#090d16; border:1px solid #334155; border-radius:8px; padding:6px 10px; text-align:center; font-size:10.5px; color:#64748b;">
          🔒 <strong>RPG Island Ferry &amp; Charter:</strong> Locked until RPG Island is discovered
        </div>
      `);
    }

    if (app === 'rpg') {
      return this.h.openModal('🗺️ RPG Island', topBar + `
        <div class="card" style="cursor:default; text-align:center; padding:18px; border-color:#334155;">
          <div style="font-size:28px; margin-bottom:6px;">🔒</div>
          <h4>RPG Island Locked</h4>
          <p style="font-size:11px; color:#94a3b8; margin-top:4px;">This region remains locked until discovered.</p>
        </div>
      `);
    }
    if (app === 'zimu') return this._launchWithBackButton(() => window.zimuUI?.openPhoneZimuApp?.('REWARDS'), 'drawer');
    if (app === 'crews') return this._launchWithBackButton(() => window.crewSystem?.openCrewHub?.(), 'drawer');
    if (app === 'residence') return this._launchWithBackButton(() => window.residenceMgr?.openRealtyHub?.(), 'drawer');
       if (app === 'civic') return this._launchWithBackButton(() => window.channel1UI?.openChannel1Hub?.(), 'drawer');
               if (app === 'techstore' || app.startsWith('techstore_')) {
          const catFilter = app === 'techstore' ? 'ALL' : decodeURIComponent(app.replace('techstore_', ''));
          this.state.ownedElectronicsIds = Array.isArray(this.state.ownedElectronicsIds) ? this.state.ownedElectronicsIds : [];
          const hasCard = Boolean(window.BankingAndCreditEngine?.getActiveCard?.(this.state));
          const cats = ['ALL', 'Mobile Phones', 'Portable Audio', 'Handheld Consoles', 'Wearable Tech'];

          window.buyTechStoreItem = (itemId, useCard = false) => {
            const item = ELECTRONICS_CATALOG.find((e) => e.id === itemId);
            if (!item || this.state.ownedElectronicsIds.includes(item.id)) return;
            if (useCard && window.BankingAndCreditEngine) {
              const res = window.BankingAndCreditEngine.chargeCreditCard(this.state, item.price, `202 Tech: ${item.name}`);
              if (!res.ok) return this.h.addToast(`💳 ${res.reason}`, '#F59E0B');
            } else {
              if ((this.state.cash || 0) < item.price) return this.h.addToast(`🎧 Need $${item.price.toLocaleString()} Wallet Cash!`, '#F59E0B');
              this.h.logTx(`202 Tech: ${item.name}`, -item.price);
            }
            this.state.ownedElectronicsIds.push(item.id);
            if (item.cat === 'Mobile Phones') this.state.equippedPhoneModel = item.id;
            window.saveState?.();
            this.h.addToast(`🎧 Purchased <strong>${item.name}</strong>!`, '#10B981');
            this.openPhone(app);
          };

          const tabs = cats.map((c) => `<button class="btn ${catFilter === c ? 'active' : ''}" style="padding:3px 8px;font-size:10px;" onclick="phone202.openPhone('${c === 'ALL' ? 'techstore' : `techstore_${encodeURIComponent(c)}`}')">${c}</button>`).join('');
          const cards = ELECTRONICS_CATALOG.filter((e) => catFilter === 'ALL' || e.cat === catFilter).map((item) => {
            const owned = this.state.ownedElectronicsIds.includes(item.id);
            return `
              <div class="card" style="cursor:default;border-color:${owned ? '#10B981' : '#334155'};">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                  <h4 style="font-size:11.5px;">${item.name}</h4>
                  <span class="${owned ? 'emerald' : 'gold'}" style="font-size:11px;">${owned ? 'Owned' : `$${item.price.toLocaleString()}`}</span>
                </div>
                <p style="font-size:10px;color:#cbd5e1;margin-top:3px;">${item.desc}</p>
                ${owned ? '<div class="emerald" style="font-size:10.5px;margin-top:5px;">✓ In Inventory</div>' : `
                  <div style="display:flex;gap:5px;margin-top:6px;">
                    <button class="btn active" style="padding:3px 8px;font-size:10px;" onclick="window.buyTechStoreItem('${item.id}', false)">Buy Cash</button>
                    ${hasCard ? `<button class="btn" style="padding:3px 8px;font-size:10px;" onclick="window.buyTechStoreItem('${item.id}', true)">💳 Card</button>` : ''}
                  </div>`}
              </div>`;
          }).join('');

          return this.h.openModal('🎧 202 Tech & Portable Electronics', topBar + `<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">${tabs}</div><div class="grid-2" style="max-height:330px;overflow-y:auto;">${cards}</div>`);
        }
        if (app === 'appstore') return this._launchWithBackButton(() => this._openAppStoreScreen(), 'drawer');

    if (app === 'gps') return this._launchWithBackButton(() => this._openSwipeGpsApp(0), 'drawer');
    
         if (app === 'bank' || app.startsWith('bank_')) {
      const Engine = window.BankingAndCreditEngine;
      if (!Engine) return this.h.addToast('Banking engine loading...', '#F59E0B');

      const bank = Engine.ensureBankState(this.state);
      const tab = app === 'bank' ? 'ACCOUNTS' : app.replace('bank_', '').toUpperCase();
      const rating = Engine.getCreditRatingLabel(bank.creditScore);
      const activeCard = Engine.getActiveCard(this.state);
      const pendingInt = Engine.getPendingSavingsInterest(this.state);
      const isBillDay = Engine.isSundayBillDay();

      window.bankQuickTransfer = (dir) => {
        const labels = {
          WALLET_TO_CHECKING: 'Deposit Wallet Cash -> Checking:',
          CHECKING_TO_WALLET: 'Withdraw Checking -> Wallet Cash:',
          WALLET_TO_SAVINGS: 'Deposit Wallet Cash -> 2%/Day Savings:',
          SAVINGS_TO_WALLET: 'Withdraw Savings -> Wallet Cash:'
        };
        const raw = prompt(labels[dir] || 'Enter amount:');
        const amt = Math.round(Number(raw) || 0);
        if (amt <= 0) return;
        const res = Engine.transferFunds(this.state, dir, amt, this.h);
        if (!res.ok) return this.h.addToast(`🏦 ${res.reason}`, '#F59E0B');
        window.saveState?.();
        this.h.addToast(`🏦 Transferred $${res.moved.toLocaleString()}!`, '#10B981');
        this.openPhone('bank');
      };

      window.bankClaimInterest = () => {
        const res = Engine.claimSavingsInterest(this.state, this.h);
        if (!res.ok) return this.h.addToast(`🏦 ${res.reason}`, '#F59E0B');
        window.saveState?.();
        this.h.addToast(`💰 Claimed +$${res.amount.toLocaleString()} (${res.days}d @ 2%/day)!`, '#10B981');
        this.openPhone('bank');
      };

      window.bankManualPay = (mode = 'FULL') => {
        if ((bank.statementBalance || 0) <= 0) return this.h.addToast('Your balance is already $0!', '#94a3b8');
        let amt = bank.statementBalance;
        if (mode === 'CHUNK') {
          const raw = prompt(`Enter payment chunk ($1 – $${bank.statementBalance.toLocaleString()}):`);
          if (!raw) return;
          amt = Math.max(1, Math.min(bank.statementBalance, Math.round(Number(raw) || 0)));
        }
        const res = Engine.payManualChunk(this.state, amt, this.h);
        if (!res.ok) return this.h.addToast(`💳 ${res.reason}`, '#F59E0B');
        window.saveState?.();
        this.h.addToast(
          res.remaining === 0
            ? `✅ Paid in full ($${res.paid.toLocaleString()})! +12 to +16 pts locks in at Sunday Bill Day close!`
            : `💳 Paid $${res.paid.toLocaleString()} chunk ($${res.remaining.toLocaleString()} left before Sunday Bill Day).`,
          '#10B981'
        );
        this.openPhone('bank_cards');
      };

      window.bankTogglePayMethod = (method) => {
        if (method === 'CARD' && !activeCard) {
          return this.h.addToast('💳 Apply for a Credit Card in Offers first!', '#F59E0B');
        }
        this.state.preferredPaymentMethod = method;
        window.saveState?.();
        this.h.addToast(
          method === 'CARD'
            ? `💳 Default Checkout set to <strong>${activeCard.name}</strong> (${Math.round(activeCard.baseCashback * 100)}% Cashback)!`
            : '💵 Default Checkout set to <strong>Wallet Cash</strong>!',
          '#10B981'
        );
        this.openPhone('bank');
      };

      const bankHeader = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:10px; flex-wrap:wrap;">
          <button onclick="window.phone202.setGpsPin('plaza')" style="padding:6px 10px; border-radius:10px; background:#064e3b; border:1.5px solid #34D399; color:#FFFBEB; font-weight:900; font-size:10px; cursor:pointer;">🧭 Drive / Walk Here</button>
          <button onclick="window.bankTogglePayMethod('${this.state.preferredPaymentMethod === 'CARD' ? 'CASH' : 'CARD'}')" style="padding:6px 10px; border-radius:10px; background:${this.state.preferredPaymentMethod === 'CARD' ? '#92400e' : '#1e293b'}; border:1.5px solid #FBBF24; color:#FFFBEB; font-weight:900; font-size:10px; cursor:pointer;">
            ${this.state.preferredPaymentMethod === 'CARD' ? '💳 PAY MODE: CARD' : '💵 PAY MODE: CASH'}
          </button>
          <span style="font-size:11px; font-weight:900; color:${rating.color};">SCORE: ${bank.creditScore}</span>
        </div>
        <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:5px; margin-bottom:10px;">
          <button onclick="window.phone202.openPhone('bank')" style="padding:8px 3px; border-radius:12px; background:${tab === 'ACCOUNTS' ? '#059669' : '#1c0c14'}; border:1.5px solid #34D399; color:#FFFBEB; font-weight:900; font-size:9.5px; cursor:pointer;">💰 ACCOUNTS</button>
          <button onclick="window.phone202.openPhone('bank_cards')" style="padding:8px 3px; border-radius:12px; background:${tab === 'CARDS' ? '#92400e' : '#1c0c14'}; border:1.5px solid #FBBF24; color:#FFFBEB; font-weight:900; font-size:9.5px; cursor:pointer;">💳 MY CARDS</button>
          <button onclick="window.phone202.openPhone('bank_offers')" style="padding:8px 3px; border-radius:12px; background:${tab === 'OFFERS' ? '#881337' : '#1c0c14'}; border:1.5px solid #FF2A6D; color:#FFFBEB; font-weight:900; font-size:9.5px; cursor:pointer;">✨ OFFERS</button>
          <button onclick="window.phone202.openPhone('bank_terms')" style="padding:8px 3px; border-radius:12px; background:${tab === 'TERMS' ? '#1d4ed8' : '#1c0c14'}; border:1.5px solid #38BDF8; color:#FFFBEB; font-weight:900; font-size:9.5px; cursor:pointer;">📜 TERMS</button>
        </div>`;

      let tabHtml = '';
      const renderCardArt = (card) => {
        const palettes = [
          { bg: 'linear-gradient(135deg,#064e3b 0%,#0f172a 100%)', border: '#34D399', accent: '#A7F3D0', tag: 'STARTER' },
          { bg: 'linear-gradient(135deg,#334155 0%,#0f172a 100%)', border: '#94A3B8', accent: '#E2E8F0', tag: 'SILVER' },
          { bg: 'linear-gradient(135deg,#92400e 0%,#2b0d17 100%)', border: '#FBBF24', accent: '#FDE68A', tag: '24K GOLD' },
          { bg: 'linear-gradient(135deg,#1e3a8a 0%,#2b0d17 100%)', border: '#38BDF8', accent: '#BAE6FD', tag: 'PLATINUM' },
          { bg: 'linear-gradient(135deg,#18181B 0%,#4c0519 100%)', border: '#FF2A6D', accent: '#FBBF24', tag: 'FOUNDERS BLACK' }
        ];
        const p = palettes[Math.min(4, Math.max(0, (card.tier || 1) - 1))];
        return `
          <div style="background:${p.bg}; border:2px solid ${p.border}; border-radius:14px; padding:12px 14px; text-align:left; box-shadow:0 8px 18px rgba(0,0,0,0.55); margin-bottom:10px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:9px; font-weight:900; letter-spacing:0.14em; color:${p.accent};">TWOOH TWO CENTRAL • ${p.tag}</span>
              <span style="font-size:10px; font-weight:900; color:#FBBF24;">${Math.round((card.baseCashback || 0.01) * 100)}% CB</span>
            </div>
            <div style="display:flex; align-items:center; gap:10px; margin:10px 0 8px;">
              <div style="width:28px; height:20px; border-radius:4px; background:linear-gradient(135deg,#fde68a,#d97706); border:1px solid #fef3c7;"></div>
              <span style="font-size:12px; letter-spacing:0.18em; color:rgba(255,255,255,0.75); font-weight:800;">•••• •••• •••• 202${card.tier || 1}</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:flex-end;">
              <div style="font-size:13.5px; font-weight:900; color:#FFFBEB;">${card.name}</div>
              <div style="font-size:10px; font-weight:900; color:${p.accent};">LIMIT $${(card.baseLimit || 0).toLocaleString()}</div>
            </div>
          </div>`;
      };

      if (tab === 'CARDS') {
        if (!activeCard) {
          tabHtml = `
            <div style="background:rgba(15,23,42,0.88); border:2px dashed #FBBF24; border-radius:16px; padding:22px 14px; text-align:center;">
              <div style="font-size:34px; margin-bottom:6px;">💳</div>
              <div style="font-size:14px; font-weight:900; color:#FBBF24;">NO OWNED CREDIT CARDS</div>
              <div style="font-size:11px; color:#E7CBA9; margin:6px 0 14px;">Build your credit score (300–850) and unlock up to $1,000,000 credit limits across District #202.</div>
              <button class="btn active" style="padding:10px 20px; font-size:11.5px; font-weight:900; background:#b45309; border-color:#FBBF24;" onclick="window.phone202.openPhone('bank_offers')">
                ✨ APPLY NOW (VIEW OFFERS)
              </button>
            </div>`;
        } else {
          const limit = Engine.getEffectiveCreditLimit(this.state);
          const avail = Math.max(0, limit - (bank.statementBalance || 0));
          const msLeft = Math.max(0, (bank.cycleDueAt || Date.now()) - Date.now());
          const daysLeft = Math.floor(msLeft / 86400000);
          const hrsLeft = Math.floor((msLeft % 86400000) / 3600000);
          const dueLabel = isBillDay ? `BILL DAY TODAY (${hrsLeft}h left)` : `SUNDAY (${daysLeft}d ${hrsLeft}h)`;
          const spendReq = activeCard.minWeeklySpend || 500;
          const spendMet = (bank.weeklySpendTotal || 0) >= spendReq;

          tabHtml = `
            ${renderCardArt(activeCard)}
            <div style="background:rgba(9,13,22,0.85); border:1px solid ${isBillDay ? '#39FF14' : '#38BDF8'}; border-radius:10px; padding:7px 10px; margin-bottom:8px; display:flex; justify-content:space-between; font-size:10px;">
              <span style="color:#BAE6FD;">📅 Bill Day: <strong>${dueLabel}</strong></span>
              <span style="color:${spendMet ? '#34D399' : '#FBBF24'};">Spend: $${(bank.weeklySpendTotal || 0).toLocaleString()} / $${spendReq.toLocaleString()}</span>
            </div>
            <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; text-align:center; margin-bottom:10px;">
              <div style="background:rgba(9,13,22,0.8); border:1px solid #FB7185; border-radius:10px; padding:7px;">
                <div style="font-size:8.5px; color:#FECDD3;">BALANCE DUE</div>
                <div style="font-size:12px; font-weight:900; color:#FB7185;">$${(bank.statementBalance || 0).toLocaleString()}</div>
              </div>
              <div style="background:rgba(9,13,22,0.8); border:1px solid #34D399; border-radius:10px; padding:7px;">
                <div style="font-size:8.5px; color:#A7F3D0;">AVAILABLE</div>
                <div style="font-size:12px; font-weight:900; color:#34D399;">$${avail.toLocaleString()}</div>
              </div>
              <div style="background:rgba(9,13,22,0.8); border:1px solid #FBBF24; border-radius:10px; padding:7px;">
                <div style="font-size:8.5px; color:#FDE68A;">STREAK</div>
                <div style="font-size:12px; font-weight:900; color:#FBBF24;">${bank.consecutiveOnTimeCount || 0} / ${activeCard.upgradeWeeksReq} WKS</div>
              </div>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:6px;">
              <button class="btn active" style="padding:8px 4px; font-size:10px; font-weight:900; background:#059669; border-color:#34D399;" onclick="window.bankManualPay('FULL')">
                💵 PAY FULL
              </button>
              <button class="btn" style="padding:8px 4px; font-size:10px; font-weight:900; border-color:#38BDF8; color:#BAE6FD;" onclick="window.bankManualPay('CHUNK')">
                ✂️ PAY CHUNK
              </button>
              <button class="btn" style="padding:8px 4px; font-size:10px; font-weight:900; border-color:#FBBF24; color:#FDE68A;" onclick="window.phone202.redeemBankCashback()">
                🎁 $${(bank.cashbackPool || 0).toFixed(2)} CB
              </button>
            </div>`;
        }
      } else if (tab === 'OFFERS') {
        const cardsList = (window.CREDIT_CARD_TIERS || []).map((c) => {
          const check = Engine.checkCardEligibility(this.state, c.id);
          const isOwned = activeCard?.id === c.id;
          const aprPct = ((c.apr || 0.24) * 100).toFixed(1);
          const prevTier = (window.CREDIT_CARD_TIERS || []).find((t) => t.tier === c.tier - 1);
          return `
            <div style="background:rgba(15,23,42,0.9); border:2px solid ${isOwned ? '#39FF14' : (check.eligible ? '#FBBF24' : '#334155')}; border-radius:16px; padding:12px; margin-bottom:12px;">
              ${renderCardArt(c)}
              <ul style="margin:0 0 10px 0; padding-left:18px; font-size:11px; line-height:1.6; color:#FFFBEB; text-align:left;">
                <li><strong>Perks:</strong> ${c.perkSummary}</li>
                <li><strong>APR &amp; Cycle:</strong> ${aprPct}% APR • Sunday Bill Day Auto-Pay</li>
                <li><strong>Min Weekly Spend for Full Boost:</strong> $${c.minWeeklySpend.toLocaleString()}/wk</li>
                <li><strong>Credit Score Req:</strong> ${c.minScore}+ (${bank.creditScore >= c.minScore ? '<span style="color:#34D399;">✓ Met</span>' : `<span style="color:#FCA5A5;">Need ${c.minScore}</span>`})</li>
                <li><strong>Verified Income Req:</strong> $${(c.minEarnedTotal || 5000).toLocaleString()} total${c.minWeeklyEarned > 0 ? ` • $${c.minWeeklyEarned.toLocaleString()}/wk` : ''}</li>
                ${c.tier > 1 ? `<li><strong>Tier Upgrade Req:</strong> ${prevTier?.upgradeWeeksReq || 2} consecutive on-time weeks on ${prevTier?.name}</li>` : ''}
                ${c.minSavings > 0 ? `<li><strong>Min Savings:</strong> $${c.minSavings.toLocaleString()}</li>` : ''}
                ${c.minTradeLevel > 0 ? `<li><strong>Skill Req:</strong> Trade Level ${c.minTradeLevel}+</li>` : ''}
                <li><strong>Refundable Security Deposit:</strong> $${check.requiredDeposit.toLocaleString()}</li>
              </ul>
              <button class="btn active" style="width:100%; padding:9px; font-size:11px; font-weight:900; background:${isOwned ? '#065f46' : '#b45309'}; border-color:#FBBF24;" ${isOwned ? 'disabled' : ''} onclick="window.phone202.applyCreditCard('${c.id}')">
                ${isOwned ? '✓ CURRENT ACTIVE CARD' : `APPLY FOR ${c.name.toUpperCase()}`}
              </button>
            </div>`;
        }).join('');
        tabHtml = `<div style="max-height:54vh; overflow-y:auto; padding-right:2px;">${cardsList}</div>`;
      } else if (tab === 'TERMS') {
        const activeApr = activeCard ? `${((activeCard.apr || 0.24) * 100).toFixed(1)}% APR` : '14.9% – 24.9% APR by Tier';
        tabHtml = `
          <div style="max-height:54vh; overflow-y:auto; padding-right:2px; font-size:11px; line-height:1.55; text-align:left;">
            <div style="background:rgba(15,23,42,0.9); border:1.5px solid #38BDF8; border-radius:14px; padding:10px; margin-bottom:8px;">
              <div style="font-weight:900; color:#38BDF8; margin-bottom:4px;">📅 SUNDAY BILL DAY, AUTO-PAY &amp; INTEREST</div>
              <ul style="margin:0; padding-left:16px; color:#E2E8F0;">
                <li><strong>Central Bill Day:</strong> Every <strong>Sunday (24h window)</strong> — all balances settle Sunday 11:59 PM</li>
                <li><strong>Manual Chunks:</strong> Pay chunks or full balance once every 24h (zero late fees)</li>
                <li><strong>Auto-Pay Waterfall:</strong> Drafts <strong>Checking → Wallet → 2% Savings</strong> automatically on Sunday night</li>
                <li><strong>Card Interest Rate:</strong> ${activeApr} • <strong>Savings Yield:</strong> 2.0%/day (7-day cap)</li>
              </ul>
            </div>
            <div style="background:rgba(6,78,59,0.55); border:1.5px solid #34D399; border-radius:14px; padding:10px; margin-bottom:8px;">
              <div style="font-weight:900; color:#34D399; margin-bottom:4px;">📈 HOW CREDIT SCORE POINTS ARE GAINED (CYCLE CLOSE)</div>
              <ul style="margin:0; padding-left:16px; color:#ECFDF5;">
                <li><strong>Manual Full Payoff (Before/During Sunday Bill Day):</strong> +12 to +16 pts (+4 pt Manual Bonus included)</li>
                <li><strong>Auto-Pay Settlement (Sunday Night):</strong> +8 to +12 pts</li>
                <li><strong>Low Utilization (&le;30% of Limit):</strong> +4 pt bonus included above</li>
                <li><strong>Partial Spend (&lt;10% of Limit):</strong> +3 to +4 pts • <strong>$0 Balance Week:</strong> +1 pt</li>
              </ul>
            </div>
            <div style="background:rgba(127,29,29,0.55); border:1.5px solid #FB7185; border-radius:14px; padding:10px;">
              <div style="font-weight:900; color:#FDA4AF; margin-bottom:4px;">📉 LATE FEE LADDER &amp; SCORE PENALTIES</div>
              <ul style="margin:0; padding-left:16px; color:#FFE4E6;">
                <li><strong>Week 1 Missed (Auto-Pay Short):</strong> -12 pts + <strong>$250 Late Fee</strong></li>
                <li><strong>Week 2 Missed:</strong> -20 pts + <strong>$500 Late Fee</strong> + Card Frozen</li>
                <li><strong>Week 3 Missed:</strong> -25 pts + <strong>$1,000 Late Fee</strong> (Final Warning)</li>
                <li><strong>Week 4 Missed (Charge-Off):</strong> -35 pts + Card Closed, Deposit Seized &amp; Collections Lockout</li>
                <li><strong>Hard Inquiry (Applying):</strong> -3 pts (-6 pts if 3+ in 7 days) • <strong>&gt;70% Utilization:</strong> -5 pts</li>
              </ul>
            </div>
          </div>`;
      } else {
        tabHtml = `
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:7px; text-align:center; margin-bottom:10px;">
            <div style="background:#090d16; border:1.5px solid #34D399; border-radius:12px; padding:8px;">
              <div style="font-size:9px; color:#A7F3D0;">💵 WALLET</div>
              <div style="font-size:12.5px; font-weight:900; color:#34D399;">$${(this.state.cash || 0).toLocaleString()}</div>
            </div>
            <div style="background:#090d16; border:1.5px solid #38BDF8; border-radius:12px; padding:8px;">
              <div style="font-size:9px; color:#BAE6FD;">🏦 CHECKING</div>
              <div style="font-size:12.5px; font-weight:900; color:#38BDF8;">$${(bank.checking || 0).toLocaleString()}</div>
            </div>
            <div style="background:#090d16; border:1.5px solid #FBBF24; border-radius:12px; padding:8px;">
              <div style="font-size:9px; color:#FDE68A;">💎 SAVINGS (2%/d)</div>
              <div style="font-size:12.5px; font-weight:900; color:#FBBF24;">$${(bank.savings || 0).toLocaleString()}</div>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:7px; margin-bottom:8px;">
            <button class="btn" style="padding:8px 4px; font-size:10px; font-weight:900; border-color:#38BDF8;" onclick="window.bankQuickTransfer('WALLET_TO_CHECKING')">➕ Deposit Checking</button>
            <button class="btn" style="padding:8px 4px; font-size:10px; font-weight:900; border-color:#38BDF8;" onclick="window.bankQuickTransfer('CHECKING_TO_WALLET')">➖ Withdraw Checking</button>
            <button class="btn" style="padding:8px 4px; font-size:10px; font-weight:900; border-color:#FBBF24;" onclick="window.bankQuickTransfer('WALLET_TO_SAVINGS')">➕ Deposit Savings</button>
            <button class="btn" style="padding:8px 4px; font-size:10px; font-weight:900; border-color:#FBBF24;" onclick="window.bankQuickTransfer('SAVINGS_TO_WALLET')">➖ Withdraw Savings</button>
          </div>

          <button class="btn active" style="width:100%; padding:9px; font-size:10.5px; font-weight:900; background:#059669; border-color:#39FF14;" onclick="window.bankClaimInterest()">
            ✨ CLAIM 2%/DAY INTEREST (${pendingInt.days}/7 DAYS • +$${pendingInt.amount.toLocaleString()})
          </button>`;
      }

      return this.h.openModal('🏦 Twooh Two Central Bank', topBar + `
        <div style="background:radial-gradient(circle at 50% 18%, #064e3b 0%, #2b0d17 78%); border:2px solid #FBBF24; border-radius:18px; padding:12px; color:#FFFBEB;">
          ${bankHeader}
          ${tabHtml}
        </div>
      `);
    }



    if (app === 'garage') {
           const CARS = [
        { id: 'pack_compact',   name: '2-Door City Compact',            type: 'COUPE',  price: 9500,   speed: 112, color: '#FFFFFF', accent: '#9CA3AF' },
        { id: 'pack_hatchback', name: '5-Door Street Hatchback',        type: 'COUPE',  price: 11500,  speed: 118, color: '#2563EB', accent: '#9CA3AF' },
        { id: 'dirtbike_202',   name: '250cc Trail Dirtbike (Tier 2)',  type: 'BIKE',   price: 12500,  speed: 120, color: '#16A34A', accent: '#EAB308' },
        { id: 'atv_quad',       name: '4x4 Sport Quad ATV (Tier 2)',    type: 'ATV',    price: 14000,  speed: 115, color: '#EA580C', accent: '#0F1117' },
        { id: 'pack_sedan',     name: '4-Door Midsize Sedan',           type: 'MUSCLE', price: 16500,  speed: 128, color: '#9CA3AF', accent: '#FFFFFF' },
        { id: 'pack_wagon',     name: '5-Door Touring Wagon',           type: 'SUV',    price: 17500,  speed: 125, color: '#1E3A8A', accent: '#9CA3AF' },
        { id: 'impala_96',      name: '1996 Bravado Interceptor V8',    type: 'MUSCLE', price: 18500,  speed: 135, color: '#1E3A8A', accent: '#FFFFFF' },
        { id: 'pack_minivan',   name: 'Family Passenger Minivan',       type: 'SUV',    price: 21000,  speed: 120, color: '#F4F6F9', accent: '#9CA3AF' },
        { id: 'pack_pickup',    name: 'Crew Cab Utility Pickup',        type: 'SUV',    price: 28500,  speed: 136, color: '#DC2626', accent: '#0F1117' },
        { id: 'pack_offroad',   name: '4x4 Trail Offroad SUV',        type: 'SUV',    price: 34000,  speed: 140, color: '#16A34A', accent: '#0F1117' },
        { id: 'pack_coupe',     name: '2-Door Sport Coupe',             type: 'COUPE',  price: 39500,  speed: 152, color: '#EAB308', accent: '#0F1117' },
        { id: 'cl55_98',        name: '1998 Stuttgart V8 Grand Coupe',  type: 'COUPE',  price: 42000,  speed: 168, color: '#F4F6F9', accent: '#9CA3AF' },
        { id: 'pack_sport',     name: 'Twin-Turbo Street Supercar',     type: 'SUPER',  price: 58000,  speed: 176, color: '#EA580C', accent: '#0F1117' },
        { id: 'rx7_fd',         name: '1995 Apex Twin-Rotary FD',       type: 'COUPE',  price: 68000,  speed: 180, color: '#DC2626', accent: '#EAB308' },
        { id: 'esprit_96',      name: '1996 Sterling Mid-Engine V8',    type: 'SUPER',  price: 115000, speed: 198, color: '#EAB308', accent: '#0F1117' },
        { id: 'audi_ttrs',      name: '2010 Quattro-5 RS Turbo',        type: 'SUPER',  price: 132000, speed: 205, color: '#7C3AED', accent: '#FFFFFF' },
        { id: 'lexus_gx550',    name: '2023 Monarch GX-550 Hybrid 4x4', type: 'SUV',    price: 185000, speed: 148, color: '#1E222B', accent: '#9CA3AF' }
      ];
      if (!Array.isArray(this.state.ownedVehicles)) this.state.ownedVehicles = [];

      const renderMiniCarSvg = (type, hex, trim) => {
        if (type === 'SUV') {
          return `<svg viewBox="0 0 160 80" style="width:100%; height:68px; display:block;"><rect x="22" y="28" width="112" height="32" rx="7" fill="${hex}" stroke="${trim}" stroke-width="2.5"/><rect x="38" y="14" width="74" height="18" rx="4" fill="#0f172a"/><circle cx="46" cy="60" r="11" fill="#090b10" stroke="${trim}" stroke-width="2.5"/><circle cx="114" cy="60" r="11" fill="#090b10" stroke="${trim}" stroke-width="2.5"/></svg>`;
        }
        if (type === 'BIKE' || type === 'ATV') {
          return `<svg viewBox="0 0 160 80" style="width:100%; height:68px; display:block;"><path d="M40,56 L66,30 L102,30 L122,56" fill="none" stroke="${hex}" stroke-width="6" stroke-linecap="round"/><rect x="58" y="24" width="38" height="10" rx="4" fill="${trim}"/><circle cx="40" cy="56" r="14" fill="#090b10" stroke="${trim}" stroke-width="3"/><circle cx="122" cy="56" r="14" fill="#090b10" stroke="${trim}" stroke-width="3"/></svg>`;
        }
        if (type === 'SUPER') {
          return `<svg viewBox="0 0 160 80" style="width:100%; height:68px; display:block;"><path d="M18,56 L28,38 L68,26 L112,30 L144,46 L138,56 Z" fill="${hex}" stroke="${trim}" stroke-width="2.5"/><path d="M62,28 L102,31 L92,40 L56,40 Z" fill="#090d16"/><circle cx="46" cy="58" r="11" fill="#090b10" stroke="${trim}" stroke-width="2.5"/><circle cx="116" cy="58" r="11" fill="#090b10" stroke="${trim}" stroke-width="2.5"/></svg>`;
        }
        return `<svg viewBox="0 0 160 80" style="width:100%; height:68px; display:block;"><path d="M22,56 L26,38 L58,24 L102,24 L122,38 L140,44 L136,56 Z" fill="${hex}" stroke="${trim}" stroke-width="2.5"/><rect x="60" y="28" width="40" height="11" rx="3" fill="#090d16"/><circle cx="46" cy="58" r="11" fill="#090b10" stroke="${trim}" stroke-width="2.5"/><circle cx="114" cy="58" r="11" fill="#090b10" stroke="${trim}" stroke-width="2.5"/></svg>`;
      };

          const basicPaints = window.DEALERSHIP_BASIC_PAINTS || [
        { id: 'obsidian_black', name: 'Obsidian Black', hex: '#0F1117' },
        { id: 'pure_white',     name: 'Pure White',     hex: '#FFFFFF' },
        { id: 'silver_alloy',   name: 'Silver Alloy',   hex: '#9CA3AF' },
        { id: 'crimson_red',    name: 'Crimson Red',    hex: '#DC2626' },
        { id: 'cobalt_blue',    name: 'Cobalt Blue',    hex: '#2563EB' },
        { id: 'emerald_green',  name: 'Emerald Green',  hex: '#16A34A' },
        { id: 'solar_yellow',   name: 'Solar Yellow',   hex: '#EAB308' },
        { id: 'sunset_orange',  name: 'Sunset Orange',  hex: '#EA580C' },
        { id: 'midnight_navy',  name: 'Midnight Navy',  hex: '#1E3A8A' },
        { id: 'royal_purple',   name: 'Royal Purple',   hex: '#7C3AED' },
        { id: 'matte_stealth',  name: 'Matte Stealth',  hex: '#1E222B' },
        { id: 'pearl_gloss',    name: 'Pearl Gloss',    hex: '#F4F6F9' }
      ];
      if (!this.state._factoryPaintId) this.state._factoryPaintId = basicPaints[0].id;

      window.autoShopPickFactoryPaint = (paintId) => {
        this.state._factoryPaintId = paintId;
        this.openPhone('garage');
      };

      window.autoShopAction = (carId, price, name) => {
        const owned = this.state.ownedVehicles.includes(carId);
        if (!owned) {
          if ((this.state.cash || 0) < price) {
            return this.h.addToast(`❌ Need $${price.toLocaleString()} to buy ${name}.`, '#EF4444');
          }
          this.state.cash -= price;
          this.state.ownedVehicles.push(carId);

          // New dealership purchases ONLY receive the selected Common factory color!
          const chosenBasic = basicPaints.find((p) => p.id === this.state._factoryPaintId) || basicPaints[0];
          this.state.vehicleMods = this.state.vehicleMods || {};
          this.state.vehicleMods[carId] = { ...(this.state.vehicleMods[carId] || {}), paintId: chosenBasic.id };

          window.saveState?.();
          this.h.logTx?.(`Purchased ${name} (${chosenBasic.name})`, -price);
          this.h.addToast(`🚘 Purchased <strong>${name}</strong> in <strong>${chosenBasic.name}</strong>! Visit Chop-Shop for Rare/Epic/Legendary paints.`, '#10B981');
        }

        if (window._playerActiveCar && window.scene) {
          window.scene.remove(window._playerActiveCar);
          window._playerActiveCar = null;
        }
        this.h.closeModal?.();
        if (window.vehicleMgr?.spawnVehicleById) {
          window.vehicleMgr.spawnVehicleById(carId);
        }
      };

      window.autoShopLocateCar = () => {
        const lv = window.vehicleMgr?.activeMesh?.position;
        if (!lv) return this.h.addToast('⚠️ No car spawned right now — tap Spawn Ride below!', '#F59E0B');
        this.state.activeGpsPin = { id: 'my_car', name: '📍 My Parked Car', x: Math.round(lv.x), z: Math.round(lv.z), color: '#38BDF8' };
        this.h.addToast(`📍 GPS locked onto your car (${Math.round(lv.x)}, ${Math.round(lv.z)})!`, '#38BDF8');
      };

      const selectedFactory = basicPaints.find((p) => p.id === this.state._factoryPaintId) || basicPaints[0];
      const factorySwatchRow = `
        <div style="background:#171926; border:1px solid #334155; border-radius:12px; padding:8px; margin-bottom:10px; text-align:left;">
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:10px; margin-bottom:6px;">
            <span style="color:#A8C8FF; font-weight:900;">🎨 LOT FACTORY COLOR (COMMON ONLY): <strong style="color:#FFFBEB;">${selectedFactory.name}</strong></span>
            <span style="color:#FBBF24; font-weight:800;">🔒 Rare+ at Chop-Shop</span>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            ${basicPaints.map((p) => `
              <button onclick="window.autoShopPickFactoryPaint('${p.id}')" title="${p.name}"
                style="width:22px; height:22px; border-radius:999px; background:${p.hex}; cursor:pointer; border:${p.id === selectedFactory.id ? '2.5px solid #38BDF8' : '1.5px solid rgba(255,255,255,0.35)'}; transform:${p.id === selectedFactory.id ? 'scale(1.18)' : 'scale(1)'};">
              </button>
            `).join('')}
          </div>
        </div>`;

      const carBoxes = factorySwatchRow + CARS.map((c) => {
        const owned = this.state.ownedVehicles.includes(c.id);
        const modPaintId = this.state.vehicleMods?.[c.id]?.paintId;
        const modPaint = (window.CHOP_SHOP_PAINTS || basicPaints).find((p) => p.id === modPaintId);
        const displayHex = owned && modPaint ? modPaint.hex : selectedFactory.hex;
        const spdTen = Math.max(1, Math.min(10, Math.round(c.speed / 21)));
        return `
          <div style="background:linear-gradient(170deg,#1e1b2e 0%,#0f101a 100%); border:2px solid ${owned ? '#10B981' : '#ea580c'}; border-radius:14px; padding:10px; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div style="display:flex; justify-content:space-between; font-size:9px; font-weight:900; margin-bottom:2px;">
                <span style="color:${owned ? '#10B981' : '#FDBA74'};">${owned ? '★ OWNED' : c.type}</span>
                <span style="color:#38BDF8;">⚡ ${spdTen}/10</span>
              </div>
              ${renderMiniCarSvg(c.type, displayHex, c.accent)}
              <div style="font-size:11.5px; font-weight:900; color:#FFFBEB; margin-top:2px;">${c.name}</div>
              <div style="font-size:10.5px; font-weight:800; color:${owned ? '#34D399' : '#FBBF24'}; margin-top:2px;">
                ${owned ? (modPaint ? `🎨 ${modPaint.name}` : 'READY IN GARAGE') : `$${c.price.toLocaleString()}`}
              </div>
            </div>
            <button class="btn active" style="width:100%; margin-top:8px; padding:7px; font-size:10.5px; font-weight:900; background:${owned ? '#059669' : '#ea580c'};" onclick="window.autoShopAction('${c.id}', ${c.price}, '${c.name.replace(/'/g, "\\'")}')">
              ${owned ? '🚘 SPAWN RIDE' : '🛒 BUY & SPAWN'}
            </button>
          </div>`;
      }).join('');

      return this._launchWithBackButton(() => this.h.openModal('🔧 Gridlock Auto & Garage', `
        <div style="background:#0d0e17; border:2px solid #ea580c; border-radius:18px; padding:12px; color:#FFFBEB;">
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin-bottom:12px; text-align:center;">
            <div style="background:#171926; border:1.5px solid #10B981; border-radius:14px; padding:10px; display:flex; flex-direction:column; justify-content:center; align-items:center;">
              <span style="font-size:20px;">💰</span>
              <span style="font-size:9.5px; color:#A7F3D0; font-weight:800;">WALLET</span>
              <span style="font-size:12px; font-weight:900; color:#34D399;">$${(this.state.cash || 0).toLocaleString()}</span>
            </div>

            <button onclick="window.autoShopLocateCar()" style="background:#171926; border:1.5px solid #38BDF8; border-radius:14px; padding:10px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; justify-content:center; align-items:center;">
              <span style="font-size:20px;">📍</span>
              <span style="font-size:10px; font-weight:900; color:#38BDF8;">LOCATE CAR</span>
              <span style="font-size:9px; color:#BAE6FD;">Ping GPS</span>
            </button>

            <button onclick="window.vehicleMgr?.openChopShopModal?.()" style="background:#171926; border:1.5px solid #F59E0B; border-radius:14px; padding:10px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; justify-content:center; align-items:center;">
              <span style="font-size:20px;">🛠️</span>
              <span style="font-size:10px; font-weight:900; color:#FBBF24;">CHOP-SHOP</span>
              <span style="font-size:9px; color:#FDE68A;">Street Mods</span>
            </button>
          </div>

          <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:10px; max-height:62vh; overflow-y:auto; padding-right:2px;">
            ${carBoxes}
          </div>
        </div>
      `), 'drawer');
    

    }
              if (app === 'housing')  return this._launchWithBackButton(() => window.residenceMgr?.openRealtyHub?.(), 'drawer');
    if (app === 'wardrobe') return this._launchWithBackButton(() => window.wardrobeUI?.openWardrobeHub?.(), 'drawer');
    
    if (app === 'pets')     return this._launchWithBackButton(() => window.petShop?.openPetShop?.(), 'drawer');





    if (app === 'casino') return this._launchWithBackButton(() => window.casinoUI?.openHotelLobby?.(0), 'drawer');
 if (app === 'motorDistrict') return this._launchWithBackButton(() => window.motorDistrictUI?.openArenaHub?.('MENU'), 'drawer');


        if (app === 'flex') {
      const flexBanner = this._renderAppArtBanner('linear-gradient(135deg,#db2777,#701a75)', '📸 🔥 ✨', 'DISTRICT FLEX FEED', 'Outfits • Exotic Rides • Penthouse Drops', '#f472b6');
      window.socialApp?.openSocialApp?.();
      const body = document.getElementById('modal-body');
      if (body) body.insertAdjacentHTML('afterbegin', flexBanner);
      return;
    }


    if (app === 'contacts') {
      const homeTopBar = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; padding-bottom:6px; border-bottom:1px solid #1e293b;">
          <button class="btn active" style="padding:3px 9px;" onclick="phone202.openPhone('home')">← Home</button>
          <span class="cyan" style="font-size:11.5px;">📇 District Contacts</span>
          <span style="font-size:11px; color:#10B981;">${onlineFriends} Online</span>
        </div>
      `;
      const cards = (this.state.friendsList || []).map((f) => `
        <div class="card" style="padding:9px;">
          <h4>${f.online ? '🟢' : '⚪'} ${f.name} ${f.nickname ? `("${f.nickname}")` : ''}</h4>
          <p style="font-size:11px; color:#94a3b8;">📍 ${f.zone}</p>
          <div style="display:flex; gap:6px; margin-top:6px;">
            <button class="btn active" onclick="phone202.openTextThread('${f.id}')">💬 Chat</button>
            <button class="btn" onclick="phone202.routeToFriend('${f.id}')">📍 Meet Up</button>
          </div>
        </div>
      `).join('');
      return this.h.openModal('📇 Contacts', homeTopBar + `<div class="grid-2">${cards}</div>`);
    }

    if (app === 'gps') {
      const pPos = this.avatarMgr?.playerRoot?.position || { x: 0, z: -48 };
      const mapSize = 240;
      const toPx = (val) => Math.max(10, Math.min(mapSize - 10, ((val + 220) / 440) * mapSize));
      const px = toPx(pPos.x);
      const pz = toPx(pPos.z);

      const pinDots = DISTRICT_GPS_PINS.map((pin) => {
        const lx = toPx(pin.x);
        const lz = toPx(pin.z);
        const isActive = this.activePin?.id === pin.id;
        return `
          <div title="${pin.name}" onclick="phone202.setGpsPin('${pin.id}'); phone202.openPhone('gps');"
               style="position:absolute; left:${lx - 5}px; top:${lz - 5}px; width:10px; height:10px; border-radius:50%; background:${isActive ? '#F59E0B' : '#38BDF8'}; border:1.5px solid #090d16; cursor:pointer;"></div>
        `;
      }).join('');

      const pinsList = DISTRICT_GPS_PINS.map((p) => {
        const isActive = this.activePin?.id === p.id;
        return `
          <div class="card" style="padding:7px 9px; border-color:${isActive ? '#F59E0B' : '#334155'};" onclick="phone202.setGpsPin('${p.id}'); phone202.openPhone('gps');">
            <h4 style="font-size:11.5px;">${isActive ? '🎯' : '📍'} ${p.name}</h4>
            <p style="font-size:10px; color:${isActive ? '#F59E0B' : '#38BDF8'};">${isActive ? 'Active Radar Target' : 'Tap to set Waypoint'}</p>
          </div>
        `;
      }).join('');

      return this.h.openModal('📍 District GPS & Live Minimap', topBar + `
        <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:flex-start;">
          <div style="position:relative; width:${mapSize}px; height:${mapSize}px; margin:0 auto; background:#0f172a; border:2px solid #38BDF8; border-radius:14px; overflow:hidden; flex-shrink:0;">
            <div style="position:absolute; left:0; top:0; bottom:0; width:18px; background:#0284c7; opacity:0.65;"></div>
            <div style="position:absolute; left:50%; top:0; bottom:0; width:4px; background:#334155; transform:translateX(-50%);"></div>
            <div style="position:absolute; top:50%; left:0; right:0; height:4px; background:#334155; transform:translateY(-50%);"></div>
            <span style="position:absolute; left:24px; top:8px; font-size:9px; color:#64748b; font-weight:700;">NW</span>
            <span style="position:absolute; right:10px; top:8px; font-size:9px; color:#64748b; font-weight:700;">NE</span>
            <span style="position:absolute; left:24px; bottom:8px; font-size:9px; color:#64748b; font-weight:700;">SW</span>
            <span style="position:absolute; right:10px; bottom:8px; font-size:9px; color:#64748b; font-weight:700;">SE</span>
            ${pinDots}
            <div title="You" style="position:absolute; left:${px - 6}px; top:${pz - 6}px; width:12px; height:12px; border-radius:50%; background:#10B981; border:2px solid #ffffff; box-shadow:0 0 8px #10B981;"></div>
          </div>
          <div style="flex:1; min-width:240px;">
            <div style="font-size:10.5px; color:#94a3b8; margin-bottom:6px;">
              🟢 You (${Math.round(pPos.x)}, ${Math.round(pPos.z)}) • 🔵 Landmarks • 🟠 Active Pin
            </div>
            <div class="grid-2" style="max-height:215px; overflow-y:auto;">${pinsList}</div>
          </div>
        </div>
      `);
    }
    if (app === 'skills' || app.startsWith('skills_')) {
      const recordsBanner = this._renderAppArtBanner('linear-gradient(135deg,#7c3aed,#311042)', '📊 🏆 👑', 'CITIZEN #202 RECORDS & SKILLS', 'Swagger Level • Trades • Trophies', '#c084fc');

      const tab = app === 'skills' ? 'MAIN' : app.replace('skills_', '').toUpperCase();
      const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

      const ALL_TRADES = [
        'carpentry', 'electrical', 'plumbing', 'hvac', 'welding', 'masonry',
        'auto_mechanic', 'landscaping', 'commercial_driving', 'line_work',
        'culinary_prep', 'sanitation_logistics'
      ];

      this.state.chosenJobSpecialty = this.state.chosenJobSpecialty || 'carpentry';
      if (this.state.sideTradeSkill === undefined) this.state.sideTradeSkill = null;
      this.state.lastTradeSwitchMs = this.state.lastTradeSwitchMs || 0;

      const getNextLevelProgress = (skillKey) => {
        const totalXp = (this.state.skills && this.state.skills[skillKey]) || 0;
        const info = window.skillsMgr?.getProgressInfo ? window.skillsMgr.getProgressInfo(skillKey) : null;
        const level = info ? info.level : Math.min(100, Math.floor(Math.sqrt(totalXp / 10)) + 1);
        if (level >= 100) return { level: 100, curIntoLv: 0, neededForNext: 0, pct: 100, maxed: true };
        const prevFloor = Math.pow(level - 1, 2) * 10;
        const nextFloor = Math.pow(level, 2) * 10;
        const curIntoLv = Math.max(0, totalXp - prevFloor);
        const neededForNext = Math.max(100, nextFloor - prevFloor);
        const pct = Math.min(100, Math.round((curIntoLv / neededForNext) * 100));
        return { level, curIntoLv, neededForNext, pct, maxed: false };
      };

      const prettyName = (k) => k.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

      if (app.startsWith('skills_set_side_')) {
        const picked = app.replace('skills_set_side_', '');
        const elapsed = Date.now() - this.state.lastTradeSwitchMs;
        if (this.state.sideTradeSkill && elapsed < WEEK_MS) {
          const daysLeft = Math.ceil((WEEK_MS - elapsed) / (24 * 60 * 60 * 1000));
          this.h.addToast(`⏳ You can switch your Side Trade once per week (${daysLeft}d remaining).`, '#F59E0B');
        } else if (picked !== this.state.chosenJobSpecialty) {
          this.state.sideTradeSkill = picked;
          this.state.lastTradeSwitchMs = Date.now();
          this.h.addToast(`🛠️ Side Trade set to <strong>${prettyName(picked)}</strong>!`, '#10B981');
        }
        return this.openPhone('skills_trades');
      }

      if (app === 'skills_promote_side') {
        const elapsed = Date.now() - this.state.lastTradeSwitchMs;
        if (!this.state.sideTradeSkill) {
          this.h.addToast('Select a Side Trade first before promoting it!', '#F59E0B');
        } else if (elapsed < WEEK_MS) {
          const daysLeft = Math.ceil((WEEK_MS - elapsed) / (24 * 60 * 60 * 1000));
          this.h.addToast(`⏳ Trade career swap is available once per week (${daysLeft}d remaining).`, '#F59E0B');
        } else {
          const oldMain = this.state.chosenJobSpecialty;
          this.state.chosenJobSpecialty = this.state.sideTradeSkill;
          this.state.sideTradeSkill = oldMain;
          this.state.lastTradeSwitchMs = Date.now();
          this.h.addToast(`⭐ Promoted <strong>${prettyName(this.state.chosenJobSpecialty)}</strong> to your Main Specialty!`, '#10B981');
        }
        return this.openPhone('skills_trades');
      }

      const tabBar = `
        <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:10px;">
          <button class="btn ${tab === 'MAIN' ? 'active' : ''}" onclick="phone202.openPhone('skills')">Main Skills (5)</button>
          <button class="btn ${tab === 'TRADES' ? 'active' : ''}" onclick="phone202.openPhone('skills_trades')">🛠️ Trades (2)</button>
          <button class="btn ${tab === 'ZIMU' ? 'active' : ''}" onclick="phone202.openPhone('skills_zimu')">🃏 Zimu TCG</button>
        </div>
      `;

      if (tab === 'MAIN') {
        const stam = getNextLevelProgress('stamina');
        const str = getNextLevelProgress('strength');
        const foc = getNextLevelProgress('focus');
        const cruiseMult = Math.min(2.5, 1 + Math.floor((this.state.cleanDriveSeconds || 0) / 30) * 0.25).toFixed(2);

        const mainSkills = [
          { key: 'driving', label: 'Driving', icon: '🏎️', color: '#38BDF8', desc: `Events & crash-free cruising (${cruiseMult}x XP)` },
          { key: 'athleticism', label: 'Athleticism', icon: '🏀', color: '#10B981', desc: `Stamina Lv.${stam.level} • Strength Lv.${str.level} • Focus Lv.${foc.level}` },
          { key: 'intellect', label: 'Intellect', icon: '🧠', color: '#a855f7', desc: 'Library reading, leveling trades & Zimu strategy' },
          { key: 'swagger', label: 'Swagger', icon: '✨', color: '#F59E0B', desc: 'Spending cash, rare outfits, pets, cars & event wins' },
          { key: 'work', label: 'Work', icon: '💼', color: '#f43f5e', desc: 'Completing trade contracts & community service' }
        ];

        const cards = mainSkills.map((s) => {
          const p = getNextLevelProgress(s.key);
          return `
            <div class="card" style="cursor:default; padding:9px;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong style="font-size:12px;">${s.icon} ${s.label}</strong>
                <span class="emerald" style="font-size:11.5px;">Lv.${p.level}</span>
              </div>
              <p style="font-size:10px; color:#94a3b8; margin-top:2px;">${s.desc}</p>
              <div style="height:5px; background:#090d16; border-radius:4px; margin:6px 0 4px;">
                <div style="width:${p.pct}%; height:100%; background:${s.color};"></div>
              </div>
              <div style="font-size:10px; color:#cbd5e1;">
                ${p.maxed ? 'MAX LEVEL (100)' : `${p.curIntoLv.toLocaleString()} / ${p.neededForNext.toLocaleString()} XP to Lv.${p.level + 1}`}
              </div>
            </div>
          `;
        }).join('');

        return this.h.openModal('📘 Main Skills', topBar + tabBar +recordsBanner + `<div class="grid-2">${cards}</div>`);
      }

      if (tab === 'TRADES') {
        const mainKey = this.state.chosenJobSpecialty;
        const sideKey = this.state.sideTradeSkill;
        const activeList = sideKey ? [mainKey, sideKey] : [mainKey];
        const elapsed = Date.now() - this.state.lastTradeSwitchMs;
        const canSwitch = !sideKey || elapsed >= WEEK_MS;
        const daysLeft = canSwitch ? 0 : Math.ceil((WEEK_MS - elapsed) / (24 * 60 * 60 * 1000));

        const activeCards = activeList.map((k, idx) => {
          const isMain = idx === 0;
          const p = getNextLevelProgress(k);
          return `
            <div class="card" style="cursor:default; border-color:${isMain ? '#F59E0B' : '#38BDF8'};">
              <div style="display:flex; justify-content:space-between;">
                <strong>${isMain ? '⭐ Main Specialty' : '🔧 Side Trade'}: ${prettyName(k)}</strong>
                <span class="emerald">Lv.${p.level}</span>
              </div>
              <div style="height:5px; background:#090d16; border-radius:4px; margin:6px 0 4px;">
                <div style="width:${p.pct}%; height:100%; background:${isMain ? '#F59E0B' : '#38BDF8'};"></div>
              </div>
              <div style="font-size:10px; color:#cbd5e1;">
                ${p.maxed ? 'MAX LEVEL (100)' : `${p.curIntoLv.toLocaleString()} / ${p.neededForNext.toLocaleString()} XP to Lv.${p.level + 1}`}
              </div>
            </div>
          `;
        }).join('');

        const otherTrades = ALL_TRADES.filter((t) => t !== mainKey && t !== sideKey).map((t) => `
          <button class="btn" style="font-size:10.5px; padding:5px 8px;" ${canSwitch ? `onclick="phone202.openPhone('skills_set_side_${t}')"` : 'disabled style="opacity:0.45; font-size:10.5px; padding:5px 8px;"'}>
            ${prettyName(t)}
          </button>
        `).join('');

        return this.h.openModal('🛠️ Active Trade Skills (2 Max)', topBar + tabBar + `
          <div class="grid-2" style="margin-bottom:10px;">${activeCards}</div>
          <div class="card" style="cursor:default;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
              <h4 style="font-size:11.5px;">Weekly Trade Career Switcher</h4>
              <span class="${canSwitch ? 'emerald' : 'gold'}" style="font-size:10.5px;">${canSwitch ? '✓ Switch Available Now' : `⏳ Next Switch in ${daysLeft}d`}</span>
            </div>
            ${sideKey ? `
              <button class="btn active" style="margin-bottom:8px;" ${canSwitch ? `onclick="phone202.openPhone('skills_promote_side')"` : 'disabled style="opacity:0.45; margin-bottom:8px;"'}>
                ⭐ Promote Side Trade (${prettyName(sideKey)}) to Main Specialty
              </button>
            ` : ''}
            <p style="font-size:10.5px; color:#94a3b8; margin-bottom:6px;">Select or switch your 1 Side Trade (once per week):</p>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">${otherTrades}</div>
          </div>
        `);
      }

      if (tab === 'ZIMU') return this._launchWithBackButton(() => window.zimuUI?.openPhoneZimuApp?.('REWARDS'), 'skills');
    }

        if (app === 'pets') {
      const win = document.getElementById('modal-window');
      if (win) win.style.maxWidth = '1040px';

      this.h.openModal('🐾 202-OS • My Pets & Sitter Exchange', topBar + `<div id="u202-pets-split-mount"></div>`);

      const mountEl = document.getElementById('u202-pets-split-mount');
      if (mountEl) {
        if (window.petEngine) {
          window.petEngine.mountSplitScreen(mountEl);
        } else {
          mountEl.innerHTML = '<p style="font-size:11px; color:#94a3b8;">Visit Twooh Two Pets in Origin Square to adopt your first companion!</p>';
        }
      }
      return;
    }


          // ==================== PERSONAL OWNED MY CAR SHOWROOM ====================
    if (app === 'dealership' || app.startsWith('dealership_')) {
      if (!Array.isArray(this.state.ownedVehicles)) this.state.ownedVehicles = [];
      if (!this.state.carCustomPreviews) this.state.carCustomPreviews = {};
      if (!Array.isArray(this.state.marketCarListings)) this.state.marketCarListings = [];

      const catalog = window.VEHICLE_CATALOG || (window.VehicleCatalogManager?.getByCategory ? window.VehicleCatalogManager.getByCategory('ALL') : []);
      const FALLBACK_PRICES = {
        impala_96: 18500, dirtbike_202: 12500, atv_quad: 14000, cl55_98: 42000,
        rx7_fd: 68000, esprit_96: 115000, audi_ttrs: 132000, lexus_gx550: 185000
      };

      const personalFleet = this.state.ownedVehicles.map((entry) => {
        const id = typeof entry === 'object' ? entry.id : entry;
        const found = catalog.find((c) => c.id === id);
        const basePrice = found?.price || FALLBACK_PRICES[id] || 32000;
        return {
          id,
          name: found?.name || String(id).replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
          category: found?.category || 'Personal Ride',
          seats: found?.seats || 2,
          topSpeed: parseInt(found?.topSpeed, 10) || 148,
          handling: parseInt(found?.handling, 10) || 140,
          armor: parseInt(found?.armor, 10) || 130,
          basePrice,
          color: found?.color || '#2563EB'
        };
      });

      const renderMyCarSvg = (cat = '', hex = '#2563EB', trim = '#FBBF24') => {
        const c = String(cat).toUpperCase();
        if (c.includes('SUV') || c.includes('TRUCK')) {
          return `<svg viewBox="0 0 160 80" style="width:100%; height:72px; display:block;"><rect x="22" y="28" width="112" height="32" rx="7" fill="${hex}" stroke="${trim}" stroke-width="2.5"/><rect x="38" y="14" width="74" height="18" rx="4" fill="#090d16"/><circle cx="46" cy="60" r="11" fill="#090b10" stroke="${trim}" stroke-width="2.5"/><circle cx="114" cy="60" r="11" fill="#090b10" stroke="${trim}" stroke-width="2.5"/></svg>`;
        }
        if (c.includes('BIKE') || c.includes('ATV') || c.includes('SCOOTER')) {
          return `<svg viewBox="0 0 160 80" style="width:100%; height:72px; display:block;"><path d="M40,56 L66,30 L102,30 L122,56" fill="none" stroke="${hex}" stroke-width="6" stroke-linecap="round"/><rect x="58" y="24" width="38" height="10" rx="4" fill="${trim}"/><circle cx="40" cy="56" r="14" fill="#090b10" stroke="${trim}" stroke-width="3"/><circle cx="122" cy="56" r="14" fill="#090b10" stroke="${trim}" stroke-width="3"/></svg>`;
        }
        if (c.includes('BOAT') || c.includes('WATER')) {
          return `<svg viewBox="0 0 160 80" style="width:100%; height:72px; display:block;"><path d="M18,46 L142,46 L124,64 L32,64 Z" fill="${hex}" stroke="${trim}" stroke-width="2.5"/><path d="M56,30 L104,30 L114,46 L48,46 Z" fill="#090d16" stroke="#38BDF8" stroke-width="1.5"/></svg>`;
        }
        return `<svg viewBox="0 0 160 80" style="width:100%; height:72px; display:block;"><path d="M22,56 L26,38 L58,24 L102,24 L122,38 L140,44 L136,56 Z" fill="${hex}" stroke="${trim}" stroke-width="2.5"/><rect x="60" y="28" width="40" height="11" rx="3" fill="#090d16"/><circle cx="46" cy="58" r="11" fill="#090b10" stroke="${trim}" stroke-width="2.5"/><circle cx="114" cy="58" r="11" fill="#090b10" stroke="${trim}" stroke-width="2.5"/></svg>`;
      };

      window.myCarLocateGps = () => {
        const lv = window.vehicleMgr?.activeMesh?.position;
        if (!lv) return this.h.addToast('⚠️ Summon one of your rides first to ping its GPS!', '#FBBF24');
        this.state.activeGpsPin = { id: 'my_car', name: '🚘 My Parked Ride', x: Math.round(lv.x), z: Math.round(lv.z), color: '#38BDF8' };
        this.h.addToast(`📍 GPS locked onto your ride (${Math.round(lv.x)}, ${Math.round(lv.z)})!`, '#38BDF8');
      };

      window.myCarSetPreview = (carId, key, val) => {
        if (!this.state.carCustomPreviews[carId]) {
          this.state.carCustomPreviews[carId] = { color: '#2563EB', trim: '#FBBF24', tuneStage: 0 };
        }
        this.state.carCustomPreviews[carId][key] = val;
        this.openPhone(`dealership_tune_${carId}`);
      };

      window.myCarLockChopShopOrder = (carId, name) => {
        const prev = this.state.carCustomPreviews[carId] || { color: '#2563EB', trim: '#FBBF24', tuneStage: 0 };
        this.state.pendingChopShopOrder = { carId, name, ...prev };
        this.state.activeGpsPin = { id: 'chop_shop', name: '🛠️ 202 Chop-Shop & Dyno', x: 118, z: -94, color: '#FBBF24' };
        window.saveState?.();
        this.h.addToast(`📍 Preview queued! Drive <strong>${name}</strong> to the 202 Chop-Shop (GPS pinned) to install.`, '#FBBF24');
      };

      window.myCarSellAction = (carId, name, payout, mode = 'INSTANT') => {
        const idx = this.state.ownedVehicles.findIndex((e) => (typeof e === 'object' ? e.id : e) === carId);
        if (idx === -1) return;
        this.state.ownedVehicles.splice(idx, 1);
        if (mode === 'MARKET') {
          this.state.marketCarListings.push({ id: carId, name, askPrice: payout, listedAt: Date.now() });
          this.state.cash = (this.state.cash || 0) + payout;
          this.h.logTx?.(`Listed & Sold ${name} on 202 Auto Market`, payout);
          this.h.addToast(`🏷️ Listed & sold <strong>${name}</strong> on Market for <strong>+$${payout.toLocaleString()}</strong>!`, '#10B981');
        } else {
          this.state.cash = (this.state.cash || 0) + payout;
          this.h.logTx?.(`Quick-Sold ${name}`, payout);
          this.h.addToast(`💵 Sold <strong>${name}</strong> for <strong>+$${payout.toLocaleString()}</strong>!`, '#10B981');
        }
        window.saveState?.();
        this.openPhone('dealership');
      };
         // SUB-SCREEN A: VEHICLE DETAIL VIEW (SWIPEABLE CAROUSEL + SPECS, VALUE & SELL/MARKET)
      if (app.startsWith('dealership_detail_')) {
        const targetId = app.replace('dealership_detail_', '');
        const curIdx = Math.max(0, personalFleet.findIndex((c) => c.id === targetId));
        const car = personalFleet[curIdx] || personalFleet.at(0);
        if (!car) return this.openPhone('dealership');

        const prevCar = personalFleet[(curIdx - 1 + personalFleet.length) % personalFleet.length];
        const nextCar = personalFleet[(curIdx + 1) % personalFleet.length];

        const applied = this.state.appliedCarMods?.[car.id] || {};
        const bodyHex = applied.color || car.color || '#2563EB';
        const trimHex = applied.trim || '#FBBF24';
        const tuneStage = applied.tuneStage || 0;

        const spdTen = Math.max(1, Math.min(10, Math.round((car.topSpeed + tuneStage * 12) / 22)));
        const hndTen = Math.max(1, Math.min(10, Math.round((car.handling + tuneStage * 10) / 21)));
        const armTen = Math.max(1, Math.min(10, Math.round((car.armor + tuneStage * 8) / 21)));
        const currentVal = Math.round(car.basePrice * (1 + tuneStage * 0.14));
        const quickSell = Math.round(currentVal * 0.75);
        const marketListVal = Math.round(currentVal * 0.90);

        setTimeout(() => {
          const zone = document.getElementById('u202-mycar-swipe');
          if (!zone || personalFleet.length <= 1) return;
          let startX = null;
          zone.addEventListener('pointerdown', (e) => { startX = e.clientX; });
          zone.addEventListener('pointerup', (e) => {
            if (startX === null) return;
            const dx = e.clientX - startX;
            startX = null;
            if (Math.abs(dx) < 45) return;
            this.openPhone(`dealership_detail_${dx < 0 ? nextCar.id : prevCar.id}`);
          });
        }, 0);

        return this.h.openModal(`🚘 ${car.name}`, topBar + `
          <div id="u202-mycar-swipe" style="background:radial-gradient(circle at 50% 18%, #1e3a8a 0%, #1a070e 78%); border:2px solid #FBBF24; border-radius:18px; padding:12px; color:#FFFBEB;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <button class="btn" style="padding:5px 10px; font-size:10.5px; border-color:#38BDF8;" onclick="window.phone202.openPhone('dealership')">◀ MY FLEET</button>
              <span style="font-size:10px; font-weight:900; color:#38BDF8;">CAR ${curIdx + 1} OF ${personalFleet.length} • SWIPE ◀▶</span>
              <span style="font-size:10.5px; font-weight:900; color:#FBBF24;">$${currentVal.toLocaleString()}</span>
            </div>

            <div style="display:grid; grid-template-columns:${personalFleet.length > 1 ? '40px 1fr 40px' : '1fr'}; align-items:center; gap:6px; background:rgba(15,23,42,0.9); border:2px solid #38BDF8; border-radius:16px; padding:10px; text-align:center; margin-bottom:10px;">
              ${personalFleet.length > 1 ? `<button onclick="window.phone202.openPhone('dealership_detail_${prevCar.id}')" style="height:74px; background:#172554; border:1.5px solid #38BDF8; border-radius:10px; color:#38BDF8; font-size:18px; font-weight:900; cursor:pointer;">◀</button>` : ''}
              <div>
                <div style="transform:scale(1.12); margin:4px 0;">${renderMyCarSvg(car.category, bodyHex, trimHex)}</div>
                <div style="font-size:14px; font-weight:900; color:#FFFBEB; margin-top:4px;">${car.name}</div>
                <div style="font-size:10px; color:#BAE6FD;">${car.category} • ${car.seats} Seats • Stage ${tuneStage} Tune</div>
              </div>
              ${personalFleet.length > 1 ? `<button onclick="window.phone202.openPhone('dealership_detail_${nextCar.id}')" style="height:74px; background:#172554; border:1.5px solid #38BDF8; border-radius:10px; color:#38BDF8; font-size:18px; font-weight:900; cursor:pointer;">▶</button>` : ''}
            </div>

            <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin-bottom:10px; text-align:center;">
              <div style="background:#172554; border:1.5px solid #38BDF8; border-radius:12px; padding:8px;">
                <div style="font-size:9.5px; color:#BAE6FD;">⚡ SPEED</div>
                <div style="font-size:14px; font-weight:900; color:#38BDF8;">${spdTen} / 10</div>
              </div>
              <div style="background:#172554; border:1.5px solid #34D399; border-radius:12px; padding:8px;">
                <div style="font-size:9.5px; color:#A7F3D0;">🎯 HANDLING</div>
                <div style="font-size:14px; font-weight:900; color:#34D399;">${hndTen} / 10</div>
              </div>
              <div style="background:#172554; border:1.5px solid #FBBF24; border-radius:12px; padding:8px;">
                <div style="font-size:9.5px; color:#FDE68A;">🛡️ ARMOR</div>
                <div style="font-size:14px; font-weight:900; color:#FBBF24;">${armTen} / 10</div>
              </div>
            </div>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:10px;">
              <button class="btn active" style="padding:10px; font-size:11px; font-weight:900; background:#1d4ed8; border-color:#38BDF8;" onclick="window.phone202.summonVehicle3D('${car.id}', '${car.name}')">
                🚗 SUMMON RIDE
              </button>
              <button class="btn" style="padding:10px; font-size:11px; font-weight:900; background:#2b0d17; border-color:#FBBF24; color:#FDE68A;" onclick="window.phone202.openPhone('dealership_tune_${car.id}')">
                🛠️ CHOP-SHOP PREVIEW
              </button>
            </div>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <button class="btn" style="padding:9px 6px; font-size:10px; font-weight:900; background:#064e3b; border-color:#10B981; color:#A7F3D0;" onclick="window.myCarSellAction('${car.id}', '${car.name}', ${quickSell}, 'INSTANT')">
                💵 QUICK SELL ($${quickSell.toLocaleString()})
              </button>
              <button class="btn" style="padding:9px 6px; font-size:10px; font-weight:900; background:#4c0519; border-color:#FF2A6D; color:#FECDD3;" onclick="window.myCarSellAction('${car.id}', '${car.name}', ${marketListVal}, 'MARKET')">
                🏷️ LIST MARKET ($${marketListVal.toLocaleString()})
              </button>
            </div>
          </div>
        `);
      }
      // SUB-SCREEN B: PREVIEW-ONLY CHOP-SHOP & DYNO TUNE BUILDER (MUST DRIVE THERE TO APPLY)
      if (app.startsWith('dealership_tune_')) {
        const targetId = app.replace('dealership_tune_', '');
        const car = personalFleet.find((c) => c.id === targetId) || personalFleet.at(0);
        if (!car) return this.openPhone('dealership');

        if (!this.state.carCustomPreviews[car.id]) {
          this.state.carCustomPreviews[car.id] = { color: car.color || '#2563EB', trim: '#FBBF24', tuneStage: 0 };
        }
        const prev = this.state.carCustomPreviews[car.id];
        const estBuildCost = 1500 + prev.tuneStage * 2200;

        const swatches = [
          { hex: '#2563EB', trim: '#FBBF24', name: 'Cobalt Gold' },
          { hex: '#881337', trim: '#FBBF24', name: '202 Burgundy' },
          { hex: '#059669', trim: '#A7F3D0', name: 'Emerald Mint' },
          { hex: '#7C3AED', trim: '#00F0FF', name: 'Go-Go Violet' },
          { hex: '#18181B', trim: '#FF2A6D', name: 'Midnight Neon' },
          { hex: '#D97706', trim: '#FFFBEB', name: 'Solar Amber' }
        ].map((s) => `
          <button onclick="window.myCarSetPreview('${car.id}', 'color', '${s.hex}'); window.myCarSetPreview('${car.id}', 'trim', '${s.trim}');" style="background:${s.hex}; border:2.5px solid ${prev.color === s.hex ? '#39FF14' : s.trim}; border-radius:10px; padding:7px 4px; color:#FFFBEB; font-size:9.5px; font-weight:900; cursor:pointer;">
            ${prev.color === s.hex ? '✓ ' : ''}${s.name}
          </button>`).join('');

        const stageBoxes = Array.from({ length: 4 }, (_, st) => `
          <button onclick="window.myCarSetPreview('${car.id}', 'tuneStage', ${st})" style="background:${prev.tuneStage === st ? '#1d4ed8' : '#172554'}; border:2px solid ${prev.tuneStage === st ? '#39FF14' : '#38BDF8'}; border-radius:10px; padding:8px 4px; color:#FFFBEB; font-size:10px; font-weight:900; cursor:pointer;">
            ${st === 0 ? 'STOCK' : `STAGE ${st}`}
          </button>`).join('');

        return this.h.openModal('🛠️ Chop-Shop & Dyno Preview', topBar + `
          <div style="background:radial-gradient(circle at 50% 18%, #2b0d17 0%, #0f172a 80%); border:2px solid #FBBF24; border-radius:18px; padding:12px; color:#FFFBEB;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <button class="btn" style="padding:5px 10px; font-size:10.5px; border-color:#FBBF24;" onclick="window.phone202.openPhone('dealership_detail_${car.id}')">◀ BACK TO CAR</button>
              <span style="font-size:9.5px; font-weight:900; color:#FBBF24;">⚠️ PREVIEW ONLY • DRIVE TO SHOP TO APPLY</span>
            </div>

            <div style="background:rgba(15,23,42,0.92); border:2px solid #FBBF24; border-radius:14px; padding:10px; text-align:center; margin-bottom:10px;">
              <div style="transform:scale(1.12);">${renderMyCarSvg(car.category, prev.color, prev.trim)}</div>
              <div style="font-size:12.5px; font-weight:900; color:#FFFBEB; margin-top:4px;">${car.name} • Preset Est: $${estBuildCost.toLocaleString()}</div>
            </div>

            <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; margin-bottom:10px;">${swatches}</div>
            <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:6px; margin-bottom:12px;">${stageBoxes}</div>

            <button class="btn active" style="width:100%; padding:10px; font-size:11.5px; font-weight:900; background:linear-gradient(90deg,#9f1239,#b45309); border-color:#FBBF24;" onclick="window.myCarLockChopShopOrder('${car.id}', '${car.name}')">
              📍 SAVE PRESET &amp; GPS TO 202 CHOP-SHOP ($${estBuildCost.toLocaleString()})
            </button>
          </div>
        `);
      }

      // SUB-SCREEN C: MAIN MY CAR FLEET SHOWROOM
      const activeRide = personalFleet.at(0) || null;
      const fleetBoxes = personalFleet.length === 0
        ? `
          <div style="grid-column:1/-1; background:linear-gradient(170deg,#1e3a8a 0%,#2b0d17 100%); border:2px solid #FBBF24; border-radius:16px; padding:18px; text-align:center;">
            <div style="font-size:36px; margin-bottom:6px;">🚘</div>
            <div style="font-size:14px; font-weight:900; color:#FBBF24;">PERSONAL GARAGE EMPTY</div>
            <div style="font-size:11px; color:#E7CBA9; margin:6px 0 12px 0;">Buy your first ride in Auto Shop or a District Dealership.</div>
            <button class="btn active" style="padding:9px 18px; font-size:11.5px; font-weight:900; background:#1d4ed8; border-color:#38BDF8;" onclick="window.phone202.openPhone('garage')">
              🔧 OPEN AUTO SHOP
            </button>
          </div>`
        : personalFleet.map((v, idx) => {
            const applied = this.state.appliedCarMods?.[v.id] || {};
            const tuneStage = applied.tuneStage || 0;
            const spdTen = Math.max(1, Math.min(10, Math.round((v.topSpeed + tuneStage * 12) / 22)));
            const currentVal = Math.round(v.basePrice * (1 + tuneStage * 0.14));
            const hex = applied.color || v.color || (idx === 0 ? '#2563EB' : '#0284C7');
            const trim = applied.trim || '#FBBF24';
            return `
              <div onclick="window.phone202.openPhone('dealership_detail_${v.id}')" style="background:linear-gradient(170deg,#172554 0%,#2b0d17 100%); border:2px solid ${idx === 0 ? '#FBBF24' : '#38BDF8'}; border-radius:16px; padding:10px; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; min-height:195px; text-align:center;">
                <div>
                  <div style="display:flex; justify-content:space-between; font-size:9px; font-weight:900; margin-bottom:2px;">
                    <span style="color:#FBBF24;">$${currentVal.toLocaleString()}</span>
                    <span style="color:#38BDF8;">⚡ ${spdTen}/10</span>
                  </div>
                  ${renderMyCarSvg(v.category, hex, trim)}
                  <div style="font-size:11.5px; font-weight:900; color:#FFFBEB; margin-top:2px;">${v.name}</div>
                  <div style="font-size:9.5px; color:#BAE6FD;">Tap to View Car &amp; Swipe</div>
                </div>
                <div style="padding:6px; border-radius:8px; font-size:10px; font-weight:900; background:rgba(37,99,235,0.28); color:#38BDF8; border:1px solid #38BDF8; margin-top:6px;">
                  🚘 VIEW CAR
                </div>
              </div>`;
          }).join('');

      return this.h.openModal('🚘 My Car • Chocolate City Fleet', topBar + `
        <div style="background:radial-gradient(circle at 50% 18%, #1e3a8a 0%, #1a070e 78%); border:2px solid #FBBF24; border-radius:18px; padding:12px; color:#FFFBEB;">
          <div style="background:rgba(15,23,42,0.88); border:1.5px solid #38BDF8; border-radius:14px; padding:10px; text-align:center; margin-bottom:10px;">
            <div style="font-size:9.5px; font-weight:900; color:#FBBF24; letter-spacing:0.12em;">202 PERSONAL FLEET • ${personalFleet.length} VEHICLES</div>
            ${activeRide ? renderMyCarSvg(activeRide.category, this.state.appliedCarMods?.[activeRide.id]?.color || activeRide.color || '#2563EB', this.state.appliedCarMods?.[activeRide.id]?.trim || '#FBBF24') : ''}
            <div style="font-size:13px; font-weight:900; color:#FFFBEB;">${activeRide ? activeRide.name : 'No Active Ride Selected'}</div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin-bottom:12px; text-align:center;">
            <button onclick="window.myCarLocateGps()" style="background:#172554; border:1.5px solid #38BDF8; border-radius:14px; padding:9px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center;">
              <span style="font-size:18px;">📍</span>
              <span style="font-size:9.5px; font-weight:900; color:#38BDF8;">GPS PING</span>
            </button>
            <button onclick="window.phone202.openPhone('${activeRide ? `dealership_tune_${activeRide.id}` : 'garage'}')" style="background:#2b0d17; border:1.5px solid #FBBF24; border-radius:14px; padding:9px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center;">
              <span style="font-size:18px;">🛠️</span>
              <span style="font-size:9.5px; font-weight:900; color:#FBBF24;">SHOP PREVIEW</span>
            </button>
            <button onclick="window.phone202.openPhone('garage')" style="background:#064e3b; border:1.5px solid #10B981; border-radius:14px; padding:9px; color:#FFFBEB; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center;">
              <span style="font-size:18px;">🏪</span>
              <span style="font-size:9.5px; font-weight:900; color:#34D399;">AUTO SHOP</span>
            </button>
          </div>

          <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:10px; max-height:54vh; overflow-y:auto;">
            ${fleetBoxes}
          </div>
        </div>
      `);
    }
  }
}