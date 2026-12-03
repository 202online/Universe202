// Universe202/World/ProceduralMaterials.js
// Procedural PBR material library (no external files): each surface gets an albedo map plus ONE packed
// map (R = bump height, G = roughness) so every material stays at 2 textures. Local three.js only.
import * as THREE from 'three';

let _seed = 11;
export const rn = () => (_seed = (_seed * 16807) % 2147483647) / 2147483647;
export const rr = (a, b) => a + rn() * (b - a);

const canv = (n) => { const c = document.createElement('canvas'); c.width = c.height = n; return [c, c.getContext('2d')]; };

export function createMaterialLibrary({ anisotropy = 8, size = 1024 } = {}) {
  const tex = (c, srgb) => {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = anisotropy;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const finish = (a, x, n, rough = [0.55, 0.92], bump = 1) => {
    for (let i = 0; i < (n * n) / 18; i++) { // micro-grain
      const v = (rn() * 255) | 0;
      x.fillStyle = `rgba(${v},${v},${v},.05)`;
      x.fillRect(rn() * n, rn() * n, 1 + rn() * 2, 1 + rn() * 2);
    }
    const d = x.getImageData(0, 0, n, n).data, [p, px] = canv(n), o = px.createImageData(n, n), e = o.data;
    for (let i = 0; i < d.length; i += 4) {
      const l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255;
      e[i] = Math.min(255, l * 255 * bump);
      e[i + 1] = (rough[0] + (1 - l) * (rough[1] - rough[0])) * 255;
      e[i + 2] = 0; e[i + 3] = 255;
    }
    px.putImageData(o, 0, 0);
    return { map: tex(a, true), pk: tex(p, false) };
  };
  const pbr = (n, paint, rough, bump) => { const [a, x] = canv(n); paint(x, n); return finish(a, x, n, rough, bump); };
  const mat = (t, o = {}) => new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.pk, bumpScale: o.bs ?? 2, roughnessMap: t.pk, roughness: 1, envMapIntensity: 0.6, ...o.p });
  const speck = (x, n, c1, c2, cnt) => { for (let i = 0; i < cnt; i++) { x.fillStyle = rn() < 0.5 ? c1 : c2; x.fillRect(rn() * n, rn() * n, 1 + rn() * 2, 1 + rn() * 2); } };

  const wallBrick = (x, n) => { x.fillStyle = '#4a2a22'; x.fillRect(0, 0, n, n); for (let r = 0; r < n / 32; r++) for (let c = -1; c < n / 96 + 1; c++) { const o = r % 2 ? 48 : 0, v = (rn() * 40) | 0; x.fillStyle = `rgb(${150 + v},${70 + (v / 2 | 0)},${52 + (v / 3 | 0)})`; x.fillRect(c * 96 + o + 3, r * 32 + 3, 90, 26); } };
  const wallStucco = (x, n) => { x.fillStyle = '#d9c6a4'; x.fillRect(0, 0, n, n); for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(${(120 + rn() * 60) | 0},${(100 + rn() * 40) | 0},80,.07)`; x.beginPath(); x.arc(rn() * n, rn() * n, rr(30, 120), 0, 7); x.fill(); } };

  const T = {};
  // Weathered charcoal asphalt, tire-wear lanes, cracks, double-yellow centre + white dashed lane dividers (20 m, 4 lanes)
  T.road = pbr(size, (x, n) => {
    x.fillStyle = '#262932'; x.fillRect(0, 0, n, n);
    for (let i = 0; i < 70000; i++) { const v = 40 + ((rn() * 60) | 0); x.fillStyle = `rgb(${v},${v},${v + 4})`; x.fillRect(rn() * n, rn() * n, 1 + rn() * 2.5, 1 + rn() * 2.5); }
    [0.125, 0.375, 0.625, 0.875].forEach((f) => { const g = x.createLinearGradient((f - 0.05) * n, 0, (f + 0.05) * n, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(8,8,10,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect((f - 0.05) * n, 0, 0.1 * n, n); });
    x.strokeStyle = 'rgba(14,14,18,.75)'; x.lineWidth = 2;
    for (let k = 0; k < 6; k++) { x.beginPath(); let a = rn() * n, b = rn() * n; x.moveTo(a, b); for (let j = 0; j < 8; j++) { a += (rn() - 0.5) * 60; b += rn() * 50; x.lineTo(a, b); } x.stroke(); }
    x.fillStyle = '#e9b923'; x.fillRect(n / 2 - 16, 0, 9, n); x.fillRect(n / 2 + 7, 0, 9, n);
    x.fillStyle = '#e6e6e6'; for (let y = 30; y < n; y += 200) { x.fillRect(n * 0.25 - 5, y, 10, 110); x.fillRect(n * 0.75 - 5, y, 10, 110); }
  }, [0.7, 0.97], 1.4);
  T.asph = pbr(512, (x, n) => { x.fillStyle = '#262932'; x.fillRect(0, 0, n, n); for (let i = 0; i < 20000; i++) { const v = 40 + ((rn() * 60) | 0); x.fillStyle = `rgb(${v},${v},${v + 4})`; x.fillRect(rn() * n, rn() * n, 1 + rn() * 2, 1 + rn() * 2); } }, [0.7, 0.97], 1.4);
  // Large beveled stone pavers with mortar lines
  T.pave = pbr(size, (x, n) => {
    const k = 4, s = n / k;
    for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) {
      const b = 170 + ((rn() * 30) | 0); x.fillStyle = `rgb(${b + 6},${b},${b - 12})`; x.fillRect(i * s, j * s, s, s);
      for (let q = 0; q < 900; q++) { const v = b - 25 + ((rn() * 50) | 0); x.fillStyle = `rgba(${v},${v - 2},${v - 12},.5)`; x.fillRect(i * s + rn() * s, j * s + rn() * s, 2, 2); }
      x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(i * s + 6, j * s + 6, s - 12, 5); x.fillRect(i * s + 6, j * s + 6, 5, s - 12);
      x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(i * s + 6, j * s + s - 11, s - 12, 5); x.fillRect(i * s + s - 11, j * s + 6, 5, s - 12);
    }
    x.strokeStyle = '#5f594f'; x.lineWidth = 7; for (let i = 0; i <= k; i++) { x.beginPath(); x.moveTo(i * s, 0); x.lineTo(i * s, n); x.moveTo(0, i * s); x.lineTo(n, i * s); x.stroke(); }
  }, [0.55, 0.9], 1.6);
  // Moss-weathered cream limestone blocks
  T.stone = pbr(size, (x, n) => {
    x.fillStyle = '#d6ccb5'; x.fillRect(0, 0, n, n);
    for (let r = 0; r < 8; r++) { const o = r % 2 ? 64 : 0; for (let c = -1; c < 5; c++) { const v = (rn() * 26) | 0; x.fillStyle = `rgb(${208 + v},${198 + v},${176 + v})`; x.fillRect(c * 256 + o + 4, r * 128 + 4, 248, 120); } }
    for (let i = 0; i < 40; i++) { const g = x.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, 'rgba(70,60,40,.22)'); g.addColorStop(1, 'rgba(70,60,40,0)'); x.fillStyle = g; x.save(); x.translate(rn() * n, rn() * n); x.fillRect(0, 0, rr(4, 14), 300); x.restore(); }
    const m = x.createLinearGradient(0, n * 0.8, 0, n); m.addColorStop(0, 'rgba(60,110,50,0)'); m.addColorStop(1, 'rgba(60,110,50,.3)'); x.fillStyle = m; x.fillRect(0, n * 0.8, n, n * 0.2);
  }, [0.6, 0.95], 2);
  T.herr = pbr(size, (x, n) => { x.fillStyle = '#4a2a22'; x.fillRect(0, 0, n, n); for (let b = -4; b < 40; b++) for (let k = -4; k < 40; k++) { x.save(); x.translate(b * 32, k * 32); x.rotate(((b + k) % 2 ? 1 : -1) * Math.PI / 4); const v = (rn() * 40) | 0; x.fillStyle = `rgb(${160 + v},${80 + (v / 2 | 0)},${58 + (v / 3 | 0)})`; x.fillRect(-14, -5, 28, 10); x.restore(); } }, [0.7, 0.95], 2);
  T.brick = pbr(size, wallBrick, [0.7, 0.95], 2);
  T.conc = pbr(512, (x, n) => { x.fillStyle = '#8d8d96'; x.fillRect(0, 0, n, n); speck(x, n, '#9d9da6', '#777780', 40000); }, [0.8, 0.95], 1.5);
  T.wood = pbr(512, (x, n) => { x.fillStyle = '#8a5a2e'; x.fillRect(0, 0, n, n); for (let i = 0; i < 220; i++) { x.strokeStyle = `rgba(${(40 + rn() * 40) | 0},${(22 + rn() * 20) | 0},10,.35)`; x.lineWidth = rr(1, 3); x.beginPath(); let X = rn() * n; x.moveTo(X, 0); for (let y = 0; y < n; y += 32) { X += rr(-3, 3); x.lineTo(X, y); } x.stroke(); } }, [0.55, 0.85], 1.2);
  T.bark = pbr(512, (x, n) => { x.fillStyle = '#4b3a2c'; x.fillRect(0, 0, n, n); for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(${rn() < 0.5 ? 20 : 120},${rn() < 0.5 ? 14 : 100},${rn() < 0.5 ? 10 : 80},.4)`; x.lineWidth = rr(2, 9); x.beginPath(); let X = rn() * n; x.moveTo(X, 0); for (let y = 0; y < n; y += 24) { X += rr(-7, 7); x.lineTo(X, y); } x.stroke(); } }, [0.8, 0.98], 3);
  T.grass = pbr(512, (x, n) => { x.fillStyle = '#3f8f45'; x.fillRect(0, 0, n, n); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#4aa04f' : '#3a8540'; x.fillRect(0, i * 64, n, 64); } for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${(20 + rn() * 40) | 0},${(90 + rn() * 80) | 0},40,.4)`; x.fillRect(rn() * n, rn() * n, 1, 3); } }, [0.85, 0.98], 0.8);
  T.metal = pbr(512, (x, n) => { for (let i = 0; i < n / 8; i++) { x.fillStyle = i % 2 ? '#7b8591' : '#5d6670'; x.fillRect(i * 8, 0, 8, n); } for (let i = 0; i < 500; i++) { x.fillStyle = 'rgba(120,60,30,.25)'; x.fillRect(rn() * n, rn() * n, rr(2, 6), rr(6, 30)); } }, [0.35, 0.8], 2.5);
  T.dirt = pbr(512, (x, n) => { x.fillStyle = '#6a4a32'; x.fillRect(0, 0, n, n); for (let i = 0; i < 120; i++) { x.fillStyle = `rgba(${(60 + rn() * 60) | 0},${(40 + rn() * 40) | 0},25,.25)`; x.beginPath(); x.arc(rn() * n, rn() * n, rr(10, 50), 0, 7); x.fill(); } }, [0.9, 1], 2);
  T.awn = pbr(512, (x, n) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#efe7d6' : '#a8332f'; x.fillRect(i * 64, 0, 64, n); } }, [0.8, 0.95], 0.6);
  T.shop = pbr(size, (x, n) => {
    x.fillStyle = '#2a3a4a'; x.fillRect(0, 0, n, n); x.fillStyle = '#1d2630'; x.fillRect(0, 0, n, 190);
    [[60, 230], [560, 230]].forEach(([X, Y]) => { x.fillStyle = '#cdbf9c'; x.fillRect(X - 14, Y - 14, 408, 580); const g = x.createLinearGradient(X, Y, X + 380, Y + 550); g.addColorStop(0, '#cfe3f0'); g.addColorStop(0.4, '#6e8fa6'); g.addColorStop(1, '#3a5266'); x.fillStyle = g; x.fillRect(X, Y, 380, 550); x.fillStyle = 'rgba(255,214,150,.45)'; x.fillRect(X + 20, Y + 330, 340, 200); });
    x.fillStyle = '#5a3a24'; x.fillRect(450, 250, 100, 700); x.fillStyle = '#bba37a'; x.fillRect(0, 860, n, 164);
  }, [0.4, 0.85], 1.4);

  // Multi-storey facades: recessed framed windows, reflective glass, warm lit panes (emissive map)
  const facade = (brick) => {
    const [a, x] = canv(size), [e, ex] = canv(size);
    (brick ? wallBrick : wallStucco)(x, size);
    ex.fillStyle = '#000'; ex.fillRect(0, 0, size, size);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const X = c * 256 + 56, Y = r * 256 + 50, W = 144, H = 156;
      x.fillStyle = '#e7dfcf'; x.fillRect(X - 16, Y - 16, W + 32, H + 32); x.fillStyle = '#a99f8e'; x.fillRect(X - 22, Y + H + 10, W + 44, 12);
      x.fillStyle = '#16191e'; x.fillRect(X - 4, Y - 4, W + 8, H + 8);
      const g = x.createLinearGradient(X, Y, X + W, Y + H); g.addColorStop(0, '#86abcc'); g.addColorStop(0.5, '#3c5875'); g.addColorStop(1, '#26364a'); x.fillStyle = g; x.fillRect(X, Y, W, H);
      x.fillStyle = 'rgba(255,255,255,.22)'; x.beginPath(); x.moveTo(X + 10, Y + H); x.lineTo(X + 60, Y); x.lineTo(X + 95, Y); x.lineTo(X + 45, Y + H); x.fill();
      x.fillStyle = '#e7dfcf'; x.fillRect(X + W / 2 - 4, Y, 8, H); x.fillRect(X, Y + H * 0.4, W, 7);
      if (rn() < 0.5) { const gg = ex.createLinearGradient(X, Y, X, Y + H); gg.addColorStop(0, '#ffcf7a'); gg.addColorStop(1, '#ff9a3c'); ex.fillStyle = gg; ex.fillRect(X + 2, Y + 2, W / 2 - 6, H - 4); ex.fillRect(X + W / 2 + 4, Y + 2, W / 2 - 6, H - 4); }
    }
    const f = finish(a, x, size, [0.5, 0.9], 1.5);
    return { ...f, em: tex(e, true) };
  };
  const fa = [facade(true), facade(false)];
  const facadeMats = fa.map((f) => new THREE.MeshStandardMaterial({ map: f.map, bumpMap: f.pk, bumpScale: 2, roughnessMap: f.pk, roughness: 1, emissiveMap: f.em, emissive: '#ffffff', emissiveIntensity: 0.35, envMapIntensity: 0.9 }));

  // Alpha-cut leaf / blossom / flower cards
  const cards = (paint, n = 512) => { const [c, x] = canv(n); paint(x, n); return tex(c, true); };
  const leafT = cards((x) => { for (let i = 0; i < 90; i++) { x.save(); x.translate(rr(40, 472), rr(40, 472)); x.rotate(rr(0, 6.28)); const L = rr(46, 80), g = x.createLinearGradient(0, -L, 0, L); g.addColorStop(0, `hsl(${rr(85, 115)},${rr(45, 60)}%,${rr(26, 40)}%)`); g.addColorStop(1, `hsl(${rr(75, 100)},${rr(50, 65)}%,${rr(14, 24)}%)`); x.fillStyle = g; x.beginPath(); x.moveTo(0, -L); x.quadraticCurveTo(L * 0.55, -L * 0.1, 0, L); x.quadraticCurveTo(-L * 0.55, -L * 0.1, 0, -L); x.fill(); x.strokeStyle = 'rgba(200,230,140,.5)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, -L); x.lineTo(0, L); x.stroke(); x.restore(); } });
  const blossomT = cards((x) => { for (let i = 0; i < 110; i++) { x.save(); x.translate(rr(30, 482), rr(30, 482)); const col = ['#F9A8D4', '#FFF1F2', '#f7c0dc', '#fff6f8'][i % 4]; for (let p = 0; p < 5; p++) { x.rotate(1.2566); x.fillStyle = col; x.beginPath(); x.ellipse(0, -14, 8, 13, 0, 0, 7); x.fill(); } x.fillStyle = '#e8a317'; x.beginPath(); x.arc(0, 0, 3, 0, 7); x.fill(); x.restore(); } });
  const flowerT = cards((x) => { for (let k = 0; k < 7; k++) { x.save(); x.translate(rr(40, 472), rr(40, 472)); const col = ['#ff6f91', '#ffd166', '#f4f0ff', '#c77dff'][k % 4]; for (let p = 0; p < 6; p++) { x.rotate(1.047); x.fillStyle = col; x.beginPath(); x.ellipse(0, -16, 9, 16, 0, 0, 7); x.fill(); } x.fillStyle = '#e8a317'; x.beginPath(); x.arc(0, 0, 6, 0, 7); x.fill(); x.restore(); } });
  const xwalkT = (() => { const [c, x] = canv(512); x.fillStyle = '#f1efe6'; for (let i = 0; i < 8; i++) x.fillRect(i * 64 + 8, 0, 44, 512); x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { x.fillStyle = 'rgba(0,0,0,.5)'; x.fillRect(rn() * 512, rn() * 512, rr(2, 8), rr(2, 8)); } return tex(c, true); })();
  const waterN = (() => { const n = 256, [c, x] = canv(n), id = x.createImageData(n, n), f = (2 * Math.PI) / n, h = (i, j) => Math.sin(f * (3 * i + j)) + Math.sin(f * (2 * j - i)) + 0.8 * Math.sin(f * (5 * i + 4 * j)); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = (j * n + i) * 4; id.data[k] = 128 + (h(i + 1, j) - h(i - 1, j)) * 60; id.data[k + 1] = 128 + (h(i, j + 1) - h(i, j - 1)) * 60; id.data[k + 2] = 255; id.data[k + 3] = 255; } x.putImageData(id, 0, 0); return tex(c, false); })();

  const M = {
    road: mat(T.road, { bs: 1.5 }), asph: mat(T.asph, { bs: 1.5 }), pave: mat(T.pave), bluestone: mat(T.pave, { p: { color: '#7c808a' } }), sidewalk: mat(T.pave, { p: { color: '#D8CFC2' } }),
    lime: mat(T.stone, { bs: 3, p: { color: '#EAE0D0' } }), stone: mat(T.stone, { bs: 3 }), granite: mat(T.stone, { bs: 3, p: { color: '#6b6e75' } }), conc: mat(T.conc),
    herr: mat(T.herr, { bs: 2 }), brick: mat(T.brick, { bs: 2 }), wood: mat(T.wood), walnut: mat(T.wood, { p: { color: '#4a2c18' } }), cedar: mat(T.wood, { p: { color: '#c88a50' } }),
    bark: mat(T.bark, { bs: 4 }), grass: mat(T.grass, { bs: 1 }), metal: mat(T.metal, { bs: 2, p: { metalness: 0.5 } }), dirt: mat(T.dirt, { bs: 2 }), shop: mat(T.shop, { bs: 1.5 }), awn: mat(T.awn, { bs: 0.5 }),
    facade: facadeMats,
    leaf: new THREE.MeshStandardMaterial({ map: leafT, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.75, emissive: '#1c3a0c', emissiveIntensity: 0.3 }),
    blossom: new THREE.MeshStandardMaterial({ map: blossomT, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.7, emissive: '#7a3a4a', emissiveIntensity: 0.15 }),
    flower: new THREE.MeshStandardMaterial({ map: flowerT, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.7 }),
    xwalk: new THREE.MeshStandardMaterial({ map: xwalkT, transparent: true, roughness: 0.75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
    marble: new THREE.MeshStandardMaterial({ color: '#1C1D21', roughness: 0.22, metalness: 0.15, envMapIntensity: 1.2 }),
    cocoa: new THREE.MeshStandardMaterial({ color: '#4a2e24', roughness: 0.3, metalness: 0.1, envMapIntensity: 1.1 }),
    bronze: new THREE.MeshStandardMaterial({ color: '#B88A44', metalness: 0.9, roughness: 0.3, envMapIntensity: 1.3 }),
    darkBronze: new THREE.MeshStandardMaterial({ color: '#5C4632', metalness: 0.7, roughness: 0.4 }),
    steel: new THREE.MeshStandardMaterial({ color: '#181A1F', metalness: 0.8, roughness: 0.35 }),
    chrome: new THREE.MeshStandardMaterial({ color: '#d0d6dc', metalness: 0.95, roughness: 0.18, envMapIntensity: 1.4 }),
    iron: new THREE.MeshStandardMaterial({ color: '#1d2326', metalness: 0.85, roughness: 0.4 }),
    glass: new THREE.MeshStandardMaterial({ color: '#8fb6cc', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.5, envMapIntensity: 1.6, emissive: '#ffb866', emissiveIntensity: 0.18, side: THREE.DoubleSide }),
    water: new THREE.MeshStandardMaterial({ color: '#1E607A', roughness: 0.08, metalness: 0.15, normalMap: waterN, normalScale: new THREE.Vector2(0.6, 0.6), envMapIntensity: 1.6 })
  };
  // surfaces that darken/shine when it rains
  const wetSet = [M.road, M.asph, M.pave, M.bluestone, M.sidewalk, M.lime, M.herr, M.stone, M.granite, M.conc];
  return {
    ...M, textures: T, leafT, waterN,
    setWet(on) { wetSet.forEach((m) => { m.roughness = on ? 0.32 : 1; }); },
    setWindowGlow(v) { facadeMats.forEach((m) => { m.emissiveIntensity = v; }); }
  };
}
