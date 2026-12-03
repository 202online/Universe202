// Universe202/World/QuadrantWaterOverhaul.js
// CINEMATIC 4-QUADRANT CUSTOM GLSL WATER, SHORELINE BLENDING, INSTANCED FLORA/ROCKS & POOLED VFX/SFX

import * as THREE from 'three';

const QUADRANT_WATER_PRESETS = {
  NW: {
    name: 'Traditional Urban Park Oasis',
    waterColor: '#1E5F6E',
    shallowColor: '#4BA3B5',
    waveSpeed: 0.85,
    waveAmplitude: 0.05,
    waveFrequency: 0.55,
    depthFogDensity: 0.30,
    algaeStrength: 0.0,
    opacity: 0.82,
    submergedHex: '#64748b',
    shoreHex: '#e2d5b7',
    fogTint: '#d8eef2',
    leafColors: ['#4ade80', '#22c55e', '#86efac'],
    petalColor: '#4ade80',
    rockColor: '#78716c',
    treeType: 'WILLOW'
  },
  NE: {
    name: 'Matsuri Cherry Blossom Canopy',
    waterColor: '#3A7A8C',
    shallowColor: '#7dd3fc',
    waveSpeed: 0.65,
    waveAmplitude: 0.04,
    waveFrequency: 0.48,
    depthFogDensity: 0.24,
    algaeStrength: 0.0,
    opacity: 0.80,
    submergedHex: '#57534e',
    shoreHex: '#3f6212',
    fogTint: '#fce7f3',
    leafColors: ['#fbcfe8', '#f9a8d4', '#fff1f2'],
    petalColor: '#f9a8d4',
    rockColor: '#e7e5e4',
    treeType: 'SAKURA'
  },
  SE: {
    name: 'Autumn Forest Ridge',
    waterColor: '#1B2A1C',
    shallowColor: '#78350f',
    waveSpeed: 1.15,
    waveAmplitude: 0.07,
    waveFrequency: 0.68,
    depthFogDensity: 0.52,
    algaeStrength: 0.0,
    opacity: 0.88,
    submergedHex: '#1e293b',
    shoreHex: '#334155',
    fogTint: '#fed7aa',
    leafColors: ['#dc2626', '#ea580c', '#eab308'],
    petalColor: '#f97316',
    rockColor: '#27272a',
    treeType: 'AUTUMN'
  },
  SW: {
    name: 'Tropical Botanical Lagoon',
    waterColor: '#0AA0AA',
    shallowColor: '#5eead4',
    waveSpeed: 1.05,
    waveAmplitude: 0.06,
    waveFrequency: 0.62,
    depthFogDensity: 0.16,
    algaeStrength: 0.0,
    opacity: 0.78,
    submergedHex: '#fef3c7',
    shoreHex: '#f5e6c4',
    fogTint: '#ccfbf1',
    leafColors: ['#16a34a', '#15803d', '#4ade80'],
    petalColor: '#fef08a',
    rockColor: '#f5f5f4',
    treeType: 'TROPICAL'
  }
};

function makePbrBarkAndLeafAssets() {
  // 1. Procedural Bark Diffuse + Normal/Bump Groove Texture
  const bc = document.createElement('canvas');
  bc.width = 256; bc.height = 256;
  const bk = bc.getContext('2d');
  bk.fillStyle = '#4a3525';
  bk.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 4) {
    bk.fillStyle = x % 8 === 0 ? 'rgba(24, 15, 8, 0.45)' : 'rgba(92, 74, 52, 0.35)';
    bk.fillRect(x, 0, 2, 256);
  }
  for (let i = 0; i < 180; i++) {
    bk.fillStyle = i % 3 === 0 ? 'rgba(63, 98, 18, 0.25)' : 'rgba(15, 10, 5, 0.4)';
    bk.fillRect((i * 47) % 256, (i * 89) % 256, 4, 18 + (i % 24));
  }
  const barkTex = new THREE.CanvasTexture(bc);
  barkTex.wrapS = barkTex.wrapT = THREE.RepeatWrapping;
  barkTex.repeat.set(2, 6);
  barkTex.colorSpace = THREE.SRGBColorSpace;

  // 2. Alpha-Tested Translucent Botanical Leaf Cluster Sprites
  const lc = document.createElement('canvas');
  lc.width = 128; lc.height = 128;
  const lk = lc.getContext('2d');
  lk.clearRect(0, 0, 128, 128);
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const r = 16 + (i % 4) * 9;
    lk.save();
    lk.translate(64 + Math.cos(a) * r, 64 + Math.sin(a) * r);
    lk.rotate(a + 0.5);
    lk.fillStyle = i % 2 === 0 ? '#ffffff' : '#e2e8f0';
    lk.beginPath();
    lk.ellipse(0, 0, 16, 7, 0, 0, Math.PI * 2);
    lk.fill();
    lk.restore();
  }
  const leafAlphaTex = new THREE.CanvasTexture(lc);
  leafAlphaTex.colorSpace = THREE.SRGBColorSpace;

  // 3. Weathered Dark Pier Plank Texture
  const wc = document.createElement('canvas');
  wc.width = 256; wc.height = 256;
  const wk = wc.getContext('2d');
  wk.fillStyle = '#422d1e';
  wk.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    wk.fillStyle = '#1c110a';
    wk.fillRect(0, y, 256, 2);
    wk.fillStyle = y % 32 === 0 ? 'rgba(110, 78, 52, 0.25)' : 'rgba(30, 18, 10, 0.22)';
    wk.fillRect(0, y + 3, 256, 11);
  }
  const pierWoodTex = new THREE.CanvasTexture(wc);
  pierWoodTex.wrapS = pierWoodTex.wrapT = THREE.RepeatWrapping;
  pierWoodTex.repeat.set(2, 4);
  pierWoodTex.colorSpace = THREE.SRGBColorSpace;

  return { barkTex, leafAlphaTex, pierWoodTex };
}

function injectGpuWindShader(mat, windUniforms, swayScale = 1.0) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = windUniforms.uTime;
    shader.uniforms.uWindStrength = windUniforms.uWindStrength;
    shader.vertexShader = `
      uniform float uTime;
      uniform float uWindStrength;
      ${shader.vertexShader}
    `.replace(
      '#include <begin_vertex>',
      `
      #include <begin_vertex>
      vec4 wInst = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        wInst = instanceMatrix * wInst;
      #endif
      float heightFactor = clamp(transformed.y + 0.5, 0.0, 1.5);
      float gust = sin(uTime * 1.65 + wInst.x * 0.28 + wInst.z * 0.24) * 0.65
                 + cos(uTime * 2.75 + wInst.z * 0.42) * 0.35;
      transformed.x += gust * uWindStrength * ${swayScale.toFixed(2)} * heightFactor;
      transformed.z += gust * uWindStrength * ${(swayScale * 0.6).toFixed(2)} * heightFactor;
      `
    );
  };
}




const WATER_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uWaveSpeed;
  uniform float uWaveAmplitude;
  uniform float uWaveFrequency;
  uniform float uIsRiver;
  uniform vec2 uDirections[4];
  uniform float uSteepness[4];
  uniform float uWavelength[4];
  uniform float uSpeeds[4];

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vTangent;
  varying vec2 vUv;
  varying float vCrest;
  varying float vEdgeFactor;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);

    vec2 edgeDist = min(uv, 1.0 - uv) * 2.0;
    vEdgeFactor = mix(clamp(min(edgeDist.x, edgeDist.y) * 3.2, 0.0, 1.0), 1.0, uIsRiver);

    vec3 disp = vec3(0.0);
    vec3 tangent = vec3(1.0, 0.0, 0.0);
    vec3 binormal = vec3(0.0, 0.0, 1.0);
    float crestAccum = 0.0;

    // 4-Layer Mathematical Gerstner Wave Loop on GPU
    for (int i = 0; i < 4; i++) {
      vec2 d = normalize(uDirections[i]);
      float wl = max(1.0, uWavelength[i] / max(0.35, uWaveFrequency));
      float k = 6.2831853 / wl;
      float c = sqrt(9.8 / k) * uSpeeds[i] * uWaveSpeed;
      float a = (uSteepness[i] / k) * uWaveAmplitude * 1.15;
      float f = k * (dot(d, wp.xz) - c * uTime);
      float sf = sin(f);
      float cf = cos(f);

      disp.x += d.x * (a * cf);
      disp.y += a * sf;
      disp.z += d.y * (a * cf);
      crestAccum += max(0.0, sf);

      float wa = k * a;
      tangent += vec3(-d.x * d.x * wa * sf, d.x * wa * cf, -d.x * d.y * wa * sf);
      binormal += vec3(-d.x * d.y * wa * sf, d.y * wa * cf, -d.y * d.y * wa * sf);
    }

    wp.xyz += disp * vEdgeFactor;
    vWorldPos = wp.xyz;
    vTangent = normalize(tangent);
    vNormal = normalize(cross(binormal, tangent));
    vCrest = clamp(crestAccum * 0.35, 0.0, 1.0);

    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const WATER_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uWaterColor;
  uniform vec3 uShallowColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uSkyTop;
  uniform vec3 uSunDir;
  uniform float uDepthFogDensity;
  uniform float uAlgaeStrength;
  uniform float uOpacity;
  uniform float uIsRiver;
  uniform sampler2D uNoiseMap;
  uniform sampler2D uDepthTexture;
  uniform vec2 uResolution;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying vec3 vTangent;
  varying vec2 vUv;
  varying float vCrest;
  varying float vEdgeFactor;

  // GGX Microfacet Specular Distribution for crisp sun glints across moving wave shoulders
  float distributionGGX(vec3 N, vec3 H, float roughness) {
    float a = roughness * roughness;
    float a2 = a * a;
    float NdotH = max(dot(N, H), 0.0);
    float denom = (NdotH * NdotH * (a2 - 1.0) + 1.0);
    return a2 / max(3.14159265 * denom * denom, 0.0001);
  }

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    // Dual-channel opposing scrolling noise sampling for micro-ripples & animated caustics
    vec2 warp = vec2(sin(vWorldPos.z * 0.18 + uTime * 0.9), cos(vWorldPos.x * 0.18 - uTime * 0.8)) * 0.04;
    vec2 uvA = vWorldPos.xz * 0.055 + vec2(uTime * 0.028, -uTime * 0.022) + warp;
    vec2 uvB = vWorldPos.xz * 0.095 - vec2(uTime * 0.024, uTime * 0.031) - warp;
    vec3 nA = texture2D(uNoiseMap, uvA).rgb;
    vec3 nB = texture2D(uNoiseMap, uvB).rgb;

    vec3 B = normalize(cross(vNormal, vTangent));
    vec3 microN = vec3((nA.r - 0.5) * 0.38 + (nB.g - 0.5) * 0.28, 1.0, (nA.g - 0.5) * 0.38 + (nB.r - 0.5) * 0.28);
    vec3 N = normalize(vNormal + vTangent * microN.x + B * microN.z);

    // Custom Fresnel mixing deep subsurface teal (#0A2F35) with bright horizon reflection (#4A7A8C)
    float NdotV = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = 0.03 + 0.97 * pow(1.0 - NdotV, 4.2);
    vec3 waterBody = mix(uWaterColor, uHorizonColor, fresnel * 0.82);

    // Subsurface caustics shimmer
    float caustic = smoothstep(0.55, 0.95, (nA.r + nB.g) * 0.65);
    waterBody += vec3(0.06, 0.26, 0.30) * caustic * (1.0 - fresnel * 0.6);

    // NW Swamp subtle organic surface tint if enabled
    if (uAlgaeStrength > 0.01) {
      float algae = smoothstep(0.62, 0.88, nA.b);
      waterBody = mix(waterBody, vec3(0.14, 0.22, 0.13), algae * uAlgaeStrength * 0.5);
    }

    // Soft shoreline & landmark intersection (east pier wall at x = -316 + depth buffer proximity)
    vec2 screenUv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
    float fetchedDepth = texture2D(uDepthTexture, screenUv).r;
    float depthProx = fetchedDepth > 0.001 ? clamp(abs(fetchedDepth - gl_FragCoord.z) * 22.0, 0.0, 1.0) : 1.0;

    float riverBankDist = clamp(abs(vWorldPos.x - (-316.0)) / 7.5, 0.0, 1.0);
    float pondRadial = clamp((1.0 - length((vUv - 0.5) * 2.0)) * 1.45, 0.0, 1.0);
    float shoreProx = mix(min(vEdgeFactor, pondRadial), riverBankDist, uIsRiver);
    shoreProx = min(shoreProx, depthProx);

    // Translucent aqua shoreline glow + wave-crest foam
    vec3 aquaEdge = vec3(0.16, 0.68, 0.74);
    waterBody = mix(aquaEdge, waterBody, smoothstep(0.0, 0.35, shoreProx));
    float crestFoam = smoothstep(0.58, 0.92, vCrest * 0.65 + (nA.r * nB.r) * 0.85) * 0.42;
    float shoreFoam = (1.0 - smoothstep(0.02, 0.22, shoreProx)) * smoothstep(0.45, 0.85, nA.g + nB.r * 0.5) * 0.55;
    waterBody = mix(waterBody, vec3(0.90, 0.97, 0.99), clamp(crestFoam + shoreFoam, 0.0, 0.75));

    // GGX Sun Specular Glints across moving wave shoulders
    vec3 H = normalize(L + V);
    float ggx = distributionGGX(N, H, 0.14);
    vec3 spec = vec3(1.0, 0.96, 0.88) * min(ggx * 0.38, 2.2) * max(dot(N, L), 0.0);

    float alpha = mix(0.28, uOpacity, smoothstep(0.0, 0.18, shoreProx));
    gl_FragColor = vec4(waterBody + spec, alpha);
  }
`;

function detectQuadrantKey(x, z) {
  if (x < 0 && z >= 0) return 'NW';
  if (x >= 0 && z >= 0) return 'NE';
  if (x >= 0 && z < 0) return 'SE';
  return 'SW';
}

function makeShoreTexture(baseHex, fleckHex, repeat = 10) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const k = c.getContext('2d');
  k.fillStyle = baseHex;
  k.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    k.fillStyle = fleckHex;
    k.globalAlpha = 0.08 + (i % 5) * 0.03;
    k.fillRect((i * 73) % 256, (i * 137) % 256, 3 + (i % 4), 2 + (i % 3));
  }
  const tx = new THREE.CanvasTexture(c);
  tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
  tx.repeat.set(repeat, repeat);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

export function attachQuadrantWaterOverhaul(scene, renderer = null, baseWaterMat = null) {
  const waterRegions = [];
  const waterMaterials = [];
  const tempBox = new THREE.Box3();
  const tempCenter = new THREE.Vector3();
  const tempSize = new THREE.Vector3();

  // Lightweight 1x1 fallback DepthTexture (upgraded automatically if renderer supports WebGLRenderTarget depth)
  const fallbackDepthTex = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1, THREE.RGBAFormat);
  fallbackDepthTex.needsUpdate = true;

  let depthTarget = null;
  if (renderer) {
    try {
      const sz = renderer.getSize(new THREE.Vector2());
      depthTarget = new THREE.WebGLRenderTarget(Math.max(1, sz.x), Math.max(1, sz.y), {
        minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter
      });
      depthTarget.depthTexture = new THREE.DepthTexture(Math.max(1, sz.x), Math.max(1, sz.y));
    } catch (_) {
      depthTarget = null;
    }
  }

   // Dual-Channel Looping Caustic & Foam Noise Texture (uNoiseMap)
  const noiseTex = (() => {
    const sz = 256, data = new Uint8Array(sz * sz * 4);
    for (let y = 0; y < sz; y++) {
      for (let x = 0; x < sz; x++) {
        const nx = (x / sz) * Math.PI * 2, ny = (y / sz) * Math.PI * 2;
        const c1 = Math.sin(nx * 3 + Math.cos(ny * 2)) * 0.5 + 0.5;
        const c2 = Math.cos(ny * 4 + Math.sin(nx * 3)) * 0.5 + 0.5;
        const c3 = Math.sin((nx + ny) * 5) * 0.5 + 0.5;
        const idx = (y * sz + x) * 4;
        data[idx] = Math.round(c1 * 255);
        data[idx + 1] = Math.round(c2 * 255);
        data[idx + 2] = Math.round(c3 * 255);
        data[idx + 3] = 255;
      }
    }
    const tx = new THREE.DataTexture(data, sz, sz, THREE.RGBAFormat);
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
    tx.magFilter = tx.minFilter = THREE.LinearFilter;
    tx.needsUpdate = true;
    return tx;
  })();

  const createQuadrantShaderMat = (preset, isRiver = false) => {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uWaterColor: { value: new THREE.Color(isRiver ? '#0A2F35' : preset.waterColor) },
        uShallowColor: { value: new THREE.Color(isRiver ? '#165B66' : preset.shallowColor) },
        uHorizonColor: { value: new THREE.Color('#4A7A8C') },
        uSkyTop: { value: new THREE.Color('#2563EB') },
        uSunDir: { value: new THREE.Vector3(110, 88, 105).normalize() },
        uWaveSpeed: { value: isRiver ? 1.15 : preset.waveSpeed },
        uWaveAmplitude: { value: isRiver ? 0.14 : preset.waveAmplitude },
        uWaveFrequency: { value: isRiver ? 0.75 : preset.waveFrequency },
        uIsRiver: { value: isRiver ? 1.0 : 0.0 },
        uDirections: { value: [
          new THREE.Vector2(0.86, 0.51),
          new THREE.Vector2(0.42, -0.91),
          new THREE.Vector2(-0.74, 0.67),
          new THREE.Vector2(0.18, 0.98)
        ] },
        uSteepness: { value: [0.26, 0.20, 0.16, 0.12] },
        uWavelength: { value: [18.0, 11.5, 7.2, 4.4] },
        uSpeeds: { value: [1.15, 1.45, 1.85, 2.25] },
        uDepthFogDensity: { value: isRiver ? 0.85 : preset.depthFogDensity },
        uAlgaeStrength: { value: isRiver ? 0.0 : preset.algaeStrength },
        uOpacity: { value: isRiver ? 0.97 : Math.max(0.88, preset.opacity) },
        uNoiseMap: { value: noiseTex },
        uDepthTexture: { value: depthTarget?.depthTexture || fallbackDepthTex },
        uResolution: { value: new THREE.Vector2(window.innerWidth || 1280, window.innerHeight || 720) }
      },
      vertexShader: WATER_VERTEX_SHADER,
      fragmentShader: WATER_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: true,
      side: THREE.DoubleSide
    });
    waterMaterials.push(mat);
    return mat;
  };

  // 1. Target ONLY the 4 Quadrant Fishing Waters (±204, ±106) & Potomac River (x = -395) — Never Arcade Domes or Bridges!
  const TARGET_WATERS = [
    { x: -204, z: 106,  r: 22 }, // NW Rock Creek
    { x: 204,  z: 106,  r: 22 }, // NE Lotus Koi Pond
    { x: -204, z: -106, r: 24 }, // SW Potomac Basin Lake
    { x: 204,  z: -106, r: 22 }, // SE Anacostia River Cove
    { x: -395, z: 0,    r: 90 }  // Main Potomac River
  ];

  const discoveredWaterMeshes = [];
  scene.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    obj.updateWorldMatrix(true, false);
    tempBox.setFromObject(obj);
    tempBox.getCenter(tempCenter);
    tempBox.getSize(tempSize);

    if (tempSize.y > 0.6) return;
    const isAtWaterSite = TARGET_WATERS.some((w) => Math.hypot(tempCenter.x - w.x, tempCenter.z - w.z) <= w.r);
    if (!isAtWaterSite) return;

    const isBaseWater = baseWaterMat && obj.material === baseWaterMat;
    const colHex = obj.material.color ? obj.material.color.getHexString().toLowerCase() : '';
    if (isBaseWater || colHex === '0ea5e9' || colHex === '0284c7' || colHex === '38bdf8') {
      discoveredWaterMeshes.push(obj);
    }
  });

  const shoreGroup = new THREE.Group();
  shoreGroup.name = 'QuadrantShorelineBlending';
  scene.add(shoreGroup);

  discoveredWaterMeshes.forEach((mesh) => {
    mesh.updateWorldMatrix(true, false);
    tempBox.setFromObject(mesh);
    tempBox.getCenter(tempCenter);
    tempBox.getSize(tempSize);

    const quadKey = detectQuadrantKey(tempCenter.x, tempCenter.z);
    const preset = QUADRANT_WATER_PRESETS[quadKey];

    const rx = Math.max(4.0, tempSize.x * 0.5);
    const rz = Math.max(4.0, tempSize.z * 0.5);
    const isRiverStrip = tempSize.z > 200;

    if (mesh.geometry?.type === 'PlaneGeometry') {
      mesh.geometry.dispose();
      mesh.geometry = isRiverStrip
        ? new THREE.PlaneGeometry(tempSize.x, tempSize.z, 64, 260)
        : new THREE.PlaneGeometry(tempSize.x, tempSize.z, 36, 36);
      mesh.geometry.rotateX(-Math.PI / 2);
    }
    if (isRiverStrip) mesh.position.y = 0.38;

    mesh.material = createQuadrantShaderMat(preset, isRiverStrip);

    mesh.renderOrder = 2;

    // 2. Multi-Layered Automated Shoreline Blending (Submerged Bed + 3.5m Dry Perimeter Bank)
    if (!isRiverStrip) {
      const subMat = new THREE.MeshStandardMaterial({
        map: makeShoreTexture(preset.submergedHex, '#0f172a', 8),
        roughness: 0.92,
        metalness: 0.04
      });
      const dryMat = new THREE.MeshStandardMaterial({
        map: makeShoreTexture(preset.shoreHex, '#1e293b', 12),
        roughness: 0.88,
        metalness: 0.03
      });

      const subMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.06, 40), subMat);
      subMesh.scale.set(rx + 1.4, 1, rz + 1.4);
      subMesh.position.set(tempCenter.x, tempCenter.y - 0.04, tempCenter.z);
      subMesh.receiveShadow = true;
      shoreGroup.add(subMesh);

      const dryMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.04, 0.05, 44), dryMat);
      dryMesh.scale.set(rx + 4.2, 1, rz + 4.2);
      dryMesh.position.set(tempCenter.x, 0.114, tempCenter.z);
      dryMesh.receiveShadow = true;
      shoreGroup.add(dryMesh);
    }

    waterRegions.push({
      quadKey,
      preset,
      cx: tempCenter.x,
      cz: tempCenter.z,
      rx,
      rz,
      waterY: tempCenter.y,
      isRiverStrip
    });
  });
  // 3. Sculpted Multi-Branch Trees, GPU-Wind Instanced Canopies, Weathered Docks & Shoreline Flora
  const { barkTex, leafAlphaTex, pierWoodTex } = makePbrBarkAndLeafAssets();
  const windUniforms = { uTime: { value: 0 }, uWindStrength: { value: 0.35 } };

  const darkBarkMat = new THREE.MeshStandardMaterial({
    map: barkTex, bumpMap: barkTex, bumpScale: 0.08, roughness: 0.88, metalness: 0.04
  });
  const birchBarkMat = new THREE.MeshStandardMaterial({
    color: '#e7e5e4', bumpMap: barkTex, bumpScale: 0.06, roughness: 0.75
  });
  const pierWoodMat = new THREE.MeshStandardMaterial({
    map: pierWoodTex, bumpMap: pierWoodTex, bumpScale: 0.05, roughness: 0.78, metalness: 0.08
  });

  // Upgrade existing wooden fishing piers in place without changing coordinates
  scene.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    obj.updateWorldMatrix(true, false);
    tempBox.setFromObject(obj);
    tempBox.getCenter(tempCenter);
    tempBox.getSize(tempSize);
    const isAtPier = TARGET_WATERS.slice(0, 4).some((w) => Math.hypot(tempCenter.x - w.x, tempCenter.z - w.z) <= 14);
    if (isAtPier && Math.abs(tempSize.x - 4.6) < 0.4 && Math.abs(tempSize.z - 11.5) < 0.5) {
      obj.material = pierWoodMat;
    }
  });

  const rockItems = [];
  const reedMatrices = [];
  const lilyMatrices = [];
  const logMatrices = [];
  const leafClusterItems = [];
  const driftingPetals = [];
  const fireflyAnchors = [];
  const foamAnchors = [];

  const dummy = new THREE.Object3D();
  let rngState = 20261202;
  const rand = () => {
    rngState = (rngState * 1664525 + 1013904223) >>> 0;
    return rngState / 4294967296;
  };

  // Sculpted Winding Multi-Branch Tree Builder (Zero Cones!)
  const spawnSculptedTree = (parent, tx, ty, tz, treeType, palette) => {
    const tGrp = new THREE.Group();
    tGrp.position.set(tx, ty, tz);
    const isBirch = treeType === 'AUTUMN' && rand() > 0.55;
    const trunkMat = isBirch ? birchBarkMat : darkBarkMat;

    const h = treeType === 'TROPICAL' ? 5.6 + rand() * 1.8 : 4.6 + rand() * 1.6;
    const leanX = (rand() - 0.5) * (treeType === 'TROPICAL' ? 1.8 : 0.9);
    const leanZ = (rand() - 0.5) * (treeType === 'TROPICAL' ? 1.8 : 0.9);

    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(leanX * 0.45, h * 0.45, leanZ * 0.45),
      new THREE.Vector3(leanX, h, leanZ)
    ]);
    const trunkMesh = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 12, treeType === 'TROPICAL' ? 0.22 : 0.34, 8, false), trunkMat);
    trunkMesh.castShadow = trunkMesh.receiveShadow = true;
    tGrp.add(trunkMesh);

    const topPt = new THREE.Vector3(leanX, h, leanZ);
    const branchCount = treeType === 'TROPICAL' ? 7 : 5;

    for (let b = 0; b < branchCount; b++) {
      const bAng = (b / branchCount) * Math.PI * 2 + rand() * 0.4;
      const reach = treeType === 'TROPICAL' ? 2.4 + rand() * 0.8 : 1.9 + rand() * 1.1;
      const midY = treeType === 'TROPICAL' ? h + 0.55 : h + 0.7 + rand() * 0.6;
      const tipY = treeType === 'WILLOW' ? h - 1.4 - rand() * 0.9 : (treeType === 'TROPICAL' ? h - 0.35 : h + 1.2 + rand() * 0.8);

      const bStart = treeType === 'TROPICAL' ? topPt : trunkCurve.getPoint(0.62 + (b % 3) * 0.12);
      const bMid = new THREE.Vector3(bStart.x + Math.cos(bAng) * reach * 0.55, midY, bStart.z + Math.sin(bAng) * reach * 0.55);
      const bTip = new THREE.Vector3(bStart.x + Math.cos(bAng) * reach, tipY, bStart.z + Math.sin(bAng) * reach);

      const bCurve = new THREE.CatmullRomCurve3([bStart, bMid, bTip]);
      const bMesh = new THREE.Mesh(new THREE.TubeGeometry(bCurve, 8, treeType === 'TROPICAL' ? 0.06 : 0.12, 6, false), trunkMat);
      bMesh.castShadow = true;
      tGrp.add(bMesh);

      // Populate dense translucent foliage clusters along each sculpted branch
      const clusterSteps = treeType === 'WILLOW' ? 4 : 3;
      for (let c = 1; c <= clusterSteps; c++) {
        const pt = bCurve.getPoint(c / clusterSteps);
        const wp = pt.clone().add(tGrp.position);
        const colHex = palette[(b + c) % palette.length];

        if (treeType === 'TROPICAL') {
          dummy.position.copy(wp);
          dummy.rotation.set(0.35, bAng, 0);
          dummy.scale.set(1.6, 0.35, 2.4);
          dummy.updateMatrix();
          leafClusterItems.push({ matrix: dummy.matrix.clone(), color: colHex });
        } else {
          for (let sub = 0; sub < 2; sub++) {
            dummy.position.set(wp.x + (rand() - 0.5) * 0.9, wp.y + (rand() - 0.5) * 0.7, wp.z + (rand() - 0.5) * 0.9);
            dummy.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
            const sc = treeType === 'WILLOW' ? 1.35 : 1.65 + rand() * 0.65;
            dummy.scale.set(sc, treeType === 'WILLOW' ? sc * 1.55 : sc, sc);
            dummy.updateMatrix();
            leafClusterItems.push({ matrix: dummy.matrix.clone(), color: colHex });
          }
        }
      }
    }

    // Spawn localized low-velocity drifting leaf/petal emitters per tree
    for (let p = 0; p < 5; p++) {
      driftingPetals.push({
        cx: tx + leanX,
        cy: ty + h + 0.5,
        cz: tz + leanZ,
        rx: 2.6,
        phase: rand() * Math.PI * 2,
        speed: 0.45 + rand() * 0.35,
        color: palette[p % palette.length]
      });
    }

    parent.add(tGrp);
  };

  waterRegions.forEach((reg) => {
    if (reg.isRiverStrip) return;
    const { quadKey, preset, cx, cz, rx, rz, waterY } = reg;

    // A. Craggy Angular Shoreline Stones & Basalt Boulders (0.45m – 1.4m, Clear of Pier Corridor)
    const rockCount = quadKey === 'SE' ? 14 : 9;
    for (let i = 0; i < rockCount; i++) {
      const a = (i / rockCount) * Math.PI * 2 + rand() * 0.22;
      if (Math.abs(Math.cos(a)) < 0.45) continue;

      const radScale = 1.03 + rand() * 0.11;
      const px = cx + Math.cos(a) * rx * radScale;
      const pz = cz + Math.sin(a) * rz * radScale;
      const sx = (quadKey === 'SE' ? 0.85 : 0.50) + rand() * 0.65;
      const sy = (quadKey === 'SE' ? 0.95 : 0.35) + rand() * 0.55;
      const sz = (quadKey === 'SE' ? 0.85 : 0.50) + rand() * 0.65;

      dummy.position.set(px, waterY + sy * 0.18, pz);
      dummy.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      rockItems.push({ matrix: dummy.matrix.clone(), color: preset.rockColor });
    }

    // B. Variable-Height Shoreline Cattails, Wild Reeds & Lily Pads
    const reedCount = quadKey === 'SE' ? 10 : 34;
    for (let i = 0; i < reedCount; i++) {
      const a = rand() * Math.PI * 2;
      if (Math.abs(Math.cos(a)) < 0.38) continue;
      const rNorm = 0.86 + rand() * 0.16;
      dummy.position.set(cx + Math.cos(a) * rx * rNorm, waterY + 0.42, cz + Math.sin(a) * rz * rNorm);
      dummy.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
      const sc = 0.75 + rand() * 0.85;
      dummy.scale.set(sc, sc * (0.9 + rand() * 0.7), sc);
      dummy.updateMatrix();
      reedMatrices.push(dummy.matrix.clone());
    }

    const lilyCount = quadKey === 'NW' || quadKey === 'NE' ? 16 : 5;
    for (let i = 0; i < lilyCount; i++) {
      const a = rand() * Math.PI * 2;
      const rNorm = 0.32 + rand() * 0.55;
      dummy.position.set(cx + Math.cos(a) * rx * rNorm, waterY + 0.04, cz + Math.sin(a) * rz * rNorm);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      const sc = 0.65 + rand() * 0.65;
      dummy.scale.set(sc, 1, sc);
      dummy.updateMatrix();
      lilyMatrices.push(dummy.matrix.clone());
    }

    // C. Fallen Mossy Logs Along SE Autumn Ridge Shoreline
    if (quadKey === 'SE') {
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.55;
        if (Math.abs(Math.cos(a)) < 0.45) continue;
        dummy.position.set(cx + Math.cos(a) * (rx + 0.8), waterY + 0.16, cz + Math.sin(a) * (rz + 0.8));
        dummy.rotation.set(0.1, a + 0.9, Math.PI / 2 - 0.06);
        dummy.scale.set(0.36, 3.2 + rand() * 1.4, 0.36);
        dummy.updateMatrix();
        logMatrices.push(dummy.matrix.clone());
      }
    }

    // D. Sculpted Quadrant-Themed Trees Surrounding Each Pond / Lagoon
    const treeCount = 7;
    for (let t = 0; t < treeCount; t++) {
      const a = (t / treeCount) * Math.PI * 2 + 0.35;
      if (Math.abs(Math.cos(a)) < 0.42) continue;
      const tx = cx + Math.cos(a) * (rx + 4.2 + rand() * 1.8);
      const tz = cz + Math.sin(a) * (rz + 4.2 + rand() * 1.8);
      spawnSculptedTree(shoreGroup, tx, 0.12, tz, preset.treeType, preset.leafColors);
    }
  });

  // Build Single-Draw-Call InstancedMesh Batches With GPU Wind Sway
  if (rockItems.length) {
    const rockIm = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.65, 0), new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0.08 }), rockItems.length);
    const tmpCol = new THREE.Color();
    rockItems.forEach((it, idx) => { rockIm.setMatrixAt(idx, it.matrix); rockIm.setColorAt(idx, tmpCol.set(it.color)); });
    rockIm.instanceMatrix.needsUpdate = true;
    if (rockIm.instanceColor) rockIm.instanceColor.needsUpdate = true;
    rockIm.castShadow = rockIm.receiveShadow = true;
    scene.add(rockIm);
  }

  if (reedMatrices.length) {
    const reedMat = new THREE.MeshStandardMaterial({ color: '#3f6212', roughness: 0.72, side: THREE.DoubleSide });
    injectGpuWindShader(reedMat, windUniforms, 0.85);
    const reedIm = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.28, 1.35, 1, 3), reedMat, reedMatrices.length);
    reedMatrices.forEach((m, idx) => reedIm.setMatrixAt(idx, m));
    reedIm.instanceMatrix.needsUpdate = true;
    scene.add(reedIm);
  }

  if (lilyMatrices.length) {
    const lilyIm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.65, 0.65, 0.04, 12), new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.58 }), lilyMatrices.length);
    lilyMatrices.forEach((m, idx) => lilyIm.setMatrixAt(idx, m));
lilyIm.instanceMatrix.needsUpdate = true;
scene.add(lilyIm);
}
if (logMatrices.length) {
const logIm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.52, 1.0, 8), darkBarkMat, logMatrices.length);
logMatrices.forEach((m, idx) => logIm.setMatrixAt(idx, m));
logIm.instanceMatrix.needsUpdate = true;
logIm.castShadow = logIm.receiveShadow = true;
scene.add(logIm);
}
if (leafClusterItems.length) {
const canopyMat = new THREE.MeshStandardMaterial({
alphaMap: leafAlphaTex,
alphaTest: 0.35,
side: THREE.DoubleSide,
roughness: 0.62,
metalness: 0.02
});
injectGpuWindShader(canopyMat, windUniforms, 1.15);
const canopyGeo = new THREE.IcosahedronGeometry(1.0, 1);
const canopyIm = new THREE.InstancedMesh(canopyGeo, canopyMat, leafClusterItems.length);
const tmpCol = new THREE.Color();
leafClusterItems.forEach((it, idx) => {
canopyIm.setMatrixAt(idx, it.matrix);
canopyIm.setColorAt(idx, tmpCol.set(it.color));
});
canopyIm.instanceMatrix.needsUpdate = true;
if (canopyIm.instanceColor) canopyIm.instanceColor.needsUpdate = true;
canopyIm.castShadow = canopyIm.receiveShadow = true;
scene.add(canopyIm);
}
  // 4. Low-Velocity Drifting Leaf & Petal Particle System (Willow Leaves, Sakura Petals, Autumn Leaves & Tropical Pollen)
  let petalPoints = null;
  if (driftingPetals.length) {
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(driftingPetals.length * 3);
    const pCol = new Float32Array(driftingPetals.length * 3);
    const tc = new THREE.Color();
    driftingPetals.forEach((p, i) => {
      pPos[i * 3] = p.cx;
      pPos[i * 3 + 1] = p.cy;
      pPos[i * 3 + 2] = p.cz;
      tc.set(p.color);
      pCol[i * 3] = tc.r;
      pCol[i * 3 + 1] = tc.g;
      pCol[i * 3 + 2] = tc.b;
    });
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
    petalPoints = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ size: 0.34, vertexColors: true, transparent: true, opacity: 0.85 })
    );
    scene.add(petalPoints);
  }

  // 5. Object-Pooled Dynamic Impact Splash Emitters (Zero Runtime GC)
  const splashPool = [];
  const SPLASH_DROPS = 28;
  for (let p = 0; p < 4; p++) {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(SPLASH_DROPS * 3);
    const vel = new Float32Array(SPLASH_DROPS * 3);
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#ffffff', size: 0.36, transparent: true, opacity: 0.85, visible: false }));
    scene.add(pts);
    splashPool.push({ pts, pos, vel, life: 0 });
  }
  let splashCursor = 0;

  // 6. Web Audio API Spatial Lapping & Impact Splash Synthesizer + Underwater Tint Overlay
  let audioCtx = null;
  let lowpassNode = null;
  let lapGain = null;

  const ensureWaterAudio = () => {
    if (audioCtx) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      const bufSize = audioCtx.sampleRate * 2;
      const noiseBuf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

      const src = audioCtx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;

      lowpassNode = audioCtx.createBiquadFilter();
      lowpassNode.type = 'lowpass';
      lowpassNode.frequency.value = 650;

      lapGain = audioCtx.createGain();
      lapGain.gain.value = 0.0;

      src.connect(lowpassNode);
      lowpassNode.connect(lapGain);
      lapGain.connect(audioCtx.destination);
      src.start();
    } catch (_) {
      audioCtx = null;
    }
  };

  const triggerSplashSound = () => {
    ensureWaterAudio();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.28);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
    osc.connect(g);
    g.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.31);
  };

  const spawnSplashBurst = (x, y, z) => {
    const slot = splashPool[splashCursor % splashPool.length];
    splashCursor += 1;
    slot.life = 0.65;
    slot.pts.material.visible = true;
    slot.pts.material.opacity = 0.9;
    for (let i = 0; i < SPLASH_DROPS; i++) {
      slot.pos[i * 3] = x + (Math.random() - 0.5) * 0.6;
      slot.pos[i * 3 + 1] = y + 0.1;
      slot.pos[i * 3 + 2] = z + (Math.random() - 0.5) * 0.6;
      const a = Math.random() * Math.PI * 2;
      const spd = 1.4 + Math.random() * 2.8;
      slot.vel[i * 3] = Math.cos(a) * spd;
      slot.vel[i * 3 + 1] = 2.6 + Math.random() * 2.8;
      slot.vel[i * 3 + 2] = Math.sin(a) * spd;
    }
    slot.pts.geometry.attributes.position.needsUpdate = true;
    triggerSplashSound();
  };

  let uwTint = document.getElementById('u202-underwater-tint');
  if (!uwTint) {
    uwTint = document.createElement('div');
    uwTint.id = 'u202-underwater-tint';
    uwTint.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:22;background:rgba(14,116,144,0.34);opacity:0;transition:opacity 0.25s ease;';
    document.body.appendChild(uwTint);
  }

  let wasInWater = false;
  const _quadFogTarget = new THREE.Color();

  return function updateQuadrantWater(elapsed, dt, playerPos = null, cameraPos = null, skyColors = null) {
    // 1. Update Custom GLSL Water & GPU Wind Uniforms
    windUniforms.uTime.value = elapsed;
    for (let i = 0; i < waterMaterials.length; i++) {
      const u = waterMaterials[i].uniforms;
      u.uTime.value = elapsed;
      if (skyColors?.top) u.uSkyTop.value.copy(skyColors.top);
      if (skyColors?.hor) u.uHorizonColor.value.lerp(skyColors.hor, 0.05);
    }

    // 2. Smooth 3-Second Quadrant Atmospheric Tint Interpolation When Visiting Any Pond/Lagoon
    const refPos = playerPos || cameraPos;
    if (refPos && scene.fog) {
      const nearSite = TARGET_WATERS.slice(0, 4).find((w) => Math.hypot(refPos.x - w.x, refPos.z - w.z) < 68);
      if (nearSite) {
        const qKey = detectQuadrantKey(nearSite.x, nearSite.z);
        const tintHex = QUADRANT_WATER_PRESETS[qKey]?.fogTint;
        if (tintHex) {
          _quadFogTarget.set(tintHex);
          scene.fog.color.lerp(_quadFogTarget, 1 - Math.exp(-dt * 1.1));
        }
      }
    }

    // 3. Animate Low-Velocity Drifting Leaves & Petals Settling Softly Toward the Water
    if (petalPoints) {
      const arr = petalPoints.geometry.attributes.position.array;
      for (let i = 0; i < driftingPetals.length; i++) {
        const p = driftingPetals[i];
        const fallCycle = ((elapsed * p.speed + p.phase) % 5.0) / 5.0;
        arr[i * 3] = p.cx + Math.sin(elapsed * 0.9 + p.phase) * p.rx * (0.4 + fallCycle * 0.8);
        arr[i * 3 + 1] = p.cy * (1.0 - fallCycle) + 0.16;
        arr[i * 3 + 2] = p.cz + Math.cos(elapsed * 0.8 + p.phase * 1.3) * p.rx * (0.4 + fallCycle * 0.8);
      }
      petalPoints.geometry.attributes.position.needsUpdate = true;
    }

    // 4. Advance Pooled Splash Particle Bursts
    for (const slot of splashPool) {
      if (slot.life <= 0) continue;
      slot.life -= dt;
      if (slot.life <= 0) {
        slot.pts.material.visible = false;
        continue;
      }
      slot.pts.material.opacity = Math.max(0, slot.life * 1.35);
      for (let i = 0; i < SPLASH_DROPS; i++) {
        slot.vel[i * 3 + 1] -= 9.8 * dt;
        slot.pos[i * 3] += slot.vel[i * 3] * dt;
        slot.pos[i * 3 + 1] += slot.vel[i * 3 + 1] * dt;
        slot.pos[i * 3 + 2] += slot.vel[i * 3 + 2] * dt;
      }
      slot.pts.geometry.attributes.position.needsUpdate = true;
    }

    // 5. Player Splash Impact Detection + Proximity Water-Lapping Audio + Underwater Camera Tint
    let minWaterDist = Infinity;
    let inWaterNow = false;
    let cameraSubmerged = false;

    for (const reg of waterRegions) {
      const d = reg.isRiverStrip
        ? Math.max(0, Math.abs((refPos?.x ?? 999) - reg.cx) - reg.rx)
        : Math.max(0, Math.hypot((refPos?.x ?? 999) - reg.cx, (refPos?.z ?? 999) - reg.cz) - Math.max(reg.rx, reg.rz));
      if (d < minWaterDist) minWaterDist = d;

      if (playerPos && d <= 0.2 && playerPos.y <= reg.waterY + 0.45) inWaterNow = true;
      if (cameraPos) {
        const camD = reg.isRiverStrip
          ? Math.max(0, Math.abs(cameraPos.x - reg.cx) - reg.rx)
          : Math.max(0, Math.hypot(cameraPos.x - reg.cx, cameraPos.z - reg.cz) - Math.max(reg.rx, reg.rz));
        if (camD <= 0.2 && cameraPos.y < reg.waterY) cameraSubmerged = true;
      }
    }

    if (inWaterNow && !wasInWater && playerPos) spawnSplashBurst(playerPos.x, playerPos.y, playerPos.z);
    wasInWater = inWaterNow;

    uwTint.style.opacity = cameraSubmerged ? '1' : '0';
    if (lapGain && lowpassNode && audioCtx) {
      const targetVol = minWaterDist < 36 ? (1 - minWaterDist / 36) * 0.045 : 0;
      lapGain.gain.setTargetAtTime(targetVol, audioCtx.currentTime, 0.15);
      lowpassNode.frequency.setTargetAtTime(cameraSubmerged ? 240 : 880, audioCtx.currentTime, 0.12);
    }
  };
}

