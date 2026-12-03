// World/SwRpgHarborGateway.js — Part 1 of 2
// SW Wharf Nautical Gateway to Elemental RPG Island (Three.js r187)
// Links directly to SW Wharf & X-Games waterfront, sailing westward to RPG Island.

import * as THREE from 'three';

export class SwRpgHarborGateway {
  constructor(scene, avatarMgr, state, helpers, options = {}) {
    this.scene = scene;
    this.avatarMgr = avatarMgr;
    this.state = state;
    this.helpers = helpers;

    // Anchored on the SW Wharf waterfront facing West toward Potomac & RPG Island
    this.pierPos = new THREE.Vector3(options.x ?? -222, 0.35, options.z ?? 118);
    this.dockOffset = new THREE.Vector3(-15, 0.25, 4.2);
    this.horizonTarget = new THREE.Vector3(-415, 0.25, 124);

    this.root = new THREE.Group();
    this.root.name = 'SwRpgHarborGateway';
    this.boatGroup = null;
    this.sailMesh = null;
    this.beaconLight = null;

    this.isSailing = false;
    this.sailProgress = 0;
    this.sailDuration = 3.8;
    this._promptVisible = false;

    this._buildHarbor();
    this._buildExpeditionBoat();
    this._registerInteractable();
    this.scene.add(this.root);
  }

  _buildHarbor() {
    const { x, z } = this.pierPos;

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.82, metalness: 0.12 });
    const teakMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.68, metalness: 0.08 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.28, metalness: 0.85 });
    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0x0f766e, roughness: 0.45, metalness: 0.15, side: THREE.DoubleSide
    });
    const beaconGlowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 2.2, roughness: 0.15
    });

    // 1. Curved SW Wharf Promenade Connector Apron
    const apronGeo = new THREE.CylinderGeometry(11.5, 13, 0.7, 32);
    const apron = new THREE.Mesh(apronGeo, stoneMat);
    apron.position.set(x + 4, 0.25, z);
    apron.receiveShadow = true;
    this.root.add(apron);

    // 2. Arched Teak & Brass Boarding Jetty extending West over SW Water
    const pierCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x + 2, 0.55, z),
      new THREE.Vector3(x - 6, 0.75, z + 1.2),
      new THREE.Vector3(x - 16, 0.65, z + 2.4)
    ]);
    const deckGeo = new THREE.TubeGeometry(pierCurve, 24, 2.4, 12, false);
    deckGeo.scale(1, 0.18, 1);
    const deckMesh = new THREE.Mesh(deckGeo, teakMat);
    deckMesh.receiveShadow = true;
    deckMesh.castShadow = true;
    this.root.add(deckMesh);

    // Curved Pilings & Brass Mooring Bollards
    const pilingGeo = new THREE.CylinderGeometry(0.28, 0.34, 3.6, 14);
    const bollardGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.32, 0.0),
      new THREE.Vector2(0.22, 0.25),
      new THREE.Vector2(0.26, 0.75),
      new THREE.Vector2(0.34, 0.85),
      new THREE.Vector2(0.0, 0.92)
    ], 18);

    for (let i = 0; i <= 4; i++) {
      const pt = pierCurve.getPoint(i / 4);
      for (const side of [-2.1, 2.1]) {
        const piling = new THREE.Mesh(pilingGeo, stoneMat);
        piling.position.set(pt.x, -0.9, pt.z + side);
        this.root.add(piling);

        if (i % 2 === 0) {
          const bollard = new THREE.Mesh(bollardGeo, brassMat);
          bollard.position.set(pt.x, pt.y + 0.35, pt.z + side * 0.88);
          this.root.add(bollard);
        }
      }
    }

    // 3. Curved SW Wharf Charter Canopy Archway
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x + 4, 0.6, z - 5.2),
      new THREE.Vector3(x + 3.5, 5.4, z - 2.6),
      new THREE.Vector3(x + 3.5, 5.4, z + 2.6),
      new THREE.Vector3(x + 4, 0.6, z + 5.2)
    ]);
    const archTube = new THREE.Mesh(new THREE.TubeGeometry(archCurve, 28, 0.28, 12, false), brassMat);
    archTube.castShadow = true;
    this.root.add(archTube);

    const domeCap = new THREE.Mesh(
      new THREE.SphereGeometry(4.4, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.42),
      canopyMat
    );
    domeCap.position.set(x + 3.6, 3.1, z);
    domeCap.scale.set(0.85, 0.55, 1.25);
    this.root.add(domeCap);

    // 4. Sculpted Lathe Lighthouse Beacon on Wharf Flank
    const towerProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(2.1, 0.0),
      new THREE.Vector2(1.65, 2.5),
      new THREE.Vector2(1.25, 6.5),
      new THREE.Vector2(1.45, 7.0),
      new THREE.Vector2(1.05, 7.2),
      new THREE.Vector2(1.05, 8.6),
      new THREE.Vector2(1.35, 8.8),
      new THREE.Vector2(0.0, 10.2)
    ];
    const lighthouse = new THREE.Mesh(new THREE.LatheGeometry(towerProfile, 24), stoneMat);
    lighthouse.position.set(x + 2, 0.5, z - 8.5);
    lighthouse.castShadow = true;
    this.root.add(lighthouse);

    const lanternCore = new THREE.Mesh(new THREE.SphereGeometry(0.82, 18, 14), beaconGlowMat);
    lanternCore.position.set(x + 2, 8.35, z - 8.5);
    this.root.add(lanternCore);

    this.beaconLight = new THREE.PointLight(0x38bdf8, 2.8, 42);
    this.beaconLight.position.copy(lanternCore.position);
    this.root.add(this.beaconLight);
  }
// World/SwRpgHarborGateway.js — Part 2 of 2
  _buildExpeditionBoat() {
    this.boatGroup = new THREE.Group();
    this.boatGroup.name = 'SwRpgExpeditionBoat';
    this.boatGroup.userData.dynamic = true;

    const hullMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.45 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.8 });
    const deckMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.65, metalness: 0.05 });
    const sailMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc, emissive: 0x0ea5e9, emissiveIntensity: 0.18,
      roughness: 0.55, side: THREE.DoubleSide
    });

    // 1. Curved Sleek Hull via LatheGeometry
    const hullProfile = [
      new THREE.Vector2(0.0, -1.6),
      new THREE.Vector2(1.4, -1.3),
      new THREE.Vector2(2.3, -0.4),
      new THREE.Vector2(2.55, 0.45),
      new THREE.Vector2(2.35, 0.65),
      new THREE.Vector2(0.0, 0.65)
    ];
    const hullGeo = new THREE.LatheGeometry(hullProfile, 28);
    hullGeo.scale(2.35, 1.0, 0.95);
    const hull = new THREE.Mesh(hullGeo, hullMat);
    hull.castShadow = true;
    this.boatGroup.add(hull);

    // Gold Rub-Rail Trim Ring
    const railGeo = new THREE.TorusGeometry(2.42, 0.1, 10, 36);
    railGeo.rotateX(Math.PI / 2);
    railGeo.scale(2.35, 1.0, 0.95);
    const rail = new THREE.Mesh(railGeo, trimMat);
    rail.position.y = 0.58;
    this.boatGroup.add(rail);

    // 2. Curved Teak Cabin Dome (aft on East side)
    const cabin = new THREE.Mesh(
      new THREE.SphereGeometry(1.75, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.5),
      deckMat
    );
    cabin.scale.set(1.65, 0.72, 0.88);
    cabin.position.set(1.1, 0.55, 0);
    this.boatGroup.add(cabin);

    // 3. Tapered Mainmast & Billowing Westbound Sail
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.18, 8.2, 14), trimMat);
    mast.position.set(-1.1, 4.4, 0);
    this.boatGroup.add(mast);

    const sailGeo = new THREE.PlaneGeometry(3.8, 5.4, 12, 12);
    const pos = sailGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const u = (pos.getX(i) + 1.9) / 3.8;
      const v = (pos.getY(i) + 2.7) / 5.4;
      const billow = -Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * 0.85;
      pos.setZ(i, billow);
    }
    sailGeo.computeVertexNormals();
    sailGeo.rotateY(Math.PI / 2);
    this.sailMesh = new THREE.Mesh(sailGeo, sailMat);
    this.sailMesh.position.set(-1.35, 4.7, 0);
    this.boatGroup.add(this.sailMesh);

    this.boatGroup.position.copy(this.pierPos).add(this.dockOffset);
    this.root.add(this.boatGroup);
  }

  _registerInteractable() {
    window.NEIGHBORHOOD_INTERACTABLES = window.NEIGHBORHOOD_INTERACTABLES || [];
    window.NEIGHBORHOOD_INTERACTABLES.push({
      id: 'SW_RPG_HARBOR_GATEWAY',
      label: '⛵ Board SW Wharf Ferry to RPG Island [E]',
      x: this.pierPos.x - 8,
      z: this.pierPos.z + 1.5,
      radius: 9.5,
      onInteract: () => this.startExpeditionVoyage()
    });
  }

  startExpeditionVoyage() {
    if (this.isSailing) return;
    this.isSailing = true;
    this.sailProgress = 0;

    if (this.state) this.state.pausedFor2DOverlay = true;
    this.helpers?.addToast?.(
      '⛵ Departing <strong>SW Wharf</strong> across the Potomac toward <strong>Elemental RPG Island</strong>!',
      '#38BDF8'
    );
  }

  _launch25DRpgIsland() {
    this.isSailing = false;
    this.sailProgress = 0;
    this.boatGroup.position.copy(this.pierPos).add(this.dockOffset);
    this.boatGroup.rotation.set(0, 0, 0);

    if (window.rpgIsland?.openRpgIsland) {
      window.rpgIsland.openRpgIsland();
    } else if (window.rpgIsland?.open) {
      window.rpgIsland.open();
    } else {
      if (this.state) this.state.pausedFor2DOverlay = false;
      this.helpers?.addToast?.('🏝️ Arrived at Elemental RPG Island!', '#10B981');
    }
  }

  update(timeSec, dt, camera) {
    if (!this.boatGroup) return;

    const bobY = Math.sin(timeSec * 2.4) * 0.14;
    const rollZ = Math.cos(timeSec * 1.9) * 0.035;

    if (this.beaconLight) {
      this.beaconLight.intensity = 2.2 + Math.sin(timeSec * 3.5) * 0.9;
    }

    if (!this.isSailing) {
      this.boatGroup.position.y = this.dockOffset.y + bobY;
      this.boatGroup.rotation.z = rollZ;

      const p = this.avatarMgr?.playerRoot?.position;
      if (p && !this.state?.pausedFor2DOverlay) {
        const dist = Math.hypot(p.x - (this.pierPos.x - 8), p.z - (this.pierPos.z + 1.5));
        if (dist < 9.5) {
          this._promptVisible = true;
          this._showPromptBanner('⛵ Press <strong>[E]</strong> at SW Wharf to Sail to <strong>Elemental RPG Island (2.5D)</strong>');
        } else if (this._promptVisible) {
          this._promptVisible = false;
          this._hidePromptBanner();
        }
      }
      return;
    }

    this._hidePromptBanner();
    this.sailProgress = Math.min(1, this.sailProgress + dt / this.sailDuration);
    const ease = this.sailProgress * this.sailProgress * (3 - 2 * this.sailProgress);

    const startPos = this.pierPos.clone().add(this.dockOffset);
    this.boatGroup.position.lerpVectors(startPos, this.horizonTarget, ease);
    this.boatGroup.position.y = 0.35 + bobY * 1.4;
    this.boatGroup.rotation.y = 0.04;
    this.boatGroup.rotation.z = rollZ * 1.5;

    const pRoot = this.avatarMgr?.playerRoot;
    if (pRoot) {
      pRoot.position.set(this.boatGroup.position.x + 0.5, this.boatGroup.position.y + 0.72, this.boatGroup.position.z);
      pRoot.rotation.y = -Math.PI / 2;
    }
    if (camera) {
      camera.position.lerp(
        new THREE.Vector3(this.boatGroup.position.x + 16, this.boatGroup.position.y + 8.5, this.boatGroup.position.z + 14),
        0.12
      );
      camera.lookAt(this.boatGroup.position.x - 6, this.boatGroup.position.y + 2, this.boatGroup.position.z);
    }

    if (this.sailProgress >= 1) {
      this._launch25DRpgIsland();
    }
  }

  _showPromptBanner(html) {
    let el = document.getElementById('sw-harbor-prompt');
    if (!el) {
      el = document.createElement('div');
      el.id = 'sw-harbor-prompt';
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
    const el = document.getElementById('sw-harbor-prompt');
    if (el) el.style.display = 'none';
  }
}

export default SwRpgHarborGateway;
