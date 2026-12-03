// World/SeLibrary202Pavilion.js — Part 1 of 2
// SE Quadrant 2nd Main Attraction: Library 202 & 202X Equities Hub (158, 48)
// Backed off street with unobstructed front portico, marquee logo & twin reflecting pools.

import * as THREE from 'three';

export class SeLibrary202Pavilion {
  constructor(scene, avatarMgr, state, helpers, options = {}) {
    this.scene = scene;
    this.avatarMgr = avatarMgr;
    this.state = state;
    this.helpers = helpers;

    this.center = new THREE.Vector3(options.x ?? 158, 0, options.z ?? 48);
    this.doorPos = new THREE.Vector3(this.center.x - 15.2, 0.25, this.center.z);
    this.root = new THREE.Group();
    this.root.name = 'SeLibrary202Pavilion';

    this.tickerTex = null;
    this.astrolabeRing = null;
    this._promptVisible = false;

    this._relocateLegacyPlazaLibrary();
    this._buildMarbleRotunda();
    this._buildReflectingForecourt();
    this._registerInteractable();
    this.scene.add(this.root);
  }

  _relocateLegacyPlazaLibrary() {
    const wp = new THREE.Vector3();
    this.scene.traverse((obj) => {
      if (obj === this.root || this.root.getObjectById(obj.id)) return;
      const nameMatch = /library/i.test(obj.name || '');
      obj.getWorldPosition(wp);
      const nearOldPlaza = Math.hypot(wp.x - (-46), wp.z - (-78)) < 18 && (wp.x !== 0 || wp.z !== 0);
      if (nameMatch || nearOldPlaza) {
        obj.visible = false;
        obj.traverse((child) => { child.visible = false; });
      }
    });

    const lists = [window.NEIGHBORHOOD_INTERACTABLES, window.DISTRICT_3D_PORTALS, window.phone202?.landmarks];
    for (const arr of lists) {
      if (!Array.isArray(arr)) continue;
      for (const item of arr) {
        if (!item || item.id === 'SE_LIBRARY_202_PAVILION') continue;
        const isLib = /library/i.test(item.id || '') || /library/i.test(item.name || '');
        const isOldCoords = typeof item.x === 'number' && Math.hypot(item.x - (-46), item.z - (-78)) < 18;
        if (isLib || isOldCoords) {
          item.x = this.doorPos.x;
          item.z = this.doorPos.z;
          if ('doorX' in item) item.doorX = this.doorPos.x;
          if ('doorZ' in item) item.doorZ = this.doorPos.z;
          if ('quadrant' in item) item.quadrant = 'SE';
          if ('district' in item) item.district = 'SE (Southside)';
        }
      }
    }
  }

  _createFacadeLogoTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 224;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 512, 224);
    grad.addColorStop(0, '#090d16');
    grad.addColorStop(0.5, '#0f172a');
    grad.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 224);

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 496, 208);
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(18, 18, 476, 188);

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(216, 66);
    ctx.quadraticCurveTo(236, 54, 256, 68);
    ctx.quadraticCurveTo(276, 54, 296, 66);
    ctx.stroke();

    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(226, 48);
    ctx.lineTo(244, 40);
    ctx.lineTo(260, 44);
    ctx.lineTo(286, 28);
    ctx.stroke();

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '900 42px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LIBRARY 202', 256, 136);

    ctx.fillStyle = '#F59E0B';
    ctx.font = '800 20px "Segoe UI", Arial, sans-serif';
    ctx.fillText('ARCHIVE • 202X EQUITIES • ZIMU', 256, 178);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _createTickerTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, 1024, 64);

    ctx.font = 'bold 26px monospace';
    ctx.fillStyle = '#10B981';
    ctx.fillText('202X +4.8%  ▲  POTOMAC TECH +2.4%  ▲  CHROMA +6.1%  ▲  ARCHIVE OPEN  ▲  ZIMU MAJOR #1  ▲', 18, 42);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _buildMarbleRotunda() {
    const { x, z } = this.center;

    const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.42, metalness: 0.08 });
    const travertineMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.58, metalness: 0.06 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.88 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9, roughness: 0.1, metalness: 0.82, transparent: true, opacity: 0.65
    });

    const basePlinth = new THREE.Mesh(new THREE.CylinderGeometry(18.6, 20.2, 0.85, 48), travertineMat);
    basePlinth.position.set(x, 0.42, z);
    basePlinth.receiveShadow = true;
    this.root.add(basePlinth);

    const glassDrum = new THREE.Mesh(new THREE.CylinderGeometry(16.2, 16.2, 10.6, 48), glassMat);
    glassDrum.position.set(x, 6.1, z);
    this.root.add(glassDrum);

    const colGeo = new THREE.CylinderGeometry(0.45, 0.52, 10.4, 18);
    for (let i = 0; i < 16; i++) {
      const theta = (i * Math.PI * 2) / 16;
      if (Math.cos(theta) < -0.72) continue;
      const col = new THREE.Mesh(colGeo, marbleMat);
      col.position.set(x + Math.cos(theta) * 17.35, 6.05, z + Math.sin(theta) * 17.35);
      col.castShadow = true;
      this.root.add(col);
    }

    for (const side of [-1, 1]) {
      const portalCol = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 10.4, 20), marbleMat);
      portalCol.position.set(x - 17.1, 6.05, z + side * 4.8);
      portalCol.castShadow = true;
      this.root.add(portalCol);
    }

    const entablature = new THREE.Mesh(new THREE.CylinderGeometry(18.1, 17.9, 1.15, 48), marbleMat);
    entablature.position.set(x, 11.75, z);
    entablature.castShadow = true;
    this.root.add(entablature);

    const domeProfile = [
      new THREE.Vector2(17.4, 12.3),
      new THREE.Vector2(16.2, 14.5),
      new THREE.Vector2(12.8, 17.0),
      new THREE.Vector2(7.5, 18.7),
      new THREE.Vector2(2.6, 19.4),
      new THREE.Vector2(0.0, 19.6)
    ];
    const dome = new THREE.Mesh(new THREE.LatheGeometry(domeProfile, 48), marbleMat);
    dome.position.set(x, 0, z);
    dome.castShadow = true;
    this.root.add(dome);

    const goldRing = new THREE.Mesh(new THREE.TorusGeometry(17.9, 0.18, 10, 48), goldMat);
    goldRing.rotation.x = Math.PI / 2;
    goldRing.position.set(x, 12.35, z);
    this.root.add(goldRing);

    this.tickerTex = this._createTickerTexture();
    const tickerBand = new THREE.Mesh(
      new THREE.CylinderGeometry(18.25, 18.25, 0.85, 36, 1, true, Math.PI * 0.68, Math.PI * 0.64),
      new THREE.MeshStandardMaterial({
        map: this.tickerTex,
        emissive: 0x10b981,
        emissiveMap: this.tickerTex,
        emissiveIntensity: 0.75,
        side: THREE.DoubleSide
      })
    );
    tickerBand.rotation.y = Math.PI;
    tickerBand.position.set(x, 5.4, z);
    this.root.add(tickerBand);

    const logoFrame = new THREE.Mesh(new THREE.BoxGeometry(0.38, 3.85, 8.2), goldMat);
    logoFrame.position.set(x - 17.65, 10.4, z);
    this.root.add(logoFrame);

    const logoTex = this._createFacadeLogoTexture();
    const logoFace = new THREE.Mesh(
      new THREE.PlaneGeometry(7.8, 3.45),
      new THREE.MeshStandardMaterial({
        map: logoTex,
        emissive: 0x38bdf8,
        emissiveMap: logoTex,
        emissiveIntensity: 0.4,
        roughness: 0.22
      })
    );
    logoFace.rotation.y = -Math.PI / 2;
    logoFace.position.set(x - 17.86, 10.4, z);
    this.root.add(logoFace);
  }
// World/SeLibrary202Pavilion.js — Part 2 of 2
  _buildReflectingForecourt() {
    const { x, z } = this.center;

    const travertineMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55 });
    const slateMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 });
    const poolWaterMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7, emissive: 0x0369a1, emissiveIntensity: 0.45, roughness: 0.08, metalness: 0.65
    });
    const topiaryMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.82 });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.28, metalness: 0.88 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.9 });

// --- START: SeLibrary202Pavilion Mitered Ribbon Walkway ---
    const walkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(122.9, 0.14, z + 2.2),
      new THREE.Vector3(130.5, 0.16, z - 2.0),
      new THREE.Vector3(136.5, 0.2, z + 1.6),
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

    slateMat.side = THREE.DoubleSide;
    travertineMat.side = THREE.DoubleSide;

    const curbMesh = new THREE.Mesh(buildMiteredPathRibbon(walkCurve, 2.62, 0.0, 122.9), slateMat);
    curbMesh.receiveShadow = true;
    this.root.add(curbMesh);

    const walkMesh = new THREE.Mesh(buildMiteredPathRibbon(walkCurve, 2.35, 0.015, 122.9), travertineMat);
    walkMesh.receiveShadow = true;
    this.root.add(walkMesh);

    for (const side of [-1, 1]) {
      const poolGroup = new THREE.Group();
      const rim = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.26, 10, 36), travertineMat);
      rim.rotation.x = Math.PI / 2;
      rim.scale.set(1.6, 0.7, 1.0);
      rim.position.y = 0.26;
      poolGroup.add(rim);

      const water = new THREE.Mesh(new THREE.CylinderGeometry(3.15, 3.15, 0.12, 36), poolWaterMat);
      water.scale.set(1.6, 1.0, 0.7);
      water.position.y = 0.22;
      poolGroup.add(water);

      poolGroup.position.set(132.5, 0, z + side * 7.6);
      this.root.add(poolGroup);
    }

    const bushCoords = [];
    for (let i = 1; i <= 12; i++) {
      const t = i / 13;
      const pt = walkCurve.getPoint(t);
      const tan = walkCurve.getTangent(t);
      const norm = new THREE.Vector3(-tan.z, 0, tan.x);
      for (const side of [-1, 1]) {
        const bx = pt.x + norm.x * side * 3.5;
        const bz = pt.z + norm.z * side * 3.5;
        if (bx < 126.2) continue;
        if (Math.hypot(bx - 137.5, bz - (z - 5.2)) < 3.6) continue;
// --- END: SeLibrary202Pavilion Mitered Ribbon Walkway ---

        if (Math.hypot(bx - 132.5, bz - (z - 7.6)) < 4.5) continue;
        if (Math.hypot(bx - 132.5, bz - (z + 7.6)) < 4.5) continue;
        bushCoords.push({ x: bx, z: bz, s: 0.72 + (i % 4) * 0.1 });
      }
    }

    const bushGeo = new THREE.DodecahedronGeometry(0.8, 2);
    const bushInst = new THREE.InstancedMesh(bushGeo, topiaryMat, bushCoords.length);
    bushInst.castShadow = true;
    const dummy = new THREE.Object3D();
    bushCoords.forEach((b, idx) => {
      dummy.position.set(b.x, 0.5 * b.s, b.z);
      dummy.scale.set(b.s * 1.15, b.s * 0.85, b.s * 1.15);
      dummy.rotation.y = idx * 0.8;
      dummy.updateMatrix();
      bushInst.setMatrixAt(idx, dummy.matrix);
    });
    bushInst.instanceMatrix.needsUpdate = true;
    this.root.add(bushInst);

    for (const [bx, bz, ry] of [[126.5, z - 4.8, 0], [137.5, z + 5.2, Math.PI]]) {
      const bench = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.6, 12), travertineMat);
      seat.rotation.z = Math.PI / 2;
      seat.position.y = 0.52;
      bench.add(seat);

      const back = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.6, 12), travertineMat);
      back.rotation.z = Math.PI / 2;
      back.position.set(0, 0.92, -0.24);
      bench.add(back);

      for (const lx of [-1.05, 1.05]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.52, 8), slateMat);
        leg.position.set(lx, 0.26, 0);
        bench.add(leg);
      }
      bench.position.set(bx, 0, bz);
      bench.rotation.y = ry;
      this.root.add(bench);
    }

    const statueGroup = new THREE.Group();
    statueGroup.position.set(137.5, 0, z - 5.2);

    const pedProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(2.1, 0.0),
      new THREE.Vector2(1.9, 0.45),
      new THREE.Vector2(1.5, 0.65),
      new THREE.Vector2(1.35, 1.9),
      new THREE.Vector2(1.6, 2.1),
      new THREE.Vector2(0.0, 2.15)
    ];
    const ped = new THREE.Mesh(new THREE.LatheGeometry(pedProfile, 28), travertineMat);
    ped.castShadow = true;
    statueGroup.add(ped);

    const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.58, 1.55, 16), bronzeMat);
    robe.position.set(0, 2.92, 0);
    statueGroup.add(robe);

    const shoulders = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.6, 8, 14), bronzeMat);
    shoulders.position.set(0, 3.8, 0);
    statueGroup.add(shoulders);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 14, 12), bronzeMat);
    head.position.set(-0.04, 4.45, 0);
    statueGroup.add(head);

    this.astrolabeRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.045, 8, 24), goldMat);
    this.astrolabeRing.position.set(-0.55, 3.92, 0.25);
    statueGroup.add(this.astrolabeRing);

    this.root.add(statueGroup);
  }

  _registerInteractable() {
    window.NEIGHBORHOOD_INTERACTABLES = window.NEIGHBORHOOD_INTERACTABLES || [];
    window.NEIGHBORHOOD_INTERACTABLES.push({
      id: 'SE_LIBRARY_202_PAVILION',
      label: '📚 Enter Library 202 & 202X Equities Hub [E]',
      x: this.doorPos.x,
      z: this.doorPos.z,
      radius: 9.5,
      onInteract: () => this.openLibrary()
    });
  }

  openLibrary() {
    if (window.openLibraryHub) window.openLibraryHub();
    else if (window.library202?.open) window.library202.open();
    else this.helpers?.addToast?.('📚 Entering <strong>Library 202 & 202X Equities Hub</strong>!', '#F59E0B');
  }

  update(timeSec, dt = 0.016) {
    if (this.tickerTex) this.tickerTex.offset.x = (this.tickerTex.offset.x + dt * 0.08) % 1;
    if (this.astrolabeRing) {
      this.astrolabeRing.rotation.y = timeSec * 0.9;
      this.astrolabeRing.rotation.x = Math.sin(timeSec * 0.6) * 0.4;
    }

    const p = this.avatarMgr?.playerRoot?.position;
    if (p && !this.state?.pausedFor2DOverlay) {
      const dist = Math.hypot(p.x - this.doorPos.x, p.z - this.doorPos.z);
      if (dist < 9.5) {
        this._promptVisible = true;
        this._showPromptBanner('📚 Press <strong>[E]</strong> to Enter <strong>Library 202 & 202X Equities Hub</strong>');
      } else if (this._promptVisible) {
        this._promptVisible = false;
        this._hidePromptBanner();
      }
    }
  }

  _showPromptBanner(html) {
    let el = document.getElementById('se-library-prompt');
    if (!el) {
      el = document.createElement('div');
      el.id = 'se-library-prompt';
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
    const el = document.getElementById('se-library-prompt');
    if (el) el.style.display = 'none';
  }
}

export default SeLibrary202Pavilion;
