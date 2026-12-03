// World/SwTradeJobCampus.js — Part 1 of 2
// SW Quadrant 2nd Main Attraction: 202 Trade-Job Hub & Skill Training Campus (-158, 48)
// Royal Blue, Burnished Gold, Crisp White & Subtle Emerald D.C. Rotunda (backed off street).

import * as THREE from 'three';

export class SwTradeJobCampus {
  constructor(scene, avatarMgr, state, helpers, options = {}) {
    this.scene = scene;
    this.avatarMgr = avatarMgr;
    this.state = state;
    this.helpers = helpers;

    this.center = new THREE.Vector3(options.x ?? -158, 0, options.z ?? 48);
    this.doorPos = new THREE.Vector3(this.center.x + 15.2, 0.25, this.center.z);
    this.root = new THREE.Group();
    this.root.name = 'SwTradeJobCampus';

    this.cupolaGear = null;
    this.turbineRotor = null;
    this.holoRing = null;
    this._promptVisible = false;

    this._buildRotundaBuilding();
    this._buildForecourtPlaza();
    this._registerInteractable();
    this.scene.add(this.root);
  }

  _createFacadeLogoTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 224;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 512, 224);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(0.5, '#1e3a8a');
    grad.addColorStop(1, '#172554');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 224);

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 496, 208);
    ctx.strokeStyle = '#F8FAFC';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(18, 18, 476, 188);

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(256, 54, 21, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#10B981';
    ctx.beginPath();
    ctx.moveTo(260, 34);
    ctx.lineTo(247, 56);
    ctx.lineTo(258, 56);
    ctx.lineTo(252, 76);
    ctx.lineTo(267, 52);
    ctx.lineTo(256, 52);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '900 38px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('202 TRADE-JOB HUB', 256, 134);

    ctx.fillStyle = '#FBBF24';
    ctx.font = '800 20px "Segoe UI", Arial, sans-serif';
    ctx.fillText('CAREERS • AFK SHIFTS • SKILL TRAINING', 256, 176);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _buildRotundaBuilding() {
    const { x, z } = this.center;

    const royalBlueMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.48, metalness: 0.22 });
    const whiteMarbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.42, metalness: 0.08 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.88 });
    const emeraldAccentMat = new THREE.MeshStandardMaterial({
      color: 0x10b981, emissive: 0x059669, emissiveIntensity: 1.6, roughness: 0.25
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8, emissive: 0x1d4ed8, emissiveIntensity: 0.35,
      roughness: 0.14, metalness: 0.72, transparent: true, opacity: 0.76
    });

    const basePlinth = new THREE.Mesh(new THREE.CylinderGeometry(18.4, 19.8, 0.85, 48), whiteMarbleMat);
    basePlinth.position.set(x, 0.42, z);
    basePlinth.receiveShadow = true;
    this.root.add(basePlinth);

    const drum = new THREE.Mesh(new THREE.CylinderGeometry(16.6, 17.0, 10.6, 48), royalBlueMat);
    drum.position.set(x, 6.1, z);
    drum.castShadow = true;
    drum.receiveShadow = true;
    this.root.add(drum);

    for (const [ry, rad, h, mat] of [
      [1.05, 17.4, 0.5, whiteMarbleMat],
      [11.35, 17.7, 0.75, whiteMarbleMat],
      [11.8, 17.85, 0.25, goldMat]
    ]) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, h, 48), mat);
      band.position.set(x, ry, z);
      this.root.add(band);
    }

    const domeProfile = [
      new THREE.Vector2(17.1, 11.9),
      new THREE.Vector2(16.1, 14.3),
      new THREE.Vector2(12.8, 16.8),
      new THREE.Vector2(7.6, 18.5),
      new THREE.Vector2(3.0, 19.2),
      new THREE.Vector2(0.0, 19.4)
    ];
    const dome = new THREE.Mesh(new THREE.LatheGeometry(domeProfile, 48), whiteMarbleMat);
    dome.position.set(x, 0, z);
    dome.castShadow = true;
    this.root.add(dome);

    const cupola = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.3, 2.1, 16), royalBlueMat);
    cupola.position.set(x, 20.1, z);
    this.root.add(cupola);

    this.cupolaGear = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.22, 10, 12), goldMat);
    this.cupolaGear.rotation.x = Math.PI / 2;
    this.cupolaGear.position.set(x, 20.6, z);
    this.root.add(this.cupolaGear);

    const pilasterGeo = new THREE.CylinderGeometry(0.42, 0.48, 10.2, 16);
    for (let i = 0; i < 14; i++) {
      const theta = (i * Math.PI * 2) / 14;
      if (Math.cos(theta) > 0.72) continue;

      const pilaster = new THREE.Mesh(pilasterGeo, whiteMarbleMat);
      pilaster.position.set(x + Math.cos(theta) * 17.05, 6.15, z + Math.sin(theta) * 17.05);
      pilaster.castShadow = true;
      this.root.add(pilaster);

      const conduit = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 9.6, 8), emeraldAccentMat);
      conduit.position.set(x + Math.cos(theta) * 17.52, 6.15, z + Math.sin(theta) * 17.52);
      this.root.add(conduit);
    }

    for (const side of [-1, 1]) {
      const frontCol = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 10.4, 20), whiteMarbleMat);
      frontCol.position.set(x + 16.9, 6.15, z + side * 4.6);
      frontCol.castShadow = true;
      this.root.add(frontCol);
    }

    for (const wz of [z - 7.8, z, z + 7.8]) {
      const archFrame = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.2, 10, 24, Math.PI), goldMat);
      archFrame.rotation.y = Math.PI / 2;
      archFrame.position.set(x + 16.65, 6.4, wz);
      this.root.add(archFrame);

      const glassPane = new THREE.Mesh(new THREE.CylinderGeometry(1.78, 1.78, 0.25, 20), glassMat);
      glassPane.rotation.z = Math.PI / 2;
      glassPane.scale.set(1.3, 1.0, 1.0);
      glassPane.position.set(x + 16.58, 5.8, wz);
      this.root.add(glassPane);
    }

    const canopy = new THREE.Mesh(
      new THREE.CylinderGeometry(4.6, 5.2, 0.4, 24, 1, false, -Math.PI * 0.45, Math.PI * 0.9),
      whiteMarbleMat
    );
    canopy.position.set(x + 16.4, 4.4, z);
    this.root.add(canopy);

    const logoFrame = new THREE.Mesh(new THREE.BoxGeometry(0.38, 3.85, 8.2), goldMat);
    logoFrame.position.set(x + 17.35, 10.2, z);
    this.root.add(logoFrame);

    const logoTex = this._createFacadeLogoTexture();
    const logoFace = new THREE.Mesh(
      new THREE.PlaneGeometry(7.8, 3.45),
      new THREE.MeshStandardMaterial({
        map: logoTex,
        emissive: 0x38bdf8,
        emissiveMap: logoTex,
        emissiveIntensity: 0.35,
        roughness: 0.22
      })
    );
    logoFace.rotation.y = Math.PI / 2;
    logoFace.position.set(x + 17.56, 10.2, z);
    this.root.add(logoFace);
  }
// World/SwTradeJobCampus.js — Part 2 of 2
  _buildForecourtPlaza() {
    const { x, z } = this.center;

    const whiteWalkMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.62 });
    const royalCurbMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.55 });
    const whiteMarbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.88 });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.28, metalness: 0.88 });
    const bushMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.84 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.65 });
    const emeraldWaterMat = new THREE.MeshStandardMaterial({
      color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.75, roughness: 0.12, metalness: 0.45
    });

// --- START: SwTradeJobCampus Mitered Ribbon Walkway ---
    const walkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-122.9, 0.14, z - 2.4),
      new THREE.Vector3(-130.5, 0.16, z + 2.2),
      new THREE.Vector3(-136.5, 0.2, z - 1.8),
      new THREE.Vector3(this.doorPos.x, 0.38, z)
    ]);

    const buildMiteredPathRibbon = (curve, halfWidth, yOffset, flushX) => {
      const segs = 40;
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
        uvs.push(0, t * 8, 1, t * 8);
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

    royalCurbMat.side = THREE.DoubleSide;
    whiteWalkMat.side = THREE.DoubleSide;

    const curbMesh = new THREE.Mesh(buildMiteredPathRibbon(walkCurve, 2.62, 0.0, -122.9), royalCurbMat);
    curbMesh.receiveShadow = true;
    this.root.add(curbMesh);

    const walkMesh = new THREE.Mesh(buildMiteredPathRibbon(walkCurve, 2.35, 0.015, -122.9), whiteWalkMat);
    walkMesh.receiveShadow = true;
    this.root.add(walkMesh);

    const shrubList = [];
    for (let i = 1; i <= 14; i++) {
      const t = i / 15;
      const pt = walkCurve.getPoint(t);
      const tan = walkCurve.getTangent(t);
      const norm = new THREE.Vector3(-tan.z, 0, tan.x);
      for (const side of [-1, 1]) {
        const bx = pt.x + norm.x * side * 3.6;
        const bz = pt.z + norm.z * side * 3.6;
        if (bx > -126.2) continue;
        if (Math.hypot(bx - (-132.5), bz - (z - 6.4)) < 4.8) continue;
// --- END: SwTradeJobCampus Mitered Ribbon Walkway ---

        if (Math.hypot(bx - (-131.5), bz - (z + 6.8)) < 3.6) continue;
        if (Math.hypot(bx - (-136.5), bz - (z + 6.8)) < 3.6) continue;
        shrubList.push({ x: bx, z: bz, s: 0.72 + (i % 4) * 0.1 });
      }
    }

    const shrubGeo = new THREE.DodecahedronGeometry(0.82, 2);
    const shrubInst = new THREE.InstancedMesh(shrubGeo, bushMat, shrubList.length);
    shrubInst.castShadow = true;
    const dummy = new THREE.Object3D();
    shrubList.forEach((b, idx) => {
      dummy.position.set(b.x, 0.52 * b.s, b.z);
      dummy.scale.set(b.s * 1.15, b.s * 0.85, b.s * 1.15);
      dummy.rotation.y = idx * 0.85;
      dummy.updateMatrix();
      shrubInst.setMatrixAt(idx, dummy.matrix);
    });
    shrubInst.instanceMatrix.needsUpdate = true;
    this.root.add(shrubInst);

    for (const [bx, bz, ry] of [[-126.5, z + 5.2, 0], [-138.0, z - 5.4, Math.PI]]) {
      const bench = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.6, 12), woodMat);
      seat.rotation.z = Math.PI / 2;
      seat.position.y = 0.52;
      bench.add(seat);

      const back = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.6, 12), woodMat);
      back.rotation.z = Math.PI / 2;
      back.position.set(0, 0.92, -0.24);
      bench.add(back);

      for (const lx of [-1.05, 1.05]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.52, 8), royalCurbMat);
        leg.position.set(lx, 0.26, 0);
        bench.add(leg);
      }
      bench.position.set(bx, 0, bz);
      bench.rotation.y = ry;
      this.root.add(bench);
    }

    const fountainGroup = new THREE.Group();
    fountainGroup.position.set(-132.5, 0, z - 6.4);

    const basinProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(3.3, 0.0),
      new THREE.Vector2(3.4, 0.65),
      new THREE.Vector2(3.0, 0.65),
      new THREE.Vector2(2.9, 0.3),
      new THREE.Vector2(1.4, 0.3),
      new THREE.Vector2(1.3, 2.0),
      new THREE.Vector2(1.6, 2.2),
      new THREE.Vector2(0.0, 2.25)
    ];
    const basin = new THREE.Mesh(new THREE.LatheGeometry(basinProfile, 32), whiteMarbleMat);
    basin.castShadow = true;
    fountainGroup.add(basin);

    const waterDisc = new THREE.Mesh(new THREE.CylinderGeometry(2.95, 2.95, 0.08, 32), emeraldWaterMat);
    waterDisc.position.y = 0.52;
    fountainGroup.add(waterDisc);

    const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.52, 1.45, 16), bronzeMat);
    coat.position.set(0, 2.98, 0);
    fountainGroup.add(coat);

    const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.65, 8, 14), bronzeMat);
    chest.position.set(0, 3.85, 0);
    fountainGroup.add(chest);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 14, 12), bronzeMat);
    head.position.set(0.04, 4.52, 0);
    fountainGroup.add(head);

    const blueprintScroll = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.95, 12), goldMat);
    blueprintScroll.rotation.set(0.3, 0.2, 1.15);
    blueprintScroll.position.set(0.45, 3.92, 0.28);
    fountainGroup.add(blueprintScroll);

    this.root.add(fountainGroup);

    const turbGazebo = this._createSkillGazebo(-131.5, z + 6.8, whiteMarbleMat, goldMat);
    this.turbineRotor = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.15, 8, 10), goldMat);
    this.turbineRotor.position.set(0, 1.75, 0);
    turbGazebo.add(this.turbineRotor);
    this.root.add(turbGazebo);

    const holoGazebo = this._createSkillGazebo(-136.5, z + 6.8, whiteMarbleMat, goldMat);
    this.holoRing = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.08, 8, 28), emeraldWaterMat);
    this.holoRing.rotation.x = Math.PI / 2;
    this.holoRing.position.set(0, 1.65, 0);
    holoGazebo.add(this.holoRing);
    this.root.add(holoGazebo);
  }

  _createSkillGazebo(gx, gz, stoneMat, roofMat) {
    const g = new THREE.Group();
    g.position.set(gx, 0, gz);

    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.55, 0.85, 16), stoneMat);
    ped.position.y = 0.42;
    g.add(ped);

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 2.5, 8), stoneMat);
      post.position.set(Math.cos(a) * 1.2, 2.05, Math.sin(a) * 1.2);
      g.add(post);
    }

    const cap = new THREE.Mesh(new THREE.ConeGeometry(1.8, 1.1, 16), roofMat);
    cap.position.y = 3.85;
    g.add(cap);
    return g;
  }

  _registerInteractable() {
    window.NEIGHBORHOOD_INTERACTABLES = window.NEIGHBORHOOD_INTERACTABLES || [];
    window.NEIGHBORHOOD_INTERACTABLES.push({
      id: 'SW_TRADE_JOB_CAMPUS',
      label: '⚡ Enter 202 Trade-Job Hub & Skill Campus [E]',
      x: this.doorPos.x,
      z: this.doorPos.z,
      radius: 9.5,
      onInteract: () => this.openTradeJobHub()
    });
  }

  openTradeJobHub() {
    if (window.tradeJobs?.openJobsHub) window.tradeJobs.openJobsHub();
    else if (window.tradeJobs?.open) window.tradeJobs.open();
    else if (window.phone202?.openPhone) window.phone202.openPhone('jobs');
    else this.helpers?.addToast?.('⚡ Entering <strong>202 Trade-Job Hub & Skill Training Campus</strong>!', '#10B981');
  }

  update(timeSec) {
    if (this.cupolaGear) this.cupolaGear.rotation.z = timeSec * 0.55;
    if (this.turbineRotor) this.turbineRotor.rotation.z = timeSec * 1.6;
    if (this.holoRing) {
      this.holoRing.position.y = 1.65 + Math.sin(timeSec * 2.8) * 0.14;
      this.holoRing.rotation.z = timeSec * 0.9;
    }

    const p = this.avatarMgr?.playerRoot?.position;
    if (p && !this.state?.pausedFor2DOverlay) {
      const dist = Math.hypot(p.x - this.doorPos.x, p.z - this.doorPos.z);
      if (dist < 9.5) {
        this._promptVisible = true;
        this._showPromptBanner('⚡ Press <strong>[E]</strong> to Enter <strong>202 Trade-Job Hub & Skill Campus</strong>');
      } else if (this._promptVisible) {
        this._promptVisible = false;
        this._hidePromptBanner();
      }
    }
  }

  _showPromptBanner(html) {
    let el = document.getElementById('sw-tradejob-prompt');
    if (!el) {
      el = document.createElement('div');
      el.id = 'sw-tradejob-prompt';
      el.style.cssText =
        'position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:30;' +
        'background:rgba(15,23,42,0.94);border:1px solid #F59E0B;border-radius:12px;' +
        'padding:9px 18px;font-size:13px;color:#f8fafc;box-shadow:0 8px 24px rgba(0,0,0,0.6);';
      document.body.appendChild(el);
    }
    el.innerHTML = html;
    el.style.display = 'block';
  }

  _hidePromptBanner() {
    const el = document.getElementById('sw-tradejob-prompt');
    if (el) el.style.display = 'none';
  }
}

export default SwTradeJobCampus;
