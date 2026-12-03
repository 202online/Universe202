// World/TransitAndGpsSystem.js — Part 1A
import * as THREE from 'three';

export const WORLD_DESTINATIONS = [
  { id: 'PLAZA', name: 'Chuck Brown Plaza', emoji: '🏛️', x: 0, z: 0, wx: 0, wz: 18, rx: 0, rz: 116, color: '#F8FAFC', tags: ['plaza', 'center', 'metro', 'hub', 'hangout'] },
  { id: 'THEATER', name: 'Theater Two (North)', emoji: '🎭', x: 0, z: 78, wx: 0, wz: 64, rx: 0, rz: 116, color: '#F59E0B', tags: ['theater', 'zimu', 'tournament', 'shows', 'movies', 'north'] },
  { id: 'BANK', name: 'Central Bank & Library 202 (South)', emoji: '🏦', x: -46, z: -78, wx: -46, wz: -64, rx: 0, rz: -116, color: '#38BDF8', tags: ['bank', 'library', 'money', 'loans', 'study', 'south'] },
  { id: 'CASINO', name: 'Chroma Club Casino & Hotel (West)', emoji: '🎰', x: -78, z: 0, wx: -64, wz: 0, rx: -116, rz: 0, color: '#A855F7', tags: ['casino', 'games', 'slots', 'derby', 'zimu', 'hotel', 'west'] },
  { id: 'GALLERIA', name: 'Twooh Two Galleria & Exotics (East)', emoji: '🛍️', x: 78, z: 0, wx: 64, wz: 0, rx: 116, rz: 0, color: '#10B981', tags: ['mall', 'shop', 'cars', 'showroom', 'galleria', 'east'] },
  { id: 'SUPER_DOME', name: '202 Super Arena (NW)', emoji: '🏀', x: -218, z: 218, wx: -202, wz: 202, rx: -218, rz: 172, color: '#38BDF8', tags: ['games', 'sports', 'basketball', 'arena', 'nw', 'uptown'] },
  { id: 'GRAND_ARCADE', name: 'ARCADE #2 • Grand Arcade (NE)', emoji: '🕹️', x: 218, z: 218, wx: 202, wz: 202, rx: 218, rz: 172, color: '#F43F5E', tags: ['games', 'arcade', 'club', 'zimu', 'ne', 'norf'] },
  { id: 'SW_WHARF', name: 'SW Wharf & X-Games Dome (SW)', emoji: '⚓', x: -218, z: -218, wx: -202, wz: -202, rx: -218, rz: -172, color: '#10B981', tags: ['wharf', 'waterfront', 'xgames', 'ferry', 'sw', 'southside'] },
  { id: 'MOTOR_DISTRICT', name: 'Gridlock Demolition Coliseum (SE)', emoji: '🏎️', x: 218, z: -218, wx: 202, wz: -202, rx: 218, rz: -172, color: '#F59E0B', tags: ['games', 'racing', 'cars', 'demolition', 'coliseum', 'se'] },
  { id: 'NE_MMA', name: 'Octagon Citadel MMA (SE/East)', emoji: '🥊', x: 158, z: -48, wx: 123.5, wz: -48, rx: 116, rz: -48, color: '#F43F5E', tags: ['games', 'mma', 'fight', 'octagon', 'sports'] },
  { id: 'NW_XGAMES', name: 'Uptown X-Games Arena', emoji: '🛹', x: -158, z: -48, wx: -123.5, wz: -48, rx: -116, rz: -48, color: '#38BDF8', tags: ['games', 'xgames', 'skate', 'bmx', 'sports'] },
  { id: 'SW_TRADE_JOB', name: '202 Trade-Job Hub', emoji: '⚡', x: -158, z: 48, wx: -123.5, wz: 48, rx: -116, rz: 48, color: '#10B981', tags: ['jobs', 'careers', 'afk', 'skills', 'training', 'work', 'trade'] },
  { id: 'SE_LIBRARY', name: 'Equities & Research Pavilion', emoji: '📚', x: 158, z: 48, wx: 123.5, wz: 48, rx: 116, rz: 48, color: '#FBBF24', tags: ['study', 'library', 'books', 'stocks', '202x', 'equities'] },
  { id: 'NW_REC', name: 'Uptown Rec Center (NW)', emoji: '🏟️', x: -232, z: 156, wx: -232, wz: 148, rx: -232, rz: 172, color: '#38BDF8', tags: ['rec', 'zimu', 'pvp', 'basketball', 'games', 'nw'] },
  { id: 'NE_REC', name: 'The Norf Rec Center (NE)', emoji: '🏟️', x: 232, z: 156, wx: 232, wz: 148, rx: 232, rz: 172, color: '#F43F5E', tags: ['rec', 'zimu', 'pvp', 'basketball', 'games', 'ne'] },
  { id: 'SW_REC', name: 'SW Waterfront Rec Center (SW)', emoji: '🏟️', x: -232, z: -156, wx: -232, wz: -148, rx: -232, rz: -172, color: '#10B981', tags: ['rec', 'zimu', 'pvp', 'basketball', 'games', 'sw'] },
  { id: 'SE_REC', name: 'SE Foundry Rec Center (SE)', emoji: '🏟️', x: 232, z: -156, wx: 232, wz: -148, rx: 232, rz: -172, color: '#F59E0B', tags: ['rec', 'zimu', 'pvp', 'basketball', 'games', 'se'] }
];

export const METRO_ENTRANCES = [
  { id: 'ME_PLAZA_NW', stationId: 'PLAZA_HUB', stationName: 'METRO CENTER • PLAZA HUB', x: -38, z: 38, rotY: (3 * Math.PI) / 4 },
  { id: 'ME_PLAZA_NE', stationId: 'PLAZA_HUB', stationName: 'METRO CENTER • PLAZA HUB', x: 38, z: 38, rotY: (-3 * Math.PI) / 4 },
  { id: 'ME_PLAZA_SW', stationId: 'PLAZA_HUB', stationName: 'METRO CENTER • PLAZA HUB', x: -38, z: -38, rotY: Math.PI / 4 },
  { id: 'ME_PLAZA_SE', stationId: 'PLAZA_HUB', stationName: 'METRO CENTER • PLAZA HUB', x: 38, z: -38, rotY: -Math.PI / 4 },
  { id: 'ME_NW_QUAD', stationId: 'NW_HUB', stationName: 'UPTOWN • 202 SUPER ARENA', x: -192, z: 194, rotY: Math.PI * 0.75 },
  { id: 'ME_NE_QUAD', stationId: 'NE_HUB', stationName: 'THE NORF • ARCADE #2', x: 192, z: 194, rotY: -Math.PI * 0.75 },
  { id: 'ME_SW_QUAD', stationId: 'SW_HUB', stationName: 'SOUTHSIDE • SW WHARF', x: -192, z: -194, rotY: Math.PI * 0.25 },
  { id: 'ME_SE_QUAD', stationId: 'SE_HUB', stationName: 'SOUTHSIDE • GRIDLOCK COLISEUM', x: 192, z: -194, rotY: -Math.PI * 0.25 }
];

export const METRO_STATIONS = [
  { id: 'PLAZA_HUB', name: 'Chuck Brown Plaza Central Hub', x: 38, z: 38 },
  { id: 'NW_HUB', name: 'NW Super Arena / Uptown Metro', x: -192, z: 194 },
  { id: 'NE_HUB', name: 'NE Arcade #2 / Norf Metro', x: 192, z: 194 },
  { id: 'SW_HUB', name: 'SW Wharf / Southside Metro', x: -192, z: -194 },
  { id: 'SE_HUB', name: 'SE Gridlock Coliseum Metro', x: 192, z: -194 }
];

// World/TransitAndGpsSystem.js — Part 1B
// --- START: BUS_STOPS Curb Alignment ---
export const BUS_STOPS = [
  // === WESTSIDE LINE (NW <-> SW): Corner & Intersection Street Curbs ===
  { id: 'BW_M1', line: 'WEST', name: 'NW Super Dome Metro Hub (5m Layover)', x: -178.2, z: 244, rotY: -Math.PI / 2, isHub: true },
  { id: 'BW_I1', line: 'WEST', name: 'NW Inner Ring & North Corner (West)', x: -122.2, z: -98, rotY: -Math.PI / 2, isHub: false },
  { id: 'BW_I2', line: 'WEST', name: 'NW Inner Ring & North Corner (East)', x: -109.8, z: -98, rotY: Math.PI / 2, isHub: false },
  { id: 'BW_I3', line: 'WEST', name: 'SW Inner Ring & South Corner (West)', x: -122.2, z: 98, rotY: -Math.PI / 2, isHub: false },
  { id: 'BW_I4', line: 'WEST', name: 'SW Inner Ring & South Corner (East)', x: -109.8, z: 98, rotY: Math.PI / 2, isHub: false },
  { id: 'BW_M8', line: 'WEST', name: 'SW Wharf Metro Hub (5m Layover)', x: -178.2, z: -244, rotY: -Math.PI / 2, isHub: true },

  // === WESTSIDE COLLECTOR & OUTER INTERSECTION CORNERS (±172m & ±285m Roads) ===
  { id: 'BW_C1', line: 'WEST', name: 'NW Collector & Cross Ave Corner', x: -178.2, z: -20, rotY: -Math.PI / 2, isHub: false },
  { id: 'BW_C2', line: 'WEST', name: 'NW Collector & North Ave Corner', x: -178.2, z: -152, rotY: -Math.PI / 2, isHub: false },
  { id: 'BW_C3', line: 'WEST', name: 'NW Collector & Outer Ring Corner', x: -178.2, z: -268, rotY: -Math.PI / 2, isHub: false },
  { id: 'BW_C4', line: 'WEST', name: 'SW Collector & Cross Ave Corner', x: -178.2, z: 20, rotY: -Math.PI / 2, isHub: false },
  { id: 'BW_C5', line: 'WEST', name: 'SW Collector & South Ave Corner', x: -178.2, z: 152, rotY: -Math.PI / 2, isHub: false },
  { id: 'BW_C6', line: 'WEST', name: 'SW Collector & Outer Ring Corner', x: -178.2, z: 268, rotY: -Math.PI / 2, isHub: false },

  { id: 'BW_O1', line: 'WEST', name: 'NW Boardwalk & North Outer Corner', x: -291.2, z: -268, rotY: -Math.PI / 2, isHub: false },
  { id: 'BW_O2', line: 'WEST', name: 'NW Boardwalk & Collector Corner', x: -291.2, z: -152, rotY: -Math.PI / 2, isHub: false },
  { id: 'BW_O3', line: 'WEST', name: 'West Cross & Boardwalk Intersection', x: -291.2, z: -20, rotY: -Math.PI / 2, isHub: false },
  { id: 'BW_O4', line: 'WEST', name: 'SW Boardwalk & Collector Corner', x: -291.2, z: 152, rotY: -Math.PI / 2, isHub: false },
  { id: 'BW_O5', line: 'WEST', name: 'SW Boardwalk & South Outer Corner', x: -291.2, z: 268, rotY: -Math.PI / 2, isHub: false },

  { id: 'BW_EW1', line: 'WEST', name: 'NW North Outer & Collector Corner', x: -192, z: -291.2, rotY: Math.PI, isHub: false },
  { id: 'BW_EW2', line: 'WEST', name: 'NW Collector & Inner Ring Corner', x: -136, z: -178.2, rotY: Math.PI, isHub: false },
  { id: 'BW_EW3', line: 'WEST', name: 'SW Collector & Inner Ring Corner', x: -136, z: 178.2, rotY: 0, isHub: false },
  { id: 'BW_EW4', line: 'WEST', name: 'SW South Outer & Collector Corner', x: -192, z: 291.2, rotY: 0, isHub: false },

  // === EASTSIDE LINE (NE <-> SE): Corner & Intersection Street Curbs ===
  { id: 'BE_M1', line: 'EAST', name: 'NE Grand Arcade Metro Hub (5m Layover)', x: 178.2, z: 244, rotY: Math.PI / 2, isHub: true },
  { id: 'BE_I1', line: 'EAST', name: 'NE Inner Ring & North Corner (East)', x: 122.2, z: -98, rotY: Math.PI / 2, isHub: false },
  { id: 'BE_I2', line: 'EAST', name: 'NE Inner Ring & North Corner (West)', x: 109.8, z: -98, rotY: -Math.PI / 2, isHub: false },
  { id: 'BE_I3', line: 'EAST', name: 'SE Inner Ring & South Corner (East)', x: 122.2, z: 98, rotY: Math.PI / 2, isHub: false },
  { id: 'BE_I4', line: 'EAST', name: 'SE Inner Ring & South Corner (West)', x: 109.8, z: 98, rotY: -Math.PI / 2, isHub: false },
  { id: 'BE_M8', line: 'EAST', name: 'SE Motor District Metro Hub (5m Layover)', x: 178.2, z: -244, rotY: Math.PI / 2, isHub: true },

  // === EASTSIDE COLLECTOR & OUTER INTERSECTION CORNERS (±172m & ±285m Roads) ===
  { id: 'BE_C1', line: 'EAST', name: 'NE Collector & Cross Ave Corner', x: 178.2, z: -20, rotY: Math.PI / 2, isHub: false },
  { id: 'BE_C2', line: 'EAST', name: 'NE Collector & North Ave Corner', x: 178.2, z: -152, rotY: Math.PI / 2, isHub: false },
  { id: 'BE_C3', line: 'EAST', name: 'NE Collector & Outer Ring Corner', x: 178.2, z: -268, rotY: Math.PI / 2, isHub: false },
  { id: 'BE_C4', line: 'EAST', name: 'SE Collector & Cross Ave Corner', x: 178.2, z: 20, rotY: Math.PI / 2, isHub: false },
  { id: 'BE_C5', line: 'EAST', name: 'SE Collector & South Ave Corner', x: 178.2, z: 152, rotY: Math.PI / 2, isHub: false },
  { id: 'BE_C6', line: 'EAST', name: 'SE Collector & Outer Ring Corner', x: 178.2, z: 268, rotY: Math.PI / 2, isHub: false },

  { id: 'BE_O1', line: 'EAST', name: 'NE East Outer & North Outer Corner', x: 291.2, z: -268, rotY: Math.PI / 2, isHub: false },
  { id: 'BE_O2', line: 'EAST', name: 'NE East Outer & Collector Corner', x: 291.2, z: -152, rotY: Math.PI / 2, isHub: false },
  { id: 'BE_O3', line: 'EAST', name: 'East Cross & Outer Ring Intersection', x: 291.2, z: -20, rotY: Math.PI / 2, isHub: false },
  { id: 'BE_O4', line: 'EAST', name: 'SE East Outer & Collector Corner', x: 291.2, z: 152, rotY: Math.PI / 2, isHub: false },
  { id: 'BE_O5', line: 'EAST', name: 'SE East Outer & South Outer Corner', x: 291.2, z: 268, rotY: Math.PI / 2, isHub: false },

  { id: 'BE_EW1', line: 'EAST', name: 'NE North Outer & Collector Corner', x: 192, z: -291.2, rotY: Math.PI, isHub: false },
  { id: 'BE_EW2', line: 'EAST', name: 'NE Collector & Inner Ring Corner', x: 136, z: -178.2, rotY: Math.PI, isHub: false },
  { id: 'BE_EW3', line: 'EAST', name: 'SE Collector & Inner Ring Corner', x: 136, z: 178.2, rotY: 0, isHub: false },
  { id: 'BE_EW4', line: 'EAST', name: 'SE South Outer & Collector Corner', x: 192, z: 291.2, rotY: 0, isHub: false }
];
// --- END: BUS_STOPS Curb Alignment ---


export class TransitAndGpsSystem {
  constructor(scene, avatarMgr, camera, state, helpers) {
    this.scene = scene;
    this.avatarMgr = avatarMgr;
    this.camera = camera;
    this.state = state;
    this.helpers = helpers;

    this.root = new THREE.Group();
    this.root.name = 'TransitAndGpsSystem';

    this.activeDest = null;
    this.mode = 'walk';
    this.routeData = null;
    this._activeRide = null;

    this._build3DTransitProps();
    this._syncPhoneSearchAndGps();
    this._buildGpsHudPanel();
    this.scene.add(this.root);
  }
// World/TransitAndGpsSystem.js — Part 2A
  _createTransitSignTextures() {
    // 1. White "M metrobus M" Shelter Fascia Texture
    const busC = document.createElement('canvas');
    busC.width = 512;
    busC.height = 96;
    const bctx = busC.getContext('2d');
    bctx.fillStyle = '#f8fafc';
    bctx.fillRect(0, 0, 512, 96);

    for (const bx of new Array(24, 436)) {
      bctx.strokeStyle = '#334155';
      bctx.lineWidth = 3;
      bctx.strokeRect(bx, 18, 52, 54);
      bctx.fillStyle = '#1e293b';
      bctx.font = '900 32px Arial, sans-serif';
      bctx.textAlign = 'center';
      bctx.fillText('M', bx + 26, 52);
      const stripes = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6'];
      stripes.forEach((col, i) => {
        bctx.fillStyle = col;
        bctx.fillRect(bx + 6 + i * 10, 60, 10, 6);
      });
    }
    bctx.fillStyle = '#e11d48';
    bctx.font = '900 38px "Segoe UI", Arial, sans-serif';
    bctx.textAlign = 'center';
    bctx.fillText('metrobus', 256, 62);
    const busFasciaTex = new THREE.CanvasTexture(busC);
    busFasciaTex.colorSpace = THREE.SRGBColorSpace;

    // 2. Bronze Rectangular Metro Pylon Texture ("M" + multi-color D.C. line bars)
    const pyC = document.createElement('canvas');
    pyC.width = 128;
    pyC.height = 512;
    const pctx = pyC.getContext('2d');
    pctx.fillStyle = '#4a3b32';
    pctx.fillRect(0, 0, 128, 512);
    pctx.fillStyle = '#f8fafc';
    pctx.font = '900 76px Arial, sans-serif';
    pctx.textAlign = 'center';
    pctx.fillText('M', 64, 96);

    const lineColors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#94a3b8'];
    lineColors.forEach((c, idx) => {
      pctx.fillStyle = c;
      pctx.fillRect(22, 120 + idx * 24, 84, 15);
    });
    pctx.fillStyle = '#e2e8f0';
    pctx.font = 'bold 20px Arial, sans-serif';
    pctx.fillText('metro', 64, 292);
    const pylonTex = new THREE.CanvasTexture(pyC);
    pylonTex.colorSpace = THREE.SRGBColorSpace;

    return { busFasciaTex, pylonTex };
  }

  _build3DTransitProps() {
    const { busFasciaTex, pylonTex } = this._createTransitSignTextures();
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x4a3b32, roughness: 0.35, metalness: 0.78 });
    const charcoalMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.42, metalness: 0.72 });
    const whiteStoneMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.55 });
    const lightWoodMat = new THREE.MeshStandardMaterial({ color: 0xe7d5b8, roughness: 0.62 });
    const darkPitMat = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.85 });
    const clearGlassMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe, roughness: 0.1, metalness: 0.25, transparent: true, opacity: 0.48
    });
    const globeMat = new THREE.MeshStandardMaterial({
      color: 0xfefce8, emissive: 0xfef08a, emissiveIntensity: 1.8, roughness: 0.2
    });
    const pylonMat = new THREE.MeshStandardMaterial({ map: pylonTex, roughness: 0.35, metalness: 0.6 });
    const busSignMat = new THREE.MeshStandardMaterial({ map: busFasciaTex, roughness: 0.3 });

    // Station Header Sign Texture ("M METRO CENTER • ALL LINES")
    const makeStationHeaderTex = (stationTitle) => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 96;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#4a3b32';
      ctx.fillRect(0, 0, 512, 96);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '900 44px Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('M', 22, 54);
      ctx.font = '900 22px Arial, sans-serif';
      ctx.fillText(stationTitle, 74, 38);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = 'bold 14px Arial, sans-serif';
      ctx.fillText('202 Transit • Underground Express • All Lines', 74, 58);
      const bars = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#94a3b8'];
      bars.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(22 + i * 78, 72, 74, 8);
      });
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const escalSteelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.28, metalness: 0.85 });
    const rubberRailMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.45, metalness: 0.3 });
    const yellowTactileMat = new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.65 });
    const innerLightWallMat = new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.55 });
    const lowerPortalGlowMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd, emissive: 0x38bdf8, emissiveIntensity: 0.85, roughness: 0.15
    });

    // 1. 8 D.C. Metro Station Entrances (Open Parapet + Dual Descending Escalators + Bronze Canopy + M Pylon)
    for (const ent of METRO_ENTRANCES) {
      const g = new THREE.Group();
      g.position.set(ent.x, 0, ent.z);
      g.rotation.y = ent.rotY || 0;

      // U-Shaped White Stone Parapet (Left, Right, and Back walls — OPEN on front Z = +3.6 entry!)
      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.95, 7.2), whiteStoneMat);
      leftWall.position.set(-1.98, 0.47, 0);
      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.95, 7.2), whiteStoneMat);
      rightWall.position.set(1.98, 0.47, 0);
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.95, 0.45), whiteStoneMat);
      backWall.position.set(0, 0.47, -3.38);
      g.add(leftWall, rightWall, backWall);

      // Yellow Tactile Warning Strip at Front Threshold + Illuminated Mezzanine Back Wall
      const tactileStrip = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.06, 0.55), yellowTactileMat);
      tactileStrip.position.set(0, 0.04, 3.35);
      const lowerBackGlow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.4), lowerPortalGlowMat);
      lowerBackGlow.position.set(0, 0.25, -3.1);
      g.add(tactileStrip, lowerBackGlow);

      // Dual Descending Escalator Balustrades, Rounded Silver Newel Caps & Stepped Treads
      for (const bx of new Array(-1.35, -0.35, 0.35, 1.35)) {
        const slope = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.48, 5.4), escalSteelMat);
        slope.position.set(bx, 0.18, 0.2);
        slope.rotation.x = 0.36;
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 5.5), rubberRailMat);
        rail.position.set(bx, 0.44, 0.24);
        rail.rotation.x = 0.36;
        const newel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 16, 1, false, 0, Math.PI), escalSteelMat);
        newel.rotation.z = Math.PI / 2;
        newel.position.set(bx, 0.52, 2.75);
        g.add(slope, rail, newel);
      }

      // Stepped Escalator Treads Descending into the Station
      for (let st = 0; st < 12; st++) {
        const tread = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.12, 0.42), innerLightWallMat);
        tread.position.set(0, 0.04 - st * 0.14, 2.85 - st * 0.42);
        g.add(tread);
      }

      // Barrel-Vaulted Smoked Glass Canopy + 7 Bronze Arch Ribs + Horizontal Tie Beams
      const canopy = new THREE.Mesh(
        new THREE.CylinderGeometry(2.25, 2.25, 7.0, 20, 1, true, 0, Math.PI),
        clearGlassMat
      );
      canopy.rotation.z = Math.PI / 2;
      canopy.rotation.y = Math.PI / 2;
      canopy.position.y = 2.55;
      g.add(canopy);

      for (const sx of new Array(-2.22, 2.22)) {
        const tieBeam = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 7.0), bronzeMat);
        tieBeam.position.set(sx, 2.55, 0);
        g.add(tieBeam);
      }

      for (let r = -3; r <= 3; r++) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(2.27, 0.08, 8, 24, Math.PI), bronzeMat);
        rib.position.set(0, 2.55, r * 1.12);
        g.add(rib);

        for (const sx of new Array(-2.22, 2.22)) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.65, 8), bronzeMat);
          post.position.set(sx, 1.72, r * 1.12);
          g.add(post);
        }
      }

      // Front "M METRO CENTER" Header Beam + Tall Bronze "M" Pylon + Bollards + Globe Streetlamps
      const headerMat = new THREE.MeshBasicMaterial({ map: makeStationHeaderTex(ent.stationName) });
      const headerBeam = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.62, 0.25), headerMat);
      headerBeam.position.set(0, 2.62, 3.45);
      g.add(headerBeam);

      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.75, 5.2, 0.75), pylonMat);
      pylon.position.set(-3.4, 2.6, 3.2);
      g.add(pylon);

      for (const bx of new Array(-2.4, 2.4)) {
        const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.9, 12), bronzeMat);
        bollard.position.set(bx, 0.45, 3.7);
        g.add(bollard);
      }

      for (const [lx, lz] of [[-4.4, -2.5], [4.2, -2.5], [4.2, 3.0]]) {
        const lampPost = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 3.4, 10), bronzeMat);
        lampPost.position.set(lx, 1.7, lz);
        g.add(lampPost);
        const globe = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), globeMat);
        globe.position.set(lx, 3.55, lz);
        g.add(globe);
      }

      this.root.add(g);

      window.NEIGHBORHOOD_INTERACTABLES = window.NEIGHBORHOOD_INTERACTABLES || [];
      window.NEIGHBORHOOD_INTERACTABLES.push({
        id: ent.id,
        label: `🚇 Enter ${ent.stationName} [E]`,
        x: ent.x,
        z: ent.z,
        radius: 6.2,
        onInteract: () => this.openMetroStationKiosk(ent)
      });
    }
// --- START: TransitAndGpsSystem Part 2B Bus Shelters ---
// World/TransitAndGpsSystem.js — Part 2B
    // 2. Deterministically snap every Metrobus shelter to the nearest true road curb (6.2m from road centerline)
    const ROAD_LINES_X = [-285, -172, -116, 116, 172, 285];
    const ROAD_LINES_Z = [-285, -172, -116, 0, 116, 172, 285];
    const CROSS_AVE_OVERRIDES = {
      BW_C1: { x: -158, z: -6.7 },
      BW_C4: { x: -158, z:  6.7 },
      BE_C1: { x:  158, z: -6.7 },
      BE_C4: { x:  158, z:  6.7 }
    };

    for (const bs of BUS_STOPS) {
      if (CROSS_AVE_OVERRIDES[bs.id]) {
        bs.x = CROSS_AVE_OVERRIDES[bs.id].x;
        bs.z = CROSS_AVE_OVERRIDES[bs.id].z;
      }
      let sx = bs.x;
      let sz = bs.z;
      let sRotY = bs.rotY || 0;

      let bestAxis = null;
      let bestCoord = 0;
      let bestDist = 18;

      for (const rx of ROAD_LINES_X) {
        const d = Math.abs(sx - rx);
        if (d < bestDist) {
          bestDist = d;
          bestAxis = 'NS';
          bestCoord = rx;
        }
      }
      for (const rz of ROAD_LINES_Z) {
        const d = Math.abs(sz - rz);
        if (d < bestDist) {
          bestDist = d;
          bestAxis = 'EW';
          bestCoord = rz;
        }
      }

      if (bestAxis === 'NS') {
        const side = sx >= bestCoord ? 1 : -1;
        sx = bestCoord + side * 6.2;
        sRotY = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      } else if (bestAxis === 'EW') {
        const side = sz >= bestCoord ? 1 : -1;
        sz = bestCoord + side * 6.7;
        sRotY = side > 0 ? Math.PI : 0;
      }

      bs.x = sx;
      bs.z = sz;
      bs.rotY = sRotY;

      const shelter = new THREE.Group();
// --- END: TransitAndGpsSystem Part 2B Bus Shelters ---

      shelter.position.set(sx, 0, sz);
      shelter.rotation.y = sRotY;

      const basePad = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.14, 2.0), whiteStoneMat);
      basePad.position.y = 0.07;
      shelter.add(basePad);

      for (const px of [-1.9, -0.63, 0.63, 1.9]) {
        for (const pz of [-0.75, 0.75]) {
          if (pz > 0 && (px === -0.63 || px === 0.63)) continue;
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.55, 10), charcoalMat);
          col.position.set(px, 1.35, pz);
          shelter.add(col);

          const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.22, 10), charcoalMat);
          boot.position.set(px, 0.22, pz);
          shelter.add(boot);
        }
      }

      const roof = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 0.95, 4.1, 16, 1, true, 0, Math.PI),
        clearGlassMat
      );
      roof.rotation.z = Math.PI / 2;
      roof.position.y = 2.6;
      shelter.add(roof);

      const fascia = new THREE.Mesh(new THREE.BoxGeometry(4.15, 0.48, 0.12), busSignMat);
      fascia.position.set(0, 2.75, 0.82);
      shelter.add(fascia);

      const benchSeat = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.08, 0.52), lightWoodMat);
      benchSeat.position.set(0, 0.56, -0.35);
      shelter.add(benchSeat);

      for (const ax of [-1.25, 0, 1.25]) {
        const arm = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 8, 16, Math.PI), charcoalMat);
        arm.rotation.y = Math.PI / 2;
        arm.position.set(ax, 0.62, -0.35);
        shelter.add(arm);
      }

      const signPole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.3, 10), charcoalMat);
      signPole.position.set(2.35, 1.65, 0.65);
      shelter.add(signPole);

      const discSign = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.08, 20), whiteStoneMat);
      discSign.rotation.x = Math.PI / 2;
      discSign.position.set(2.35, 3.15, 0.65);
      shelter.add(discSign);

      this.root.add(shelter);
// --- END: TransitAndGpsSystem Part 2B Bus Shelters ---


      window.NEIGHBORHOOD_INTERACTABLES = window.NEIGHBORHOOD_INTERACTABLES || [];
      window.NEIGHBORHOOD_INTERACTABLES.push({
        id: bs.id,
        label: `🚌 Board ${bs.line} Line Bus at ${bs.name} [E]`,
        x: bs.x,
        z: bs.z,
        radius: 6.0,
        onInteract: () => this.openBusStopMenu(bs)
      });
    }
  }

  _syncPhoneSearchAndGps() {
    window.WORLD_SEARCH_DIRECTORY = WORLD_DESTINATIONS.map((d) => ({
      id: d.id,
      name: `${d.emoji} ${d.name}`,
      x: d.x,
      z: d.z,
      tags: d.tags.join(' '),
      onSelect: () => {
        this.setDestination(d);
        this.openPhoneGpsApp();
      }
    }));

    if (window.phone202) {
      window.phone202.landmarks = WORLD_DESTINATIONS.map((d) => ({
        id: d.id,
        name: `${d.emoji} ${d.name}`,
        x: d.x,
        z: d.z,
        tags: d.tags
      }));
      window.phone202.searchDirectory = window.WORLD_SEARCH_DIRECTORY;
    }

    window.searchUniverse202 = (query) => {
      const q = String(query || '').trim().toLowerCase();
      if (!q) return WORLD_DESTINATIONS;
      return WORLD_DESTINATIONS.filter(
        (d) => d.name.toLowerCase().includes(q) || d.tags.some((t) => t.includes(q) || q.includes(t))
      );
    };
  }

  getNextBusArrivalText(stop) {
    const cycleSec = 720;
    const nowSec = Math.floor(Date.now() / 1000);
    const offset = stop.line === 'WEST' ? 0 : 240;
    const phase = (nowSec + offset) % cycleSec;
    if (stop.isHub && phase < 300) {
      const left = 300 - phase;
      return `Layover at Hub (${Math.floor(left / 60)}m ${left % 60}s left)`;
    }
    const eta = cycleSec - phase;
    return `Next Bus in ${Math.floor(eta / 60)}m ${eta % 60}s`;
  }

  isPlayerInVehicle() {
    return Boolean(window.vehicleMgr?.activeVehicle || window.vehicleMgr?.currentVehicle || this.state?.inVehicle || this.state?.driving);
  }

  setDestination(dest, preferredMode = null) {
    if (!dest) { this.clearDestination(); return; }
    this.activeDest = dest;
    this.mode = preferredMode || (this.isPlayerInVehicle() ? 'drive' : 'walk');
    this.recomputeRoute();
    this._renderGpsHudPanel();
  }

  setMode(newMode) {
    this.mode = newMode;
    if (this.activeDest) { this.recomputeRoute(); this._renderGpsHudPanel(); }
  }

  clearDestination() {
    this.activeDest = null;
    this.routeData = null;
    this._renderGpsHudPanel();
  }

  _snapToRoadGrid(wx, wz) {
    const roads = [-285, -172, -116, 0, 116, 172, 285];
    let bestX = wx, bestZ = wz, minD = Infinity;
    for (const rx of roads) {
      const d = Math.abs(wx - rx);
      if (d < minD) { minD = d; bestX = rx; bestZ = THREE.MathUtils.clamp(wz, -285, 285); }
    }
    for (const rz of roads) {
      const d = Math.abs(wz - rz);
      if (d < minD) { minD = d; bestX = THREE.MathUtils.clamp(wx, -285, 285); bestZ = rz; }
    }
    return [bestX, bestZ];
  }

  _buildRoadPath(startPt, endPt) {
    const [sx, sz] = this._snapToRoadGrid(startPt[0], startPt[1]);
    const [ex, ez] = this._snapToRoadGrid(endPt[0], endPt[1]);
    const midRingX = Math.abs(sx) >= 116 ? sx : (ex >= 0 ? 116 : -116);
    return [startPt, [sx, sz], [midRingX, sz], [midRingX, ez], [ex, ez], endPt];
  }

  _buildBarrierFreeWalkPath(startPt, endPt) {
    const [sx, sz] = startPt;
    const [ex, ez] = endPt;
    const pts = [[sx, sz]];
    const startCenter = Math.abs(sx) < 95 && Math.abs(sz) < 95;
    const endCenter = Math.abs(ex) < 95 && Math.abs(ez) < 95;
    if (startCenter !== endCenter) {
      const bridgeX = (startCenter ? ex : sx) >= 0 ? 116 : -116;
      const bridgeZ = (startCenter ? ez : sz) >= 0 ? 116 : -116;
      pts.push([bridgeX * 0.65, bridgeZ * 0.65], [bridgeX, bridgeZ]);
    } else if (Math.sign(sx) !== Math.sign(ex) || Math.sign(sz) !== Math.sign(ez)) {
      const ringX = sx >= 0 ? 121 : -121;
      const ringZ = ez >= 0 ? 121 : -121;
      pts.push([ringX, sz], [ringX, ringZ]);
    }
    pts.push([ex, ez]);
    return pts;
  }

  _calcPathLength(pts) {
    let total = 0;
    for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    return total;
  }

  recomputeRoute() {
    const p = this.avatarMgr?.playerRoot?.position;
    if (!p || !this.activeDest) return;
    const start = [p.x, p.z];
    const walkTarget = typeof this.activeDest.wx === 'number' ? [this.activeDest.wx, this.activeDest.wz] : [this.activeDest.x, this.activeDest.z];
    const roadTarget = typeof this.activeDest.rx === 'number' ? [this.activeDest.rx, this.activeDest.rz] : this._snapToRoadGrid(this.activeDest.x, this.activeDest.z);

    if (this.mode === 'walk') {
      const points = this._buildBarrierFreeWalkPath(start, walkTarget);
      const dist = Math.round(this._calcPathLength(points));
      this.routeData = { points, stops: [], dist, travelSec: Math.max(8, Math.round(dist / 22)), color: '#38BDF8', badge: '🚶 Pedestrian Sidewalk Route' };
    } else if (this.mode === 'drive') {
      const points = this._buildRoadPath(start, roadTarget);
      const dist = Math.round(this._calcPathLength(points));
      this.routeData = { points, stops: [], dist, travelSec: Math.max(6, Math.round(dist / 45)), color: '#F59E0B', badge: '🚗 Road-Grid Navigation Only' };
    } else if (this.mode === 'metro') {
      const nearStart = METRO_STATIONS.reduce((a, b) => Math.hypot(b.x - p.x, b.z - p.z) < Math.hypot(a.x - p.x, a.z - p.z) ? b : a);
      const nearEnd = METRO_STATIONS.reduce((a, b) => Math.hypot(b.x - this.activeDest.x, b.z - this.activeDest.z) < Math.hypot(a.x - this.activeDest.x, a.z - this.activeDest.z) ? b : a);
      const points = [start, [nearStart.x, nearStart.z], [nearEnd.x, nearEnd.z], walkTarget];
      const dist = Math.round(this._calcPathLength(points));
      this.routeData = { points, stops: [nearStart, nearEnd], dist, travelSec: 15, color: '#10B981', badge: `🚇 ${nearStart.name} → ${nearEnd.name}` };
    } else if (this.mode === 'bus') {
      const line = (this.activeDest.x ?? p.x) < 0 ? 'WEST' : 'EAST';
      const lineStops = BUS_STOPS.filter((s) => s.line === line && s.isHub);
      const points = [start, ...lineStops.map((s) => [s.x, s.z]), roadTarget];
      const dist = Math.round(this._calcPathLength(points));
      const travelSec = Math.min(60, Math.max(15, Math.round(dist / 12)));
      this.routeData = { points, stops: lineStops, dist, travelSec, color: '#10B981', badge: `🚌 ${line} Line Bus (${travelSec}s route)` };
    } else if (this.mode === 'rideshare') {
      const points = this._buildRoadPath(start, roadTarget);
      const dist = Math.round(this._calcPathLength(points));
      const travelSec = Math.min(60, Math.max(15, Math.round(dist / 15)));
      this.routeData = { points, stops: [], dist, travelSec, color: '#A855F7', badge: `🚕 Rideshare (${travelSec}s road trip)` };
    }
  }

// World/TransitAndGpsSystem.js — Part 3A
  _buildGpsHudPanel() {
    document.getElementById('u202-gps-hud')?.remove();
    const panel = document.createElement('div');
    panel.id = 'u202-gps-hud';
    panel.style.cssText =
      'position:fixed;bottom:18px;left:18px;z-index:29;width:335px;max-width:92vw;' +
      'background:rgba(15,23,42,0.94);border:1px solid #38BDF8;border-radius:14px;' +
      'padding:11px 13px;color:#f8fafc;box-shadow:0 12px 30px rgba(0,0,0,0.65);display:none;';
    document.body.appendChild(panel);
    this.hudPanel = panel;
  }

  _renderGpsHudPanel() {
    if (!this.hudPanel) return;
    if (!this.activeDest || !this.routeData) {
      this.hudPanel.style.display = 'none';
      return;
    }

    const r = this.routeData;
    const modes = [
      ['walk', '🚶 Walk'],
      ['drive', '🚗 Drive'],
      ['metro', '🚇 Metro'],
      ['bus', '🚌 Bus'],
      ['rideshare', '🚕 Ride']
    ];

    const tabsHtml = modes
      .map(([mKey, label]) => {
        const active = this.mode === mKey;
        return `<button data-gps-mode="${mKey}" style="flex:1;padding:4px 2px;font-size:10.5px;font-weight:700;border-radius:7px;cursor:pointer;border:1px solid ${active ? r.color : '#334155'};background:${active ? 'rgba(56,189,248,0.18)' : '#0f172a'};color:${active ? '#fff' : '#94a3b8'};">${label}</button>`;
      })
      .join('');

    const isTransit = this.mode === 'metro' || this.mode === 'bus' || this.mode === 'rideshare';
    const etaLine = this.mode === 'bus' && r.stops?.[0]
      ? `<div style="font-size:10.5px;color:#fbbf24;margin-top:4px;">⏱️ ${this.getNextBusArrivalText(r.stops[0])}</div>`
      : '';

    const boardBtnHtml = isTransit
      ? `<button id="u202-board-transit-btn" style="margin-top:8px;width:100%;padding:7px;border:none;border-radius:8px;background:linear-gradient(90deg,#0284c7,#10b981);color:#fff;font-weight:800;font-size:12px;cursor:pointer;">🎫 Launch ${this.mode.toUpperCase()} Ride Options</button>`
      : '';

    this.hudPanel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <strong style="font-size:12.5px;color:${r.color};">${this.activeDest.emoji || '📍'} ${this.activeDest.name}</strong>
        <button id="u202-clear-gps-btn" style="background:transparent;border:none;color:#94a3b8;font-size:13px;cursor:pointer;">✕</button>
      </div>
      <div style="display:flex;gap:4px;margin-bottom:7px;">${tabsHtml}</div>
      <div style="display:flex;justify-content:space-between;font-size:11px;">
        <span>${r.badge}</span>
        <span style="color:#94a3b8;">${r.dist}m • ~${r.travelSec}s</span>
      </div>
      ${etaLine}
      ${boardBtnHtml}
    `;
    this.hudPanel.style.display = 'block';

    this.hudPanel.querySelectorAll('[data-gps-mode]').forEach((btn) => {
      btn.onclick = () => this.setMode(btn.getAttribute('data-gps-mode'));
    });
    document.getElementById('u202-clear-gps-btn')?.addEventListener('click', () => this.clearDestination());
    document.getElementById('u202-board-transit-btn')?.addEventListener('click', () => this.openTransitFlow());
  }

  _ensureSmartTripPrompt(onReady) {
    const engine = window.adRewardEngine;
    if (!engine || engine.wallet.smartTripCard) {
      onReady();
      return;
    }

    const html = `
      <div style="display:flex;flex-direction:column;gap:10px;">
        <p style="font-size:12.5px;color:#cbd5e1;">
          Activate your <strong>202 SmarTrip Card ($25.00)</strong> and lock in your default transit preference!
        </p>
        <div style="background:rgba(15,23,42,0.85);border:1px solid #334155;border-radius:10px;padding:10px;font-size:11.5px;color:#e2e8f0;">
          <div>📺 <strong>Ads (Free Ride + Rewards):</strong> 15s ($200 + 2 Tickets), 30s ($500 + 5 Tickets), 60s ($1,200 + 10 Tickets)</div>
          <div style="margin-top:4px;">🎮 <strong>On-Board Mini-Games:</strong> Free Ride + Distance-Scaled Cash & Coupons</div>
          <div style="margin-top:4px;">🌆 <strong>Scenic Ride:</strong> $0.00 Free • ⚡ <strong>Instant Express:</strong> $1,000.00</div>
        </div>
        <select id="onboard-transit-pref" style="background:#0f172a;color:#f8fafc;border:1px solid #38BDF8;border-radius:8px;padding:7px;font-size:12px;">
          <option value="ask">Ask Me Every Ride</option>
          <option value="ads">📺 Default: Watch Paid/In-Game Ads (Free + Perks)</option>
          <option value="minigame">🎮 Default: Play On-Board Mini-Games</option>
          <option value="scenic">🌆 Default: Scenic Ride ($0.00)</option>
        </select>
        <p style="font-size:11px;color:#38BDF8;">ℹ️ You can change your Ad & Transit settings anytime in <strong>Phone Settings</strong> or <strong>Game Settings</strong>.</p>
        <button id="onboard-buy-smarttrip" style="padding:9px;border:none;border-radius:9px;background:#10B981;color:#fff;font-weight:800;font-size:12.5px;cursor:pointer;">💳 Buy SmarTrip Card ($25) & Continue</button>
      </div>
    `;
    this.helpers?.openModal?.('💳 202 SmarTrip & Ad Preferences', html);
    setTimeout(() => {
      document.getElementById('onboard-buy-smarttrip')?.addEventListener('click', () => {
        const pref = document.getElementById('onboard-transit-pref')?.value || 'ask';
        if (engine.activateSmartTrip(15)) {
          engine.updateSettings({ defaultTravelMode: pref });
          this.helpers?.closeModal?.();
          onReady();
        }
      });
    }, 30);
  }

// World/TransitAndGpsSystem.js — Part 3B
  openMetroStationKiosk(entrance) {
    this._ensureSmartTripPrompt(() => {
      const optionsHtml = METRO_STATIONS.map(
        (st) => `<option value="${st.id}" ${this.activeDest && Math.hypot(st.x - this.activeDest.x, st.z - this.activeDest.z) < 90 ? 'selected' : ''}>${st.name}</option>`
      ).join('');

      const html = `
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:12px;color:#10B981;font-weight:700;">📍 Current Hub: ${entrance.stationName}</div>
          <label style="font-size:12px;">Select Destination Station:
            <select id="metro-dest-select" style="width:100%;margin-top:4px;background:#0f172a;color:#f8fafc;border:1px solid #38BDF8;border-radius:8px;padding:7px;">
              ${optionsHtml}
            </select>
          </label>
          <p style="font-size:11px;color:#94a3b8;">Metro Trains have a max 15s ad option. Change defaults anytime in Phone Settings.</p>
          <button id="metro-proceed-btn" style="padding:9px;border:none;border-radius:9px;background:#0284c7;color:#fff;font-weight:800;cursor:pointer;">Descend to Platform →</button>
        </div>
      `;
      this.helpers?.openModal?.('🚇 202 Metro Underground Kiosk', html);
      setTimeout(() => {
        document.getElementById('metro-proceed-btn')?.addEventListener('click', () => {
          const stId = document.getElementById('metro-dest-select')?.value;
          const targetSt = METRO_STATIONS.find((s) => s.id === stId) || METRO_STATIONS[0];
          this.helpers?.closeModal?.();
          this.setDestination({ id: targetSt.id, name: targetSt.name, emoji: '🚇', x: targetSt.x, z: targetSt.z, wx: targetSt.x, wz: targetSt.z }, 'metro');
          this._playWalkDownEscalator(() => this.openTransitFlow(true));
        });
      }, 30);
    });
  }

  openBusStopMenu(stop) {
    this._ensureSmartTripPrompt(() => {
      const lineStops = BUS_STOPS.filter((s) => s.line === stop.line);
      const stopsHtml = lineStops.map((s) => `<option value="${s.id}">${s.name}</option>`).join('');
      const arrivalTxt = this.getNextBusArrivalText(stop);

      const html = `
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:12px;color:#fbbf24;font-weight:700;">⏱️ ${arrivalTxt}</div>
          <label style="font-size:12px;">Choose Drop-Off Stop (${stop.line} Line):
            <select id="bus-dest-select" style="width:100%;margin-top:4px;background:#0f172a;color:#f8fafc;border:1px solid #10B981;border-radius:8px;padding:7px;">
              ${stopsHtml}
              <option value="JUST_FOR_FUN">🎉 Ride Just for Fun (Full Loop + Mini-Games)</option>
            </select>
          </label>
          <button id="bus-board-now-btn" style="padding:9px;border:none;border-radius:9px;background:#10B981;color:#fff;font-weight:800;cursor:pointer;">📞 Call & Board Bus Now</button>
        </div>
      `;
      this.helpers?.openModal?.(`🚌 ${stop.name}`, html);
      setTimeout(() => {
        document.getElementById('bus-board-now-btn')?.addEventListener('click', () => {
          const val = document.getElementById('bus-dest-select')?.value;
          this.helpers?.closeModal?.();
          if (val === 'JUST_FOR_FUN') {
            this.setDestination({ id: 'BUS_LOOP', name: `${stop.line} Line Fun Loop`, emoji: '🚌', x: stop.x, z: stop.z, wx: stop.x, wz: stop.z }, 'bus');
            if (this.routeData) this.routeData.travelSec = 45;
          } else {
            const targetStop = lineStops.find((s) => s.id === val) || lineStops[0];
            this.setDestination({ id: targetStop.id, name: targetStop.name, emoji: '🚌', x: targetStop.x, z: targetStop.z, wx: targetStop.x, wz: targetStop.z }, 'bus');
          }
          this.openTransitFlow(false);
        });
      }, 30);
    });
  }

  _playWalkDownEscalator(onDone) {
    const p = this.avatarMgr?.playerRoot?.position;
    if (!p) { onDone(); return; }
    let step = 0;
    const iv = setInterval(() => {
      step++;
      p.y -= 0.18;
      if (step >= 12) {
        clearInterval(iv);
        p.y = 0.25;
        onDone();
      }
    }, 45);
  }

  openTransitFlow(isTrain = false) {
    this._ensureSmartTripPrompt(() => {
      if (!this.activeDest || !this.routeData) return;
      const engine = window.adRewardEngine;
      const savedMode = engine?.settings?.defaultTravelMode || 'ask';

      if (savedMode !== 'ask') {
        this._executeTransitChoice(savedMode, isTrain ? 15 : Number(engine?.settings?.preferredAdDuration || 30), isTrain);
        return;
      }

      const adSelectHtml = isTrain
        ? `<option value="15">15s Train Ad ($200 + Low Coupon + 2 Lottery Tickets)</option>`
        : `<option value="15">15s Ad ($200 + Low Coupon + 2 Tickets)</option>
           <option value="30" selected>30s Ad ($500 + Mid/Low Coupons + 5 Tickets)</option>
           <option value="60">60s Ad ($1,200 + All Coupons + 10 Tickets)</option>`;

      const html = `
        <div style="display:flex;flex-direction:column;gap:9px;">
          <div style="font-size:12px;color:#cbd5e1;">Destination: <strong>${this.activeDest.name}</strong> (~${this.routeData.travelSec}s trip)</div>
          <div class="card" style="border-color:#10B981;">
            <h4 style="color:#10B981;margin-bottom:4px;">📺 1. Watch Ads (FREE Fare + Cash & Perks)</h4>
            <select id="transit-ad-sec" style="width:100%;margin-bottom:6px;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:6px;font-size:11.5px;">
              ${adSelectHtml}
            </select>
            <button id="choose-transit-ads" style="width:100%;padding:7px;border:none;border-radius:7px;background:#10B981;color:#fff;font-weight:800;cursor:pointer;">Watch Ad & Travel Free</button>
          </div>
          <button id="choose-transit-game" style="padding:9px;border-radius:9px;border:1px solid #38BDF8;background:rgba(56,189,248,0.14);color:#38BDF8;font-weight:800;cursor:pointer;">🎮 2. Play On-Board Mini-Game (Free + Distance Rewards)</button>
          <button id="choose-transit-scenic" style="padding:9px;border-radius:9px;border:1px solid #94a3b8;background:#0f172a;color:#f8fafc;font-weight:700;cursor:pointer;">🌆 3. Scenic Ride ($0.00 Free)</button>
          <button id="choose-transit-express" style="padding:9px;border-radius:9px;border:1px solid #F59E0B;background:rgba(245,158,11,0.14);color:#F59E0B;font-weight:800;cursor:pointer;">⚡ 4. Instant Express Travel ($1,000.00)</button>
          <label style="font-size:11px;color:#94a3b8;display:flex;align-items:center;gap:6px;margin-top:2px;">
            <input type="checkbox" id="save-transit-default" /> Save choice as my default (editable in Phone Settings)
          </label>
        </div>
      `;
      this.helpers?.openModal?.('🎫 Select Travel Option', html);

      setTimeout(() => {
        const saveIfChecked = (choice, sec) => {
          if (document.getElementById('save-transit-default')?.checked && engine) {
            engine.updateSettings({ defaultTravelMode: choice, preferredAdDuration: sec });
          }
        };
        document.getElementById('choose-transit-ads')?.addEventListener('click', () => {
          const sec = Number(document.getElementById('transit-ad-sec')?.value || 15);
          saveIfChecked('ads', sec);
          this.helpers?.closeModal?.();
          this._executeTransitChoice('ads', sec, isTrain);
        });
        document.getElementById('choose-transit-game')?.addEventListener('click', () => {
          saveIfChecked('minigame', 30);
          this.helpers?.closeModal?.();
          this._executeTransitChoice('minigame', 30, isTrain);
        });
        document.getElementById('choose-transit-scenic')?.addEventListener('click', () => {
          saveIfChecked('scenic', 30);
          this.helpers?.closeModal?.();
          this._executeTransitChoice('scenic', 30, isTrain);
        });
        document.getElementById('choose-transit-express')?.addEventListener('click', () => {
          saveIfChecked('express', 30);
          this.helpers?.closeModal?.();
          this._executeTransitChoice('express', 30, isTrain);
        });
      }, 30);
    });
  }

// World/TransitAndGpsSystem.js — Part 3C
  _executeTransitChoice(choice, adSeconds, isTrain) {
    if (choice === 'express') {
      if (typeof this.state?.cash === 'number' && this.state.cash < 1000) {
        this.helpers?.addToast?.('❌ Instant Express requires <strong>$1,000</strong> cash!', '#EF4444');
        return;
      }
      if (typeof this.state?.cash === 'number') this.state.cash -= 1000;
      this._arriveAtDestination();
      return;
    }

    if (choice === 'ads' && window.adRewardEngine) {
      window.adRewardEngine.playAdCutscene({
        seconds: isTrain ? 15 : adSeconds,
        contextTitle: isTrain ? '202 Metro Underground' : '202 Transit Network',
        onComplete: () => this._arriveAtDestination()
      });
      return;
    }

    if (choice === 'minigame') {
      this._openOnBoardMiniGame();
      return;
    }

    this._activeRide = { points: this.routeData.points, segIdx: 0, t: 0, underground: isTrain };
    this.helpers?.addToast?.(`🌆 Enjoying free scenic ride to <strong>${this.activeDest.name}</strong>!`, '#38BDF8');
  }

  _openOnBoardMiniGame() {
    const duration = this.routeData?.travelSec || 20;
    const rewardCash = Math.round(duration * 14);
    let score = 0;
    let timeLeft = duration;
    let a = Math.floor(Math.random() * 12) + 3;
    let b = Math.floor(Math.random() * 12) + 3;

    const overlay = document.createElement('div');
    overlay.style.cssText =
      'position:fixed;inset:0;z-index:85;background:rgba(2,6,23,0.92);display:flex;align-items:center;justify-content:center;';
    overlay.innerHTML = `
      <div style="max-width:420px;width:92vw;background:#0f172a;border:2px solid #38BDF8;border-radius:18px;padding:20px;text-align:center;color:#f8fafc;">
        <div style="font-size:11px;color:#38BDF8;font-weight:800;">🎮 ON-BOARD TRANSIT CHALLENGE • ${timeLeft}s LEFT</div>
        <h3 id="transit-mg-q" style="font-size:24px;margin:12px 0;">${a} + ${b} = ?</h3>
        <input id="transit-mg-ans" type="number" placeholder="Type answer & press Enter" style="width:80%;padding:8px;border-radius:8px;border:1px solid #475569;background:#020617;color:#fff;text-align:center;font-size:16px;" />
        <div id="transit-mg-score" style="font-size:12px;color:#10B981;margin-top:8px;">Solved: 0 • Est. Payout: $${rewardCash}</div>
        <button id="transit-mg-stop-next" style="margin-top:14px;width:100%;padding:8px;border-radius:8px;border:1px solid #F59E0B;background:rgba(245,158,11,0.16);color:#F59E0B;font-weight:800;cursor:pointer;">🛑 Get Off at Next Stop</button>
      </div>
    `;
    document.body.appendChild(overlay);

    const ansInput = overlay.querySelector('#transit-mg-ans');
    const qEl = overlay.querySelector('#transit-mg-q');
    const sEl = overlay.querySelector('#transit-mg-score');
    ansInput?.focus();

    const finishRide = (earlyStop = false) => {
      clearInterval(iv);
      overlay.remove();
      const total = rewardCash + score * 35;
      if (typeof this.state?.cash === 'number') this.state.cash += total;
      window.playerWallet?.addCoupon?.('low', 1);
      window.playerWallet?.addLotteryTickets?.(2);
      this.helpers?.addToast?.(`🎮 Transit Mini-Game Complete! Earned <strong>+$${total}</strong>, 1 Low Coupon & 2 Lottery Tickets!`, '#10B981');
      if (earlyStop) {
        this.clearDestination();
      } else {
        this._arriveAtDestination();
      }
    };

    ansInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        if (Number(ansInput.value) === a + b) {
          score++;
          a = Math.floor(Math.random() * 14) + 2;
          b = Math.floor(Math.random() * 14) + 2;
          qEl.textContent = `${a} + ${b} = ?`;
          sEl.textContent = `Solved: ${score} • Est. Payout: $${rewardCash + score * 35}`;
        }
        ansInput.value = '';
      }
    });

    overlay.querySelector('#transit-mg-stop-next').onclick = () => finishRide(true);

    const iv = setInterval(() => {
      timeLeft -= 1;
      overlay.firstElementChild.firstElementChild.textContent = `🎮 ON-BOARD TRANSIT CHALLENGE • ${timeLeft}s LEFT`;
      if (timeLeft <= 0) finishRide(false);
    }, 1000);
  }

  _arriveAtDestination() {
    const p = this.avatarMgr?.playerRoot?.position;
    if (p && this.activeDest) {
      const tx = typeof this.activeDest.wx === 'number' ? this.activeDest.wx : this.activeDest.x;
      const tz = typeof this.activeDest.wz === 'number' ? this.activeDest.wz : this.activeDest.z;
      p.set(tx, 0.25, tz);
      this.helpers?.addToast?.(`📍 Arrived at <strong>${this.activeDest.name}</strong>!`, '#10B981');
    }
    this._activeRide = null;
    this.clearDestination();
  }

  openPhoneGpsApp() {
    if (window.phone202?.openPhone) window.phone202.openPhone('gps');
    else if (window.phone202?.open) window.phone202.open();
  }

   update(dt = 0.016) {
    const p = this.avatarMgr?.playerRoot?.position;
    if (!p) return;

    // Auto-trigger escalator descent cutscene when player walks onto any Metro Station escalator
    if (!this._activeRide && !this._escalatorLock && !this.state?.pausedFor2DOverlay) {
      for (const ent of METRO_ENTRANCES) {
        const d = Math.hypot(p.x - ent.x, p.z - ent.z);
        if (d < 2.6) {
          this._escalatorLock = true;
          this._playWalkDownEscalator(() => {
            this.openMetroStationKiosk(ent);
            setTimeout(() => { this._escalatorLock = false; }, 3500);
          });
          break;
        }
      }
    }
    if (!p) return;

    if (this.activeDest && this.routeData && !this._activeRide) {
      const tx = typeof this.activeDest.wx === 'number' ? this.activeDest.wx : this.activeDest.x;
      const tz = typeof this.activeDest.wz === 'number' ? this.activeDest.wz : this.activeDest.z;
      if (Math.hypot(p.x - tx, p.z - tz) < 8) {
        this.helpers?.addToast?.(`📍 You have arrived at <strong>${this.activeDest.name}</strong>!`, '#10B981');
        this.clearDestination();
      }
    }

    if (this._activeRide) {
      const sr = this._activeRide;
      const a = sr.points[sr.segIdx];
      const b = sr.points[sr.segIdx + 1];
      if (!a || !b) {
        this._arriveAtDestination();
        return;
      }
      const segLen = Math.max(1, Math.hypot(b[0] - a[0], b[1] - a[1]));
      sr.t += (dt * 65) / segLen;
      if (sr.t >= 1) {
        sr.segIdx++;
        sr.t = 0;
        if (sr.segIdx >= sr.points.length - 1) {
          this._arriveAtDestination();
          return;
        }
      } else {
        const nx = THREE.MathUtils.lerp(a[0], b[0], sr.t);
        const nz = THREE.MathUtils.lerp(a[1], b[1], sr.t);
        p.set(nx, sr.underground ? -3.2 : 0.25, nz);
      }
    }
  }
}

export default TransitAndGpsSystem;
