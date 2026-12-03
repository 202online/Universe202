// World/NeGrandArcade2.js — Part 1 of 5
// NE Quadrant Flagship (#1): ARCADE #2 • Green Glass Venue • Bar • Restaurant (218, -218)
// Stacked Next-Gen Console Base (White Curved-Wing Tier + Matte-Black Vented Monolith),
// Flanking White & Black Controller Statues, Classic Arcade Cabinet Silhouette,
// Tinted Glass with Green Neon Interior Trim, 3rd-Floor Club Interior & Rooftop Disco Strobe.

import * as THREE from 'three';

export class NeGrandArcade2 {
  constructor(scene, avatarMgr, state, helpers, options = {}) {
    this.scene = scene;
    this.avatarMgr = avatarMgr;
    this.state = state;
    this.helpers = helpers;

        this.center = new THREE.Vector3(options.x ?? 218, 0, options.z ?? 218);
    this.rotY = options.rotY ?? -Math.PI * 0.75;
    this.doorPos = new THREE.Vector3(this.center.x - 12.5, 0.25, this.center.z - 12.5);
    this.root = new THREE.Group();
    this.root.name = 'NeGrandArcade2';
    this.root.position.copy(this.center);
    this.root.rotation.y = this.rotY;

    this.discoRig = null;
    this.clubLights = [];
    this.eqBars = [];
    this._promptVisible = false;

       // Hide any legacy arcade building meshes at (218, -218) even if nested inside a parent group
    this.center = new THREE.Vector3(options.x ?? 218, 0, options.z ?? 218);
    this.rotY = options.rotY ?? -Math.PI * 0.75;
    this.doorPos = new THREE.Vector3(this.center.x - 12.5, 0.25, this.center.z - 12.5);
    this.root = new THREE.Group();
    this.root.name = 'NeGrandArcade2';
    this.root.position.copy(this.center);
    this.root.rotation.y = this.rotY;

    this.discoRig = null;
    this.clubLights = [];
    this.eqBars = [];
    this._promptVisible = false;

    // Hide the old Grand Twooh Two Arcade meshes at NE (218, +218) while keeping the parking lot & monument statue
    const worldPos = new THREE.Vector3();
    this.scene.traverse((obj) => {
      if (!obj.isMesh || obj === this.root || this.root.getObjectById(obj.id)) return;
      obj.getWorldPosition(worldPos);
        const dist = Math.hypot(worldPos.x - this.center.x, worldPos.z - this.center.z);
      const box = new THREE.Box3().setFromObject(obj);
      const height = box.max.y - box.min.y;
      if (dist < 20.5 && (height > 1.0 || box.min.y > 1.5)) {
        obj.visible = false;
      }
    });

    this._initMaterialsAndTextures();
    this._buildConsoleBaseAndStatues();
    this._buildArcadeCabinetShell();
    this._buildThirdFloorClubAndRoof();
    this._registerInteractable();
    this.scene.add(this.root);

  }

  _makeSignTex(line1, line2, bg = '#0f172a', accent = '#f43f5e', w = 1024, h = 192) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    ctx.fillStyle = '#f8fafc';
    ctx.font = `900 ${Math.round(h * 0.36)}px "Segoe UI", Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(line1, w * 0.5, h * 0.48);

    if (line2) {
      ctx.fillStyle = accent;
      ctx.font = `800 ${Math.round(h * 0.19)}px "Segoe UI", Arial, sans-serif`;
      ctx.fillText(line2, w * 0.5, h * 0.8);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _makePixelArtTex(type = 'pacman') {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = type === 'pacman' ? '#fde047' : '#38bdf8';
    ctx.lineWidth = 12;
    ctx.strokeRect(10, 10, 236, 236);

    if (type === 'pacman') {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(96, 128);
      ctx.arc(96, 128, 52, 0.22 * Math.PI, 1.78 * Math.PI);
      ctx.closePath();
      ctx.fill();

            ctx.fillStyle = '#f8fafc';
      for (const dx of new Array(156, 178)) ctx.fillRect(dx, 122, 12, 12);
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.arc(204, 120, 20, Math.PI, 0);
      ctx.lineTo(224, 148);
      ctx.lineTo(184, 148);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = '#e0f2fe';
      const rows = [
        '00100000100',
        '00010001000',
        '00111111100',
        '01101110110',
        '11111111111',
        '10111111101',
        '10100000101',
        '00011011000'
      ];
      rows.forEach((r, ry) => {
        for (let rx = 0; rx < r.length; rx++) {
          if (r[rx] === '1') ctx.fillRect(40 + rx * 16, 56 + ry * 18, 14, 14);
        }
      });
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _initMaterialsAndTextures() {
    this.mats = {
      psWhite: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28, metalness: 0.12 }),
      xboxBlack: new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.42, metalness: 0.35 }),
      navyCabinet: new THREE.MeshStandardMaterial({ color: 0x0b1324, roughness: 0.38, metalness: 0.45 }),
      arcadeRed: new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.25 }),
      arcadeBlue: new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.35, metalness: 0.3 }),
      deckGreen: new THREE.MeshStandardMaterial({ color: 0x3f6256, roughness: 0.65, metalness: 0.15 }),
      silverTrim: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.24, metalness: 0.85 }),
      coralPink: new THREE.MeshStandardMaterial({ color: 0xfb7185, roughness: 0.3, metalness: 0.2 }),
      skyBlue: new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, metalness: 0.2 }),
      goldYellow: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3, metalness: 0.25 }),
      greenNeon: new THREE.MeshStandardMaterial({
        color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 2.4, roughness: 0.2
      }),
      cyanGlow: new THREE.MeshStandardMaterial({
        color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 2.0, roughness: 0.2
      }),
      tintedGlass: new THREE.MeshPhysicalMaterial({
        color: 0x1e293b, roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.36, side: THREE.DoubleSide, depthWrite: false
      }),
      discoMirror: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.08, metalness: 0.98 }),
      beamMat: new THREE.MeshBasicMaterial({
        color: 0xa855f7, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false
      })
    };

    this.tex = {
      topMarquee: this._makeSignTex('ARCADE #2', 'GREEN GLASS VENUE • BAR • RESTAURANT', '#4c1d95', '#f43f5e', 1024, 192),
      midSign: this._makeSignTex('ARCADE #2', 'LEVELS 1-2 GAMING FLOOR', '#1e3a8a', '#38bdf8', 512, 160),
      doorSign: this._makeSignTex('ARCADE #2', 'MAIN ENTRANCE • LEVELS 1-3', '#701a75', '#fb7185', 512, 140),
      coinSign: this._makeSignTex('25¢', 'INSERT COIN', '#991b1b', '#fde047', 256, 320),
      barSign: this._makeSignTex('ARCADE #2 BAR', 'VIP LOUNGE & DRINKS', '#064e3b', '#10b981', 512, 128),
      pacman: this._makePixelArtTex('pacman'),
      invader: this._makePixelArtTex('invader')
    };
  }
// World/NeGrandArcade2.js — Part 2 of 5
  _buildConsoleBaseAndStatues() {
    // 1. LOWER TIER: Sculpted White Curved-Wing Console Base (extruded parabolic wing silhouette + dark louvered core)
    const wingShape = new THREE.Shape();
    wingShape.moveTo(-21.5, 0);
    wingShape.bezierCurveTo(-22.4, 1.3, -21.0, 2.5, -19.2, 2.75);
    wingShape.lineTo(19.2, 2.75);
    wingShape.bezierCurveTo(21.0, 2.5, 22.4, 1.3, 21.5, 0);
    wingShape.closePath();

    const whiteBaseGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 38, bevelEnabled: true, bevelThickness: 0.35, bevelSize: 0.3, bevelSegments: 4
    });
    whiteBaseGeo.translate(0, 0, -19);
    const whiteBase = new THREE.Mesh(whiteBaseGeo, this.mats.psWhite);
    whiteBase.castShadow = true;
    whiteBase.receiveShadow = true;
    this.root.add(whiteBase);

    // Recessed Matte-Black Core + Instanced Horizontal Cooling Louver Fins + Blue Light Strip
    const coreInset = new THREE.Mesh(new THREE.BoxGeometry(36.8, 2.05, 39.2), this.mats.xboxBlack);
    coreInset.position.set(0, 1.25, 0);
    this.root.add(coreInset);

    const louverGeo = new THREE.BoxGeometry(0.45, 1.65, 0.25);
    const louverInst = new THREE.InstancedMesh(louverGeo, this.mats.psWhite, 36);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 36; i++) {
      const side = i < 18 ? 1 : -1;
      const idx = i % 18;
      const lx = -16.5 + idx * 1.94;
      if (Math.abs(lx) < 3.6) continue;
      dummy.position.set(lx, 1.25, side * 19.65);
      dummy.updateMatrix();
      louverInst.setMatrixAt(i, dummy.matrix);
    }
    louverInst.instanceMatrix.needsUpdate = true;
    this.root.add(louverInst);

    const blueAccent = new THREE.Mesh(new THREE.BoxGeometry(37.4, 0.14, 38.8), this.mats.cyanGlow);
    blueAccent.position.set(0, 2.45, 0);
    this.root.add(blueAccent);

    // Front Beveled Entrance Staircase (6 steps from ground up to upper monolith deck)
    for (let s = 0; s < 6; s++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.46, 1.15), this.mats.psWhite);
      step.position.set(0, 0.23 + s * 0.44, 21.8 - s * 0.65);
      step.castShadow = true;
      step.receiveShadow = true;
      this.root.add(step);
    }

    // 2. UPPER TIER: Matte-Black Vented Monolith Deck mounted cleanly atop the white tier
    const monoShape = new THREE.Shape();
    monoShape.moveTo(-15.5, -14.5);
    monoShape.lineTo(15.5, -14.5);
    monoShape.lineTo(15.5, 14.5);
    monoShape.lineTo(-15.5, 14.5);
    monoShape.closePath();

    const monoGeo = new THREE.ExtrudeGeometry(monoShape, {
      depth: 2.35, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.22, bevelSegments: 3
    });
    monoGeo.rotateX(Math.PI / 2);
    const monolith = new THREE.Mesh(monoGeo, this.mats.xboxBlack);
    monolith.position.set(0, 5.1, 0);
    monolith.castShadow = true;
    monolith.receiveShadow = true;
    this.root.add(monolith);

    // Upper Emerald-Green Top Deck & Instanced Circular Exhaust Vent Grid
    const topDeck = new THREE.Mesh(new THREE.BoxGeometry(30.4, 0.18, 28.4), this.mats.deckGreen);
    topDeck.position.set(0, 5.2, 0);
    topDeck.receiveShadow = true;
    this.root.add(topDeck);

    const ventGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.08, 14);
    const ventInst = new THREE.InstancedMesh(ventGeo, this.mats.xboxBlack, 28);
    let vIdx = 0;
    for (let i = 0; i < 14; i++) {
      for (const sz of new Array(-13.2, 13.2)) {
        dummy.position.set(-13 + i * 2.0, 5.31, sz);
        dummy.updateMatrix();
        ventInst.setMatrixAt(vIdx++, dummy.matrix);
      }
    }
    ventInst.instanceMatrix.needsUpdate = true;
    this.root.add(ventInst);

    // 3. FRONT ENTRANCE CONTROLLER STATUES (Mounted atop the black monolith, flanking doorway at X = ±9.6, Z = +12.4)
    this._buildControllerStatue(-9.6, 5.3, 12.4, 'white');
    this._buildControllerStatue(9.6, 5.3, 12.4, 'black');
  }

  _buildControllerStatue(sx, sy, sz, style = 'white') {
    const g = new THREE.Group();
    g.position.set(sx, sy, sz);
    g.rotation.y = sx < 0 ? 0.28 : -0.28;

    // Beveled Display Plinth
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.55, 2.4), this.mats.navyCabinet);
    plinth.position.y = 0.28;
    const rim = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.08, 2.5), style === 'white' ? this.mats.greenNeon : this.mats.cyanGlow);
    rim.position.y = 0.56;
    g.add(plinth, rim);

    // Sculpted Ergonomic Controller Body (Extruded swept handle curves)
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-1.45, -0.85);
    bodyShape.quadraticCurveTo(-1.85, -0.35, -1.55, 0.55);
    bodyShape.quadraticCurveTo(-0.85, 0.95, 0, 0.82);
    bodyShape.quadraticCurveTo(0.85, 0.95, 1.55, 0.55);
    bodyShape.quadraticCurveTo(1.85, -0.35, 1.45, -0.85);
    bodyShape.quadraticCurveTo(0.95, -0.95, 0.68, -0.32);
    bodyShape.lineTo(-0.68, -0.32);
    bodyShape.quadraticCurveTo(-0.95, -0.95, -1.45, -0.85);

    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 0.52, bevelEnabled: true, bevelThickness: 0.16, bevelSize: 0.14, bevelSegments: 4
    });
    bodyGeo.rotateX(-Math.PI / 2 + 0.38);
    const bodyMat = style === 'white' ? this.mats.psWhite : this.mats.xboxBlack;
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.position.set(0, 1.38, 0.1);
    bodyMesh.castShadow = true;
    g.add(bodyMesh);

    // Two-Tone Wing Accent for the Black Split-Grip Statue
    if (style === 'black') {
      const wingTrim = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.12, 0.72), this.mats.psWhite);
      wingTrim.position.set(0, 1.62, -0.18);
      wingTrim.rotation.x = 0.38;
      g.add(wingTrim);

      const touchGlow = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.06, 0.58), this.mats.cyanGlow);
      touchGlow.position.set(0, 1.67, -0.18);
      touchGlow.rotation.x = 0.38;
      g.add(touchGlow);
    }

    // Dual Turned Lathe Thumbsticks (offset for white statue, symmetrical for black statue)
    const stickProfile = [
      new THREE.Vector2(0, 0), new THREE.Vector2(0.14, 0), new THREE.Vector2(0.08, 0.18),
      new THREE.Vector2(0.24, 0.24), new THREE.Vector2(0.22, 0.3), new THREE.Vector2(0, 0.28)
    ];
    const stickGeo = new THREE.LatheGeometry(stickProfile, 16);
    const stickPositions = style === 'white'
      ? [[-0.85, 1.72, 0.12], [0.42, 1.56, -0.22]]
      : [[-0.52, 1.56, -0.22], [0.52, 1.56, -0.22]];

    for (const [tx, ty, tz] of stickPositions) {
      const stick = new THREE.Mesh(stickGeo, this.mats.navyCabinet);
      stick.position.set(tx, ty, tz);
      stick.rotation.x = 0.38;
      g.add(stick);
    }

    // 4 Colored Face Buttons
    const btnColors = [this.mats.greenNeon, this.mats.arcadeRed, this.mats.skyBlue, this.mats.goldYellow];
    const offsets = new Array({ x: 0, z: 0.22 }, { x: 0.22, z: 0 }, { x: 0, z: -0.22 }, { x: -0.22, z: 0 });
    offsets.forEach(({ x: ox, z: oz }, idx) => {
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 12), btnColors[idx]);
      btn.position.set(0.88 + ox, 1.72 - oz * 0.35, 0.12 + oz);
      btn.rotation.x = 0.38;
      g.add(btn);
    });

    this.root.add(g);
  }
// World/NeGrandArcade2.js — Part 3 of 5
  _buildArcadeCabinetShell() {
    // Classic Arcade Cabinet Side Profile (Z = depth, Y = height above 5.2m upper deck)
    const cabPts = [
      new THREE.Vector2(-9.5, 0),
      new THREE.Vector2(8.8, 0),
      new THREE.Vector2(8.8, 8.2),
      new THREE.Vector2(11.4, 8.2),
      new THREE.Vector2(11.4, 10.6),
      new THREE.Vector2(7.6, 12.2),
      new THREE.Vector2(7.6, 18.8),
      new THREE.Vector2(10.6, 19.6),
      new THREE.Vector2(10.6, 22.8),
      new THREE.Vector2(-9.5, 22.8)
    ];

    const sideShape = new THREE.Shape(cabPts);
    const sideWallGeo = new THREE.ExtrudeGeometry(sideShape, {
      depth: 0.75, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2
    });
    sideWallGeo.rotateY(-Math.PI / 2);

    // Left & Right Side Walls + Continuous White T-Molding TubeGeometry Piping
    const pipePts3D = cabPts.map((pt) => new THREE.Vector3(0, pt.y, pt.x));
    const pipeCurve = new THREE.CatmullRomCurve3(pipePts3D, true, 'catmullrom', 0.02);
    const pipeGeo = new THREE.TubeGeometry(pipeCurve, 80, 0.14, 8, true);

    for (const side of new Array(-1, 1)) {
      const wallX = side * 9.8;
      const wall = new THREE.Mesh(sideWallGeo, this.mats.navyCabinet);
      wall.position.set(wallX + (side > 0 ? 0.38 : -0.38), 5.25, 0);
      wall.castShadow = true;
      wall.receiveShadow = true;
      this.root.add(wall);

      const piping = new THREE.Mesh(pipeGeo, this.mats.psWhite);
      piping.position.set(side * 10.22, 5.25, 0);
      this.root.add(piping);

      // Side Crimson Panel + Pixel-Art Pac-Man & Space Invader Plaques + Upper Cobalt Panel
      const redSidePanel = new THREE.Mesh(new THREE.BoxGeometry(0.18, 6.2, 12.4), this.mats.arcadeRed);
      redSidePanel.position.set(side * 10.24, 9.1, -0.4);
      this.root.add(redSidePanel);

      const blueSidePanel = new THREE.Mesh(new THREE.BoxGeometry(0.18, 6.4, 11.2), this.mats.arcadeBlue);
      blueSidePanel.position.set(side * 10.24, 18.2, -0.8);
      this.root.add(blueSidePanel);

      const pacPlane = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4), new THREE.MeshBasicMaterial({ map: this.tex.pacman }));
      pacPlane.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
      pacPlane.position.set(side * 10.36, 9.1, side > 0 ? 2.4 : -3.2);
      this.root.add(pacPlane);

      const invPlane = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4), new THREE.MeshBasicMaterial({ map: this.tex.invader }));
      invPlane.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
      invPlane.position.set(side * 10.36, 9.1, side > 0 ? -3.2 : 2.4);
      this.root.add(invPlane);
    }

    // Rear & Roof Structural Panels
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(19.6, 22.8, 0.8), this.mats.navyCabinet);
    backWall.position.set(0, 16.65, -9.1);
    backWall.castShadow = true;
    this.root.add(backWall);

    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(20.2, 0.85, 20.4), this.mats.arcadeRed);
    roofSlab.position.set(0, 27.9, 0.4);
    roofSlab.castShadow = true;
    this.root.add(roofSlab);

    // Front Level 1 (Main Entrance + 25¢ Coin Plaques) & Level 2 (Cobalt Gaming Floor)
    const lowerFront = new THREE.Mesh(new THREE.BoxGeometry(19.2, 8.2, 0.7), this.mats.navyCabinet);
    lowerFront.position.set(0, 9.35, 8.45);
    this.root.add(lowerFront);

    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(6.6, 5.2, 0.85), this.mats.silverTrim);
    doorFrame.position.set(0, 7.85, 8.55);
    const doorGlass = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 4.2), this.mats.tintedGlass);
    doorGlass.position.set(0, 7.45, 9.02);
        const doorBanner = new THREE.Mesh(new THREE.PlaneGeometry(6.1, 1.25), new THREE.MeshBasicMaterial({ map: this.tex.doorSign }));
    doorBanner.position.set(0, 9.85, 9.04);
    this.root.add(doorFrame, doorGlass, doorBanner);

    // 4-Slide Rotating Front LED Banner (cycles every 5 seconds)
    this._bannerSlides = [
      this._makeSignTex('🕹️ OFFICIAL ZIMU TOURNAMENTS', 'COMPETE LIVE • WIN CHAMPIONSHIP PRIZES', '#090d16', '#00f5d4', 1024, 140),
      this._makeSignTex('🎟️ WEEKLY TICKET BOOST / DISCOUNTED RATES', 'EARN DOUBLE ARCADE TICKETS ALL WEEK', '#090d16', '#facc15', 1024, 140),
      this._makeSignTex('🎮 WELCOME TO ARCADE #2 • DISTRICT 202', 'CLASSIC CABINETS • PRIZE COUNTER • VIP CLUB', '#090d16', '#38bdf8', 1024, 140),
      this._makeSignTex('🍸 3RD FLOOR GREEN GLASS CLUB & RESTAURANT', 'LIVE DJ • LOUNGE BOOTHS • ROOFTOP DISCO', '#090d16', '#10b981', 1024, 140)
    ];
    this._bannerSlideIdx = 0;
    this._rotatingBannerMat = new THREE.MeshBasicMaterial({ map: this._bannerSlides[0] });
    const rotatingMarquee = new THREE.Mesh(new THREE.PlaneGeometry(18.6, 1.45), this._rotatingBannerMat);
    rotatingMarquee.position.set(0, 12.6, 8.95);
    this.root.add(rotatingMarquee);

    for (const cx of new Array(-6.4, 6.4)) {
      const coinPlaque = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 3.8), new THREE.MeshBasicMaterial({ map: this.tex.coinSign }));
      coinPlaque.position.set(cx, 7.9, 8.85);
      this.root.add(coinPlaque);
    }

    // Level 2 Cobalt Band + Sign
    const midBand = new THREE.Mesh(new THREE.BoxGeometry(19.2, 4.4, 0.7), this.mats.arcadeBlue);
    midBand.position.set(0, 15.6, 7.55);
    const midBanner = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.8), new THREE.MeshBasicMaterial({ map: this.tex.midSign }));
    midBanner.position.set(0, 15.8, 7.95);
    this.root.add(midBand, midBanner);

    // Giant Cantilevered Control Deck (Red Apron + Silver Top + 2 Lathe Joysticks + 6 Lathe Buttons)
    const deckApron = new THREE.Mesh(new THREE.BoxGeometry(19.6, 2.35, 3.8), this.mats.arcadeRed);
    deckApron.position.set(0, 14.65, 9.65);
    const deckTop = new THREE.Mesh(new THREE.BoxGeometry(19.8, 0.25, 4.0), this.mats.silverTrim);
    deckTop.position.set(0, 15.9, 9.65);
    this.root.add(deckApron, deckTop);

    this._addGiantJoystick(-4.6, 16.02, 9.8, this.mats.coralPink);
    this._addGiantJoystick(3.2, 16.02, 9.8, this.mats.skyBlue);

    const buttonProfile = [
      new THREE.Vector2(0, 0), new THREE.Vector2(0.68, 0), new THREE.Vector2(0.62, 0.22),
      new THREE.Vector2(0.48, 0.34), new THREE.Vector2(0, 0.34)
    ];
    const btnGeo = new THREE.LatheGeometry(buttonProfile, 18);
    const btnXList = [-2.6, -1.2, 0.2, 5.2, 6.6, 8.0];
    const btnMats = [this.mats.skyBlue, this.mats.goldYellow, this.mats.coralPink, this.mats.coralPink, this.mats.skyBlue, this.mats.goldYellow];
    btnXList.forEach((bx, i) => {
      const btn = new THREE.Mesh(btnGeo, btnMats[i]);
      btn.position.set(bx, 16.02, 9.8);
      this.root.add(btn);
    });
  }

  _addGiantJoystick(jx, jy, jz, ballMat) {
    const g = new THREE.Group();
    g.position.set(jx, jy, jz);
    const washer = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.16, 20), this.mats.navyCabinet);
    washer.position.y = 0.08;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.55, 12), this.mats.silverTrim);
    shaft.position.y = 0.82;
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.68, 20, 16), ballMat);
    ball.position.y = 1.72;
    g.add(washer, shaft, ball);
    this.root.add(g);
  }
// World/NeGrandArcade2.js — Part 4 of 5
  _buildThirdFloorClubAndRoof() {
    // 1. Top Marquee Hood ("ARCADE #2 • GREEN GLASS VENUE • BAR • RESTAURANT")
    const hoodBox = new THREE.Mesh(new THREE.BoxGeometry(19.6, 3.1, 3.4), this.mats.arcadeRed);
    hoodBox.position.set(0, 26.2, 8.8);
    const marqueeFace = new THREE.Mesh(
      new THREE.PlaneGeometry(18.6, 2.5),
      new THREE.MeshStandardMaterial({
        map: this.tex.topMarquee, emissive: 0xf43f5e, emissiveMap: this.tex.topMarquee, emissiveIntensity: 0.65
      })
    );
    marqueeFace.position.set(0, 26.2, 10.55);
    this.root.add(hoodBox, marqueeFace);

    // 2. 3rd-Floor Tinted Glass Windows + Glowing Green Neon Interior Perimeter Frames
    const frontGlass = new THREE.Mesh(new THREE.PlaneGeometry(18.8, 6.6), this.mats.tintedGlass);
    frontGlass.position.set(0, 20.6, 7.62);
    this.root.add(frontGlass);

    // Mullion bars + Glowing Green Neon Interior Window Outlines (Front, Left, Right, Rear)
    for (const mx of new Array(-6.2, -3.1, 0, 3.1, 6.2)) {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.14, 6.6, 0.16), this.mats.navyCabinet);
      mullion.position.set(mx, 20.6, 7.64);
      this.root.add(mullion);
    }

    const frontNeonPts = [
      new THREE.Vector3(-9.2, 17.45, 7.45),
      new THREE.Vector3(9.2, 17.45, 7.45),
      new THREE.Vector3(9.2, 23.75, 7.45),
      new THREE.Vector3(-9.2, 23.75, 7.45)
    ];
    const frontNeonGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(frontNeonPts, true, 'catmullrom', 0.01), 40, 0.09, 8, true);
    this.root.add(new THREE.Mesh(frontNeonGeo, this.mats.greenNeon));

    for (const side of new Array(-1, 1)) {
      const sideGlass = new THREE.Mesh(new THREE.PlaneGeometry(10.8, 5.8), this.mats.tintedGlass);
      sideGlass.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
      sideGlass.position.set(side * 10.15, 20.6, -1.2);
      this.root.add(sideGlass);

      const sPts = [
        new THREE.Vector3(side * 9.85, 17.8, -6.4),
        new THREE.Vector3(side * 9.85, 17.8, 4.0),
        new THREE.Vector3(side * 9.85, 23.4, 4.0),
        new THREE.Vector3(side * 9.85, 23.4, -6.4)
      ];
      const sNeon = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sPts, true, 'catmullrom', 0.01), 32, 0.09, 8, true);
      this.root.add(new THREE.Mesh(sNeon, this.mats.greenNeon));
    }

    // 3. 3rd-Floor Club Interior (Floor Slab, Bar Counter, Booths, Equalizer Wall & Club Lighting)
    const clubFloor = new THREE.Mesh(new THREE.BoxGeometry(18.8, 0.35, 16.4), this.mats.navyCabinet);
    clubFloor.position.set(0, 17.25, -0.6);
    this.root.add(clubFloor);

    // Club Bar Counter + "ARCADE #2 BAR" Sign + Barstools
    const barCounter = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.25, 1.35), this.mats.arcadeBlue);
    barCounter.position.set(4.6, 18.05, -4.2);
    const barSign = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.15), new THREE.MeshBasicMaterial({ map: this.tex.barSign }));
    barSign.position.set(4.6, 21.4, -8.4);
    this.root.add(barCounter, barSign);

    for (let s = 0; s < 5; s++) {
      const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.85, 12), this.mats.goldYellow);
      stool.position.set(2.0 + s * 1.3, 17.85, -3.1);
      this.root.add(stool);
    }

    // Club Lounge Booths & Round Cocktail Tables
    for (const bx of new Array(-5.8, -1.2, 5.2)) {
      const booth = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.1, 1.6), this.mats.coralPink);
      booth.position.set(bx, 17.95, 2.2);
      const table = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.85, 14), this.mats.psWhite);
      table.position.set(bx, 17.85, 3.8);
      this.root.add(booth, table);
    }

    // Animated Audio-Visualizer Equalizer Bars on Back Club Wall
    const eqColors = [this.mats.greenNeon, this.mats.cyanGlow, this.mats.coralPink, this.mats.goldYellow];
    for (let e = 0; e < 12; e++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.6, 0.25), eqColors[e % eqColors.length]);
      bar.position.set(-7.6 + e * 0.56, 19.4, -8.35);
      this.root.add(bar);
      this.eqBars.push(bar);
    }

    // Club Setting Colored Point Lights (Magenta + Cyan + Green)
    for (const [lx, col] of [[-5.5, 0xe879f9], [0, 0x10b981], [5.5, 0x38bdf8]]) {
      const pt = new THREE.PointLight(col, 2.6, 18);
      pt.position.set(lx, 22.6, 1.5);
      this.root.add(pt);
      this.clubLights.push(pt);
    }

    // 4. Rooftop Giant Joysticks, Start-Button Housing, Mini Cabinets & Disco Strobe Ball
    this._addGiantJoystick(-6.2, 28.32, 3.2, this.mats.coralPink);
    this._addGiantJoystick(6.2, 28.32, 3.2, this.mats.goldYellow);

    const podBox = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.35, 2.2), this.mats.navyCabinet);
    podBox.position.set(0, 29.0, 2.6);
    this.root.add(podBox);
    for (const px of new Array(-1.35, 1.35)) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.14, 10, 24), this.mats.psWhite);
      ring.position.set(px, 29.05, 3.74);
      this.root.add(ring);
    }

    // Two Rooftop Mini Arcade Cabinets (Blue & Red)
    for (const [cx, mat] of [[-3.4, this.mats.arcadeBlue], [3.4, this.mats.arcadeRed]]) {
      const miniCab = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.8, 2.2), mat);
      miniCab.position.set(cx, 30.2, -2.2);
      const miniScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2), new THREE.MeshBasicMaterial({ map: this.tex.pacman }));
      miniScreen.position.set(cx, 30.7, -1.08);
      this.root.add(miniCab, miniScreen);
    }

    // Rooftop Disco Strobe Sphere & Sweeping Strobe Light Beams
    const discoGroup = new THREE.Group();
    discoGroup.position.set(0, 32.2, 0.2);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 3.8, 12), this.mats.silverTrim);
    pole.position.y = -1.9;
    const discoBall = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 2), this.mats.discoMirror);
    discoGroup.add(pole, discoBall);

    const beamColors = [0xf43f5e, 0x38bdf8, 0x10b981, 0xfacc15];
    for (let b = 0; b < 4; b++) {
      const bMat = this.mats.beamMat.clone();
      bMat.color.setHex(beamColors[b]);
      const beam = new THREE.Mesh(new THREE.ConeGeometry(2.2, 16, 14, 1, true), bMat);
      const angle = (b * Math.PI) / 2;
      beam.position.set(Math.cos(angle) * 6.5, 3.2, Math.sin(angle) * 6.5);
      beam.rotation.z = -Math.cos(angle) * 1.1;
      beam.rotation.x = Math.sin(angle) * 1.1;
      discoGroup.add(beam);
    }

    const strobeLight = new THREE.PointLight(0xe879f9, 3.5, 34);
    strobeLight.position.y = 1.6;
    discoGroup.add(strobeLight);
    this.clubLights.push(strobeLight);

    this.discoRig = discoGroup;
    this.root.add(discoGroup);
  }
// World/NeGrandArcade2.js — Part 5 of 5
  _registerInteractable() {
    window.NEIGHBORHOOD_INTERACTABLES = window.NEIGHBORHOOD_INTERACTABLES || [];
    window.NEIGHBORHOOD_INTERACTABLES.push({
      id: 'NE_GRAND_ARCADE_2',
      label: '🕹️ Enter ARCADE #2 — Gaming Floor & 3rd-Floor Club [E]',
      x: this.doorPos.x,
      z: this.doorPos.z,
      radius: 10.5,
      onInteract: () => this.openArcadeMenu()
    });
  }

  openArcadeMenu() {
    if (window.miniGames?.openGame) window.miniGames.openGame('arcade');
    else if (window.miniGames?.open) window.miniGames.open('arcade');
    else if (window.openMiniGame) window.openMiniGame('arcade');
    else this.helpers?.addToast?.('🕹️ Welcome to <strong>ARCADE #2</strong> & the 3rd-Floor Green Glass Club!', '#10B981');
  }

    update(timeSec) {
    if (this._bannerSlides && this._rotatingBannerMat) {
      const nextIdx = Math.floor(timeSec / 5) % this._bannerSlides.length;
      if (nextIdx !== this._bannerSlideIdx) {
        this._bannerSlideIdx = nextIdx;
        this._rotatingBannerMat.map = this._bannerSlides[nextIdx];
        this._rotatingBannerMat.needsUpdate = true;
      }
    }

    if (this.discoRig) {
      this.discoRig.rotation.y = timeSec * 1.15;
    }

    // Club strobe pulse & audio equalizer bar animation
    for (let i = 0; i < this.clubLights.length; i++) {
      this.clubLights[i].intensity = 2.1 + Math.sin(timeSec * 6.5 + i * 1.9) * 1.3;
    }
    for (let i = 0; i < this.eqBars.length; i++) {
      const bar = this.eqBars[i];
      const scaleY = 0.35 + Math.abs(Math.sin(timeSec * 5.2 + i * 0.65)) * 1.15;
      bar.scale.y = scaleY;
      bar.position.y = 18.1 + scaleY * 1.25;
    }

    const p = this.avatarMgr?.playerRoot?.position;
    if (p && !this.state?.pausedFor2DOverlay) {
      const dist = Math.hypot(p.x - this.doorPos.x, p.z - this.doorPos.z);
      if (dist < 10.5) {
        this._promptVisible = true;
        this._showPromptBanner('🕹️ Press <strong>[E]</strong> to Enter <strong>ARCADE #2 • Gaming Floor & 3rd-Floor Club</strong>');
      } else if (this._promptVisible) {
        this._promptVisible = false;
        this._hidePromptBanner();
      }
    }
  }

  _showPromptBanner(html) {
    let el = document.getElementById('ne-arcade2-prompt');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ne-arcade2-prompt';
      el.style.cssText =
        'position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:30;' +
        'background:rgba(15,23,42,0.94);border:1px solid #10B981;border-radius:12px;' +
        'padding:9px 18px;font-size:13px;color:#f8fafc;box-shadow:0 8px 24px rgba(0,0,0,0.6);';
      document.body.appendChild(el);
    }
    el.innerHTML = html;
    el.style.display = 'block';
  }

  _hidePromptBanner() {
    const el = document.getElementById('ne-arcade2-prompt');
    if (el) el.style.display = 'none';
  }
}

export default NeGrandArcade2;
