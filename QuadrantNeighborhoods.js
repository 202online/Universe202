// Universe202/World/QuadrantNeighborhoods.js
import * as THREE from 'three';

let _activeLightUpdater = null;
let _activeAnimUpdater = null;
export const NEIGHBORHOOD_INTERACTABLES = [];

export const MANSION_CATALOG = {
  nw_est_1: { name: 'Uptown Obsidian Villa',       price: 1250000, district: 'Uptown Crest (NW)' },
  nw_est_2: { name: 'Crestview Concrete Monolith', price: 1450000, district: 'Uptown Crest (NW)' },
  nw_est_3: { name: 'Rock Creek Palazzo',           price: 1850000, district: 'Uptown Crest (NW)' },
  ne_est_1: { name: 'Norf Timber Lodge',           price: 1150000, district: 'The Norf (NE)' },
  ne_est_2: { name: 'Lotus Art Deco Estate',       price: 1650000, district: 'The Norf (NE)' },
  ne_est_3: { name: 'Apex Courtyard Villa',        price: 1500000, district: 'The Norf (NE)' },
  sw_est_1: { name: 'Potomac Palazzo',             price: 1950000, district: 'Southside Harbor (SW)' },
  sw_est_2: { name: 'Harborpoint Timber Lodge',    price: 1200000, district: 'Southside Harbor (SW)' },
  sw_est_3: { name: 'Marina Art Deco Mansion',     price: 1750000, district: 'Southside Harbor (SW)' },
  se_est_1: { name: 'Anacostia Courtyard Villa',   price: 1350000, district: 'Southside Foundry (SE)' },
  se_est_2: { name: 'Foundry Obsidian Haus',       price: 1400000, district: 'Southside Foundry (SE)' },
  se_est_3: { name: 'Sovereign Concrete Monolith', price: 1600000, district: 'Southside Foundry (SE)' }
};

export function isMansionOwned(estateId) {
  const owned = window.state?.ownedMansions || [];
  return Array.isArray(owned) && owned.includes(estateId);
}

export function updateNeighborhoodLighting(timeMode = 'GOLDEN', playerPos = null) {
  if (_activeLightUpdater) _activeLightUpdater(timeMode, playerPos);
}
export function updateNeighborhoodAnimations(dt = 0.016, playerPos = null, vehiclePos = null) {
  if (_activeAnimUpdater) _activeAnimUpdater(dt, playerPos, vehiclePos);
}
window.updateNeighborhoodLighting = updateNeighborhoodLighting;
window.updateNeighborhoodAnimations = updateNeighborhoodAnimations;
window.NEIGHBORHOOD_INTERACTABLES = NEIGHBORHOOD_INTERACTABLES;
window.MANSION_CATALOG = MANSION_CATALOG;
window.isMansionOwned = isMansionOwned;


export function buildQuadrantNeighborhoods(scene) {
  const root = new THREE.Group();
  root.name = 'QuadrantNeighborhoods';
  scene.add(root);
  NEIGHBORHOOD_INTERACTABLES.length = 0;

  const PI = Math.PI;
  const HP = PI * 0.5;

  function createProceduralSurface(type, primary, secondary, accent, repeatX = 4, repeatY = 4) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');

    const b = document.createElement('canvas');
    b.width = 256; b.height = 256;
    const bctx = b.getContext('2d');
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 256, 256);

    ctx.fillStyle = primary;
    ctx.fillRect(0, 0, 256, 256);

    if (type === 'siding') {
      const planks = 12, ph = 256 / planks;
      for (let i = 0; i < planks; i++) {
        const y = i * ph;
        ctx.fillStyle = i % 2 === 0 ? primary : secondary;
        ctx.fillRect(0, y, 256, ph - 2);
        ctx.fillStyle = accent;
        ctx.fillRect(0, y + ph - 2, 256, 2);
        bctx.fillStyle = '#b8b8b8';
        bctx.fillRect(0, y, 256, ph - 3);
        bctx.fillStyle = '#303030';
        bctx.fillRect(0, y + ph - 3, 256, 3);
      }
    } else if (type === 'brick' || type === 'ledgestone') {
      ctx.fillStyle = accent;
      ctx.fillRect(0, 0, 256, 256);
      bctx.fillStyle = '#252525';
      bctx.fillRect(0, 0, 256, 256);
      const rows = type === 'ledgestone' ? 18 : 12;
      const cols = type === 'ledgestone' ? 4 : 6;
      const rh = 256 / rows, cw = 256 / cols;
      for (let r = 0; r < rows; r++) {
        const shift = (r % 2) * (cw * 0.45);
        for (let col = -1; col <= cols; col++) {
          const shade = (r * 7 + col * 13) % 3;
          ctx.fillStyle = shade === 0 ? primary : (shade === 1 ? secondary : accent);
          ctx.fillRect(col * cw + shift + 2, r * rh + 1, cw - 3, rh - 2);
          bctx.fillStyle = shade === 0 ? '#d8d8d8' : '#a8a8a8';
          bctx.fillRect(col * cw + shift + 2, r * rh + 1, cw - 3, rh - 2);
        }
      }
    } else if (type === 'travertine') {
      for (let y = 0; y < 256; y += 4) {
        const wave = Math.sin(y * 0.08) * 14;
        ctx.fillStyle = (y % 12 === 0) ? accent : (y % 8 === 0 ? secondary : primary);
        ctx.fillRect(0, y, 256, 4);
        ctx.fillStyle = secondary;
        ctx.fillRect((128 + wave) % 256, y, 90, 2);
        bctx.fillStyle = (y % 12 === 0) ? '#686868' : '#949494';
        bctx.fillRect(0, y, 256, 4);
      }
    } else if (type === 'cedar') {
      const slats = 16, sw = 256 / slats;
      for (let i = 0; i < slats; i++) {
        const x = i * sw;
        ctx.fillStyle = i % 3 === 0 ? secondary : primary;
        ctx.fillRect(x, 0, sw - 2, 256);
        ctx.fillStyle = accent;
        ctx.fillRect(x + sw - 2, 0, 2, 256);
        bctx.fillStyle = '#c0c0c0';
        bctx.fillRect(x, 0, sw - 2, 256);
        bctx.fillStyle = '#282828';
        bctx.fillRect(x + sw - 2, 0, 2, 256);
      }
    } else if (type === 'shingle') {
      const rows = 10, cols = 8, rh = 256 / rows, cw = 256 / cols;
      for (let r = 0; r < rows; r++) {
        const shift = (r % 2) * (cw * 0.5);
        for (let col = -1; col <= cols; col++) {
          ctx.fillStyle = (r + col) % 2 === 0 ? primary : secondary;
          ctx.fillRect(col * cw + shift + 1, r * rh + 1, cw - 2, rh - 2);
          bctx.fillStyle = '#b0b0b0';
          bctx.fillRect(col * cw + shift + 1, r * rh + 1, cw - 2, rh - 3);
        }
      }
    } else {
      for (let i = 0; i < 1600; i++) {
        const x = (i * 73) % 256, y = (i * 139) % 256;
        ctx.fillStyle = i % 2 === 0 ? secondary : accent;
        ctx.fillRect(x, y, 2, 2);
        bctx.fillStyle = i % 2 === 0 ? '#969696' : '#6a6a6a';
        bctx.fillRect(x, y, 2, 2);
      }
    }

    const map = new THREE.CanvasTexture(c);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(repeatX, repeatY);
    const bumpMap = new THREE.CanvasTexture(b);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(repeatX, repeatY);
    return { map, bumpMap };
  }
    function createSidewalkConcreteTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const b = document.createElement('canvas');
    b.width = 256; b.height = 256;
    const bctx = b.getContext('2d');

    ctx.fillStyle = '#8d96a5';
    ctx.fillRect(0, 0, 256, 256);
    bctx.fillStyle = '#888888';
    bctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 2000; i++) {
      const x = (i * 73) % 256, y = (i * 139) % 256;
      ctx.fillStyle = i % 3 === 0 ? '#9aa3b2' : (i % 3 === 1 ? '#7f8897' : '#858e9d');
      ctx.fillRect(x, y, 3, 1);
      bctx.fillStyle = i % 2 === 0 ? '#989898' : '#767676';
      bctx.fillRect(x, y, 2, 1);
    }

    ctx.fillStyle = '#475569';
    bctx.fillStyle = '#242424';
    for (let j = 0; j < 256; j += 64) {
      ctx.fillRect(0, j, 256, 3);
      ctx.fillRect(j, 0, 2, 256);
      bctx.fillRect(0, j, 256, 3);
      bctx.fillRect(j, 0, 2, 256);
    }

    const map = new THREE.CanvasTexture(c);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(1, 2);
    const bumpMap = new THREE.CanvasTexture(b);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(1, 2);
    return { map, bumpMap };
  }

  function createInteriorRoomTexture() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(64, 34, 8, 64, 64, 84);
    grad.addColorStop(0, '#fff3c4');
    grad.addColorStop(0.55, '#f6ad55');
    grad.addColorStop(1, '#7c2d12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = 'rgba(30, 20, 15, 0.42)';
    ctx.fillRect(0, 0, 22, 128);
    ctx.fillRect(106, 0, 22, 128);
    ctx.fillRect(28, 92, 72, 36);
    return new THREE.CanvasTexture(c);
  }

  const streetBladeCache = new Map();
  function getStreetBladeMaterial(label) {
    if (streetBladeCache.has(label)) return streetBladeCache.get(label);
    const c = document.createElement('canvas');
    c.width = 256; c.height = 64;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0f5132';
    ctx.fillRect(0, 0, 256, 64);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 248, 56);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 34);
    const mat = new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), roughness: 0.45, metalness: 0.2 });
    streetBladeCache.set(label, mat);
    return mat;
  }

  function createStopSignMaterial() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const drawOctagon = (r, fill) => {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        const x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    };
    drawOctagon(122, '#ffffff');
    drawOctagon(112, '#cc1111');
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 72px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('STOP', 128, 134);
    return new THREE.MeshStandardMaterial({
      map: new THREE.CanvasTexture(c),
      transparent: true,
      alphaTest: 0.2,
      roughness: 0.4,
      metalness: 0.25,
      side: THREE.DoubleSide
    });
  }

  function createCourtTexture(type = 'basketball') {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    const ctx = c.getContext('2d');
    if (type === 'basketball') {
      ctx.fillStyle = '#1e3a5f';
      ctx.fillRect(0, 0, 512, 256);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(18, 18, 476, 220);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.strokeRect(22, 22, 468, 212);
      ctx.beginPath(); ctx.moveTo(256, 22); ctx.lineTo(256, 234); ctx.stroke();
      ctx.beginPath(); ctx.arc(256, 128, 32, 0, PI * 2); ctx.stroke();
      ctx.strokeRect(22, 84, 88, 88);
      ctx.strokeRect(402, 84, 88, 88);
      ctx.beginPath(); ctx.arc(110, 128, 44, -HP, HP); ctx.stroke();
      ctx.beginPath(); ctx.arc(402, 128, 44, HP, -HP); ctx.stroke();
    } else {
      ctx.fillStyle = '#14532d';
      ctx.fillRect(0, 0, 512, 256);
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(36, 28, 440, 200);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 4;
      ctx.strokeRect(36, 28, 440, 200);
      ctx.strokeRect(36, 52, 440, 152);
      ctx.beginPath(); ctx.moveTo(256, 28); ctx.lineTo(256, 228); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(136, 52); ctx.lineTo(136, 204); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(376, 52); ctx.lineTo(376, 204); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(136, 128); ctx.lineTo(376, 128); ctx.stroke();
    }
    return new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), roughness: 0.78 });
  }

  function createHelipadTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(128, 128, 102, 0, PI * 2); ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 116px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('H', 128, 134);
    return new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), roughness: 0.65 });
  }
  // ---------------------------------------------------------------------------
  // 1B. HIGH-DETAIL MANSION & FENCE PBR CANVAS TEXTURES
  // ---------------------------------------------------------------------------
  function createBoardFormedConcrete() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const b = document.createElement('canvas'); b.width = 256; b.height = 256;
    const bctx = b.getContext('2d');

    ctx.fillStyle = '#8e9296'; ctx.fillRect(0, 0, 256, 256);
    bctx.fillStyle = '#808080'; bctx.fillRect(0, 0, 256, 256);

    const planks = 8, ph = 256 / planks;
    for (let i = 0; i < planks; i++) {
      const y = i * ph;
      ctx.fillStyle = i % 2 === 0 ? '#969a9e' : '#85898d';
      ctx.fillRect(0, y + 1, 256, ph - 2);
      ctx.fillStyle = '#52565a';
      ctx.fillRect(0, y, 256, 2);
      bctx.fillStyle = '#a4a4a4';
      bctx.fillRect(0, y + 2, 256, ph - 3);
      bctx.fillStyle = '#262626';
      bctx.fillRect(0, y, 256, 2);
      // Subtle wood grain lines inside each concrete board impression
      for (let g = 0; g < 6; g++) {
        ctx.fillStyle = 'rgba(60,64,68,0.16)';
        ctx.fillRect((i * 41 + g * 37) % 200, y + 4 + g * 4, 56, 1);
      }
    }
    // Formwork tie-rod cone holes
    [[48, 48], [208, 48], [48, 176], [208, 176]].forEach(([hx, hy]) => {
      ctx.fillStyle = '#3f4347'; ctx.beginPath(); ctx.arc(hx, hy, 5, 0, PI * 2); ctx.fill();
      bctx.fillStyle = '#181818'; bctx.beginPath(); bctx.arc(hx, hy, 5, 0, PI * 2); bctx.fill();
    });
    const map = new THREE.CanvasTexture(c); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(3, 2);
    const bumpMap = new THREE.CanvasTexture(b); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(3, 2);
    return { map, bumpMap };
  }

  function createAshlarLimestone() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const b = document.createElement('canvas'); b.width = 256; b.height = 256;
    const bctx = b.getContext('2d');
    ctx.fillStyle = '#b8ad9a'; ctx.fillRect(0, 0, 256, 256);
    bctx.fillStyle = '#303030'; bctx.fillRect(0, 0, 256, 256);
    const rows = 8, cols = 3, rh = 256 / rows, cw = 256 / cols;
    for (let r = 0; r < rows; r++) {
      const shift = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        ctx.fillStyle = (r + col) % 2 === 0 ? '#e7decb' : '#dcd1bc';
        ctx.fillRect(col * cw + shift + 2, r * rh + 2, cw - 4, rh - 4);
        bctx.fillStyle = '#c8c8c8';
        bctx.fillRect(col * cw + shift + 2, r * rh + 2, cw - 4, rh - 4);
      }
    }
    const map = new THREE.CanvasTexture(c); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(3, 3);
    const bumpMap = new THREE.CanvasTexture(b); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(3, 3);
    return { map, bumpMap };
  }

  function createCncCutoutMaterial(pattern = 'maze') {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);
    ctx.fillStyle = '#181a1f';
    // Outer steel border
    ctx.fillRect(0, 0, 256, 14); ctx.fillRect(0, 242, 256, 14);
    ctx.fillRect(0, 0, 14, 256); ctx.fillRect(242, 0, 14, 256);

    if (pattern === 'tree') {
      // Tree-of-Life trunk, roots & circular branch canopy
      ctx.lineWidth = 10; ctx.strokeStyle = '#181a1f';
      ctx.beginPath(); ctx.arc(128, 128, 108, 0, PI * 2); ctx.stroke();
      ctx.fillRect(118, 115, 20, 95);
      for (let a = -1.2; a <= 1.2; a += 0.3) {
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(128, 122);
        ctx.quadraticCurveTo(128 + Math.sin(a) * 45, 85, 128 + Math.sin(a) * 92, 52 + Math.abs(a) * 24);
        ctx.stroke();
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(128, 206);
        ctx.lineTo(128 + Math.sin(a) * 76, 236);
        ctx.stroke();
      }
    } else {
      // Geometric architectural maze fretwork
      ctx.lineWidth = 9; ctx.strokeStyle = '#181a1f';
      for (let g = 32; g < 240; g += 32) {
        ctx.beginPath(); ctx.moveTo(g, 14); ctx.lineTo(g, 242); ctx.stroke();
        if ((g / 32) % 2 === 0) {
          ctx.beginPath(); ctx.moveTo(14, g); ctx.lineTo(242, g); ctx.stroke();
        }
      }
      ctx.strokeRect(48, 48, 160, 160);
      ctx.strokeRect(84, 84, 88, 88);
    }
    const tex = new THREE.CanvasTexture(c);
    return new THREE.MeshStandardMaterial({
      map: tex,
      alphaTest: 0.5,
      side: THREE.DoubleSide,
      roughness: 0.42,
      metalness: 0.75
    });
  }

  const texBoardConcrete = createBoardFormedConcrete();
  const texLimestone     = createAshlarLimestone();
  const matBoardConcrete = new THREE.MeshStandardMaterial({ map: texBoardConcrete.map, bumpMap: texBoardConcrete.bumpMap, bumpScale: 0.045, roughness: 0.86 });
  const matLimestone     = new THREE.MeshStandardMaterial({ map: texLimestone.map, bumpMap: texLimestone.bumpMap, bumpScale: 0.035, roughness: 0.74 });
  const matObsidianSteel = new THREE.MeshStandardMaterial({ color: '#1e2024', roughness: 0.32, metalness: 0.82 });
  const matBrushedAlum   = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.28, metalness: 0.85 });
  const matArtDecoWhite  = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.45, metalness: 0.08 });
  const matTerracotta    = new THREE.MeshStandardMaterial({ color: '#b4532a', roughness: 0.68, metalness: 0.05 });
  const matCncMaze       = createCncCutoutMaterial('maze');
  const matTreeOfLife    = createCncCutoutMaterial('tree');
  const matFrostedGlass  = new THREE.MeshPhysicalMaterial({
    
    color: 0xe2f1f8,
    transparent: true,
    opacity: 0.55,
    roughness: 0.65,
    metalness: 0.05,
    transmission: 0.4,
    depthWrite: false
  });
  // ---------------------------------------------------------------------------
  // 1C. POOL RIPPLE NORMAL MAP, FLAME BILLBOARD & DISTRICT MONUMENT TEXTURES
  // ---------------------------------------------------------------------------
  function createPoolRippleNormalTexture() {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgb(128,128,255)'; ctx.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 2) {
      for (let x = 0; x < 128; x += 2) {
        const nx = Math.round(128 + Math.sin(x * 0.25 + y * 0.12) * 32);
        const ny = Math.round(128 + Math.cos(y * 0.25 - x * 0.12) * 32);
        ctx.fillStyle = `rgb(${nx},${ny},255)`;
        ctx.fillRect(x, y, 2, 2);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    return tex;
  }

  function createFlameBillboardMaterial() {
    const c = document.createElement('canvas'); c.width = 64; c.height = 128;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(32, 92, 4, 32, 74, 44);
    grad.addColorStop(0, 'rgba(255, 250, 200, 0.98)');
    grad.addColorStop(0.45, 'rgba(255, 120, 15, 0.85)');
    grad.addColorStop(0.85, 'rgba(220, 38, 38, 0.35)');
    grad.addColorStop(1, 'rgba(220, 38, 38, 0.0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(32, 8);
    ctx.quadraticCurveTo(60, 68, 48, 118);
    ctx.quadraticCurveTo(32, 126, 16, 118);
    ctx.quadraticCurveTo(4, 68, 32, 8);
    ctx.fill();
    return new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(c),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
  }

  function createMonumentSignMaterial(titleText, subtitleText) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#1e242b'; ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#eab308'; ctx.lineWidth = 4; ctx.strokeRect(8, 8, 496, 112);
    ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(titleText, 256, 48);
    ctx.fillStyle = '#fde68a'; ctx.font = '600 18px Arial, sans-serif';
    ctx.fillText(subtitleText, 256, 88);
    const tex = new THREE.CanvasTexture(c);
    return new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xffdd88),
      emissiveIntensity: 0.65,
      roughness: 0.35,
      metalness: 0.55
    });
  }

  const texPoolRippleNormal = createPoolRippleNormalTexture();
  const matPoolAnimated = new THREE.MeshPhysicalMaterial({
    color: 0x06b6d4,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.38,
    normalMap: texPoolRippleNormal,
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughness: 0.08,
    metalness: 0.15,
    transparent: true,
    opacity: 0.88
  });
  const matEmberGlow    = new THREE.MeshStandardMaterial({ color: '#7c2d12', emissive: new THREE.Color(0xff5500), emissiveIntensity: 1.75, roughness: 0.7 });
  const matFlameSprite  = createFlameBillboardMaterial();
  const matSheerCurtain = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.48, roughness: 0.7, depthWrite: false, side: THREE.DoubleSide });
  const matExoticRed    = new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.20, metalness: 0.78 });
  const matExoticGold   = new THREE.MeshStandardMaterial({ color: '#ca8a04', roughness: 0.22, metalness: 0.82 });
  const matBollardGlow  = new THREE.MeshStandardMaterial({ color: '#fef3c7', emissive: new THREE.Color(0xffe4b5), emissiveIntensity: 1.45 });

  const animatedFlames = [];

  const texSidingWhite  = createProceduralSurface('siding',     '#e6e9ef', '#dce1e9', '#94a3b8', 3, 3);
  const texSidingCream  = createProceduralSurface('siding',     '#ebe2d3', '#dfd3c0', '#a89882', 3, 3);
  const texBrickRed     = createProceduralSurface('brick',      '#8c3528', '#73281d', '#cbd5e1', 4, 4);
  const texLedgeStone   = createProceduralSurface('ledgestone', '#78716c', '#57534e', '#292524', 4, 4);
  const texTravertine   = createProceduralSurface('travertine', '#dfd6c7', '#cfc3af', '#b8a992', 3, 3);
  const texStuccoWhite  = createProceduralSurface('stucco',     '#eaecf0', '#dfe3ea', '#cbd5e1', 3, 3);
  const texStuccoDark   = createProceduralSurface('stucco',     '#232934', '#1b2029', '#374151', 3, 3);
  const texCedar        = createProceduralSurface('cedar',      '#a95e2c', '#8f4c20', '#4a2511', 3, 2);
  const texShingle      = createProceduralSurface('shingle',    '#293241', '#1f2733', '#0f172a', 5, 4);
  const texSidewalk     = createSidewalkConcreteTexture();
  const texDrivePaver   = createProceduralSurface('brick',      '#646d7a', '#555e6b', '#3f4754', 3, 5);
  const texMotorCourt   = createProceduralSurface('brick',      '#7c8491', '#6b7280', '#cbd5e1', 6, 6);
  const texInteriorRoom = createInteriorRoomTexture();
  // Sunlit Warm-Gray Concrete (#dcdad5) w/ Subtle Aggregate & 5m Hairline Joints
  const texRealConcrete = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#dcdad5';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1600; i++) {
      const x = (i * 73) % 256;
      const y = (i * 137) % 256;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(130,126,118,0.10)';
      ctx.fillRect(x, y, 2, 2);
    }
    // Single faint hairline expansion joint (mapped every ~5 units along length)
    ctx.fillStyle = 'rgba(145, 140, 132, 0.32)';
    ctx.fillRect(0, 254, 256, 2);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1, 1);
    return t;
  })();

  // Safety-Yellow ADA Tactile Warning Dome Texture (#f5b800)
  const texAdaDomes = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f5b800';
    ctx.fillRect(0, 0, 256, 128);
    const step = 16;
    for (let y = 8; y < 128; y += step) {
      for (let x = 8; x < 256; x += step) {
        // Subtle drop shadow under truncated dome
        ctx.fillStyle = 'rgba(120, 82, 0, 0.45)';
        ctx.beginPath(); ctx.arc(x + 1.2, y + 1.5, 4.4, 0, PI * 2); ctx.fill();
        // Raised dome body + top highlight
        ctx.fillStyle = '#eab308';
        ctx.beginPath(); ctx.arc(x, y, 4.2, 0, PI * 2); ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(x - 1, y - 1, 2.2, 0, PI * 2); ctx.fill();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 1);
    return t;
  })();

  const mats = {
    sidewalkConc:   new THREE.MeshStandardMaterial({ map: texRealConcrete, roughness: 0.85, metalness: 0.02 }),
    curbBevel:      new THREE.MeshStandardMaterial({ color: '#cbc8c0', roughness: 0.86, metalness: 0.02 }),
    adaYellowMat:   new THREE.MeshStandardMaterial({ map: texAdaDomes, roughness: 0.65, metalness: 0.05 }),
    asphaltDark:    new THREE.MeshStandardMaterial({ color: '#1b202b', roughness: 0.88, metalness: 0.06, polygonOffset: true, polygonOffsetFactor: -1 }),
    drivewayPaver:  new THREE.MeshStandardMaterial({ map: texDrivePaver.map, bumpMap: texDrivePaver.bumpMap, bumpScale: 0.025, roughness: 0.84, polygonOffset: true, polygonOffsetFactor: -2 }),
    motorCourtMat:  new THREE.MeshStandardMaterial({ map: texMotorCourt.map, bumpMap: texMotorCourt.bumpMap, bumpScale: 0.03, roughness: 0.82, polygonOffset: true, polygonOffsetFactor: -2 }),
    sidingWhite:    new THREE.MeshStandardMaterial({ map: texSidingWhite.map, bumpMap: texSidingWhite.bumpMap, bumpScale: 0.03, roughness: 0.72 }),
    sidingCream:    new THREE.MeshStandardMaterial({ map: texSidingCream.map, bumpMap: texSidingCream.bumpMap, bumpScale: 0.03, roughness: 0.74 }),
    brickRed:       new THREE.MeshStandardMaterial({ map: texBrickRed.map, bumpMap: texBrickRed.bumpMap, bumpScale: 0.04, roughness: 0.82 }),
    ledgeStone:     new THREE.MeshStandardMaterial({ map: texLedgeStone.map, bumpMap: texLedgeStone.bumpMap, bumpScale: 0.05, roughness: 0.85 }),
    travertine:     new THREE.MeshStandardMaterial({ map: texTravertine.map, bumpMap: texTravertine.bumpMap, bumpScale: 0.03, roughness: 0.72 }),
    stuccoWhite:    new THREE.MeshStandardMaterial({ map: texStuccoWhite.map, bumpMap: texStuccoWhite.bumpMap, bumpScale: 0.02, roughness: 0.75 }),
    stuccoCharcoal: new THREE.MeshStandardMaterial({ map: texStuccoDark.map, bumpMap: texStuccoDark.bumpMap, bumpScale: 0.02, roughness: 0.72 }),
    cedarWood:      new THREE.MeshStandardMaterial({ map: texCedar.map, bumpMap: texCedar.bumpMap, bumpScale: 0.035, roughness: 0.70 }),
    boardwalkWood:  new THREE.MeshStandardMaterial({ map: texCedar.map, color: '#784824', roughness: 0.80 }),
    shingleRoof:    new THREE.MeshStandardMaterial({ map: texShingle.map, bumpMap: texShingle.bumpMap, bumpScale: 0.04, roughness: 0.82 }),
    metalTrim:      new THREE.MeshStandardMaterial({ color: '#181e28', roughness: 0.42, metalness: 0.65 }),
    galvPost:       new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.35, metalness: 0.80 }),
    whiteTrim:      new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.60 }),
    shutterNavy:    new THREE.MeshStandardMaterial({ color: '#1e3a5f', roughness: 0.65 }),
    shutterForest:  new THREE.MeshStandardMaterial({ color: '#1b4332', roughness: 0.65 }),
    wroughtIron:    new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.38, metalness: 0.82 }),
    goldTrim:       new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.30, metalness: 0.80, polygonOffset: true, polygonOffsetFactor: -2 }),
    crosswalkWhite: new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2 }),
    hydrantRed:     new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.42, metalness: 0.55 }),
    recycleBlue:    new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.55 }),
    trashCharcoal:  new THREE.MeshStandardMaterial({ color: '#27272a', roughness: 0.60 }),
    soilMulch:      new THREE.MeshStandardMaterial({ color: '#3f2e21', roughness: 0.95 }),
    glassReflect:   new THREE.MeshPhysicalMaterial({ color: 0xdff4ff, transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.15, clearcoat: 1.0, clearcoatRoughness: 0.05, depthWrite: false }),
    wineCellarMat:  new THREE.MeshStandardMaterial({ color: '#b45309', emissive: 0xffaa33, emissiveIntensity: 0.95, roughness: 0.35 }),
    interiorCoveMat: new THREE.MeshStandardMaterial({ color: '#fff7ed', emissive: 0xffcc77, emissiveIntensity: 1.15, roughness: 0.2 }),
    neonCyan:       new THREE.MeshStandardMaterial({ color: '#e0f2fe', emissive: '#00e5ff', emissiveIntensity: 1.55 }),
    ledGreen:       new THREE.MeshStandardMaterial({ color: '#dcfce7', emissive: '#22c55e', emissiveIntensity: 1.5 }),
    ledRed:         new THREE.MeshStandardMaterial({ color: '#fee2e2', emissive: '#ef4444', emissiveIntensity: 1.5 }),
    lampGlow:       new THREE.MeshStandardMaterial({ color: '#fffbeb', emissive: '#ffdd88', emissiveIntensity: 1.35 }),
    poolWater:      new THREE.MeshStandardMaterial({ color: '#06b6d4', emissive: '#0284c7', emissiveIntensity: 0.35, roughness: 0.10, metalness: 0.35 }),
    waterfallFoam:  new THREE.MeshStandardMaterial({ color: '#e0f2fe', emissive: '#7dd3fc', emissiveIntensity: 0.52, roughness: 0.2 }),
    trunkDark:      new THREE.MeshStandardMaterial({ color: '#4a3525', roughness: 0.92 }),
    foliageOak:     new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.84 }),
    foliageCherry:  new THREE.MeshStandardMaterial({ color: '#f472b6', roughness: 0.78 }),
    foliageHedge:   new THREE.MeshStandardMaterial({ color: '#166534', roughness: 0.82 }),
    foliageWillow:  new THREE.MeshStandardMaterial({ color: '#4d7c0f', roughness: 0.84 }),
    carSilver:      new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.24, metalness: 0.72 }),
    carBlack:       new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.24, metalness: 0.65 }),
    carWhite:       new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.22, metalness: 0.55 }),
    stopSignMat:    createStopSignMaterial(),
    bballCourtMat:  createCourtTexture('basketball'),
    tennisCourtMat: createCourtTexture('tennis'),
    helipadMat:     createHelipadTexture()
  };
  const windowLitMaterials = [];
  const sconceBulbMaterials = [];
  const groundSpillMaterials = [];
  const streetLampBulbs = [];
  const floodlightBulbs = [];
  const animatedGates = [];
  const animatedTurntables = [];
  const pooledLights = [];

  for (let i = 0; i < 6; i++) {
    const pl = new THREE.PointLight(0xffbb66, 0, 22, 1.7);
    scene.add(pl);
    pooledLights.push(pl);
  }
  const lightAnchorPositions = [];

  function makeRoomWindowMaterial(alwaysOnBias = 0.65) {
    const m = new THREE.MeshStandardMaterial({
      map: texInteriorRoom,
      emissiveMap: texInteriorRoom,
      emissive: new THREE.Color(0xffcc77),
      emissiveIntensity: 0.80,
      roughness: 0.35
    });
    m.userData.nightActive = Math.random() < alwaysOnBias;
    windowLitMaterials.push(m);
    return m;
  }

  const geoCache = new Map();
  const getBoxGeo = (w, h, d) => {
    const k = `b_${w.toFixed(3)}_${h.toFixed(3)}_${d.toFixed(3)}`;
    if (!geoCache.has(k)) geoCache.set(k, new THREE.BoxGeometry(w, h, d));
    return geoCache.get(k);
  };
  const getCylGeo = (rt, rb, h, seg = 12) => {
    const k = `c_${rt.toFixed(3)}_${rb.toFixed(3)}_${h.toFixed(3)}_${seg}`;
    if (!geoCache.has(k)) geoCache.set(k, new THREE.CylinderGeometry(rt, rb, h, seg));
    return geoCache.get(k);
  };

  const addBox = (par, x, y, z, w, h, d, mat, ry = 0, rx = 0, rz = 0, castShadow = true) => {
    const m = new THREE.Mesh(getBoxGeo(w, h, d), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = castShadow;
    m.receiveShadow = true;
    par.add(m);
    return m;
  };

  const addCyl = (par, x, y, z, rt, rb, h, mat, seg = 12, castShadow = true) => {
    const m = new THREE.Mesh(getCylGeo(rt, rb, h, seg), mat);
    m.position.set(x, y, z);
    m.castShadow = castShadow;
    m.receiveShadow = true;
    par.add(m);
    return m;
  };

  const instanceBatches = new Map();
  const dummyObj = new THREE.Object3D();
  function queueInstance(geo, mat, wx, wy, wz, ry = 0, sx = 1, sy = 1, sz = 1, castShadow = false) {
    const key = `${geo.uuid}_${mat.uuid}_${castShadow ? 1 : 0}`;
    if (!instanceBatches.has(key)) instanceBatches.set(key, { geo, mat, castShadow, matrices: [] });
    dummyObj.position.set(wx, wy, wz);
    dummyObj.rotation.set(0, ry, 0);
    dummyObj.scale.set(sx, sy, sz);
    dummyObj.updateMatrix();
    instanceBatches.get(key).matrices.push(dummyObj.matrix.clone());
  }
  function flushAllInstances() {
    instanceBatches.forEach(({ geo, mat, castShadow, matrices }) => {
      if (!matrices.length) return;
      const im = new THREE.InstancedMesh(geo, mat, matrices.length);
      im.castShadow = castShadow;
      im.receiveShadow = true;
      for (let i = 0; i < matrices.length; i++) im.setMatrixAt(i, matrices[i]);
      im.instanceMatrix.needsUpdate = true;
      root.add(im);
    });
  }
  // ---------------------------------------------------------------------------
  // 2. REUSABLE 3D ARCHITECTURAL HELPERS
  // ---------------------------------------------------------------------------
  function createDetailedWindow(par, x, y, z, width, height, opts = {}) {
    const { style = 'colonial', hasShutters = false, shutterMat = mats.shutterNavy, hasFlowerBox = false, seeThrough = false, ry = 0 } = opts;
    const wg = new THREE.Group();
    wg.position.set(x, y, z);
    wg.rotation.y = ry;
    par.add(wg);

    const frameMat = style === 'colonial' ? mats.whiteTrim : mats.metalTrim;
    const ft = style === 'colonial' ? 0.14 : 0.10;
    const fd = 0.18;

    addBox(wg, 0, height * 0.5 + ft * 0.5, 0.04, width + ft * 2, ft, fd, frameMat, 0, 0, 0, false);
    addBox(wg, 0, -height * 0.5 - ft * 0.5, 0.04, width + ft * 2, ft, fd, frameMat, 0, 0, 0, false);
    addBox(wg, -width * 0.5 - ft * 0.5, 0, 0.04, ft, height, fd, frameMat, 0, 0, 0, false);
    addBox(wg, width * 0.5 + ft * 0.5, 0, 0.04, ft, height, fd, frameMat, 0, 0, 0, false);
    addBox(wg, 0, -height * 0.5 - ft - 0.04, 0.10, width + ft * 2.6, 0.09, 0.26, frameMat, 0, 0, 0, false);

    if (!seeThrough) {
      const roomMat = makeRoomWindowMaterial(0.68);
      const backing = new THREE.Mesh(new THREE.PlaneGeometry(width, height), roomMat);
      backing.position.set(0, 0, -0.04);
      wg.add(backing);
    }

    const glass = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mats.glassReflect);
    glass.position.set(0, 0, 0.02);
    wg.add(glass);

    if (style === 'colonial') {
      addBox(wg, 0, 0, 0.04, width, 0.055, 0.06, mats.whiteTrim, 0, 0, 0, false);
      addBox(wg, 0, 0, 0.04, 0.055, height, 0.06, mats.whiteTrim, 0, 0, 0, false);
    } else if (width >= 2.2) {
      const panes = Math.max(2, Math.round(width / 1.4));
      for (let p = 1; p < panes; p++) {
        const mx = -width * 0.5 + (width / panes) * p;
        addBox(wg, mx, 0, 0.04, 0.065, height, 0.08, mats.metalTrim, 0, 0, 0, false);
      }
    }

    if (hasShutters) {
      const sw = Math.min(0.46, width * 0.36);
      [-1, 1].forEach((side) => {
        const sx = side * (width * 0.5 + ft + sw * 0.5 + 0.03);
        addBox(wg, sx, 0, 0.05, sw, height + 0.06, 0.07, shutterMat, 0, 0, 0, false);
      });
    }

    if (hasFlowerBox) {
      const fby = -height * 0.5 - ft - 0.16;
      addBox(wg, 0, fby, 0.18, width + 0.15, 0.22, 0.28, mats.cedarWood, 0, 0, 0, false);
      addBox(wg, 0, fby + 0.15, 0.18, width + 0.05, 0.18, 0.24, mats.foliageHedge, 0, 0, 0, false);
    }
    return wg;
  }

  function createWallSconce(par, x, y, z, ry = 0) {
    const sg = new THREE.Group();
    sg.position.set(x, y, z);
    sg.rotation.y = ry;
    par.add(sg);

    addBox(sg, 0, 0, 0.04, 0.16, 0.34, 0.08, mats.metalTrim, 0, 0, 0, false);
    const bulbMat = new THREE.MeshStandardMaterial({
      color: '#fff7ed',
      emissive: new THREE.Color(0xffaa44),
      emissiveIntensity: 1.4,
      roughness: 0.2
    });
    sconceBulbMaterials.push(bulbMat);
    addBox(sg, 0, 0.02, 0.12, 0.14, 0.24, 0.14, bulbMat, 0, 0, 0, false);

    const spillMat = new THREE.MeshBasicMaterial({
      color: 0xffaa44,
      transparent: true,
      opacity: 0.22,
      depthWrite: false
    });
    groundSpillMaterials.push(spillMat);
    const spill = new THREE.Mesh(new THREE.CircleGeometry(1.15, 14), spillMat);
    spill.rotation.x = -HP;
    spill.position.set(0, -y + 0.03, 0.55);
    sg.add(spill);
  }

  function createFrontDoor(par, x, y, z, opts = {}) {
    const { style = 'colonial', doubleDoor = false, ry = 0 } = opts;
    const dg = new THREE.Group();
    dg.position.set(x, y, z);
    dg.rotation.y = ry;
    par.add(dg);

    const frameMat = style === 'colonial' ? mats.whiteTrim : mats.metalTrim;
    const doorMat  = style === 'colonial' ? mats.shutterNavy : mats.cedarWood;
    const w = doubleDoor ? 2.1 : 1.25;
    const h = doubleDoor ? 2.75 : 2.35;

    addBox(dg, 0, h * 0.5, 0.05, w + 0.95, h + 0.45, 0.18, frameMat, 0, 0, 0, false);
    addBox(dg, 0, h * 0.5 - 0.05, 0.09, w, h - 0.1, 0.10, doorMat, 0, 0, 0, false);
    if (doubleDoor) {
      addBox(dg, 0, h * 0.5, 0.15, 0.08, h - 0.12, 0.05, frameMat, 0, 0, 0, false);
      addBox(dg, -0.18, h * 0.45, 0.18, 0.06, 0.36, 0.08, mats.goldTrim, 0, 0, 0, false);
      addBox(dg, 0.18, h * 0.45, 0.18, 0.06, 0.36, 0.08, mats.goldTrim, 0, 0, 0, false);
    } else {
      addBox(dg, 0, h * 0.68, 0.15, w * 0.68, h * 0.26, 0.04, frameMat, 0, 0, 0, false);
      addBox(dg, 0, h * 0.28, 0.15, w * 0.68, h * 0.32, 0.04, frameMat, 0, 0, 0, false);
      addBox(dg, w * 0.36, h * 0.45, 0.18, 0.06, 0.22, 0.08, mats.goldTrim, 0, 0, 0, false);
    }

    [-1, 1].forEach((side) => {
      const sx = side * (w * 0.5 + 0.24);
      const roomMat = makeRoomWindowMaterial(0.85);
      const back = new THREE.Mesh(new THREE.PlaneGeometry(0.26, h - 0.2), roomMat);
      back.position.set(sx, h * 0.5, 0.14);
      dg.add(back);
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.26, h - 0.2), mats.glassReflect);
      gl.position.set(sx, h * 0.5, 0.155);
      dg.add(gl);
    });

    createWallSconce(dg, -w * 0.5 - 0.68, 1.85, 0.12, 0);
    createWallSconce(dg, w * 0.5 + 0.68, 1.85, 0.12, 0);
  }

  function createGarageDoor(par, x, y, z, width = 4.6, height = 2.45, style = 'modern', ry = 0) {
    const gg = new THREE.Group();
    gg.position.set(x, y, z);
    gg.rotation.y = ry;
    par.add(gg);

    const trimMat = style === 'colonial' ? mats.whiteTrim : mats.metalTrim;
    addBox(gg, 0, height * 0.5, 0.05, width + 0.36, height + 0.22, 0.18, trimMat, 0, 0, 0, false);

    if (style === 'modern') {
      addBox(gg, 0, height * 0.5, 0.08, width, height, 0.08, mats.stuccoCharcoal, 0, 0, 0, false);
      for (let r = 0; r < 4; r++) {
        const py = (r + 0.5) * (height / 4);
        addBox(gg, 0, py, 0.13, width - 0.24, (height / 4) - 0.14, 0.04, mats.glassReflect, 0, 0, 0, false);
      }
    } else {
      addBox(gg, 0, height * 0.5, 0.08, width, height, 0.08, mats.whiteTrim, 0, 0, 0, false);
      [-width * 0.24, width * 0.24].forEach((px) => {
        addBox(gg, px, height * 0.36, 0.13, width * 0.42, height * 0.56, 0.04, mats.sidingWhite, 0, 0, 0, false);
        addBox(gg, px, height * 0.80, 0.13, width * 0.42, height * 0.22, 0.04, mats.glassReflect, 0, 0, 0, false);
      });
    }
    createWallSconce(gg, -width * 0.5 - 0.35, 1.95, 0.12, 0);
    createWallSconce(gg, width * 0.5 + 0.35, 1.95, 0.12, 0);
  }
    // ---------------------------------------------------------------------------
  // ---------------------------------------------------------------------------
  // 3. STREETS, SEAMLESS CONCRETE SIDEWALKS, ADA RAMPS & SLOPED DRIVEWAY APRONS
  // ---------------------------------------------------------------------------
    const ROAD_JUNCTIONS_X = [-172, -104, -36, 0, 36, 104, 172];
  const ROAD_JUNCTIONS_Z = [-384, -285, -254, -210, -172, 0, 172, 210, 254, 285, 384];

  const isInsideCornerOrRoad = (x, z) =>
    ROAD_JUNCTIONS_X.some((jx) => Math.abs(x - jx) < 6.68) ||
    ROAD_JUNCTIONS_Z.some((jz) => Math.abs(z - jz) < 6.68);

  const REGISTERED_RAMP_ZONES = [];

  function isBlockedByDrivewayOrRamp(x, z, pad = 1.0) {
    for (let i = 0; i < REGISTERED_DRIVEWAY_CUTS.length; i++) {
      const c = REGISTERED_DRIVEWAY_CUTS[i];
      if (Math.abs(x - c.x) < c.halfSpan + pad && Math.abs(z - c.z) < 3.2 + pad) return true;
    }
    for (let i = 0; i < REGISTERED_RAMP_ZONES.length; i++) {
      const r = REGISTERED_RAMP_ZONES[i];
      if (Math.abs(x - r.x) < r.r + pad && Math.abs(z - r.z) < r.r + pad) return true;
    }
    return false;
  }

  function addSlopedConcreteApron(par, x, z, rotY, width, depth, flareW, topY = 0.14, botY = 0.025, mat = mats.sidewalkConc) {
    const hw = width * 0.5, fw = flareW, base = -0.02, z0 = -depth * 0.5, z1 = depth * 0.5;
    const verts = [], uvs = [];
    const pushQuad = (a, b, c, d) => { verts.push(...a, ...b, ...c, ...a, ...c, ...d); uvs.push(0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0); };
    const pushTri  = (a, b, c) => { verts.push(...a, ...b, ...c); uvs.push(0, 1, 1, 0, 0, 0); };

    const tl = [-hw, topY, z0], tr = [hw, topY, z0], bl = [-hw, botY, z1], br = [hw, botY, z1];
    const btl = [-hw, base, z0], btr = [hw, base, z0], bbl = [-hw, base, z1], bbr = [hw, base, z1];
    pushQuad(tl, tr, br, bl); pushQuad(bl, br, bbr, bbl); pushQuad(tr, tl, btl, btr);

    if (fw > 0.01) {
      const ftl = [-hw - fw, topY, z0], fbl = [-hw - fw, topY, z1], fbbl = [-hw - fw, base, z1];
      pushTri(ftl, tl, bl); pushTri(ftl, bl, fbl); pushQuad(fbl, bl, bbl, fbbl);
      const ftr = [hw + fw, topY, z0], fbr = [hw + fw, topY, z1], fbbr = [hw + fw, base, z1];
      pushTri(tr, ftr, br); pushTri(ftr, fbr, br); pushQuad(br, fbr, fbbr, bbr);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, 0, z); mesh.rotation.y = rotY; mesh.receiveShadow = true;
    par.add(mesh);
  }

  function emitConcreteRun(par, x1, z1, x2, z2, sideSign, swWidth = 2.0, curbWidth = 0.20) {
    const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
    if (len < 0.4) return;
    const ang = Math.atan2(dx, dz), mx = (x1 + x2) * 0.5, mz = (z1 + z2) * 0.5;
    const curbDist = swWidth * 0.5 + curbWidth * 0.5;
    addBox(par, mx, 0.06, mz, swWidth, 0.16, len, mats.sidewalkConc, ang, 0, 0, false);
    addBox(par, mx - Math.cos(ang) * sideSign * curbDist, 0.07, mz + Math.sin(ang) * sideSign * curbDist, curbWidth, 0.18, len, mats.curbBevel, ang, 0, 0, false);
  }

  function buildSidewalkStrip(par, x1, z1, x2, z2, sideSign = 1) {
    const dx = x2 - x1, dz = z2 - z1, totalLen = Math.hypot(dx, dz);
    if (totalLen < 1) return;
    const ux = dx / totalLen, uz = dz / totalLen;
    let segStart = null;
    for (let d = 0; d <= totalLen; d += 0.25) {
      const px = x1 + ux * d, pz = z1 + uz * d;
      const inCut = REGISTERED_DRIVEWAY_CUTS.some((c) => Math.abs(px - c.x) < c.halfSpan && Math.abs(pz - c.z) < 1.5);
      const blocked = isInsideCornerOrRoad(px, pz) || inCut || d >= totalLen;
      if (!blocked && segStart === null) segStart = d;
      else if (blocked && segStart !== null) {
        emitConcreteRun(par, x1 + ux * segStart, z1 + uz * segStart, x1 + ux * d, z1 + uz * d, sideSign);
        segStart = null;
      }
    }
  }

  const buildCurvedRoad = (par, points, width, roadMat) => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p.x, 0.02, p.z)));
    const totalLen = curve.getLength();
    const steps = Math.max(24, Math.round(totalLen / 2.0));
    const spaced = curve.getSpacedPoints(steps);

    for (let i = 0; i < spaced.length - 1; i++) {
      const p1 = spaced[i], p2 = spaced[i + 1];
      const mx = (p1.x + p2.x) * 0.5, mz = (p1.z + p2.z) * 0.5;
      const segLen = p1.distanceTo(p2) + 0.14;
      const ang = Math.atan2(p2.x - p1.x, p2.z - p1.z);
      addBox(par, mx, 0.02, mz, width, 0.04, segLen, roadMat, ang, 0, 0, false);
      if (i % 3 === 1 && !isInsideCornerOrRoad(mx, mz)) {
        addBox(par, mx, 0.043, mz, 0.20, 0.01, segLen * 0.60, mats.goldTrim, ang, 0, 0, false);
      }
    }

     const pStart = points[0], pEnd = points[points.length - 1];
    const ang = Math.atan2(pEnd.x - pStart.x, pEnd.z - pStart.z);
    const swDist = width * 0.5 + 0.20 + 1.0;
    [-1, 1].forEach((side) => {
      const ox = Math.cos(ang) * side * swDist;
      const oz = -Math.sin(ang) * side * swDist;
      buildSidewalkStrip(par, pStart.x + ox, pStart.z + oz, pEnd.x + ox, pEnd.z + oz, side);
    });
  };

  function buildIntersectionAndCrosswalks(par, ix, iz, opts = {}) {
    const {
      roadW = 9.0, cwNorth = true, cwSouth = true, cwEast = true, cwWest = true,
      nsStreetName = 'OAK ST', ewStreetName = 'MAPLE AVE', stopDirs = [], hasStreetlight = false
    } = opts;

    const halfR = roadW * 0.5, swW = 2.0, cOff = halfR + 0.20 + swW * 0.5;
    [-1, 1].forEach((sx) => {
      [-1, 1].forEach((sz) => {
        const cx = ix + sx * cOff, cz = iz + sz * cOff;
        addBox(par, cx, 0.06, cz, swW, 0.16, swW, mats.sidewalkConc, 0, 0, 0, false);
        REGISTERED_RAMP_ZONES.push({ x: cx, z: cz, r: 2.4 });

        if ((sz > 0 && cwNorth) || (sz < 0 && cwSouth)) {
          addSlopedConcreteApron(par, ix + sx * (halfR + 0.60), cz, sx > 0 ? -HP : HP, 1.4, 1.2, 0.4, 0.14, 0.025, mats.sidewalkConc);
          addBox(par, ix + sx * (halfR + 0.40), 0.055, cz, 0.80, 0.015, 1.4, mats.adaYellowMat, 0, 0, sx * 0.095, false);
        }
        if ((sx > 0 && cwEast) || (sx < 0 && cwWest)) {
          addSlopedConcreteApron(par, cx, iz + sz * (halfR + 0.60), sz > 0 ? PI : 0, 1.4, 1.2, 0.4, 0.14, 0.025, mats.sidewalkConc);
          addBox(par, cx, 0.055, iz + sz * (halfR + 0.40), 1.4, 0.015, 0.80, mats.adaYellowMat, 0, -sz * 0.095, 0, false);
        }
      });
    });

    const drawZebra = (cx, cz, horizontal) => {
      for (let s = -3.2; s <= 3.2; s += 1.28) {
        if (horizontal) addBox(par, cx + s, 0.058, cz, 0.65, 0.016, 2.4, mats.crosswalkWhite, 0, 0, 0, false);
        else addBox(par, cx, 0.058, cz + s, 2.4, 0.016, 0.65, mats.crosswalkWhite, 0, 0, 0, false);
      }
    };
// --- START: Quadrant Neighborhood Painted Turn Arrows ---
    if (cwNorth) drawZebra(ix, iz + cOff, true);
    if (cwSouth) drawZebra(ix, iz - cOff, true);
    if (cwEast)  drawZebra(ix + cOff, iz, false);
    if (cwWest)  drawZebra(ix - cOff, iz, false);

    // Larger painted pavement turn arrows 11.2m before the intersection in each incoming right-hand lane
    const getNeighArrowMat = (kind, hexColor = '#f8fafc') => {
      const key = `neigh_arrow_${kind}_${hexColor}`;
      if (streetBladeCache.has(key)) return streetBladeCache.get(key);
      const c = document.createElement('canvas');
      c.width = 128; c.height = 256;
      const k = c.getContext('2d');
      k.clearRect(0, 0, 128, 256);
      k.fillStyle = hexColor;
      k.strokeStyle = hexColor;
      k.lineCap = 'round';
      k.lineJoin = 'round';

      const drawHead = (hx, hy, ang) => {
        k.save();
        k.translate(hx, hy);
        k.rotate(ang);
        k.beginPath();
        k.moveTo(0, -24);
        k.lineTo(-22, 12);
        k.lineTo(22, 12);
        k.closePath();
        k.fill();
        k.restore();
      };

      if (kind === 'BOTH') {
        k.lineWidth = 17;
        k.beginPath();
        k.moveTo(64, 236); k.lineTo(64, 124);
        k.moveTo(64, 146); k.quadraticCurveTo(64, 92, 28, 92);
        k.moveTo(64, 146); k.quadraticCurveTo(64, 92, 100, 92);
        k.stroke();
        drawHead(20, 92, -HP);
        drawHead(108, 92, HP);
      } else {
        const dir = kind === 'STRAIGHT_LEFT' ? -1 : 1;
        const stemX = dir < 0 ? 80 : 48;
        k.lineWidth = 17;
        k.beginPath();
        k.moveTo(stemX, 236); k.lineTo(stemX, 54);
        k.moveTo(stemX, 156); k.quadraticCurveTo(stemX, 106, stemX + dir * 36, 106);
        k.stroke();
        drawHead(stemX, 40, 0);
        drawHead(stemX + dir * 44, 106, dir * HP);
      }

      const tx = new THREE.CanvasTexture(c);
      tx.colorSpace = THREE.SRGBColorSpace;
      const mat = new THREE.MeshBasicMaterial({
        map: tx, transparent: true, opacity: 0.96,
        polygonOffset: true, polygonOffsetFactor: -3, depthWrite: false
      });
      streetBladeCache.set(key, mat);
      return mat;
    };

    const placeTurnArrow = (ax, az, rotY, kind, hexColor) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 3.5), getNeighArrowMat(kind, hexColor));
      m.rotation.order = 'YXZ';
      m.rotation.y = rotY;
      m.rotation.x = -HP;
      m.position.set(ax, 0.056, az);
      par.add(m);
    };

    const laneOff = halfR * 0.5;
    const arrowBack = cOff + 4.4;
    // North leg (+Z, heading South -Z): right-hand lane is -X
    if (cwNorth) {
      const isCorner = !cwSouth;
      placeTurnArrow(ix - laneOff, iz + arrowBack, PI, isCorner ? 'BOTH' : 'STRAIGHT_LEFT', isCorner ? '#FBBF24' : '#f8fafc');
    }
    // South leg (-Z, heading North +Z): right-hand lane is +X
    if (cwSouth) {
      const isCorner = !cwNorth;
      placeTurnArrow(ix + laneOff, iz - arrowBack, 0, isCorner ? 'BOTH' : 'STRAIGHT_LEFT', isCorner ? '#FBBF24' : '#f8fafc');
    }
    // East leg (+X, heading West -X): right-hand lane is +Z
    if (cwEast) {
      const isCorner = !cwWest;
      placeTurnArrow(ix + arrowBack, iz + laneOff, -HP, isCorner ? 'BOTH' : 'STRAIGHT_LEFT', isCorner ? '#FBBF24' : '#f8fafc');
    }
    // West leg (-X, heading East +X): right-hand lane is -Z
    if (cwWest) {
      const isCorner = !cwEast;
      placeTurnArrow(ix - arrowBack, iz - laneOff, HP, isCorner ? 'BOTH' : 'STRAIGHT_LEFT', isCorner ? '#FBBF24' : '#f8fafc');
    }
// --- END: Quadrant Neighborhood Painted Turn Arrows ---

    const poleX = ix + cOff + 1.35, poleZ = iz + cOff + 1.35;
    if (hasStreetlight) buildSingleStreetlight(par, poleX, poleZ, -HP);
    else addCyl(par, poleX, 2.35, poleZ, 0.05, 0.06, 4.9, mats.galvPost, 8, false);
    addBox(par, poleX, 4.75, poleZ, 1.55, 0.32, 0.08, getStreetBladeMaterial(ewStreetName), 0, 0, 0, false);
    addBox(par, poleX, 5.08, poleZ, 0.08, 0.32, 1.55, getStreetBladeMaterial(nsStreetName), 0, 0, 0, false);

    stopDirs.forEach((dir) => {
      let sx = ix, sz = iz, ry = 0;
      if (dir === 'N') { sx = ix - cOff - 1.15; sz = iz + cOff + 1.15; ry = 0; }
      if (dir === 'S') { sx = ix + cOff + 1.15; sz = iz - cOff - 1.15; ry = PI; }
      if (dir === 'E') { sx = ix + cOff + 1.15; sz = iz + cOff + 1.15; ry = HP; }
      if (dir === 'W') { sx = ix - cOff - 1.15; sz = iz - cOff - 1.15; ry = -HP; }
      addCyl(par, sx, 1.35, sz, 0.045, 0.045, 2.9, mats.galvPost, 8, false);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.82), mats.stopSignMat);
      sign.position.set(sx, 2.75, sz); sign.rotation.y = ry; par.add(sign);
    });
  }

  function buildSingleStreetlight(par, x, z, armRotY = 0) {
    if (isOnSidewalkPath(x, z) || isBlockedByDrivewayOrRamp(x, z, 1.0)) return;
    addCyl(par, x, 2.35, z, 0.07, 0.14, 4.6, mats.wroughtIron, 8, true);
    addBox(par, x + Math.sin(armRotY) * 0.65, 4.65, z + Math.cos(armRotY) * 0.65, 0.12, 0.10, 1.35, mats.wroughtIron, armRotY, 0, 0, false);
    const bulbMat = new THREE.MeshStandardMaterial({ color: '#fffbeb', emissive: 0xffdd88, emissiveIntensity: 1.45, roughness: 0.2 });
    streetLampBulbs.push(bulbMat);
    const lx = x + Math.sin(armRotY) * 1.15, lz = z + Math.cos(armRotY) * 1.15;
    addBox(par, lx, 4.52, lz, 0.34, 0.26, 0.34, bulbMat, armRotY, 0, 0, false);
    lightAnchorPositions.push(new THREE.Vector3(lx, 4.1, lz));
  }

  const geoMulchPad   = getBoxGeo(1.45, 0.06, 1.45);
  const geoTreeTrunk  = getCylGeo(0.18, 0.28, 3.4, 8);
  const geoTreeCanopy = new THREE.DodecahedronGeometry(1.95, 1);
  const geoHydrantB   = getCylGeo(0.16, 0.19, 0.68, 10);
  const geoHydrantTop = getCylGeo(0.08, 0.16, 0.18, 10);
  const geoHydrantNoz = getCylGeo(0.06, 0.06, 0.44, 8);
  const geoMailPost   = getBoxGeo(0.10, 1.05, 0.10);
  const geoMailBox    = getBoxGeo(0.24, 0.26, 0.48);

  function addStreetTree(x, z, foliageMat = mats.foliageOak) {
    if (isOnSidewalkPath(x, z) || isBlockedByDrivewayOrRamp(x, z, 1.4)) return;
    queueInstance(geoMulchPad, mats.soilMulch, x, 0.05, z, 0, 1, 1, 1, false);
    queueInstance(geoTreeTrunk, mats.trunkDark, x, 1.72, z, 0, 1, 1, 1, true);
    queueInstance(geoTreeCanopy, foliageMat, x, 4.12, z, Math.random() * PI, 1, 1, 1, true);
  }
  function addFireHydrant(x, z) {
    if (isOnSidewalkPath(x, z) || isBlockedByDrivewayOrRamp(x, z, 1.0)) return;
    queueInstance(geoHydrantB, mats.hydrantRed, x, 0.38, z, 0, 1, 1, 1, false);
    queueInstance(geoHydrantTop, mats.hydrantRed, x, 0.78, z, 0, 1, 1, 1, false);
    queueInstance(geoHydrantNoz, mats.galvPost, x, 0.48, z, HP, 1, 1, 1, false);
  }
  function addCurbsideMailbox(x, z, ry = 0) {
    if (isOnSidewalkPath(x, z)) return;
    queueInstance(geoMailPost, mats.cedarWood, x, 0.54, z, ry, 1, 1, 1, false);
    queueInstance(geoMailBox, mats.stuccoCharcoal, x, 1.10, z, ry, 1, 1, 1, false);
  }

  // ---------------------------------------------------------------------------
  // 4. MID-TO-UPPER TIER RESIDENTIAL YARDS & 2-TO-3 STORY MODERN / COLONIAL HOMES
  // ---------------------------------------------------------------------------
  const geoBinBody    = getBoxGeo(0.56, 0.92, 0.62);
  const geoBinLid     = getBoxGeo(0.60, 0.10, 0.66);
  const geoPicketPost = getBoxGeo(0.16, 1.35, 0.16);
  const geoPicketSlat = getBoxGeo(0.10, 1.15, 0.06);

  function addTrashAndRecyclingBins(wx, wz, ry = 0) {
    const ox = Math.cos(ry) * 0.42;
    const oz = -Math.sin(ry) * 0.42;
    queueInstance(geoBinBody, mats.trashCharcoal, wx - ox, 0.56, wz - oz, ry);
    queueInstance(geoBinLid, mats.trashCharcoal, wx - ox, 1.05, wz - oz, ry);
    queueInstance(geoBinBody, mats.recycleBlue, wx + ox, 0.56, wz + oz, ry);
    queueInstance(geoBinLid, mats.recycleBlue, wx + ox, 1.05, wz + oz, ry);
  }
    const isOnSidewalkPath = (x, z) =>
    ROAD_JUNCTIONS_X.some((jx) => Math.abs(x - jx) >= 4.4 && Math.abs(x - jx) <= 7.0) ||
    ROAD_JUNCTIONS_Z.some((jz) => Math.abs(z - jz) >= 4.4 && Math.abs(z - jz) <= 7.0);

    const REGISTERED_DRIVEWAY_CUTS = [];

   function buildRegisteredDrivewayAprons(par) {
    REGISTERED_DRIVEWAY_CUTS.forEach((cut) => {
      const w = (cut.halfSpan - 0.55) * 2.0;
      const rotY = Math.atan2(cut.faceDirX, cut.faceDirZ);
      addSlopedConcreteApron(par, cut.x, cut.z, rotY, w, 2.0, 0.50, 0.14, 0.025, mats.sidewalkConc);
    });
  }

  function snapDrivewayToStreet(wx, wz, width) {
    const streetsZ = [-285, -254, -210, -172, 172, 210, 254, 285];
    let bestZ = streetsZ[0], bestDist = Infinity;
    for (let i = 0; i < streetsZ.length; i++) {
      const d = Math.abs(wz - streetsZ[i]);
      if (d < bestDist) { bestDist = d; bestZ = streetsZ[i]; }
    }
    const sideSign = wz >= bestZ ? 1 : -1;
    const swCenterZ = bestZ + sideSign * 5.70;
    REGISTERED_DRIVEWAY_CUTS.push({
      x: wx, z: swCenterZ, halfSpan: width * 0.5 + 0.55,
      faceDirX: 0, faceDirZ: -sideSign, backEdgeZ: bestZ + sideSign * 6.70
    });
    return { swCenterZ, backEdgeZ: bestZ + sideSign * 6.70, sideSign };
  }

  function buildResidentialLotYard(h, wx, wz, rotY, opts = {}) {
    const {
      lotW = 21.5,
      lotD = 19.5,
      driveX = -5.4,
      doorX = 1.4,
      porchDepth = 2.6,
      family = 'colonial', // 'colonial' | 'modern'
      hasPatioSet = true
    } = opts;

    const hw = lotW * 0.5, hd = lotD * 0.5;
    addBox(h, 0, 0.015, 0.5, lotW, 0.03, lotD, mats.foliageHedge, 0, 0, 0, false);
    addBox(h, 0, 0.03, 0.2, lotW - 1.4, 0.03, lotD - 1.4, mats.foliageOak, 0, 0, 0, false);

    // Continuous Driveway Snapped Flush to Nearest Street Sidewalk + Sloped Curb Cut Apron
    const cosR = Math.cos(rotY), sinR = Math.sin(rotY);
    const frontWx = wx + driveX * cosR + 10.0 * sinR;
    const frontWz = wz - driveX * sinR + 10.0 * cosR;
    const snap = snapDrivewayToStreet(frontWx, frontWz, 4.8);
    const localBackZ = Math.abs(snap.backEdgeZ - wz);
    const driveLen = Math.max(4.0, localBackZ - 3.8);
    addBox(h, driveX, 0.06, 3.8 + driveLen * 0.5, 4.8, 0.16, driveLen, mats.drivewayPaver, 0, 0, 0, false);

    // Front Porch Walkway Snapped Flush to Sidewalk
    const walkStart = 3.8 + porchDepth * 0.5;
    const walkLen   = Math.max(2.0, localBackZ - walkStart);
    addBox(h, doorX, 0.06, walkStart + walkLen * 0.5, 2.1, 0.16, walkLen, mats.sidewalkConc, 0, 0, 0, false);

    // Detailed Perimeter Fencing (White Picket / Wrought Iron for Colonials; Horizontal Cedar/Metal Slats for Modern)
    const isCol = family === 'colonial';
    const postMat = isCol ? mats.whiteTrim : mats.metalTrim;
    const railMat = isCol ? mats.whiteTrim : mats.cedarWood;

    // Back & Side Rails + Posts
    [-0.35, -0.85].forEach((ryOff) => {
      addBox(h, 0, 1.35 + ryOff, -hd, lotW, 0.08, 0.08, railMat, 0, 0, 0, false);
      addBox(h, -hw, 1.35 + ryOff, -1.0, 0.08, 0.08, lotD - 2.0, railMat, 0, 0, 0, false);
      addBox(h, hw, 1.35 + ryOff, -1.0, 0.08, 0.08, lotD - 2.0, railMat, 0, 0, 0, false);
    });
    if (!isCol) {
      addBox(h, 0, 1.25, -hd, lotW, 0.14, 0.06, mats.metalTrim, 0, 0, 0, false);
      addBox(h, -hw, 1.25, -1.0, 0.06, 0.14, lotD - 2.0, mats.metalTrim, 0, 0, 0, false);
      addBox(h, hw, 1.25, -1.0, 0.06, 0.14, lotD - 2.0, mats.metalTrim, 0, 0, 0, false);
    }

    // Front Yard Decorative Fence with Clean Openings for Driveway & Front Walkway
    const frontZ = hd - 1.4;
    const segments = [
      [-hw, Math.min(driveX - 2.7, doorX - 1.4)],
      [Math.min(driveX + 2.7, doorX - 1.4), Math.max(driveX - 2.7, doorX - 1.4)],
      [Math.max(driveX + 2.7, doorX + 1.4), hw]
    ];
    segments.forEach(([x0, x1]) => {
      if (x1 - x0 < 1.2) return;
      const midX = (x0 + x1) * 0.5;
      addBox(h, midX, 0.72, frontZ, x1 - x0, 0.07, 0.07, railMat, 0, 0, 0, false);
      addBox(h, midX, 0.35, frontZ, x1 - x0, 0.07, 0.07, railMat, 0, 0, 0, false);
      for (let px = x0; px <= x1; px += 0.55) {
        const wPos = new THREE.Vector3(px, 0.62, frontZ).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
        queueInstance(geoPicketSlat, isCol ? mats.whiteTrim : mats.cedarWood, wx + wPos.x, 0.62, wz + wPos.z, rotY);
      }
    });

    // Corner & Gate Posts
    [[-hw, -hd], [hw, -hd], [-hw, frontZ], [hw, frontZ]].forEach(([px, pz]) => {
      const wPos = new THREE.Vector3(px, 0.72, pz).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
      queueInstance(geoPicketPost, postMat, wx + wPos.x, 0.72, wz + wPos.z, rotY);
    });

    // Curbside Mailbox Next to Driveway Apron + Rolling Trash & Recycling Bins Tucked Beside Garage
    const mbLocal = new THREE.Vector3(driveX + (driveX < 0 ? -2.9 : 2.9), 0, 10.6).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
    addCurbsideMailbox(wx + mbLocal.x, wz + mbLocal.z, rotY);

    const binLocal = new THREE.Vector3(driveX + (driveX < 0 ? -3.4 : 3.4), 0, 1.8).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
    addTrashAndRecyclingBins(wx + binLocal.x, wz + binLocal.z, rotY + HP);

    // Front Hedges & Ornamental Shrubs
    const hedgeX = driveX < 0 ? 5.6 : -5.6;
    addBox(h, hedgeX, 0.42, 7.6, 4.8, 0.72, 0.85, mats.foliageHedge, 0, 0, 0, false);
    addCyl(h, hedgeX + 2.0, 0.55, 5.8, 0.55, 0.42, 0.95, mats.foliageOak, 10, false);

    // Backyard Patio Deck Pad + Outdoor Umbrella Table, Lounge Chairs & Grill
    if (hasPatioSet) {
      addBox(h, 2.2, 0.08, -6.6, 7.6, 0.10, 4.4, isCol ? mats.boardwalkWood : mats.travertine, 0, 0, 0, false);
      // Patio Table + Sun Umbrella
      addCyl(h, 1.4, 0.48, -6.5, 0.95, 0.95, 0.08, mats.whiteTrim, 14, false);
      addCyl(h, 1.4, 0.28, -6.5, 0.08, 0.12, 0.45, mats.metalTrim, 8, false);
      addCyl(h, 1.4, 1.35, -6.5, 0.04, 0.04, 2.2, mats.metalTrim, 8, false);
      const umb = new THREE.Mesh(new THREE.ConeGeometry(1.65, 0.55, 12), isCol ? mats.shutterNavy : mats.sidingCream);
      umb.position.set(1.4, 2.45, -6.5);
      h.add(umb);
      // 2 Outdoor Chairs + BBQ Grill
      addBox(h, 0.2, 0.35, -6.5, 0.55, 0.48, 0.55, mats.cedarWood, 0, 0, 0, false);
      addBox(h, 2.6, 0.35, -6.5, 0.55, 0.48, 0.55, mats.cedarWood, 0, 0, 0, false);
      addBox(h, 4.6, 0.55, -6.2, 1.25, 0.95, 0.65, mats.stuccoCharcoal, 0, 0, 0, false);
    }
  }
    const buildMidTierHome = (par, cfg) => {
    const { x, z, rotY, style, scale = 1.0, scaleZ = scale } = cfg;
    const h = new THREE.Group();
    h.position.set(x, 0.04, z);
    h.rotation.y = rotY;
    h.scale.set(scale, scale, scaleZ);
    par.add(h);

    lightAnchorPositions.push(new THREE.Vector3(x, 3.2, z));

    if (style === 'modern_cantilever') {
      buildResidentialLotYard(h, x, z, rotY, { driveX: -5.4, doorX: 1.8, porchDepth: 2.2, family: 'modern', hasPatioSet: true });
      addBox(h, 0.4, 0.22, -0.2, 16.4, 0.44, 8.8, mats.travertine);
      addBox(h, -5.4, 1.9, 0.4, 5.4, 3.4, 8.0, mats.stuccoCharcoal);
      createGarageDoor(h, -5.4, 0.35, 4.45, 4.5, 2.45, 'modern', 0);
      addBox(h, 2.2, 1.9, -0.2, 10.2, 3.4, 8.4, mats.stuccoCharcoal);
      addBox(h, 1.8, 0.22, 4.6, 3.2, 0.44, 1.6, mats.travertine);
      createFrontDoor(h, 1.8, 0.44, 4.05, { style: 'modern' });
      createDetailedWindow(h, 5.2, 2.0, 4.05, 2.8, 2.2, { style: 'modern' });
      addBox(h, 0.8, 5.3, 0.4, 17.6, 3.2, 9.6, mats.stuccoWhite);
      addBox(h, 0.8, 6.98, 0.4, 18.0, 0.24, 10.0, mats.metalTrim);
      createDetailedWindow(h, -4.6, 5.3, 5.25, 4.4, 2.2, { style: 'modern' });
      createDetailedWindow(h, 1.8, 5.3, 5.25, 3.6, 2.2, { style: 'modern' });
      createDetailedWindow(h, 6.4, 5.3, 5.25, 2.8, 2.2, { style: 'modern' });
      addBox(h, -1.2, 8.4, -0.6, 10.4, 2.8, 7.6, mats.cedarWood);
      addBox(h, -1.2, 9.88, -0.6, 10.8, 0.22, 8.0, mats.metalTrim);
      createDetailedWindow(h, -1.2, 8.4, 3.25, 6.8, 2.0, { style: 'modern' });
      addBox(h, 4.8, 7.55, 5.15, 9.6, 0.95, 0.12, mats.glassReflect, 0, 0, 0, false);
    } else if (style === 'colonial_georgian') {
      buildResidentialLotYard(h, x, z, rotY, { driveX: -5.6, doorX: 1.2, porchDepth: 2.6, family: 'colonial', hasPatioSet: true });
      addBox(h, 0.6, 0.25, -0.2, 16.8, 0.50, 8.8, mats.travertine);
      addBox(h, -5.6, 2.0, 0.4, 5.2, 3.6, 7.8, mats.sidingWhite);
      addBox(h, -5.6, 4.5, 0.4, 5.8, 0.28, 8.6, mats.shingleRoof, 0, 0, 0.35);
      createGarageDoor(h, -5.6, 0.45, 4.35, 4.3, 2.4, 'colonial', 0);
      addBox(h, 1.6, 3.8, -0.2, 10.6, 7.0, 8.4, mats.brickRed);
      addBox(h, 1.6, 7.8, -2.2, 11.6, 0.32, 5.4, mats.shingleRoof, 0, 0.48, 0);
      addBox(h, 1.6, 7.8, 2.2, 11.6, 0.32, 5.4, mats.shingleRoof, 0, -0.48, 0);
      addBox(h, 1.6, 7.15, 4.45, 11.6, 0.24, 0.16, mats.whiteTrim);
      [-3.5, 6.7].forEach((cx) => addBox(h, cx, 5.8, -0.2, 0.85, 9.2, 1.1, mats.brickRed));
      [-3.6, 6.8].forEach((dx) => addCyl(h, dx, 3.6, 4.15, 0.06, 0.06, 6.8, mats.whiteTrim, 8, false));
      [-1.4, 4.6].forEach((dx) => {
        addBox(h, dx, 7.9, 2.2, 2.2, 1.8, 2.6, mats.sidingWhite);
        addBox(h, dx, 8.9, 2.2, 2.5, 0.24, 2.9, mats.shingleRoof);
        createDetailedWindow(h, dx, 7.9, 3.55, 1.1, 1.2, { style: 'colonial' });
      });
      addBox(h, 1.2, 0.28, 4.9, 4.6, 0.52, 2.4, mats.travertine);
      addBox(h, 1.2, 0.14, 6.4, 3.2, 0.26, 1.0, mats.travertine);
      addBox(h, 1.2, 3.55, 4.9, 5.0, 0.26, 2.7, mats.shingleRoof, 0, -0.22, 0);
      [-0.8, 3.2].forEach((px) => addCyl(h, px, 1.95, 5.85, 0.16, 0.20, 3.0, mats.whiteTrim, 12));
      createFrontDoor(h, 1.2, 0.52, 4.05, { style: 'colonial' });
      [-1.8, 4.6].forEach((wx) => {
        createDetailedWindow(h, wx, 2.1, 4.05, 1.45, 1.75, { style: 'colonial', hasShutters: true, shutterMat: mats.shutterNavy, hasFlowerBox: true });
        createDetailedWindow(h, wx, 5.3, 4.05, 1.45, 1.75, { style: 'colonial', hasShutters: true, shutterMat: mats.shutterNavy });
      });
      createDetailedWindow(h, 1.2, 5.3, 4.05, 1.45, 1.75, { style: 'colonial', hasShutters: true, shutterMat: mats.shutterNavy });
    } else if (style === 'modern_glass_villa') {
      buildResidentialLotYard(h, x, z, rotY, { driveX: 5.6, doorX: -1.6, porchDepth: 2.2, family: 'modern', hasPatioSet: true });
      addBox(h, -0.4, 0.22, -0.2, 16.4, 0.44, 8.8, mats.travertine);
      addBox(h, 5.6, 1.9, 0.4, 5.4, 3.4, 8.0, mats.stuccoWhite);
      createGarageDoor(h, 5.6, 0.35, 4.45, 4.5, 2.45, 'modern', 0);
      addBox(h, -2.0, 5.1, -0.2, 10.6, 9.6, 8.4, mats.stuccoWhite);
      addBox(h, -2.0, 10.0, -0.2, 11.2, 0.26, 9.0, mats.metalTrim);
      addBox(h, -2.0, 3.65, 0.2, 11.0, 0.28, 9.2, mats.cedarWood);
      addBox(h, -2.0, 6.85, 0.2, 11.0, 0.28, 9.2, mats.cedarWood);
      addBox(h, -1.6, 0.22, 4.6, 3.2, 0.44, 1.6, mats.travertine);
      createFrontDoor(h, -1.6, 0.44, 4.05, { style: 'modern' });
      createDetailedWindow(h, -5.0, 2.0, 4.05, 2.6, 2.3, { style: 'modern' });
      createDetailedWindow(h, -2.0, 5.2, 4.05, 8.6, 2.4, { style: 'modern' });
      createDetailedWindow(h, -2.0, 8.4, 4.05, 8.6, 2.4, { style: 'modern' });
      addBox(h, 5.6, 4.2, 4.35, 5.2, 0.95, 0.12, mats.glassReflect, 0, 0, 0, false);
    } else if (style === 'colonial_craftsman') {
      buildResidentialLotYard(h, x, z, rotY, { driveX: -5.6, doorX: 1.4, porchDepth: 2.8, family: 'colonial', hasPatioSet: true });
      addBox(h, 0.6, 0.25, -0.2, 16.8, 0.50, 8.8, mats.travertine);
      addBox(h, -5.6, 2.0, 0.4, 5.2, 3.6, 7.8, mats.sidingCream);
      addBox(h, -5.6, 4.5, 0.4, 5.8, 0.28, 8.6, mats.shingleRoof, 0, 0, 0.35);
      createGarageDoor(h, -5.6, 0.45, 4.35, 4.3, 2.4, 'colonial', 0);
      addBox(h, 1.6, 3.8, -0.2, 10.6, 7.0, 8.4, mats.sidingCream);
      addBox(h, 1.6, 7.8, -2.2, 11.6, 0.32, 5.4, mats.shingleRoof, 0, 0.48, 0);
      addBox(h, 1.6, 7.8, 2.2, 11.6, 0.32, 5.4, mats.shingleRoof, 0, -0.48, 0);
      addBox(h, 4.4, 4.4, 1.4, 4.8, 7.4, 6.2, mats.sidingCream);
      addBox(h, 4.4, 8.6, 1.4, 5.4, 0.28, 6.8, mats.shingleRoof);
      addBox(h, -3.4, 5.6, -0.2, 0.95, 9.0, 1.1, mats.ledgeStone);
      addCyl(h, 6.8, 3.6, 4.45, 0.06, 0.06, 6.8, mats.whiteTrim, 8, false);
      addBox(h, -0.4, 0.28, 5.0, 7.4, 0.52, 2.4, mats.boardwalkWood);
      addBox(h, 1.4, 0.14, 6.5, 3.2, 0.26, 1.0, mats.boardwalkWood);
      addBox(h, -0.4, 3.55, 5.0, 7.8, 0.26, 2.7, mats.shingleRoof, 0, -0.22, 0);
      [-3.6, -0.6, 2.8].forEach((px) => addCyl(h, px, 1.95, 5.95, 0.16, 0.22, 3.0, mats.whiteTrim, 10));
      addBox(h, -2.1, 1.05, 5.95, 2.8, 0.78, 0.10, mats.whiteTrim, 0, 0, 0, false);
      createFrontDoor(h, 1.4, 0.52, 4.05, { style: 'colonial' });
      createDetailedWindow(h, -1.8, 2.1, 4.05, 1.5, 1.75, { style: 'colonial', hasShutters: true, shutterMat: mats.shutterForest, hasFlowerBox: true });
      createDetailedWindow(h, -1.8, 5.3, 4.05, 1.5, 1.75, { style: 'colonial', hasShutters: true, shutterMat: mats.shutterForest });
      createDetailedWindow(h, 1.4, 5.3, 4.05, 1.4, 1.75, { style: 'colonial', hasShutters: true, shutterMat: mats.shutterForest });
      createDetailedWindow(h, 4.4, 2.1, 4.55, 1.6, 1.80, { style: 'colonial', hasShutters: true, shutterMat: mats.shutterForest, hasFlowerBox: true });
      createDetailedWindow(h, 4.4, 5.3, 4.55, 1.6, 1.80, { style: 'colonial', hasShutters: true, shutterMat: mats.shutterForest });
    } else {
      buildResidentialLotYard(h, x, z, rotY, { driveX: -5.4, doorX: 1.6, porchDepth: 2.2, family: 'modern', hasPatioSet: true });
      addBox(h, 0.4, 0.22, -0.2, 16.4, 0.44, 8.8, mats.travertine);
      addBox(h, -5.4, 1.9, 0.4, 5.4, 3.4, 8.0, mats.travertine);
      createGarageDoor(h, -5.4, 0.35, 4.45, 4.5, 2.45, 'modern', 0);
      addBox(h, 2.0, 3.6, -0.2, 10.4, 6.8, 8.4, mats.stuccoCharcoal);
      addBox(h, 2.0, 7.1, -0.2, 11.0, 0.26, 9.0, mats.metalTrim);
      addBox(h, 0.4, 8.4, -0.6, 9.4, 2.6, 7.4, mats.stuccoWhite);
      addBox(h, 0.4, 9.78, -0.6, 9.8, 0.22, 7.8, mats.metalTrim);
      addBox(h, 1.6, 0.22, 4.6, 3.2, 0.44, 1.6, mats.travertine);
      createFrontDoor(h, 1.6, 0.44, 4.05, { style: 'modern' });
      createDetailedWindow(h, 5.0, 2.0, 4.05, 2.6, 2.2, { style: 'modern' });
      createDetailedWindow(h, 2.0, 5.2, 4.05, 7.8, 2.2, { style: 'modern' });
      createDetailedWindow(h, 0.4, 8.4, 3.15, 6.4, 1.9, { style: 'modern' });
      addBox(h, 2.0, 7.65, 4.25, 10.6, 0.95, 0.12, mats.glassReflect, 0, 0, 0, false);
    }
  };
  // ---------------------------------------------------------------------------
  // 4B. 6 BESPOKE ARCHITECTURAL PERIMETER FENCE & GATE SYSTEMS
  // ---------------------------------------------------------------------------
  const geoIronPicket   = getBoxGeo(0.06, 2.25, 0.06);
  const geoIronFinial   = getBoxGeo(0.11, 0.22, 0.11);
  const geoLouverSlat   = getBoxGeo(1.0, 0.11, 0.08);

  function buildMatchedEstateFenceAndGate(g, toWorld, rotY, lotW, lotD, fenceStyle, gateLedMat) {
    const hw = lotW * 0.5, hd = lotD * 0.5;
    const leftGatePivot = new THREE.Group();
    leftGatePivot.position.set(-4.6, 0.1, hd);
    g.add(leftGatePivot);

    const rightGatePivot = new THREE.Group();
    rightGatePivot.position.set(4.6, 0.1, hd);
    g.add(rightGatePivot);

    const addPier = (px, pz, matBody, w = 0.9, h = 2.8, capMat = mats.travertine, hasLantern = true) => {
      addBox(g, px, 0.18, pz, w + 0.22, 0.36, w + 0.22, capMat, 0, 0, 0, true);
      addBox(g, px, h * 0.5, pz, w, h, w, matBody, 0, 0, 0, true);
      addBox(g, px, h + 0.12, pz, w + 0.24, 0.22, w + 0.24, capMat, 0, 0, 0, false);
      if (hasLantern) addBox(g, px, h + 0.44, pz, 0.38, 0.42, 0.38, mats.lampGlow, 0, 0, 0, false);
    };

    const frontLeftSpan  = hw - 5.2;
    const frontLeftMid   = -hw * 0.5 - 2.6;
    const frontRightMid  = hw * 0.5 + 2.6;

    if (fenceStyle === 'wrought_iron_palazzo') {
      [[-hw, -hd], [0, -hd], [hw, -hd], [-hw, 0], [hw, 0], [-hw, hd], [-5.2, hd], [5.2, hd], [hw, hd]].forEach(([px, pz]) => {
        addPier(px, pz, matLimestone, 0.9, 2.8, mats.travertine, true);
      });
      addBox(g, -5.2, 1.65, hd + 0.48, 0.52, 0.32, 0.05, mats.goldTrim, 0, 0, 0, false);
      addBox(g, 0, 0.35, -hd, lotW, 0.10, 0.10, mats.wroughtIron, 0, 0, 0, false);
      addBox(g, 0, 2.35, -hd, lotW, 0.10, 0.10, mats.wroughtIron, 0, 0, 0, false);
      addBox(g, -hw, 0.35, 0, 0.10, 0.10, lotD, mats.wroughtIron, 0, 0, 0, false);
      addBox(g, -hw, 2.35, 0, 0.10, 0.10, lotD, mats.wroughtIron, 0, 0, 0, false);
      addBox(g, hw, 0.35, 0, 0.10, 0.10, lotD, mats.wroughtIron, 0, 0, 0, false);
      addBox(g, hw, 2.35, 0, 0.10, 0.10, lotD, mats.wroughtIron, 0, 0, 0, false);
      [frontLeftMid, frontRightMid].forEach((mx) => {
        addBox(g, mx, 0.35, hd, frontLeftSpan, 0.10, 0.10, mats.wroughtIron, 0, 0, 0, false);
        addBox(g, mx, 2.35, hd, frontLeftSpan, 0.10, 0.10, mats.wroughtIron, 0, 0, 0, false);
        addBox(g, mx, 2.15, hd, frontLeftSpan, 0.06, 0.06, mats.goldTrim, 0, 0, 0, false);
      });
      for (let x = -hw + 0.5; x <= hw - 0.5; x += 0.42) {
        const bw = toWorld(x, -hd);
        queueInstance(geoIronPicket, mats.wroughtIron, bw.x, 1.35, bw.z, rotY);
        queueInstance(geoIronFinial, mats.goldTrim, bw.x, 2.55, bw.z, rotY + PI * 0.25);
        if (Math.abs(x) > 5.3) {
          const fw = toWorld(x, hd);
          queueInstance(geoIronPicket, mats.wroughtIron, fw.x, 1.35, fw.z, rotY);
          queueInstance(geoIronFinial, mats.goldTrim, fw.x, 2.55, fw.z, rotY + PI * 0.25);
        }
      }
      [leftGatePivot, rightGatePivot].forEach((piv, idx) => {
        const dir = idx === 0 ? 1 : -1;
        addBox(piv, dir * 2.25, 0.32, 0, 4.4, 0.12, 0.12, mats.wroughtIron, 0, 0, 0, false);
        addBox(piv, dir * 2.25, 2.45, 0, 4.4, 0.14, 0.14, mats.wroughtIron, 0, 0, dir * 0.08, false);
        for (let p = 0.25; p <= 4.2; p += 0.32) {
          const hArch = 2.35 + Math.sin((p / 4.4) * PI) * 0.48;
          addBox(piv, dir * p, hArch * 0.5 + 0.15, 0, 0.06, hArch, 0.06, mats.wroughtIron, 0, 0, 0, false);
        }
      });

    } else if (fenceStyle === 'stone_tree_lodge') {
      [[-hw, -hd], [0, -hd], [hw, -hd], [-hw, 0], [hw, 0], [-hw, hd], [-5.2, hd], [5.2, hd], [hw, hd]].forEach(([px, pz]) => {
        addPier(px, pz, mats.ledgeStone, 1.05, 2.75, matLimestone, true);
      });
      [frontLeftMid, frontRightMid].forEach((mx) => {
        addBox(g, mx, 0.25, hd, frontLeftSpan, 0.35, 0.32, mats.ledgeStone, 0, 0, 0, false);
        addBox(g, mx, 2.25, hd, frontLeftSpan, 0.10, 0.10, mats.wroughtIron, 0, 0, 0, false);
      });
      addBox(g, 0, 1.35, -hd, lotW, 2.1, 0.12, mats.wroughtIron, 0, 0, 0, false);
      addBox(g, -hw, 1.35, 0, 0.12, 2.1, lotD, mats.wroughtIron, 0, 0, 0, false);
      addBox(g, hw, 1.35, 0, 0.12, 2.1, lotD, mats.wroughtIron, 0, 0, 0, false);
      for (let x = -hw + 0.6; x <= hw - 0.6; x += 0.38) {
        if (Math.abs(x) > 5.4) {
          const fw = toWorld(x, hd);
          queueInstance(geoIronPicket, mats.wroughtIron, fw.x, 1.32, fw.z, rotY);
        }
      }
      [leftGatePivot, rightGatePivot].forEach((piv, idx) => {
        const dir = idx === 0 ? 1 : -1;
        addBox(piv, dir * 2.25, 0.22, 0, 4.4, 0.16, 0.14, mats.wroughtIron, 0, 0, 0, false);
        addBox(piv, dir * 2.25, 2.55, 0, 4.4, 0.16, 0.14, mats.wroughtIron, 0, 0, 0, false);
        const leaf = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 2.3), matTreeOfLife);
        leaf.position.set(dir * 2.25, 1.38, 0);
        piv.add(leaf);
      });

    } else if (fenceStyle === 'obsidian_modern_led') {
      [[-hw, -hd], [0, -hd], [hw, -hd], [-hw, 0], [hw, 0], [-hw, hd], [-5.2, hd], [5.2, hd], [hw, hd]].forEach(([px, pz]) => {
        addPier(px, pz, matObsidianSteel, 0.95, 2.75, matObsidianSteel, false);
        addBox(g, px, 1.4, pz + (pz > 0 ? 0.50 : -0.50), 0.10, 2.35, 0.06, mats.interiorCoveMat, 0, 0, 0, false);
      });
      for (let ly = 0.32; ly <= 2.38; ly += 0.20) {
        const bw = toWorld(0, -hd);
        queueInstance(geoLouverSlat, matObsidianSteel, bw.x, ly, bw.z, rotY, lotW, 1, 1);
        const lw = toWorld(-hw, 0);
        queueInstance(geoLouverSlat, matObsidianSteel, lw.x, ly, lw.z, rotY + HP, lotD, 1, 1);
        const rw = toWorld(hw, 0);
        queueInstance(geoLouverSlat, matObsidianSteel, rw.x, ly, rw.z, rotY + HP, lotD, 1, 1);
        [frontLeftMid, frontRightMid].forEach((mx) => {
          const fw = toWorld(mx, hd);
          queueInstance(geoLouverSlat, matObsidianSteel, fw.x, ly, fw.z, rotY, frontLeftSpan, 1, 1);
        });
      }
      [leftGatePivot, rightGatePivot].forEach((piv, idx) => {
        const dir = idx === 0 ? 1 : -1;
        addBox(piv, dir * 2.25, 1.38, 0, 4.4, 2.45, 0.14, matObsidianSteel, 0, 0, 0, false);
        for (let gy = 0.4; gy <= 2.3; gy += 0.26) {
          addBox(piv, dir * 2.25, gy, 0.08, 4.2, 0.08, 0.05, mats.cedarWood, 0, 0, 0, false);
        }
      });
    } else if (fenceStyle === 'brutalist_concrete') {
      addBox(g, 0, 1.35, -hd, lotW, 2.55, 0.42, matBoardConcrete, 0, 0, 0, true);
      addBox(g, -hw, 1.35, 0, 0.42, 2.55, lotD, matBoardConcrete, 0, 0, 0, true);
      addBox(g, hw, 1.35, 0, 0.42, 2.55, lotD, matBoardConcrete, 0, 0, 0, true);
      [[-21.5, 12.2, 2.45, 0.0], [-10.8, 8.8, 2.25, 0.28], [10.8, 8.8, 2.25, 0.28], [21.5, 12.2, 2.45, 0.0]].forEach(([sx, sw, sh, zOff]) => {
        addBox(g, sx, sh * 0.5, hd + zOff, sw, sh, 0.44, matBoardConcrete, 0, 0, 0, true);
        addBox(g, sx, 0.24, hd + zOff + 0.55, sw - 0.6, 0.36, 0.65, mats.ledgeStone, 0, 0, 0, false);
        addBox(g, sx, 0.44, hd + zOff + 0.55, sw - 0.9, 0.18, 0.45, mats.foliageHedge, 0, 0, 0, false);
        addBox(g, sx, 0.45, hd + zOff + 0.26, sw - 1.2, 0.05, 0.08, mats.interiorCoveMat, 0, 0, 0, false);
      });
      addBox(g, -7.2, 1.55, hd + 0.54, 1.35, 0.42, 0.08, matBrushedAlum, 0, 0, 0, false);
      addBox(g, -7.2, 1.05, hd + 0.52, 0.52, 0.12, 0.06, matObsidianSteel, 0, 0, 0, false);
      [leftGatePivot, rightGatePivot].forEach((piv, idx) => {
        const dir = idx === 0 ? 1 : -1;
        addBox(piv, dir * 2.25, 1.32, 0, 4.4, 2.45, 0.18, matObsidianSteel, 0, 0, 0, false);
        addBox(piv, dir * 2.25, 1.32, 0.04, 3.8, 2.0, 0.22, matBoardConcrete, 0, 0, 0, false);
      });

    } else if (fenceStyle === 'cnc_geometric_courtyard') {
      addBox(g, 0, 0.32, -hd, lotW, 0.60, 0.32, mats.stuccoWhite, 0, 0, 0, false);
      addBox(g, -hw, 0.32, 0, 0.32, 0.60, lotD, mats.stuccoWhite, 0, 0, 0, false);
      addBox(g, hw, 0.32, 0, 0.32, 0.60, lotD, mats.stuccoWhite, 0, 0, 0, false);
      addBox(g, 0, 1.52, -hd, lotW, 1.8, 0.14, matCncMaze, 0, 0, 0, false);
      addBox(g, -hw, 1.52, 0, 0.14, 1.8, lotD, matCncMaze, 0, 0, 0, false);
      addBox(g, hw, 1.52, 0, 0.14, 1.8, lotD, matCncMaze, 0, 0, 0, false);
      [frontLeftMid, frontRightMid].forEach((mx) => {
        addBox(g, mx, 0.32, hd, frontLeftSpan, 0.60, 0.34, mats.stuccoWhite, 0, 0, 0, false);
        addBox(g, mx, 1.52, hd, frontLeftSpan, 1.80, 0.12, matCncMaze, 0, 0, 0, false);
        addBox(g, mx, 0.66, hd - 0.22, frontLeftSpan - 0.6, 0.10, 0.12, mats.interiorCoveMat, 0, 0, 0, false);
      });
      [[-hw, hd], [-5.2, hd], [5.2, hd], [hw, hd]].forEach(([px, pz]) => {
        addPier(px, pz, mats.stuccoWhite, 0.72, 2.55, matObsidianSteel, false);
      });
      [leftGatePivot, rightGatePivot].forEach((piv, idx) => {
        const dir = idx === 0 ? 1 : -1;
        addBox(piv, dir * 2.25, 1.35, 0, 4.4, 2.4, 0.14, matCncMaze, 0, 0, 0, false);
        addBox(piv, dir * 2.25, 2.52, 0, 4.4, 0.12, 0.18, mats.cedarWood, 0, 0, 0, false);
      });

    } else {
      addBox(g, 0, 1.35, -hd, lotW, 2.35, 0.14, matFrostedGlass, 0, 0, 0, false);
      addBox(g, -hw, 1.35, 0, 0.14, 2.35, lotD, matFrostedGlass, 0, 0, 0, false);
      addBox(g, hw, 1.35, 0, 0.14, 2.35, lotD, matFrostedGlass, 0, 0, 0, false);
      [frontLeftMid, frontRightMid].forEach((mx) => {
        addBox(g, mx, 0.22, hd, frontLeftSpan, 0.32, 0.28, matArtDecoWhite, 0, 0, 0, false);
        addBox(g, mx, 1.42, hd, frontLeftSpan, 2.15, 0.10, matFrostedGlass, 0, 0, 0, false);
        addBox(g, mx, 2.52, hd, frontLeftSpan, 0.10, 0.16, matBrushedAlum, 0, 0, 0, false);
      });
      for (let x = -hw; x <= hw; x += 3.5) {
        if (Math.abs(x) > 5.4) {
          addBox(g, x, 1.35, hd, 0.14, 2.45, 0.16, matBrushedAlum, 0, 0, 0, false);
        }
      }
      [[-5.2, hd], [5.2, hd]].forEach(([px, pz]) => {
        addCyl(g, px, 1.45, pz, 0.48, 0.48, 2.8, matArtDecoWhite, 16, true);
        addCyl(g, px, 2.95, pz, 0.56, 0.56, 0.16, matBrushedAlum, 16, false);
        addCyl(g, px, 3.22, pz, 0.24, 0.24, 0.34, mats.neonCyan, 14, false);
      });
      [leftGatePivot, rightGatePivot].forEach((piv, idx) => {
        const dir = idx === 0 ? 1 : -1;
        addBox(piv, dir * 2.25, 1.35, 0, 4.4, 2.35, 0.12, matFrostedGlass, 0, 0, 0, false);
        [0.35, 1.35, 2.42].forEach((ry) => {
          addBox(piv, dir * 2.25, ry, 0, 4.4, 0.10, 0.18, matBrushedAlum, 0, 0, 0, false);
        });
      });
    }

    addBox(g, -6.2, 0.78, hd + 1.8, 0.34, 1.50, 0.34, matObsidianSteel, 0, 0, 0, false);
    addBox(g, -6.2, 1.26, hd + 1.99, 0.22, 0.28, 0.05, gateLedMat, 0, 0, 0, false);
    [-5.2, 5.2].forEach((cx) => {
      addBox(g, cx, 2.85, hd + 0.55, 0.20, 0.20, 0.34, matObsidianSteel, 0, 0, 0, false);
      addBox(g, cx, 2.83, hd + 0.74, 0.07, 0.07, 0.05, mats.ledRed, 0, 0, 0, false);
    });

    return { leftGatePivot, rightGatePivot };
  }

  // 5. 6 DISTINCT LUXURY MANSION ARCHETYPES & MATCHED PERIMETER FENCES
  // ---------------------------------------------------------------------------
  const geoEstatePillar = getBoxGeo(1.15, 3.3, 1.15);
  const geoEstateCap    = getBoxGeo(1.38, 0.26, 1.38);
  const geoEstateLamp   = getBoxGeo(0.42, 0.42, 0.42);
  const geoLounger      = getBoxGeo(0.85, 0.34, 1.95);

  const ARCHETYPE_FENCE_MAP = {
    obsidian_villa:       'obsidian_modern_led',
    brutalist_monolith:   'brutalist_concrete',
    mediterranean_palazzo:'wrought_iron_palazzo',
    mountain_lodge:       'stone_tree_lodge',
    miami_art_deco:       'frosted_art_deco',
    courtyard_villa:      'cnc_geometric_courtyard'
  };

  function buildFurnishedAtriumInterior(g, cx, cz) {
    // Ground-Floor Living Room: Area Rug, Sectional Sofa, Glass Coffee Table & Linear Fireplace
    addBox(g, cx - 2.1, 0.49, cz + 2.1, 4.4, 0.03, 3.4, mats.sidingCream, 0, 0, 0, false);
    addBox(g, cx - 2.1, 0.72, cz + 0.8, 3.6, 0.42, 1.0, mats.stuccoCharcoal, 0, 0, 0, false);
    addBox(g, cx - 3.4, 0.72, cz + 2.1, 1.0, 0.42, 2.4, mats.stuccoCharcoal, 0, 0, 0, false);
    addBox(g, cx - 1.7, 0.68, cz + 2.3, 1.7, 0.08, 1.05, mats.glassReflect, 0, 0, 0, false);
    addBox(g, cx + 1.2, 2.2, cz + 0.1, 1.7, 3.4, 0.72, mats.ledgeStone, 0, 0, 0, false);
    addBox(g, cx + 1.2, 1.15, cz + 0.1, 1.4, 0.36, 0.80, mats.interiorCoveMat, 0, 0, 0, false);
    // Dining Table & Chairs + Backlit Wine Cellar
    addBox(g, cx + 3.8, 0.86, cz + 1.9, 2.6, 0.10, 1.2, mats.cedarWood, 0, 0, 0, false);
    addBox(g, cx + 4.2, 2.3, cz - 5.2, 2.5, 3.5, 0.35, mats.wineCellarMat, 0, 0, 0, false);
    // Floating Staircase + 2nd-Floor Glass Mezzanine + Linear LED Chandelier
    for (let st = 0; st < 10; st++) {
      addBox(g, cx - 4.8 + st * 0.42, 0.75 + st * 0.36, cz - 3.8, 1.3, 0.10, 0.34, mats.cedarWood, 0, 0, 0, false);
    }
    addBox(g, cx, 4.55, cz - 2.0, 11.8, 0.30, 6.8, mats.cedarWood, 0, 0, 0, false);
    addBox(g, cx, 5.15, cz + 1.35, 11.8, 0.90, 0.10, mats.glassReflect, 0, 0, 0, false);
    addBox(g, cx, 4.65, cz + 1.35, 11.8, 0.12, 0.22, mats.interiorCoveMat, 0, 0, 0, false);
    addCyl(g, cx, 7.6, cz + 2.4, 0.03, 0.03, 2.2, mats.metalTrim, 6, false);
    addBox(g, cx, 6.5, cz + 2.4, 3.4, 0.12, 0.40, mats.interiorCoveMat, 0, 0, 0, false);
  }
  function buildParkedCarProp(par, x, z, rotY, bodyMat = mats.carSilver) {
    const car = new THREE.Group();
    car.position.set(x, 0.08, z);
    car.rotation.y = rotY;
    par.add(car);

    addBox(car, 0, 0.44, 0, 1.98, 0.48, 4.45, bodyMat, 0, 0, 0, true);
    addBox(car, 0, 0.88, -0.18, 1.62, 0.46, 2.15, mats.glassReflect, 0, 0, 0, false);
    addBox(car, 0, 1.12, -0.22, 1.54, 0.08, 1.85, bodyMat, 0, 0, 0, false);
    [[-0.92, 1.38], [0.92, 1.38], [-0.92, -1.38], [0.92, -1.38]].forEach(([wx, wz]) => {
      const tire = addCyl(car, wx, 0.34, wz, 0.34, 0.34, 0.24, mats.trashCharcoal, 12, false);
      tire.rotation.z = HP;
      const rim = addCyl(car, wx + (wx > 0 ? 0.03 : -0.03), 0.34, wz, 0.20, 0.20, 0.22, matBrushedAlum, 10, false);
      rim.rotation.z = HP;
    });
    [-0.68, 0.68].forEach((lx) => {
      addBox(car, lx, 0.48, 2.24, 0.36, 0.14, 0.05, mats.lampGlow, 0, 0, 0, false);
      addBox(car, lx, 0.48, -2.24, 0.42, 0.12, 0.05, mats.ledRed, 0, 0, 0, false);
    });
  }

  function buildLuxuryEstate(par, cfg) {
    const {
      id,
      name,
      x,
      z,
      rotY,
      archetype = 'obsidian_villa',
      courtType = 'none',
      roofFeature = 'skylounge',
      hasShowroomTurntable = true
    } = cfg;

    const g = new THREE.Group();
    g.position.set(x, 0.04, z);
    g.rotation.y = rotY;
    par.add(g);

    const cosR = Math.cos(rotY), sinR = Math.sin(rotY);
    const toWorld = (lx, lz) => ({ x: x + lx * cosR + lz * sinR, z: z - lx * sinR + lz * cosR });

    const lotW = 56.0, lotD = 68.0, hw = lotW * 0.5, hd = lotD * 0.5;
    addBox(g, 0, 0.015, 0, lotW, 0.03, lotD, mats.foliageHedge, 0, 0, 0, false);
    addBox(g, 0, 0.03, 0, lotW - 2.0, 0.03, lotD - 2.0, mats.foliageOak, 0, 0, 0, false);

      // Flush Street-to-Driveway Apron Snapped to z = ±285 Sidewalk + 9.6m Curb Cut Apron
    const estFront = toWorld(0, 38.0);
    const estSnap  = snapDrivewayToStreet(estFront.x, estFront.z, 9.6);
    const estEndLocalZ = Math.abs(estSnap.backEdgeZ - z);
    const estDriveLen  = Math.max(12.0, estEndLocalZ - 21.0);
    addBox(g, 0, 0.06, 21.0 + estDriveLen * 0.5, 9.6, 0.16, estDriveLen, mats.motorCourtMat, 0, 0, 0, false);

    // Matched Architectural Fence & Automated Gate
    const gateLedMat = new THREE.MeshStandardMaterial({ color: '#fee2e2', emissive: new THREE.Color(0xef4444), emissiveIntensity: 1.5 });
    const fenceStyle = ARCHETYPE_FENCE_MAP[archetype] || 'obsidian_modern_led';
    const { leftGatePivot, rightGatePivot } = buildMatchedEstateFenceAndGate(g, toWorld, rotY, lotW, lotD, fenceStyle, gateLedMat);

    const gateWorldPos = toWorld(0, hd);
    animatedGates.push({ pos: new THREE.Vector3(gateWorldPos.x, 0, gateWorldPos.z), leftPivot: leftGatePivot, rightPivot: rightGatePivot, ledMat: gateLedMat, openFactor: 0 });

      // 6 Glowing Motor-Court Parking Stalls + 4-Car Showroom Garage = 10 Total Estate Parking Spaces
    const motorCourtStalls = [
      { x: -16.5, z: 16.5, ry: 0 },
      { x: -11.5, z: 16.5, ry: 0 },
      { x: -6.5,  z: 16.5, ry: 0 },
      { x: -16.5, z: 24.5, ry: 0 },
      { x: -11.5, z: 24.5, ry: 0 },
      { x: -6.5,  z: 24.5, ry: 0 }
    ];
    motorCourtStalls.forEach((st, idx) => {
      addBox(g, st.x, 0.155, st.z, 3.4, 0.02, 6.2, mats.neonCyan, st.ry, 0, 0, false);
      addBox(g, st.x, 0.162, st.z, 3.0, 0.02, 5.8, mats.motorCourtMat, st.ry, 0, 0, false);
      const stallW = toWorld(st.x, st.z);
      NEIGHBORHOOD_INTERACTABLES.push({
        id: `${id}_stall_${idx + 1}`,
        estateId: id,
        type: 'mansion_parking',
        label: `🅿️ ${name} — Motor Court Stall #${idx + 1}/6 (10-Car Estate)`,
        x: stallW.x,
        z: stallW.z,
        rotY,
        radius: 4.5
      });
    });

    const garageDoorW = toWorld(11.5, 11.5);
    addBox(g, 11.5, 0.16, 11.5, 5.2, 0.03, 3.6, mats.neonCyan, 0, 0, 0, false);
    NEIGHBORHOOD_INTERACTABLES.push({ id: `${id}_garage`, estateId: id, type: 'mansion_garage', label: `🏎️ ${name} — 4-Car Showroom Garage (10-Car Capacity)`, x: garageDoorW.x, z: garageDoorW.z, rotY, radius: 6.5 });


    // -------------------------------------------------------------------------
    // DISTINCT MANSION SILHOUETTE, FOOTPRINT, ROOFLINE & FRONT APPROACH
    // -------------------------------------------------------------------------
    if (archetype === 'obsidian_villa') {
      // 1. OBSIDIAN MODERN VILLA: Wide Asymmetrical Cantilevered Titanium Wings + Floating LED Steps + Sculpture Basin
      addBox(g, -2.5, 0.24, -1.5, 25.0, 0.48, 13.0, matObsidianSteel);
      addBox(g, -2.5, 4.6, -7.35, 13.6, 8.6, 0.45, matObsidianSteel);
      addBox(g, 4.15, 4.6, -1.5, 0.45, 8.6, 12.2, matObsidianSteel);
      addBox(g, -9.15, 4.6, -1.5, 0.45, 8.6, 12.2, matObsidianSteel);
      buildFurnishedAtriumInterior(g, -2.5, -1.5);
      createDetailedWindow(g, -2.5, 4.8, 4.65, 12.8, 8.2, { style: 'modern', seeThrough: true });
      createFrontDoor(g, -2.5, 0.48, 4.65, { style: 'modern', doubleDoor: true });
      // Deep Cantilevered Upper Obsidian Wing + Vertical Aluminum Brise-Soleil Privacy Fins
      addBox(g, -11.2, 6.8, -0.2, 10.6, 3.8, 14.6, matObsidianSteel);
      addBox(g, -11.2, 8.85, -0.2, 11.4, 0.30, 15.6, mats.cedarWood);
      createDetailedWindow(g, -11.2, 6.8, 7.15, 9.2, 3.2, { style: 'modern', seeThrough: true });
      for (let fx = -15.8; fx <= -6.8; fx += 0.55) {
        addBox(g, fx, 6.8, 7.35, 0.08, 3.4, 0.28, matObsidianSteel, 0, 0, 0, false);
      }
      // Illuminated Floating Steps w/ #ffaa44 Under-Tread Strips + Circular Black-Granite Sculpture Basin
      for (let s = 0; s < 5; s++) {
        addBox(g, -2.5, 0.12 + s * 0.10, 8.8 - s * 0.75, 5.4 - s * 0.2, 0.14, 0.85, mats.travertine, 0, 0, 0, false);
        addBox(g, -2.5, 0.06 + s * 0.10, 9.18 - s * 0.75, 5.2 - s * 0.2, 0.04, 0.08, mats.interiorCoveMat, 0, 0, 0, false);
      }
      addCyl(g, -3.5, 0.25, 15.5, 3.6, 3.8, 0.35, matObsidianSteel, 24, false);
      addCyl(g, -3.5, 0.38, 15.5, 3.2, 3.2, 0.14, mats.poolWater, 24, false);
      addBox(g, -3.5, 1.65, 15.5, 0.55, 2.4, 0.55, matBrushedAlum, 0.4, 0.15, 0.2, true);
      addBox(g, -2.5, 9.2, -1.5, 27.6, 0.36, 15.2, matObsidianSteel);

    } else if (archetype === 'brutalist_monolith') {
      // 2. BRUTALIST BOARD-FORMED CONCRETE MONOLITH: Intersecting Concrete Planes, Sunken Garage Ramp & Pool Bridge
      addBox(g, -2.5, 0.24, -1.5, 25.0, 0.48, 13.0, matBoardConcrete);
      addBox(g, -2.5, 4.6, -7.35, 13.6, 8.6, 0.55, matBoardConcrete);
      addBox(g, 4.15, 4.6, -1.5, 0.55, 8.6, 12.2, matBoardConcrete);
      addBox(g, -9.15, 4.6, -1.5, 0.55, 8.6, 12.2, matBoardConcrete);
      buildFurnishedAtriumInterior(g, -2.5, -1.5);
      createDetailedWindow(g, -2.5, 4.8, 4.65, 12.4, 8.0, { style: 'modern', seeThrough: true });
      createFrontDoor(g, -2.5, 0.48, 4.65, { style: 'modern', doubleDoor: true });
      // Intersecting Board-Formed Concrete Monolith Volumes w/ Deep Shadow-Gap Reveals
      addBox(g, -11.4, 4.8, -1.0, 5.2, 9.2, 13.2, matBoardConcrete);
      addBox(g, -7.8, 7.2, 0.2, 11.2, 3.6, 14.2, matBoardConcrete);
      addBox(g, -2.5, 9.3, -1.5, 27.8, 0.48, 15.4, matBoardConcrete);
      // Reflecting Pool + Cantilevered Concrete Bridge Walkway to Pivot Front Door
      addBox(g, -2.5, 0.18, 8.4, 12.5, 0.26, 6.2, matObsidianSteel, 0, 0, 0, false);
      addBox(g, -2.5, 0.28, 8.4, 11.8, 0.10, 5.5, mats.poolWater, 0, 0, 0, false);
      addBox(g, -2.5, 0.44, 8.4, 3.2, 0.24, 6.8, matBoardConcrete, 0, 0, 0, true);
      addBox(g, -2.5, 0.34, 8.4, 3.4, 0.06, 6.8, mats.interiorCoveMat, 0, 0, 0, false);
   // Flush Architectural Garage Apron Curb Guides w/ Recessed Warm LED Strips
   [6.3, 16.7].forEach((gx) => {
     addBox(g, gx, 0.16, 12.2, 0.24, 0.18, 6.2, matBoardConcrete, 0, 0, 0, false);
     addBox(g, gx, 0.26, 12.2, 0.08, 0.04, 5.8, mats.interiorCoveMat, 0, 0, 0, false);
   });

    } else if (archetype === 'mediterranean_palazzo') {
      // 3. MEDITERRANEAN LIMESTONE PALAZZO: Central Arched Tower, Terracotta Barrel-Tile Roofs & Circular Fountain Drive
      addBox(g, -2.5, 0.28, -1.5, 25.0, 0.56, 13.0, matLimestone);
      addBox(g, -2.5, 4.6, -7.35, 13.6, 8.6, 0.50, mats.sidingCream);
      addBox(g, 4.15, 4.6, -1.5, 0.50, 8.6, 12.2, mats.sidingCream);
      addBox(g, -9.15, 4.6, -1.5, 0.50, 8.6, 12.2, mats.sidingCream);
      buildFurnishedAtriumInterior(g, -2.5, -1.5);
      createDetailedWindow(g, -2.5, 4.8, 4.65, 11.8, 7.8, { style: 'colonial', seeThrough: true });
      // Central Limestone Tower + Double-Height Arched Portico & Quoins
      addBox(g, -2.5, 6.2, 5.2, 6.8, 11.8, 3.2, matLimestone);
      addBox(g, -2.5, 12.6, 5.2, 7.8, 1.2, 4.0, matTerracotta);
      [-5.6, 0.6].forEach((qx) => {
        for (let qy = 0.8; qy <= 11.2; qy += 1.2) addBox(g, qx, qy, 6.85, 0.65, 0.75, 0.22, mats.travertine, 0, 0, 0, false);
      });
      createFrontDoor(g, -2.5, 0.56, 4.65, { style: 'colonial', doubleDoor: true });
      // Side Palazzo Wings w/ Pitched Terracotta Barrel-Tile Roofs & Rafter Tails
      addBox(g, -11.4, 4.6, -1.5, 5.4, 8.6, 12.6, mats.sidingCream);
      addBox(g, -11.4, 9.6, -1.5, 6.6, 1.4, 13.8, matTerracotta);
      addBox(g, -2.5, 9.6, -1.5, 26.8, 1.3, 14.4, matTerracotta);
      // Circular Fountain Centerpiece in Motor Court
      addCyl(g, -3.5, 0.35, 16.5, 3.6, 3.9, 0.55, matLimestone, 24, false);
      addCyl(g, -3.5, 0.55, 16.5, 3.1, 3.1, 0.22, mats.poolWater, 24, false);
      addCyl(g, -3.5, 1.45, 16.5, 0.75, 1.25, 1.65, mats.waterfallFoam, 16, false);

    } else if (archetype === 'mountain_lodge') {
      // 4. MOUNTAIN TIMBER & FIELDSTONE LODGE: Multi-Gabled Timber Trusses, Fieldstone Piers & Terraced Flagstone Steps
      addBox(g, -2.5, 0.28, -1.5, 25.0, 0.56, 13.0, mats.ledgeStone);
      addBox(g, -2.5, 4.6, -7.35, 13.6, 8.6, 0.50, mats.cedarWood);
      addBox(g, 4.15, 4.6, -1.5, 0.50, 8.6, 12.2, mats.cedarWood);
      addBox(g, -9.15, 4.6, -1.5, 0.50, 8.6, 12.2, mats.cedarWood);
      buildFurnishedAtriumInterior(g, -2.5, -1.5);
      createDetailedWindow(g, -2.5, 4.8, 4.65, 12.4, 8.0, { style: 'modern', seeThrough: true });
      createFrontDoor(g, -2.5, 0.56, 4.65, { style: 'modern', doubleDoor: true });
      // Heavy Stacked Fieldstone Piers + Steep Gabled Timber Roof Trusses
      [-12.8, -9.2, 4.2].forEach((px) => addBox(g, px, 4.8, 4.8, 1.4, 9.2, 1.4, mats.ledgeStone));
      addBox(g, -2.5, 10.4, -4.6, 27.6, 0.42, 9.4, mats.shingleRoof, 0, 0.44, 0);
      addBox(g, -2.5, 10.4, 1.6, 27.6, 0.42, 9.4, mats.shingleRoof, 0, -0.44, 0);
      // Exposed Dark Timber Trusses & Rafter Tails
      [-11.0, -2.5, 6.0].forEach((tx) => {
        addBox(g, tx, 9.2, 4.9, 0.36, 0.48, 14.8, mats.trunkDark, 0, 0, 0, false);
        addBox(g, tx, 10.2, 4.9, 0.32, 2.2, 0.32, mats.trunkDark, 0, 0, 0, false);
      });
      // Multi-Level Terraced Flagstone Steps & Boulder Retaining Walls
      for (let t = 0; t < 4; t++) {
        addBox(g, -2.5, 0.16 + t * 0.12, 9.2 - t * 1.1, 6.8 - t * 0.4, 0.16, 1.2, mats.ledgeStone, 0, 0, 0, false);
      }

    } else if (archetype === 'miami_art_deco') {
      // 5. MIAMI ART DECO / CURVED MODERN: Sweeping Curved Balconies, Stepped Parapets & Dual Curved Stairs w/ Waterfall
      addBox(g, -2.5, 0.24, -1.5, 25.0, 0.48, 13.0, matArtDecoWhite);
      addBox(g, -2.5, 4.6, -7.35, 13.6, 8.6, 0.45, matArtDecoWhite);
      addBox(g, 4.15, 4.6, -1.5, 0.45, 8.6, 12.2, matArtDecoWhite);
      addBox(g, -9.15, 4.6, -1.5, 0.45, 8.6, 12.2, matArtDecoWhite);
      buildFurnishedAtriumInterior(g, -2.5, -1.5);
      createDetailedWindow(g, -2.5, 4.8, 4.65, 12.4, 8.0, { style: 'modern', seeThrough: true });
      createFrontDoor(g, -2.5, 0.48, 4.65, { style: 'modern', doubleDoor: true });
      // Sweeping Curved Corner Rotunda & Stepped Art Deco Parapets
      addCyl(g, -11.4, 4.8, 1.2, 4.8, 4.8, 9.2, matArtDecoWhite, 24, true);
      addCyl(g, -11.4, 5.2, 1.2, 5.6, 5.6, 0.32, matArtDecoWhite, 24, false);
      addCyl(g, -11.4, 9.5, 1.2, 5.4, 5.4, 0.36, matArtDecoWhite, 24, false);
      addBox(g, -2.5, 9.6, -1.5, 26.8, 0.85, 14.6, matArtDecoWhite);
      addBox(g, -2.5, 10.4, -1.5, 14.0, 0.95, 10.2, matArtDecoWhite);
      // Dual Sweeping Staircases Wrapping Around Central Cascading Waterfall Wall
      addBox(g, -2.5, 2.2, 5.6, 3.6, 3.8, 0.55, matArtDecoWhite);
      addBox(g, -2.5, 2.1, 5.92, 2.8, 3.5, 0.14, mats.waterfallFoam, 0, 0, 0, false);
      addBox(g, -2.5, 0.32, 7.2, 5.2, 0.38, 2.4, mats.poolWater, 0, 0, 0, false);
      [-5.6, 0.6].forEach((sx, idx) => {
        addBox(g, sx, 1.8, 6.8, 1.8, 0.24, 4.8, matArtDecoWhite, idx === 0 ? 0.35 : -0.35, -0.45, 0, false);
      });

    } else {
      // 6. WARM CONTEMPORARY COURTYARD VILLA: U-Shaped Wings & Cantilevered Porte-Cochère Canopy
      addBox(g, -2.5, 0.24, -1.5, 25.0, 0.48, 13.0, mats.travertine);
      addBox(g, -2.5, 4.6, -7.35, 13.6, 8.6, 0.45, mats.stuccoWhite);
      addBox(g, 4.15, 4.6, -1.5, 0.45, 8.6, 12.2, mats.stuccoWhite);
      addBox(g, -9.15, 4.6, -1.5, 0.45, 8.6, 12.2, mats.stuccoWhite);
      buildFurnishedAtriumInterior(g, -2.5, -1.5);
      createDetailedWindow(g, -2.5, 4.8, 4.65, 12.6, 8.0, { style: 'modern', seeThrough: true });
      createFrontDoor(g, -2.5, 0.48, 4.65, { style: 'modern', doubleDoor: true });
      // U-Shaped Forward Projecting Cedar & Stucco Courtyard Wings
      addBox(g, -11.4, 4.6, 0.6, 5.2, 8.6, 15.8, mats.stuccoWhite);
      addBox(g, -11.4, 4.6, 8.6, 5.4, 8.6, 0.35, mats.cedarWood);
      addBox(g, -2.5, 9.2, -1.5, 27.2, 0.38, 15.0, mats.cedarWood);
      addBox(g, -2.5, 9.42, -1.5, 27.8, 0.22, 15.6, matObsidianSteel);
      // Extended Cantilevered Porte-Cochère Drive-Through Canopy w/ Wood Soffit & Linear LED Strips
      addBox(g, -2.5, 4.2, 9.8, 9.4, 0.36, 6.2, mats.cedarWood);
      addBox(g, -2.5, 4.42, 9.8, 9.8, 0.18, 6.6, matObsidianSteel);
      [-5.2, 0.2].forEach((lx) => addBox(g, lx, 4.0, 9.8, 0.14, 0.06, 5.6, mats.interiorCoveMat, 0, 0, 0, false));
      addBox(g, -6.8, 2.1, 11.8, 0.55, 4.2, 0.55, matObsidianSteel);
    }

    // Right Wing: 3-to-4 Car Luxury Showroom Garage w/ Rotating Car Turntable
    addBox(g, 11.5, 2.4, 2.5, 11.4, 4.4, 13.0, mats.stuccoCharcoal);
    addBox(g, 11.5, 4.75, 2.5, 12.2, 0.28, 13.8, mats.metalTrim);
    createGarageDoor(g, 9.0, 0.35, 9.05, 4.4, 2.8, 'modern', 0);
    createGarageDoor(g, 14.0, 0.35, 9.05, 4.4, 2.8, 'modern', 0);
    createDetailedWindow(g, 17.25, 2.4, 2.5, 10.6, 3.2, { style: 'modern', seeThrough: true, ry: HP });

    if (hasShowroomTurntable) {
      const turn = new THREE.Group();
      turn.position.set(11.5, 0.24, 2.5);
      g.add(turn);
      addCyl(turn, 0, 0.08, 0, 2.6, 2.7, 0.14, mats.neonCyan, 24, false);
      addBox(turn, 0, 0.56, 0, 2.0, 0.56, 4.3, mats.carWhite, 0, 0, 0, false);
      addBox(turn, 0, 1.04, -0.2, 1.65, 0.48, 2.1, mats.glassReflect, 0, 0, 0, false);
      animatedTurntables.push(turn);
    }

    // Rooftop Amenity: Helipad vs. Sky Lounge
    if (roofFeature === 'helipad') {
      addBox(g, -2.5, 9.85, -1.5, 11.5, 0.28, 11.5, mats.helipadMat, 0, 0, 0, false);
      [[-7.8, -6.8], [2.8, -6.8], [-7.8, 3.8], [2.8, 3.8]].forEach(([bx, bz]) => {
        addBox(g, bx, 10.08, bz, 0.28, 0.22, 0.28, mats.neonCyan, 0, 0, 0, false);
      });
    } else {
      addBox(g, -2.5, 9.82, -1.5, 16.5, 0.18, 11.5, mats.boardwalkWood, 0, 0, 0, false);
      addBox(g, -2.5, 10.35, 4.1, 16.5, 0.95, 0.12, mats.glassReflect, 0, 0, 0, false);
      addBox(g, -6.5, 10.15, -2.5, 4.2, 0.55, 3.6, mats.travertine, 0, 0, 0, false);
      addBox(g, -6.5, 10.42, -2.5, 3.6, 0.12, 3.0, mats.poolWater, 0, 0, 0, false);
    }

    // Expansive Backyard Resort: Rippling Pool, Spa, Louvered Cabana, Loungers, Fire Bowls & BBQ
    addBox(g, -8.5, 0.22, -16.5, 15.5, 0.28, 9.5, mats.travertine, 0, 0, 0, false);
    addBox(g, -8.5, 0.35, -16.5, 13.8, 0.12, 7.8, matPoolAnimated, 0, 0, 0, false);
    [0.42, 0.62, 0.82].forEach((sy, i) => addBox(g, -14.8 + i * 0.45, sy * 0.5, -13.5, 0.45, sy, 1.8, mats.travertine, 0, 0, 0, false));
    addBox(g, -18.5, 0.42, -15.5, 4.2, 0.72, 4.2, mats.cedarWood, 0, 0, 0, false);
    addBox(g, -18.5, 0.77, -15.5, 3.5, 0.12, 3.5, matPoolAnimated, 0, 0, 0, false);

    // Louvered Poolside Cabana w/ Base Plates, Sheer Curtains, Sectional Sofa & Overhead LED Strip
    addBox(g, -16.5, 0.22, -23.5, 6.4, 0.24, 4.8, mats.travertine, 0, 0, 0, false);
    [[-19.4, -25.6], [-13.6, -25.6], [-19.4, -21.4], [-13.6, -21.4]].forEach(([px, pz]) => {
      addBox(g, px, 0.36, pz, 0.34, 0.08, 0.34, matObsidianSteel, 0, 0, 0, false);
      addBox(g, px, 1.85, pz, 0.18, 3.0, 0.18, matObsidianSteel, 0, 0, 0, true);
    });
    for (let s = -25.6; s <= -21.4; s += 0.35) addBox(g, -16.5, 3.38, s, 6.4, 0.10, 0.14, mats.cedarWood, 0, 0, 0, false);
    addBox(g, -16.5, 3.28, -23.5, 5.4, 0.06, 0.16, mats.interiorCoveMat, 0, 0, 0, false);
    addBox(g, -19.4, 1.85, -23.5, 0.06, 2.8, 3.8, matSheerCurtain, 0, 0, 0, false);
    addBox(g, -13.6, 1.85, -23.5, 0.06, 2.8, 3.8, matSheerCurtain, 0, 0, 0, false);
    addBox(g, -16.5, 0.56, -24.6, 4.2, 0.42, 1.1, mats.sidingCream, 0, 0, 0, false);
    addBox(g, -16.5, 0.54, -23.0, 1.8, 0.28, 0.9, mats.travertine, 0, 0, 0, false);

    // Sunken Fire-Pit Lounge, Outdoor BBQ Island & Flanking Architectural Fire Bowls
    addBox(g, 4.5, 0.24, -15.5, 7.4, 0.28, 6.8, mats.travertine, 0, 0, 0, false);
    addCyl(g, 4.5, 0.52, -15.5, 1.15, 1.25, 0.46, mats.ledgeStone, 14, false);
    addCyl(g, 4.5, 0.77, -15.5, 0.80, 0.80, 0.12, matEmberGlow, 14, false);
    const pitFlame = addBox(g, 4.5, 1.05, -15.5, 0.55, 0.55, 0.55, matEmberGlow, 0.78, 0, 0, false);
    animatedFlames.push({ mesh: pitFlame, worldPos: toWorld(4.5, -15.5), baseY: 1.05 });
    addBox(g, 4.5, 0.56, -18.2, 5.2, 0.44, 1.0, mats.sidingCream, 0, 0, 0, false);
    addBox(g, -1.8, 0.68, -11.5, 2.8, 0.95, 0.95, mats.ledgeStone, 0, 0, 0, false);
    addBox(g, -1.8, 1.28, -11.5, 1.1, 0.35, 0.65, matObsidianSteel, 0, 0, 0, false);

    [[-1.2, -13.0], [-15.8, -13.0], [-5.6, 6.6], [0.6, 6.6]].forEach(([fx, fz]) => {
      addCyl(g, fx, 0.58, fz, 0.52, 0.36, 0.55, matObsidianSteel, 12, false);
      addCyl(g, fx, 0.87, fz, 0.42, 0.42, 0.08, matEmberGlow, 12, false);
      const bowlFlame = addBox(g, fx, 1.05, fz, 0.28, 0.32, 0.28, matEmberGlow, 0.6, 0, 0, false);
      animatedFlames.push({ mesh: bowlFlame, worldPos: toWorld(fx, fz), baseY: 1.05 });
    });

    // Resort Pool Loungers, Cushions, Side Tables & Cantilevered Market Umbrellas
    [-12.5, -9.5, -6.5].forEach((lx) => {
      const lw = toWorld(lx, -10.5);
      queueInstance(geoLounger, matObsidianSteel, lw.x, 0.26, lw.z, rotY);
      addBox(g, lx, 0.44, -10.5, 0.74, 0.08, 1.82, mats.sidingCream, 0, 0, 0, false);
      addCyl(g, lx + 1.1, 0.38, -10.5, 0.28, 0.28, 0.42, mats.travertine, 10, false);
      addCyl(g, lx + 1.1, 1.35, -10.5, 0.04, 0.04, 2.1, matObsidianSteel, 8, false);
      addCyl(g, lx + 1.1, 2.38, -10.5, 0.25, 1.35, 0.38, mats.sidingCream, 12, false);
    });

    // Parked Luxury & Exotic Vehicles (Clear of Active Driving Lane) + Path Bollards & Planters
    const carBodyMats = [matExoticRed, matExoticGold, mats.carBlack, mats.carSilver];
    buildParkedCarProp(g, 9.2, 19.2, PI, carBodyMats[id.charCodeAt(id.length - 1) % carBodyMats.length]);
    if (archetype === 'courtyard_villa' || archetype === 'mediterranean_palazzo') {
      buildParkedCarProp(g, -2.5, 11.2, HP, mats.carWhite);
    }
    [-4.8, 0.2].forEach((bx) => {
      [9.5, 13.5, 17.5, 21.5].forEach((bz) => {
        addCyl(g, bx, 0.42, bz, 0.08, 0.09, 0.68, matObsidianSteel, 8, false);
        addCyl(g, bx, 0.78, bz, 0.085, 0.085, 0.10, matBollardGlow, 8, false);
      });
    });
    [[-7.6, 5.4], [2.6, 5.4]].forEach(([px, pz]) => {
      addCyl(g, px, 0.55, pz, 0.58, 0.44, 0.85, mats.travertine, 12, false);
      addCyl(g, px, 1.35, pz, 0.78, 0.35, 1.1, mats.foliageOak, 10, false);
    });
    addTrashAndRecyclingBins(toWorld(16.6, -2.5).x, toWorld(16.6, -2.5).z, rotY);

    if (courtType === 'basketball' || courtType === 'tennis') {
      const courtMat = courtType === 'basketball' ? mats.bballCourtMat : mats.tennisCourtMat;
      addBox(g, 11.5, 0.16, -21.5, 22.0, 0.18, 12.0, courtMat, 0, 0, 0, false);
      addBox(g, 11.5, 1.65, -27.5, 22.0, 3.0, 0.12, mats.wroughtIron, 0, 0, 0, false);
      addBox(g, 22.5, 1.65, -21.5, 0.12, 3.0, 12.0, mats.wroughtIron, 0, 0, 0, false);
      if (courtType === 'basketball') {
        [1.2, 21.8].forEach((hx) => {
          addCyl(g, hx, 1.8, -21.5, 0.10, 0.12, 3.4, mats.metalTrim, 8, false);
          addBox(g, hx + (hx < 10 ? 0.5 : -0.5), 3.3, -21.5, 0.12, 1.1, 1.7, mats.glassReflect, 0, 0, 0, false);
        });
      } else {
        addBox(g, 11.5, 0.65, -21.5, 0.12, 1.0, 10.6, mats.whiteTrim, 0, 0, 0, false);
      }
      [[1.0, -27.2], [22.0, -27.2]].forEach(([fx, fz]) => {
        addCyl(g, fx, 3.2, fz, 0.10, 0.14, 6.2, mats.metalTrim, 8, false);
        const fBulb = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: new THREE.Color(0xe0f2fe), emissiveIntensity: 1.5 });
        floodlightBulbs.push(fBulb);
        addBox(g, fx, 6.2, fz + 0.3, 0.85, 0.42, 0.35, fBulb, 0, 0, 0, false);
      });
    }

    lightAnchorPositions.push(new THREE.Vector3(x, 4.2, z));

  }

  // ---------------------------------------------------------------------------
  // 6. QUADRANT NEIGHBORHOOD & ESTATE ASSEMBLIES
  // ---------------------------------------------------------------------------

  function populateQuadrantStreetscape(par, sx, sz, nsName, ew1Name, ew2Name, treeMat) {
    const xInner = sx * 36, xMid = sx * 104, xOuter = sx * 172;
    const zNear  = sz * 172, zSt1 = sz * 210, zSt2 = sz * 254, zFar = sz * 285;

    // Continuous Asphalt Streets + Sidewalks on BOTH Sides of Every N-S & E-W Street
    buildCurvedRoad(par, [{ x: xOuter, z: zSt1 }, { x: xMid, z: zSt1 }, { x: xInner, z: zSt1 }], 9.0, mats.asphaltDark);
    buildCurvedRoad(par, [{ x: xOuter, z: zSt2 }, { x: xMid, z: zSt2 }, { x: xInner, z: zSt2 }], 9.0, mats.asphaltDark);
    buildCurvedRoad(par, [{ x: xMid, z: zNear }, { x: xMid, z: sz * 232 }, { x: xMid, z: zFar }], 9.0, mats.asphaltDark);
    // Connect zFar Estate Boulevard across full quadrant width so mansion driveways meet real asphalt
    buildCurvedRoad(par, [{ x: sx * 275, z: zFar }, { x: xMid, z: zFar }, { x: xInner, z: zFar }], 9.5, mats.asphaltDark);

    // 4-Way Center Intersections (Only True 4-Way Junctions)
    buildIntersectionAndCrosswalks(par, xMid, zSt1, {
      hasStreetlight: true, nsStreetName: nsName, ewStreetName: ew1Name, stopDirs: ['N', 'S', 'E', 'W']
    });
    buildIntersectionAndCrosswalks(par, xMid, zSt2, {
      hasStreetlight: true, nsStreetName: nsName, ewStreetName: ew2Name, stopDirs: ['N', 'S', 'E', 'W']
    });

 // --- START: Quadrant T-Intersection Crosswalk Alignment ---
    // Valid T-Intersections Where Quadrant Streets Meet CityOverworld Avenues (No Floating Grass Crosswalks)
    buildIntersectionAndCrosswalks(par, xMid, zNear, {
      cwNorth: sz < 0, cwSouth: sz > 0, cwEast: true, cwWest: true,
      nsStreetName: nsName, ewStreetName: 'CROSS AVE', stopDirs: [sz > 0 ? 'S' : 'N']
    });
    buildIntersectionAndCrosswalks(par, xMid, zFar, {
      cwNorth: sz > 0, cwSouth: sz < 0, cwEast: true, cwWest: true,
      nsStreetName: nsName, ewStreetName: 'CREST PKWY', stopDirs: [sz > 0 ? 'N' : 'S']
    });
    buildIntersectionAndCrosswalks(par, xOuter, zSt1, {
      cwNorth: true, cwSouth: true, cwEast: sx < 0, cwWest: sx > 0,
      nsStreetName: 'RIDGE BLVD', ewStreetName: ew1Name, stopDirs: [sx > 0 ? 'E' : 'W']
    });
    buildIntersectionAndCrosswalks(par, xOuter, zSt2, {
      cwNorth: true, cwSouth: true, cwEast: sx < 0, cwWest: sx > 0,
      nsStreetName: 'RIDGE BLVD', ewStreetName: ew2Name, stopDirs: [sx > 0 ? 'E' : 'W']
    });
// --- END: Quadrant T-Intersection Crosswalk Alignment ---

    buildIntersectionAndCrosswalks(par, xOuter, zSt2, {
      cwNorth: true, cwSouth: true, cwEast: sx < 0, cwWest: sx > 0,
      nsStreetName: 'RIDGE BLVD', ewStreetName: ew2Name, stopDirs: [sx > 0 ? 'E' : 'W']
    });

    // Spaced Mid-Block Streetlights, Trees & Hydrants Placed at ±7.6m (Cleanly Outside Sidewalks)
    [62, 146].forEach((ax, idx) => {
      buildSingleStreetlight(par, sx * ax, zSt1 - sz * 7.6, sz > 0 ? 0 : PI);
      buildSingleStreetlight(par, sx * ax, zSt2 + sz * 7.6, sz > 0 ? PI : 0);
      addStreetTree(sx * (ax + 10), zSt1 - sz * 7.6, treeMat);
      addStreetTree(sx * (ax - 10), zSt2 + sz * 7.6, treeMat);
      if (idx === 0) addFireHydrant(sx * 96, zSt1 - sz * 7.5);
    });
    addFireHydrant(xMid + sx * 7.5, sz * 232);
    addStreetTree(xMid - sx * 7.6, sz * 232, treeMat);

  }

function buildDistrictMonument(par, x, z, rotY, title, subtitle) {
const m = new THREE.Group();
m.position.set(x, 0.04, z);
    par.add(m);
    addBox(m, 0, 0.25, 0, 7.6, 0.45, 1.4, mats.ledgeStone, 0, 0, 0, false);
    addBox(m, 0, 1.35, 0, 6.8, 1.85, 0.85, matLimestone, 0, 0, 0, true);
    addBox(m, 0, 2.38, 0, 7.2, 0.22, 1.05, mats.travertine, 0, 0, 0, false);
    [-3.6, 3.6].forEach((px) => {
      addBox(m, px, 1.45, 0, 0.85, 2.55, 0.95, matLimestone, 0, 0, 0, true);
      addBox(m, px, 2.88, 0, 0.42, 0.36, 0.42, mats.lampGlow, 0, 0, 0, false);
    });
    addBox(m, 0, 1.38, 0.46, 5.2, 1.15, 0.08, createMonumentSignMaterial(title, subtitle), 0, 0, 0, false);
    addBox(m, 0, 0.56, 0.72, 6.2, 0.28, 0.65, mats.foliageHedge, 0, 0, 0, false);
    addBox(m, 0, 0.74, 0.72, 5.8, 0.14, 0.45, mats.foliageCherry, 0, 0, 0, false);
  }
  const ESTATE_ARCHETYPES = [
    'obsidian_villa',
    'brutalist_monolith',
    'mediterranean_palazzo',
    'mountain_lodge',
    'miami_art_deco',
    'courtyard_villa'
  ];

  function buildQuadrantEstates(par, quadIdx, prefix, zPos, rotY, names) {
    const xCoords = quadIdx % 2 === 0 ? [-65, -155, -245] : new Array(65, 155, 245);
    const courts  = ['basketball', 'tennis', 'none'];
    xCoords.forEach((ex, lotIdx) => {
      const archIdx = (lotIdx * 3 + quadIdx) % 6;
      buildLuxuryEstate(par, {
        id: `${prefix}_est_${lotIdx + 1}`,
        name: names[lotIdx],
        x: ex,
        z: zPos,
        rotY,
        archetype: ESTATE_ARCHETYPES[archIdx],
        courtType: courts[(lotIdx + quadIdx) % 3],
        roofFeature: (lotIdx + quadIdx) % 2 === 0 ? 'helipad' : 'skylounge',
        hasShowroomTurntable: true
      });
    });
  }

    // 1. NW QUADRANT: UPTOWN RIDGE
  const nw = new THREE.Group(); root.add(nw);
  [
    { x: -138, z: 191,   rotY: 0,  style: 'modern_cantilever' },
    { x: -70,  z: 191,   rotY: 0,  style: 'colonial_georgian' },
    { x: -138, z: 232,   rotY: PI, style: 'colonial_craftsman' },
    { x: -70,  z: 232,   rotY: PI, style: 'modern_glass_villa' },
    { x: -138, z: 269.5, rotY: 0,  style: 'modern_terraced', scaleZ: 0.68 },
    { x: -70,  z: 269.5, rotY: 0,  style: 'colonial_georgian', scaleZ: 0.68 }
  ].forEach((cfg) => buildMidTierHome(nw, cfg));
  buildQuadrantEstates(nw, 0, 'nw', 332, PI, ['Uptown Obsidian Villa', 'Crestview Concrete Monolith', 'Rock Creek Palazzo']);
  populateQuadrantStreetscape(nw, -1, 1, 'MERIDIAN CREST DR', 'VANGUARD WAY', 'SOLARIS CT', mats.foliageOak);
  buildDistrictMonument(nw, -94, 179, PI, 'UPTOWN CREST', 'NORTHWEST ESTATES');
  buildCurvedRoad(nw, [{ x: -275, z: 384 }, { x: -155, z: 384 }, { x: -35, z: 384 }], 9.5, mats.asphaltDark);

  // 2. NE QUADRANT: THE NORF
  const ne = new THREE.Group(); root.add(ne);
  [
    { x: 138, z: 191,   rotY: 0,  style: 'modern_glass_villa' },
    { x: 70,  z: 191,   rotY: 0,  style: 'colonial_craftsman' },
    { x: 138, z: 232,   rotY: PI, style: 'colonial_georgian' },
    { x: 70,  z: 232,   rotY: PI, style: 'modern_cantilever' },
    { x: 138, z: 269.5, rotY: 0,  style: 'modern_terraced', scaleZ: 0.68 },
    { x: 70,  z: 269.5, rotY: 0,  style: 'colonial_craftsman', scaleZ: 0.68 }
  ].forEach((cfg) => buildMidTierHome(ne, cfg));
  buildQuadrantEstates(ne, 1, 'ne', 332, PI, ['Norf Timber Lodge', 'Lotus Art Deco Estate', 'Apex Courtyard Villa']);
  populateQuadrantStreetscape(ne, 1, 1, 'OBSIDIAN RIDGE RD', 'APEX BLVD', 'HALCYON LN', mats.foliageCherry);
  buildDistrictMonument(ne, 94, 179, PI, 'THE NORF', 'NORTHEAST RESERVE');
  buildCurvedRoad(ne, [{ x: 35, z: 384 }, { x: 155, z: 384 }, { x: 275, z: 384 }], 9.5, mats.asphaltDark);

  // 3. SW QUADRANT: SOUTHSIDE HARBOR
  const sw = new THREE.Group(); root.add(sw);
  [
    { x: -138, z: -191,   rotY: PI, style: 'colonial_craftsman' },
    { x: -70,  z: -191,   rotY: PI, style: 'modern_cantilever' },
    { x: -138, z: -232,   rotY: 0,  style: 'modern_glass_villa' },
    { x: -70,  z: -232,   rotY: 0,  style: 'colonial_georgian' },
    { x: -138, z: -269.5, rotY: PI, style: 'colonial_craftsman', scaleZ: 0.68 },
    { x: -70,  z: -269.5, rotY: PI, style: 'modern_terraced', scaleZ: 0.68 }
  ].forEach((cfg) => buildMidTierHome(sw, cfg));
  buildQuadrantEstates(sw, 2, 'sw', -332, 0, ['Potomac Palazzo', 'Harborpoint Timber Lodge', 'Marina Art Deco Mansion']);
  populateQuadrantStreetscape(sw, -1, -1, 'SOVEREIGN BLVD', 'MARINA CREST', 'HARBORPOINT DR', mats.foliageWillow);
  buildDistrictMonument(sw, -94, -179, 0, 'SOUTHSIDE HARBOR', 'WATERFRONT ESTATES');
  buildCurvedRoad(sw, [{ x: -275, z: -384 }, { x: -155, z: -384 }, { x: -35, z: -384 }], 9.5, mats.asphaltDark);

  // 4. SE QUADRANT: SOUTHSIDE FOUNDRY
  const se = new THREE.Group(); root.add(se);
  [
    { x: 138, z: -191,   rotY: PI, style: 'modern_terraced' },
    { x: 70,  z: -191,   rotY: PI, style: 'colonial_georgian' },
    { x: 138, z: -232,   rotY: 0,  style: 'colonial_craftsman' },
    { x: 70,  z: -232,   rotY: 0,  style: 'modern_cantilever' },
    { x: 138, z: -269.5, rotY: PI, style: 'modern_glass_villa', scaleZ: 0.68 },
    { x: 70,  z: -269.5, rotY: PI, style: 'colonial_georgian', scaleZ: 0.68 }
  ].forEach((cfg) => buildMidTierHome(se, cfg));
  buildQuadrantEstates(se, 3, 'se', -332, 0, ['Anacostia Courtyard Villa', 'Foundry Obsidian Haus', 'Sovereign Concrete Monolith']);
  populateQuadrantStreetscape(se, 1, -1, 'IRONWOOD PKWY', 'AURELIA WAY', 'VALKYRIE AVE', mats.foliageOak);
  buildDistrictMonument(se, 94, -179, 0, 'SOUTHSIDE FOUNDRY', 'EASTERN HEIGHTS');
  buildCurvedRoad(se, [{ x: 35, z: -384 }, { x: 155, z: -384 }, { x: 275, z: -384 }], 9.5, mats.asphaltDark);

  buildRegisteredDrivewayAprons(root);
  flushAllInstances();

  _activeAnimUpdater = (dt = 0.016, playerPos = null, vehiclePos = null) => {
    const step = Math.min(0.08, dt || 0.016);
    for (let i = 0; i < animatedTurntables.length; i++) {
      animatedTurntables[i].rotation.y += step * 0.45;
          // Animated swimming pool water ripples
    texPoolRippleNormal.offset.x = (texPoolRippleNormal.offset.x + step * 0.08) % 1;
    texPoolRippleNormal.offset.y = (texPoolRippleNormal.offset.y + step * 0.05) % 1;

    // <100m Distance-Culled Fire Bowl & Fire Pit Flicker
    const nowT = performance.now() * 0.008;
    for (let i = 0; i < animatedFlames.length; i++) {
      const f = animatedFlames[i];
      if (playerPos) {
        const dx = f.worldPos.x - playerPos.x;
        const dz = f.worldPos.z - playerPos.z;
        if (dx * dx + dz * dz > 10000) continue; // Cull beyond 100m
      }
      const flick = Math.sin(nowT + i * 1.7) * 0.18 + Math.cos(nowT * 1.6 + i) * 0.12;
      f.mesh.scale.set(1 + flick * 0.4, 1 + flick, 1 + flick * 0.4);
      f.mesh.rotation.y += step * 2.4;
      f.mesh.position.y = f.baseY + flick * 0.05;
    }

    }
    for (let i = 0; i < animatedGates.length; i++) {
      const gate = animatedGates[i];
      let near = false;
      if (playerPos && gate.pos.distanceToSquared(playerPos) < 260) near = true;
      if (vehiclePos && gate.pos.distanceToSquared(vehiclePos) < 340) near = true;
      const target = near ? 1 : 0;
      gate.openFactor += (target - gate.openFactor) * Math.min(1, step * 4.5);
      gate.leftPivot.rotation.y  = -gate.openFactor * (HP * 0.92);
      gate.rightPivot.rotation.y =  gate.openFactor * (HP * 0.92);
      if (near) {
        gate.ledMat.emissive.setHex(0x22c55e);
        gate.ledMat.color.setHex(0xdcfce7);
      } else {
        gate.ledMat.emissive.setHex(0xef4444);
        gate.ledMat.color.setHex(0xfee2e2);
      }
    }
  };

  _activeLightUpdater = (timeMode = 'GOLDEN', playerPos = null) => {
    const isNight = timeMode === 'NIGHT';
    const isDusk  = timeMode === 'GOLDEN' || timeMode === 'DUSK';
    const winIntensity   = isNight ? 0.92 : (isDusk ? 0.55 : 0.0);
    const sconceGlow     = isNight ? 1.65 : (isDusk ? 0.85 : 0.0);
    const streetGlow     = isNight ? 1.85 : (isDusk ? 0.95 : 0.0);
    const floodGlow      = isNight ? 1.95 : (isDusk ? 0.65 : 0.0);
    const spillOpacity   = isNight ? 0.26 : (isDusk ? 0.12 : 0.0);

    for (let i = 0; i < windowLitMaterials.length; i++) {
      const m = windowLitMaterials[i];
      m.emissiveIntensity = m.userData.nightActive ? winIntensity : 0.0;
    }
    for (let i = 0; i < sconceBulbMaterials.length; i++) {
      sconceBulbMaterials[i].emissiveIntensity = sconceGlow;
    }
    for (let i = 0; i < streetLampBulbs.length; i++) {
      streetLampBulbs[i].emissiveIntensity = streetGlow;
    }
    for (let i = 0; i < floodlightBulbs.length; i++) {
      floodlightBulbs[i].emissiveIntensity = floodGlow;
    }
    for (let i = 0; i < groundSpillMaterials.length; i++) {
      groundSpillMaterials[i].opacity = spillOpacity;
    }

    if ((!isNight && !isDusk) || !playerPos) {
      for (let i = 0; i < pooledLights.length; i++) pooledLights[i].intensity = 0;
      return;
    }
    const nearest = lightAnchorPositions
      .map((pos) => ({ pos, d2: pos.distanceToSquared(playerPos) }))
      .filter((item) => item.d2 < 3600)
      .sort((a, b) => a.d2 - b.d2)
      .slice(0, pooledLights.length);

    for (let i = 0; i < pooledLights.length; i++) {
      const pl = pooledLights[i];
      if (i < nearest.length) {
        pl.position.copy(nearest[i].pos);
        pl.intensity = isNight ? 1.75 : 0.80;
      } else {
        pl.intensity = 0;
      }
    }
  };

  return root;
}

window.buildQuadrantNeighborhoods = buildQuadrantNeighborhoods;
