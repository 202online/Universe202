// World/NwXGamesArena.js — Part 1 of 2
// NW Quadrant 2nd Main Attraction: Uptown X-Games Concrete Bowl & Vert Arena (-158, -48)
// Backed off street with forward smoked-glass atrium, vert-ramp wings, logo, S-curve walk & statue.

import * as THREE from 'three';

export class NwXGamesArena {
  constructor(scene, avatarMgr, state, helpers, options = {}) {
    this.scene = scene;
    this.avatarMgr = avatarMgr;
    this.state = state;
    this.helpers = helpers;

    this.center = new THREE.Vector3(options.x ?? -158, 0, options.z ?? -48);
    this.doorPos = new THREE.Vector3(this.center.x + 15.0, 0.25, this.center.z);
    this.root = new THREE.Group();
    this.root.name = 'NwXGamesArena';

// --- START: Neo-Aurora U-Vault Block 1 of 4 (Setup, Materials & ExteriorShell) ---
    this.exteriorShell = new THREE.Group();
    this.exteriorShell.name = 'ExteriorShell';
    this.rooftopPipe = new THREE.Group();
    this.rooftopPipe.name = 'RooftopPipe';
    this.glassFacade = new THREE.Group();
    this.glassFacade.name = 'GlassFacade';
    this.interiorDiorama = new THREE.Group();
    this.interiorDiorama.name = 'InteriorDiorama';
    this.auroraLighting = new THREE.Group();
    this.auroraLighting.name = 'AuroraLighting';
    this.root.add(this.exteriorShell, this.rooftopPipe, this.glassFacade, this.interiorDiorama, this.auroraLighting);

    this._tvFrameCounter = 0;
    this._npcBaseData = [];
    this._trailCount = 26;
    this._trailPoints = [];
    this._promptVisible = false;

    this._initMaterials();
    this._buildExteriorShell();
    this._buildRooftopPipeAndRider();
    this._buildGlassFacade();
    this._buildInteriorDiorama();
    this._buildApproachAndStatue();
    this._registerInteractable();
    this.scene.add(this.root);
  }

  _evalSaddleHeight(u) {
    const t = Math.max(0, (Math.abs(u) - 0.24) / 0.76);
    return 6.2 + (t * t * t * (t * (t * 6 - 15) + 10)) * 9.6;
  }

  _initMaterials() {
    this.carbonMat = new THREE.MeshStandardMaterial({ color: 0x11151d, roughness: 0.42, metalness: 0.65 });
    this.whiteHullMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.18, metalness: 0.12 });
    this.goldMat = new THREE.MeshStandardMaterial({ color: 0xffd15c, roughness: 0.12, metalness: 0.96 });
    this.smartGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xbbeeff, transparent: true, opacity: 0.24, roughness: 0.05,
      metalness: 0.1, reflectivity: 0.95, depthWrite: false, side: THREE.DoubleSide
    });
    this.cyanGlowMat = new THREE.MeshStandardMaterial({ color: 0x00d2ff, emissive: 0x00d2ff, emissiveIntensity: 2.2, roughness: 0.2 });
    this.emeraldGlowMat = new THREE.MeshStandardMaterial({ color: 0x00ff88, emissive: 0x00ff88, emissiveIntensity: 2.0, roughness: 0.2 });
    this.purpleGlowMat = new THREE.MeshStandardMaterial({ color: 0x9d00ff, emissive: 0x9d00ff, emissiveIntensity: 2.1, roughness: 0.2 });
    this.crimsonGlowMat = new THREE.MeshStandardMaterial({ color: 0xff1e42, emissive: 0xff1e42, emissiveIntensity: 2.6, roughness: 0.15 });

    this._tvCanvas = document.createElement('canvas');
    this._tvCanvas.width = 256;
    this._tvCanvas.height = 128;
    this._tvCtx = this._tvCanvas.getContext('2d');
    this._tvTexture = new THREE.CanvasTexture(this._tvCanvas);
    this._tvTexture.colorSpace = THREE.SRGBColorSpace;
    this.tvScreenMat = new THREE.MeshStandardMaterial({
      map: this._tvTexture, emissiveMap: this._tvTexture, emissive: 0xffffff, emissiveIntensity: 1.35, roughness: 0.15
    });
  }

// --- START: Neo-Aurora U-Vault Part 1 of 5 (Crossed X-Skis & Flat Longer Snowboard Base) ---
  _createBoardGraphicTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 1024;
    const g = c.getContext('2d');
    g.fillStyle = '#090d16';
    g.fillRect(0, 0, 512, 1024);

    const stripes = [
      { color: '#00d2ff', offset: -190, w: 92 },
      { color: '#38bdf8', offset: -80,  w: 62 },
      { color: '#84cc16', offset: 10,   w: 74 },
      { color: '#9d00ff', offset: 105,  w: 92 },
      { color: '#ffd15c', offset: 215,  w: 44 },
      { color: '#f8fafc', offset: 280,  w: 55 }
    ];
    g.save();
    g.translate(256, 512);
    g.rotate(-0.48);
    for (const s of stripes) { g.fillStyle = s.color; g.fillRect(-600, s.offset, 1200, s.w); }
    g.restore();

    g.strokeStyle = '#ffd15c'; g.lineWidth = 14; g.strokeRect(22, 22, 468, 980);
    g.fillStyle = 'rgba(9,13,22,0.82)'; g.fillRect(96, 440, 320, 144);
    g.strokeStyle = '#00d2ff'; g.lineWidth = 6; g.strokeRect(96, 440, 320, 144);
    g.fillStyle = '#f8fafc'; g.font = '900 42px sans-serif'; g.textAlign = 'center';
    g.fillText('202 X-GAMES', 256, 505);
    g.fillStyle = '#84cc16'; g.font = 'bold 24px monospace';
    g.fillText('NEO-AURORA EDITION', 256, 548);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _buildExteriorShell() {
    const { x: cx, z: cz } = this.center;
    const halfW = 11.5, halfL = 16.5, baseLift = 0.62;

    this.skyBlueMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.45, roughness: 0.25, metalness: 0.6
    });
    const boardTopMat = new THREE.MeshStandardMaterial({ map: this._createBoardGraphicTexture(), roughness: 0.22, metalness: 0.35 });

    // 1. Two Long Horizontal Skis Laid Flat on the Ground Crossing in a Wide Flat X
    const skiLen = 48.0, skiHalfW = 1.75;
    const skiShape = new THREE.Shape();
    skiShape.moveTo(-skiHalfW, -skiLen / 2 + 2.4);
    skiShape.quadraticCurveTo(-skiHalfW * 0.84, 0, -skiHalfW, skiLen / 2 - 2.4);
    skiShape.absarc(0, skiLen / 2 - 2.4, skiHalfW, Math.PI, 0, true);
    skiShape.quadraticCurveTo(skiHalfW * 0.84, 0, skiHalfW, -skiLen / 2 + 2.4);
    skiShape.absarc(0, -skiLen / 2 + 2.4, skiHalfW, 0, Math.PI, true);

    const skiGeo = new THREE.ExtrudeGeometry(skiShape, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.08, bevelSegments: 2 });
    skiGeo.rotateX(Math.PI / 2);

    [-0.72, 0.72].forEach((ang, idx) => {
      const skiMesh = new THREE.Mesh(skiGeo, [idx === 0 ? this.carbonMat : boardTopMat, this.goldMat]);
      skiMesh.position.set(cx, 0.24 + idx * 0.04, cz);
      skiMesh.rotation.y = ang;
      skiMesh.receiveShadow = true;
      this.exteriorShell.add(skiMesh);
    });

    // 2. Flat, Longer Twin-Tip Snowboard Platform Supported on the Crossed X-Skis
    const sbHalfW = halfW + 1.8, sbStraightL = halfL + 1.6;
    const sbShape = new THREE.Shape();
    sbShape.moveTo(-sbHalfW, -sbStraightL);
    sbShape.quadraticCurveTo(-sbHalfW * 0.88, 0, -sbHalfW, sbStraightL);
    sbShape.absarc(0, sbStraightL, sbHalfW, Math.PI, 0, true);
    sbShape.quadraticCurveTo(sbHalfW * 0.88, 0, sbHalfW, -sbStraightL);
    sbShape.absarc(0, -sbStraightL, sbHalfW, 0, Math.PI, true);

    const sbGeo = new THREE.ExtrudeGeometry(sbShape, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.14, bevelSegments: 3 });
    sbGeo.rotateX(Math.PI / 2);
    const sbDeck = new THREE.Mesh(sbGeo, [boardTopMat, this.goldMat]);
    sbDeck.position.set(cx, baseLift, cz);
    sbDeck.receiveShadow = true;
    this.exteriorShell.add(sbDeck);
// --- END: Neo-Aurora U-Vault Part 1 of 5 (Crossed X-Skis & Flat Longer Snowboard Base) ---
// --- START: Neo-Aurora U-Vault Part 2 of 5 (U-Vault Walls, Sky-Blue Frame & Cyan Ramp Trim) ---
    // 3. Rear Full-Depth C2 Saddle Hull (-X Back Wall) & Twin Peak Wings
    const wallShape = new THREE.Shape();
    wallShape.moveTo(-halfL, baseLift);
    for (let i = 0; i <= 44; i++) {
      const u = -1 + (2 * i) / 44;
      wallShape.lineTo(u * halfL, this._evalSaddleHeight(u));
    }
    wallShape.lineTo(halfL, baseLift);
    wallShape.closePath();

    const rearGeo = new THREE.ExtrudeGeometry(wallShape, { depth: 5.8, bevelEnabled: true, bevelThickness: 0.16, bevelSize: 0.14, bevelSegments: 2 });
    rearGeo.rotateY(Math.PI / 2);
    const rearHull = new THREE.Mesh(rearGeo, this.whiteHullMat);
    rearHull.position.set(cx - halfW, 0, cz);
    this.exteriorShell.add(rearHull);

    for (const endSign of [-1, 1]) {
      const zO = endSign * halfL, zI = endSign * (halfL - 5.6);
      const yO = this._evalSaddleHeight(endSign), yI = this._evalSaddleHeight(endSign * ((halfL - 5.6) / halfL));
      const wingShape = new THREE.Shape();
      wingShape.moveTo(zO, baseLift); wingShape.lineTo(zO, yO);
      wingShape.quadraticCurveTo((zO + zI) * 0.5, (yO + yI) * 0.5 - 0.6, zI, yI);
      wingShape.lineTo(zI, baseLift); wingShape.closePath();

      const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: halfW * 2, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.12, bevelSegments: 2 });
      wingGeo.rotateY(Math.PI / 2);
      const wing = new THREE.Mesh(wingGeo, this.whiteHullMat);
      wing.position.set(cx - halfW, 0, cz);
      this.exteriorShell.add(wing);
    }

    // 4. Swept Sky-Blue Frame Ribs
    for (const rx of [cx - halfW - 0.12, cx + halfW + 0.12]) {
      const pts = [];
      for (let i = 0; i <= 32; i++) {
        const u = -1 + (2 * i) / 32;
        pts.push(new THREE.Vector3(rx, this._evalSaddleHeight(u) + 0.06, cz + u * halfL));
      }
      this.exteriorShell.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, 0.34, 8, false), this.skyBlueMat));
    }
  }

  _buildRooftopPipeAndRider() {
    const { x: cx, z: cz } = this.center;
    const pipeHalfW = 9.0, deckHalfW = 14.2, halfL = 16.3;

    // Extended Rooftop Safety & Spectator Hangout Platform
    const pos = [], idx = [];
    for (let i = 0; i <= 44; i++) {
      const u = -1 + (2 * i) / 44;
      const y = this._evalSaddleHeight(u) + 0.04;
      const z = cz + u * halfL;
      pos.push(cx - deckHalfW, y, z, cx + deckHalfW, y, z);
      if (i < 44) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    }
    const deckGeo = new THREE.BufferGeometry();
    deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    deckGeo.setIndex(idx);
    deckGeo.computeVertexNormals();
    const snowMat = this.whiteHullMat.clone(); snowMat.side = THREE.DoubleSide;
    this.rooftopPipe.add(new THREE.Mesh(deckGeo, snowMat));
// --- END: Neo-Aurora U-Vault Part 2 of 5 (U-Vault Walls, Sky-Blue Frame & Cyan Ramp Trim) ---
// --- START: Neo-Aurora U-Vault Part 3 of 5 (Cyan Trim, Top Sky Dome, Benches & Rider) ---
    const woodBenchMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.65 });
    for (const sideX of [-1, 1]) {
      const pts = [], railPts = [];
      for (let i = 0; i <= 32; i++) {
        const u = -1 + (2 * i) / 32;
        pts.push(new THREE.Vector3(cx + sideX * pipeHalfW, this._evalSaddleHeight(u) + 0.12, cz + u * halfL));
        railPts.push(new THREE.Vector3(cx + sideX * (deckHalfW - 0.25), this._evalSaddleHeight(u) + 1.15, cz + u * halfL));
      }
      this.auroraLighting.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, 0.22, 8, false), this.cyanGlowMat));
      this.rooftopPipe.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts), 36, 0.1, 8, false), this.skyBlueMat));

      for (const bz of [cz - 2.6, cz + 2.6]) {
        const bench = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.48, 3.4), woodBenchMat);
        bench.position.set(cx + sideX * (pipeHalfW + 2.5), 6.5, bz);
        this.rooftopPipe.add(bench);
      }
    }

    for (const endSign of [-1, 1]) {
      const topZ = cz + endSign * (halfL - 0.45);
      const topY = this._evalSaddleHeight(endSign * ((halfL - 0.45) / halfL)) + 0.14;
      const cyanLip = new THREE.Mesh(new THREE.BoxGeometry(pipeHalfW * 2 + 0.4, 0.14, 0.65), this.cyanGlowMat);
      cyanLip.position.set(cx, topY, topZ);
      const copingRail = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, pipeHalfW * 2 + 0.5, 16), this.cyanGlowMat);
      copingRail.rotation.z = Math.PI / 2;
      copingRail.position.set(cx, this._evalSaddleHeight(endSign) + 0.26, cz + endSign * (halfL - 0.08));
      this.auroraLighting.add(cyanLip, copingRail);
    }

    const domeGeo = new THREE.SphereGeometry(18.0, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.48);
    domeGeo.scale(0.84, 0.62, 1.04);
    const domeMat = new THREE.MeshPhysicalMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.18, roughness: 0.08, depthWrite: false, side: THREE.DoubleSide });
    const topDome = new THREE.Mesh(domeGeo, domeMat);
    topDome.position.set(cx, 12.2, cz);
    this.rooftopPipe.add(topDome);

    for (const ribZ of [cz - 8.5, cz, cz + 8.5]) {
      const ribPts = [];
      for (let i = 0; i <= 20; i++) {
        const ang = (i / 20) * Math.PI;
        ribPts.push(new THREE.Vector3(cx + Math.cos(ang) * (deckHalfW - 0.2), 12.2 + Math.sin(ang) * 11.0, ribZ));
      }
      this.rooftopPipe.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ribPts), 24, 0.18, 8, false), this.skyBlueMat));
    }

    this.riderGroup = new THREE.Group();
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 1.55), this.carbonMat);
    const boardEdge = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.03, 1.5), this.crimsonGlowMat);
    const riderBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.72, 6, 10), this.whiteHullMat);
    riderBody.position.set(0, 0.68, 0); riderBody.rotation.z = 0.22;
    const riderHead = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), this.carbonMat);
    riderHead.position.set(0.06, 1.24, 0);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.28), this.cyanGlowMat);
    visor.position.set(0.16, 1.25, 0);
    this.riderGroup.add(board, boardEdge, riderBody, riderHead, visor);
    this.rooftopPipe.add(this.riderGroup);

    const trailGeo = new THREE.BufferGeometry();
    const tPos = new Float32Array(this._trailCount * 2 * 3), tCol = new Float32Array(this._trailCount * 2 * 3), tIdx = [];
    for (let i = 0; i < this._trailCount - 1; i++) { const b = i * 2; tIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    trailGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3));
    trailGeo.setAttribute('color', new THREE.BufferAttribute(tCol, 3));
    trailGeo.setIndex(tIdx);
    this.riderTrailMesh = new THREE.Mesh(trailGeo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }));
    this.riderTrailMesh.frustumCulled = false;
    this.rooftopPipe.add(this.riderTrailMesh);
  }
// --- END: Neo-Aurora U-Vault Part 3 of 5 (Cyan Trim, Top Sky Dome, Benches & Rider) ---
// --- START: Neo-Aurora U-Vault Part 4 of 5 (Neon Purple Front Logo & Natural Interior) ---
  _createNeonPurpleSignTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 160;
    const g = c.getContext('2d');
    g.fillStyle = '#090d16'; g.fillRect(0, 0, 512, 160);
    g.strokeStyle = '#9d00ff'; g.lineWidth = 8; g.strokeRect(8, 8, 496, 144);

    g.strokeStyle = '#c084fc'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(58, 114); g.lineTo(86, 44); g.lineTo(114, 114); g.closePath(); g.stroke();

    g.shadowColor = '#9d00ff'; g.shadowBlur = 18;
    g.fillStyle = '#e9d5ff'; g.font = '900 34px sans-serif'; g.textAlign = 'left';
    g.fillText('NEO-AURORA X-GAMES', 136, 78);
    g.fillStyle = '#c084fc'; g.font = 'bold 20px monospace';
    g.fillText('SNOW LODGE & ARENA • 202', 136, 116);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _buildGlassFacade() {
    const { x: cx, z: cz } = this.center;
    const glassX = cx + 11.35, halfBayZ = 10.9;

    const pos = [], idx = [];
    for (let i = 0; i <= 28; i++) {
      const u = -1 + (2 * i) / 28, z = cz + u * halfBayZ;
      const topY = this._evalSaddleHeight(u * (halfBayZ / 16.5)) - 0.15;
      pos.push(glassX, 0.62, z, glassX, topY, z);
      if (i < 28) { const b = i * 2; idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    }
    const glassGeo = new THREE.BufferGeometry();
    glassGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    glassGeo.setIndex(idx); glassGeo.computeVertexNormals();
    this.glassFacade.add(new THREE.Mesh(glassGeo, this.smartGlassMat));

    // Signature Glowing Neon Purple Logo & Name Banner on Front Facade (+X)
    const signBack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.35, 7.6), this.carbonMat);
    signBack.position.set(glassX + 0.18, 5.45, cz);
    const signBorder = new THREE.Mesh(new THREE.BoxGeometry(0.36, 2.52, 7.8), this.purpleGlowMat);
    signBorder.position.set(glassX + 0.15, 5.45, cz);

    const signTex = this._createNeonPurpleSignTexture();
    const signFace = new THREE.Mesh(
      new THREE.PlaneGeometry(7.35, 2.15),
      new THREE.MeshStandardMaterial({ map: signTex, emissive: 0x9d00ff, emissiveMap: signTex, emissiveIntensity: 0.9, roughness: 0.2 })
    );
    signFace.rotation.y = Math.PI / 2;
    signFace.position.set(glassX + 0.36, 5.45, cz);
    this.glassFacade.add(signBorder, signBack, signFace);
  }

  _buildInteriorDiorama() {
    const { x: cx, z: cz } = this.center;
    const oakMat = new THREE.MeshStandardMaterial({ color: 0x854d27, roughness: 0.65 });
    const slateMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72 });
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.55 });
    const brushedMetalMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.8 });

    const concourseFloor = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.14, 21.6), slateMat);
    concourseFloor.position.set(cx + 4.8, 0.68, cz);
    this.interiorDiorama.add(concourseFloor);

    const shopCounter = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 1.05, 18, 1, false, 0, Math.PI), oakMat);
    shopCounter.position.set(cx + 6.4, 1.26, cz - 5.6);
    const shopTop = new THREE.Mesh(new THREE.CylinderGeometry(2.82, 2.82, 0.1, 18, 1, false, 0, Math.PI), creamMat);
    shopTop.position.set(cx + 6.4, 1.82, cz - 5.6);
    const gearRack = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.6, 7.6), oakMat);
    gearRack.position.set(cx + 1.2, 2.05, cz - 5.6);
    this.interiorDiorama.add(shopCounter, shopTop, gearRack);
// --- END: Neo-Aurora U-Vault Part 4 of 5 (Neon Purple Front Logo & Natural Interior) ---
// --- START: Neo-Aurora U-Vault Part 5 of 5 (Snack Bar, Realistic AI & Live Alpine TV Feed) ---
    const naturalBoardColors = [0xf8fafc, 0x1e293b, 0x334155, 0x0284c7, 0xd97706, 0xf8fafc, 0x475569, 0x0369a1];
    const boardInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 1.65, 0.36), creamMat, 8);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 8; i++) {
      dummy.position.set(cx + 1.48, 2.15, cz - 8.6 + i * 0.85);
      dummy.rotation.set(0, 0, 0.18); dummy.updateMatrix();
      boardInst.setMatrixAt(i, dummy.matrix);
      boardInst.setColorAt(i, new THREE.Color(naturalBoardColors[i]));
    }
    boardInst.instanceMatrix.needsUpdate = true;
    if (boardInst.instanceColor) boardInst.instanceColor.needsUpdate = true;
    this.interiorDiorama.add(boardInst);

    const snackCounter = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 1.05, 18, 1, false, 0, Math.PI), creamMat);
    snackCounter.position.set(cx + 6.4, 1.26, cz + 5.6);
    const snackWoodTrim = new THREE.Mesh(new THREE.TorusGeometry(2.76, 0.06, 8, 20, Math.PI), oakMat);
    snackWoodTrim.rotation.x = Math.PI / 2; snackWoodTrim.rotation.z = -Math.PI / 2;
    snackWoodTrim.position.set(cx + 6.4, 1.78, cz + 5.6);
    const espressoCredenza = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.15, 5.8), oakMat);
    espressoCredenza.position.set(cx + 1.35, 1.32, cz + 5.6);
    const espressoMachine = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 1.2), brushedMetalMat);
    espressoMachine.position.set(cx + 1.35, 2.15, cz + 4.8);
    this.interiorDiorama.add(snackCounter, snackWoodTrim, espressoCredenza, espressoMachine);

    for (const tz of [cz - 5.6, cz, cz + 5.6]) {
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.7, 3.2), this.carbonMat);
      bezel.position.set(cx + 0.9, 4.25, tz);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.5), this.tvScreenMat);
      screen.rotation.y = Math.PI / 2; screen.position.set(cx + 1.01, 4.25, tz);
      this.interiorDiorama.add(bezel, screen);
    }

    const stoolSpots = [
      { x: cx + 9.55, z: cz + 4.1, yaw: Math.PI }, { x: cx + 9.85, z: cz + 5.6, yaw: Math.PI },
      { x: cx + 9.55, z: cz + 7.1, yaw: Math.PI }, { x: cx + 4.4, z: cz + 8.3, yaw: -Math.PI / 2 },
      { x: cx + 5.8, z: cz + 8.3, yaw: Math.PI / 2 }
    ];
    for (const s of stoolSpots) {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 0.72, 8), brushedMetalMat);
      stem.position.set(s.x, 1.1, s.z);
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 12), oakMat);
      seat.position.set(s.x, 1.48, s.z);
      this.interiorDiorama.add(stem, seat);
    }
    const cafeTable = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.08, 14), creamMat);
    cafeTable.position.set(cx + 5.1, 1.68, cz + 8.3);
    const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.16, 0.92, 8), brushedMetalMat);
    tableLeg.position.set(cx + 5.1, 1.2, cz + 8.3);
    this.interiorDiorama.add(cafeTable, tableLeg);

    const shoppers = [
      { x: cx + 2.5, z: cz - 7.4, yaw: Math.PI, seated: false }, { x: cx + 2.6, z: cz - 5.2, yaw: Math.PI, seated: false },
      { x: cx + 2.5, z: cz - 3.2, yaw: Math.PI, seated: false }, { x: cx + 9.6, z: cz - 6.4, yaw: Math.PI, seated: false },
      { x: cx + 9.6, z: cz - 4.6, yaw: Math.PI, seated: false }, { x: cx + 5.2, z: cz - 5.6, yaw: 0, seated: false },
      { x: cx + 5.2, z: cz + 5.6, yaw: 0, seated: false }, ...stoolSpots.map((s) => ({ x: s.x, z: s.z, yaw: s.yaw, seated: true }))
    ];
    this.npcBodyInst = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.21, 0.68, 4, 8), creamMat, shoppers.length);
    this.npcVisorInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.22, 0.1, 0.28), this.carbonMat, shoppers.length);
    const naturalJackets = [0x1e3a8a, 0x334155, 0x3f6212, 0x92400e, 0xe2e8f0, 0x475569];

    shoppers.forEach((p, i) => {
      const baseY = p.seated ? 1.88 : 1.42;
      this._npcBaseData.push({ x: p.x, y: baseY, z: p.z, yaw: p.yaw, seated: p.seated, phase: i * 0.9 });
      dummy.position.set(p.x, baseY, p.z); dummy.rotation.set(0, p.yaw, 0); dummy.updateMatrix();
      this.npcBodyInst.setMatrixAt(i, dummy.matrix);
      this.npcBodyInst.setColorAt(i, new THREE.Color(naturalJackets[i % naturalJackets.length]));
      dummy.position.set(p.x + Math.cos(p.yaw) * 0.13, baseY + 0.46, p.z - Math.sin(p.yaw) * 0.13); dummy.updateMatrix();
      this.npcVisorInst.setMatrixAt(i, dummy.matrix);
    });
    this.npcBodyInst.instanceMatrix.needsUpdate = true;
    if (this.npcBodyInst.instanceColor) this.npcBodyInst.instanceColor.needsUpdate = true;
    this.npcVisorInst.instanceMatrix.needsUpdate = true;
    this.interiorDiorama.add(this.npcBodyInst, this.npcVisorInst);
  }

  _updateTvCanvas(timeSec) {
    const ctx = this._tvCtx;
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 90);
    skyGrad.addColorStop(0, '#0c4a6e'); skyGrad.addColorStop(1, '#bae6fd');
    ctx.fillStyle = skyGrad; ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.moveTo(0, 96); ctx.lineTo(54, 42); ctx.lineTo(116, 86); ctx.lineTo(182, 34); ctx.lineTo(256, 92); ctx.lineTo(256, 128); ctx.lineTo(0, 128); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(24, 58); ctx.quadraticCurveTo(128, 122, 232, 58); ctx.stroke();
    const rx = 128 + Math.sin(timeSec * 2.4) * 92, ry = 90 - Math.pow(Math.sin(timeSec * 2.4), 2) * 34;
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(rx, ry, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#dc2626'; ctx.fillRect(10, 10, 44, 16);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px sans-serif'; ctx.fillText('● LIVE', 15, 22);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11px sans-serif'; ctx.fillText('X-GAMES HALFPIPE CAM', 62, 22);
    this._tvTexture.needsUpdate = true;
  }
// --- END: Neo-Aurora U-Vault Part 5 of 5 (Snack Bar, Realistic AI & Live Alpine TV Feed) ---

// --- START: Neo-Aurora U-Vault Box 2A (Pro Snow Shop, Snack Bar & Animated AI) ---
  _buildInteriorDiorama() {
    const { x: cx, z: cz } = this.center;
    const floorX = cx + 4.8;

    // 1. Concourse Floor & Aurora Accent Strip (NO Quarter Pipe or Grind Rail)
    const concourseFloor = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.14, 21.6), this.carbonMat);
    concourseFloor.position.set(floorX, 0.68, cz);
    this.interiorDiorama.add(concourseFloor);

    const floorNeon = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 20.8), this.cyanGlowMat);
    floorNeon.position.set(cx + 10.6, 0.76, cz);
    this.auroraLighting.add(floorNeon);

    // 2. Pro Snow Shop (North Bay, z = cz - 5.6): Gear Racks, Snowboards & Counter
    const shopCounter = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 1.05, 18, 1, false, 0, Math.PI), this.carbonMat);
    shopCounter.position.set(cx + 6.4, 1.26, cz - 5.6);
    const shopTop = new THREE.Mesh(new THREE.CylinderGeometry(2.82, 2.82, 0.1, 18, 1, false, 0, Math.PI), this.skyBlueMat);
    shopTop.position.set(cx + 6.4, 1.82, cz - 5.6);
    this.interiorDiorama.add(shopCounter, shopTop);

    const gearRack = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.6, 7.6), this.carbonMat);
    gearRack.position.set(cx + 1.2, 2.05, cz - 5.6);
    const rackLed = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 7.4), this.limeGlowMat);
    rackLed.position.set(cx + 1.42, 3.25, cz - 5.6);
    this.interiorDiorama.add(gearRack, rackLed);

    const boardColors = [0x00d2ff, 0x84cc16, 0x9d00ff, 0xffd15c, 0xf8fafc, 0x38bdf8, 0x84cc16, 0x9d00ff];
    const boardInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 1.65, 0.36), this.whiteHullMat, 8);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 8; i++) {
      dummy.position.set(cx + 1.48, 2.15, cz - 8.6 + i * 0.85);
      dummy.rotation.set(0, 0, 0.18);
      dummy.updateMatrix();
      boardInst.setMatrixAt(i, dummy.matrix);
      boardInst.setColorAt(i, new THREE.Color(boardColors[i]));
    }
    boardInst.instanceMatrix.needsUpdate = true;
    if (boardInst.instanceColor) boardInst.instanceColor.needsUpdate = true;
    this.interiorDiorama.add(boardInst);

    // 3. Small Neo-Alpine Snack Bar (South Bay, z = cz + 5.6): Café Counter, Espresso Bar & Stools
    const snackCounter = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 1.05, 18, 1, false, 0, Math.PI), this.whiteHullMat);
    snackCounter.position.set(cx + 6.4, 1.26, cz + 5.6);
    const snackGoldTrim = new THREE.Mesh(new THREE.TorusGeometry(2.76, 0.06, 8, 20, Math.PI), this.goldMat);
    snackGoldTrim.rotation.x = Math.PI / 2;
    snackGoldTrim.rotation.z = -Math.PI / 2;
    snackGoldTrim.position.set(cx + 6.4, 1.78, cz + 5.6);
    const snackNeon = new THREE.Mesh(new THREE.TorusGeometry(2.74, 0.05, 8, 20, Math.PI), this.purpleGlowMat);
    snackNeon.rotation.x = Math.PI / 2;
    snackNeon.rotation.z = -Math.PI / 2;
    snackNeon.position.set(cx + 6.4, 1.0, cz + 5.6);
    this.interiorDiorama.add(snackCounter, snackGoldTrim, snackNeon);

    const espressoCredenza = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.15, 5.8), this.carbonMat);
    espressoCredenza.position.set(cx + 1.35, 1.32, cz + 5.6);
    const espressoMachine = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 1.2), this.goldMat);
    espressoMachine.position.set(cx + 1.35, 2.15, cz + 4.8);
    this.interiorDiorama.add(espressoCredenza, espressoMachine);

    for (const tz of [cz - 5.6, cz, cz + 5.6]) {
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.7, 3.2), this.goldMat);
      bezel.position.set(cx + 0.9, 4.25, tz);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.5), this.tvScreenMat);
      screen.rotation.y = Math.PI / 2;
      screen.position.set(cx + 1.01, 4.25, tz);
      this.interiorDiorama.add(bezel, screen);
    }

    const stoolSpots = [
      { x: cx + 9.55, z: cz + 4.1, yaw: Math.PI },
      { x: cx + 9.85, z: cz + 5.6, yaw: Math.PI },
      { x: cx + 9.55, z: cz + 7.1, yaw: Math.PI },
      { x: cx + 4.4,  z: cz + 8.3, yaw: -Math.PI / 2 },
      { x: cx + 5.8,  z: cz + 8.3, yaw: Math.PI / 2 }
    ];
    for (const s of stoolSpots) {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 0.72, 8), this.goldMat);
      stem.position.set(s.x, 1.1, s.z);
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 12), this.carbonMat);
      seat.position.set(s.x, 1.48, s.z);
      this.interiorDiorama.add(stem, seat);
    }
    const cafeTable = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.08, 14), this.whiteHullMat);
    cafeTable.position.set(cx + 5.1, 1.68, cz + 8.3);
    const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.16, 0.92, 8), this.goldMat);
    tableLeg.position.set(cx + 5.1, 1.2, cz + 8.3);
    this.interiorDiorama.add(cafeTable, tableLeg);

    // 4. Simulated Animated AI Characters: 7 Shoppers/Baristas + 5 Seated Guests
    const shoppers = [
      { x: cx + 2.5, z: cz - 7.4, yaw: Math.PI, seated: false },
      { x: cx + 2.6, z: cz - 5.2, yaw: Math.PI, seated: false },
      { x: cx + 2.5, z: cz - 3.2, yaw: Math.PI, seated: false },
      { x: cx + 9.6, z: cz - 6.4, yaw: Math.PI, seated: false },
      { x: cx + 9.6, z: cz - 4.6, yaw: Math.PI, seated: false },
      { x: cx + 5.2, z: cz - 5.6, yaw: 0,       seated: false },
      { x: cx + 5.2, z: cz + 5.6, yaw: 0,       seated: false },
      ...stoolSpots.map((s) => ({ x: s.x, z: s.z, yaw: s.yaw, seated: true }))
    ];

    this.npcBodyInst = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.21, 0.68, 4, 8), this.whiteHullMat, shoppers.length);
    this.npcVisorInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.22, 0.1, 0.28), this.cyanGlowMat, shoppers.length);
    const jacketColors = [0x00d2ff, 0x84cc16, 0x9d00ff, 0xffd15c, 0xf8fafc];

    shoppers.forEach((p, i) => {
      const baseY = p.seated ? 1.88 : 1.42;
      this._npcBaseData.push({ x: p.x, y: baseY, z: p.z, yaw: p.yaw, seated: p.seated, phase: i * 0.9 });
      dummy.position.set(p.x, baseY, p.z);
      dummy.rotation.set(0, p.yaw, 0);
      dummy.updateMatrix();
      this.npcBodyInst.setMatrixAt(i, dummy.matrix);
      this.npcBodyInst.setColorAt(i, new THREE.Color(jacketColors[i % jacketColors.length]));
      dummy.position.set(p.x + Math.cos(p.yaw) * 0.13, baseY + 0.46, p.z - Math.sin(p.yaw) * 0.13);
      dummy.updateMatrix();
      this.npcVisorInst.setMatrixAt(i, dummy.matrix);
    });
    this.npcBodyInst.instanceMatrix.needsUpdate = true;
    if (this.npcBodyInst.instanceColor) this.npcBodyInst.instanceColor.needsUpdate = true;
    this.npcVisorInst.instanceMatrix.needsUpdate = true;
    this.interiorDiorama.add(this.npcBodyInst, this.npcVisorInst);
  }

  _updateTvCanvas(timeSec) {
    const ctx = this._tvCtx;
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#00d2ff';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, 248, 120);
    ctx.fillStyle = '#ffd15c';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('202 SNOW SHOP & CAFE', 16, 25);
    for (let i = 0; i < 16; i++) {
      const h = 18 + Math.abs(Math.sin(timeSec * 3.8 + i * 0.55)) * 44;
      ctx.fillStyle = i % 3 === 0 ? '#00d2ff' : (i % 3 === 1 ? '#84cc16' : '#9d00ff');
      ctx.fillRect(18 + i * 14, 112 - h, 9, h);
    }
    this._tvTexture.needsUpdate = true;
  }
// --- END: Neo-Aurora U-Vault Box 2A (Pro Snow Shop, Snack Bar & Animated AI) ---

// --- START: Neo-Aurora U-Vault Box 2B (Approach Walkway & Sky-Blue Portal Frame) ---
  _buildApproachAndStatue() {
    const z = this.center.z;
    const walkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-122.9, 0.14, z + 3.2),
      new THREE.Vector3(-130.5, 0.16, z - 2.6),
      new THREE.Vector3(-136.5, 0.2, z + 2.2),
      new THREE.Vector3(this.doorPos.x, 0.35, z)
    ]);

    const buildMiteredPathRibbon = (curve, halfWidth, yOffset, flushX) => {
      const segs = 36;
      const pos = [], uvs = [], idx = [];
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const pt = curve.getPoint(t);
        const tan = curve.getTangent(t).normalize();
        const norm = new THREE.Vector3(-tan.z, 0, tan.x);
        const y = pt.y + yOffset;
        let lx = pt.x - norm.x * halfWidth, lz = pt.z - norm.z * halfWidth;
        let rx = pt.x + norm.x * halfWidth, rz = pt.z + norm.z * halfWidth;
        if (t < 0.22) {
          const blend = 1 - t / 0.22;
          lx = THREE.MathUtils.lerp(lx, flushX, blend);
          rx = THREE.MathUtils.lerp(rx, flushX, blend);
        }
        pos.push(lx, y, lz, rx, y, rz);
        uvs.push(0, t * 8, 1, t * 8);
        if (i < segs) {
          const b = i * 2;
          idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      return geo;
    };

    const curbMat = this.skyBlueMat.clone(); curbMat.side = THREE.DoubleSide;
    const pathMat = this.whiteHullMat.clone(); pathMat.side = THREE.DoubleSide;
    this.exteriorShell.add(new THREE.Mesh(buildMiteredPathRibbon(walkCurve, 2.62, 0.0, -122.9), curbMat));
    this.exteriorShell.add(new THREE.Mesh(buildMiteredPathRibbon(walkCurve, 2.35, 0.015, -122.9), pathMat));

    // Sky-Blue Entry Portal Frame at this.doorPos (-143.0, 0.25, -48)
    const portalFrame = new THREE.Mesh(new THREE.BoxGeometry(0.65, 3.6, 4.0), this.skyBlueMat);
    portalFrame.position.set(this.doorPos.x, 1.95, z);
    const portalCrown = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.24, 4.3), this.goldMat);
    portalCrown.position.set(this.doorPos.x + 0.05, 3.8, z);
    this.exteriorShell.add(portalFrame, portalCrown);
  }
// --- END: Neo-Aurora U-Vault Box 2B (Approach Walkway & Sky-Blue Portal Frame) ---


  _registerInteractable() {
    window.NEIGHBORHOOD_INTERACTABLES = window.NEIGHBORHOOD_INTERACTABLES || [];
    window.NEIGHBORHOOD_INTERACTABLES.push({
      id: 'NW_XGAMES_ARENA',
      label: '🛹 Enter Neo-Aurora X-Games Arena (2.5D) [E]',
      x: this.doorPos.x,
      z: this.doorPos.z,
      radius: 9.5,
      onInteract: () => this.openXGames()
    });
  }

  openXGames() {
    if (window.miniGames?.openGame) window.miniGames.openGame('xgames');
    else if (window.miniGames?.open) window.miniGames.open('xgames');
    else if (window.openMiniGame) window.openMiniGame('xgames');
    else this.helpers?.addToast?.('🛹 Entering <strong>Neo-Aurora X-Games Arena</strong>!', '#38BDF8');
  }

  update(timeSec) {
    const { x: cx, z: cz } = this.center;

    if (this.riderGroup && this.riderTrailMesh) {
      const cycle = (timeSec * 0.38) % 2.0;
      const dir = cycle < 1.0 ? 1 : -1;
      const p = cycle < 1.0 ? cycle : 2.0 - cycle;
      const u = -0.94 + p * 1.88;
      const pipeZ = cz + u * 15.6;
      const carveX = cx + Math.sin(timeSec * 2.2) * 4.2;
      const baseDeckY = this._evalSaddleHeight(u) + 0.14;
      const airFactor = Math.max(0, (Math.abs(u) - 0.82) / 0.18);
      const airLift = Math.sin(airFactor * Math.PI) * 2.1;

      this.riderGroup.position.set(carveX, baseDeckY + airLift, pipeZ);
      const slope = (this._evalSaddleHeight(Math.min(1, u + 0.03)) - this._evalSaddleHeight(Math.max(-1, u - 0.03))) / 0.95;
      this.riderGroup.rotation.x = -Math.atan(slope) * 0.85;
      this.riderGroup.rotation.y = (dir > 0 ? 0 : Math.PI) + airLift * 1.45;

      this._trailPoints.unshift({ x: carveX, y: baseDeckY + airLift + 0.08, z: pipeZ });
      if (this._trailPoints.length > this._trailCount) this._trailPoints.pop();
      const posAttr = this.riderTrailMesh.geometry.attributes.position;
      const colAttr = this.riderTrailMesh.geometry.attributes.color;
      for (let i = 0; i < this._trailCount; i++) {
        const pt = this._trailPoints[Math.min(i, this._trailPoints.length - 1)] || this.riderGroup.position;
        const fade = 1 - i / this._trailCount;
        const halfRibbon = 0.24 * fade;
        posAttr.setXYZ(i * 2, pt.x - halfRibbon, pt.y, pt.z);
        posAttr.setXYZ(i * 2 + 1, pt.x + halfRibbon, pt.y, pt.z);
        colAttr.setXYZ(i * 2, 1.0 * fade, 0.12 * fade, 0.26 * fade);
        colAttr.setXYZ(i * 2 + 1, 1.0 * fade, 0.12 * fade, 0.26 * fade);
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
    }

    if (++this._tvFrameCounter % 6 === 0) this._updateTvCanvas(timeSec);

    if (this.npcBodyInst && this._npcBaseData.length) {
      const dummy = new THREE.Object3D();
      for (let i = 0; i < this._npcBaseData.length; i++) {
        const n = this._npcBaseData[i];
        const sway = Math.sin(timeSec * 2.1 + n.phase) * 0.14;
        dummy.position.set(n.x, n.y + Math.abs(sway) * 0.08, n.z);
        dummy.rotation.set(0, n.yaw + sway, 0);
        dummy.updateMatrix();
        this.npcBodyInst.setMatrixAt(i, dummy.matrix);
      }
      this.npcBodyInst.instanceMatrix.needsUpdate = true;
    }

    const p = this.avatarMgr?.playerRoot?.position;
    if (p && !this.state?.pausedFor2DOverlay) {
      const dist = Math.hypot(p.x - this.doorPos.x, p.z - this.doorPos.z);
      if (dist < 9.5) {
        this._promptVisible = true;
        this._showPromptBanner('🛹 Press <strong>[E]</strong> to Enter <strong>Neo-Aurora X-Games Arena (2.5D)</strong>');
      } else if (this._promptVisible) {
        this._promptVisible = false;
        this._hidePromptBanner();
      }
    }
  }

  _showPromptBanner(html) {
    let el = document.getElementById('nw-xgames-prompt');
    if (!el) {
      el = document.createElement('div');
      el.id = 'nw-xgames-prompt';
      el.style.cssText =
        'position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:30;' +
        'background:rgba(15,23,42,0.94);border:1px solid #38BDF8;border-radius:12px;' +
        'padding:9px 18px;font-size:13px;color:#f8fafc;box-shadow:0 8px 24px rgba(0,0,0,0.6);';
      document.body.appendChild(el);
    }
    el.innerHTML = html;
    el.style.display = 'block';
  }

  _hidePromptBanner() {
    const el = document.getElementById('nw-xgames-prompt');
    if (el) el.style.display = 'none';
  }
}

export default NwXGamesArena;
// --- END: Neo-Aurora U-Vault Block 4 of 4 (Approach, Update & Entrance Hooks) ---


