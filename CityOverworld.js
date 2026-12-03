/**
 * ============================================================================
 * UNIVERSE #202 — WORLD/CITYOVERWORLD.JS  (v2: semi-realistic PBR overworld)
 * ----------------------------------------------------------------------------
 * Same public API as before:  buildCityOverworld(scene[, renderer])
 *   -> { envState{ cycleTimeMode(), toggleRain() }, updateEnvironment(dt), updateWorld(elapsed, dt), setFocus(root) }
 * Same landmark / road / portal coordinates as v1 (portals in LandmarkPortals.js are untouched).
 * The optional 2nd argument (renderer) enables ACES tone mapping + sky-based reflections.
 * Optional: worldRefs.setFocus(avatarMgr.playerRoot) makes shadows, rain and petals follow the player.
 * ============================================================================
 */
import * as THREE from 'three';
import { buildQuadrantNeighborhoods } from './QuadrantNeighborhoods.js';
import { attachQuadrantWaterOverhaul } from './QuadrantWaterOverhaul.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createMaterialLibrary, rn, rr } from './ProceduralMaterials.js';
import { createProceduralWorldLife } from './ProceduralWorldLife.js';

const PI = Math.PI, HP = PI / 2;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const V2 = (x, y) => new THREE.Vector2(x, y);

// ---- tuning knobs ---------------------------------------------------------
const LIGHT = { sunShadowSize: 2048, shadowRadius: 80 };
const MODES = {
  GOLDEN: { top: [0.09, 0.2, 0.52], mid: [0.5, 0.66, 0.92], hor: [0.96, 0.78, 0.6], fog: '#E6C9A8', sun: '#FFF1DC', sunI: 3.0, hemiSky: '#A8C8FF', hemiGnd: '#8A725A', hemiI: 1.1, lamp: 0.5, win: 0.35, pt: 20 },
  NOON:   { top: [0.15, 0.4, 0.8], mid: [0.45, 0.7, 0.95], hor: [0.8, 0.9, 0.98], fog: '#DCEEF8', sun: '#FFFFFF', sunI: 3.6, hemiSky: '#BFE0FF', hemiGnd: '#9A8C78', hemiI: 1.4, lamp: 0.1, win: 0.05, pt: 0 },
  NIGHT:  { top: [0.02, 0.03, 0.1], mid: [0.05, 0.08, 0.2], hor: [0.12, 0.16, 0.3], fog: '#111936', sun: '#6E8EFF', sunI: 0.6, hemiSky: '#3A4A8A', hemiGnd: '#1A1A2A', hemiI: 0.55, lamp: 2.4, win: 1.1, pt: 160 }
};
const BRIDGES = [
  { x: -116, z: 116,  rot: -Math.PI / 4, deck: '#1e3a8a', glow: '#38BDF8', span: 48, peakH: 5.4, halfW: 5.5 },
  { x: 116,  z: 116,  rot: Math.PI / 4,  deck: '#064e3b', glow: '#00F5D4', span: 48, peakH: 5.4, halfW: 5.5 },
  { x: -116, z: -116, rot: Math.PI / 4,  deck: '#4c1d95', glow: '#EC4899', span: 48, peakH: 5.4, halfW: 5.5 },
  { x: 116,  z: -116, rot: -Math.PI / 4, deck: '#7f1d1d', glow: '#FBBF24', span: 48, peakH: 5.4, halfW: 5.5 }
];

let _playerOnBridge = false;

      function getCityGroundHeight(x, z) {
    let maxY = 0.12;
    if (window.vipSingleRampSurfaces) {
      const ray = new THREE.Raycaster(new THREE.Vector3(x, 14, z), new THREE.Vector3(0, -1, 0));
      const hits = ray.intersectObjects(window.vipSingleRampSurfaces, false);
      if (hits.length > 0 && hits[0].point.y > maxY) {
        maxY = hits[0].point.y;
      }
    }

  let onAnyBridge = false;
  for (const b of BRIDGES) {
    const dx = x - b.x;
    const dz = z - b.z;
    const cos = Math.cos(b.rot);
    const sin = Math.sin(b.rot);
    const lx = dx * cos - dz * sin;
    const lz = dx * sin + dz * cos;
    const halfSpan = 25.0;
    if (lx >= -4.8 && lx <= 6.8 && Math.abs(lz) <= halfSpan) {
      const t = (lz + halfSpan) / 50.0;
      const deckTopY = 0.34 + Math.sin(t * Math.PI) * b.peakH;
      const nearRamp = Math.abs(lz) >= 19.5 || deckTopY <= 1.6;
      if (nearRamp || _playerOnBridge) {
        onAnyBridge = true;
        if (deckTopY > maxY) maxY = deckTopY;
      }
    }
  }
  _playerOnBridge = onAnyBridge;
  return maxY;
}
window.getCityGroundHeight = getCityGroundHeight;

// --- START: Remove Under-Bridge Invisible Barrier ---
export function constrainToBridgeDeck(pos) {
  for (const b of BRIDGES) {
    const dx = pos.x - b.x;
    const dz = pos.z - b.z;
    const cos = Math.cos(b.rot);
    const sin = Math.sin(b.rot);
    const lx = dx * cos - dz * sin;
    const lz = dx * sin + dz * cos;
    const isElevated = _playerOnBridge;
    if (isElevated && Math.abs(lz) < 23.0 && lx > -5.5 && lx < 7.5) {
      // Keep elevated walkers/riders safely inside the bridge rails!
      const clampedLx = Math.max(-3.1, Math.min(5.9, lx));
      if (clampedLx !== lx) {
        pos.x = b.x + clampedLx * cos + lz * sin;
        pos.z = b.z - clampedLx * sin + lz * cos;
      }
    }
  }
  // Bikes, Skateboards, Scooters, Roller Skates & Hoverboards ONLY on the Purple Lane on bridges (pedestrians cross freely on ground!)
// --- END: Remove Under-Bridge Invisible Barrier ---
  const v = String(window.state?.activeVehicle || window.playerVehicleType || window.state?.equippedGear || '').toLowerCase();
  const isMicromobility = ['bike', 'bmx', 'skate', 'board', 'scooter', 'roller', 'blade', 'hover', 'cycle'].some((k) => v.includes(k));
  const isCar = Boolean(window.state?.inVehicle && !isMicromobility);
  if (!isMicromobility) {
    [Math.PI / 4, -Math.PI / 4].forEach((ang) => {
      const along = pos.x * Math.sin(ang) + pos.z * Math.cos(ang);
      const perp = pos.x * Math.cos(ang) - pos.z * Math.sin(ang);
      const onBridgeSpan = Math.abs(along) > 138 && Math.abs(along) < 188;
      const inGroundSpan = Math.abs(along) > 16 && Math.abs(along) < 226;
      if ((onBridgeSpan || (isCar && inGroundSpan)) && perp > 3.45 && perp < 6.15) {
        const pushPerp = perp < 4.8 ? 3.4 : 6.2;
        pos.x = Math.sin(ang) * along + Math.cos(ang) * pushPerp;
        pos.z = Math.cos(ang) * along - Math.sin(ang) * pushPerp;
      }
    });
  }
}
window.constrainToBridgeDeck = constrainToBridgeDeck;
export function isDrivableSurface(x, z) {
  const ax = Math.abs(x), az = Math.abs(z);

  // 1. Central Ring Boulevards (±116m, span ±186m, half-width 7.5m)
  if (Math.abs(ax - 116) <= 7.5 && az <= 186) return true;
  if (Math.abs(az - 116) <= 7.5 && ax <= 186) return true;

  // 2. Quadrant Collector Streets (±172m, range 110m..288m, half-width 6.5m)
  if (Math.abs(ax - 172) <= 6.5 && az >= 110 && az <= 288) return true;
  if (Math.abs(az - 172) <= 6.5 && ax >= 110 && ax <= 288) return true;

  // 3. Outer Perimeter Boulevards (±285m, span ±292m, half-width 7.5m)
  if (Math.abs(ax - 285) <= 7.5 && az <= 292) return true;
  if (Math.abs(az - 285) <= 7.5 && ax <= 292) return true;

  // 4. Four Quadrant Flagship Asphalt Parking Lots & Side Driveways (185m..282m outer quadrants)
  if (ax >= 188 && ax <= 282 && az >= 188 && az <= 282) {
    // Exclude the center flagship building pad itself (|x|-218 < 22 && |z|-218 < 22)
    if (Math.abs(ax - 218) < 22 && Math.abs(az - 218) < 22) return false;
    return true;
  }
   // 5. Four Quadrant Neighborhood Streets & Luxury Estate Motor Courts
  if (ax >= 34 && ax <= 174 && az >= 170 && az <= 286) return true;
  if (ax >= 35 && ax <= 275 && az >= 285 && az <= 390) return true;
}
window.isDrivableSurface = isDrivableSurface;

export function buildCityOverworld(scene, renderer = null) {
  const L = createMaterialLibrary({ anisotropy: renderer?.capabilities?.getMaxAnisotropy?.() ?? 8 });
  if (renderer) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
  }
renderer.shadowMap.type = THREE.VSMShadowMap;
  // ------------------------------------------------------------------ helpers
  const put = (g, m, x = 0, y = 0, z = 0, par = scene) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; par.add(o); return o; };
  const boxUV = (g, w, h, d, s) => { const u = g.attributes.uv, f = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let i = 0; i < u.count; i++) { const q = f[i >> 2]; u.setXY(i, (u.getX(i) * q[0]) / s, (u.getY(i) * q[1]) / s); } };
  const scaleUV = (g, a, b) => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * a, u.getY(i) * b); };
  const bx = (par, x, y, z, w, h, d, m, s = 6) => { const g = new THREE.BoxGeometry(w, h, d); if (m.map) boxUV(g, w, h, d, s); return put(g, m, x, y + h / 2, z, par); };
  const cyl = (par, x, y, z, r, h, m, r2 = r, sg = 24) => put(new THREE.CylinderGeometry(r2, r, h, sg), m, x, y + h / 2, z, par);
  const lathe = (pts, seg = 36) => new THREE.LatheGeometry(new THREE.SplineCurve(pts.map((p) => V2(p[0], p[1]))).getPoints(48), seg);
  const grp = (x, z, ry = 0, y = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; scene.add(g); return g; };
  const flat = (w, d, su = 1, sv = 1) => { const g = new THREE.PlaneGeometry(w, d); g.rotateX(-HP); scaleUV(g, su, sv); return g; };
  const rod = (par, a, b, r, m) => { const d = b.clone().sub(a), o = put(new THREE.CylinderGeometry(r, r, d.length(), 10), m, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, par); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return o; };
  const emi = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
  const mx = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, ...o });
  const inst = (geo, mat, list, shadow = false) => {
    const im = new THREE.InstancedMesh(geo, mat, list.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    list.forEach((a, i) => { e.set(0, a[3] || 0, 0); q.setFromEuler(e); m.compose(V3(a[0], a[1], a[2]), q, V3(1, 1, 1).multiplyScalar(a[4] || 1)); im.setMatrixAt(i, m); });
    im.castShadow = shadow; im.receiveShadow = true; scene.add(im); return im;
  };
  const plaq = (t, fg, bg, w, h, x, y, z, ry = 0, par = scene) => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = Math.max(64, Math.round((1024 * h) / w)); const k = c.getContext('2d');
    k.fillStyle = bg; k.fillRect(0, 0, c.width, c.height); k.strokeStyle = fg; k.lineWidth = 8; k.strokeRect(10, 10, c.width - 20, c.height - 20);
    k.fillStyle = fg; k.font = `bold ${Math.min(c.height * 0.55, 1500 / t.length)}px system-ui`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(t, c.width / 2, c.height / 2);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false, side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.rotation.y = ry; par.add(m); return m;
  };
  const bgm = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
  const animators = [];
  const addGardenBed = (par, x, y, z, w, d) => {
    bx(par, x, y + 0.08, z, w + 0.5, 0.24, d + 0.5, L.bronze);
    put(flat(w, d, 2, 2), mx('#166534', { roughness: 0.9 }), x, y + 0.21, z, par).castShadow = false;
    for (let i = -w / 2 + 1; i <= w / 2 - 1; i += 2.2) {
      cyl(par, x + i, y + 0.28, z, 0.45, 0.35, mx('#f43f5e', { roughness: 0.7 }), 0.25, 10);
    }
  };

  // ------------------------------------------------------------ sky + light
  const skyU = { top: { value: V3(...MODES.GOLDEN.top) }, mid: { value: V3(...MODES.GOLDEN.mid) }, hor: { value: V3(...MODES.GOLDEN.hor) }, sun: { value: V3(110, 88, 105).normalize() } };
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 p;uniform vec3 top,mid,hor,sun;void main(){float h=clamp(p.y,-.2,1.);vec3 c=mix(hor,mid,smoothstep(0.,.25,h));c=mix(c,top,smoothstep(.2,.9,h));float s=max(dot(p,sun),0.);c+=vec3(1.,.8,.55)*(pow(s,8.)*.3+pow(s,220.)*1.4);c=mix(c,hor*.92,smoothstep(0.,-.2,p.y));gl_FragColor=vec4(c,1.);}'
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), skyMat); sky.renderOrder = -1; sky.frustumCulled = false; scene.add(sky);
  scene.fog = new THREE.Fog(MODES.GOLDEN.fog, 140, 260);
  if (renderer) { // sky-lit reflections for glass, water, bronze, wet asphalt
    const es = new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), skyMat));

    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(es).texture; scene.environmentIntensity = 0.55; pm.dispose();
  }
  const hemi = new THREE.HemisphereLight(MODES.GOLDEN.hemiSky, MODES.GOLDEN.hemiGnd, MODES.GOLDEN.hemiI); scene.add(hemi);
  const sun = new THREE.DirectionalLight(MODES.GOLDEN.sun, MODES.GOLDEN.sunI);
  sun.position.set(110, 88, 105); sun.castShadow = true; sun.shadow.mapSize.set(LIGHT.sunShadowSize, LIGHT.sunShadowSize);
  Object.assign(sun.shadow.camera, { left: -LIGHT.shadowRadius, right: LIGHT.shadowRadius, top: LIGHT.shadowRadius, bottom: -LIGHT.shadowRadius, near: 1, far: 420 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05; scene.add(sun, sun.target);
  const SUNOFF = V3(110, 88, 105);

    // ---------------- ground, river, wharf, island (River shoreline at X = -315m — 23m clear of -285m boulevard!)
  put(flat(840, 840, 840 / 8, 840 / 8), L.grass, 0, 0, 0).castShadow = false;
  put(flat(160, 840, 16, 84), L.water, -395, 0.05, 0).castShadow = false;
  bx(scene, -305, 0, 0, 22, 0.6, 140, L.wood);

  { const pl = [], bl = []; for (let z = -66; z <= 66; z += 12) { [-268, -248].forEach((x) => pl.push([x, -1.4, z])); if (z % 24 === 0) [-268, -248].forEach((x) => bl.push([x, 0.6, z])); }
    inst(lathe([[0, 0], [0.35, 0], [0.3, 0.2], [0.3, 2.6], [0, 2.7]], 8), mx('#3b2a1e'), pl, true); inst(lathe([[0, 0], [0.22, 0], [0.2, 0.4], [0.26, 0.7], [0, 0.9]], 8), L.bronze, bl, true); }
  // SW ferry pier + fishing deck, bobbing boats along Potomac River (-268m)
  bx(scene, -261, 0, -128, 28, 0.6, 24, L.wood); for (let x = -273; x <= -249; x += 8) [-139, -117].forEach((z) => cyl(scene, x, -1.4, z, 0.3, 3.2, mx('#3b2a1e')));
  [[-281, -128, 0], [-291, -140, 1.3], [-288, -112, 2.1]].forEach(([x, z, ph]) => { const b = new THREE.Group(); put(lathe([[0, -1.8], [0.45, -1.4], [0.7, -0.4], [0.65, 0.4], [0.3, 1.3], [0, 1.7]], 10), L.wood, 0, 0.35, 0, b).rotation.z = HP; b.position.set(x, 0.1, z); scene.add(b); animators.push((t) => { b.position.y = 0.08 + Math.sin(t * 2.1 + ph) * 0.07; b.rotation.z = Math.sin(t * 1.6 + ph) * 0.04; }); });
  // Scenic Horizon RPG Island Pushed Far Back to Western Map Edge (-445m, Long Forested Peninsula)
  {
    const islX = -445, islZ = -20;
    const islMound = put(lathe([[0, 0], [22, 0], [28, 1.4], [22, 3.0], [12, 4.0], [0, 4.4]], 40), L.grass, islX, 0.25, islZ);
    islMound.scale.set(1.45, 1.35, 3.8);

    // Craggy Granite Outcrops & Cave Arch Portal on the Distant Island Ridge
    [
      [islX + 6, islZ + 28, 4.2], [islX - 8, islZ + 18, 3.5], [islX + 4, islZ - 14, 3.8],
      [islX - 6, islZ - 42, 4.0], [islX + 8, islZ + 56, 3.2], [islX - 5, islZ - 68, 3.4]
    ].forEach(([rx, rz, s]) => put(new THREE.IcosahedronGeometry(s, 1), L.granite, rx, s * 0.55 + 2.6, rz));
    put(new THREE.TorusGeometry(4.2, 1.2, 10, 18, PI), L.granite, islX + 5, 4.4, islZ - 4);

    // Dense Natural Forest (Trunks, Layered Pine Canopies & Lush Shrubs Across the Long Island)
    const islTrunkMat = mx('#3b2a1e', { roughness: 0.9 });
    const islPineMat  = mx('#14532d', { roughness: 0.78 });
    const islLeafMat  = mx('#166534', { roughness: 0.72 });
    const islShrubMat = mx('#15803d', { roughness: 0.8 });

    for (let i = 0; i < 42; i++) {
      const tAng = i * 2.39996;
      const radNorm = Math.sqrt((i + 0.5) / 42) * 0.82;
      const tx = islX + Math.cos(tAng) * 26 * radNorm;
      const tz = islZ + Math.sin(tAng) * 86 * radNorm;
      const groundY = 1.4 + (1.0 - radNorm) * 3.6;
      const sc = 0.85 + (i % 5) * 0.22;

      cyl(scene, tx, groundY, tz, 0.36 * sc, 3.4 * sc, islTrunkMat, 0.22 * sc, 8);
      if (i % 2 === 0) {
        put(new THREE.ConeGeometry(2.4 * sc, 4.6 * sc, 8), islPineMat, tx, groundY + 4.4 * sc, tz);
        put(new THREE.ConeGeometry(1.8 * sc, 3.6 * sc, 8), islLeafMat, tx, groundY + 6.4 * sc, tz);
      } else {
        put(new THREE.DodecahedronGeometry(2.3 * sc, 1), islLeafMat, tx, groundY + 4.2 * sc, tz);
        put(new THREE.DodecahedronGeometry(1.4 * sc, 0), islShrubMat, tx + 1.2 * sc, groundY + 0.6, tz - 0.9 * sc);
      }
    }
  }


  const chaser = (g, pts) => {
    const m = emi('#F59E0B');
    pts.forEach(([x, y, z]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), m); b.position.set(x, y, z); g.add(b); });
  };

   // Expanded Multi-Tier Street Network (±104m Inner Plaza Ring, ±215m Outer Boulevards, Curb Drop-Off Bays)
  const darkRoadMat = mx('#181d26', { roughness: 0.85, metalness: 0.05 });
    const CROSSINGS = [-285, -254, -245, -210, -172, -155, -116, -104, -65, 0, 65, 104, 116, 155, 172, 210, 245, 254, 285];
   const ROAD_BARRIERS = [];
  window.constrainRoadGuardrails = (pos) => {
    const pad = 0.85;
    for (const b of ROAD_BARRIERS) {
      if (pos.x > b.minX - pad && pos.x < b.maxX + pad && pos.z > b.minZ - pad && pos.z < b.maxZ + pad) {
        const dLeft = Math.abs(pos.x - (b.minX - pad));
        const dRight = Math.abs((b.maxX + pad) - pos.x);
        const dTop = Math.abs(pos.z - (b.minZ - pad));
        const dBot = Math.abs((b.maxZ + pad) - pos.z);
        const m = Math.min(dLeft, dRight, dTop, dBot);
        if (m === dLeft) pos.x = b.minX - pad;
        else if (m === dRight) pos.x = b.maxX + pad;
        else if (m === dTop) pos.z = b.minZ - pad;
        else pos.z = b.maxZ + pad;
      }
    }
  };

    const isNearCrossing = (coord) => CROSSINGS.some((c) => Math.abs(coord - c) < 11.5);
    const DRIVEWAY_MOUTHS = [];
  [
    { fx: -218, fz: 218, rot: PI * 0.75,  ox: 33.0 },
    { fx: 218,  fz: 218, rot: -PI * 0.75, ox: 29.5 },
    { fx: -218, fz: -218, rot: PI * 0.25, ox: 29.5 },
    { fx: 218,  fz: -218, rot: -PI * 0.25, ox: 34.0 }
  ].forEach(({ fx, fz, rot, ox }) => {
    [-1, 1].forEach((sDir) => {
      const lx = sDir * ox, lz = -12.0;
      const wx = fx + lx * Math.cos(rot) + lz * Math.sin(rot);
      const wz = fz - lx * Math.sin(rot) + lz * Math.cos(rot);
      const dAng = rot - sDir * (PI / 4);
      const tipX = wx + sDir * 30.5 * Math.cos(dAng);
      const tipZ = wz - sDir * 30.5 * Math.sin(dAng);
      DRIVEWAY_MOUTHS.push({ x: tipX, z: tipZ });
    });
  });
// --- START: Guardrail Cutout for 4 Quadrant Side Venues ---
  const PATHWAY_CUTOUTS = [
    { x: -122.5, z: -48 }, // NW X-Games Arena
    { x: -122.5, z: 48 },  // SW Trade-Job Campus
    { x: 122.5,  z: -48 }, // NE/SE Octagon MMA Cage
    { x: 122.5,  z: 48 }   // SE Library 202 Pavilion
  ];
  const isPathwayCutout = (x, z) => PATHWAY_CUTOUTS.some((p) => Math.hypot(x - p.x, z - p.z) < 3.6);
  const isDrivewayCutout = (x, z) => DRIVEWAY_MOUTHS.some((m) => Math.hypot(x - m.x, z - m.z) < 4.8);

  const addRoad = (x, z, w, d, style = 'avenue') => {
    const mat = style === 'alley' ? mx('#262c38', { roughness: 0.9 }) : darkRoadMat;
    const r = put(flat(w, d, Math.max(1, w / 10), Math.max(1, d / 10)), mat, x, 0.11, z);
    r.castShadow = false;
    const alongX = w > d, len = alongX ? w : d, off = alongX ? x : z;

    for (let t = -len / 2 + 1; t < len / 2 - 1; t += 2) {
      const pos = off + t;
      if (isNearCrossing(pos)) continue;
         if (alongX) {
            const skipNeg = z < 0 && isDrivewayCutout(pos, z);
     const skipPos = z > 0 && isDrivewayCutout(pos, z);
        if (!skipNeg) {
          const rz = z - d / 2 - 0.35;
          bx(scene, pos, 0.06, rz, 2.05, 0.2, 0.5, L.lime);
          bx(scene, pos, 0.45, rz, 2.05, 0.32, 0.16, L.steel);
          if (Math.abs(t) % 4 === 0) cyl(scene, pos, 0.12, rz, 0.08, 0.72, L.steel, 0.08, 8);
          ROAD_BARRIERS.push({ minX: pos - 1.05, maxX: pos + 1.05, minZ: rz - 0.25, maxZ: rz + 0.25 });
        }
        if (!skipPos) {
          const rz = z + d / 2 + 0.35;
          bx(scene, pos, 0.06, rz, 2.05, 0.2, 0.5, L.lime);
          bx(scene, pos, 0.45, rz, 2.05, 0.32, 0.16, L.steel);
          if (Math.abs(t) % 4 === 0) cyl(scene, pos, 0.12, rz, 0.08, 0.72, L.steel, 0.08, 8);
          ROAD_BARRIERS.push({ minX: pos - 1.05, maxX: pos + 1.05, minZ: rz - 0.25, maxZ: rz + 0.25 });
        }
            } else {
             const skipNeg = x < 0 && (isDrivewayCutout(x, pos) || isPathwayCutout(x - w / 2 - 0.35, pos));
     const skipPos = x > 0 && (isDrivewayCutout(x, pos) || isPathwayCutout(x + w / 2 + 0.35, pos));
// --- END: Guardrail Cutout for 4 Quadrant Side Venues ---


        if (!skipNeg) {
          const rx = x - w / 2 - 0.35;
          bx(scene, rx, 0.06, pos, 0.5, 0.2, 2.05, L.lime);
          bx(scene, rx, 0.45, pos, 0.16, 0.32, 2.05, L.steel);
          if (Math.abs(t) % 4 === 0) cyl(scene, rx, 0.12, pos, 0.08, 0.72, L.steel, 0.08, 8);
          ROAD_BARRIERS.push({ minX: rx - 0.25, maxX: rx + 0.25, minZ: pos - 1.05, maxZ: pos + 1.05 });
        }
        if (!skipPos) {
          const rx = x + w / 2 + 0.35;
          bx(scene, rx, 0.06, pos, 0.5, 0.2, 2.05, L.lime);
          bx(scene, rx, 0.45, pos, 0.16, 0.32, 2.05, L.steel);
          if (Math.abs(t) % 4 === 0) cyl(scene, rx, 0.12, pos, 0.08, 0.72, L.steel, 0.08, 8);
          ROAD_BARRIERS.push({ minX: rx - 0.25, maxX: rx + 0.25, minZ: pos - 1.05, maxZ: pos + 1.05 });
        }
      }
    }
    const dashMat = style === 'side' ? L.stripe : L.gold;
    for (let t = -len / 2 + 3; t < len / 2 - 2; t += 7) {
      const pos = off + t;
      if (isNearCrossing(pos)) continue;
      const dsh = put(flat(alongX ? 3.4 : 0.24, alongX ? 0.24 : 3.4), dashMat, alongX ? pos : x, 0.125, alongX ? z : pos);
      dsh.castShadow = false; dsh.receiveShadow = false;
    }
// --- START: Remove Inner Grass Crosswalks & Add Painted Turn Arrows ---
   const turnArrowCache = new Map();
   const getTurnArrowMat = (kind, hexColor = '#f8fafc') => {
     const cacheKey = `${kind}_${hexColor}`;
     if (turnArrowCache.has(cacheKey)) return turnArrowCache.get(cacheKey);
     const c = document.createElement('canvas');
     c.width = 128; c.height = 256;
     const k = c.getContext('2d');
     k.clearRect(0, 0, 128, 256);
     k.fillStyle = hexColor;
     k.strokeStyle = hexColor;
     k.lineCap = 'round';
     k.lineJoin = 'round';

     const drawHead = (x, y, ang) => {
       k.save();
       k.translate(x, y);
       k.rotate(ang);
       k.beginPath();
       k.moveTo(0, -24);
       k.lineTo(-22, 12);
       k.lineTo(22, 12);
       k.closePath();
       k.fill();
       k.restore();
     };

     if (kind === 'LEFT' || kind === 'RIGHT') {
       const dir = kind === 'LEFT' ? -1 : 1;
       k.lineWidth = 18;
       k.beginPath();
       k.moveTo(64, 234);
       k.lineTo(64, 128);
       k.quadraticCurveTo(64, 82, 64 + dir * 34, 82);
       k.stroke();
       drawHead(64 + dir * 42, 82, dir * HP);
     } else if (kind === 'BOTH') {
       k.lineWidth = 17;
       k.beginPath();
       k.moveTo(64, 236);
       k.lineTo(64, 124);
       k.moveTo(64, 146);
       k.quadraticCurveTo(64, 92, 28, 92);
       k.moveTo(64, 146);
       k.quadraticCurveTo(64, 92, 100, 92);
       k.stroke();
       drawHead(20, 92, -HP);
       drawHead(108, 92, HP);
     } else if (kind === 'STRAIGHT_LEFT' || kind === 'STRAIGHT_RIGHT') {
       const dir = kind === 'STRAIGHT_LEFT' ? -1 : 1;
       const stemX = dir < 0 ? 80 : 48;
       k.lineWidth = 17;
       k.beginPath();
       k.moveTo(stemX, 236);
       k.lineTo(stemX, 54);
       k.moveTo(stemX, 156);
       k.quadraticCurveTo(stemX, 106, stemX + dir * 36, 106);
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
     turnArrowCache.set(cacheKey, mat);
     return mat;
   };

   const FOUR_WAY_CROSSINGS = new Set([-285, -172, -116, 0, 116, 172, 285]);
   const roadHalfW = (alongX ? d : w) * 0.5;
   const laneOffset = roadHalfW * 0.5;

   CROSSINGS.forEach((c) => {
     if (!FOUR_WAY_CROSSINGS.has(c)) return;
     if (Math.abs(c - off) <= len / 2 + 2) {
       for (let s = -1; s <= 1; s += 2) {
         const cwPos = c + s * 8.4;
         // Skip crosswalks that extend past a T-intersection end into grass (e.g. ±107.6m on ±200.5m spokes)
         if (Math.abs(cwPos - off) > len / 2 - 2) continue;

         const spanW = alongX ? d - 1.4 : w - 1.4;
         for (let bar = -spanW / 2 + 0.7; bar <= spanW / 2 - 0.7; bar += 1.4) {
           const cw = put(
             flat(alongX ? 2.5 : 0.72, alongX ? 0.72 : 2.5),
             L.stripe,
             alongX ? cwPos : x + bar,
             0.132,
             alongX ? z + bar : cwPos
           );
           cw.castShadow = false; cw.receiveShadow = false;
         }

         // Larger painted turn arrow in the incoming right-hand lane 15.2m before the intersection center
         const arrowDist = c + s * 15.2;
         if (Math.abs(arrowDist - off) <= len / 2 - 4) {
           const isTerminalEnd = Math.abs(Math.abs(c - off) - len / 2) < 10;
           const isCornerTurn = (Math.abs(c) === 285 || Math.abs(c) === 116) && Math.abs(alongX ? z : x) === Math.abs(c);
           let arrowKind = s > 0 ? 'STRAIGHT_LEFT' : 'STRAIGHT_RIGHT';
           let arrowColor = '#f8fafc';
           if (isCornerTurn) {
             const crossSign = Math.sign(alongX ? z : x);
             arrowKind = (s * crossSign > 0) ? 'LEFT' : 'RIGHT';
             arrowColor = '#FBBF24';
           } else if (isTerminalEnd) {
             arrowKind = 'BOTH';
             arrowColor = '#FBBF24';
           }

           // Right-hand travel lane offset & travel heading toward intersection c
           const ax = alongX ? arrowDist : x - s * laneOffset;
           const az = alongX ? z + s * laneOffset : arrowDist;
           const yaw = alongX ? (s > 0 ? HP : -HP) : (s > 0 ? PI : 0);

           const arrowMesh = put(flat(2.15, 4.2), getTurnArrowMat(arrowKind, arrowColor), ax, 0.133, az);
           arrowMesh.rotation.y = yaw;
           arrowMesh.castShadow = false;
           arrowMesh.receiveShadow = false;
         }
       }
     }
   });
  };
// --- END: Remove Inner Grass Crosswalks & Add Painted Turn Arrows ---

  // 1. Expanded Central Plaza Ring Boulevards (±116m)
  addRoad(0, -116, 246, 13, 'avenue'); addRoad(0, 116, 246, 13, 'avenue');
  addRoad(-116, 0, 13, 246, 'avenue'); addRoad(116, 0, 13, 246, 'avenue');

  // 2. Expanded Outer District Perimeter Boulevards (±285m — Full Clearance Behind Flagship U-Lots!)
  addRoad(0, -285, 584, 13, 'avenue'); addRoad(0, 285, 584, 13, 'avenue');
  addRoad(-285, 0, 13, 584, 'avenue'); addRoad(285, 0, 13, 584, 'avenue');

  // 3. Full-Span Connected Cardinal & Quadrant Collector Avenues (Connects ±116m to ±285m)
  addRoad(0, -200.5, 12, 175, 'avenue'); addRoad(0, 200.5, 12, 175, 'avenue');
  addRoad(-200.5, 0, 175, 12, 'avenue'); addRoad(200.5, 0, 175, 12, 'avenue');
  addRoad(-172, -200.5, 10, 175, 'side'); addRoad(-200.5, -172, 175, 10, 'side');
  addRoad(172, -200.5, 10, 175, 'side');  addRoad(200.5, -172, 175, 10, 'side');
  addRoad(-172, 200.5, 10, 175, 'side');  addRoad(-200.5, 172, 175, 10, 'side');
  addRoad(172, 200.5, 10, 175, 'side');   addRoad(200.5, 172, 175, 10, 'side');

  // 4 Smoothly Curved Artistic Arched Overpass Bridges (Unique Quadrant Color Themes!)
  [
    { x: -116, z: 116, rot: -PI / 4, deck: '#1e3a8a', glow: '#38BDF8' }, // NW: Royal Blue & Ice Cyan
    { x: 116,  z: 116, rot: PI / 4,  deck: '#064e3b', glow: '#00F5D4' }, // NE: Deep Emerald & Neon Mint
    { x: -116, z: -116, rot: PI / 4, deck: '#4c1d95', glow: '#EC4899' }, // SW: Royal Plum & Magenta
    { x: 116,  z: -116, rot: -PI / 4, deck: '#7f1d1d', glow: '#FBBF24' } // SE: Rich Crimson & Amber Gold
  ].forEach(({ x: bxPos, z: bzPos, rot, deck, glow }) => {
    const br = grp(bxPos, bzPos, rot);
    const archDeckMat = mx(deck, { roughness: 0.4, metalness: 0.3 });
    const glowMat = emi(glow);
    const span = 46, peakH = 5.4, segs = 18;

    for (let i = 0; i < segs; i++) {
      const t0 = i / segs, t1 = (i + 1) / segs;
      const z0 = (t0 - 0.5) * span, z1 = (t1 - 0.5) * span;
      const y0 = 0.14 + Math.sin(t0 * PI) * peakH;
      const y1 = 0.14 + Math.sin(t1 * PI) * peakH;
      const zm = (z0 + z1) / 2, ym = (y0 + y1) / 2;
      const segLen = Math.hypot(z1 - z0, y1 - y0) + 0.18;
      const slope = Math.atan2(y1 - y0, z1 - z0);

      const deckSeg = put(new THREE.BoxGeometry(6.2, 0.38, segLen), archDeckMat, 0, ym, zm, br);
      deckSeg.rotation.x = -slope;
      [-2.95, 2.95].forEach((rx) => {
        const rail = put(new THREE.BoxGeometry(0.18, 0.95, segLen), L.bronze, rx, ym + 0.55, zm, br);
        rail.rotation.x = -slope;
        const glowTop = put(new THREE.BoxGeometry(0.12, 0.12, segLen), glowMat, rx, ym + 1.05, zm, br);
        glowTop.rotation.x = -slope;
      });
    }
});

  // ============================================ STREET-TO-PLAZA WALKWAYS, CURB DROP-OFF BAYS & DIAGONAL PATHS
  const bikeLaneMat = mx('#7c3aed', { roughness: 0.55 }); // Distinct Vibrant Purple Bike & Skate Lane
  const bikeDecalTex = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 512;
    const k = c.getContext('2d');
    k.fillStyle = '#7c3aed'; k.fillRect(0, 0, 256, 512);
    k.strokeStyle = '#FFFFFF'; k.lineWidth = 10;
    k.strokeRect(12, 8, 232, 496);
    k.fillStyle = '#FFFFFF'; k.font = 'bold 54px sans-serif'; k.textAlign = 'center';
    k.fillText('🚲 🛹', 128, 175);
    k.font = '900 32px sans-serif';
    k.fillText('BIKE &', 128, 255);
    k.fillText('SKATE', 128, 298);
    k.fillText('LANE', 128, 341);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  })();
  const bikeSignMat = new THREE.MeshBasicMaterial({ map: bikeDecalTex });
     [PI / 4, -PI / 4].forEach((ang) => {
    // 1. Inner Central Park Diagonal Walkways + Purple Bike Lanes + Limestone Curbs (Ends Cleanly at Plaza Perimeter!)
    [-1, 1].forEach((dir) => {
          const armStart = 33.4;
      const armEnd = 142.2;
      const armLen = armEnd - armStart;
      const armMid = dir * (armStart + armLen * 0.5);
      const ax = Math.sin(ang) * armMid;
      const az = Math.cos(ang) * armMid;

      const innerWalk = put(flat(7.2, armLen, 2, 16), L.bluestone, ax, 0.116, az);
      innerWalk.rotation.y = ang; innerWalk.castShadow = false;
      const innerSkate = put(flat(2.4, armLen, 1, 16), bikeLaneMat, ax + Math.cos(ang) * 4.8, 0.117, az - Math.sin(ang) * 4.8);
      innerSkate.rotation.y = ang; innerSkate.castShadow = false;

      [-3.72, 3.55, 6.12].forEach((offset) => {
        const curb = put(new THREE.BoxGeometry(0.24, 0.16, armLen), L.lime, ax + Math.cos(ang) * offset, 0.15, az - Math.sin(ang) * offset);
        curb.rotation.y = ang; curb.castShadow = false;
      });
    });


    // Upright Aligned Pavement Bike Markings Along Inner Diagonal
    [-112, -56, 56, 112].forEach((dMark) => {
      const mxPos = Math.sin(ang) * dMark + Math.cos(ang) * 4.8;
      const mzPos = Math.cos(ang) * dMark - Math.sin(ang) * 4.8;
      const badge = plaq('🚲 BIKE', '#FFFFFF', '#6b21a8', 2.6, 1.5, mxPos, 0.132, mzPos, 0);
      badge.rotation.order = 'YXZ';
      badge.rotation.y = ang + HP;
      badge.rotation.x = -HP;
    });

    // 2. Outer Quadrant Diagonal Walkway + Purple Bike/Skate Lane + Limestone Curbs
    [-1, 1].forEach((dir) => {
      const outerLen = 40.2;
      const dist = dir * 205.9;
      const ox = Math.sin(ang) * dist;
      const oz = Math.cos(ang) * dist;
      const outerWalk = put(flat(7.2, outerLen, 2, 6), L.bluestone, ox, 0.116, oz);
      outerWalk.rotation.y = ang; outerWalk.castShadow = false;
      const outerSkate = put(flat(2.4, outerLen, 1, 6), bikeLaneMat, ox + Math.cos(ang) * 4.8, 0.117, oz - Math.sin(ang) * 4.8);
      outerSkate.rotation.y = ang; outerSkate.castShadow = false;

      // Outer Limestone Curbs Framing the Outer Diagonal Path
      [-3.72, 3.55, 6.12].forEach((offset) => {
        const curb = put(new THREE.BoxGeometry(0.24, 0.16, outerLen), L.lime, ox + Math.cos(ang) * offset, 0.15, oz - Math.sin(ang) * offset);
        curb.rotation.y = ang; curb.castShadow = false;
      });

      // Upright Aligned Skate Pavement Decal & Bridge Approach Sign
      const bMarkX = ox + Math.cos(ang) * 4.8;
      const bMarkZ = oz - Math.sin(ang) * 4.8;
      const bBadge = plaq('🚲 SKATE', '#FFFFFF', '#6b21a8', 2.6, 1.5, bMarkX, 0.132, bMarkZ, 0);
      bBadge.rotation.order = 'YXZ';
      bBadge.rotation.y = ang + HP;
      bBadge.rotation.x = -HP;

      const signR = dir * 189.5;
      const sxPos = Math.sin(ang) * signR + Math.cos(ang) * 6.3;
      const szPos = Math.cos(ang) * signR - Math.sin(ang) * 6.3;
      cyl(scene, sxPos, 0.12, szPos, 0.06, 2.8, L.steel, 0.06, 8);
      plaq('🚲 202 BIKE & SKATEWAY', '#E879F9', '#2e1065', 2.8, 0.52, sxPos, 2.65, szPos, ang);
    });
  });
  // Dedicated Purple Bike/Skate Deck Extension Across All 4 Arched Bridges!
  BRIDGES.forEach((b) => {
    const bg = grp(b.x, b.z, b.rot);
    const segs = 28;
    const stepZ = 46 / segs;
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs, t1 = (i + 1) / segs, tm = (t0 + t1) / 2;
      const z0 = -23 + t0 * 46, z1 = -23 + t1 * 46, zm = (z0 + z1) / 2;
      const y0 = 0.16 + Math.sin(t0 * PI) * b.peakH;
      const y1 = 0.16 + Math.sin(t1 * PI) * b.peakH;
      const ym = (y0 + y1) / 2;
      const pitch = -Math.atan2(y1 - y0, stepZ);
      const segLen = Math.hypot(stepZ, y1 - y0) + 0.08;

      // Purple Bike/Skate Lane Deck at local X = +4.65m
      const laneSeg = put(new THREE.BoxGeometry(2.4, 0.24, segLen), bikeLaneMat, 4.65, ym, zm, bg);
      laneSeg.rotation.x = pitch;
      // Glowing Divider Curb Between Pedestrian Bridge & Bike Lane (local X = +3.35m)
      const divSeg = put(new THREE.BoxGeometry(0.24, 0.42, segLen), emi(b.glow), 3.35, ym + 0.18, zm, bg);
      divSeg.rotation.x = pitch;
      // Outer Bridge Bike Rail (local X = +5.95m)
      const railSeg = put(new THREE.BoxGeometry(0.22, 0.95, segLen), L.steel, 5.95, ym + 0.48, zm, bg);
      railSeg.rotation.x = pitch;
    }
  });

  // Triangular Concrete Plazas Bridging the Diagonal Paths Flush to the ±167m Street Curbs + E-Scooter/Bike Share!
  [
    { sx: -1, sz: 1,  rot: -PI / 4 },
    { sx: 1,  sz: 1,  rot: PI / 4 },
    { sx: -1, sz: -1, rot: PI / 4 },
    { sx: 1,  sz: -1, rot: -PI / 4 }
  ].forEach(({ sx, sz, rot }) => {
    // Custom Right-Triangle Concrete Apron Filling the Exact Wedge Between the Two 10m Street Curbs (±166.75m)
    const triShape = new THREE.Shape();
    triShape.moveTo(sx * 166.75, -sz * 166.75);
    triShape.lineTo(sx * 151.0,  -sz * 166.75);
    triShape.lineTo(sx * 166.75, -sz * 151.0);
    triShape.closePath();
    const triGeo = new THREE.ShapeGeometry(triShape);
    triGeo.rotateX(-HP);
    const triPad = put(triGeo, L.granite, 0, 0.118, 0);
    triPad.castShadow = false;

    // Rentable E-Scooters & Bikes Rack on the Concrete Corner Plaza
    const hub = grp(sx * 161.5, sz * 161.5, rot);
    bx(hub, 0, 0.12, 0, 5.4, 0.14, 1.4, mx('#0f172a'));
    plaq('🛴 🚲 202 RIDE SHARE • RENT E-SCOOTER / BIKE', '#00F5D4', '#090d16', 5.2, 0.52, 0, 1.45, -0.5, 0, hub);
    [-2.0, -1.0, 0, 1.0, 2.0].forEach((rx, idx) => {
      const isScooter = idx % 2 === 0;
      const accent = isScooter ? '#00F5D4' : '#EC4899';
      // Deck / Frame + Wheels + Handlebar Stem
      bx(hub, rx, 0.28, 0, 0.18, 0.08, 1.05, emi(accent));
      cyl(hub, rx, 0.22, 0.42, 0.14, 0.08, mx('#111827'), 0.14, 12).rotation.z = HP;
      cyl(hub, rx, 0.22, -0.42, 0.14, 0.08, mx('#111827'), 0.14, 12).rotation.z = HP;
      cyl(hub, rx, 0.28, 0.38, 0.03, 0.95, L.steel, 0.03, 8);
      bx(hub, rx, 1.22, 0.38, 0.46, 0.05, 0.06, emi(accent));
    });
  });

  // Stamp White "🚲 🛹 BIKE & SKATE LANE" Pavement Markings & Roadside Signs
  [
    [-36, -6.4, 0], [36, -6.4, 0], [-6.4, -36, HP], [-6.4, 36, HP],
    [-38.6, 45.4, -PI / 4], [45.4, 38.6, PI / 4], [-45.4, -38.6, PI / 4], [38.6, -45.4, -PI / 4]
  ].forEach(([mxPos, mzPos, rot]) => {
    const decal = put(flat(1.8, 3.6), bikeSignMat, mxPos, 0.122, mzPos);
    decal.rotation.y = rot; decal.castShadow = false;
  });
  [
    [-7.8, -38, 0], [7.8, 38, PI], [-38, -7.8, HP], [38, 7.8, -HP]
  ].forEach(([sx, sz, rot]) => {
    cyl(scene, sx, 0.12, sz, 0.06, 2.6, L.steel, 0.06, 8);
    plaq('🚲 🛹 BIKE & SKATE LANE', '#FFFFFF', '#7c3aed', 1.85, 0.72, sx, 2.55, sz, rot, scene);
  });

     // Cardinal Bluestone Walkways + Limestone Curbs (Stopping Flush Outside the 31.6m Octagonal Plaza Edge!)
  [
    { x: 0,  z: 48.9, w: 8.4, d: 34.2 }, // North Walk (Starts cleanly at Z = +31.8)
    { x: 0,  z: -48.9, w: 8.4, d: 34.2 }, // South Walk (Starts cleanly at Z = -31.8)
    { x: 0,  z: -91, w: 8.4, d: 12 }, // South Exit Walk -> South Street Drop-Off Bay
    { x: 0,  z: 91, w: 8.4, d: 12 }, // North Exit Walk -> North Street Drop-Off Bay
    { x: -46.4, z: 0,  w: 29.2, d: 8.4 }, // West Walk (Starts cleanly at X = -31.8)
    { x: 46.9, z: 0,  w: 30.2, d: 8.4 }, // East Walk (Starts cleanly at X = +31.8)
    { x: 61, z: -4, w: 6.4, d: 38 } // Galleria & Auto Showroom Front Promenade

  ].forEach(({ x: wx, z: wz, w, d }) => {
    const walk = put(flat(w, d, Math.max(1, w / 4), Math.max(1, d / 4)), L.bluestone, wx, 0.125, wz);
    walk.castShadow = false;
    if (d > w) {
      [-w / 2 - 0.14, w / 2 + 0.14].forEach((ox) => {
        put(new THREE.BoxGeometry(0.24, 0.14, d), L.lime, wx + ox, 0.145, wz).castShadow = false;
      });
    } else {
      [-d / 2 - 0.14, d / 2 + 0.14].forEach((oz) => {
        put(new THREE.BoxGeometry(w, 0.14, 0.24), L.lime, wx, 0.145, wz + oz).castShadow = false;
      });
    }
  });

  // Curbside Drop-Off / Valet Bays at all 4 Street Entrances (±97m) + Anti-Car Bollards
  const bollardCoords = [];
  [-96, 96].forEach((edge) => {
    // Brick Curbside Drop-Off Bay
    put(flat(24, 4.5, 4, 1), L.herr, 0, 0.118, edge).castShadow = false;
    put(flat(4.5, 24, 1, 4), L.herr, edge, 0.118, 0).castShadow = false;
    [-6.4, -3.8, -1.2, 1.2, 3.8].forEach((off) => {
      bollardCoords.push([off, 0.12, edge], [edge, 0.12, off]);
    });
  });
  inst(lathe([[0, 0], [0.26, 0], [0.22, 0.85], [0.28, 1.05], [0, 1.2]], 10), L.bronze, bollardCoords, true);

  // Classic DC Streetlights & Avenue Directional Signs
  const lampList = [];
  for (let t = -92; t <= 92; t += 23) {
    if (Math.abs(t) > 11) {
      lampList.push([t, 0.12, -95.5], [t, 0.12, 95.5], [-95.5, 0.12, t], [95.5, 0.12, t]);
        if (Math.abs(t) > 48) lampList.push([-8.2, 0.12, t], [8.2, 0.12, t]);
    }
  }
  inst(lathe([[0, 0], [0.32, 0], [0.16, 0.6], [0.11, 5.2], [0.22, 5.5], [0, 5.7]], 10), mx('#111827', { metalness: 0.7, roughness: 0.3 }), lampList, true);
  inst(new THREE.SphereGeometry(0.36, 12, 12), emi('#FEF3C7'), lampList.map(([x, , z]) => [x, 5.95, z]), false);

  plaq('⬇ DROP-OFF BAY • 🎷 CHUCK BROWN STAGE • ⬆ THEATER TWO', '#FBBF24', '#0f172a', 9.2, 1.1, 11.5, 3.5, -94, 0, scene);
  plaq('⬅ CHROMA CASINO & HOTEL • ➡ 202 SUPER DOME', '#38BDF8', '#0f172a', 9.2, 1.1, -94, 3.5, 11.5, HP, scene);

  // ============================================ LANDMARK 1 (CENTER): CHUCK BROWN PLAZA MODERN PROSCENIUM PAVILION (360° CAD SPEC)
  { const g = grp(0, 0, -1.5);
    g.scale.setScalar(1.16);
    const makeTilePanelMat = (baseHex, lineHex, rx = 10, ry = 6) => {
      const c = document.createElement('canvas'); c.width = 256; c.height = 256;
      const k = c.getContext('2d'); k.fillStyle = baseHex; k.fillRect(0, 0, 256, 256);
      k.strokeStyle = lineHex; k.lineWidth = 3; k.strokeRect(1.5, 1.5, 253, 253);
      const tx = new THREE.CanvasTexture(c);
      tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(rx, ry); tx.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshStandardMaterial({ map: tx, roughness: 0.34, metalness: 0.08 });
    };

    const creamTileMat = makeTilePanelMat('#f5f0e6', '#cbd5e1', 12, 8);
       const archGreyMat  = mx('#6b1426', { roughness: 0.56, metalness: 0.08 }); // Deep Matte Burgundy (#6b1426)
    const darkTrimMat  = mx('#334155', { roughness: 0.38, metalness: 0.35 });
    const blondeDeckMat = mx('#4A2E1B', { roughness: 0.42, metalness: 0.10 }); // Rich Chocolate Brown (#4A2E1B)
    const warmTimberMat = mx('#e5a95c', { roughness: 0.28, metalness: 0.25 });
    const aquaBackMat  = makeTilePanelMat('#bae6fd', '#7dd3fc', 8, 5);
    const aquaCurtainMat = mx('#67e8f9', { roughness: 0.42, metalness: 0.1, emissive: '#0891b2', emissiveIntensity: 0.25 });
    const amberLed     = emi('#FBBF24');
    const stepLight    = emi('#FEF3C7');
    const blueLouverMat = mx('#0284c7', { transparent: true, opacity: 0.78, roughness: 0.12, metalness: 0.7, emissive: '#0369a1', emissiveIntensity: 0.55 });

    // 1. Geometric Square-Tile Stone Plaza Floor + Clean Rounded Blonde-Wood Promenade Apron
    const makeStoneGridTex = () => {
      const c = document.createElement('canvas'); c.width = 512; c.height = 512;
      const k = c.getContext('2d'); k.fillStyle = '#94a3b8'; k.fillRect(0, 0, 512, 512);
      k.strokeStyle = '#334155'; k.lineWidth = 4;
      for (let i = 0; i <= 512; i += 64) {
        k.beginPath(); k.moveTo(i, 0); k.lineTo(i, 512); k.stroke();
        k.beginPath(); k.moveTo(0, i); k.lineTo(512, i); k.stroke();
      }
      const tx = new THREE.CanvasTexture(c);
      tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(9, 6); tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    };
        // Expansive Octagonal Stone Grid Plaza Floor Connecting All 8 Cardinal & Diagonal Pathways Seamlessly
    const stoneGridMat = new THREE.MeshStandardMaterial({ map: makeStoneGridTex(), roughness: 0.42, metalness: 0.1 });
    const octagonFloorGeo = new THREE.CylinderGeometry(34.2, 34.2, 0.02, 8);
    octagonFloorGeo.rotateY(Math.PI / 8);
    const plazaFloor = put(octagonFloorGeo, stoneGridMat, 0, 0.118, 0, scene);
    plazaFloor.receiveShadow = true;
    plazaFloor.castShadow = false;


    const apronShape = new THREE.Shape();
    const ax0 = -19.5, ax1 = 17.8, az0 = -12.6, az1 = 3.2, ar = 3.2;
    apronShape.moveTo(ax0 + ar, az0);
    apronShape.lineTo(ax1 - ar, az0); apronShape.quadraticCurveTo(ax1, az0, ax1, az0 + ar);
    apronShape.lineTo(ax1, az1 - ar); apronShape.quadraticCurveTo(ax1, az1, ax1 - ar, az1);
    apronShape.lineTo(ax0 + ar, az1); apronShape.quadraticCurveTo(ax0, az1, ax0, az1 - ar);
    apronShape.lineTo(ax0, az0 + ar); apronShape.quadraticCurveTo(ax0, az0, ax0 + ar, az0);
    const apronGeo = new THREE.ExtrudeGeometry(apronShape, { depth: 0.30, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
    apronGeo.rotateX(HP);
    put(apronGeo, blondeDeckMat, 0, 0.42, 0, g);


     // 2. Main Entertainment Complex: High Sweeping Concave Roof (9.6m -> 15.4m) + Open Stage Cavity
    // Left Wing Rear Acoustic Wall (Capped behind Z = -7.8 so the entire 2nd-floor Glass VIP Lounge is HOLLOW & SEE-THROUGH!)
    const leftWingShape = new THREE.Shape();
    leftWingShape.moveTo(-15.5, 0.44); leftWingShape.lineTo(-15.5, 9.6);
    leftWingShape.quadraticCurveTo(-8.5, 10.2, -4.2, 13.4);
    leftWingShape.lineTo(-4.2, 0.44); leftWingShape.closePath();
    put(new THREE.ExtrudeGeometry(leftWingShape, { depth: 4.4, bevelEnabled: false }), archGreyMat, 0, 0, -12.2, g);
    // Clerestory Upper Wall Above the Glass VIP Room Roof (y = 8.45 -> Roofline)
    bx(g, -9.6, 8.45, -4.0, 10.2, 2.4, 7.6, archGreyMat);

    // Tall Upper Roof Header & Rear Acoustic Shell Behind the Open Stage Bay
    bx(g, 6.2, 11.2, -4.8, 20.8, 4.2, 10.8, creamTileMat);
    bx(g, 15.6, 0.44, -6.8, 2.0, 11.2, 7.6, archGreyMat);
    bx(g, 5.2, 0.44, -9.8, 20.8, 11.2, 1.4, archGreyMat);

    // High Sweeping Concave Front Roof Cap + Continuous Warm Golden-Amber Linear LED Strip
    const capPts = [];
    for (let i = 0; i <= 32; i++) {
      const rx = -16.0 + (i / 32) * 33.2;
      capPts.push([rx, rx < -0.5 ? 9.65 + Math.pow((rx + 16.0) / 15.5, 1.85) * 5.75 : 15.40]);
    }
    for (let i = 0; i < capPts.length - 1; i++) {
      const [x0, y0] = capPts[i], [x1, y1] = capPts[i + 1];
      const xm = (x0 + x1) * 0.5, ym = (y0 + y1) * 0.5;
      const len = Math.hypot(x1 - x0, y1 - y0) + 0.06, ang = Math.atan2(y1 - y0, x1 - x0);
      put(new THREE.BoxGeometry(len, 0.38, 11.6), darkTrimMat, xm, ym + 0.16, -5.4, g).rotation.z = ang;
      put(new THREE.BoxGeometry(len, 0.14, 0.26), amberLed, xm, ym - 0.08, 0.35, g).rotation.z = ang;
    }

    // 7-Tier Stacked Horizontal Blue Glass Louvered Rooftop Crown on the High Right Roof
    for (let lv = 0; lv < 7; lv++) {
      const ly = 15.75 + lv * 0.28;
      bx(g, 8.2, ly, -5.4, 11.2, 0.14, 4.2, blueLouverMat);
      cyl(g, 2.6, ly, -5.4, 2.1, 0.14, blueLouverMat, 2.1, 20);
      cyl(g, 13.8, ly, -5.4, 2.1, 0.14, blueLouverMat, 2.1, 20);
    }

     // 3. Left-Side Two-Tier See-Through Glass VIP Lounge Box & Extended D-Shaped Balcony Terrace
    const clearLoungeGlass = mx('#e0f2fe', { transparent: true, opacity: 0.20, roughness: 0.04, metalness: 0.15, depthWrite: false });
    const vipVelvet = mx('#881337', { roughness: 0.42 });
    const vipGold   = mx('#FFD700', { roughness: 0.25, metalness: 0.85 });

    bx(g, -9.6, 0.42, -4.0, 9.2, 3.55, 7.6, creamTileMat); // Lower Cream-Tiled Base
    bx(g, -6.6, 0.42, -0.16, 1.85, 2.85, 0.14, creamTileMat);
    bx(g, -6.6, 0.42, -0.06, 1.55, 2.65, 0.06, clearLoungeGlass);
    bx(g, -6.6, 0.42, -0.22, 1.55, 2.65, 0.04, stepLight);

    // Upper Glass VIP Lounge Room (Hollowed Interior at y = 4.65m -> 8.25m)
    bx(g, -9.6, 3.97, -4.0, 9.2, 0.68, 7.6, archGreyMat);
    bx(g, -9.6, 8.25, -4.0, 9.6, 0.30, 8.0, creamTileMat);
    // Crystal-Clear Stage-View Glass Wall So VIPs Inside Can Watch the Live Stage!
    bx(g, -5.08, 4.65, -4.0, 0.05, 3.60, 7.4, clearLoungeGlass);
    [-7.6, -5.8, -4.0, -2.2, -0.4].forEach((mz) => bx(g, -5.08, 4.65, mz, 0.10, 3.60, 0.09, creamTileMat));
    [4.70, 6.45, 8.20].forEach((my) => bx(g, -5.08, my, -4.0, 0.10, 0.08, 7.5, creamTileMat));
    bx(g, -9.6, 4.65, -7.72, 9.2, 3.60, 0.20, creamTileMat); // Clean Cream-Tiled Back Interior Wall

      // Crystal-Clear Mullioned Curtain Walls + Night-Reactive Red & Electric Blue Neon Window Trims
    const vipNeonRed = new THREE.MeshStandardMaterial({ color: '#ff1e42', emissive: '#ff1e42', emissiveIntensity: 0.15, roughness: 0.2, toneMapped: false });
    const vipNeonBlue = new THREE.MeshStandardMaterial({ color: '#00d4ff', emissive: '#00d4ff', emissiveIntensity: 0.15, roughness: 0.2, toneMapped: false });

    // Balcony-Side Mullioned Glass Wall + Gold VIP Entrance Doors
    bx(g, -14.18, 4.65, -4.0, 0.05, 3.60, 7.4, clearLoungeGlass);
    [-7.6, -5.8, -4.0, -2.2, -0.4].forEach((mz, idx) => {
      bx(g, -14.20, 4.65, mz, 0.10, 3.60, 0.09, creamTileMat);
      bx(g, -14.27, 4.68, mz, 0.04, 3.54, 0.04, idx % 2 === 0 ? vipNeonRed : vipNeonBlue);
    });
    [4.70, 6.45, 8.20].forEach((my, idx) => {
      bx(g, -14.20, my, -4.0, 0.10, 0.08, 7.5, creamTileMat);
      bx(g, -14.27, my, -4.0, 0.04, 0.045, 7.45, idx === 1 ? vipNeonBlue : vipNeonRed);
    });
    bx(g, -14.22, 4.65, -5.8, 0.14, 2.45, 1.75, vipGold);

    // Front Plaza Mullioned Glass Wall + Red & Blue Neon Perimeter Trims
    bx(g, -9.6, 4.65, -0.22, 9.0, 3.60, 0.05, clearLoungeGlass);
    [-14.1, -11.8, -9.6, -7.4, -5.1].forEach((mxG, idx) => {
      bx(g, mxG, 4.65, -0.20, 0.09, 3.60, 0.10, creamTileMat);
      bx(g, mxG, 4.68, -0.13, 0.04, 3.54, 0.04, idx % 2 === 0 ? vipNeonBlue : vipNeonRed);
    });
    [4.70, 6.45, 8.20].forEach((my, idx) => {
      bx(g, -9.6, my, -0.20, 9.1, 0.08, 0.10, creamTileMat);
      bx(g, -9.6, my, -0.13, 9.05, 0.045, 0.04, idx === 1 ? vipNeonRed : vipNeonBlue);
    });

    // Stage-Side Neon Mullion Accents
    [4.70, 8.20].forEach((my, idx) => bx(g, -5.01, my, -4.0, 0.04, 0.045, 7.45, idx === 0 ? vipNeonBlue : vipNeonRed));

    // Decked-Out Luxury VIP Lounge Interior (Visible Through All 3 Glass Walls!)
    const vipMarbleTop = mx('#f8fafc', { roughness: 0.14, metalness: 0.25 });
    const vipLeatherMat = mx('#1e1b2e', { roughness: 0.32, metalness: 0.25 });
    bx(g, -9.6, 4.66, -4.0, 8.6, 0.05, 7.0, vipVelvet); // Plush Crimson VIP Carpet

    // 1. Window-Facing Marble & Gold Panoramic Dining Counter + 5 Swivel Barstools Along Front Glass
    bx(g, -9.4, 4.71, -0.92, 6.8, 1.02, 0.68, darkTrimMat);
    bx(g, -9.4, 5.73, -0.92, 6.95, 0.08, 0.78, vipMarbleTop);
    bx(g, -9.4, 5.68, -0.54, 6.95, 0.05, 0.05, vipGold);
    [-12.2, -10.8, -9.4, -8.0, -6.6].forEach((sx) => {
      cyl(g, sx, 4.71, -1.62, 0.22, 0.05, vipGold, 0.22, 12);
      cyl(g, sx, 4.76, -1.62, 0.045, 0.68, vipGold, 0.045, 10);
      cyl(g, sx, 5.44, -1.62, 0.26, 0.10, vipVelvet, 0.26, 16);
      bx(g, sx, 5.54, -1.84, 0.44, 0.26, 0.08, vipGold);
    });

    // 2. Plush U-Shaped Velvet Lounge Sofas, Tufted Ottomans & Gold Cocktail Tables in Center Lounge
    bx(g, -11.4, 4.71, -3.5, 1.15, 0.48, 3.2, vipVelvet);
    bx(g, -11.88, 5.19, -3.5, 0.22, 0.54, 3.2, vipGold);
    bx(g, -6.2, 4.71, -3.5, 1.15, 0.48, 3.2, vipVelvet);
    bx(g, -5.72, 5.19, -3.5, 0.22, 0.54, 3.2, vipGold);
    // Center Marble & Gold Cocktail Table + Velvet Ottomans + Champagne Ice Bucket
    bx(g, -8.8, 4.71, -3.5, 2.4, 0.52, 1.15, vipMarbleTop);
    bx(g, -8.8, 5.23, -3.5, 2.46, 0.06, 1.21, vipGold);
    cyl(g, -8.8, 5.29, -3.5, 0.16, 0.26, vipGold, 0.20, 14);
    [-9.4, -8.2].forEach((ox) => cyl(g, ox, 4.71, -2.55, 0.34, 0.42, vipLeatherMat, 0.34, 16));

    // 3. Rear VIP Bar Counter, Widescreen Live Cam TV, Buffet Chafing Trays & Drink Dispensers
    bx(g, -8.8, 4.71, -6.2, 5.8, 1.08, 1.15, darkTrimMat);
    bx(g, -8.8, 5.79, -6.2, 5.9, 0.08, 1.25, vipGold);
    bx(g, -9.2, 6.05, -7.56, 4.6, 2.05, 0.12, darkTrimMat);
    plaq('📺 CHUCK BROWN LIVE CAM • VIP LOUNGE', '#38BDF8', '#020617', 4.35, 1.82, -9.2, 7.08, -7.48, 0, g);
    [-10.6, -9.4, -8.2].forEach((fx) => {
      bx(g, fx, 5.87, -6.2, 0.88, 0.18, 0.55, vipGold);
      bx(g, fx, 6.05, -6.2, 0.78, 0.10, 0.46, creamTileMat);
    });
     [-6.9, -6.3].forEach((dx, di) => {
      cyl(g, dx, 5.87, -6.2, 0.22, 0.52, di === 0 ? emi('#F59E0B') : emi('#38BDF8'), 0.22, 12);
    });

    // 4. Glass-Front LED Mini-Refrigerator (Back-Left Corner) & Standing Retro Arcade Machine (Front-Left Corner)
    // Mini-Refrigerator at (-12.85, 4.71, -6.65)
    bx(g, -12.85, 4.71, -6.65, 1.15, 1.65, 0.95, darkTrimMat);
    bx(g, -12.85, 6.36, -6.65, 1.18, 0.06, 0.98, vipGold);
    bx(g, -12.85, 4.82, -6.16, 0.96, 1.42, 0.05, clearLoungeGlass);
    bx(g, -12.42, 5.25, -6.12, 0.05, 0.65, 0.05, vipGold); // Chrome/Gold Fridge Handle
    [5.05, 5.45, 5.85].forEach((shelfY, sIdx) => {
      bx(g, -12.85, shelfY, -6.62, 0.94, 0.03, 0.78, creamTileMat);
      [-13.10, -12.85, -12.60].forEach((canX, cIdx) => {
        const drinkCol = (sIdx + cIdx) % 3 === 0 ? '#00d4ff' : ((sIdx + cIdx) % 3 === 1 ? '#ff1e42' : '#fbbf24');
        cyl(g, canX, shelfY + 0.03, -6.42, 0.065, 0.22, emi(drinkCol), 0.065, 10);
      });
    });

    // Standing Arcade Game Machine at (-13.15, 4.71, -2.15) Facing Stage-Side (+X)
    const arcX = -13.15, arcZ = -2.15;
    bx(g, arcX, 4.71, arcZ, 0.88, 2.25, 0.95, mx('#1e1b4b', { roughness: 0.28, metalness: 0.45 }));
    bx(g, arcX + 0.44, 4.71, arcZ - 0.46, 0.05, 2.25, 0.05, vipNeonBlue); // Left Neon T-Molding
    bx(g, arcX + 0.44, 4.71, arcZ + 0.46, 0.05, 2.25, 0.05, vipNeonRed);  // Right Neon T-Molding
    // Glowing Arcade Marquee Header
    plaq('🕹️ 202 GO-GO ARCADE', '#FBBF24', '#450a0a', 0.84, 0.28, arcX + 0.46, 6.76, arcZ, HP, g);
    // Angled CRT Arcade Screen + Control Deck w/ Joystick & Glowing Buttons
    const arcScreen = put(new THREE.BoxGeometry(0.06, 0.62, 0.74), emi('#00d4ff'), arcX + 0.43, 6.12, arcZ, g);
    arcScreen.rotation.z = 0.22;
    bx(g, arcX + 0.52, 5.62, arcZ, 0.34, 0.12, 0.86, darkTrimMat);
    cyl(g, arcX + 0.56, 5.74, arcZ + 0.20, 0.018, 0.14, vipGold, 0.018, 8);
    put(new THREE.SphereGeometry(0.042, 10, 10), emi('#ff1e42'), arcX + 0.56, 5.89, arcZ + 0.20, g);
    [[-0.12, '#fbbf24'], [-0.22, '#00d4ff'], [-0.32, '#ff1e42']].forEach(([bzOff, bCol]) => {
      cyl(g, arcX + 0.56, 5.74, arcZ + bzOff, 0.032, 0.03, emi(bCol), 0.032, 10);
    });


    // 4. Color-Changing RGB Ceiling Chandelier Panel + Dynamic Interior PointLight (Night-Reactive Window Neon!)
    const vipCeilingPanelMat = new THREE.MeshStandardMaterial({
      color: '#ff1e42', emissive: '#ff1e42', emissiveIntensity: 0.9, roughness: 0.2, toneMapped: false
    });
    bx(g, -9.6, 8.08, -4.0, 6.8, 0.08, 5.2, vipCeilingPanelMat);
    const vipMoodLight = new THREE.PointLight('#ff1e42', 45, 18, 1.6);
    vipMoodLight.position.set(-9.6, 7.4, -3.8);
    g.add(vipMoodLight);

    const vipPalette = [0xff1e42, 0x00d4ff, 0xa855f7, 0xfbbf24, 0xec4899];
    const _vipC1 = new THREE.Color(), _vipC2 = new THREE.Color();
    animators.push((t) => {
      const isDark = envState.timeMode === 'NIGHT' || envState.timeMode === 'GOLDEN';
      const targetNeon = envState.timeMode === 'NIGHT' ? 2.4 : (isDark ? 1.15 : 0.15);
      vipNeonRed.emissiveIntensity = targetNeon;
      vipNeonBlue.emissiveIntensity = targetNeon;

      const phase = t * 0.45;
      const idx = Math.floor(phase) % vipPalette.length;
      const nextIdx = (idx + 1) % vipPalette.length;
      _vipC1.setHex(vipPalette[idx]);
      _vipC2.setHex(vipPalette[nextIdx]);
      _vipC1.lerp(_vipC2, phase - Math.floor(phase));
      vipCeilingPanelMat.color.copy(_vipC1);
      vipCeilingPanelMat.emissive.copy(_vipC1);
      vipMoodLight.color.copy(_vipC1);
    });

    // D-Shaped Curved Wave Balcony Terrace (Radius 5.2m with Open Rear-Left Stair Gateway!)
     const makeWaveWallTex = () => {
      const c = document.createElement('canvas'); c.width = 512; c.height = 192;
      const k = c.getContext('2d'); k.fillStyle = '#f5f0e6'; k.fillRect(0, 0, 512, 192);
      k.fillStyle = '#6b1426'; k.beginPath(); k.moveTo(0, 55); k.bezierCurveTo(180, 145, 340, 25, 512, 110);
      k.lineTo(512, 165); k.bezierCurveTo(330, 95, 170, 190, 0, 135); k.closePath(); k.fill();
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
    };

    const waveWallMat = new THREE.MeshStandardMaterial({ map: makeWaveWallTex(), roughness: 0.38 });
    cyl(g, -14.2, 0.42, -3.6, 5.2, 3.55, waveWallMat, 5.2, 36);
    cyl(g, -14.2, 3.97, -3.6, 5.05, 0.14, archGreyMat, 5.05, 36);
     // High-Metalness Polished 24K Gold Railing Material
    const railGoldMat = new THREE.MeshStandardMaterial({
      color: '#FFD700',
      emissive: '#78350f',
      emissiveIntensity: 0.25,
      metalness: 0.94,
      roughness: 0.16
    });

    // Top Balcony Perimeter Gold Railing + Flush Wall Return (Seals Front-Right Balcony Gap)
    const topRailPts = [];
    const topRailR = 5.08;
    const topRailStart = PI * 0.22;
    const topRailEnd = PI * 1.24;
    const wallJoinX = -14.2 + Math.cos(topRailStart) * topRailR;
    topRailPts.push(new THREE.Vector3(wallJoinX, 5.05, -0.15));
    cyl(g, wallJoinX, 4.02, -0.15, 0.05, 1.05, railGoldMat, 0.05, 10);
    for (let rIdx = 0; rIdx <= 36; rIdx++) {
      const ra = topRailStart + (rIdx / 36) * (topRailEnd - topRailStart);
      topRailPts.push(new THREE.Vector3(-14.2 + Math.cos(ra) * topRailR, 5.05, -3.6 + Math.sin(ra) * topRailR));
      if (rIdx % 3 === 0 || rIdx === 0) {
        cyl(g, -14.2 + Math.cos(ra) * topRailR, 4.02, -3.6 + Math.sin(ra) * topRailR, 0.045, 1.05, railGoldMat, 0.045, 10);
      }
    }
    const topRailGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(topRailPts), 48, 0.065, 10, false);
    g.add(new THREE.Mesh(topRailGeo, railGoldMat));

    // Wide, Gentle Radial-Tangent Spiral Staircase + Gold Spiral Handrail + Single Smooth Ramp Collider
    const vipStairPivot = new THREE.Group();
    vipStairPivot.name = 'VIPTerraceCurvedStairs';
    vipStairPivot.position.set(-14.2, 0.42, -3.6);

    const stairCfg = {
      terraceRadius: 5.20,
      wallClearance: 0.28,
      stepWidth: 2.20,
      stepDepth: 0.88,
      stepCount: 16,
      totalRise: 3.55,
      startAngle: PI * 0.68,
      endAngle: PI * 1.32
    };

    const innerR = stairCfg.terraceRadius + stairCfg.wallClearance;
    const outerR = innerR + stairCfg.stepWidth;
    const orbitR = (innerR + outerR) * 0.5;
    const stepH = stairCfg.totalRise / stairCfg.stepCount;
    const railPts = [];

    for (let i = 0; i < stairCfg.stepCount; i++) {
      const t = (i + 0.5) / stairCfg.stepCount;
      const theta = stairCfg.startAngle + t * (stairCfg.endAngle - stairCfg.startAngle);
      const sx = Math.cos(theta) * orbitR;
      const sz = Math.sin(theta) * orbitR;
      const colH = (i + 1) * stepH;

      const stepMesh = put(
        new THREE.BoxGeometry(stairCfg.stepWidth, colH, stairCfg.stepDepth),
        creamTileMat,
        sx,
        colH * 0.5,
        sz,
        vipStairPivot
      );
      stepMesh.rotation.y = -theta;

      const rx = Math.cos(theta) * (outerR - 0.10);
      const rz = Math.sin(theta) * (outerR - 0.10);
      railPts.push(new THREE.Vector3(rx, colH + 0.96, rz));
      if (i % 2 === 0 || i === stairCfg.stepCount - 1) {
        cyl(vipStairPivot, rx, colH - 0.05, rz, 0.04, 1.02, railGoldMat, 0.04, 10);
      }
    }

    const spiralRailMesh = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts), 48, 0.06, 10, false),
      railGoldMat
    );
    vipStairPivot.add(spiralRailMesh);

    // Solid Full-Height Enclosed Top Landing Bridge (Closes Hollow Underside) + Wrap-Around Gold Guardrail
    const bridgeStartR = stairCfg.terraceRadius - 0.35;
    const bridgeEndR = outerR;
    const bridgeMidR = (bridgeStartR + bridgeEndR) * 0.5;
    const bridgeLen = bridgeEndR - bridgeStartR;
    const bridgeAngle = stairCfg.endAngle + 0.09;
    const bridgeMesh = put(
      new THREE.BoxGeometry(bridgeLen, stairCfg.totalRise, 2.25),
      creamTileMat,
      Math.cos(bridgeAngle) * bridgeMidR,
      stairCfg.totalRise * 0.5,
      Math.sin(bridgeAngle) * bridgeMidR,
      vipStairPivot
    );
    bridgeMesh.rotation.y = -bridgeAngle;

    const endCapAngle = stairCfg.endAngle + 0.21;
    const bridgeGuardPts = [
      railPts[railPts.length - 1],
      new THREE.Vector3(Math.cos(endCapAngle) * (outerR - 0.10), stairCfg.totalRise + 0.96, Math.sin(endCapAngle) * (outerR - 0.10)),
      new THREE.Vector3(Math.cos(endCapAngle) * (stairCfg.terraceRadius - 0.10), stairCfg.totalRise + 0.96, Math.sin(endCapAngle) * (stairCfg.terraceRadius - 0.10))
    ];
    cyl(vipStairPivot, bridgeGuardPts[1].x, stairCfg.totalRise - 0.05, bridgeGuardPts[1].z, 0.04, 1.02, railGoldMat, 0.04, 10);
    cyl(vipStairPivot, bridgeGuardPts[2].x, stairCfg.totalRise - 0.05, bridgeGuardPts[2].z, 0.04, 1.02, railGoldMat, 0.04, 10);
    vipStairPivot.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bridgeGuardPts), 16, 0.06, 10, false), railGoldMat));

    // Ultra-Dense Invisible Perimeter Safety Walls (Every 0.25m, 1.05m Radius — Zero Walking/Falling Off Any Step or Ledge!)
    const safetySegments = [];
    const pushWorldBarrier = (lx, lz, radius = 1.05) => {
      const wp = new THREE.Vector3(lx, 0, lz);
      g.localToWorld(wp);
      safetySegments.push({ x: wp.x, z: wp.z, r: radius });
    };

    for (let s = 0; s <= 72; s++) {
      const am = stairCfg.startAngle + (s / 72) * (endCapAngle - stairCfg.startAngle);
      pushWorldBarrier(-14.2 + Math.cos(am) * (outerR + 0.15), -3.6 + Math.sin(am) * (outerR + 0.15), 1.05);
    }
    for (let er = stairCfg.terraceRadius - 1.2; er <= outerR + 0.25; er += 0.25) {
      pushWorldBarrier(-14.2 + Math.cos(endCapAngle) * er, -3.6 + Math.sin(endCapAngle) * er, 1.05);
    }
    for (let b = 0; b <= 76; b++) {
      const ba = topRailStart + (b / 76) * (topRailEnd - topRailStart);
      pushWorldBarrier(-14.2 + Math.cos(ba) * (topRailR + 0.12), -3.6 + Math.sin(ba) * (topRailR + 0.12), 1.05);
    }
    for (let tz = -3.6 + Math.sin(topRailStart) * topRailR; tz <= -0.15; tz += 0.25) {
      pushWorldBarrier(wallJoinX, tz, 1.05);
    }

    g.add(vipStairPivot);
    window.vipTerraceStairs = vipStairPivot;
    window.vipTerraceSafetyBarriers = safetySegments;

    // Single Continuous Invisible Smooth Inclined Curved Ramp Mesh Flush With Step Top Edges
    const rampMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const segs = 40, verts = [], indices = [];
    const rInner = innerR - 0.35, rOuter = outerR + 0.35;
    const aStart = stairCfg.startAngle - 0.10, aEnd = stairCfg.endAngle + 0.16;

    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = aStart + t * (aEnd - aStart);
      const y = t * stairCfg.totalRise;
      verts.push(Math.cos(a) * rInner, y, Math.sin(a) * rInner);
      verts.push(Math.cos(a) * rOuter, y, Math.sin(a) * rOuter);
      if (i < segs) {
        const b = i * 2;
        indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    const smoothRampGeo = new THREE.BufferGeometry();
    smoothRampGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    smoothRampGeo.setIndex(indices);
    smoothRampGeo.computeVertexNormals();

    const singleInvisibleRamp = new THREE.Mesh(smoothRampGeo, rampMat);
    singleInvisibleRamp.name = 'VIPSingleInclinedRampCollider';
    vipStairPivot.add(singleInvisibleRamp);

    const solidBalconyCollider = cyl(g, -14.2, 3.97, -3.6, 5.45, 0.16, rampMat, 5.45, 36);
    const solidLandingCollider = bx(g, -14.8, 3.97, -4.5, 3.6, 0.16, 7.2, rampMat);
    const solidBridgeCollider  = bx(vipStairPivot, Math.cos(bridgeAngle) * bridgeMidR, stairCfg.totalRise - 0.14, Math.sin(bridgeAngle) * bridgeMidR, bridgeLen + 0.6, 0.28, 2.6, rampMat);
    solidBridgeCollider.rotation.y = -bridgeAngle;

    scene.updateMatrixWorld(true);
    window.vipSingleRampSurfaces = [singleInvisibleRamp, solidBridgeCollider, solidBalconyCollider, solidLandingCollider];

    // 4. Wide-Open Proscenium Stage, Blonde Wood Deck, Walkable Dual-Side Stairs & Step Lights
    bx(g, 5.2, 0.44, -4.6, 20.4, 1.25, 8.8, archGreyMat);
    bx(g, 5.2, 1.69, -4.6, 19.8, 0.16, 8.2, blondeDeckMat);
    // Flush Gold-Railed Chocolate-Brown Platform + Sealed Velvet-Rope VIP Stage Stairs at (4, 20)
    const platGrp = grp(4, 20, -1.5);
    const rightPlatY = 2.14;
    const rightPlatMesh = bx(platGrp, -1.4, 0.12, -0.4, 6.4, rightPlatY - 0.12, 4.0, blondeDeckMat);

    // Platform Perimeter Gold Railings (Open at Front-Right z = 1.50 where the new steps attach!)
    const platRailPts = [
      new THREE.Vector3(1.70, rightPlatY + 0.96, -2.30),
      new THREE.Vector3(1.70, rightPlatY + 0.96, 1.50),
      new THREE.Vector3(-1.35, rightPlatY + 0.96, 1.50)
    ];
    platRailPts.forEach((pt) => cyl(platGrp, pt.x, rightPlatY - 0.04, pt.z, 0.045, 1.02, railGoldMat, 0.045, 10));
    platGrp.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(platRailPts), 16, 0.06, 10, false), railGoldMat));

    // 6 Chocolate-Brown Steps Descending From Platform (x: -4.40 to -1.55, z: 1.50 -> 4.50)
    const stepCount = 6, stepRun = 0.50, totalStepRise = rightPlatY - 0.12;
    const stepRise = totalStepRise / stepCount;
    for (let st = 0; st < stepCount; st++) {
      const h = totalStepRise - st * stepRise;
      const sz = 1.75 + st * stepRun;
      bx(platGrp, -2.95, 0.12, sz, 2.9, h, stepRun + 0.04, blondeDeckMat);
    }

    // Sloped 24K Gold Handrails Along Both Sides of the Steps
    [-4.32, -1.58].forEach((rx) => {
      const topPostY = rightPlatY;
      const botPostY = 0.12 + stepRise;
      cyl(platGrp, rx, topPostY - 0.04, 1.65, 0.045, 1.02, railGoldMat, 0.045, 10);
      cyl(platGrp, rx, botPostY - 0.04, 4.35, 0.045, 1.02, railGoldMat, 0.045, 10);
      const stairRailPts = [
        new THREE.Vector3(rx, topPostY + 0.96, 1.65),
        new THREE.Vector3(rx, botPostY + 0.96, 4.35)
      ];
      platGrp.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(stairRailPts), 10, 0.055, 10, false), railGoldMat));
    });

    // Gold Stanchions & Draped Crimson Velvet Rope Sealing Off the Bottom of the Steps
    [-4.22, -2.95, -1.68].forEach((sx) => {
      cyl(platGrp, sx, 0.12, 4.75, 0.18, 0.06, railGoldMat, 0.15, 14);
      cyl(platGrp, sx, 0.18, 4.75, 0.035, 0.96, railGoldMat, 0.035, 10);
      put(new THREE.SphereGeometry(0.075, 12, 12), railGoldMat, sx, 1.18, 4.75, platGrp);
    });
    const velvetRopeMat = mx('#881337', { roughness: 0.45, metalness: 0.12 });
    [[-4.22, -2.95], [-2.95, -1.68]].forEach(([x0, x1]) => {
      const ropePts = [
        new THREE.Vector3(x0, 1.04, 4.75),
        new THREE.Vector3((x0 + x1) * 0.5, 0.84, 4.75),
        new THREE.Vector3(x1, 1.04, 4.75)
      ];
      platGrp.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ropePts), 14, 0.04, 8, false), velvetRopeMat));
    });

    scene.updateMatrixWorld(true);
    if (window.vipSingleRampSurfaces) window.vipSingleRampSurfaces.push(rightPlatMesh);
    if (window.vipTerraceSafetyBarriers) {
      const pushPlatBarrier = (lx, lz) => {
        const wp = new THREE.Vector3(lx, 0, lz);
        platGrp.localToWorld(wp);
        window.vipTerraceSafetyBarriers.push({ x: wp.x, z: wp.z, r: 0.85 });
      };
      // Platform perimeter barriers + step side rail barriers + sealed velvet-rope entrance barrier
      for (let rz = -2.30; rz <= 1.50; rz += 0.28) pushPlatBarrier(1.75, rz);
      for (let rx = -1.35; rx <= 1.75; rx += 0.28) pushPlatBarrier(rx, 1.55);
      for (let rz = 1.65; rz <= 4.75; rz += 0.28) {
        pushPlatBarrier(-4.35, rz);
        pushPlatBarrier(-1.55, rz);
      }
      for (let rx = -4.35; rx <= -1.55; rx += 0.28) pushPlatBarrier(rx, 4.75);
    }

    for (let lx = -0.6; lx <= 13.8; lx += 1.6) cyl(g, lx, 0.52, -0.12, 0.15, 0.06, stepLight, 0.15, 12).rotation.x = HP;
    [1.2, 9.6].forEach((mxPos) => { put(new THREE.BoxGeometry(0.95, 0.42, 0.68), darkTrimMat, mxPos, 1.98, -0.9, g).rotation.x = 0.35; });

    // Open Proscenium Canopy & Two Heavy Outward-Angled Blonde-Wood Pillars (High 11.4m Clearance)
    bx(g, 5.6, 11.4, -2.4, 20.6, 0.52, 4.2, warmTimberMat);
    put(new THREE.BoxGeometry(1.02, 9.8, 1.02), warmTimberMat, -2.6, 6.5, -0.85, g).rotation.z = 0.10;
    put(new THREE.BoxGeometry(1.02, 9.9, 1.02), warmTimberMat, 13.6, 6.5, -0.85, g).rotation.z = -0.16;

    // 5. Backstage Light-Aqua Acoustic Paneling, Pleated Curtains, 3 High Lighting Trusses & Line-Array Speakers
    bx(g, 5.4, 1.85, -8.8, 18.2, 9.2, 0.22, aquaBackMat);
    for (let cx = -3.2; cx <= 13.8; cx += 0.95) cyl(g, cx, 1.85, -8.55, 0.28, 9.1, aquaCurtainMat, 0.28, 12);
    [-2.4, -4.8, -7.2].forEach((tz) => {
      bx(g, 5.4, 10.6, tz, 17.2, 0.28, 0.28, darkTrimMat);
      for (let sx = -2.4; sx <= 13.0; sx += 1.54) {
        cyl(g, sx, 10.22, tz, 0.13, 0.28, darkTrimMat, 0.17, 10);
        cyl(g, sx, 10.18, tz, 0.10, 0.04, stepLight, 0.10, 10);
      }
    });
    [-3.4, 14.0].forEach((spx) => { for (let spY = 3.8; spY <= 8.2; spY += 0.58) bx(g, spx, spY, -2.5, 0.72, 0.46, 0.78, darkTrimMat); });
    plaq('🎷 CHUCK BROWN PLAZA • LIVE GO-GO STAGE', '#FBBF24', '#0f172a', 16.5, 0.95, 5.4, 13.6, 0.65, 0, g);

    // Amphitheater Individual Bucket Seating Facing Chuck Brown Stage (Black, White, Gold, Burgundy & Cyan)
    const isNearAnyPathOrBikeLane = (px, pz) => {
      if (Math.abs(px) < 7.2 || Math.abs(pz) < 7.2) return true;
      for (const ang of [PI / 4, -PI / 4]) {
        const perp = px * Math.cos(ang) - pz * Math.sin(ang);
        if (perp > -6.5 && perp < 8.6) return true;
      }
      return false;
    };

    const crimsonVelvet = mx('#881337', { roughness: 0.45, metalness: 0.1 });
    const musicalSlatMats = ['#65a30d', '#0284c7', '#7c3aed', '#ea580c', '#dc2626'].map((c) => mx(c, { roughness: 0.35 }));
    const noteWhite = mx('#f8fafc', { roughness: 0.25, metalness: 0.2 });

    const buildMusicalBench = (slatMat, width = 2.6) => {
      const b = new THREE.Group();
      // 24K Gold Arched Legs
      [-width * 0.42, width * 0.42].forEach((lx) => {
        const legF = put(new THREE.CylinderGeometry(0.055, 0.055, 0.52, 8), L.bronze, lx, 0.25, 0.24, b);
        legF.rotation.x = -0.22;
        const legB = put(new THREE.CylinderGeometry(0.055, 0.055, 0.88, 8), L.bronze, lx, 0.42, -0.22, b);
        legB.rotation.x = 0.18;
      });
      // Varied-Color Seat & Back Slats
      [-0.14, 0.04, 0.22].forEach((sz) => bx(b, 0, 0.44, sz, width, 0.05, 0.13, slatMat));
      [0.58, 0.72, 0.86].forEach((sy, idx) => {
        const sl = put(new THREE.BoxGeometry(width, 0.09, 0.045), slatMat, 0, sy, -0.22 - idx * 0.025, b);
        sl.rotation.x = -0.18;
      });
      // White Musical Notes & Treble Clef Along Backrest
      [-0.75, -0.25, 0.25, 0.75].forEach((nx, ni) => {
        cyl(b, nx, 0.64, -0.21, 0.09, 0.04, noteWhite, 0.09, 12).rotation.x = HP;
        bx(b, nx + 0.06, 0.66, -0.21, 0.04, 0.38, 0.04, noteWhite);
        if (ni % 2 === 0) bx(b, nx + 0.22, 0.98, -0.21, 0.34, 0.06, 0.04, noteWhite);
      });
      return b;
    };

    window.plazaSeats = [];
    const brightGoldMat = mx('#FFD700', { roughness: 0.22, metalness: 0.85, emissive: '#78350f', emissiveIntensity: 0.35 });
    // High-Resolution Procedural PBR Velvet & Gilded Gold Maps for Royal Baroque Thrones
    const makeBaroqueVelvetMat = () => {
      const c = document.createElement('canvas');
      c.width = 256; c.height = 256;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#6b081d';
      ctx.fillRect(0, 0, 256, 256);
      // Directional velvet nap micro-fibers + soft diamond crease AO
      for (let i = 0; i < 1800; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(165, 18, 48, 0.16)' : 'rgba(38, 2, 10, 0.18)';
        ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 6);
      }
      ctx.strokeStyle = 'rgba(28, 2, 8, 0.55)';
      ctx.lineWidth = 3;
      for (let gx = -256; gx < 512; gx += 64) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx + 256, 256); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(gx + 256, 0); ctx.lineTo(gx, 256); ctx.stroke();
      }
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      return new THREE.MeshPhysicalMaterial({
        map: tex, bumpMap: tex, bumpScale: 0.018,
        color: '#8f0d28', roughness: 0.68, metalness: 0.04,
        sheen: 1.0, sheenRoughness: 0.38, sheenColor: new THREE.Color('#ff4d6d')
      });
    };
    const baroqueVelvetMat = makeBaroqueVelvetMat();
    const baroqueGoldMat = new THREE.MeshPhysicalMaterial({
      color: '#f5c842', emissive: '#5c3c04', emissiveIntensity: 0.22,
      roughness: 0.22, metalness: 0.92, clearcoat: 0.65, clearcoatRoughness: 0.18
    });
    const crystalButtonMat = new THREE.MeshPhysicalMaterial({
      color: '#ffffff', emissive: '#bae6fd', emissiveIntensity: 0.35,
      roughness: 0.06, metalness: 0.15, clearcoat: 1.0
    });

      const buildArchedBackGeo = (w, straightH, archR, depth) => {
      const hw = w * 0.5;
      const shape = new THREE.Shape();
      shape.moveTo(-hw, 0);
      shape.lineTo(hw, 0);
      shape.lineTo(hw, straightH);
      shape.absarc(0, straightH, archR, 0, PI, false);
      shape.lineTo(-hw, 0);
      return new THREE.ExtrudeGeometry(shape, {
        depth, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: 0.022, bevelThickness: 0.022, curveSegments: 28
      });
    };

    const buildVipThrone = () => {
      const seatObj = new THREE.Group();

      // 6 Sculpted Cabriole Legs with S-Curve Knees & Rolled Scroll Feet
      [[-0.86, 0.26], [0, 0.27], [0.86, 0.26], [-0.86, -0.26], [0, -0.27], [0.86, -0.26]].forEach(([lx, lz]) => {
        const leg = new THREE.Group();
        leg.position.set(lx, 0, lz);
        const sSign = lz > 0 ? 1 : -1;
        put(new THREE.TorusGeometry(0.052, 0.024, 10, 18), baroqueGoldMat, 0, 0.052, sSign * 0.028, leg).rotation.y = HP;
        const lower = put(new THREE.CylinderGeometry(0.046, 0.032, 0.18, 14), baroqueGoldMat, 0, 0.14, sSign * 0.01, leg);
        lower.rotation.x = -sSign * 0.20;
        const upper = put(new THREE.CylinderGeometry(0.072, 0.046, 0.20, 14), baroqueGoldMat, 0, 0.28, sSign * 0.022, leg);
        upper.rotation.x = sSign * 0.22;
        put(new THREE.SphereGeometry(0.068, 14, 12), baroqueGoldMat, 0, 0.34, sSign * 0.035, leg);
        seatObj.add(leg);
      });

      // Scalloped Rococo Lower Apron + Center Medallion (Flush With Cushion Base)
      bx(seatObj, 0, 0.38, 0, 1.90, 0.11, 0.66, baroqueGoldMat);
      [-0.60, 0, 0.60].forEach((sx, si) => {
        const sc = put(new THREE.TorusGeometry(si === 1 ? 0.15 : 0.11, 0.026, 10, 20, PI), baroqueGoldMat, sx, 0.34, 0.33, seatObj);
        sc.rotation.z = PI;
      });

      // Solid Plush Crimson Velvet Seat Cushion + Bolster Rolls + Stud Trim
      bx(seatObj, 0, 0.48, 0.01, 1.88, 0.16, 0.62, baroqueVelvetMat);
      const frontRoll = put(new THREE.CylinderGeometry(0.076, 0.076, 1.88, 20), baroqueVelvetMat, 0, 0.48, 0.32, seatObj);
      frontRoll.rotation.z = HP;
      [-0.93, 0.93].forEach((ex) => {
        const sideRoll = put(new THREE.CylinderGeometry(0.076, 0.076, 0.62, 16), baroqueVelvetMat, ex, 0.48, 0.01, seatObj);
        sideRoll.rotation.x = HP;
      });
      for (let stX = -0.88; stX <= 0.88; stX += 0.075) {
        put(new THREE.SphereGeometry(0.014, 8, 8), baroqueGoldMat, stX, 0.42, 0.355, seatObj);
      }

      // Triple-Crested Extruded Rounded-Arch Baroque Backrest (Anchored Flush at y = 0.44!)
      const panels = [
        { x: -0.58, w: 0.56, straightH: 0.66, archR: 0.28 },
        { x: 0.00,  w: 0.66, straightH: 0.88, archR: 0.33 },
        { x: 0.58,  w: 0.56, straightH: 0.66, archR: 0.28 }
      ];

      panels.forEach((p, idx) => {
        // Solid Extruded Gilded Arch Frame (Starts at y = 0.44 inside the seat cushion—zero gap!)
        put(buildArchedBackGeo(p.w + 0.09, p.straightH, p.archR + 0.045, 0.10), baroqueGoldMat, p.x, 0.44, -0.30, seatObj);

        // Solid Extruded Crimson Velvet Rounded-Arch Cushion
        put(buildArchedBackGeo(p.w - 0.03, p.straightH, p.archR - 0.015, 0.07), baroqueVelvetMat, p.x, 0.45, -0.22, seatObj);

        // Ornate Rococo Crest Medallion & Acanthus Leaf Scrolls Along the Curved Arch
        const archCenterY = 0.44 + p.straightH;
        const crestTopY = archCenterY + p.archR + 0.08;
        put(new THREE.TorusGeometry(idx === 1 ? 0.10 : 0.075, 0.024, 10, 22), baroqueGoldMat, p.x, crestTopY, -0.24, seatObj);
        [-1, 1].forEach((dir) => {
          const sc = put(new THREE.TorusGeometry(0.08, 0.022, 10, 18, PI * 1.4), baroqueGoldMat, p.x + dir * (p.archR * 0.72), archCenterY + p.archR * 0.66, -0.23, seatObj);
          sc.rotation.z = dir > 0 ? -0.55 : 2.15;
          if ((idx === 0 && dir === -1) || (idx === 2 && dir === 1)) {
            [0.64, 0.88, 1.12].forEach((fy) => {
              const wing = put(new THREE.TorusGeometry(0.072, 0.022, 10, 16, PI * 1.4), baroqueGoldMat, p.x + dir * (p.w * 0.5 + 0.06), fy, -0.24, seatObj);
              wing.rotation.z = dir > 0 ? -0.45 : 2.15;
            });
          }
        });

        // Continuous Gold Stud Trim Along Straight Sides & Semicircular Arch Seam
        const halfW = (p.w - 0.015) * 0.5;
        for (let sy = 0.54; sy <= archCenterY; sy += 0.085) {
          put(new THREE.SphereGeometry(0.014, 8, 8), baroqueGoldMat, p.x - halfW, sy, -0.145, seatObj);
          put(new THREE.SphereGeometry(0.014, 8, 8), baroqueGoldMat, p.x + halfW, sy, -0.145, seatObj);
        }
        for (let a = 0; a <= PI; a += PI / 10) {
          put(new THREE.SphereGeometry(0.014, 8, 8), baroqueGoldMat, p.x + Math.cos(a) * (p.archR - 0.005), archCenterY + Math.sin(a) * (p.archR - 0.005), -0.145, seatObj);
        }

        // Deeply Recessed Diamond Tufting & Inset Crystal Buttons
        const rowsY = idx === 1 ? [0.64, 0.88, 1.12, 1.34] : [0.64, 0.86, 1.08];
        rowsY.forEach((ty, rIdx) => {
          const colsX = rIdx % 2 === 0 ? [-0.13, 0.13] : [-0.19, 0, 0.19];
          colsX.forEach((tx) => {
            if (Math.abs(tx) > halfW - 0.07) return;
            put(new THREE.OctahedronGeometry(0.019, 0), crystalButtonMat, p.x + tx, ty, -0.135, seatObj);
          });
        });
      });

      seatObj.scale.setScalar(1.04);
      return seatObj;
    };

    const buildMusicalBleacher = (bxPos, bzPos, rotY, totalW = 7.6) => {
      const bl = new THREE.Group();
      bl.position.set(bxPos, 0.12, bzPos);
      bl.rotation.y = rotY;
      const rows = 4, rowStepZ = 1.25, rowStepY = 0.45, numTrusses = 6;

      for (let t = 0; t < numTrusses; t++) {
        const tx = -totalW / 2 + (t / (numTrusses - 1)) * totalW;
        bx(bl, tx, 0.04, -(rows - 1) * rowStepZ * 0.5, 0.12, 0.08, rows * rowStepZ + 0.6, brightGoldMat);
        for (let r = 0; r < rows; r++) {
          const rz = -r * rowStepZ, ry = r * rowStepY;
          cyl(bl, tx, 0, rz - 0.18, 0.055, ry + 0.46, brightGoldMat, 0.055, 8);
          cyl(bl, tx, 0, rz + 0.22, 0.05, ry + 0.42, brightGoldMat, 0.05, 8);
          if (r > 0) {
            const brace = put(new THREE.CylinderGeometry(0.035, 0.035, 1.35, 6), brightGoldMat, tx, ry * 0.5 + 0.15, rz + rowStepZ * 0.5, bl);
            brace.rotation.x = 0.95;
          }
        }
      }

      const segCount = 5, segW = totalW / segCount;
      for (let r = 0; r < rows; r++) {
        const rz = -r * rowStepZ, ry = r * rowStepY;
        bx(bl, 0, ry + 0.18, rz + 0.36, totalW + 0.2, 0.06, 0.34, brightGoldMat);
        for (let s = 0; s < segCount; s++) {
          const sx = -totalW / 2 + segW * (s + 0.5);
          const slatMat = musicalSlatMats[(r + s) % musicalSlatMats.length];
          [-0.14, 0.04, 0.22].forEach((sz) => bx(bl, sx, ry + 0.44, rz + sz, segW - 0.03, 0.05, 0.13, slatMat));
          [0.58, 0.72, 0.86].forEach((sy, idx) => {
            const sl = put(new THREE.BoxGeometry(segW - 0.03, 0.09, 0.045), slatMat, sx, ry + sy, rz - 0.22 - idx * 0.025, bl);
            sl.rotation.x = -0.18;
          });
          [-segW * 0.26, segW * 0.26].forEach((nx, ni) => {
            cyl(bl, sx + nx, ry + 0.64, rz - 0.21, 0.085, 0.04, noteWhite, 0.085, 10).rotation.x = HP;
            bx(bl, sx + nx + 0.055, ry + 0.66, rz - 0.21, 0.04, 0.36, 0.04, noteWhite);
            if ((s + ni) % 2 === 0) bx(bl, sx + nx + 0.20, ry + 0.96, rz - 0.21, 0.32, 0.055, 0.04, noteWhite);
          });
        }
        const localPt = new THREE.Vector3(0, ry + 0.56, rz);
        bl.localToWorld(localPt);
        window.plazaSeats.push({ x: localPt.x, y: localPt.y, z: localPt.z, isVip: false });
      }
      g.add(bl);
    };

        // 1. Front-Plaza VIP Wing Seating (-X Side, Backs to Casino, Facing Stage): 2 Columns x 6 Rows Left + 2 Columns x 6 Rows Right
    [
      { zCols: [-17.4, -14.2] },
      { zCols: [14.2, 17.4] }
    ].forEach((wing) => {
      for (let r = 0; r < 6; r++) {
        const rowX = -9.5 - r * 3.45;
        wing.zCols.forEach((seatZ) => {
          const vip = buildVipThrone();
          vip.position.set(rowX, 0.13, seatZ);
          vip.lookAt(0, 0.13, seatZ * 0.35);
          scene.add(vip);
          window.plazaSeats.push({ x: rowX, y: 0.65, z: seatZ, isVip: true });
        });
      }
    });

    // 1B. 4 Luxury Glass VIP Concert Pods Spaced Evenly Down the Center Plaza Aisle Facing the Stage!
    const podMetalMat   = mx('#1e242d', { roughness: 0.28, metalness: 0.78 });
    const podTrimMat    = mx('#333c4a', { roughness: 0.24, metalness: 0.82 });
    const podFloorMat   = mx('#2a303c', { roughness: 0.42, metalness: 0.35 });
    const podCeilingMat = mx('#3a414e', { roughness: 0.55, metalness: 0.30 });
    const podGlassMat   = new THREE.MeshPhysicalMaterial({
      color: '#8fb8cc', metalness: 0.05, roughness: 0.08, transparent: true, opacity: 0.24,
      reflectivity: 0.85, clearcoat: 1.0, side: THREE.DoubleSide, depthWrite: false
    });
    const podCyanNeon    = new THREE.MeshBasicMaterial({ color: '#22e5ff' });
    const podMagentaNeon = new THREE.MeshBasicMaterial({ color: '#e85dff' });
    const podWarmNeon    = new THREE.MeshBasicMaterial({ color: '#ffd29d' });

    const makeRoundedShape = (w, d, r) => {
      const hw = w / 2, hd = d / 2, cr = Math.min(r, hw * 0.9, hd * 0.9);
      const s = new THREE.Shape();
      s.moveTo(-hw + cr, -hd); s.lineTo(hw - cr, -hd); s.quadraticCurveTo(hw, -hd, hw, -hd + cr);
      s.lineTo(hw, hd - cr); s.quadraticCurveTo(hw, hd, hw - cr, hd);
      s.lineTo(-hw + cr, hd); s.quadraticCurveTo(-hw, hd, -hw, hd - cr);
      s.lineTo(-hw, -hd + cr); s.quadraticCurveTo(-hw, -hd, -hw + cr, -hd);
      return s;
    };

    const makeRoundedTube = (w, d, r, tr, mat) => {
      const pts = [], hw = w / 2 - r, hd = d / 2 - r;
      [
        { cx: hw, cz: hd, a0: 0 }, { cx: -hw, cz: hd, a0: HP },
        { cx: -hw, cz: -hd, a0: PI }, { cx: hw, cz: -hd, a0: PI * 1.5 }
      ].forEach((c) => {
        for (let i = 0; i <= 10; i++) {
          const a = c.a0 + (i / 10) * HP;
          pts.push(new THREE.Vector3(c.cx + Math.cos(a) * r, 0, c.cz + Math.sin(a) * r));
        }
      });
      return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 96, tr, 8, true), mat);
    };

    const buildVipConcertPod = (px, pz) => {
      const pod = new THREE.Group();
      pod.position.set(px, 0.13, pz);
      pod.rotation.y = HP; // Front (+Z local) faces +X straight toward Chuck Brown Stage!

      const PW = 4.6, PD = 3.2, PH = 2.65, CR = 0.55;

      // Base Plinth + Interior Floor + Roof Slab + Ceiling
      const baseGeo = new THREE.ExtrudeGeometry(makeRoundedShape(PW + 0.12, PD + 0.12, CR + 0.04), {
        depth: 0.16, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3
      });
      baseGeo.rotateX(HP);
      const baseMesh = new THREE.Mesh(baseGeo, podMetalMat);
      baseMesh.position.y = 0.18;
      pod.add(baseMesh);

      const floorGeo = new THREE.ShapeGeometry(makeRoundedShape(PW - 0.14, PD - 0.14, CR - 0.05), 14);
      floorGeo.rotateX(-HP);
      const innerFloorMesh = new THREE.Mesh(floorGeo, podFloorMat);
      innerFloorMesh.position.y = 0.19;
      pod.add(innerFloorMesh);

      const roofGeo = new THREE.ExtrudeGeometry(makeRoundedShape(PW + 0.16, PD + 0.16, CR + 0.06), {
        depth: 0.18, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3
      });
      roofGeo.rotateX(HP);
      const roofMesh = new THREE.Mesh(roofGeo, podMetalMat);
      roofMesh.position.y = PH + 0.18;
      pod.add(roofMesh);

      const ceilGeo = floorGeo.clone();
      ceilGeo.rotateX(PI);
      const ceilMesh = new THREE.Mesh(ceilGeo, podCeilingMat);
      ceilMesh.position.y = PH - 0.01;
      pod.add(ceilMesh);

      // 4 Corner Structural Posts
      [[-PW / 2 + 0.06, -PD / 2 + 0.06], [PW / 2 - 0.06, -PD / 2 + 0.06], [-PW / 2 + 0.06, PD / 2 - 0.06], [PW / 2 - 0.06, PD / 2 - 0.06]].forEach(([cx, cz]) => {
        cyl(pod, cx, 0.18, cz, 0.055, PH - 0.04, podTrimMat, 0.055, 12);
      });

      // Tinted Glass Enclosure Shell
      const outerWall = makeRoundedShape(PW - 0.04, PD - 0.04, CR - 0.01);
      outerWall.holes.push(makeRoundedShape(PW - 0.12, PD - 0.12, CR - 0.04));
      const wallGeo = new THREE.ExtrudeGeometry(outerWall, { depth: PH - 0.06, bevelEnabled: false, curveSegments: 16 });
      wallGeo.rotateX(-HP);
      const glassShell = new THREE.Mesh(wallGeo, podGlassMat);
      glassShell.position.y = 0.21;
      pod.add(glassShell);

      // Neon Perimeter Rings (Top Cyan Halo + Floor Magenta Cove + Warm Ceiling Strip)
      const topCyanRing = makeRoundedTube(PW + 0.14, PD + 0.14, CR + 0.05, 0.018, podCyanNeon);
      topCyanRing.position.y = PH + 0.06;
      pod.add(topCyanRing);
      const floorMagRing = makeRoundedTube(PW - 0.24, PD - 0.24, CR - 0.08, 0.014, podMagentaNeon);
      floorMagRing.position.y = 0.205;
      pod.add(floorMagRing);
      const ceilWarmRing = makeRoundedTube(PW - 0.36, PD - 0.36, CR - 0.10, 0.014, podWarmNeon);
      ceilWarmRing.position.y = PH - 0.03;
      pod.add(ceilWarmRing);

      // Side Glass Entry Door Frame (+X Local Side) + Decked Entry Ramp + Handrail + Bollard
      bx(pod, PW / 2 - 0.02, 0.19, -0.21, 0.12, PH - 0.04, 0.09, podTrimMat);
      bx(pod, PW / 2 - 0.02, 0.19, 0.91,  0.12, PH - 0.04, 0.09, podTrimMat);
      bx(pod, PW / 2 - 0.02, 2.36, 0.35,  0.12, 0.10, 1.22, podTrimMat);
      bx(pod, PW / 2 + 0.03, 1.24, 0.67,  0.024, 0.42, 0.024, L.steel); // Door Handle

      // Decked Entry Ramp + Cyan Edge Trim + Side Rail + Bollard Light
      const rampDeck = put(new THREE.BoxGeometry(1.15, 0.12, 1.18), podMetalMat, PW / 2 + 0.56, 0.11, 0.35, pod);
      rampDeck.rotation.z = -0.10;
      bx(pod, PW / 2 + 0.56, 0.11, 0.95, 1.15, 0.03, 0.03, podCyanNeon);
      bx(pod, PW / 2 + 0.56, 0.11, -0.25, 1.15, 0.03, 0.03, podCyanNeon);
      bx(pod, PW / 2 + 1.13, 0.06, 0.35, 0.03, 0.03, 1.18, podCyanNeon);
      // Ramp Handrail (-Z side of ramp) & Bollard (+Z side)
      cyl(pod, PW / 2 + 0.18, 0.14, -0.20, 0.022, 0.86, L.steel, 0.022, 8);
      cyl(pod, PW / 2 + 1.02, 0.06, -0.20, 0.022, 0.86, L.steel, 0.022, 8);
      bx(pod, PW / 2 + 0.60, 0.96, -0.20, 0.88, 0.035, 0.035, L.steel);
      cyl(pod, PW / 2 + 1.04, 0.0, 1.02, 0.065, 0.88, podMetalMat, 0.065, 12);
      cyl(pod, PW / 2 + 1.04, 0.68, 1.02, 0.068, 0.10, podCyanNeon, 0.068, 12);

      // Curved Stage-Facing Bar Counter (+Z Local) + Cyan Counter Rim + 4 Swivel Barstools + Tablets
      const barCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.55, 0, 0.35),
        new THREE.Vector3(-0.55, 0, 0.78),
        new THREE.Vector3(0.55,  0, 0.78),
        new THREE.Vector3(1.55,  0, 0.35)
      ]);
      const barTop = new THREE.Mesh(new THREE.TubeGeometry(barCurve, 28, 0.24, 10, false), podTrimMat);
      barTop.scale.set(1, 0.22, 1); barTop.position.y = 1.18;
      pod.add(barTop);
      const barBody = new THREE.Mesh(new THREE.TubeGeometry(barCurve, 28, 0.20, 8, false), podMetalMat);
      barBody.scale.set(1, 2.4, 1); barBody.position.y = 0.68;
      pod.add(barBody);
      const barNeon = new THREE.Mesh(new THREE.TubeGeometry(barCurve, 28, 0.016, 8, false), podCyanNeon);
      barNeon.position.set(0, 1.18, 0.22);
      pod.add(barNeon);

      // 4 Swivel Barstools Behind Curved Bar Facing Stage + Glowing Menu Tablets on Counter
      [-1.15, -0.38, 0.38, 1.15].forEach((sx, si) => {
        const sz = si === 1 || si === 2 ? 0.22 : -0.05;
        cyl(pod, sx, 0.19, sz, 0.18, 0.04, L.steel, 0.18, 12);
        cyl(pod, sx, 0.23, sz, 0.035, 0.56, L.steel, 0.035, 8);
        cyl(pod, sx, 0.79, sz, 0.21, 0.07, podTrimMat, 0.21, 14);
        const seatWorld = new THREE.Vector3(sx, 0.86, sz);
        pod.localToWorld(seatWorld);
        window.plazaSeats.push({ x: seatWorld.x, y: seatWorld.y, z: seatWorld.z, isVip: true });

        // Glowing Menu Tablet on Bar Top
        const tab = put(new THREE.BoxGeometry(0.24, 0.16, 0.02), podCyanNeon, sx * 0.92, 1.28, sz + 0.48, pod);
        tab.rotation.x = -0.45;
      });

      // Rear Luxury Lounge Sofa & Glass Coffee Table (-Z Local Side)
      bx(pod, -0.65, 0.19, -0.92, 1.75, 0.42, 0.78, podTrimMat);
      bx(pod, -0.65, 0.61, -1.24, 1.75, 0.44, 0.16, podMetalMat);
      bx(pod, -0.65, 0.19, -0.18, 1.15, 0.36, 0.52, podGlassMat);
      const sofaWorld = new THREE.Vector3(-0.65, 0.62, -0.88);
      pod.localToWorld(sofaWorld);
      window.plazaSeats.push({ x: sofaWorld.x, y: sofaWorld.y, z: sofaWorld.z, isVip: true });

      // Curved Low-Profile Power/Data Conduits Along Outer Base
      [0.04, 0.10, 0.16].forEach((off, ci) => {
        const cPts = [
          new THREE.Vector3(-PW / 2 - 0.12 - off, 0.03, -PD / 2 - 0.12 - off),
          new THREE.Vector3(-PW / 2 - 0.18 - off, 0.03, 0),
          new THREE.Vector3(-PW / 2 - 0.12 - off, 0.03, PD / 2 + 0.12 + off),
          new THREE.Vector3(0, 0.03, PD / 2 + 0.22 + off)
        ];
        pod.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cPts), 32, 0.018, 8, false), ci === 1 ? podTrimMat : podMetalMat));
      });

      scene.add(pod);
      scene.updateMatrixWorld(true);

      // Register Walkable Floor + Entry Ramp in vipSingleRampSurfaces
      if (window.vipSingleRampSurfaces) {
        window.vipSingleRampSurfaces.push(innerFloorMesh, rampDeck);
      }

      // Register Perimeter Glass Wall Colliders (Leaving the +X Entry Doorway Open!)
      if (window.vipTerraceSafetyBarriers) {
        const addPodBarrier = (lx, lz, rad = 0.42) => {
          const wp = new THREE.Vector3(lx, 0, lz);
          pod.localToWorld(wp);
window.vipTerraceSafetyBarriers.push({ x: wp.x, z: wp.z, r: rad });
};
for (let bxL = -PW / 2; bxL <= PW / 2; bxL += 0.45) {
addPodBarrier(bxL, PD / 2);  // Front Glass Wall
addPodBarrier(bxL, -PD / 2); // Back Glass Wall
}
for (let bzL = -PD / 2; bzL <= PD / 2; bzL += 0.45) {
addPodBarrier(-PW / 2, bzL); // Left Glass Wall
// Right Glass Wall (+X): Leave doorway open between z = -0.15 and z = +0.85!
if (bzL < -0.15 || bzL > 0.85) addPodBarrier(PW / 2, bzL);
}
}
};
// Place 4 VIP Concert Pods Spaced Evenly Down the Center Plaza Aisle Facing Stage
    [
      [-15.5, -5.5], [-15.5, 5.5], // Front Row (2 Pods)
      [-23.5, -5.5], [-23.5, 5.5]  // Back Row (2 Pods)
    ].forEach(([podX, podZ]) => buildVipConcertPod(podX, podZ));



    // 2. All 4 Grass Wedges: 5-Column Musical Bleachers Centered on Grass Slightly Closer (Zero Plaza/Curb Overlap!)
    [
      { ang: PI * 0.125, rad: 35.6, w: 9.2 }, // Wedge 1 (5 Columns Centered on Grass)
      { ang: PI * 0.375, rad: 35.4, w: 8.8 }, // Wedge 2 (5 Columns Centered on Grass)
      { ang: PI * 0.625, rad: 35.4, w: 8.8 }, // Wedge 3 (5 Columns Centered on Grass)
      { ang: PI * 0.875, rad: 35.6, w: 9.2 }  // Wedge 4 (5 Columns Centered on Grass)
    ].forEach((blCfg) => {
      const bx = Math.cos(blCfg.ang) * blCfg.rad;
      const bz = -1.5 + Math.sin(blCfg.ang) * blCfg.rad;
      buildMusicalBleacher(bx, bz, Math.atan2(-2.0 - bx, -6.0 - bz), blCfg.w);
    });


    // Bike Stands / Racks Dead-Center Inside All 4 Purple Bike Lanes at the Plaza Ends (World Space)
    window.bikeRackBarriers = [];
    [PI / 4, -PI / 4].forEach((ang) => {
      [-1, 1].forEach((dir) => {
                const dStart = dir * 34.0;
        const rx = Math.sin(ang) * dStart + Math.cos(ang) * 4.8;
        const rz = Math.cos(ang) * dStart - Math.sin(ang) * 4.8;
        const rack = new THREE.Group();
        rack.position.set(rx, 0.12, rz);
        rack.rotation.y = ang;
        bx(rack, 0, 0.04, 0, 2.25, 0.08, 0.48, L.steel);

        [-0.95, -0.48, 0, 0.48, 0.95].forEach((ux) => {
          cyl(rack, ux, 0.08, -0.14, 0.04, 0.76, brightGoldMat, 0.04, 8);
          cyl(rack, ux, 0.08, 0.14, 0.04, 0.76, brightGoldMat, 0.04, 8);
          cyl(rack, ux, 0.84, 0, 0.14, 0.08, brightGoldMat, 0.14, 10).rotation.z = HP;
        });
        scene.add(rack);
        window.bikeRackBarriers.push({ x: rx, z: rz, radius: 1.55 });
      });
    });

    // Upgraded Multi-Slat Sculpted Concrete & Colored Composite Park Benches + Trash Cans (Clear of All Building Entrances!)
    const benchWhiteMat = mx('#f1f5f9', { roughness: 0.72, metalness: 0.05 });
    const benchSlatColors = ['#1e3a8a', '#065f46', '#991b1b', '#334155'];
    const benchSlatMats = benchSlatColors.map((hex) => mx(hex, { roughness: 0.42, metalness: 0.12 }));

    // Exclusion zones around every building door/portal so benches never block entrances
    const buildingEntranceZones = [
      { x: 0, z: 62, r: 16 },   // Theater Two North Entrance
      { x: 0, z: -63, r: 16 },  // Bank / District Realty South Steps
      { x: -63, z: 0, r: 16 },  // Chroma Casino West Entrance
      { x: 63, z: 0, r: 18 },   // Twooh Two Galleria East Entrance
      { x: -73, z: 65, r: 14 }, { x: 73, z: 65, r: 14 }, { x: -73, z: -65, r: 14 }, { x: 73, z: -65, r: 14 }, // Go-Go Carryouts
      { x: -87, z: 79, r: 14 }, { x: 87, z: 79, r: 14 }, { x: -87, z: -79, r: 14 }, { x: 87, z: -79, r: 14 }  // Mini-Arcades
    ];
    const isNearBuildingDoor = (px, pz) => buildingEntranceZones.some((z) => Math.hypot(px - z.x, pz - z.z) < z.r);

    const addPathBenchAndBin = (bxPos, bzPos, rotY, colorIdx = 0) => {
      if (isNearBuildingDoor(bxPos, bzPos) || Math.hypot(bxPos, bzPos) < 30) return;
      const b = buildMusicalBench(musicalSlatMats[colorIdx % musicalSlatMats.length], 2.2);
      b.position.set(bxPos, 0.12, bzPos);
      b.rotation.y = rotY;
      scene.add(b);
    };

    // Cardinal Plaza Walkways (World-space grass border flush with curbs, away from building doors)
    [-42, -26, 26, 42].forEach((zPos, i) => {
      addPathBenchAndBin(-5.45, zPos, HP, i);
      addPathBenchAndBin(5.45, zPos, -HP, i + 1);
    });
    [-40, -24, 24, 40].forEach((xPos, i) => {
      addPathBenchAndBin(xPos, -5.45, 0, i + 2);
      addPathBenchAndBin(xPos, 5.45, PI, i + 3);
    });

    // Diagonal Walkways (Pedestrian grass side at -5.05m opposite the +4.8m purple bike lane, facing inward toward walkway)
    [PI / 4, -PI / 4].forEach((ang, dIdx) => {
      [-124, -112, -46, -32, 32, 46, 112, 124].forEach((along, idx) => {
              const px = Math.sin(ang) * along + Math.cos(ang) * -4.35;
        const pz = Math.cos(ang) * along - Math.sin(ang) * -4.35;
        addPathBenchAndBin(px, pz, ang + HP, idx + dIdx);
      });
    });

    const l = new THREE.PointLight('#F59E0B', 110, 38, 2); l.position.set(0, 8.8, 1.5); g.add(l); }


   // ============================================ LANDMARK 2 (NORTH): THEATER TWO (0, 72)
  { const g = grp(0, 78, PI), W = 32, D = 20;
    bx(g, 0, 0.11, 0, W + 2.4, 0.45, D + 2.4, L.lime);
    bx(g, 0, 0.56, 0, W, 14.8, D, L.brick);
    bx(g, 0, 15.36, 0, W + 1.4, 0.85, D + 1.4, L.lime);
    bx(g, 0, 16.21, 0, W - 0.8, 1.2, D - 0.8, L.granite);

    // Front Upper Brick Centerpiece: Wildstyle Graffiti Logo for "THEATER 2"
    const makeFrontGraffitiLogo = () => {
      const c = document.createElement('canvas'); c.width = 1024; c.height = 384;
      const k = c.getContext('2d');
      // Spray-paint halo behind the wildstyle lettering
      const glow = k.createRadialGradient(512, 192, 30, 512, 192, 430);
      glow.addColorStop(0, 'rgba(244, 63, 94, 0.55)');
      glow.addColorStop(0.55, 'rgba(56, 189, 248, 0.35)');
      glow.addColorStop(1, 'rgba(15, 23, 42, 0)');
      k.fillStyle = glow; k.fillRect(0, 0, 1024, 384);

      k.save();
      k.translate(512, 200);
      k.rotate(-0.04);
      k.textAlign = 'center';
      k.textBaseline = 'middle';
      // Bold Graffiti Drop Shadow + Outline + Gradient Fill
      k.font = 'italic 900 112px sans-serif';
      k.lineJoin = 'round';
      k.strokeStyle = '#090d16';
      k.lineWidth = 22;
      k.strokeText('THEATER 2', 6, 8);
      k.strokeStyle = '#38BDF8';
      k.lineWidth = 10;
      k.strokeText('THEATER 2', 0, 0);
      const txtGrad = k.createLinearGradient(0, -55, 0, 55);
      txtGrad.addColorStop(0, '#FDE68A');
      txtGrad.addColorStop(0.5, '#F59E0B');
      txtGrad.addColorStop(1, '#F43F5E');
      k.fillStyle = txtGrad;
      k.fillText('THEATER 2', 0, 0);

      // Graffiti Crown & Spray-Paint Stars
      k.font = '46px serif';
      k.fillText('👑', -290, -68);
      k.fillText('✨', 300, -56);
      k.font = 'bold 22px sans-serif';
      k.fillStyle = '#A7F3D0';
      k.fillText('DISTRICT #202 • CHOCOLATE CITY CINEMA', 0, 74);
      k.restore();

      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
    };
    const frontLogoMesh = put(
      new THREE.PlaneGeometry(14.5, 5.4),
      new THREE.MeshBasicMaterial({ map: makeFrontGraffitiLogo(), transparent: true, toneMapped: false }),
      0, 11.4, D / 2 + 0.08, g
    );
    frontLogoMesh.castShadow = false;

       // Full-Coverage DMV Street-Art Compilation Murals (202 • 240 • 703 • Abstract Color-Field & Legends)
    const applyBrickMortarTexture = (k, w, h) => {
      k.save();
      k.globalCompositeOperation = 'multiply';
      const rowH = 16, colW = 42;
      for (let y = 0; y < h; y += rowH) {
        k.fillStyle = 'rgba(130, 95, 85, 0.28)';
        k.fillRect(0, y, w, 2);
        const shift = ((y / rowH) % 2) * (colW / 2);
        for (let x = shift; x < w; x += colW) {
          k.fillRect(x, y, 2, rowH);
        }
      }
      k.restore();
    };

    const paintAbstractGraffitiBackdrop = (k, w, h, palette) => {
      // Layered abstract spray bursts, diagonal geometric ribbons & paint splatters filling the wall
      for (let i = 0; i < 18; i++) {
        const cx = ((i * 197) % (w - 120)) + 60;
        const cy = ((i * 131) % (h - 100)) + 50;
        const rad = 110 + (i % 4) * 45;
        const col = palette[i % palette.length];
        const rg = k.createRadialGradient(cx, cy, 10, cx, cy, rad);
        rg.addColorStop(0, col);
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        k.fillStyle = rg;
        k.beginPath(); k.arc(cx, cy, rad, 0, PI * 2); k.fill();
      }

      // Sweeping Sam Gilliam / Morris Louis style diagonal color ribbons
      k.save();
      k.globalAlpha = 0.26;
      [
        { x1: -40, y1: 420, x2: 520, y2: -30, lw: 42, c: '#F43F5E' },
        { x1: 280, y1: 530, x2: 920, y2: -20, lw: 36, c: '#FBBF24' },
        { x1: 680, y1: 530, x2: 1320, y2: 30, lw: 44, c: '#38BDF8' },
        { x1: 120, y1: -20, x2: 760, y2: 530, lw: 30, c: '#A855F7' }
      ].forEach((r) => {
        k.strokeStyle = r.c; k.lineWidth = r.lw;
        k.beginPath(); k.moveTo(r.x1, r.y1); k.lineTo(r.x2, r.y2); k.stroke();
      });
      k.restore();

      // Spray-paint splatters, stars & wildstyle rings scattered across open brick spaces
      for (let s = 0; s < 55; s++) {
        const sx = (s * 239 + 41) % w;
        const sy = (s * 173 + 29) % h;
        const sr = 3 + (s % 5) * 2.2;
        k.fillStyle = palette[s % palette.length];
        k.beginPath(); k.arc(sx, sy, sr, 0, PI * 2); k.fill();
      }

      // Subtle blended DMV area-code tags (202, 240, 703) + DC 3-star/2-bar motif
      const tags = [
        { txt: '202', x: 115, y: 78, rot: -0.14, sz: 38, col: 'rgba(253, 230, 138, 0.34)' },
        { txt: '240', x: 520, y: 72, rot: 0.11, sz: 34, col: 'rgba(56, 189, 248, 0.32)' },
        { txt: '703', x: 1090, y: 84, rot: -0.10, sz: 34, col: 'rgba(244, 63, 94, 0.34)' },
        { txt: 'DMV', x: 825, y: 68, rot: 0.08, sz: 30, col: 'rgba(167, 243, 208, 0.28)' },
        { txt: '202', x: 1215, y: 245, rot: -0.18, sz: 32, col: 'rgba(251, 191, 36, 0.30)' },
        { txt: '240 • 703', x: 265, y: 478, rot: 0.04, sz: 24, col: 'rgba(248, 250, 252, 0.26)' }
      ];
      tags.forEach((t) => {
        k.save();
        k.translate(t.x, t.y); k.rotate(t.rot);
        k.font = `italic 900 ${t.sz}px sans-serif`;
        k.textAlign = 'center';
        k.strokeStyle = 'rgba(9, 13, 22, 0.35)'; k.lineWidth = 4;
        k.strokeText(t.txt, 0, 0);
        k.fillStyle = t.col;
        k.fillText(t.txt, 0, 0);
        k.restore();
      });

      // Subtle DC 3-Star & 2-Bar Flag Accent
      k.save();
      k.translate(335, 95); k.scale(0.8, 0.8); k.globalAlpha = 0.26;
      k.fillStyle = '#F43F5E';
      k.fillRect(-75, 12, 150, 11); k.fillRect(-75, 32, 150, 11);
      [-46, 0, 46].forEach((sx) => {
        k.beginPath();
        for (let i = 0; i < 5; i++) {
          const a1 = -PI / 2 + (i * 2 * PI) / 5;
          const a2 = a1 + PI / 5;
          k.lineTo(sx + Math.cos(a1) * 13, -10 + Math.sin(a1) * 13);
          k.lineTo(sx + Math.cos(a2) * 5.5, -10 + Math.sin(a2) * 5.5);
        }
        k.closePath(); k.fill();
      });
      k.restore();
    };

    const drawPortraitBust = (k, x, y, cfg) => {
      k.save();
      k.translate(x, y);
      const rg = k.createRadialGradient(0, -10, 8, 0, -10, 95);
      rg.addColorStop(0, cfg.glow); rg.addColorStop(1, 'rgba(0,0,0,0)');
      k.fillStyle = rg; k.beginPath(); k.arc(0, -10, 95, 0, PI * 2); k.fill();

      const bodyGrad = k.createLinearGradient(-48, 20, 48, 95);
      bodyGrad.addColorStop(0, cfg.coat1); bodyGrad.addColorStop(1, cfg.coat2);
      k.fillStyle = bodyGrad;
      k.beginPath();
      k.moveTo(-54, 92); k.quadraticCurveTo(-50, 26, -18, 22);
      k.lineTo(18, 22); k.quadraticCurveTo(50, 26, 54, 92);
      k.closePath(); k.fill();
      k.strokeStyle = 'rgba(15, 23, 42, 0.88)'; k.lineWidth = 3.5; k.stroke();

      k.fillStyle = cfg.skin;
      k.fillRect(-10, 8, 20, 20);
      k.beginPath(); k.ellipse(0, -16, 24, 30, 0, 0, PI * 2); k.fill(); k.stroke();

      if (cfg.shades) {
        k.fillStyle = '#090d16';
        k.fillRect(-18, -22, 15, 8); k.fillRect(3, -22, 15, 8);
        k.strokeStyle = '#FBBF24'; k.lineWidth = 2;
        k.strokeRect(-18, -22, 15, 8); k.strokeRect(3, -22, 15, 8);
      }
      if (cfg.hat === 'fedora') {
        k.fillStyle = '#1e3a8a';
        k.beginPath(); k.ellipse(0, -38, 42, 9, -0.08, 0, PI * 2); k.fill();
        k.beginPath(); k.arc(0, -38, 24, PI, 0); k.fill();
      } else if (cfg.hat === 'crown') {
        k.strokeStyle = '#FBBF24'; k.lineWidth = 4;
        k.beginPath(); k.moveTo(-18, -48); k.lineTo(-10, -64); k.lineTo(0, -52); k.lineTo(10, -64); k.lineTo(18, -48); k.stroke();
      }
      if (cfg.prop === 'guitar') {
        k.fillStyle = '#b45309'; k.strokeStyle = '#FDE68A'; k.lineWidth = 2.5;
        k.beginPath(); k.ellipse(32, 62, 22, 15, -0.35, 0, PI * 2); k.fill(); k.stroke();
        k.fillRect(-18, 36, 46, 6);
      } else if (cfg.prop === 'mic') {
        k.fillStyle = '#94a3b8'; k.beginPath(); k.arc(-26, 26, 9, 0, PI * 2); k.fill();
        k.fillStyle = '#1e293b'; k.fillRect(-28, 34, 5, 26);
      }
      if (cfg.num) {
        k.font = '900 22px sans-serif'; k.fillStyle = '#FBBF24'; k.textAlign = 'center';
        k.fillText(cfg.num, 0, 66);
      }
      k.restore();
    };

    const makeLeftUStreetMural = () => {
      const c = document.createElement('canvas'); c.width = 1280; c.height = 512;
      const k = c.getContext('2d');
      k.clearRect(0, 0, 1280, 512);

      paintAbstractGraffitiBackdrop(k, 1280, 512, [
        'rgba(225, 29, 72, 0.45)',
        'rgba(29, 78, 216, 0.45)',
        'rgba(217, 119, 6, 0.45)',
        'rgba(124, 58, 237, 0.42)',
        'rgba(16, 185, 129, 0.40)'
      ]);

      // Upper & Lower Layered Portraits across the full width of the brick wall
      drawPortraitBust(k, 130, 185, { skin: '#6b3e26', coat1: '#be185d', coat2: '#4c0519', glow: 'rgba(244,63,94,0.52)', prop: 'mic' });
      drawPortraitBust(k, 310, 175, { skin: '#784421', coat1: '#b45309', coat2: '#451a03', glow: 'rgba(251,191,36,0.5)', hat: 'crown' });
      drawPortraitBust(k, 965, 180, { skin: '#5c3317', coat1: '#1e293b', coat2: '#090d16', glow: 'rgba(56,189,248,0.45)', shades: true });
      drawPortraitBust(k, 1145, 190, { skin: '#c68642', coat1: '#334155', coat2: '#0f172a', glow: 'rgba(248,250,252,0.42)' });

      drawPortraitBust(k, 155, 365, { skin: '#7c4a27', coat1: '#1d4ed8', coat2: '#1e1b4b', glow: 'rgba(56,189,248,0.5)', hat: 'fedora', shades: true, prop: 'guitar' });
      drawPortraitBust(k, 330, 375, { skin: '#6f4222', coat1: '#065f46', coat2: '#022c22', glow: 'rgba(16,185,129,0.5)', shades: true });
      drawPortraitBust(k, 505, 365, { skin: '#8d5524', coat1: '#312e81', coat2: '#0f172a', glow: 'rgba(168,85,247,0.48)' });
      drawPortraitBust(k, 680, 375, { skin: '#6b3e26', coat1: '#991b1b', coat2: '#450a0a', glow: 'rgba(244,63,94,0.48)' });
      drawPortraitBust(k, 855, 365, { skin: '#784421', coat1: '#7c3aed', coat2: '#2e1065', glow: 'rgba(167,139,250,0.48)' });
      drawPortraitBust(k, 1030, 375, { skin: '#c68642', coat1: '#0284c7', coat2: '#0f172a', glow: 'rgba(56,189,248,0.45)' });

      // Wildstyle Center Banner ("CHOCOLATE CITY ARTS")
      k.save();
      k.translate(640, 175); k.rotate(-0.04);
      k.font = 'italic 900 56px sans-serif'; k.textAlign = 'center'; k.lineJoin = 'round';
      k.strokeStyle = '#090d16'; k.lineWidth = 14;
      k.strokeText('GO-GO & SOUL', 4, 5);
      k.strokeStyle = '#38BDF8'; k.lineWidth = 6;
      k.strokeText('GO-GO & SOUL', 0, 0);
      k.fillStyle = '#FBBF24';
      k.fillText('GO-GO & SOUL', 0, 0);
      k.restore();

      applyBrickMortarTexture(k, 1280, 512);
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
    };
    const makeRightShawSportsMural = () => {
      const c = document.createElement('canvas'); c.width = 1280; c.height = 512;
      const k = c.getContext('2d');
      k.clearRect(0, 0, 1280, 512);

      paintAbstractGraffitiBackdrop(k, 1280, 512, [
        'rgba(234, 179, 8, 0.45)',
        'rgba(225, 29, 72, 0.46)',
        'rgba(14, 165, 233, 0.46)',
        'rgba(16, 185, 129, 0.40)',
        'rgba(168, 85, 247, 0.42)'
      ]);

      // Upper-Left & Upper-Right Portraits + Shaw Go-Go Bucket Drummer
      drawPortraitBust(k, 135, 245, { skin: '#6b3e26', coat1: '#dc2626', coat2: '#7f1d1d', glow: 'rgba(251,191,36,0.52)' });
      k.fillStyle = '#0284c7'; k.strokeStyle = '#090d16'; k.lineWidth = 4;
      k.beginPath(); k.roundRect(195, 310, 56, 76, 8); k.fill(); k.stroke();
      k.strokeStyle = '#FDE68A'; k.lineWidth = 4;
      k.beginPath(); k.moveTo(165, 238); k.lineTo(218, 308); k.stroke();

      drawPortraitBust(k, 1025, 185, { skin: '#784421', coat1: '#1e3a8a', coat2: '#0f172a', glow: 'rgba(251,191,36,0.48)', num: '#41 • #11' });
      drawPortraitBust(k, 1170, 195, { skin: '#c68642', coat1: '#b91c1c', coat2: '#0f172a', glow: 'rgba(56,189,248,0.45)', num: '#31 • #37' });

      // Bold 3D Wildstyle Graffiti Centerpiece ("TWOOH TWO LEGENDS")
      k.save();
      k.translate(585, 168); k.rotate(-0.045);
      k.font = 'italic 900 62px sans-serif'; k.textAlign = 'center'; k.lineJoin = 'round';
      k.strokeStyle = '#090d16'; k.lineWidth = 18;
      k.strokeText('TWOOH TWO LEGENDS', 5, 6);
      k.strokeStyle = '#38BDF8'; k.lineWidth = 8;
      k.strokeText('TWOOH TWO LEGENDS', 0, 0);
      const wg = k.createLinearGradient(0, -32, 0, 32);
      wg.addColorStop(0, '#FDE68A'); wg.addColorStop(0.5, '#F43F5E'); wg.addColorStop(1, '#7C3AED');
      k.fillStyle = wg;
      k.fillText('TWOOH TWO LEGENDS', 0, 0);
      k.restore();

      // Lower Full-Width Row of Stylized Champions
      drawPortraitBust(k, 355, 365, { skin: '#6b3e26', coat1: '#7f1d1d', coat2: '#450a0a', glow: 'rgba(251,191,36,0.58)', hat: 'crown', num: '#21' });
      drawPortraitBust(k, 515, 375, { skin: '#784421', coat1: '#991b1b', coat2: '#450a0a', glow: 'rgba(245,158,11,0.48)', num: '#5' });
      drawPortraitBust(k, 675, 365, { skin: '#5c3317', coat1: '#7f1d1d', coat2: '#450a0a', glow: 'rgba(251,191,36,0.45)', num: '#28 • #81' });
      drawPortraitBust(k, 835, 375, { skin: '#d2a679', coat1: '#dc2626', coat2: '#1e3a8a', glow: 'rgba(56,189,248,0.5)', hat: 'crown', num: '#8' });
      drawPortraitBust(k, 995, 365, { skin: '#6f4222', coat1: '#1d4ed8', coat2: '#1e1b4b', glow: 'rgba(244,63,94,0.48)', num: '#2 • #3' });
      drawPortraitBust(k, 1150, 375, { skin: '#c68642', coat1: '#b91c1c', coat2: '#0f172a', glow: 'rgba(248,250,252,0.45)', num: '#34 • #11' });

      applyBrickMortarTexture(k, 1280, 512);
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
    };

    const leftMuralMesh = put(
      new THREE.PlaneGeometry(D - 1.6, 11.4),
      new THREE.MeshBasicMaterial({ map: makeLeftUStreetMural(), transparent: true, toneMapped: false }),
      -(W / 2 + 0.08), 8.0, 0, g
    );
    leftMuralMesh.rotation.y = -HP;
    leftMuralMesh.castShadow = false;

    const rightMuralMesh = put(
      new THREE.PlaneGeometry(D - 1.6, 11.4),
      new THREE.MeshBasicMaterial({ map: makeRightShawSportsMural(), transparent: true, toneMapped: false }),
      (W / 2 + 0.08), 8.0, 0, g
    );
    rightMuralMesh.rotation.y = HP;
    rightMuralMesh.castShadow = false;



    // Upper Mezzanine Illuminated Lobby Windows Flanking the Graffiti Logo
    [-12.2, -8.8, 8.8, 12.2].forEach((wx) => {
      bx(g, wx, 9.2, D / 2 + 0.08, 2.3, 4.4, 0.18, L.bronze);
      bx(g, wx, 9.4, D / 2 + 0.16, 1.85, 3.9, 0.08, emi('#FDE68A'));
    });

    // 4 Illuminated Movie Poster Lightboxes on the Lower Front Facade
    const posterTitles = [
      { title: 'GO-GO NIGHTS', bg: '#881337', fg: '#FBBF24' },
      { title: 'DISTRICT 202', bg: '#1e3a8a', fg: '#38BDF8' },
      { title: 'CHOCOLATE CITY', bg: '#78350f', fg: '#FDE68A' },
      { title: 'MIDNIGHT RUN', bg: '#064e3b', fg: '#34D399' }
    ];
    [-12.4, -8.4, 8.4, 12.4].forEach((px, idx) => {
      const p = posterTitles[idx];
      bx(g, px, 1.8, D / 2 + 0.08, 2.6, 4.2, 0.18, L.bronze);
      plaq(p.title, p.fg, p.bg, 2.15, 3.65, px, 3.9, D / 2 + 0.2, 0, g);
    });

    // Lobby Glass Doors + Grand Marquee Canopy
    [-3.4, 0, 3.4].forEach((x) => {
      bx(g, x, 0.56, D / 2 + 0.08, 2.2, 3.8, 0.14, L.bronze);
      bx(g, x, 2.3, D / 2 + 0.16, 1.6, 2.5, 0.06, L.glass);
    });
    bx(g, 0, 5.2, D / 2 + 2.8, 18.5, 1.65, 5.4, L.granite);
    bx(g, 0, 6.85, D / 2 + 2.8, 19.2, 0.35, 5.8, L.lime);
    plaq('🎬 THEATER TWO • PREMIERE CINEMA', '#F59E0B', '#1a0f0a', 17.0, 1.25, 0, 6.02, D / 2 + 5.55, 0, g);
    const mb = []; for (let i = 0; i < 24; i++) mb.push([-8.4 + i * 0.73, 5.28, D / 2 + 5.54], [-8.4 + i * 0.73, 6.76, D / 2 + 5.54]); chaser(g, mb);

    // Integrated Front Ticket Booth Under Marquee Canopy w/ Divided Left (Enter) & Right (Exit) Red-Carpet Lanes
    bx(g, 0, 0.56, D / 2 + 2.2, 2.6, 3.2, 2.2, L.bronze);
    bx(g, 0, 1.45, D / 2 + 2.25, 2.1, 1.5, 2.25, L.glass);
    plaq('TICKETS', '#FBBF24', '#1c0c14', 2.4, 0.45, 0, 3.45, D / 2 + 3.36, 0, g);

       const zStart = D / 2 + 1.2, zEnd = D / 2 + 14.5;
    const zMid = (zStart + zEnd) * 0.5, runLen = zEnd - zStart;
    const yStart = 0.57, yEnd = 0.13, yMid = (yStart + yEnd) * 0.5;
    const slopeAngle = Math.atan2(yStart - yEnd, runLen);
    const slopeLen = Math.hypot(runLen, yStart - yEnd);

    [-2.6, 2.6].forEach((laneX, idx) => {
      const carpet = put(new THREE.BoxGeometry(2.2, 0.05, slopeLen), mx('#9b1c24', { roughness: 0.9 }), laneX, yMid, zMid, g);
      carpet.rotation.x = slopeAngle;
      plaq(idx === 0 ? 'ENTER' : 'EXIT', '#FBBF24', '#0f172a', 1.8, 0.42, laneX, 4.1, D / 2 + 5.55, 0, g);
    });
    [-4.0, -1.35, 1.35, 4.0].forEach((rx) => {
      for (let rz = D / 2 + 3.4; rz <= zEnd; rz += 2.8) {
        const t = (rz - zStart) / runLen;
        const groundY = yStart + t * (yEnd - yStart);
        cyl(g, rx, groundY, rz, 0.09, 1.0, L.bronze, 0.11, 10);
      }
      const railY = (0.57 + ((D / 2 + 3.4 - zStart) / runLen) * (yEnd - yStart) + yEnd) * 0.5 + 0.82;
      const railZ = (D / 2 + 3.4 + zEnd) * 0.5;
      const railRun = zEnd - (D / 2 + 3.4);
      const rail = put(new THREE.BoxGeometry(0.07, 0.07, Math.hypot(railRun, 0.36)), emi('#F59E0B'), rx, railY, railZ, g);
      rail.rotation.x = slopeAngle;
    });


    addGardenBed(g, -10.5, 0.56, D / 2 + 2.2, 5.2, 1.6);
    addGardenBed(g, 10.5, 0.56, D / 2 + 2.2, 5.2, 1.6);
    const l = new THREE.PointLight('#F59E0B', 95, 30, 2); l.position.set(0, 4.8, D / 2 + 4.5); g.add(l); }


  // ============================================ LANDMARK 3 (WEST): EXTRAVAGANT CHROMA CLUB CASINO & HOTEL (-72, 0)
  { const g = grp(-78, 0, HP), W = 56, D = 22;
    const marbleMat = mx('#f8fafc', { roughness: 0.2, metalness: 0.14 });
    const travertineMat = mx('#f1f5f9', { roughness: 0.25, metalness: 0.18 });
    const darkObsidian = mx('#0f172a', { roughness: 0.22, metalness: 0.55 });
    const curtainGlass = mx('#0284c7', { transparent: true, opacity: 0.62, roughness: 0.08, metalness: 0.85 });
    const waterGlow = mx('#06b6d4', { roughness: 0.1, metalness: 0.2, emissive: '#0891b2', emissiveIntensity: 0.55 });

    // 1. Grand White Marble Ground Podium & Obsidian/Gold Casino Base
    bx(g, 0, 0.11, 0, W + 4, 0.55, D + 8, marbleMat);
    bx(g, 0, 0.66, 0, W, 9.6, D, darkObsidian);
    bx(g, 0, 10.26, 0, W + 1.6, 0.8, D + 1.6, L.bronze);

    // Huge Grand Glass Double-Door Entrance (6.4m Wide x 6.8m Tall) with 24K Gold Frame & Tall Gold Handles
    bx(g, 0, 0.66, D / 2 + 0.12, 7.2, 7.2, 0.32, L.bronze); // Outer 24K Gold Portal Frame
    bx(g, 0, 0.9, D / 2 + 0.2, 6.2, 6.5, 0.14, mx('#bae6fd', { transparent: true, opacity: 0.55, roughness: 0.06, metalness: 0.9 }));
    bx(g, 0, 0.9, D / 2 + 0.28, 0.18, 6.5, 0.16, L.bronze); // Center Gold Door Divider
    // Tall 24K Gold Vertical Door Handles + Crossbars
    [-0.45, 0.45].forEach((hx) => {
      cyl(g, hx, 2.5, D / 2 + 0.42, 0.09, 2.6, L.bronze, 0.09, 12);
      bx(g, hx, 2.6, D / 2 + 0.34, 0.08, 0.08, 0.22, L.bronze);
      bx(g, hx, 4.9, D / 2 + 0.34, 0.08, 0.08, 0.22, L.bronze);
    });
    // Transom Arch Glass Fanlight above the Grand Doors
    bx(g, 0, 7.55, D / 2 + 0.2, 6.2, 1.4, 0.14, emi('#FDE68A'));

    // Classical White Marble Colonnade across the 56m Ground Facade
    for (let i = -23; i <= 23; i += 4.6) {
      if (Math.abs(i) < 5.5) continue;
      cyl(g, i, 0.66, D / 2 + 0.75, 0.44, 9.6, marbleMat, 0.5, 16);
      bx(g, i, 1.3, D / 2 + 1.22, 0.16, 8.0, 0.16, emi('#FBBF24'));
    }

    [-20, -15.5, -11, 11, 15.5, 20].forEach((wx) => {
      bx(g, wx, 1.6, D / 2 + 0.08, 2.6, 6.4, 0.18, L.bronze);
      bx(g, wx, 1.8, D / 2 + 0.16, 2.1, 5.9, 0.08, emi('#F59E0B'));
    });

    // 2. Twin Cascading Waterfalls & Tiered Dancing Fountains
    [-13.5, 13.5].forEach((fx) => {
      bx(g, fx, 0.66, D / 2 + 1.8, 7.6, 8.8, 1.2, marbleMat);
      bx(g, fx, 1.2, D / 2 + 2.45, 6.4, 8.0, 0.25, waterGlow);
      bx(g, fx, 0.66, D / 2 + 4.2, 8.6, 0.85, 3.8, marbleMat);
      put(flat(7.8, 3.0), waterGlow, fx, 1.53, D / 2 + 4.2, g).castShadow = false;
    });
    [-19.5, 19.5].forEach((fx, idx) => {
      cyl(g, fx, 0.66, D / 2 + 7.2, 3.2, 0.85, marbleMat, 3.5, 28);
      put(flat(5.8, 5.8), waterGlow, fx, 1.53, D / 2 + 7.2, g).castShadow = false;
      cyl(g, fx, 1.5, D / 2 + 7.2, 1.4, 1.35, marbleMat, 1.6, 20);
      const jet = cyl(g, fx, 2.85, D / 2 + 7.2, 0.28, 2.4, waterGlow, 0.75, 14);
      animators.push((t) => { jet.scale.y = 0.85 + Math.sin(t * 4.2 + idx) * 0.28; });
    });

    // 3. Drive-Thru Valet Driveway & Grand Neon Porte-Cochere Canopy
    const driveLane = put(flat(44, 4.6), mx('#1e293b', { roughness: 0.75 }), 0, 0.68, D / 2 + 6.4, g);
    driveLane.castShadow = false;
    [-7.5, -3.8, 3.8, 7.5].forEach((px) => {
      cyl(g, px, 0.66, D / 2 + 8.6, 0.48, 8.2, marbleMat, 0.54, 16);
      bx(g, px, 1.1, D / 2 + 9.1, 0.22, 7.0, 0.22, emi('#FF2A6D'));
    });
    bx(g, 0, 7.7, D / 2 + 5.2, 18.5, 1.65, 8.4, mx('#2b0d17', { roughness: 0.25 }));
    bx(g, 0, 9.35, D / 2 + 5.2, 19.2, 0.4, 8.8, L.bronze);
    plaq('🎰 CHROMA CLUB CASINO & HOTEL TWO', '#FBBF24', '#1c0c14', 17.2, 1.25, 0, 8.52, D / 2 + 9.45, 0, g);
    const cBulbs = []; for (let i = 0; i < 24; i++) cBulbs.push([-8.4 + i * 0.73, 7.78, D / 2 + 9.44], [-8.4 + i * 0.73, 9.26, D / 2 + 9.44]);
    chaser(g, cBulbs);
    bx(g, 0, 0.69, D / 2 + 3.2, 5.2, 0.05, 6.4, mx('#9b1c24', { roughness: 0.9 }));

    addGardenBed(g, -23.5, 0.66, D / 2 + 3.4, 6.5, 2.2);
    addGardenBed(g, 23.5, 0.66, D / 2 + 3.4, 6.5, 2.2);
    // 4. Upscale 5-Star White Travertine & Glass Curtain-Wall Hotel Tower (No Brick!)
    const hotelW = 44, hotelH = 28, hotelD = 15;
    // White Travertine Corner Piers & Core + Shimmering Blue-Gold Glass Curtain Wall
    bx(g, 0, 11.0, -2.2, hotelW, hotelH, hotelD, travertineMat);
    bx(g, 0, 11.4, -2.2 + hotelD / 2 + 0.04, hotelW - 3.6, hotelH - 1.2, 0.22, curtainGlass);
    bx(g, 0, 11.4, -2.2 - hotelD / 2 - 0.04, hotelW - 3.6, hotelH - 1.2, 0.22, curtainGlass);
    bx(g, 0, 11.0 + hotelH, -2.2, hotelW + 1.6, 0.9, hotelD + 1.6, marbleMat);

    // 24K Gold Vertical Mullions & Horizontal Floor Spandrels + Private Glass Suite Balconies
    for (let col = -5; col <= 5; col++) {
      bx(g, col * 3.6, 11.2, -2.2 + hotelD / 2 + 0.14, 0.22, hotelH - 0.8, 0.22, L.bronze);
    }
    for (let row = 0; row < 5; row++) {
      const fy = 13.8 + row * 4.8;
      bx(g, 0, fy, -2.2 + hotelD / 2 + 0.16, hotelW - 3.2, 0.35, 0.26, L.bronze);
      // Warm interior suite glow + cantilevered glass VIP balconies on center suites
      for (let col = -4; col <= 4; col++) {
        bx(g, col * 3.6 + 1.8, fy + 1.1, -2.2 + hotelD / 2 + 0.08, 2.2, 2.8, 0.12, emi('#FDE68A'));
      }
      if (row >= 2) {
        bx(g, 0, fy + 0.15, -2.2 + hotelD / 2 + 0.85, 14.4, 0.22, 1.3, marbleMat);
        bx(g, 0, fy + 0.75, -2.2 + hotelD / 2 + 1.45, 14.4, 1.0, 0.1, mx('#bae6fd', { transparent: true, opacity: 0.45 }));
      }
    }

    // Visible Cantilevered Rooftop Infinity Pool + Glass Safety Rail + Lounge Cabanas
    const roofY = 11.0 + hotelH + 0.9;
    bx(g, 0, roofY, 1.8, 28, 0.75, 10.5, marbleMat);
    put(flat(26.4, 9.0), waterGlow, 0, roofY + 0.78, 1.8, g).castShadow = false;
    bx(g, 0, roofY + 0.75, 7.1, 28.2, 1.25, 0.14, mx('#bae6fd', { transparent: true, opacity: 0.45, roughness: 0.1 }));
    [-17.5, 17.5].forEach((cx) => {
      bx(g, cx, roofY, -2.5, 5.2, 2.8, 4.4, L.awn);
      bx(g, cx, roofY, 2.4, 2.2, 0.35, 1.1, marbleMat);
    });
    plaq('HOTEL TWO • VIP SUITES & SKY POOL', '#38BDF8', '#090d16', 25, 1.65, 0, roofY - 1.9, -2.2 + hotelD / 2 + 0.18, 0, g);

       // 5. Side-Wrap VIP Valet Drive-Thru Loop (Extended Forward to x = -51.5) + Street Markings, STOP Signs & Pedestrian Crosswalk
    const valetAsphalt = mx('#181d26', { roughness: 0.85 });
    [
      [-84, -33, 68, 5.6],   // South Side Entry Lane from -116m West Avenue
      [-84, 33, 68, 5.6],    // North Side Exit Lane back out to -116m West Avenue
      [-51.5, 0, 6.4, 71.6]  // Extended Front Drive-Thru Lane in front of Casino, Waterfalls & Fountains
    ].forEach(([vx, vz, vw, vd]) => {
      const strip = put(flat(vw, vd, Math.max(1, vw / 6), Math.max(1, vd / 6)), valetAsphalt, vx, 0.13, vz);
      strip.castShadow = false;
    });

    // Gold Curbs + Yellow Street Markings on Both Side Lanes AND the Front Drive-Thru Street
    [-35.9, -30.1, 30.1, 35.9].forEach((cz) => bx(scene, -84, 0.16, cz, 64, 0.14, 0.28, L.bronze));
    bx(scene, -48.2, 0.16, 0, 0.28, 0.14, 71.6, L.bronze); // Outer Gold Curb along Front Drive-Thru
    for (let dx = -108; dx <= -56; dx += 5) {
      put(flat(2.4, 0.2), L.gold, dx, 0.14, -33).castShadow = false;
      put(flat(2.4, 0.2), L.gold, dx, 0.14, 33).castShadow = false;
    }
    for (let dz = -28; dz <= 28; dz += 5) {
      if (Math.abs(dz) < 4.5) continue; // Keep center crosswalk clear
      put(flat(0.22, 2.4), L.gold, -51.5, 0.14, dz).castShadow = false;
    }

    // Dedicated Bluestone Pedestrian Walkway + White Crosswalk Stripes Leading to Casino Glass Doors
    put(flat(12.5, 5.4, 2, 1), L.bluestone, -51.5, 0.145, 0).castShadow = false;
    for (let sw = -2.0; sw <= 2.0; sw += 1.0) {
      put(flat(5.8, 0.45), L.stripe, -51.5, 0.155, sw).castShadow = false;
    }

    // Octagonal Red STOP Signs at the Crosswalk & West Avenue Exit
    const addStopSign = (sx, sz, rotY) => {
      cyl(scene, sx, 0.13, sz, 0.08, 2.9, L.steel, 0.08, 10);
      const oct = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.08, 8), mx('#dc2626', { roughness: 0.4 }));
      oct.rotation.x = HP; oct.rotation.y = rotY + PI / 8; oct.position.set(sx, 2.85, sz); scene.add(oct);
      plaq('STOP', '#FFFFFF', '#dc2626', 0.85, 0.36, sx + Math.sin(rotY) * 0.06, 2.85, sz + Math.cos(rotY) * 0.06, rotY, scene);
    };
    addStopSign(-48.0, -4.2, PI);     // Stop before pedestrian crosswalk on front drive-thru
    addStopSign(-107.5, 36.2, -HP);   // Stop before merging onto -116m West Avenue

     // Grand 24K Gold & Glass Skylight Porte-Cochere Roof Spanning Across the Front Valet Lane (x = -51.5)
    bx(scene, -51.5, 8.65, 0, 9.4, 0.35, 34.4, L.bronze);
    bx(scene, -51.5, 8.85, 0, 8.4, 0.16, 33.4, mx('#bae6fd', { transparent: true, opacity: 0.48, roughness: 0.08, metalness: 0.85 }));
    [-12, -6, 0, 6, 12].forEach((rz) => bx(scene, -51.5, 8.78, rz, 8.8, 0.22, 0.24, L.bronze));

    [-15, -7.5, 7.5, 15].forEach((pz) => {
      cyl(scene, -47.8, 0.13, pz, 0.44, 8.5, marbleMat, 0.5, 14);
      cyl(scene, -55.2, 0.13, pz, 0.44, 8.5, marbleMat, 0.5, 14);
      bx(scene, -47.8, 1.0, pz, 0.16, 7.2, 0.16, emi('#FBBF24'));
    });
    plaq('🎰 CHROMA VALET DRIVE-THRU', '#FBBF24', '#1c0c14', 22, 1.1, -46.85, 9.28, 0, HP, scene);
  }


   // ============================================ LANDMARK 4 (EAST): TWOOH TWO GALLERIA MALL & LUXURY AUTO SHOWROOM (78, 0)
  { const g = grp(78, 0, -HP), W = 56, D = 24;
    const marbleMat = mx('#f8fafc', { roughness: 0.2, metalness: 0.14 });
    const travertineMat = mx('#f1f5f9', { roughness: 0.24, metalness: 0.16 });
    const showroomGlass = mx('#bae6fd', { transparent: true, opacity: 0.32, roughness: 0.05, metalness: 0.9 });
    const skyGlass = mx('#38bdf8', { transparent: true, opacity: 0.45, roughness: 0.08, metalness: 0.85 });

    // 1. Grand White Marble Plinth & 2-Story Extravagant Luxury Mall Wing (Left/Center: x = -28 to +8)
    bx(g, 0, 0.11, 0, W + 4, 0.55, D + 6, marbleMat);
    bx(g, -10, 0.66, 0, 34, 15.5, D, travertineMat);
    bx(g, -10, 16.16, 0, 35.4, 0.85, D + 1.4, L.bronze);

    // Barrel-Vaulted Glass Atrium Skylight Roof over the Galleria Mall
    const atriumRoof = new THREE.Mesh(
      new THREE.CylinderGeometry(7.2, 7.2, 32, 24, 1, false, 0, PI),
      skyGlass
    );
    atriumRoof.rotation.z = HP; atriumRoof.rotation.y = HP;
    atriumRoof.position.set(-10, 17.0, 0);
    g.add(atriumRoof);

    // Luxury Boutique Storefront Windows & Golden Arches along Mall Wing
    [-22, -16, -4, 2].forEach((wx) => {
      bx(g, wx, 1.4, D / 2 + 0.08, 3.6, 5.2, 0.18, L.bronze);
      bx(g, wx, 1.6, D / 2 + 0.16, 3.0, 4.7, 0.08, emi('#FDE68A'));
      bx(g, wx, 8.8, D / 2 + 0.08, 3.6, 4.8, 0.18, L.bronze);
      bx(g, wx, 9.0, D / 2 + 0.16, 3.0, 4.3, 0.08, emi('#38BDF8'));
    });

    // Grand Mall Glass Double Doors & Canopy
    bx(g, -10, 0.66, D / 2 + 0.12, 6.2, 6.4, 0.28, L.bronze);
    bx(g, -10, 0.85, D / 2 + 0.2, 5.2, 5.8, 0.12, showroomGlass);
    bx(g, -10, 7.4, D / 2 + 2.4, 15.5, 1.35, 4.8, mx('#0f172a', { roughness: 0.25 }));
    bx(g, -10, 8.75, D / 2 + 2.4, 16.2, 0.35, 5.2, L.bronze);
    plaq('🛍️ THE TWOOH TWO GALLERIA', '#FBBF24', '#090d16', 14.5, 1.05, -10, 8.08, D / 2 + 4.85, 0, g);

    // 2. See-Through Glass-Front Luxury Auto Showroom Wing (Right: x = +8 to +28)
    const sx = 17.5, sw = 20, sd = D;
    // Sleek Dark Showroom Floor, Roof & Back Wall + Crystal-Clear Floor-to-Ceiling Display Windows
    bx(g, sx, 0.66, 0, sw, 0.35, sd, mx('#090d16', { roughness: 0.25, metalness: 0.6 }));
    bx(g, sx, 0.66, -sd / 2 + 0.4, sw, 12.2, 0.8, travertineMat);
    bx(g, sx, 12.86, 0, sw + 1.0, 0.85, sd + 1.0, L.bronze);
    // Floor-to-Ceiling Crystal-Clear Glass Display Front & Right Side
    bx(g, sx, 1.0, sd / 2 - 0.15, sw - 0.8, 11.4, 0.16, showroomGlass);
    bx(g, sx + sw / 2 - 0.15, 1.0, 0, 0.16, 11.4, sd - 0.8, showroomGlass);
    [-sw / 2 + 0.3, 0, sw / 2 - 0.3].forEach((mxOff) => bx(g, sx + mxOff, 0.8, sd / 2, 0.28, 12.0, 0.32, L.bronze));
    plaq('🏎️ DISTRICT EXOTICS • TIER 5 SHOWROOM', '#38BDF8', '#090d16', 18.2, 1.05, sx, 12.1, sd / 2 + 0.35, 0, g);

    // 3. Rotating Tier 5 Hypercar on Lit 24K Gold Turntable Inside the Glass Window!
    const turntable = new THREE.Group();
    turntable.position.set(sx, 1.02, 2.2);
    cyl(turntable, 0, 0, 0, 4.2, 0.32, L.bronze, 4.5, 32);
    const ringLed = new THREE.Mesh(new THREE.TorusGeometry(4.35, 0.1, 8, 40), emi('#38BDF8'));
    ringLed.rotation.x = HP; ringLed.position.y = 0.2; turntable.add(ringLed);

    // Detailed Tier 5 Hypercar Model on the Turntable
    const hypercar = new THREE.Group();
    const hyperPaint = mx('#e11d48', { roughness: 0.14, metalness: 0.85 });
    bx(hypercar, 0, 0.55, 0, 2.3, 0.65, 5.2, hyperPaint);       // Low wide aero body
    bx(hypercar, 0, 1.15, -0.2, 1.85, 0.55, 2.5, showroomGlass); // Teardrop glass cockpit
    bx(hypercar, 0, 1.35, -2.35, 2.35, 0.12, 0.55, L.bronze);    // Carbon-gold rear GT wing
    [[-1.12, 1.65], [1.12, 1.65], [-1.12, -1.65], [1.12, -1.65]].forEach(([wx, wz]) => {
      const wh = cyl(hypercar, wx, 0.42, wz, 0.42, 0.32, mx('#111827'), 0.42, 16);
      wh.rotation.z = HP;
    });
    turntable.add(hypercar);
    g.add(turntable);
    animators.push((t) => { turntable.rotation.y = t * 0.65; });

    // Surrounding Sports Cars, Motorcycles & ATVs Displayed Inside the Showroom
    const buildDisplayRide = (rx, rz, ry, col, kind) => {
      const vg = new THREE.Group();
      vg.position.set(rx, 1.02, rz); vg.rotation.y = ry;
      cyl(vg, 0, 0, 0, 2.3, 0.16, mx('#1e293b'), 2.4, 20);
      if (kind === 'car') {
        bx(vg, 0, 0.42, 0, 1.9, 0.58, 4.1, mx(col, { roughness: 0.2, metalness: 0.75 }));
        bx(vg, 0, 0.96, -0.15, 1.55, 0.48, 2.0, showroomGlass);
      } else if (kind === 'moto') {
        bx(vg, 0, 0.55, 0, 0.42, 0.52, 2.1, mx(col, { roughness: 0.2, metalness: 0.8 }));
        [-0.75, 0.75].forEach((wz) => { const w = cyl(vg, 0, 0.36, wz, 0.36, 0.18, mx('#111827'), 0.36, 14); w.rotation.z = HP; });
      } else {
        // ATV Quad
        bx(vg, 0, 0.52, 0, 1.15, 0.48, 2.1, mx(col, { roughness: 0.35, metalness: 0.5 }));
        [[-0.62, 0.72], [0.62, 0.72], [-0.62, -0.72], [0.62, -0.72]].forEach(([wx, wz]) => {
          const w = cyl(vg, wx, 0.34, wz, 0.34, 0.26, mx('#111827'), 0.34, 12); w.rotation.z = HP;
        });
      }
      g.add(vg);
    };
    buildDisplayRide(sx - 6.2, -5.2, 0.35, '#F59E0B', 'car');   // Gold Supercar
    buildDisplayRide(sx + 6.2, -5.2, -0.35, '#38BDF8', 'car');  // Electric Blue Coupe
    buildDisplayRide(sx - 6.5, 5.8, 0.55, '#10B981', 'moto');   // Emerald Superbike
    buildDisplayRide(sx + 6.5, 5.8, -0.55, '#F43F5E', 'atv');   // Crimson Sport ATV

    // Front Fountain & Landscaped Courtyard
    cyl(g, -22, 0.66, D / 2 + 2.2, 2.4, 0.75, marbleMat, 2.6, 24);
    cyl(g, -22, 1.38, D / 2 + 2.2, 2.0, 0.15, L.water, 2.0, 24);
    addGardenBed(g, 2.5, 0.66, D / 2 + 2.0, 5.6, 1.8);
    const l = new THREE.PointLight('#FDE68A', 120, 38, 2); l.position.set(sx, 8.5, 2.5); g.add(l); }
  const lotMat = mx('#1e293b', { roughness: 0.85 });

  // Connected Side & Rear Parking Lot + Two-Lane (IN / OUT) Driveways on BOTH Left & Right Sides!
  const buildSideAndRearParking = (par, sideOffsetX, rearOffsetZ, sideW, sideD, rearW, rearD, quadTag) => {
    const rearFrontEdge = rearOffsetZ + rearD / 2;
    const rearBackEdge = rearOffsetZ - rearD / 2;
    const sideFrontEdge = -2 + sideD / 2;
    const connectedSideD = sideFrontEdge - rearBackEdge;
    const connectedSideCenterZ = (sideFrontEdge + rearBackEdge) / 2;
    const fullW = Math.max(rearW, (sideOffsetX + sideW / 2) * 2);

    // Post-and-Rail Parking Lot Guardrail Helper
    const addParkingRail = (x1, z1, x2, z2) => {
      const len = Math.hypot(x2 - x1, z2 - z1);
      const mxPos = (x1 + x2) / 2, mzPos = (z1 + z2) / 2;
      const ang = Math.atan2(x2 - x1, z2 - z1);
      const rail = put(new THREE.BoxGeometry(0.18, 0.24, len), L.wood, mxPos, 0.56, mzPos, par);
      rail.rotation.y = ang;
      const posts = Math.max(2, Math.floor(len / 3.5));
      for (let i = 0; i <= posts; i++) {
        const t = i / posts;
        bx(par, x1 + (x2 - x1) * t, 0.12, z1 + (z2 - z1) * t, 0.22, 0.68, 0.22, L.wood);
      }
    };

    // 1. Left & Right Side Parking Wings + Two-Lane (IN / OUT) Connecting Driveway on EACH Side!
    [-1, 1].forEach((sDir) => {
      const lx = sDir * sideOffsetX;
      const outerEdgeX = sDir * (sideOffsetX + sideW / 2);
      put(flat(sideW, connectedSideD, Math.max(1, sideW / 6), Math.max(1, connectedSideD / 6)), lotMat, lx, 0.12, connectedSideCenterZ, par).castShadow = false;

      // Guardrail along outer side edge, leaving an 8.4m opening around Z = -12 for the 2-lane side driveway!
      const driveZ = -12.0;
            addParkingRail(outerEdgeX + sDir * 0.35, sideFrontEdge, outerEdgeX + sDir * 0.35, driveZ + 6.5);
      addParkingRail(outerEdgeX + sDir * 0.35, driveZ - 6.5, outerEdgeX + sDir * 0.35, rearBackEdge - 0.35);

        // Painted Side Parking Stalls + Sleek Threshold Strips
      [-6.0, -2.0, 2.0, 6.0].forEach((sz, idx) => {
        const stallX = lx + sDir * (sideW / 2 - 2.6);
        put(flat(4.4, 0.16), L.stripe, stallX, 0.126, sz - 1.75, par).castShadow = false;
        put(flat(4.4, 0.16), L.stripe, stallX, 0.126, sz + 1.75, par).castShadow = false;
        const stallStrip = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.025, 1.8),
          emi(idx % 2 === 0 ? '#38BDF8' : '#FBBF24')
        );
        stallStrip.position.set(stallX - sDir * 1.65, 0.132, sz);
        par.add(stallStrip);
      });

      // Two-Lane Side Driveway + Triangular Asphalt Apron Connecting to ±285m Boulevards
          const sideDriveLen = 36;
      const sdGrp = new THREE.Group();
      sdGrp.position.set(outerEdgeX, 0, driveZ);
      sdGrp.rotation.y = -sDir * (PI / 4);
      par.add(sdGrp);

            const midX = sDir * (sideDriveLen / 2 - 5.5);
      put(flat(sideDriveLen, 8.4, 4, 1), darkRoadMat, midX, 0.118, 0, sdGrp).castShadow = false;
      put(flat(sideDriveLen - 1.5, 0.24), L.gold, midX, 0.124, 0, sdGrp).castShadow = false;

      plaq(sDir === -1 ? '➡ IN' : '⬅ IN', '#FFFFFF', '#181d26', 2.4, 1.5, sDir * 7.5, 0.126, 2.1, 0, sdGrp).rotation.x = -HP;
      plaq(sDir === -1 ? '⬅ OUT' : '➡ OUT', '#FBBF24', '#181d26', 2.4, 1.5, sDir * 7.5, 0.126, -2.1, 0, sdGrp).rotation.x = -HP;

      plaq(`🅿️ ${quadTag} SIDE LOT`, '#38BDF8', '#090d16', 5.2, 0.55, lx, 1.45, sideFrontEdge + 0.35, PI, par);
    });

    // 2. Spacious Rear Parking Deck + Solid Rear Guardrail
    put(flat(fullW, rearD, Math.max(1, fullW / 6), Math.max(1, rearD / 6)), lotMat, 0, 0.12, rearOffsetZ, par).castShadow = false;
    addParkingRail(-fullW / 2 - 0.35, rearBackEdge - 0.35, fullW / 2 + 0.35, rearBackEdge - 0.35);
    bx(par, 0, 0.16, rearFrontEdge, fullW - sideW * 2, 0.14, 0.28, L.bronze);

        [-16, -12, -8, -4, 4, 8, 12, 16].forEach((rx, idx) => {
      const backStallZ = rearBackEdge + 2.8;
      put(flat(0.16, 4.6), L.stripe, rx - 1.75, 0.126, backStallZ, par).castShadow = false;
      put(flat(0.16, 4.6), L.stripe, rx + 1.75, 0.126, backStallZ, par).castShadow = false;
      const stallStrip = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 0.025, 0.28),
        emi(idx % 2 === 0 ? '#FBBF24' : '#38BDF8')
      );
      stallStrip.position.set(rx, 0.132, backStallZ + 1.75);
      par.add(stallStrip);

      const frontStallZ = rearFrontEdge - 2.8;
      put(flat(0.16, 4.6), L.stripe, rx - 1.75, 0.126, frontStallZ, par).castShadow = false;
      put(flat(0.16, 4.6), L.stripe, rx + 1.75, 0.126, frontStallZ, par).castShadow = false;
    });

    [-10, 10].forEach((ax) => {
      plaq('⬅  DRIVE AISLE  ➡', '#FFFFFF', '#1e293b', 4.6, 0.9, ax, 0.128, rearOffsetZ, 0, par).rotation.x = -HP;
    });
    for (let cz = rearBackEdge + 1.2; cz <= rearFrontEdge - 0.8; cz += 1.4) {
      put(flat(2.6, 0.65), L.stripe, 0, 0.127, cz, par).castShadow = false;
    }

    plaq(`🅿️ ${quadTag} REAR PARKING & TAILGATE LOT`, '#FBBF24', '#090d16', 8.4, 0.62, 0, 1.65, rearBackEdge - 0.35, 0, par);
  };
  // Helper: Parked Fan / Meet Car
  const addParkedCar = (par, x, z, ry, colorHex) => {
    const cg = new THREE.Group();
    cg.position.set(x, 0.14, z); cg.rotation.y = ry;
    bx(cg, 0, 0.35, 0, 2.0, 0.68, 4.3, mx(colorHex, { roughness: 0.25, metalness: 0.65 }));
    bx(cg, 0, 1.0, -0.2, 1.65, 0.55, 2.1, mx('#bae6fd', { transparent: true, opacity: 0.55, roughness: 0.1 }));
    [[-0.95, 1.35], [0.95, 1.35], [-0.95, -1.35], [0.95, -1.35]].forEach(([wx, wz]) => {
      const wh = cyl(cg, wx, 0.34, wz, 0.34, 0.26, mx('#111827'), 0.34, 14);
      wh.rotation.z = HP;
    });
    par.add(cg);
  };

  // Helper: Sports Tailgate Bay (Canopy Tent, Smoker Grill, Coolers, Speakers & Folding Chairs)
  const addTailgateBay = (par, x, z, ry, tentColor, teamBadge) => {
    const tg = new THREE.Group();
    tg.position.set(x, 0.14, z); tg.rotation.y = ry;
    [[-1.8, -1.8], [1.8, -1.8], [-1.8, 1.8], [1.8, 1.8]].forEach(([px, pz]) => {
      cyl(tg, px, 0, pz, 0.06, 2.4, L.steel, 0.06, 8);
    });
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(2.75, 1.15, 4), mx(tentColor, { roughness: 0.6 }));
    canopy.rotation.y = PI / 4; canopy.position.y = 2.95; tg.add(canopy);
    plaq(teamBadge, '#FBBF24', '#090d16', 2.8, 0.42, 0, 2.38, 1.85, 0, tg);

    cyl(tg, -1.0, 0.75, 0.6, 0.38, 1.15, mx('#111827', { metalness: 0.7 }), 0.38, 16).rotation.z = HP;
    bx(tg, -1.0, 0, 0.6, 0.9, 0.75, 0.55, L.steel);
    cyl(tg, -0.55, 1.0, 0.6, 0.07, 0.65, L.steel, 0.07, 8);
    put(new THREE.SphereGeometry(0.18, 10, 10), emi('#F97316'), -1.0, 0.95, 0.6, tg);

    bx(tg, 0.35, 0, -0.5, 1.5, 0.76, 0.75, mx('#f8fafc', { roughness: 0.4 }));
    bx(tg, 1.35, 0, 0.7, 0.85, 0.52, 0.52, mx('#0284c7', { roughness: 0.35 }));
    bx(tg, 1.35, 0.52, 0.7, 0.88, 0.08, 0.55, mx('#ffffff'));

    [-1.55, 1.55].forEach((sx) => {
      bx(tg, sx, 0, -1.45, 0.52, 0.95, 0.48, mx('#090d16'));
      put(new THREE.RingGeometry(0.1, 0.16, 16), emi('#38BDF8'), sx, 0.62, -1.2, tg);
    });
    [-0.5, 0.6].forEach((cx) => {
      bx(tg, cx, 0, 1.35, 0.55, 0.44, 0.5, mx(tentColor));
      bx(tg, cx, 0.44, 1.58, 0.55, 0.48, 0.08, mx(tentColor));
    });
    par.add(tg);
  };

  // 1. NW OUTER FLAGSHIP (-218, 218): 202 SUPER ARENA + REAR LOT + SPORTS TAILGATING VILLAGE
  { const g = grp(-218, 218, PI * 0.75), R = 17.5;
    cyl(g, 0, 0.11, 0, R + 1.2, 0.35, L.lime, R + 1.6, 56);
    put(lathe([[R - 2.0, 0.46], [R + 0.3, 0.46], [R + 1.2, 6.8], [R + 0.4, 11.2], [R - 2.8, 11.2], [R - 6.8, 1.2]], 56), L.granite, 0, 0, 0, g).castShadow = true;
    const pressRing = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.5, R + 0.7, 2.0, 56, 1, true), mx('#38bdf8', { transparent: true, opacity: 0.55, roughness: 0.15 }));
    pressRing.position.y = 8.6; g.add(pressRing);
    const upperCrown = new THREE.Mesh(new THREE.TorusGeometry(R + 0.45, 0.32, 10, 56), L.bronze);
    upperCrown.rotation.x = HP; upperCrown.position.y = 11.2; g.add(upperCrown);

    cyl(g, 0, 0.55, 0, R - 6.5, 0.2, mx('#15803d', { roughness: 0.7 }), R - 6.5, 48);
    bx(g, 0, 0.78, 0, 14.5, 0.08, 9.0, mx('#d97706', { roughness: 0.45 }));
    [R - 5.6, R - 4.1, R - 2.6].forEach((sr, idx) => {
      const tier = new THREE.Mesh(new THREE.TorusGeometry(sr, 0.68, 8, 48), mx(idx % 2 ? '#1e3a8a' : '#991b1b'));
      tier.rotation.x = HP; tier.position.y = 1.8 + idx * 1.7; g.add(tier);
    });
    [[-1, -1], [1, -1], [-1, 1]].forEach(([sx, sz]) => {
      cyl(g, sx * 14.2, 11.0, sz * 14.2, 0.26, 8.8, L.steel, 0.38, 10);
      bx(g, sx * 14.2, 19.8, sz * 14.2, 3.4, 1.4, 0.65, emi('#FEF3C7'));
    });

    [-4.2, 4.2].forEach((px) => bx(g, px, 0.46, R + 1.2, 1.8, 6.2, 3.8, L.granite));
    bx(g, 0, 6.66, R + 1.2, 10.6, 1.4, 4.2, L.lime);
    const openArch = new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.45, 10, 24, PI), L.bronze);
    openArch.position.set(0, 3.2, R + 3.1); g.add(openArch);
    put(flat(6.2, 10, 1, 2), mx('#0f172a', { roughness: 0.6 }), 0, 0.48, R - 1.5, g).castShadow = false;
    plaq('🏟️ NW 202 SUPER ARENA & SPORTS', '#38BDF8', '#081226', 10.2, 1.15, 0, 7.35, R + 3.35, 0, g);

    put(flat(16, 18, 2, 2), L.bluestone, 0, 0.12, R + 12.0, g).castShadow = false;
    bx(g, -5.8, 0.12, R + 11.5, 2.2, 1.4, 2.2, L.granite);
    cyl(g, -5.8, 1.52, R + 11.5, 0.45, 1.8, L.bronze, 0.95, 18);
    put(new THREE.SphereGeometry(0.85, 16, 16), emi('#FBBF24'), -5.8, 3.85, R + 11.5, g);
    [-4.2, 4.2].forEach((tx) => {
      bx(g, tx, 0.12, R + 6.5, 2.2, 2.8, 2.0, mx('#0f172a'));
      plaq('TICKETS', '#38BDF8', '#081226', 1.9, 0.38, tx, 2.5, R + 7.55, 0, g);
    });

    buildSideAndRearParking(g, 26.5, -29.5, 13, 22, 46, 18, 'NW ARENA');
    addTailgateBay(g, -24.5, 4.5, HP, '#1d4ed8', '🏈 DC TAILGATE ZONE');
    addTailgateBay(g, 24.5, 4.5, -HP, '#b91c1c', '🏀 202 FAN ZONE');
    addParkedCar(g, -28.8, -6.0, HP, '#1d4ed8');
    addParkedCar(g, 28.8, -6.0, -HP, '#dc2626');
    addTailgateBay(g, -7.5, -29.5, 0, '#1e3a8a', '🔥 GAME DAY GRILL');
    addTailgateBay(g, 7.5, -29.5, 0, '#991b1b', '🎉 VIP TAILGATE');
    addParkedCar(g, -16.0, -35.5, 0, '#F59E0B');
    addParkedCar(g, 16.0, -35.5, 0, '#38BDF8');

    const l = new THREE.PointLight('#38BDF8', 95, 34, 2); l.position.set(0, 5.8, R + 6.5); g.add(l); }
  // 2. NE OUTER FLAGSHIP (218, 218): ARCADE #2 (Rendered by NeGrandArcade2.js) + REAR LOT & NEON HANGOUT
  { const g = grp(218, 218, -PI * 0.75), D = 19;
    buildSideAndRearParking(g, 29.5, -29.5, 13, 20, 48, 18, 'NE ARCADE');
    [-28.0, 28.0].forEach((hx, idx) => {
      bx(g, hx, 0.14, 3.5, 4.2, 0.2, 5.5, mx('#0f172a'));
      bx(g, hx, 0.34, 3.5, 2.2, 0.72, 1.1, mx('#1e1b4b'));
      bx(g, hx, 1.06, 3.5, 2.24, 0.08, 1.14, emi(idx === 0 ? '#00F5D4' : '#FF2A6D'));
      addParkedCar(g, hx + (idx === 0 ? -3.6 : 3.6), -4.5, idx === 0 ? HP : -HP, idx === 0 ? '#00F5D4' : '#A855F7');
    });
    addParkedCar(g, -16.0, -35.5, 0, '#FF2A6D');
    addParkedCar(g, 16.0, -35.5, 0, '#38BDF8');

    const l = new THREE.PointLight('#00F5D4', 95, 34, 2); l.position.set(0, 6.5, D / 2 + 5.5); g.add(l); }


 // --- START: Move Wharf & Ferry Pier to SW Waterfront ---
  // 3. SW OUTER FLAGSHIP (-218, -218): SW WHARF & WINTER X-GAMES PLAZA + WATERFRONT PIER
  { const g = grp(-218, -218, PI * 0.25);
    const pier = grp(-266, -224, PI * 0.5);
    bx(pier, 0, 0.11, 0, 11.5, 0.45, 12.5, L.lime);
    bx(pier, 0, 0.56, 0, 10.0, 7.0, 11.0, mx('#78350f', { roughness: 0.7 }));
    plaq('🐟 WHARF & FERRY PIER', '#38BDF8', '#090d16', 9.2, 1.05, 0, 6.3, 5.7, 0, pier);
// --- END: Move Wharf & Ferry Pier to SW Waterfront ---

    put(flat(18, 18, 2, 2), L.bluestone, 0, 0.12, 18.5, g).castShadow = false;
    const waveArch = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.35, 10, 24, PI * 1.2), emi('#38BDF8'));
    waveArch.position.set(0, 1.4, 17.5); g.add(waveArch);

    buildSideAndRearParking(g, 23.0, -21.5, 13, 20, 44, 18, 'SW WHARF');
    [-21.5, 21.5].forEach((px, idx) => {
      bx(g, px, 0.14, 3.0, 2.6, 0.75, 1.2, L.wood);
      bx(g, px, 0.14, 1.9, 2.6, 0.42, 0.45, L.wood);
      bx(g, px, 0.14, 4.1, 2.6, 0.42, 0.45, L.wood);
      addParkedCar(g, px + (idx === 0 ? -3.6 : 3.6), -4.5, idx === 0 ? HP : -HP, idx === 0 ? '#EC4899' : '#38BDF8');
    });
    addParkedCar(g, -16.0, -27.5, 0, '#10B981');
    addParkedCar(g, 16.0, -27.5, 0, '#F59E0B');

    const l = new THREE.PointLight('#EC4899', 85, 32, 2); l.position.set(0, 6.0, 12); g.add(l); }

  // 4. SE OUTER FLAGSHIP (218, -218): GRIDLOCK DEMOLITION COLISEUM + REAR LOT & PIT CREW PADDOCK
  { const g = grp(218, -218, -PI * 0.25);
    cyl(g, 0, 0.11, 0, 19.0, 0.45, L.lime, 19.5, 48);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(18.0, 16.5, 9.0, 48, 1, true), mx('#334155', { roughness: 0.5, metalness: 0.7, side: THREE.DoubleSide }));
    bowl.position.y = 5.0; g.add(bowl);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(18.0, 0.38, 10, 48), L.bronze);
    rim.rotation.x = HP; rim.position.y = 9.5; g.add(rim);
    bx(g, 0, 0.56, 18.0, 12.5, 7.0, 4.0, mx('#181d26'));
    put(flat(16, 18, 2, 2), L.bluestone, 0, 0.12, 28.0, g).castShadow = false;
    bx(g, 5.5, 0.12, 26.5, 2.4, 0.9, 2.4, L.granite);
    const giantTire = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.42, 10, 24), mx('#111827'));
    giantTire.position.set(5.5, 2.45, 26.5); g.add(giantTire);
    plaq('🏁 GRIDLOCK DEMOLITION COLISEUM', '#F59E0B', '#090d16', 12.0, 1.25, 0, 6.5, 20.2, 0, g);

    buildSideAndRearParking(g, 27.5, -30.5, 13, 22, 46, 18, 'SE PIT');
    [-25.0, 25.0].forEach((px, idx) => {
      bx(g, px, 2.8, 3.5, 4.4, 0.18, 5.5, mx('#7f1d1d'));
      [[-2.0, 1.0], [2.0, 1.0], [-2.0, 6.0], [2.0, 6.0]].forEach(([lx, lz]) => cyl(g, px + lx, 0.14, lz, 0.08, 2.7, L.steel, 0.08, 8));
      addParkedCar(g, px + (idx === 0 ? -4.2 : 4.2), -5.5, idx === 0 ? HP : -HP, idx === 0 ? '#EF4444' : '#F59E0B');
    });
    addParkedCar(g, -16.0, -36.5, 0, '#EF4444');
    addParkedCar(g, 16.0, -36.5, 0, '#10B981');

    const l = new THREE.PointLight('#F59E0B', 95, 34, 2); l.position.set(0, 6.5, 24); g.add(l); }
  // Outer Triangular Forecourt Plazas Connecting ±177m Street Curbs to Flagships + Venue Monument Statues
  [
    { sx: -1, sz: 1,  rot: PI * 0.75,  venue: 'NW', title: '🏆 202 CHAMPIONS MONUMENT', color: '#38BDF8', accent: '#FBBF24' },
    { sx: 1,  sz: 1,  rot: -PI * 0.75, venue: 'NE', title: '🕹️ ZIMU ARCADE TOTEM',     color: '#00F5D4', accent: '#FF2A6D' },
    { sx: -1, sz: -1, rot: PI * 0.25,  venue: 'SW', title: '🛹 POTOMAC WAVE SCULPTURE', color: '#EC4899', accent: '#38BDF8' },
    { sx: 1,  sz: -1, rot: -PI * 0.25, venue: 'SE', title: '🏁 GRIDLOCK PISTON ARCH',   color: '#F59E0B', accent: '#EF4444' }
  ].forEach(({ sx, sz, rot, venue, title, color, accent }) => {
    // 1. Custom Right-Triangle Concrete Plaza Filling the Exact Outer Corner Wedge (±177.25m Curbs)
    const triOuter = new THREE.Shape();
    triOuter.moveTo(sx * 177.25, -sz * 177.25);
    triOuter.lineTo(sx * 195.0,  -sz * 177.25);
    triOuter.lineTo(sx * 177.25, -sz * 195.0);
    triOuter.closePath();
    const triOuterGeo = new THREE.ShapeGeometry(triOuter);
    triOuterGeo.rotateX(-HP);
     const outerPad = put(triOuterGeo, L.granite, 0, 0.118, 0);
    outerPad.castShadow = false;

  // --- START: Fix Venue Monument Statue Comment ---
    // Wide Matching Concrete Forecourt Connector (Zero Grass Gap Between Monument Plaza & Flagship!)
    const connWalk = put(flat(20.0, 28.0, 3, 4), L.granite, sx * 195.5, 0.118, sz * 195.5);
    connWalk.rotation.y = rot;
    connWalk.castShadow = false;

    // 2. Venue Monument Statue on Pedestal (clean sculpture without generic nameplate)
    const mon = grp(sx * 183.5, sz * 183.5, rot);
// --- END: Fix Venue Monument Statue Comment ---
    bx(mon, 0, 0.12, 0, 3.4, 0.65, 3.4, L.granite);
    bx(mon, 0, 0.77, 0, 2.4, 1.35, 2.4, L.bronze);

    if (venue === 'NW') {

      cyl(mon, 0, 2.12, 0, 0.32, 1.4, L.bronze, 0.85, 20);
      put(new THREE.SphereGeometry(0.75, 18, 18), emi(accent), 0, 4.1, 0, mon);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.08, 10, 28), emi(color));
      halo.position.y = 4.1; halo.rotation.x = 0.6; mon.add(halo);
    } else if (venue === 'NE') {
      cyl(mon, 0, 2.12, 0, 0.16, 1.8, L.steel, 0.16, 12);
      put(new THREE.SphereGeometry(0.68, 18, 18), emi(accent), 0, 4.2, 0, mon);
      const crown = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.12, 8, 6), emi(color));
      crown.rotation.x = HP; crown.position.y = 2.4; mon.add(crown);
    } else if (venue === 'SW') {
      const wave = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.26, 10, 28, PI * 1.35), emi(accent));
      wave.position.y = 3.2; mon.add(wave);
      bx(mon, 0, 3.35, 0, 1.9, 0.14, 0.55, emi(color)).rotation.z = 0.35;
    } else {
      cyl(mon, 0, 2.12, 0, 0.72, 1.5, L.steel, 0.72, 20);
      const arch = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.18, 10, 24, PI), emi(color));
      arch.position.y = 3.5; mon.add(arch);
    }
  });

  // Outer District Streetlights & 202 Street-Name Signs Along ±172m & ±285m Avenues
  const outerLamps = [];
  [-240, -144, -60, 60, 144, 240].forEach((coord) => {
    outerLamps.push([coord, 0.12, -277.5], [coord, 0.12, 277.5], [-277.5, 0.12, coord], [277.5, 0.12, coord]);
  });
  [-220, -144, 144, 220].forEach((coord) => {
    outerLamps.push([coord, 0.12, -165.5], [coord, 0.12, 165.5], [-165.5, 0.12, coord], [165.5, 0.12, coord]);
  });
  inst(lathe([ [0.32, 0], [0.16, 0.6], [0.11, 5.2], [0.22, 5.5], [0, 5.7]], 10), mx('#111827', { metalness: 0.7, roughness: 0.3 }), outerLamps, true);
  inst(new THREE.SphereGeometry(0.36, 12, 12), emi('#FEF3C7'), outerLamps.map(([x, , z]) => [x, 5.95, z]), false);

  [
    { x: -165.5, z: 165.5,  ry: 0,   label: '🏀 SUPER ARENA PKWY' },
    { x: 165.5,  z: 165.5,  ry: 0,   label: '🕹️ GRAND ARCADE AVE' },
    { x: -165.5, z: -165.5, ry: PI,  label: '🛹 WHARF & X-GAMES BLVD' },
    { x: 165.5,  z: -165.5, ry: PI,  label: '🏁 COLISEUM WAY' },
    { x: -277.5, z: 240,    ry: HP,  label: '🅿️ NW LOT ENTRANCE ➡' },
    { x: 277.5,  z: 240,    ry: -HP, label: '⬅ NE LOT ENTRANCE 🅿️' },
    { x: -277.5, z: -240,   ry: HP,  label: '🅿️ SW LOT ENTRANCE ➡' },
    { x: 277.5,  z: -240,   ry: -HP, label: '⬅ SE LOT ENTRANCE 🅿️' }
  ].forEach(({ x, z, ry, label }) => {
    cyl(scene, x, 0.12, z, 0.07, 3.4, L.steel, 0.07, 8);
    plaq(label, '#FFFFFF', '#065f46', 3.4, 0.65, x, 3.25, z, ry, scene);
  });

  // ============================================ CIVIC LANDMARK: LIBRARY 202 (-46, -78)
  { const g = grp(-46, -78, 0), W = 34, D = 22;
    const steelBlack = mx('#111827', { roughness: 0.28, metalness: 0.82 });
    const libGlass   = mx('#bae6fd', { transparent: true, opacity: 0.34, roughness: 0.06, metalness: 0.85, depthWrite: false });
    const warmWood   = mx('#b45309', { roughness: 0.38, metalness: 0.15 });
    const warmGlow   = emi('#FDE68A');

    // Limestone Civic Plinth + Connecting Bluestone Walkways (Front Plaza + Side Link to South Avenue)
    bx(g, 0, 0.11, 0, W + 3.6, 0.45, D + 3.6, L.lime);
    put(flat(9.0, 14.0, 2, 3), L.bluestone, 0, 0.125, D / 2 + 7.5, g).castShadow = false;
    put(flat(28.0, 6.4, 5, 1), L.bluestone, 28.0, 0.125, D / 2 + 12.0, g).castShadow = false;

    // Ground-Floor Recessed Glass Lobby + Steel Colonnade + Gold Double Entrance Doors
    bx(g, 0, 0.56, 0, W - 2.4, 4.4, D - 2.4, libGlass);
    bx(g, 0, 0.56, -D / 2 + 1.4, W - 2.6, 4.4, 0.5, L.granite);
    bx(g, 0, 0.56, D / 2 - 1.15, 4.4, 3.6, 0.24, L.bronze);
    bx(g, 0, 0.65, D / 2 - 1.05, 3.8, 3.3, 0.10, warmGlow);

    // Cantilevered Upper Steel & Glass Reading Floors (2nd & 3rd Levels)
    bx(g, 0, 4.96, 0, W, 0.55, D, steelBlack);
    bx(g, 0, 5.51, 0, W - 0.6, 7.6, D - 0.6, libGlass);
    bx(g, 0, 9.15, 0, W - 0.4, 0.42, D - 0.4, steelBlack);
    bx(g, 0, 13.11, 0, W + 0.8, 0.85, D + 0.8, steelBlack);

    // Miesian Vertical Steel I-Beam Mullions Around All 4 Sides
    for (let mxPos = -W / 2 + 0.4; mxPos <= W / 2 - 0.4; mxPos += 2.75) {
      bx(g, mxPos, 0.56, D / 2 - 0.1, 0.24, 12.6, 0.32, steelBlack);
      bx(g, mxPos, 0.56, -D / 2 + 0.1, 0.24, 12.6, 0.32, steelBlack);
    }
    for (let mzPos = -D / 2 + 0.4; mzPos <= D / 2 - 0.4; mzPos += 2.75) {
      bx(g, -W / 2 + 0.1, 0.56, mzPos, 0.32, 12.6, 0.24, steelBlack);
      bx(g, W / 2 - 0.1, 0.56, mzPos, 0.32, 12.6, 0.24, steelBlack);
    }

    // Visible Interior Bookshelves, Reading Desks & Warm Glow Through Glass
    [-10, -4, 4, 10].forEach((bxPos) => {
      bx(g, bxPos, 5.55, -2.5, 1.1, 3.1, 4.8, warmWood);
      bx(g, bxPos, 9.58, -2.5, 1.1, 3.1, 4.8, warmWood);
      bx(g, bxPos, 5.55, 4.8, 2.4, 0.78, 1.1, warmWood);
      bx(g, bxPos, 6.38, 4.8, 0.45, 0.35, 0.25, warmGlow);
    });
    bx(g, 0, 12.85, 0, W - 4, 0.12, D - 4, warmGlow);

    plaq('📚 LIBRARY 202 • DISTRICT #202', '#FBBF24', '#090d16', 18.5, 1.15, 0, 5.25, D / 2 + 0.28, 0, g);
    addGardenBed(g, -9.5, 0.56, D / 2 + 1.1, 6.2, 1.5);
    addGardenBed(g, 9.5, 0.56, D / 2 + 1.1, 6.2, 1.5);
    const libLight = new THREE.PointLight('#FDE68A', 90, 32, 2);
    libLight.position.set(0, 4.6, D / 2 + 3.5);
    g.add(libLight);
  }

  // ============================================ CIVIC LANDMARK: LIBRARY 202 (-46, -78)
  { const g = grp(-46, -78, 0), W = 34, D = 22;
    const steelBlack = mx('#111827', { roughness: 0.28, metalness: 0.82 });
    const libGlass   = mx('#bae6fd', { transparent: true, opacity: 0.34, roughness: 0.06, metalness: 0.85, depthWrite: false });
    const warmWood   = mx('#b45309', { roughness: 0.38, metalness: 0.15 });
    const warmGlow   = emi('#FDE68A');

    // Limestone Civic Plinth + Connecting Bluestone Walkways (Front Plaza + Side Link to South Avenue)
    bx(g, 0, 0.11, 0, W + 3.6, 0.45, D + 3.6, L.lime);
    put(flat(9.0, 14.0, 2, 3), L.bluestone, 0, 0.125, D / 2 + 7.5, g).castShadow = false;
    put(flat(28.0, 6.4, 5, 1), L.bluestone, 28.0, 0.125, D / 2 + 12.0, g).castShadow = false;

    // Ground-Floor Recessed Glass Lobby + Steel Colonnade + Gold Double Entrance Doors
    bx(g, 0, 0.56, 0, W - 2.4, 4.4, D - 2.4, libGlass);
    bx(g, 0, 0.56, -D / 2 + 1.4, W - 2.6, 4.4, 0.5, L.granite);
    bx(g, 0, 0.56, D / 2 - 1.15, 4.4, 3.6, 0.24, L.bronze);
    bx(g, 0, 0.65, D / 2 - 1.05, 3.8, 3.3, 0.10, warmGlow);

    // Cantilevered Upper Steel & Glass Reading Floors (2nd & 3rd Levels)
    bx(g, 0, 4.96, 0, W, 0.55, D, steelBlack);
    bx(g, 0, 5.51, 0, W - 0.6, 7.6, D - 0.6, libGlass);
    bx(g, 0, 9.15, 0, W - 0.4, 0.42, D - 0.4, steelBlack);
    bx(g, 0, 13.11, 0, W + 0.8, 0.85, D + 0.8, steelBlack);

    // Miesian Vertical Steel I-Beam Mullions Around All 4 Sides
    for (let mxPos = -W / 2 + 0.4; mxPos <= W / 2 - 0.4; mxPos += 2.75) {
      bx(g, mxPos, 0.56, D / 2 - 0.1, 0.24, 12.6, 0.32, steelBlack);
      bx(g, mxPos, 0.56, -D / 2 + 0.1, 0.24, 12.6, 0.32, steelBlack);
    }
    for (let mzPos = -D / 2 + 0.4; mzPos <= D / 2 - 0.4; mzPos += 2.75) {
      bx(g, -W / 2 + 0.1, 0.56, mzPos, 0.32, 12.6, 0.24, steelBlack);
      bx(g, W / 2 - 0.1, 0.56, mzPos, 0.32, 12.6, 0.24, steelBlack);
    }

    // Visible Interior Bookshelves, Reading Desks & Warm Glow Through Glass
    [-10, -4, 4, 10].forEach((bxPos) => {
      bx(g, bxPos, 5.55, -2.5, 1.1, 3.1, 4.8, warmWood);
      bx(g, bxPos, 9.58, -2.5, 1.1, 3.1, 4.8, warmWood);
      bx(g, bxPos, 5.55, 4.8, 2.4, 0.78, 1.1, warmWood);
      bx(g, bxPos, 6.38, 4.8, 0.45, 0.35, 0.25, warmGlow);
    });
    bx(g, 0, 12.85, 0, W - 4, 0.12, D - 4, warmGlow);

    plaq('📚 LIBRARY 202 • DISTRICT #202', '#FBBF24', '#090d16', 18.5, 1.15, 0, 5.25, D / 2 + 0.28, 0, g);
    addGardenBed(g, -9.5, 0.56, D / 2 + 1.1, 6.2, 1.5);
    addGardenBed(g, 9.5, 0.56, D / 2 + 1.1, 6.2, 1.5);
    const libLight = new THREE.PointLight('#FDE68A', 90, 32, 2);
    libLight.position.set(0, 4.6, D / 2 + 3.5);
    g.add(libLight);
  }

  // ============================================ UNIVERSAL DIAGONAL PATHWAY STOREFRONT SYSTEM (NW, NE, SW, SE)
  // Places stores parallel to each diagonal walkway + automatically lays a connecting bluestone path to the front door!
  const QUAD_PATH_CONFIGS = [
    { quad: 'NW', sx: -1, sz: 1,  faceStoreSide: PI / 4,      faceBankSide: 3 * PI / 4 },
    { quad: 'NE', sx: 1,  sz: 1,  faceStoreSide: -PI / 4,     faceBankSide: -3 * PI / 4 },
    { quad: 'SW', sx: -1, sz: -1, faceStoreSide: 3 * PI / 4,  faceBankSide: PI / 4 },
    { quad: 'SE', sx: 1,  sz: -1, faceStoreSide: -3 * PI / 4, faceBankSide: -PI / 4 }
  ];

  const placeAlongQuadPath = (qCfg, distAlongPath, side = 1, setback = 11.5, doorWidth = 10.6) => {
    const perpX = qCfg.sx * side;
    const perpZ = -qCfg.sz * side;
    const x = qCfg.sx * distAlongPath + perpX * (setback * 0.7071);
    const z = qCfg.sz * distAlongPath + perpZ * (setback * 0.7071);
    const rotY = side === 1 ? qCfg.faceStoreSide : qCfg.faceBankSide;
    const g = grp(x, z, rotY);

    // Automatic Bluestone Connecting Walkway from Building Front (+Z) Straight to Main Diagonal Path
    const walk = put(flat(doorWidth, setback - 1.5, 2, 2), L.bluestone, 0, 0.118, (setback - 1.5) / 2 + 2.5, g);
    walk.castShadow = false;
    return g;
  };
  window.placeAlongQuadPath = placeAlongQuadPath;
  window.QUAD_PATH_CONFIGS = QUAD_PATH_CONFIGS;

  QUAD_PATH_CONFIGS.forEach((qCfg) => {
    const { quad } = qCfg;

     const addOutdoorDiningSet = (par, tx, tz, withUmbrella = true) => {
      const tbl = new THREE.Group();
      tbl.position.set(tx, 0.15, tz);
      cyl(tbl, 0, 0, 0, 0.28, 0.05, L.steel, 0.32, 14);
      cyl(tbl, 0, 0.05, 0, 0.05, 0.72, L.steel, 0.05, 10);
      cyl(tbl, 0, 0.77, 0, 0.64, 0.06, L.granite, 0.64, 20);
      if (withUmbrella) {
        cyl(tbl, 0, 0.83, 0, 0.03, 1.55, L.bronze, 0.03, 8);
        const umb = new THREE.Mesh(new THREE.ConeGeometry(1.18, 0.42, 16), L.awn);
        umb.position.y = 2.38; tbl.add(umb);
      }
      [-0.85, 0.85].forEach((cx) => {
        bx(tbl, cx, 0, 0, 0.42, 0.44, 0.42, L.bronze);
        bx(tbl, cx + (cx > 0 ? 0.18 : -0.18), 0.44, 0, 0.06, 0.46, 0.42, L.bronze);
        const wp = new THREE.Vector3(cx, 0.56, 0);
        tbl.localToWorld(wp);
        window.plazaSeats?.push({ x: wp.x, y: wp.y, z: wp.z, isVip: false });
      });
      par.add(tbl);
    };

    // Slot 1 (Store Side, d = 70): Go-Go Carryout & Grill — Flush Concrete Base + Front Window Dining & Side Hangout Patios
    const cg = placeAlongQuadPath(qCfg, 70, 1, 12.2, 10.2);
    put(flat(15.6, 11.4, 3, 2), L.granite, 0, 0.125, 0.6, cg).castShadow = false; // Flush Concrete Patio Base
    bx(cg, 0, 0.13, 0, 9.0, 5.0, 7.0, L.brick);
    const barrelRoof = new THREE.Mesh(new THREE.CylinderGeometry(3.65, 3.65, 9.2, 24, 1, false, 0, PI), L.bronze);
    barrelRoof.rotation.z = HP; barrelRoof.rotation.y = HP; barrelRoof.position.set(0, 5.13, 0);
    cg.add(barrelRoof);
    const roundAwning = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 8.8, 18, 1, false, 0, PI), L.awn);
    roundAwning.rotation.z = HP; roundAwning.rotation.y = HP; roundAwning.position.set(0, 2.95, 3.55);
    cg.add(roundAwning);

    [-1.25, 1.25].forEach((cx) => cyl(cg, cx, 0.13, 3.65, 0.22, 3.1, L.bronze, 0.26, 16));
    bx(cg, 0, 0.13, 3.54, 1.8, 2.7, 0.12, L.bronze);
    bx(cg, 0, 1.28, 3.58, 1.35, 2.1, 0.08, L.glass);
    [-2.75, 2.75].forEach((wx) => {
      bx(cg, wx, 0.98, 3.54, 2.0, 1.5, 0.12, L.bronze);
      bx(cg, wx, 1.08, 3.58, 1.65, 1.25, 0.08, emi('#FDE68A'));
      const archWin = new THREE.Mesh(new THREE.CircleGeometry(0.82, 20, 0, PI), emi('#FDE68A'));
      archWin.position.set(wx, 1.70, 3.62); cg.add(archWin);
      const archRim = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.1, 8, 20, PI), L.bronze);
      archRim.position.set(wx, 1.70, 3.62); cg.add(archRim);
      // Eating Tables Directly in Front of Each Window
      addOutdoorDiningSet(cg, wx, 5.15, true);
    });
    // Side Hangout & Eating Patio Areas on Both Sides of Carryout
    [-6.1, 6.1].forEach((sx) => {
      addOutdoorDiningSet(cg, sx, -1.3, true);
      addOutdoorDiningSet(cg, sx, 1.7, true);
    });
    plaq(`🍗 GO-GO CARRYOUT • ${quad}`, '#FBBF24', '#450a0a', 8.2, 0.85, 0, 4.55, 3.65, 0, cg);

    const fryCup = new THREE.Group();
    fryCup.position.set(0, 8.75, 0);
    cyl(fryCup, 0, 0, 0, 0.85, 1.85, mx('#dc2626', { roughness: 0.3 }), 1.25, 24);
    const cupRim = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.1, 10, 24), L.bronze);
    cupRim.rotation.x = HP; cupRim.position.y = 1.85; fryCup.add(cupRim);
    for (let i = -3; i <= 3; i++) {
      const fry = cyl(fryCup, i * 0.24, 1.55, (i % 2) * 0.18, 0.11, 1.45 + (Math.abs(i) % 2) * 0.25, emi('#FBBF24'), 0.13, 8);
      fry.rotation.z = -i * 0.11;
    }
    cg.add(fryCup);

    // Slot 2 (Store Side, d = 86): Quadrant Mini-Arcade & TCG Lounge — Flush Concrete Base (No Raised Platform)
    const mg = placeAlongQuadPath(qCfg, 86, 1, 12.2, 10.8);
    put(flat(11.4, 9.2, 2, 2), L.granite, 0, 0.125, 0, mg).castShadow = false;
    bx(mg, 0, 0.13, 0, 9.2, 5.4, 7.2, mx('#0f172a', { roughness: 0.32, metalness: 0.55 }));
    [-4.6, 4.6].forEach((tx) => {
      cyl(mg, tx, 0.13, 3.3, 0.95, 5.6, mx('#1e1b4b', { roughness: 0.3 }), 0.95, 20);
      [1.5, 3.5, 5.3].forEach((ry) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.08, 8, 24), emi('#00F5D4'));
        ring.rotation.x = HP; ring.position.set(tx, ry, 3.3); mg.add(ring);
      });
    });
    const arcadeDome = new THREE.Mesh(
      new THREE.SphereGeometry(4.1, 28, 16, 0, PI * 2, 0, PI * 0.48),
      mx('#00F5D4', { transparent: true, opacity: 0.55, roughness: 0.12, emissive: '#0891b2', emissiveIntensity: 0.5 })
    );
    arcadeDome.position.set(0, 5.5, 0); arcadeDome.scale.set(1.1, 0.65, 0.85);
    mg.add(arcadeDome);

    bx(mg, 0, 0.13, 3.66, 2.0, 2.6, 0.12, emi('#00F5D4'));
    bx(mg, 0, 1.28, 3.7, 1.5, 2.1, 0.08, L.glass);
    const doorArch = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.12, 8, 20, PI), emi('#00F5D4'));
    doorArch.position.set(0, 2.72, 3.7); mg.add(doorArch);
    [-2.75, 2.75].forEach((wx, wIdx) => {
      const portGlass = new THREE.Mesh(new THREE.CircleGeometry(1.05, 24), emi(wIdx === 0 ? '#FF2A6D' : '#38BDF8'));
      portGlass.position.set(wx, 1.92, 3.68); mg.add(portGlass);
      const portRim = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.12, 10, 24), L.bronze);
      portRim.position.set(wx, 1.92, 3.7); mg.add(portRim);
    });
    plaq(`🕹️ ${quad} MINI-ARCADE & TCG`, '#00F5D4', '#090d16', 8.4, 0.85, 0, 4.62, 3.76, 0, mg);

    const pad = new THREE.Group();
    pad.position.set(0, 8.5, 0.2);
    pad.rotation.x = 0.32;
    const padCenter = cyl(pad, 0, 0.25, 0, 1.15, 0.48, mx('#1e293b', { roughness: 0.22, metalness: 0.65 }), 1.15, 24);
    padCenter.scale.set(1.55, 1, 0.85);
    [-1.45, 1.45].forEach((gx) => {
      const grip = cyl(pad, gx, 0.05, 0.45, 0.42, 1.35, mx('#0f172a', { roughness: 0.28 }), 0.34, 16);
      grip.rotation.x = HP * 0.82; grip.rotation.z = gx > 0 ? -0.32 : 0.32;
      put(new THREE.SphereGeometry(0.24, 14, 14), emi('#38BDF8'), gx * 0.55, 0.78, 0.08, pad);
    });
    [[1.05, -0.32, '#FBBF24'], [1.34, -0.08, '#FF2A6D'], [1.05, 0.16, '#00F5D4'], [0.76, -0.08, '#38BDF8']].forEach(([bxX, bxZ, col]) => {
      put(new THREE.SphereGeometry(0.16, 12, 12), emi(col), bxX, 0.76, bxZ, pad);
    });
    mg.add(pad);

    // Slot 3 (Opposite Side, d = 76): Twooh Two Bank & Realty Branch — Bank-Themed Marble Facade & Arched Side Windows
    const bg = placeAlongQuadPath(qCfg, 76, -1, 13.5, 11.2);
    const bankMarble = mx('#f8fafc', { roughness: 0.22, metalness: 0.12 });
    put(flat(13.6, 10.2, 3, 2), L.granite, 0, 0.125, 0.4, bg).castShadow = false;
    bx(bg, 0, 0.13, 0, 11.2, 6.2, 8.0, bankMarble);
    bx(bg, 0, 6.33, 0, 11.8, 0.55, 8.6, L.bronze);
    // Classical Bank Pediment & Gold Vault Crown
    const pediment = new THREE.Mesh(new THREE.ConeGeometry(6.2, 1.8, 4), bankMarble);
    pediment.rotation.y = PI / 4; pediment.scale.set(1.28, 1, 0.92); pediment.position.set(0, 7.65, 0);
    bg.add(pediment);
    // Front Classical Bank Columns & Vault Double Doors
    [-4.6, -2.2, 2.2, 4.6].forEach((cx) => {
      cyl(bg, cx, 0.13, 4.25, 0.32, 6.1, bankMarble, 0.38, 16);
      bx(bg, cx, 0.13, 4.25, 0.92, 0.35, 0.92, L.bronze);
    });
    bx(bg, 0, 0.13, 4.04, 2.4, 3.4, 0.16, L.bronze);
    bx(bg, 0, 1.65, 4.10, 1.85, 2.6, 0.08, L.glass);
    // Bank-Themed Arched Windows on BOTH Front & Sides
    [-3.4, 3.4].forEach((wx) => {
      bx(bg, wx, 1.4, 4.04, 1.5, 2.4, 0.14, L.bronze);
      bx(bg, wx, 1.5, 4.08, 1.18, 2.1, 0.08, emi('#FDE68A'));
    });
    [-5.64, 5.64].forEach((sx) => {
      [-2.0, 0, 2.0].forEach((sz) => {
        bx(bg, sx, 1.4, sz, 0.14, 2.5, 1.35, L.bronze);
        bx(bg, sx + (sx > 0 ? 0.04 : -0.04), 1.5, sz, 0.08, 2.2, 1.05, emi('#FDE68A'));
      });
    });
    plaq(`🏦 TWOOH TWO BANK • ${quad}`, '#FBBF24', '#090d16', 9.6, 0.88, 0, 5.55, 4.45, 0, bg);
  });

  const gravelMat = mx('#78716c', { roughness: 0.92 });
  [
           { quad: 'NW', type: 'CREEK', title: '🏞️ NW ROCK CREEK FISHING',     x: -204, z: 106,  ry: 0 },
    { quad: 'NE', type: 'POND',  title: '🪷 NE LOTUS KOI POND',          x: 204,  z: 106,  ry: 0 },
    { quad: 'SW', type: 'LAKE',  title: '🌊 SW POTOMAC BASIN LAKE',      x: -204, z: -106, ry: PI },
    { quad: 'SE', type: 'COVE',  title: '🌿 SE ANACOSTIA RIVER COVE',    x: 204,  z: -106, ry: PI }

  ].forEach((f) => {
    const fg = grp(f.x, f.z, f.ry);
    put(flat(3.6, 36, 1, 8), gravelMat, 0, 0.115, 25.0, fg).castShadow = false;
    for (let sz = 8; sz <= 41; sz += 3.2) {
      put(flat(1.8, 1.1), L.granite, sz % 6.4 < 3.2 ? -0.45 : 0.45, 0.118, sz, fg).castShadow = false;
    }

    if (f.type === 'CREEK') {
      put(flat(34, 9.5, 4, 1), L.water, 0, 0.112, -5.5, fg).castShadow = false;
      const bend = put(flat(18, 8.5, 2, 1), L.water, 14, 0.112, -9.5, fg);
      bend.rotation.y = 0.45; bend.castShadow = false;
      [[-11, -1.5, 1.3], [9, -1.2, 1.1], [-6, -10.5, 1.5], [12, -11.5, 1.2]].forEach(([bxPos, bzPos, r]) => {
        put(new THREE.DodecahedronGeometry(r, 1), L.granite, bxPos, r * 0.45, bzPos, fg);
      });
    } else if (f.type === 'POND') {
      cyl(fg, 0, 0.112, -7.0, 12.5, 0.22, L.water, 13.0, 36);
      [[-5, -5], [6, -8], [-3, -12], [5, -13], [0, -15]].forEach(([lx, lz]) => {
        cyl(fg, lx, 0.23, lz, 1.15, 0.05, mx('#15803d', { roughness: 0.6 }), 1.15, 16);
      });
    } else if (f.type === 'LAKE') {
      const sandRim = new THREE.Mesh(new THREE.CylinderGeometry(18.5, 19.2, 0.18, 40), mx('#d6c7a1', { roughness: 0.85 }));
      sandRim.position.set(0, 0.11, -9.5); sandRim.scale.set(1.35, 1, 0.85); fg.add(sandRim);
      const lake = new THREE.Mesh(new THREE.CylinderGeometry(16.8, 17.2, 0.22, 40), L.water);
      lake.position.set(0, 0.12, -9.5); lake.scale.set(1.35, 1, 0.85); fg.add(lake);
    } else {
      cyl(fg, -3, 0.112, -8.0, 13.5, 0.22, L.water, 14.0, 32);
      cyl(fg, 8, 0.112, -6.5, 9.5, 0.22, L.water, 10.0, 28);
      [[-13, -3], [-11, -12], [14, -3], [12, -12]].forEach(([rx, rz]) => {
        for (let i = 0; i < 5; i++) {
          cyl(fg, rx + (i - 2) * 0.35, 0.12, rz + (i % 2) * 0.3, 0.06, 1.85, mx('#166534'), 0.04, 6);
        }
      });
    }

    bx(fg, 0, 0.35, 2.5, 4.6, 0.4, 11.5, L.wood);
    plaq(f.title, '#34D399', '#064e3b', 5.6, 0.78, 0, 2.45, 7.8, 0, fg);
  });

  // ------------------------------------------------- instanced trees (cherry + elm)
  const treeList = [];
  for (let z = -145; z <= 145; z += 24) if (Math.abs(z) > 16) { treeList.push({ x: -14, z, c: true }, { x: 14, z, c: true }, { x: -75, z, c: false }, { x: 75, z, c: false }); }
  for (let x = -145; x <= 145; x += 26) if (Math.abs(x) > 16) treeList.push({ x, z: -90, c: true }, { x, z: 90, c: true });
  { const trunkGeo = lathe([[0, 0], [0.6, 0], [0.52, 1.2], [0.4, 3.2], [0.28, 5.2], [0, 5.5]], 10); scaleUV(trunkGeo, 3, 2);
    const trunks = new THREE.InstancedMesh(trunkGeo, L.bark, treeList.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), C = 30;
    const leafG = new THREE.PlaneGeometry(2.6, 2.6), nC = treeList.filter((t) => t.c).length, nE = treeList.length - nC;
      // AI Traffic Loop (Follows the ±84m Plaza Ring & ±154m Outer Boulevards cleanly with bumper collision braking)
      const carBody = new THREE.BoxGeometry(2.1, 1.05, 4.2);
      
const colors = ['#EF4444', '#38BDF8', '#F59E0B', '#10B981', '#A855F7'];

  const RING_ROUTES = [
    { r: 84,  lane: 3.1,  dir: 1,  speed: 13 },  // Inner Central Ring (Clockwise)
    { r: 84,  lane: -3.1, dir: -1, speed: 12 },  // Inner Central Ring (Counter-Clockwise)
    { r: 154, lane: 3.2,  dir: 1,  speed: 16 },  // Outer Boulevard (Clockwise)
    { r: 154, lane: -3.2, dir: -1, speed: 15 }   // Outer Boulevard (Counter-Clockwise)
  ];
  const aiCars = [];
  for (let i = 0; i < 16; i++) {
    const car = new THREE.Group(); put(carBody, mx(colors[i % 5], { roughness: 0.3, metalness: 0.5, envMapIntensity: 1.2 }), 0, 0.55, 0, car);scene.add(car);
    const rt = RING_ROUTES[i % RING_ROUTES.length];
    const perim = (rt.r * 2) * 4;
    const progress = ((Math.floor(i / RING_ROUTES.length) / 4) * perim) % perim;
    aiCars.push({ mesh: car, rt, progress, perim });
  }

  // Cherry blossoms disabled per design (clear sky); toggleable Rain kept intact
  const rainCount = 900, rainPos = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i++) { rainPos[i * 3] = (Math.random() - 0.5) * 90; rainPos[i * 3 + 1] = Math.random() * 45; rainPos[i * 3 + 2] = (Math.random() - 0.5) * 90; }
  const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainSystem = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: '#AACAFF', size: 0.4, transparent: true, opacity: 0.7, visible: false })); scene.add(rainSystem);

  // -------------------- time-of-day + weather state --------------------
  const cur = { top: V3(...MODES.GOLDEN.top), mid: V3(...MODES.GOLDEN.mid), hor: V3(...MODES.GOLDEN.hor), fog: new THREE.Color(MODES.GOLDEN.fog), amb: 0.9, sun: 2.1, hemi: 0.85, lamp: 0, win: 0.1 };
  let focus = null; const tmpC = new THREE.Color();
  const envState = {
    isRaining: false, timeMode: 'GOLDEN',
    cycleTimeMode() { const order = ['GOLDEN', 'NIGHT', 'NOON']; this.timeMode = order[(order.indexOf(this.timeMode) + 1) % 3]; return this.timeMode; },
    toggleRain() { this.isRaining = !this.isRaining; rainSystem.visible = this.isRaining; return this.isRaining; }
  };
  const lerpN = (a, b, k) => a + (b - a) * k;
  buildQuadrantNeighborhoods(scene);
  const updateQuadrantWater = attachQuadrantWaterOverhaul(scene, renderer, L.water);
  const proceduralWorldLife = createProceduralWorldLife(scene);
  function updateEnvironment(dt) {
    const T = MODES[envState.timeMode], k = 1 - Math.exp(-dt * 2.5), wet = envState.isRaining ? 0.7 : 1;
    cur.top.lerp(V3(...T.top), k); cur.mid.lerp(V3(...T.mid), k); cur.hor.lerp(V3(...T.hor), k); skyU.top.value.copy(cur.top); skyU.mid.value.copy(cur.mid); skyU.hor.value.copy(cur.hor);
    cur.fog.lerp(tmpC.set(envState.isRaining ? '#8aa3b8' : T.fog), k); scene.fog.color.copy(cur.fog); scene.fog.near = lerpN(scene.fog.near, envState.isRaining ? 65 : 130, k); scene.fog.far = lerpN(scene.fog.far, envState.isRaining ? 280 : 480, k);
        cur.sun = lerpN(cur.sun, (T.sunI ?? 2.4) * wet, k); sun.intensity = cur.sun;
    if (T.hemiSky) { cur.hemiSky = cur.hemiSky || new THREE.Color(); cur.hemiGnd = cur.hemiGnd || new THREE.Color(); cur.hemiSky.lerp(tmpC.set(T.hemiSky), k); cur.hemiGnd.lerp(tmpC.set(T.hemiGnd), k); hemi.color.copy(cur.hemiSky); hemi.groundColor.copy(cur.hemiGnd); }
    cur.hemi = lerpN(cur.hemi ?? 1.1, T.hemiI ?? 1.1, k); hemi.intensity = cur.hemi;
    cur.win = lerpN(cur.win, T.win ?? 0.1, k); L.setWindowGlow?.(cur.win);
        window.updateNeighborhoodLighting?.(envState.timeMode, focus?.position || null);


  return {
    envState,
    materials: L,
    setFocus(root) { focus = root || null; },
    proceduralWorldLife,
    updateEnvironment,
    
    updateWorld(elapsed, dt) {
      const fx = focus ? focus.position.x : 0, fz = focus ? focus.position.z : 0;
            window.updateNeighborhoodAnimations?.(dt, focus?.position || null, focus?.position || null);
      if (focus) { sun.position.set(fx + SUNOFF.x, SUNOFF.y, fz + SUNOFF.z); sun.target.position.set(fx, 0, fz); sun.target.updateMatrixWorld(); }
      if (envState.isRaining) { rainSystem.position.set(fx, 0, fz); const ra = rainSystem.geometry.attributes.position; for (let i = 0; i < rainCount; i++) { ra.array[i * 3 + 1] -= 32 * dt; if (ra.array[i * 3 + 1] < 0) ra.array[i * 3 + 1] = 45; } ra.needsUpdate = true; }

      // Advance AI cars along the 4-sided ring roads with 90° corner turns & front-bumper collision braking
      const getRingPose = (rt, prog) => {
        const side = rt.r * 2;
        const d = ((prog % (side * 4)) + (side * 4)) % (side * 4);
        const seg = Math.floor(d / side);
        const t = (d % side) - rt.r;
        const off = rt.r + rt.lane * rt.dir;
        if (seg === 0) return { x: t, z: -off, yaw: Math.PI / 2 };
        if (seg === 1) return { x: off, z: t, yaw: 0 };
        if (seg === 2) return { x: -t, z: off, yaw: -Math.PI / 2 };
        return { x: -off, z: -t, yaw: Math.PI };
      };

      for (const c of aiCars) {
        let blocked = false;
        for (const other of aiCars) {
          if (c === other) continue;
          const dist = c.mesh.position.distanceTo(other.mesh.position);
          if (dist < 11) {
            const toOtherX = other.mesh.position.x - c.mesh.position.x;
            const toOtherZ = other.mesh.position.z - c.mesh.position.z;
            const fwdX = Math.sin(c.mesh.rotation.y);
            const fwdZ = Math.cos(c.mesh.rotation.y);
            if (toOtherX * fwdX + toOtherZ * fwdZ > 4.5) { blocked = true; break; }
          }
        }
        if (!blocked) c.progress += c.rt.dir * c.rt.speed * dt;
        const pose = getRingPose(c.rt, c.progress);
        c.mesh.position.set(pose.x, 0.14, pose.z);
        c.mesh.rotation.y = c.rt.dir === 1 ? pose.yaw : pose.yaw + Math.PI;
      }
      updateQuadrantWater?.(elapsed, dt, focus?.position || null, window.camera?.position || null, { top: cur.top, hor: cur.hor });
      proceduralWorldLife.update(elapsed);
      animators.forEach((f) => f(elapsed));
    }
  };
  }
}
}