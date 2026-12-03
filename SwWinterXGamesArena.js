// --- START: SwWinterXGamesArena V2 Block 1 of 6 (Setup & Fast Fresnel Glass Materials) ---
import * as THREE from 'three';

export class SwWinterXGamesArena {
  constructor(scene, avatarMgr, state, helpers, options = {}) {
    this.scene = scene;
    this.avatarMgr = avatarMgr;
    this.state = state;
    this.helpers = helpers;

// --- START: Shift Center to (-214, -214) & Scale 0.48 for Full Parking Clearance ---
    this.center = new THREE.Vector3(options.x ?? -214, 0, options.z ?? -214);
    this.doorPos = new THREE.Vector3(-207.2, 0.8, -207.2);
    this.root = new THREE.Group();
    this.root.name = 'SwWinterXGamesArena';

    this.exteriorShell = new THREE.Group();
    this.rooftopPipe = new THREE.Group();
    this.glassFacade = new THREE.Group();
    this.interiorDiorama = new THREE.Group();
    this.auroraLighting = new THREE.Group();
    this.root.add(this.exteriorShell, this.rooftopPipe, this.glassFacade, this.interiorDiorama, this.auroraLighting);

    this._tvFrameCounter = 0;
    this._trailCount = 28;
    this._trailPoints = [];
    this._promptVisible = false;
    this._entryCooldown = 0;

    this._initMaterials();
    this._buildFoundationSkisPolesAndBoard();
    this._buildGlassWingsAndEnclosedDome();
    this._buildRooftopPipeAndRiders();
    this._buildInteriorLandmarksAndFrontEntry();
    this._registerColliderAndTrigger();

    this.root.position.copy(this.center);
    this.root.children.forEach((grp) => grp.position.sub(this.center));
    this.root.rotation.y = -Math.PI * 0.25;
    this.root.scale.setScalar(0.48);
    this.scene.add(this.root);
// --- END: Shift Center to (-214, -214) & Scale 0.48 for Full Parking Clearance ---

  }

  _evalSaddleHeight(u) {
    const t = Math.max(0, (Math.abs(u) - 0.42) / 0.58);
    return 8.6 + (t * t * t * (t * (t * 6 - 15) + 10)) * 13.8;
  }

  _initMaterials() {
    this.carbonMat = new THREE.MeshStandardMaterial({ color: 0x0b0f17, roughness: 0.36, metalness: 0.72 });
    this.whiteHullMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.18, metalness: 0.12 });
    this.skyBlueMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.5, roughness: 0.25, metalness: 0.65 });
    this.goldMat = new THREE.MeshStandardMaterial({ color: 0xffd15c, roughness: 0.14, metalness: 0.94 });
    this.cyanGlowMat = new THREE.MeshStandardMaterial({ color: 0x00d2ff, emissive: 0x00d2ff, emissiveIntensity: 2.1, roughness: 0.2 });
    this.purpleGlowMat = new THREE.MeshStandardMaterial({ color: 0x9d00ff, emissive: 0x9d00ff, emissiveIntensity: 2.1, roughness: 0.2 });
    this.limeGlowMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 2.1, roughness: 0.2 });
    this.crimsonGlowMat = new THREE.MeshStandardMaterial({ color: 0xff1e42, emissive: 0xff1e42, emissiveIntensity: 2.5, roughness: 0.15 });

    // Fast Clear Exterior Glass (Zero transmission render pass)
    this.clearGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd, transparent: true, opacity: 0.26, roughness: 0.06,
      metalness: 0.1, reflectivity: 0.95, depthWrite: false, side: THREE.DoubleSide
    });

 // --- START: Fix Purple Dome Shader Newline in World/SwWinterXGamesArena.js ---
    // Fast Violet/Purple Architectural Glass with Lightweight Fresnel Rim Tint
    this.purpleDomeMat = new THREE.MeshStandardMaterial({
      color: 0x9333ea, emissive: 0x6b21a8, emissiveIntensity: 0.65,
      transparent: true, opacity: 0.42, roughness: 0.08, metalness: 0.15,
      depthWrite: false, side: THREE.DoubleSide
    });
    this.purpleDomeMat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        'float fresnel = pow(1.0 - abs(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))), 2.2);\ngl_FragColor.rgb += vec3(0.55, 0.15, 0.95) * fresnel * 0.65;\n#include <dithering_fragment>'
      );
    };
  }
// --- END: Fix Purple Dome Shader Newline in World/SwWinterXGamesArena.js ---
// --- START: SwWinterXGamesArena V2 Block 2 of 6 (X-Skis, Horizontal Poles & Curved Black Snowboard) ---
  _buildFoundationSkisPolesAndBoard() {
    const { x: cx, z: cz } = this.center;
    const c = document.createElement('canvas'); c.width = 512; c.height = 1024;
    const g = c.getContext('2d');
    g.fillStyle = '#07090e'; g.fillRect(0, 0, 512, 1024);
    g.strokeStyle = '#ffd15c'; g.lineWidth = 10; g.strokeRect(18, 18, 476, 988);
    g.save(); g.translate(256, 105); g.shadowColor = '#9d00ff'; g.shadowBlur = 28;
    g.fillStyle = '#d8b4fe'; g.font = '900 72px sans-serif'; g.textAlign = 'center'; g.fillText('#202', 0, 24); g.restore();
    g.save(); g.translate(256, 918); g.rotate(Math.PI); g.shadowColor = '#00d2ff'; g.shadowBlur = 28;
    g.fillStyle = '#bae6fd'; g.font = '900 52px sans-serif'; g.textAlign = 'center'; g.fillText('#letsshred', 0, 18); g.restore();
    const sbTex = new THREE.CanvasTexture(c); sbTex.colorSpace = THREE.SRGBColorSpace;

    const skiLen = 84.0, skiHalfW = 2.2;
    const skiShape = new THREE.Shape();
    skiShape.moveTo(-skiHalfW, -skiLen / 2 + 3.4);
    skiShape.quadraticCurveTo(-skiHalfW * 0.72, 0, -skiHalfW, skiLen / 2 - 3.4);
    skiShape.absarc(0, skiLen / 2 - 3.4, skiHalfW, Math.PI, 0, true);
    skiShape.quadraticCurveTo(skiHalfW * 0.72, 0, skiHalfW, -skiLen / 2 + 3.4);
    skiShape.absarc(0, -skiLen / 2 + 3.4, skiHalfW, 0, Math.PI, true);
    const skiGeo = new THREE.ExtrudeGeometry(skiShape, { depth: 0.28, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.1, bevelSegments: 3 });
    skiGeo.rotateX(Math.PI / 2);

    [-0.62, 0.62].forEach((ang, idx) => {
      const skiGrp = new THREE.Group();
      const body = new THREE.Mesh(skiGeo, [this.carbonMat, this.goldMat]); body.position.y = 0.28; skiGrp.add(body);
      for (const s of [-1, 1]) {
        const shovel = new THREE.Mesh(new THREE.CylinderGeometry(skiHalfW * 0.96, skiHalfW * 0.85, 2.8, 18, 1, false, 0, Math.PI), this.skyBlueMat);
        shovel.rotation.z = Math.PI / 2; shovel.rotation.y = s > 0 ? Math.PI : 0; shovel.position.set(0, 0.52, s * (skiLen / 2 - 1.9));
        skiGrp.add(shovel);
      }
      skiGrp.position.set(cx, idx * 0.05, cz); skiGrp.rotation.y = ang;
      this.exteriorShell.add(skiGrp);
    });

    for (const px of [-9.5, 9.5]) {
      const poleGrp = new THREE.Group();
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 78.0, 12), this.carbonMat); shaft.rotation.x = Math.PI / 2;
      const basket = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.14, 8, 20), this.cyanGlowMat); basket.position.z = -36.0;
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.42, 4.4, 12), this.goldMat); grip.rotation.x = Math.PI / 2; grip.position.z = 37.0;
      poleGrp.add(shaft, basket, grip); poleGrp.position.set(cx + px, 0.56, cz);
      this.exteriorShell.add(poleGrp);
    }

    const sbHalfW = 19.8, sbHalfL = 40.0, segsU = 56, segsV = 20;
    const pos = [], uvs = [], idx = [];
    for (let iu = 0; iu <= segsU; iu++) {
      const u = -1 + (2 * iu) / segsU, zLocal = u * sbHalfL;
      const lipT = Math.max(0, (Math.abs(u) - 0.78) / 0.22);
      const yLift = 0.88 + Math.pow(lipT, 2.2) * 3.2;
      const tipRound = Math.abs(u) > 0.85 ? Math.sqrt(Math.max(0, 1 - Math.pow((Math.abs(u) - 0.85) / 0.15, 2))) : 1.0;
      const halfWAtU = sbHalfW * (0.9 + 0.1 * (u * u)) * tipRound;
      for (let iv = 0; iv <= segsV; iv++) {
        const v = -1 + (2 * iv) / segsV;
        pos.push(cx + v * halfWAtU, yLift, cz + zLocal); uvs.push(iv / segsV, 1 - iu / segsU);
      }
    }
    for (let iu = 0; iu < segsU; iu++) for (let iv = 0; iv < segsV; iv++) {
      const a = iu * (segsV + 1) + iv, b = a + 1, c = a + segsV + 1, d = c + 1; idx.push(a, c, b, b, c, d);
    }
    const sbGeo = new THREE.BufferGeometry();
    sbGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    sbGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    sbGeo.setIndex(idx); sbGeo.computeVertexNormals();
    this.exteriorShell.add(new THREE.Mesh(sbGeo, new THREE.MeshStandardMaterial({ map: sbTex, roughness: 0.2, metalness: 0.45, side: THREE.DoubleSide })));
  }
// --- END: SwWinterXGamesArena V2 Block 2 of 6 (X-Skis, Horizontal Poles & Curved Black Snowboard) ---
// --- START: SwWinterXGamesArena V3 Block 1 of 2 (Solid White Inner Core, Glass Wings & Purple Dome) ---
  _buildGlassWingsAndEnclosedDome() {
    const { x: cx, z: cz } = this.center;
    const halfW = 14.5, halfL = 29.5, baseLift = 1.05, deckHalfW = 18.0;

    // 1. Keep Full White Structural U-Vault Body Inside (Rear Wall + End Structural Wing Cores)
    const wallShape = new THREE.Shape();
    wallShape.moveTo(-halfL, baseLift);
    for (let i = 0; i <= 48; i++) { const u = -1 + (2 * i) / 48; wallShape.lineTo(u * halfL, this._evalSaddleHeight(u)); }
    wallShape.lineTo(halfL, baseLift); wallShape.closePath();

    const rearGeo = new THREE.ExtrudeGeometry(wallShape, { depth: 8.6, bevelEnabled: false });
    rearGeo.rotateY(Math.PI / 2);
    const rearHull = new THREE.Mesh(rearGeo, this.whiteHullMat);
    rearHull.position.set(cx - halfW, 0, cz);
    this.exteriorShell.add(rearHull);

// --- START: Front-Side Wing Walls See-Through Glass & Rear Half Solid White ---
    for (const endSign of [-1, 1]) {
      const zO = endSign * halfL, zI = endSign * (halfL - 7.8);
      const yO = this._evalSaddleHeight(endSign), yI = this._evalSaddleHeight(endSign * ((halfL - 7.8) / halfL));
      const wingCore = new THREE.Shape();
      wingCore.moveTo(zO, baseLift); wingCore.lineTo(zO, yO);
      wingCore.quadraticCurveTo((zO + zI) * 0.5, (yO + yI) * 0.5 - 0.6, zI, yI);
      wingCore.lineTo(zI, baseLift); wingCore.closePath();

      const rearHalfGeo = new THREE.ExtrudeGeometry(wingCore, { depth: halfW * 0.92, bevelEnabled: false });
      rearHalfGeo.rotateY(Math.PI / 2);
      const rearWingMesh = new THREE.Mesh(rearHalfGeo, this.whiteHullMat);
      rearWingMesh.position.set(cx - halfW + 1.0, 0, cz);

      const frontHalfGeo = new THREE.ExtrudeGeometry(wingCore, { depth: halfW * 0.95, bevelEnabled: false });
      frontHalfGeo.rotateY(Math.PI / 2);
      const frontGlassWingMesh = new THREE.Mesh(frontHalfGeo, this.clearGlassMat);
      frontGlassWingMesh.position.set(cx - halfW + 1.0 + halfW * 0.92, 0, cz);

      this.exteriorShell.add(rearWingMesh);
      this.glassFacade.add(frontGlassWingMesh);
    }

    // 2. Curved See-Through Glass Curtain Facades Wrapping Around Outside Both Wings
// --- END: Front-Side Wing Walls See-Through Glass & Rear Half Solid White ---




    const wingR = 14.8, wingH = 21.35;
    for (const endSign of [-1, 1]) {
      const wingGlass = new THREE.Mesh(
        new THREE.CylinderGeometry(wingR, wingR, wingH, 28, 1, true, endSign < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, Math.PI),
        this.clearGlassMat
      );
      wingGlass.position.set(cx, baseLift + wingH * 0.5, cz + endSign * (halfL - 14.4));
      this.glassFacade.add(wingGlass);
    }

    // 3. Instanced Mullion Grid Over Both Glass Wings (1 Draw Call)
    const mullionMats = [];
    const dummy = new THREE.Object3D();
    for (const endSign of [-1, 1]) {
      const zCenter = cz + endSign * (halfL - 14.4);
      for (let i = 0; i <= 8; i++) {
        const ang = (endSign < 0 ? Math.PI * 0.5 : -Math.PI * 0.5) + (i / 8) * Math.PI;
        dummy.position.set(cx + Math.sin(ang) * (wingR + 0.06), baseLift + wingH * 0.5, zCenter + Math.cos(ang) * (wingR + 0.06));
        dummy.rotation.set(0, ang, 0); dummy.updateMatrix();
        mullionMats.push(dummy.matrix.clone());
      }
    }
    const mullionInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.18, wingH, 0.22), this.skyBlueMat, mullionMats.length);
    mullionMats.forEach((m, idx) => mullionInst.setMatrixAt(idx, m));
    mullionInst.instanceMatrix.needsUpdate = true;
    this.glassFacade.add(mullionInst);

    // 4. Clearly Visible Enclosed Purple-Tinted Spherical Dome Sealing Flush to U-Ramp Coping
    this.purpleDomeMat.color.setHex(0x9333ea);
    this.purpleDomeMat.emissive.setHex(0x6b21a8);
    this.purpleDomeMat.emissiveIntensity = 0.65;
    this.purpleDomeMat.opacity = 0.44;

    const dPos = [], dIdx = [], segsU = 44, segsTheta = 20, domeApexY = 31.2;
    for (let iu = 0; iu <= segsU; iu++) {
      const u = -1 + (2 * iu) / segsU, z = cz + u * halfL, rimY = this._evalSaddleHeight(u) + 0.06;
      const archH = Math.max(2.2, domeApexY - rimY);
      for (let it = 0; it <= segsTheta; it++) {
        const theta = (it / segsTheta) * Math.PI;
        dPos.push(cx + Math.cos(theta) * deckHalfW, rimY + Math.sin(theta) * archH, z);
      }
    }
    for (let iu = 0; iu < segsU; iu++) for (let it = 0; it < segsTheta; it++) {
      const a = iu * (segsTheta + 1) + it, b = a + 1, c = a + segsTheta + 1, d = c + 1;
      dIdx.push(a, c, b, b, c, d);
    }
    const domeGeo = new THREE.BufferGeometry();
    domeGeo.setAttribute('position', new THREE.Float32BufferAttribute(dPos, 3));
    domeGeo.setIndex(dIdx); domeGeo.computeVertexNormals();
    this.rooftopPipe.add(new THREE.Mesh(domeGeo, this.purpleDomeMat));

    // 5. Structural Blue Arch Ribs Hugging the Extended Dome Down to the Ramp Deck
    for (const uRib of [-0.95, -0.48, 0, 0.48, 0.95]) {
      const z = cz + uRib * halfL, rimY = this._evalSaddleHeight(uRib) + 0.08, archH = Math.max(2.2, domeApexY - rimY);
      const pts = [];
      for (let it = 0; it <= 22; it++) {
        const theta = (it / 22) * Math.PI;
        pts.push(new THREE.Vector3(cx + Math.cos(theta) * (deckHalfW + 0.14), rimY + Math.sin(theta) * (archH + 0.16), z));
      }
      this.rooftopPipe.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.24, 8, false), this.skyBlueMat));
    }
  }
// --- END: SwWinterXGamesArena V3 Block 1 of 2 (Solid White Inner Core, Glass Wings & Purple Dome) ---

// --- START: SwWinterXGamesArena V2 Block 4 of 6 (Rooftop Pipe, Snowboarder & Outer Skiers) ---
  _buildRooftopPipeAndRiders() {
    const { x: cx, z: cz } = this.center;
    const pipeHalfW = 10.6, deckHalfW = 18.0, halfL = 29.5;

    // 1. Visual Rooftop Snow Halfpipe Deck (No Physics Colliders)
    const pos = [], idx = [];
    for (let i = 0; i <= 52; i++) {
      const u = -1 + (2 * i) / 52, y = this._evalSaddleHeight(u) + 0.05, z = cz + u * halfL;
      pos.push(cx - deckHalfW, y, z, cx + deckHalfW, y, z);
      if (i < 52) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    }
    const deckGeo = new THREE.BufferGeometry();
    deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    deckGeo.setIndex(idx); deckGeo.computeVertexNormals();
    const snowMat = this.whiteHullMat.clone(); snowMat.side = THREE.DoubleSide;
    this.rooftopPipe.add(new THREE.Mesh(deckGeo, snowMat));

    // 2. Glowing Neon Cyan Trim Along Outdoor Ramp + Hangout Benches
    const woodBenchMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.65 });
    for (const sideX of [-1, 1]) {
      const pts = [];
      for (let i = 0; i <= 40; i++) { const u = -1 + (2 * i) / 40; pts.push(new THREE.Vector3(cx + sideX * pipeHalfW, this._evalSaddleHeight(u) + 0.14, cz + u * halfL)); }
      this.auroraLighting.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.28, 8, false), this.cyanGlowMat));
      for (const bz of [cz - 5.2, cz, cz + 5.2]) {
        const bench = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.55, 3.8), woodBenchMat);
        bench.position.set(cx + sideX * (pipeHalfW + 5.0), 8.95, bz);
        this.rooftopPipe.add(bench);
      }
    }
    for (const endSign of [-1, 1]) {
      const copingRail = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, pipeHalfW * 2 + 0.6, 14), this.cyanGlowMat);
      copingRail.rotation.z = Math.PI / 2; copingRail.position.set(cx, this._evalSaddleHeight(endSign) + 0.32, cz + endSign * (halfL - 0.08));
      this.auroraLighting.add(copingRail);
    }

    // 3. Simulated Rooftop Snowboarder + Glowing Crimson Ribbon Trail
    this.riderGroup = new THREE.Group();
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 1.85), this.carbonMat);
    const boardEdge = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 1.8), this.crimsonGlowMat);
    const riderBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.85, 6, 10), this.whiteHullMat); riderBody.position.set(0, 0.8, 0); riderBody.rotation.z = 0.22;
    const riderHead = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), this.carbonMat); riderHead.position.set(0.08, 1.45, 0);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.32), this.cyanGlowMat); visor.position.set(0.18, 1.46, 0);
    this.riderGroup.add(board, boardEdge, riderBody, riderHead, visor);
    this.rooftopPipe.add(this.riderGroup);

    const trailGeo = new THREE.BufferGeometry();
    const tPos = new Float32Array(this._trailCount * 2 * 3), tCol = new Float32Array(this._trailCount * 2 * 3), tIdx = [];
    for (let i = 0; i < this._trailCount - 1; i++) { const b = i * 2; tIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    trailGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3)); trailGeo.setAttribute('color', new THREE.BufferAttribute(tCol, 3)); trailGeo.setIndex(tIdx);
    this.riderTrailMesh = new THREE.Mesh(trailGeo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }));
    this.riderTrailMesh.frustumCulled = false;
    this.rooftopPipe.add(this.riderTrailMesh);

    // 4. Two Simulated Skiers Carving the Outer Ski Lanes
    this.skierGroups = [];
    for (const sideX of [-1, 1]) {
      const skGrp = new THREE.Group();
      for (const sx of [-0.22, 0.22]) { const ski = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 1.9), this.skyBlueMat); ski.position.set(sx, 0.03, 0); skGrp.add(ski); }
      const sBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 0.8, 6, 10), sideX < 0 ? this.skyBlueMat : this.purpleGlowMat); sBody.position.set(0, 0.78, 0);
      const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), this.whiteHullMat); sHead.position.set(0, 1.42, 0);
      skGrp.add(sBody, sHead); this.rooftopPipe.add(skGrp);
      this.skierGroups.push({ grp: skGrp, sideX });
    }
  }
// --- END: SwWinterXGamesArena V2 Block 4 of 6 (Rooftop Pipe, Snowboarder & Outer Skiers) ---
// --- START: SwWinterXGamesArena V3 Block 2 of 2 (Square Exterior Elevator, Tucked Lounge & Front Statue) ---
  _buildInteriorLandmarksAndFrontEntry() {
    const { x: cx, z: cz } = this.center;
    const glassX = cx + 14.5, halfBayZ = 15.2;
    const oakMat = new THREE.MeshStandardMaterial({ color: 0x854d27, roughness: 0.65 });
    const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72 });
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.55 });
    const warmGlowMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xf59e0b, emissiveIntensity: 1.4 });

    // 1. Ground Floor Slab, Pro Snow Shop, Alpine Café & Live Winter X-Games TVs Inside Front Glass
    const floor = new THREE.Mesh(new THREE.BoxGeometry(26.0, 0.16, 54.0), slateMat);
    floor.position.set(cx + 0.5, 1.12, cz); this.interiorDiorama.add(floor);

    for (const [zOff, mat] of [[-7.5, oakMat], [7.5, creamMat]]) {
      const counter = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.8, 1.1, 18, 1, false, 0, Math.PI), mat);
      counter.position.set(cx + 9.2, 1.7, cz + zOff);
      this.interiorDiorama.add(counter);
    }

    if (!this._tvCanvas) {
      this._tvCanvas = document.createElement('canvas'); this._tvCanvas.width = 256; this._tvCanvas.height = 128;
      this._tvCtx = this._tvCanvas.getContext('2d');
      this._tvTexture = new THREE.CanvasTexture(this._tvCanvas); this._tvTexture.colorSpace = THREE.SRGBColorSpace;
      this.tvScreenMat = new THREE.MeshStandardMaterial({ map: this._tvTexture, emissiveMap: this._tvTexture, emissive: 0xffffff, emissiveIntensity: 1.4, roughness: 0.15 });
    }
    for (const tz of [cz - 7.5, cz, cz + 7.5]) {
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.85), this.tvScreenMat);
      screen.rotation.y = Math.PI / 2; screen.position.set(cx + 5.95, 5.2, tz);
      this.interiorDiorama.add(screen);
    }

 // --- START: Relocate Panoramic Glass Elevator, Ground Pad & Bridge to Rear Right Wall ---
    // 2. Relocated Exterior Panoramic Glass Elevator on Rear Wall Right Side (Adjacent to Pier)
    const elevX = cx - 17.0, elevZ = cz + 17.5, shaftH = 21.4;
    const titaniumMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.28, metalness: 0.88 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.14, metalness: 0.95 });

    // Ground-Level Rear Boarding Pad with Beveled Titanium Base, Chevrons & Cyan/Violet Neon Trim
    const padBase = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.24, 6.2), titaniumMat);
    padBase.position.set(elevX - 0.6, 0.16, elevZ);
    const padCyanTrim = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.08, 6.4), this.cyanGlowMat);
    padCyanTrim.position.set(elevX - 0.6, 0.26, elevZ);
    const padPurpleTrim = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.09, 5.6), this.purpleGlowMat);
    padPurpleTrim.position.set(elevX - 0.6, 0.28, elevZ);
    this.interiorDiorama.add(padBase, padCyanTrim, padPurpleTrim);

    for (let c = 0; c < 3; c++) {
      const chev = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 1.8), this.cyanGlowMat);
      chev.position.set(elevX - 2.9 + c * 0.55, 0.31, elevZ);
      this.interiorDiorama.add(chev);
    }

    // Shaft Glass Enclosure, Chrome Corner Beams & Vertical Neon Guide Strips
    const elevShaft = new THREE.Mesh(new THREE.BoxGeometry(3.8, shaftH, 3.8), this.clearGlassMat);
    elevShaft.position.set(elevX, 0.3 + shaftH * 0.5, elevZ);
    this.interiorDiorama.add(elevShaft);

    for (const dx of [-1.85, 1.85]) for (const dz of [-1.85, 1.85]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, shaftH, 0.18), chromeMat);
      post.position.set(elevX + dx, 0.3 + shaftH * 0.5, elevZ + dz);
      const guideStrip = new THREE.Mesh(new THREE.BoxGeometry(0.06, shaftH - 0.4, 0.06), dz < 0 ? this.cyanGlowMat : this.purpleGlowMat);
      guideStrip.position.set(elevX + dx * 0.92, 0.3 + shaftH * 0.5, elevZ + dz * 0.92);
      this.interiorDiorama.add(post, guideStrip);
    }

    // Elevated Rear Walkway Bridge Connecting Upper Elevator Landing to Roof Halfpipe Deck
    const bridgeW = 4.6, bridgeY = 21.8;
    const bridgeDeck = new THREE.Mesh(new THREE.BoxGeometry(bridgeW, 0.28, 3.6), titaniumMat);
    bridgeDeck.position.set(elevX + 2.3, bridgeY, elevZ);
    this.interiorDiorama.add(bridgeDeck);
    for (const bz of [-1.75, 1.75]) {
      const railGlass = new THREE.Mesh(new THREE.BoxGeometry(bridgeW, 1.05, 0.1), this.clearGlassMat);
      railGlass.position.set(elevX + 2.3, bridgeY + 0.65, elevZ + bz);
      const neonHandrail = new THREE.Mesh(new THREE.BoxGeometry(bridgeW, 0.09, 0.14), bz < 0 ? this.cyanGlowMat : this.purpleGlowMat);
      neonHandrail.position.set(elevX + 2.3, bridgeY + 1.18, elevZ + bz);
      this.interiorDiorama.add(railGlass, neonHandrail);
    }

    // Futuristic Panoramic Glass-and-Chrome Elevator Capsule (Replacing Boxy Cab)
    this.elevatorCab = new THREE.Group();
    const cabFloor = new THREE.Mesh(new THREE.CylinderGeometry(1.68, 1.52, 0.26, 20), titaniumMat);
    cabFloor.position.y = -1.22;
    const cabCeiling = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.68, 0.26, 20), titaniumMat);
    cabCeiling.position.y = 1.22;
    const cabGlassWall = new THREE.Mesh(new THREE.CylinderGeometry(1.58, 1.58, 2.2, 20, 1, true), this.clearGlassMat);
    const botNeonRing = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.06, 8, 24), this.cyanGlowMat);
    botNeonRing.rotation.x = Math.PI / 2; botNeonRing.position.y = -1.1;
    const topNeonRing = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.06, 8, 24), this.purpleGlowMat);
    topNeonRing.rotation.x = Math.PI / 2; topNeonRing.position.y = 1.1;
    const interiorPanel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.75, 1.35), this.whiteHullMat);
    interiorPanel.position.set(1.15, 0, 0);
    this.elevatorCab.add(cabFloor, cabCeiling, cabGlassWall, botNeonRing, topNeonRing, interiorPanel);
    this.elevatorCab.position.set(elevX, 3.6, elevZ);
    this.interiorDiorama.add(this.elevatorCab);

    // 3. Second-Floor Hangout Lounge Tucked Cleanly Under Left Wing Slope (Zero Ramp Clipping)
// --- END: Relocate Panoramic Glass Elevator, Ground Pad & Bridge to Rear Right Wall ---


    const loungeZ = cz + 16.5, mezzY = 11.4;
    const mezzDeck = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.3, 8.8), slateMat);
    mezzDeck.position.set(cx + 9.2, mezzY, loungeZ);
    const mezzRail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.05, 8.8), this.clearGlassMat);
    mezzRail.position.set(cx + 12.9, mezzY + 0.65, loungeZ);
    const sofa = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.75, 5.2), oakMat);
    sofa.position.set(cx + 7.2, mezzY + 0.5, loungeZ);
    const loungeTable = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.14, 14), creamMat);
    loungeTable.position.set(cx + 9.6, mezzY + 0.8, loungeZ);
    const loungeStrip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 8.8), warmGlowMat);
    loungeStrip.position.set(cx + 12.9, mezzY, loungeZ);
    this.interiorDiorama.add(mezzDeck, mezzRail, sofa, loungeTable, loungeStrip);

    // 4. Front Blue-Tinted Glass Wall, Gold-Handled Double Glass Doors, Neon Purple Sign & Entrance Statue
    const pos = [], idx = [];
    for (let i = 0; i <= 28; i++) {
      const u = -1 + (2 * i) / 28, z = cz + u * halfBayZ, topY = this._evalSaddleHeight(u * (halfBayZ / 29.5)) - 0.15;
      pos.push(glassX, 1.05, z, glassX, topY, z);
      if (i < 28) { const b = i * 2; idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    }
    const glassGeo = new THREE.BufferGeometry(); glassGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    glassGeo.setIndex(idx); glassGeo.computeVertexNormals();
    this.glassFacade.add(new THREE.Mesh(glassGeo, this.clearGlassMat));

    const doorTop = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.28, 5.4), this.goldMat); doorTop.position.set(glassX + 0.18, 4.75, cz);
    this.glassFacade.add(doorTop);
    for (const s of [-1, 1]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 3.7, 0.24), this.goldMat); jamb.position.set(glassX + 0.18, 2.9, cz + s * 2.58);
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.6, 2.42), this.clearGlassMat); leaf.position.set(glassX + 0.22, 2.88, cz + s * 1.24);
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.25, 10), this.goldMat); handle.position.set(glassX + 0.36, 2.85, cz + s * 0.24);
      this.glassFacade.add(jamb, leaf, handle);
    }

    const c = document.createElement('canvas'); c.width = 512; c.height = 160; const g = c.getContext('2d');
    g.fillStyle = '#090d16'; g.fillRect(0, 0, 512, 160); g.strokeStyle = '#9d00ff'; g.lineWidth = 8; g.strokeRect(8, 8, 496, 144);
    g.fillStyle = '#e9d5ff'; g.font = '900 34px sans-serif'; g.textAlign = 'center'; g.fillText('WINTER X-GAMES • 202', 256, 92);
    const signTex = new THREE.CanvasTexture(c); signTex.colorSpace = THREE.SRGBColorSpace;
    const frontSign = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 2.8), new THREE.MeshStandardMaterial({ map: signTex, emissive: 0x9d00ff, emissiveMap: signTex, emissiveIntensity: 0.95 }));
    frontSign.position.set(glassX + 0.36, 6.75, cz); frontSign.rotation.y = Math.PI / 2;
    const entryPad = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.08, 6.4), this.cyanGlowMat); entryPad.position.set(glassX + 2.8, 0.92, cz);
    this.glassFacade.add(frontSign, entryPad);

    // Front Entrance Twin-Peak Snowboarder Statue
    const statGrp = new THREE.Group();
    const snowBase = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 4.0, 0.8, 18), new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.45 }));
    snowBase.position.y = 0.4; statGrp.add(snowBase);
    for (const [px, pz, h, r] of [[-1.2, -0.2, 3.8, 1.8], [1.2, 0.2, 3.2, 1.55]]) {
      const peak = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })); peak.position.set(px, 0.8 + h / 2, pz);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.46, h * 0.46, 7), this.whiteHullMat); cap.position.set(px, 0.8 + h * 0.77, pz);
      statGrp.add(peak, cap);
    }
    // --- START: Fix Read-Only Position Assignment on Entrance Statue ---
    const jumper = new THREE.Group();
    const jBoard = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.1, 2.3), this.carbonMat);
    const jBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.8, 6, 10), new THREE.MeshStandardMaterial({ color: 0x22c55e }));
    jBody.position.set(0, 1.1, 0);
    const jHead = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), new THREE.MeshStandardMaterial({ color: 0x9333ea }));
    jHead.position.set(0, 1.75, 0);
    jumper.add(jBoard, jBody, jHead);
    jumper.position.set(0, 3.1, 0);
    jumper.rotation.set(-0.25, 0.35, 0.3);
    statGrp.add(jumper);
    statGrp.position.set(cx + 21.5, 0.88, cz + 11.5);
    this.exteriorShell.add(statGrp);
// --- END: Fix Read-Only Position Assignment on Entrance Statue ---
  }
// --- END: SwWinterXGamesArena V3 Block 2 of 2 (Square Exterior Elevator, Tucked Lounge & Front Statue) ---

// --- START: SwWinterXGamesArena V2 Block 6 of 6 (Collider, Walk-Up Entry Trigger & Update Loop) ---
  _registerColliderAndTrigger() {
    // Simplified Ground-Level Footprint Collider Only (Zero Upper-Level / Roof Ramp Colliders)
    window.BUILDING_COLLIDERS = window.BUILDING_COLLIDERS || [];
    window.BUILDING_COLLIDERS.push({
      id: 'SW_WINTER_XGAMES_GROUND',
      minX: this.center.x - 16, maxX: this.center.x + 12,
      minZ: this.center.z - 16, maxZ: this.center.z + 12
    });

    window.NEIGHBORHOOD_INTERACTABLES = window.NEIGHBORHOOD_INTERACTABLES || [];
    window.NEIGHBORHOOD_INTERACTABLES.push({
      id: 'SW_WINTER_XGAMES_ARENA',
      label: '🏂 Enter SW Winter X-Games Arena (2.5D) [E]',
      x: this.doorPos.x, z: this.doorPos.z, radius: 7.5,
      onInteract: () => this.openXGames()
    });
  }

  openXGames() {
    if (window.miniGames?.openGame) window.miniGames.openGame('xgames');
    else if (window.miniGames?.open) window.miniGames.open('xgames');
    else if (window.openMiniGame) window.openMiniGame('xgames');
    else this.helpers?.addToast?.('🏂 Entering <strong>SW Winter X-Games Arena</strong>!', '#38BDF8');
  }

  update(timeSec) {
    const { x: cx, z: cz } = this.center;

    // 1. Rooftop Snowboarder + Crimson Ribbon Trail
    if (this.riderGroup && this.riderTrailMesh) {
      const cycle = (timeSec * 0.34) % 2.0, dir = cycle < 1.0 ? 1 : -1, p = cycle < 1.0 ? cycle : 2.0 - cycle;
      const u = -0.94 + p * 1.88, pipeZ = cz + u * 28.0, carveX = cx + Math.sin(timeSec * 2.1) * 5.0;
      const baseDeckY = this._evalSaddleHeight(u) + 0.16, airLift = Math.sin(Math.max(0, (Math.abs(u) - 0.84) / 0.16) * Math.PI) * 2.8;
      this.riderGroup.position.set(carveX, baseDeckY + airLift, pipeZ);
      this.riderGroup.rotation.y = (dir > 0 ? 0 : Math.PI) + airLift * 1.45;
      this._trailPoints.unshift({ x: carveX, y: baseDeckY + airLift + 0.1, z: pipeZ });
      if (this._trailPoints.length > this._trailCount) this._trailPoints.pop();
      const posAttr = this.riderTrailMesh.geometry.attributes.position, colAttr = this.riderTrailMesh.geometry.attributes.color;
      for (let i = 0; i < this._trailCount; i++) {
        const pt = this._trailPoints[Math.min(i, this._trailPoints.length - 1)] || this.riderGroup.position, fade = 1 - i / this._trailCount;
        posAttr.setXYZ(i * 2, pt.x - 0.3 * fade, pt.y, pt.z); posAttr.setXYZ(i * 2 + 1, pt.x + 0.3 * fade, pt.y, pt.z);
        colAttr.setXYZ(i * 2, fade, 0.12 * fade, 0.26 * fade); colAttr.setXYZ(i * 2 + 1, fade, 0.12 * fade, 0.26 * fade);
      }
      posAttr.needsUpdate = true; colAttr.needsUpdate = true;
    }

    // 2. Two Simulated Skiers in the Outer Ski Lanes
    if (this.skierGroups) {
      this.skierGroups.forEach(({ grp, sideX }, idx) => {
        const sc = (timeSec * 0.28 + idx * 0.85) % 2.0, sDir = sc < 1.0 ? 1 : -1, sp = sc < 1.0 ? sc : 2.0 - sc;
        const su = -0.9 + sp * 1.8, sz = cz + su * 27.5;
        grp.position.set(cx + sideX * 12.6 + Math.sin(timeSec * 3.2 + idx) * 0.9, this._evalSaddleHeight(su) + 0.12, sz);
        grp.rotation.y = sDir > 0 ? 0 : Math.PI;
      });
    }

    // --- START: Animate Panoramic Elevator & Live Winter X-Games TVs ---
  // --- START: Align Side Elevator Travel Height ---
    // 3. Panoramic Glass Elevator Cab Smooth Sin/Lerp Animation
    if (this.elevatorCab) {
      const liftT = 0.5 - 0.5 * Math.cos(timeSec * 0.65);
      this.elevatorCab.position.y = THREE.MathUtils.lerp(2.2, 20.8, liftT);
// --- END: Align Side Elevator Travel Height ---


    }

    // 3B. Live Winter X-Games TV Broadcast Update (Throttled Every 6 Frames)
    if (this._tvCtx && this._tvTexture && ++this._tvFrameCounter % 6 === 0) {
      const ctx = this._tvCtx;
      ctx.fillStyle = '#071324'; ctx.fillRect(0, 0, 256, 128);
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath(); ctx.moveTo(0, 92); ctx.lineTo(48, 38); ctx.lineTo(108, 82); ctx.lineTo(176, 30); ctx.lineTo(256, 88); ctx.lineTo(256, 128); ctx.lineTo(0, 128); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(20, 52); ctx.quadraticCurveTo(128, 124, 236, 52); ctx.stroke();
      const rx = 128 + Math.sin(timeSec * 2.6) * 96, ry = 88 - Math.pow(Math.sin(timeSec * 2.6), 2) * 38;
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(rx, ry, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#dc2626'; ctx.fillRect(8, 8, 48, 18);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 11px sans-serif'; ctx.fillText('● LIVE', 13, 21);
      ctx.fillStyle = '#ffd15c'; ctx.font = 'bold 11px monospace'; ctx.fillText('WINTER X-GAMES • 96.8', 62, 21);
      this._tvTexture.needsUpdate = true;
    }

    // 4. Front Door Walk-Up Entry Trigger
// --- END: Animate Panoramic Elevator & Live Winter X-Games TVs ---


    const p = this.avatarMgr?.playerRoot?.position;
    if (p && !this.state?.pausedFor2DOverlay) {
      const dist = Math.hypot(p.x - this.doorPos.x, p.z - this.doorPos.z);
      if (dist < 4.5 && timeSec > this._entryCooldown) {
        this._entryCooldown = timeSec + 4.0;
        this.openXGames();
      }
      if (dist < 8.5) {
        this._promptVisible = true;
        this._showPromptBanner('🏂 Press <strong>[E]</strong> or Step to Doors to Enter <strong>SW Winter X-Games Arena (2.5D)</strong>');
      } else if (this._promptVisible) {
        this._promptVisible = false; this._hidePromptBanner();
      }
    }
  }

  _showPromptBanner(html) {
    let el = document.getElementById('sw-winter-xgames-prompt');
    if (!el) {
      el = document.createElement('div'); el.id = 'sw-winter-xgames-prompt';
      el.style.cssText = 'position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:30;background:rgba(15,23,42,0.94);border:1px solid #38BDF8;border-radius:12px;padding:9px 18px;font-size:13px;color:#f8fafc;box-shadow:0 8px 24px rgba(0,0,0,0.6);';
      document.body.appendChild(el);
    }
    el.innerHTML = html; el.style.display = 'block';
  }
  _hidePromptBanner() { const el = document.getElementById('sw-winter-xgames-prompt'); if (el) el.style.display = 'none'; }
}
export default SwWinterXGamesArena;
// --- END: SwWinterXGamesArena V2 Block 6 of 6 (Collider, Walk-Up Entry Trigger & Update Loop) ---

