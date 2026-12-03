// World/MinimapCompass8Point.js — Part 1 of 3
// Lower-Right Corner Minimap + Expandable Full World Map ([M])
// Replaces legacy corner radar completely and syncs live with TransitAndGpsSystem.

import * as THREE from 'three';
import { WORLD_DESTINATIONS } from './TransitAndGpsSystem.js';

const COMPASS_POINTS = [
  { text: 'N', x: 0, z: 1, color: '#EF4444', major: true },
  { text: 'NE', x: 0.707, z: 0.707, color: '#38BDF8', major: false },
  { text: 'E', x: 1, z: 0, color: '#F8FAFC', major: true },
  { text: 'SE', x: 0.707, z: -0.707, color: '#FBBF24', major: false },
  { text: 'S', x: 0, z: -1, color: '#F8FAFC', major: true },
  { text: 'SW', x: -0.707, z: -0.707, color: '#10B981', major: false },
  { text: 'W', x: -1, z: 0, color: '#F8FAFC', major: true },
  { text: 'NW', x: -0.707, z: 0.707, color: '#38BDF8', major: false }
];

export class MinimapCompass8Point {
  constructor(avatarMgr, camera, state, transitSystem = null) {
    this.avatarMgr = avatarMgr;
    this.camera = camera;
    this.state = state;
    this.transit = transitSystem || window.transitGps || null;
    this._dir = new THREE.Vector3();

    this.miniCanvas = null;
    this.miniCtx = null;
    this.fullCanvas = null;
    this.fullCtx = null;
    this.modalOverlay = null;
     this.coordsLabel = null;
    this.miniCoordsPill = null;

    this.miniScale = 0.25;
    this.isExpanded = false;
    this.rotateWithCamera = true;
    this._hoverInfo = null;

    this._buildUI();
    this._bindEvents();
  }

   _removeLegacyRadar() {
    document.getElementById('u202-compass-radar-box')?.remove();
    document.getElementById('u202-fullmap-overlay')?.remove();
    document.getElementById('u202-map-hover-tooltip')?.remove();



    const purgeOldSquareMinimap = () => {
      for (const c of document.querySelectorAll('canvas')) {
        if (c === this.miniCanvas || c === this.fullCanvas || c.id === 'game-canvas') continue;
        if (c.width > 500 || c.height > 500) continue;
        let box = c.parentElement;
        while (box && box !== document.body && box.offsetWidth < 360 && box.offsetHeight < 380) {
          if (/2\.0x|Custom Pin/i.test(box.textContent || '')) break;
          if (box.parentElement === document.body) break;
          box = box.parentElement;
        }
        if (box && box !== document.body && box.offsetWidth < 380) box.remove();
        else c.remove();
      }
      // Also remove any standalone "Custom Pin (...m)" pill left over in the DOM
      for (const el of document.querySelectorAll('div, span, button')) {
        if (el.closest('#u202-compass-radar-box, #u202-fullmap-overlay, #u202-gps-hud')) continue;
        if (el.children.length <= 2 && /Custom Pin\s*\(\d+m\)/i.test(el.textContent || '')) {
          el.remove();
        }
      }
    };

    purgeOldSquareMinimap();

    // Re-check briefly in case Smartphone202 mounts its minimap slightly after WorldExpansionLoader
    setTimeout(purgeOldSquareMinimap, 250);
    setTimeout(purgeOldSquareMinimap, 1000);

    if (window.phone202) {


      if (typeof window.phone202.drawCornerRadar === 'function') window.phone202.drawCornerRadar = () => {};
      if (typeof window.phone202.updateCornerRadar === 'function') window.phone202.updateCornerRadar = () => {};
    }
  }
// World/MinimapCompass8Point.js — Part 2 of 3
  _buildUI() {
    this._removeLegacyRadar();

    const box = document.createElement('div');
    box.id = 'u202-compass-radar-box';
    box.style.cssText =
      'position:fixed;bottom:18px;right:18px;z-index:28;display:flex;flex-direction:column;align-items:center;gap:6px;';

    const topBar = document.createElement('div');
    topBar.style.cssText = 'display:flex;gap:6px;align-items:center;';

    const expandBtn = document.createElement('button');
    expandBtn.type = 'button';
    expandBtn.innerHTML = '🗺️ Map <span style="opacity:0.75">[M]</span>';
    expandBtn.style.cssText =
      'background:rgba(15,23,42,0.94);color:#e2e8f0;border:1px solid rgba(56,189,248,0.65);' +
      'border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;';
    expandBtn.onclick = () => this.toggleExpanded(true);

    const openGpsBtn = document.createElement('button');
    openGpsBtn.type = 'button';
    openGpsBtn.innerHTML = '🧭 Open GPS';
    openGpsBtn.style.cssText =
      'background:rgba(15,23,42,0.94);color:#10B981;border:1px solid rgba(16,185,129,0.65);' +
      'border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;';
    openGpsBtn.onclick = () => {
      const t = this.transit || window.transitGps;
      if (t) t.openPhoneGpsApp();
      else if (window.phone202?.openPhone) window.phone202.openPhone('gps');
    };

    topBar.append(expandBtn, openGpsBtn);

    const dishWrap = document.createElement('div');
    dishWrap.style.cssText = 'position:relative;width:272px;height:272px;';

    const dish = document.createElement('div');
    dish.title = 'Click an emoji icon to set GPS • Click empty space to clear';
    dish.style.cssText =
      'width:272px;height:272px;border-radius:50%;overflow:hidden;cursor:pointer;' +
      'border:2.5px solid rgba(56,189,248,0.8);background:#090d16;box-shadow:0 10px 32px rgba(0,0,0,0.7);';

    const mc = document.createElement('canvas');
    mc.width = 272;
    mc.height = 272;
    dish.appendChild(mc);

    const zoomIn = document.createElement('button');
    zoomIn.type = 'button';
    zoomIn.textContent = '+';
    zoomIn.title = 'Zoom In Minimap';
    zoomIn.style.cssText =
      'position:absolute;left:-6px;bottom:34px;width:28px;height:28px;border-radius:50%;' +
      'background:#0f172a;color:#38BDF8;border:1px solid #38BDF8;font-size:14px;font-weight:900;cursor:pointer;';
    zoomIn.onclick = (e) => { e.stopPropagation(); this.adjustZoom(0.07); };

    const zoomOut = document.createElement('button');
    zoomOut.type = 'button';
    zoomOut.textContent = '−';
    zoomOut.title = 'Zoom Out Minimap';
    zoomOut.style.cssText =
      'position:absolute;left:-6px;bottom:2px;width:28px;height:28px;border-radius:50%;' +
      'background:#0f172a;color:#38BDF8;border:1px solid #38BDF8;font-size:14px;font-weight:900;cursor:pointer;';
    zoomOut.onclick = (e) => { e.stopPropagation(); this.adjustZoom(-0.07); };

    const coordsPill = document.createElement('button');
    coordsPill.type = 'button';
    coordsPill.title = 'Click to copy your current coordinates to share with friends';
    coordsPill.style.cssText =
      'background:rgba(15,23,42,0.94);color:#f8fafc;border:1px solid rgba(56,189,248,0.65);' +
      'border-radius:999px;padding:4px 12px;font-size:11.5px;font-weight:700;cursor:pointer;' +
      'box-shadow:0 4px 12px rgba(0,0,0,0.5);letter-spacing:0.2px;';
    coordsPill.textContent = '🧍‍♂️ (0, 0) • PLAZA';
    coordsPill.onclick = (e) => {
      e.stopPropagation();
      const text = coordsPill.dataset.shareText || coordsPill.textContent;
      navigator.clipboard?.writeText?.(text);
      coordsPill.textContent = '✅ Copied for Friends!';
      setTimeout(() => { coordsPill.textContent = text; }, 1400);
    };
    this.miniCoordsPill = coordsPill;

    dishWrap.append(dish, zoomIn, zoomOut);
    box.append(topBar, dishWrap, coordsPill);
    document.body.appendChild(box);

    this.miniCanvas = mc;
    this.miniCtx = mc.getContext('2d');


    const overlay = document.createElement('div');
    overlay.id = 'u202-fullmap-overlay';
    overlay.style.cssText =
      'position:fixed;inset:0;z-index:65;display:none;align-items:center;justify-content:center;' +
      'background:rgba(2,6,23,0.84);backdrop-filter:blur(6px);';

    const card = document.createElement('div');
    card.style.cssText =
      'background:#0f172a;border:1px solid #38BDF8;border-radius:18px;padding:16px;' +
      'box-shadow:0 20px 50px rgba(0,0,0,0.75);display:flex;flex-direction:column;gap:10px;max-width:95vw;';

    const header = document.createElement('div');
    header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;';
    header.innerHTML =
      '<div><strong style="color:#f8fafc;font-size:15px;">🧭 Universe #202 Interactive Map & GPS</strong>' +
      '<div style="font-size:11px;color:#94a3b8;">Click any location icon to sync GPS route • Click anywhere else to clear GPS</div></div>';

    const controls = document.createElement('div');
    controls.style.cssText = 'display:flex;align-items:center;gap:8px;';

    const rotBtn = document.createElement('button');
    rotBtn.type = 'button';
    rotBtn.textContent = '🔄 Camera-Sync: ON';
    rotBtn.style.cssText =
      'background:#1e293b;color:#38BDF8;border:1px solid #38BDF8;border-radius:8px;' +
      'padding:5px 10px;font-size:11px;font-weight:700;cursor:pointer;';
    rotBtn.onclick = () => {
      this.rotateWithCamera = !this.rotateWithCamera;
      rotBtn.textContent = this.rotateWithCamera ? '🔄 Camera-Sync: ON' : '🧭 Lock North-Up';
    };

    const gpsAppBtn = document.createElement('button');
    gpsAppBtn.type = 'button';
    gpsAppBtn.textContent = '📱 Open GPS App';
    gpsAppBtn.style.cssText =
      'background:#1e293b;color:#10B981;border:1px solid #10B981;border-radius:8px;' +
      'padding:5px 10px;font-size:11px;font-weight:700;cursor:pointer;';
    gpsAppBtn.onclick = () => {
      this.toggleExpanded(false);
      (this.transit || window.transitGps)?.openPhoneGpsApp?.();
    };

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = '✕ Close [M]';
    closeBtn.style.cssText =
      'background:#dc2626;color:#fff;border:none;border-radius:8px;' +
      'padding:5px 12px;font-size:11px;font-weight:700;cursor:pointer;';
    closeBtn.onclick = () => this.toggleExpanded(false);

    controls.append(rotBtn, gpsAppBtn, closeBtn);
    header.appendChild(controls);

    const fc = document.createElement('canvas');
    fc.width = 560;
    fc.height = 560;
    fc.style.cssText = 'border-radius:12px;border:1px solid #1e293b;cursor:pointer;max-width:88vw;max-height:72vh;';

    const footer = document.createElement('div');
    footer.style.cssText = 'display:flex;justify-content:space-between;font-size:11.5px;color:#cbd5e1;';
    this.coordsLabel = footer;

    card.append(header, fc, footer);
    overlay.appendChild(card);
    document.body.appendChild(overlay);

    this.modalOverlay = overlay;
    this.fullCanvas = fc;
    this.fullCtx = fc.getContext('2d');
  }
// World/MinimapCompass8Point.js — Part 3 of 3
  adjustZoom(delta) {
    this.miniScale = THREE.MathUtils.clamp(this.miniScale + delta, 0.16, 0.55);
  }

  _bindEvents() {
    window.addEventListener('keydown', (e) => {
      if ((e.key === 'm' || e.key === 'M') && !e.repeat) {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        this.toggleExpanded(!this.isExpanded);
      } else if (e.key === 'Escape' && this.isExpanded) {
        this.toggleExpanded(false);
      }
    });

    this.miniCanvas?.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.adjustZoom(e.deltaY < 0 ? 0.04 : -0.04);
    }, { passive: false });

    this.miniCanvas?.addEventListener('click', (e) => {
      this._handleMapClick(e, this.miniCanvas, false);
    });

    const tooltip = document.createElement('div');
    tooltip.id = 'u202-map-hover-tooltip';
    tooltip.style.cssText =
      'position:fixed;z-index:90;pointer-events:none;display:none;' +
      'background:rgba(15,23,42,0.96);color:#f8fafc;border:1px solid #38BDF8;' +
      'border-radius:8px;padding:4px 10px;font-size:11.5px;font-weight:700;' +
      'box-shadow:0 6px 18px rgba(0,0,0,0.65);white-space:nowrap;';
    document.body.appendChild(tooltip);
    this.hoverTooltip = tooltip;

    const handleHover = (e, canvas, isFull) => {
      const worldPt = this._eventToWorld(e, canvas, isFull);
      if (!worldPt) { tooltip.style.display = 'none'; return; }
      const hit = this._findDestinationAt(worldPt.x, worldPt.z, isFull ? 26 : 36);
      if (hit) {
        tooltip.textContent = `${hit.emoji} ${hit.name}`;
        tooltip.style.left = `${Math.min(window.innerWidth - 220, e.clientX + 12)}px`;
        tooltip.style.top = `${Math.max(8, e.clientY - 32)}px`;
        tooltip.style.display = 'block';
        this._hoverInfo = `${hit.emoji} ${hit.name} — Click to Route GPS`;
      } else {
        tooltip.style.display = 'none';
        this._hoverInfo = `(${Math.round(worldPt.x)}, ${Math.round(worldPt.z)}) • Click to Pin or Clear GPS`;
      }
    };

    this.miniCanvas?.addEventListener('mousemove', (e) => handleHover(e, this.miniCanvas, false));
    this.miniCanvas?.addEventListener('mouseleave', () => { tooltip.style.display = 'none'; });
    this.miniCanvas?.addEventListener('click', (e) => {
      this._handleMapClick(e, this.miniCanvas, false);
    });

    this.fullCanvas?.addEventListener('mousemove', (e) => handleHover(e, this.fullCanvas, true));
    this.fullCanvas?.addEventListener('mouseleave', () => { tooltip.style.display = 'none'; });
    this.fullCanvas?.addEventListener('click', (e) => {
      this._handleMapClick(e, this.fullCanvas, true);
    });

    this.modalOverlay?.addEventListener('click', (e) => {

      if (e.target === this.modalOverlay) this.toggleExpanded(false);
    });
  }

  _handleMapClick(e, canvas, isFull) {
    const worldPt = this._eventToWorld(e, canvas, isFull);
    if (!worldPt) return;
    const t = this.transit || window.transitGps;
    if (!t) return;

    const hitRadius = isFull ? 26 : 36;
    const hit = this._findDestinationAt(worldPt.x, worldPt.z, hitRadius);
    if (hit) {
      t.setDestination(hit);
    } else if (!t.activeDest) {
      const wx = Math.round(worldPt.x);
      const wz = Math.round(worldPt.z);
      t.setDestination({
        id: 'CUSTOM_PIN',
        name: `Custom Pin (${wx}, ${wz})`,
        emoji: '📍',
        x: wx,
        z: wz,
        wx,
        wz,
        color: '#38BDF8',
        isCustomPin: true
      });
    } else {
      t.clearDestination();
    }
  }

  _findDestinationAt(wx, wz, maxDist) {
    let best = null;
    let bestD = maxDist;
    for (const d of WORLD_DESTINATIONS) {
      const dist = Math.hypot(d.x - wx, d.z - wz);
      if (dist < bestD) {
        bestD = dist;
        best = d;
      }
    }
    return best;
  }

  toggleExpanded(open) {
    this.isExpanded = Boolean(open);
    if (this.modalOverlay) {
      this.modalOverlay.style.display = this.isExpanded ? 'flex' : 'none';
    }
  }

  _getMapYaw(useCameraRotation = true) {
    if (!useCameraRotation || !this.camera) return 0;
    this.camera.getWorldDirection(this._dir);
    if (Math.hypot(this._dir.x, this._dir.z) < 0.001) return 0;
    // In Universe #202, +Z is North (UP) and +X is East (RIGHT)
    return Math.atan2(this._dir.x, this._dir.z);
  }

  _rotate2D(dx, dz, yaw) {
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    // Maps world (dx, dz) where +Z is North -> screen (rx right, rz down) rotated by camera yaw
    return {
      rx: dx * c - dz * s,
      rz: -(dx * s + dz * c)
    };
  }

  _eventToWorld(e, canvas, isFull) {
    const p = this.avatarMgr?.playerRoot?.position;
    if (!p || !canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const sx = ((e.clientX - rect.left) * (canvas.width / rect.width)) - cx;
    const sy = ((e.clientY - rect.top) * (canvas.height / rect.height)) - cy;

    const scale = isFull ? canvas.width / 980 : this.miniScale * 1.45;
    const anchorX = isFull ? 0 : p.x;
    const anchorZ = isFull ? 0 : p.z;
    const yaw = this._getMapYaw(isFull ? this.rotateWithCamera : true);

    const rx = sx / scale;
    const rz = -sy / scale;
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    return {
      x: anchorX + (rx * c + rz * s),
      z: anchorZ + (-rx * s + rz * c)
    };
  }

  _drawPoly(ctx, pts, fillStyle, strokeStyle = null, lineWidth = 1.5) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    if (fillStyle) { ctx.fillStyle = fillStyle; ctx.fill(); }
    if (strokeStyle) { ctx.strokeStyle = strokeStyle; ctx.lineWidth = lineWidth; ctx.stroke(); }
  }

// --- START: Fix Minimap Render Fallback in World/MinimapCompass8Point.js ---
  _renderMap(ctx, canvas, opts) {
    const p = this.avatarMgr?.playerRoot?.position || this.camera?.position || { x: 0, z: 0 };
    if (!ctx) return;
// --- END: Fix Minimap Render Fallback in World/MinimapCompass8Point.js ---


    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
        const radius = cx - 4;
    const yaw = this._getMapYaw(opts.rotate);
    const anchorX = opts.isFull ? 0 : p.x;
    const anchorZ = opts.isFull ? 0 : p.z;

    const toScreen = (wx, wz) => {
      const { rx, rz } = this._rotate2D(wx - anchorX, wz - anchorZ, yaw);
      return {
        x: cx + rx * opts.scale,
        y: cy + rz * opts.scale
      };
    };

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    if (opts.circular) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();
    }

    ctx.fillStyle = '#071324';
    ctx.fillRect(0, 0, w, h);

    this._drawPoly(ctx, [toScreen(-315, -420), toScreen(420, -420), toScreen(420, 420), toScreen(-315, 420)], '#0f172a', 'rgba(56,189,248,0.35)', 1.5);
    this._drawPoly(ctx, [toScreen(-465, 55), toScreen(-375, 55), toScreen(-375, 195), toScreen(-465, 195)], 'rgba(16,185,129,0.24)', '#10B981', 1.5);

    for (const [ring, col, lw] of [[116, 'rgba(148,163,184,0.55)', 2], [172, 'rgba(148,163,184,0.35)', 1.5], [285, 'rgba(148,163,184,0.25)', 1.5]]) {
      this._drawPoly(ctx, [toScreen(-ring, -ring), toScreen(ring, -ring), toScreen(ring, ring), toScreen(-ring, ring)], null, col, lw);
    }

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1.4;
    for (const [ax1, az1, ax2, az2] of [[0, -420, 0, 420], [-315, 0, 420, 0], [-285, -285, 285, 285], [285, -285, -285, 285]]) {
      const p1 = toScreen(ax1, az1);
      const p2 = toScreen(ax2, az2);
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
    }

    const t = this.transit || window.transitGps;
    if (t?.activeDest && t?.routeData?.points?.length) {
      const r = t.routeData;
      ctx.strokeStyle = r.color || '#38BDF8';
      ctx.lineWidth = opts.isFull ? 3.5 : 2.5;
      ctx.setLineDash(t.mode === 'metro' ? [6, 5] : []);
      ctx.beginPath();
      const first = toScreen(r.points[0][0], r.points[0][1]);
      ctx.moveTo(first.x, first.y);
      for (let i = 1; i < r.points.length; i++) {
        const sp = toScreen(r.points[i][0], r.points[i][1]);
        ctx.lineTo(sp.x, sp.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      for (const st of r.stops || []) {
        const sp = toScreen(st.x, st.z);
        ctx.fillStyle = '#10B981';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, opts.isFull ? 4.5 : 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

        const placedBadges = [];
    const minSpacing = opts.isFull ? 18 : 20;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (t?.activeDest?.isCustomPin) {
      const cPt = toScreen(t.activeDest.x, t.activeDest.z);
      if (!opts.circular || Math.hypot(cPt.x - cx, cPt.y - cy) <= radius - 14) {
        ctx.fillStyle = '#38BDF8';
        ctx.strokeStyle = '#090d16';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cPt.x, cPt.y, opts.isFull ? 12 : 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.font = opts.isFull ? '12px "Segoe UI Emoji", Arial' : '10px "Segoe UI Emoji", Arial';
        ctx.fillText('📍', cPt.x, cPt.y + 0.5);
      }
    }

    if (t?.activeDest?.isCustomPin) {
      const cPt = toScreen(t.activeDest.x, t.activeDest.z);
      if (!opts.circular || Math.hypot(cPt.x - cx, cPt.y - cy) <= radius - 14) {
        ctx.fillStyle = '#38BDF8';
        ctx.strokeStyle = '#090d16';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cPt.x, cPt.y, opts.isFull ? 12 : 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.font = opts.isFull ? '12px "Segoe UI Emoji", Arial' : '10px "Segoe UI Emoji", Arial';
        ctx.fillText('📍', cPt.x, cPt.y + 0.5);
      }
    }

    for (const d of WORLD_DESTINATIONS) {
      const pt = toScreen(d.x, d.z);
      if (opts.circular && Math.hypot(pt.x - cx, pt.y - cy) > radius - 17) continue;

      const isSelected = t?.activeDest?.id === d.id;
      if (!isSelected && !opts.isFull && placedBadges.some((b) => Math.hypot(b.x - pt.x, b.y - pt.y) < minSpacing)) {
        continue;
      }
      placedBadges.push(pt);

      const badgeR = isSelected ? (opts.isFull ? 13 : 11) : (opts.isFull ? 10 : 8.5);
      ctx.fillStyle = isSelected ? d.color : 'rgba(15, 23, 42, 0.9)';
      ctx.strokeStyle = d.color;
      ctx.lineWidth = isSelected ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, badgeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.font = opts.isFull ? '12px "Segoe UI Emoji", Arial' : '10px "Segoe UI Emoji", Arial';
      ctx.fillText(d.emoji, pt.x, pt.y + 0.5);
    }

    const gRaw = String(
      this.state?.gender || this.state?.playerGender || this.avatarMgr?.gender || window.state?.gender || 'male'
    ).toLowerCase();
    const playerEmote = gRaw.startsWith('f') || gRaw === 'girl' || gRaw === 'woman' ? '🧍‍♀️' : '🧍‍♂️';

    const playerPt = toScreen(p.x, p.z);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(playerPt.x, playerPt.y, opts.isFull ? 13 : 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.font = opts.isFull ? '15px "Segoe UI Emoji", Arial' : '13px "Segoe UI Emoji", Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(playerEmote, playerPt.x, playerPt.y + 0.5);

    if (opts.circular) {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.arc(cx, cy, radius - 7, 0, Math.PI * 2);
      ctx.stroke();
    }

    const compassR = opts.circular ? radius - 9 : Math.min(cx, cy) - 18;
    for (const cp of COMPASS_POINTS) {
      const { rx, rz } = this._rotate2D(cp.x, cp.z, yaw);
      const lx = cx + rx * compassR;
      const ly = cy + rz * compassR;
      ctx.fillStyle = cp.color;
      ctx.font = cp.major ? '900 11px "Segoe UI", Arial, sans-serif' : '800 9.5px "Segoe UI", Arial, sans-serif';
      ctx.fillText(cp.text, lx, ly);
    }

    ctx.restore();
  }

  update() {
    this._renderMap(this.miniCtx, this.miniCanvas, {
      scale: this.miniScale * 1.45,
      rotate: true,
      circular: true,
      isFull: false
    });

    const p = this.avatarMgr?.playerRoot?.position;
    if (p && this.miniCoordsPill) {
      const gRaw = String(
        this.state?.gender || this.state?.playerGender || this.avatarMgr?.gender || window.state?.gender || 'male'
      ).toLowerCase();
      const playerEmote = gRaw.startsWith('f') || gRaw === 'girl' || gRaw === 'woman' ? '🧍‍♀️' : '🧍‍♂️';
            const quad = Math.abs(p.x) < 95 && Math.abs(p.z) < 95
        ? 'PLAZA'
        : p.x < 0
          ? (p.z > 0 ? 'NW' : 'SW')
          : (p.z > 0 ? 'NE' : 'SE');
      const label = `${playerEmote} (${Math.round(p.x)}, ${Math.round(p.z)}) • ${quad}`;
      this.miniCoordsPill.dataset.shareText = label;
      if (!this.miniCoordsPill.textContent.startsWith('✅')) {
        this.miniCoordsPill.textContent = label;
      }
    }

    if (this.isExpanded) {


      this._renderMap(this.fullCtx, this.fullCanvas, {
        scale: this.fullCanvas.width / 980,
        rotate: this.rotateWithCamera,
        circular: false,
        isFull: true
      });

      const p = this.avatarMgr?.playerRoot?.position;
      const t = this.transit || window.transitGps;
      if (p && this.coordsLabel) {
        const fareTxt = t?.routeData?.fare ? ` ($${t.routeData.fare.toFixed(2)})` : '';
        const destTxt = t?.activeDest && t?.routeData
          ? ` • ${t.activeDest.emoji} ${t.activeDest.name} [${t.mode.toUpperCase()}${fareTxt}]`
          : '';
        this.coordsLabel.innerHTML =
          `<span>📍 You: <strong>(${Math.round(p.x)}, ${Math.round(p.z)})</strong>${destTxt}</span>` +
          `<span>${this._hoverInfo || 'Click any emoji icon to route GPS'}</span>`;
      }
    }
  }
}

export default MinimapCompass8Point;
