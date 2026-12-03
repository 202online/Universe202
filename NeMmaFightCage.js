// World/NeMmaFightCage.js — Part 1 of 3
import * as THREE from 'three';

export class NeMmaFightCage {
  constructor(scene, avatarMgr, state, helpers, options = {}) {
    this.scene = scene;
    this.avatarMgr = avatarMgr;
    this.state = state;
    this.helpers = helpers;

    this.center = new THREE.Vector3(options.x ?? 158, 0, options.z ?? -48);
    this.doorPos = new THREE.Vector3(this.center.x - 16.5, 0.25, this.center.z);
    this.root = new THREE.Group();
    this.root.name = 'NeMmaFightCage';

    this.outerHalo = null;
    this.innerHalo = null;
    this.beaconBeam = null;
    this._promptVisible = false;

    this._initMaterialsAndTextures();
    this._buildOctagonCitadel();
    this._buildEntrancesAndApproach();
    this._registerInteractable();
    this.scene.add(this.root);
  }

  _createBannerTexture(title, sub, mode = 'marquee') {
    const canvas = document.createElement('canvas');
    canvas.width = mode === 'crest' ? 256 : 512;
    canvas.height = mode === 'crest' ? 384 : 160;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = mode === 'welcome' ? '#F59E0B' : '#EF4444';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

    if (mode === 'crest') {
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 5;
      ctx.beginPath();
      for (let i = 0; i <= 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        const px = 128 + Math.cos(a) * 64;
        const py = 125 + Math.sin(a) * 64;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(128, 125, 38, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '900 22px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(title, 128, 250);
      ctx.fillStyle = '#F59E0B';
      ctx.font = '700 15px "Segoe UI", Arial, sans-serif';
      ctx.fillText(sub, 128, 282);
    } else {
      ctx.fillStyle = mode === 'welcome' ? '#F59E0B' : '#F8FAFC';
      ctx.font = '900 38px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(title, 256, 76);

      ctx.fillStyle = mode === 'welcome' ? '#F8FAFC' : '#EF4444';
      ctx.font = '800 20px "Segoe UI", Arial, sans-serif';
      ctx.fillText(sub, 256, 118);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _initMaterialsAndTextures() {
    this.mats = {
      obsidian: new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.65, metalness: 0.35 }),
      darkSteel: new THREE.MeshStandardMaterial({ color: 0x292524, roughness: 0.32, metalness: 0.85 }),
      bronze: new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.28, metalness: 0.88 }),
      timber: new THREE.MeshStandardMaterial({ color: 0x5c2d16, roughness: 0.58, metalness: 0.15 }),
      crimsonGlow: new THREE.MeshStandardMaterial({
        color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 2.3, roughness: 0.2
      }),
      goldGlow: new THREE.MeshStandardMaterial({
        color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 2.1, roughness: 0.2
      }),
      lanternGlass: new THREE.MeshStandardMaterial({
        color: 0xf43f5e, emissive: 0xbe123c, emissiveIntensity: 0.95,
        roughness: 0.18, metalness: 0.3, transparent: true, opacity: 0.84
      }),
      beaconBeam: new THREE.MeshBasicMaterial({
        color: 0xf43f5e, transparent: true, opacity: 0.36, side: THREE.DoubleSide, depthWrite: false
      }),
      bush: new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.85 }),
      granite: new THREE.MeshStandardMaterial({ color: 0x44403c, roughness: 0.72, metalness: 0.18 })
    };

    this.tex = {
      marquee: this._createBannerTexture('OCTAGON CITADEL', 'THE NORF • MMA FIGHT CAGE', 'marquee'),
      welcome: this._createBannerTexture('FIGHTERS WELCOME', 'ENTER THE OCTAGON • 202', 'welcome'),
      crest: this._createBannerTexture('GRAND TOURNAMENT', 'CHAMPIONSHIP BOUT LIVE', 'crest')
    };
  }
// World/NeMmaFightCage.js — Part 2 of 3
  _buildOctagonCitadel() {
    const { x, z } = this.center;
    const R = 15.2;

    const plazaDisc = new THREE.Mesh(new THREE.CylinderGeometry(23.5, 24.5, 0.45, 64), this.mats.obsidian);
    plazaDisc.position.set(x, 0.22, z);
    plazaDisc.receiveShadow = true;
    this.root.add(plazaDisc);

    const outerRim = new THREE.Mesh(new THREE.TorusGeometry(23.2, 0.16, 10, 64), this.mats.crimsonGlow);
    outerRim.rotation.x = Math.PI / 2;
    outerRim.position.set(x, 0.46, z);
    this.root.add(outerRim);

    const stepPlinth = new THREE.Mesh(new THREE.CylinderGeometry(16.6, 17.5, 0.95, 8), this.mats.obsidian);
    stepPlinth.rotation.y = Math.PI / 8;
    stepPlinth.position.set(x, 0.85, z);
    stepPlinth.receiveShadow = true;
    this.root.add(stepPlinth);

    const wallWidth = 2 * R * Math.sin(Math.PI / 8) - 1.6;
    const wallHeight = 7.4;
    const wallShape = new THREE.Shape();
    wallShape.moveTo(-wallWidth / 2, 0);
    wallShape.lineTo(wallWidth / 2, 0);
    wallShape.lineTo(wallWidth / 2, wallHeight);
    wallShape.lineTo(-wallWidth / 2, wallHeight);
    wallShape.closePath();

    for (const ax of [-wallWidth * 0.28, 0, wallWidth * 0.28]) {
      const archHole = new THREE.Path();
      archHole.moveTo(ax - 1.05, 0.4);
      archHole.lineTo(ax - 1.05, 4.2);
      archHole.absarc(ax, 4.2, 1.05, Math.PI, 0, true);
      archHole.lineTo(ax + 1.05, 0.4);
      archHole.closePath();
      wallShape.holes.push(archHole);
    }

    const archedWallGeo = new THREE.ExtrudeGeometry(wallShape, {
      depth: 0.9, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 3
    });
    archedWallGeo.translate(0, 0, -0.45);

    const solidWallGeo = new THREE.BoxGeometry(wallWidth, wallHeight, 0.9);
    const apothem = R * Math.cos(Math.PI / 8);

    for (let i = 0; i < 8; i++) {
      const faceAngle = (i * Math.PI) / 4;
      const fx = x + Math.cos(faceAngle) * apothem;
      const fz = z + Math.sin(faceAngle) * apothem;
      const isPortalFace = i === 4 || i === 0;
      const isCrestFace = i === 2 || i === 6;

      const wallMesh = new THREE.Mesh(
        isPortalFace || isCrestFace ? solidWallGeo : archedWallGeo,
        this.mats.obsidian
      );
      wallMesh.position.set(fx, isPortalFace || isCrestFace ? 1.2 + wallHeight / 2 : 1.2, fz);
      wallMesh.rotation.y = -faceAngle + Math.PI / 2;
      wallMesh.castShadow = true;
      wallMesh.receiveShadow = true;
      this.root.add(wallMesh);

      const trimBar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, wallWidth, 8), this.mats.crimsonGlow);
      trimBar.rotation.z = Math.PI / 2;
      trimBar.rotation.y = -faceAngle + Math.PI / 2;
      trimBar.position.set(
        x + Math.cos(faceAngle) * (apothem + 0.52),
        1.85,
        z + Math.sin(faceAngle) * (apothem + 0.52)
      );
      this.root.add(trimBar);

      if (isCrestFace) {
        const crestPlaque = new THREE.Mesh(
          new THREE.PlaneGeometry(3.4, 5.1),
          new THREE.MeshStandardMaterial({
            map: this.tex.crest, emissive: 0xf43f5e, emissiveMap: this.tex.crest, emissiveIntensity: 0.45
          })
        );
        crestPlaque.rotation.y = -faceAngle + Math.PI / 2;
        crestPlaque.position.set(
          x + Math.cos(faceAngle) * (apothem + 0.52),
          4.8,
          z + Math.sin(faceAngle) * (apothem + 0.52)
        );
        this.root.add(crestPlaque);
      }
    }

    const towerGeo = new THREE.CylinderGeometry(1.45, 1.65, 9.8, 8);
    const crownGeo = new THREE.CylinderGeometry(1.75, 1.5, 1.1, 8);
    const slotGeo = new THREE.CylinderGeometry(0.09, 0.09, 4.6, 8);

    const towerInst = new THREE.InstancedMesh(towerGeo, this.mats.obsidian, 8);
    const crownInst = new THREE.InstancedMesh(crownGeo, this.mats.darkSteel, 8);
    const slotInst = new THREE.InstancedMesh(slotGeo, this.mats.crimsonGlow, 8);
    towerInst.castShadow = true;

    const dummy = new THREE.Object3D();
    for (let i = 0; i < 8; i++) {
      const theta = (i * Math.PI) / 4 + Math.PI / 8;
      const tx = x + Math.cos(theta) * R;
      const tz = z + Math.sin(theta) * R;

      dummy.position.set(tx, 5.3, tz);
      dummy.rotation.set(0, -theta, 0);
      dummy.updateMatrix();
      towerInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(tx, 10.5, tz);
      dummy.updateMatrix();
      crownInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x + Math.cos(theta) * (R + 1.48), 5.2, z + Math.sin(theta) * (R + 1.48));
      dummy.updateMatrix();
      slotInst.setMatrixAt(i, dummy.matrix);

      const cos = Math.cos(theta);
      const sin = Math.sin(theta);
      for (const hOff of [0, 0.65]) {
        const ribCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(tx, 10.2 + hOff, tz),
          new THREE.Vector3(x + cos * 10.2, 13.4 + hOff, z + sin * 10.2),
          new THREE.Vector3(x + cos * 5.2, 14.8 + hOff * 0.6, z + sin * 5.2)
        ]);
        const rib = new THREE.Mesh(new THREE.TubeGeometry(ribCurve, 22, 0.16, 8, false), this.mats.darkSteel);
        rib.castShadow = true;
        this.root.add(rib);
      }
    }
    towerInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceMatrix.needsUpdate = true;
    slotInst.instanceMatrix.needsUpdate = true;
    this.root.add(towerInst, crownInst, slotInst);

    const lanternDrum = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.4, 3.2, 8), this.mats.lanternGlass);
    lanternDrum.rotation.y = Math.PI / 8;
    lanternDrum.position.set(x, 13.6, z);
    this.root.add(lanternDrum);

    const lanternRoof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 2.8, 8), this.mats.lanternGlass);
    lanternRoof.rotation.y = Math.PI / 8;
    lanternRoof.position.set(x, 16.6, z);
    this.root.add(lanternRoof);

    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      const rafterCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x + Math.cos(a) * 5.5, 15.2, z + Math.sin(a) * 5.5),
        new THREE.Vector3(x, 18.1, z)
      ]);
      const rafter = new THREE.Mesh(new THREE.TubeGeometry(rafterCurve, 8, 0.11, 6, false), this.mats.darkSteel);
      this.root.add(rafter);
    }

    this.outerHalo = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.16, 10, 8), this.mats.crimsonGlow);
    this.outerHalo.rotation.x = Math.PI / 2;
    this.outerHalo.rotation.z = Math.PI / 8;
    this.outerHalo.position.set(x, 15.5, z);
    this.root.add(this.outerHalo);

    this.innerHalo = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.13, 10, 8), this.mats.goldGlow);
    this.innerHalo.rotation.x = Math.PI / 2;
    this.innerHalo.rotation.z = Math.PI / 8;
    this.innerHalo.position.set(x, 16.9, z);
    this.root.add(this.innerHalo);

    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.32, 3.2, 12), this.mats.darkSteel);
    spire.position.set(x, 19.4, z);
    this.root.add(spire);

    this.beaconBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.55, 22, 16, 1, true), this.mats.beaconBeam);
    this.beaconBeam.position.set(x, 31.5, z);
    this.root.add(this.beaconBeam);

    // 1. Interior Championship MMA Octagon Cage (visible through the side arches & red glass dome!)
    const arenaFloor = new THREE.Mesh(new THREE.CylinderGeometry(14.5, 14.5, 0.25, 8), this.mats.obsidian);
    arenaFloor.rotation.y = Math.PI / 8;
    arenaFloor.position.set(x, 1.32, z);
    this.root.add(arenaFloor);

    const cagePlatform = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 7.1, 0.85, 8), this.mats.darkSteel);
    cagePlatform.rotation.y = Math.PI / 8;
    cagePlatform.position.set(x, 1.85, z);
    this.root.add(cagePlatform);

    const cageMat = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 0.1, 8), this.mats.obsidian);
    cageMat.rotation.y = Math.PI / 8;
    cageMat.position.set(x, 2.32, z);
    this.root.add(cageMat);

    // Glowing Crimson Outer Ring + Gold Inner Ring + "CITADEL" Center Canvas
    const matOuterRing = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.12, 8, 8), this.mats.crimsonGlow);
    matOuterRing.rotation.x = Math.PI / 2;
    matOuterRing.rotation.z = Math.PI / 8;
    matOuterRing.position.set(x, 2.38, z);
    this.root.add(matOuterRing);

    const matInnerRing = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.09, 8, 8), this.mats.goldGlow);
    matInnerRing.rotation.x = Math.PI / 2;
    matInnerRing.rotation.z = Math.PI / 8;
    matInnerRing.position.set(x, 2.38, z);
    this.root.add(matInnerRing);

    // 8 Corner Padded Posts + Top & Bottom Octagon Cage Rails + Mesh Fence Panels
    const fenceMat = new THREE.MeshStandardMaterial({
      color: 0x18181b, wireframe: true, transparent: true, opacity: 0.45
    });
    for (let i = 0; i < 8; i++) {
      const a1 = (i * Math.PI) / 4 + Math.PI / 8;
      const a2 = ((i + 1) * Math.PI) / 4 + Math.PI / 8;
      const px1 = x + Math.cos(a1) * 6.55;
      const pz1 = z + Math.sin(a1) * 6.55;
      const px2 = x + Math.cos(a2) * 6.55;
      const pz2 = z + Math.sin(a2) * 6.55;

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.1, 10), i % 2 === 0 ? this.mats.crimsonGlow : this.mats.bronze);
      post.position.set(px1, 3.35, pz1);
      this.root.add(post);

      const mx = (px1 + px2) * 0.5;
      const mz = (pz1 + pz2) * 0.5;
      const segLen = Math.hypot(px2 - px1, pz2 - pz1);
      const segAngle = Math.atan2(px2 - px1, pz2 - pz1);

      const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, segLen), this.mats.darkSteel);
      topRail.position.set(mx, 4.35, mz);
      topRail.rotation.y = segAngle;
      this.root.add(topRail);

      const fencePanel = new THREE.Mesh(new THREE.PlaneGeometry(segLen, 1.9, 10, 6), fenceMat);
      fencePanel.position.set(mx, 3.35, mz);
      fencePanel.rotation.y = segAngle + Math.PI / 2;
      this.root.add(fencePanel);
    }

        // Interior Warm Arena Spotlight so the Octagon Cage shines clearly through the glass roof & side arches
    const cageLight = new THREE.PointLight(0xf43f5e, 3.6, 30);
    cageLight.position.set(x, 8.5, z);
    this.root.add(cageLight);

    // Interior MMA & General Workout Equipment
    const leatherBagMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.42, metalness: 0.25 });
    const blackLeatherMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.45, metalness: 0.25 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.92 });
    const plateMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.45 });
    const waterJugMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, roughness: 0.12, transparent: true, opacity: 0.72 });
    const tvScreenMat = new THREE.MeshStandardMaterial({
      map: this.tex.crest, emissive: 0xf43f5e, emissiveMap: this.tex.crest, emissiveIntensity: 0.65
    });

    // 4 Corner Heavy Punching Bag Stands
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const bagGroup = new THREE.Group();
      bagGroup.position.set(x + Math.cos(a) * 10.6, 1.45, z + Math.sin(a) * 10.6);
      bagGroup.rotation.y = -a;
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.16, 1.4), this.mats.darkSteel);
      const upright = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.6, 8), this.mats.darkSteel);
      upright.position.set(-0.55, 1.8, 0);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.12), this.mats.darkSteel);
      arm.position.set(-0.15, 3.55, 0);
      const heavyBag = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.75, 14), i % 2 === 0 ? leatherBagMat : blackLeatherMat);
      heavyBag.position.set(0.22, 2.25, 0);
      bagGroup.add(base, upright, arm, heavyBag);
      this.root.add(bagGroup);
    }

    // 2 Water Coolers + Fighter Benches + 4 Overhead Fight TVs
    for (const side of [-1, 1]) {
      const coolerGroup = new THREE.Group();
      coolerGroup.position.set(x + side * 8.4, 1.45, z + 5.8);
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.05, 0.55), this.mats.granite);
      body.position.y = 0.52;
      const jug = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.62, 14), waterJugMat);
      jug.position.y = 1.35;
      coolerGroup.add(body, jug);
      this.root.add(coolerGroup);

      const bench = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.45, 0.55), blackLeatherMat);
      bench.position.set(x + side * 8.4, 1.68, z - 5.8);
      this.root.add(bench);
    }

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const tvGroup = new THREE.Group();
      tvGroup.position.set(x + Math.cos(a) * 11.8, 6.2, z + Math.sin(a) * 11.8);
      tvGroup.rotation.y = -a - Math.PI / 2;
      tvGroup.rotation.x = 0.25;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.55, 0.16), this.mats.darkSteel);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 1.35), tvScreenMat);
      screen.position.z = 0.09;
      tvGroup.add(frame, screen);
      this.root.add(tvGroup);
    }

    // Treadmill, Olympic Bench Press, Squat Power Rack & Kettlebell Rack
    const treadGroup = new THREE.Group();
    treadGroup.position.set(x - 5.2, 1.45, z - 9.6);
    const treadDeck = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.22, 2.15), blackLeatherMat);
    treadDeck.position.y = 0.14;
    const treadConsole = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.45, 0.28), this.mats.darkSteel);
    treadConsole.position.set(0, 1.32, -0.88);
    treadGroup.add(treadDeck, treadConsole);
    for (const sx of [-0.46, 0.46]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.25, 8), chromeMat);
      post.position.set(sx, 0.72, -0.88);
      treadGroup.add(post);
    }
    this.root.add(treadGroup);

    const benchGroup = new THREE.Group();
    benchGroup.position.set(x - 5.2, 1.45, z + 9.6);
    const flatPad = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 1.45), leatherBagMat);
    flatPad.position.set(0, 0.48, 0.15);
    const benchBase = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 1.35), this.mats.darkSteel);
    benchBase.position.set(0, 0.21, 0.15);
    const barbell = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.2, 10), chromeMat);
    barbell.rotation.z = Math.PI / 2;
    barbell.position.set(0, 1.18, -0.45);
    benchGroup.add(flatPad, benchBase, barbell);
    for (const sx of [-0.55, 0.55]) {
      const upright = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.3, 0.08), this.mats.darkSteel);
      upright.position.set(sx, 0.65, -0.45);
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.08, 16), plateMat);
      plate.rotation.z = Math.PI / 2;
      plate.position.set(sx * 1.65, 1.18, -0.45);
      benchGroup.add(upright, plate);
    }
    this.root.add(benchGroup);

    const squatGroup = new THREE.Group();
    squatGroup.position.set(x + 5.2, 1.45, z - 9.6);
    for (const sx of [-0.62, 0.62]) {
      for (const sz of [-0.45, 0.45]) {
        const cagePost = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.35, 0.09), this.mats.darkSteel);
        cagePost.position.set(sx, 1.18, sz);
        squatGroup.add(cagePost);
      }
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.1, 16), plateMat);
      plate.rotation.z = Math.PI / 2;
      plate.position.set(sx * 1.5, 1.55, -0.45);
      squatGroup.add(plate);
    }
    const squatBar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.25, 10), chromeMat);
    squatBar.rotation.z = Math.PI / 2;
    squatBar.position.set(0, 1.55, -0.45);
    squatGroup.add(squatBar);
    this.root.add(squatGroup);

    const kbRack = new THREE.Group();
    kbRack.position.set(x + 5.2, 1.45, z + 9.6);
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.72, 0.52), this.mats.darkSteel);
    shelf.position.y = 0.36;
    kbRack.add(shelf);
    for (let k = -2; k <= 2; k++) {
      const kb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), k % 2 === 0 ? plateMat : blackLeatherMat);
      kb.position.set(k * 0.3, 0.84, 0);
      kbRack.add(kb);
    }
    this.root.add(kbRack);

    // 2. Crystal-Clear Tinted Red See-Through Glass Roof Dome (high visibility into the octagon)
    const tintedRedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xef4444,
      emissive: 0x991b1b,
      emissiveIntensity: 0.25,
      roughness: 0.08,
      metalness: 0.1,
      transparent: true,
      opacity: 0.26,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    const roofGlassDome = new THREE.Mesh(
      new THREE.SphereGeometry(15.4, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.44),
      tintedRedGlassMat
    );
    roofGlassDome.scale.set(1, 0.52, 1);
    roofGlassDome.position.set(x, 7.6, z);
    this.root.add(roofGlassDome);

    const skylightTrim = new THREE.Mesh(new THREE.TorusGeometry(15.1, 0.14, 10, 8), this.mats.crimsonGlow);
    skylightTrim.rotation.x = Math.PI / 2;
    skylightTrim.rotation.z = Math.PI / 8;
    skylightTrim.position.set(x, 10.3, z);
    this.root.add(skylightTrim);
  }

// World/NeMmaFightCage.js — Part 3 of 3
  _buildEntrancesAndApproach() {
    const { x, z } = this.center;
    const apothem = 15.2 * Math.cos(Math.PI / 8);

    for (const dir of [-1, 1]) {
      const portalGroup = new THREE.Group();
      const faceX = x + dir * (apothem + 0.48);

      const archRing = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.18, 12, 32, Math.PI), this.mats.goldGlow);
      archRing.rotation.y = dir === -1 ? -Math.PI / 2 : Math.PI / 2;
      archRing.position.set(faceX, 3.4, z);
      portalGroup.add(archRing);

      for (const side of [-1, 1]) {
        const jamb = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.3, 12), this.mats.goldGlow);
        jamb.position.set(faceX, 2.25, z + side * 2.35);
        portalGroup.add(jamb);

        const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.1, 2.15), this.mats.timber);
        doorLeaf.position.set(faceX + dir * 1.15, 3.15, z + side * 2.45);
        doorLeaf.rotation.y = dir * side * -0.45;
        doorLeaf.castShadow = true;
        portalGroup.add(doorLeaf);

        const sideBanner = new THREE.Mesh(
          new THREE.PlaneGeometry(1.35, 3.1),
          new THREE.MeshStandardMaterial({
            map: this.tex.crest, emissive: 0xf43f5e, emissiveMap: this.tex.crest, emissiveIntensity: 0.4
          })
        );
        sideBanner.rotation.y = dir === -1 ? -Math.PI / 2 : Math.PI / 2;
        sideBanner.position.set(faceX + dir * 0.08, 4.4, z + side * 4.2);
        portalGroup.add(sideBanner);
      }

      const marqueeBox = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.45, 5.4), this.mats.obsidian);
      marqueeBox.position.set(faceX + dir * 0.25, 6.85, z);
      portalGroup.add(marqueeBox);

      const marqueeFace = new THREE.Mesh(
        new THREE.PlaneGeometry(5.1, 1.25),
        new THREE.MeshStandardMaterial({
          map: this.tex.marquee, emissive: 0xf43f5e, emissiveMap: this.tex.marquee, emissiveIntensity: 0.55
        })
      );
      marqueeFace.rotation.y = dir === -1 ? -Math.PI / 2 : Math.PI / 2;
      marqueeFace.position.set(faceX + dir * 0.44, 6.85, z);
      portalGroup.add(marqueeFace);

      const rampShape = new THREE.Shape();
      rampShape.moveTo(0, 0);
      rampShape.lineTo(6.8, 0);
      rampShape.lineTo(6.8, 0.95);
      rampShape.lineTo(0, 0.22);
      rampShape.closePath();

      const rampGeo = new THREE.ExtrudeGeometry(rampShape, {
        depth: 4.8, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2
      });
      rampGeo.translate(0, 0, -2.4);
      const rampMesh = new THREE.Mesh(rampGeo, this.mats.granite);
      if (dir === -1) {
        rampMesh.position.set(faceX - 6.8, 0.22, z);
      } else {
        rampMesh.rotation.y = Math.PI;
        rampMesh.position.set(faceX + 6.8, 0.22, z);
      }
      rampMesh.receiveShadow = true;
      portalGroup.add(rampMesh);

      for (const side of [-1, 1]) {
        const railCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(faceX + dir * 6.6, 1.15, z + side * 2.45),
          new THREE.Vector3(faceX + dir * 0.2, 1.95, z + side * 2.45)
        ]);
        const rail = new THREE.Mesh(new THREE.TubeGeometry(railCurve, 10, 0.08, 8, false), this.mats.goldGlow);
        portalGroup.add(rail);
      }

      for (const rx of [0.6, 6.2]) {
        for (const side of [-1, 1]) {
          const brazier = this._createTripodBrazier();
          brazier.position.set(faceX + dir * rx, rx < 2 ? 1.05 : 0.42, z + side * 3.15);
          portalGroup.add(brazier);
        }
      }

      if (dir === -1) {
        const signStand = new THREE.Group();
        signStand.position.set(faceX - 3.2, 0.95, z + 5.6);
        for (const sz of [-1.4, 1.4]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.6, 10), this.mats.darkSteel);
          post.position.set(0, 1.3, sz);
          signStand.add(post);
        }
        const board = new THREE.Mesh(
          new THREE.PlaneGeometry(3.1, 1.15),
          new THREE.MeshStandardMaterial({
            map: this.tex.welcome, emissive: 0xf59e0b, emissiveMap: this.tex.welcome, emissiveIntensity: 0.45
          })
        );
        board.rotation.y = -Math.PI / 2;
        board.position.set(-0.08, 1.85, 0);
        signStand.add(board);
        portalGroup.add(signStand);
      }

      this.root.add(portalGroup);
    }

// --- START: NeMmaFightCage Mitered Ribbon Walkway ---
    const walkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(122.9, 0.14, z),
      new THREE.Vector3(130.5, 0.22, z),
      new THREE.Vector3(137.5, 0.35, z)
    ]);

    const buildMiteredPathRibbon = (curve, halfWidth, yOffset, flushX) => {
      const segs = 24;
      const positions = [];
      const uvs = [];
      const indices = [];
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const pt = curve.getPoint(t);
        const tan = curve.getTangent(t).normalize();
        const norm = new THREE.Vector3(-tan.z, 0, tan.x);
        const y = pt.y + yOffset;
        let lx = pt.x - norm.x * halfWidth;
        let lz = pt.z - norm.z * halfWidth;
        let rx = pt.x + norm.x * halfWidth;
        let rz = pt.z + norm.z * halfWidth;
        if (t < 0.22) {
          const blend = 1 - t / 0.22;
          lx = THREE.MathUtils.lerp(lx, flushX, blend);
          rx = THREE.MathUtils.lerp(rx, flushX, blend);
        }
        positions.push(lx, y, lz, rx, y, rz);
        uvs.push(0, t * 6, 1, t * 6);
        if (i < segs) {
          const base = i * 2;
          indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };

    this.mats.granite.side = THREE.DoubleSide;
    const walkMesh = new THREE.Mesh(buildMiteredPathRibbon(walkCurve, 2.5, 0.015, 122.9), this.mats.granite);
    walkMesh.receiveShadow = true;
    this.root.add(walkMesh);

    const bushGeo = new THREE.DodecahedronGeometry(0.85, 2);
    const bushInst = new THREE.InstancedMesh(bushGeo, this.mats.bush, 10);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 10; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const step = Math.floor(i / 2);
      dummy.position.set(126.4 + step * 2.2, 0.55, z + side * 3.8);
// --- END: NeMmaFightCage Mitered Ribbon Walkway ---

      dummy.scale.set(1.1, 0.85, 1.1);
      dummy.rotation.y = i * 0.7;
      dummy.updateMatrix();
      bushInst.setMatrixAt(i, dummy.matrix);
    }
    bushInst.instanceMatrix.needsUpdate = true;
    this.root.add(bushInst);
  }

  _createTripodBrazier() {
    const g = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 1.15, 8), this.mats.darkSteel);
      leg.position.set(Math.cos(a) * 0.32, 0.55, Math.sin(a) * 0.32);
      leg.rotation.set(Math.sin(a) * 0.22, 0, -Math.cos(a) * 0.22);
      g.add(leg);
    }
    const bowl = new THREE.Mesh(
      new THREE.SphereGeometry(0.56, 16, 10, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55),
      this.mats.bronze
    );
    bowl.position.y = 1.18;
    g.add(bowl);

    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.95, 14), this.mats.goldGlow);
    flame.position.y = 1.62;
    g.add(flame);
    return g;
  }

  _registerInteractable() {
    window.NEIGHBORHOOD_INTERACTABLES = window.NEIGHBORHOOD_INTERACTABLES || [];
    window.NEIGHBORHOOD_INTERACTABLES.push({
      id: 'NE_MMA_FIGHT_CAGE',
      label: '🥊 Enter Octagon Citadel — MMA Fight Cage (2.5D) [E]',
      x: this.doorPos.x,
      z: this.doorPos.z,
      radius: 10.5,
      onInteract: () => this.openMmaGame()
    });
  }

  openMmaGame() {
    if (window.miniGames?.openGame) window.miniGames.openGame('mma');
    else if (window.miniGames?.open) window.miniGames.open('mma');
    else if (window.openMiniGame) window.openMiniGame('mma');
    else this.helpers?.addToast?.('🥊 Entering <strong>Octagon Citadel MMA Fight Cage</strong>!', '#F43F5E');
  }

  update(timeSec) {
    if (this.outerHalo) this.outerHalo.rotation.z = Math.PI / 8 + timeSec * 0.25;
    if (this.innerHalo) this.innerHalo.rotation.z = Math.PI / 8 - timeSec * 0.4;
    if (this.beaconBeam?.material) {
      this.beaconBeam.material.opacity = 0.28 + Math.sin(timeSec * 3.2) * 0.12;
    }

    const p = this.avatarMgr?.playerRoot?.position;
    if (p && !this.state?.pausedFor2DOverlay) {
      const dist = Math.hypot(p.x - this.doorPos.x, p.z - this.doorPos.z);
      if (dist < 10.5) {
        this._promptVisible = true;
        this._showPromptBanner('🥊 Press <strong>[E]</strong> to Enter <strong>Octagon Citadel — MMA Fight Cage (2.5D)</strong>');
      } else if (this._promptVisible) {
        this._promptVisible = false;
        this._hidePromptBanner();
      }
    }
  }

  _showPromptBanner(html) {
    let el = document.getElementById('ne-mma-prompt');
    if (!el) {
      el = document.createElement('div');
      el.id = 'ne-mma-prompt';
      el.style.cssText =
        'position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:30;' +
        'background:rgba(15,23,42,0.94);border:1px solid #F43F5E;border-radius:12px;' +
        'padding:9px 18px;font-size:13px;color:#f8fafc;box-shadow:0 8px 24px rgba(0,0,0,0.6);';
      document.body.appendChild(el);
    }
    el.innerHTML = html;
    el.style.display = 'block';
  }

  _hidePromptBanner() {
    const el = document.getElementById('ne-mma-prompt');
    if (el) el.style.display = 'none';
  }
}

export default NeMmaFightCage;
