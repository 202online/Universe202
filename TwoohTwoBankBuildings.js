// Universe202/World/TwoohTwoBankBuildings.js
// CENTER STAGE CHUCK BROWN PLAZA (0,0) + 1 CENTRAL BANK HQ (0,-46) + 4 QUADRANT BRANCHES
import * as THREE from 'three';

export const BANK_LOCATIONS = [
  {
    id: 'bank_flagship',
    name: 'Twooh Two Central Bank & Realty (HQ)',
    quad: 'CENTRAL',
    x: 0,
    z: -78,
    rotY: 0,
    isFlagship: true
  },
  {
    id: 'bank_nw',
    name: 'Twooh Two Bank & Realty • NW Branch',
    quad: 'NW',
    x: -71,
    z: 95,
    rotY: (5 * Math.PI) / 4, // Backed clear of the purple bike lane, facing NW pathway
    isFlagship: false
  },
  {
    id: 'bank_ne',
    name: 'Twooh Two Bank & Realty • NE Branch',
    quad: 'NE',
    x: 71,
    z: 95,
    rotY: (3 * Math.PI) / 4, // Backed clear of the purple bike lane, facing NE pathway
    isFlagship: false
  },
  {
    id: 'bank_sw',
    name: 'Twooh Two Bank & Realty • SW Branch',
    quad: 'SW',
    x: -71,
    z: -95,
    rotY: (7 * Math.PI) / 4, // Backed clear of the purple bike lane, facing SW pathway
    isFlagship: false
  },
  {
    id: 'bank_se',
    name: 'Twooh Two Bank & Realty • SE Branch',
    quad: 'SE',
    x: 71,
    z: -95,
    rotY: Math.PI / 4, // Backed clear of the purple bike lane, facing SE pathway
    isFlagship: false
  }
];

export class TwoohTwoBankWorld {
  constructor(scene, state, helpers) {
    this.scene = scene;
    this.state = state;
    this.h = helpers;
    this.branches = [];
    this.nearestBranch = null;
    this._buildChuckBrownCenterStage();
    this._buildAllBranches();
    this._bindEnterKey();
  }

  _makeSignTexture(title, subtitle, bgHex = '#064e3b') {
    const cvs = document.createElement('canvas');
    cvs.width = 1024;
    cvs.height = 256;
    const ctx = cvs.getContext('2d');

    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 1024, 256);

    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 14;
    ctx.strokeRect(10, 10, 1004, 236);

    ctx.fillStyle = '#FBBF24';
    ctx.font = '900 48px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, 512, 112);

    ctx.fillStyle = '#A7F3D0';
    ctx.font = '700 30px sans-serif';
    ctx.fillText(subtitle, 512, 178);

    const tex = new THREE.CanvasTexture(cvs);
    tex.needsUpdate = true;
    return tex;
  }

  _buildChuckBrownCenterStage() {
    return; // Replaced by Modern Proscenium Pavilion in World/CityOverworld.js
    if (!this.scene) return;

    const grp = new THREE.Group();

    const plazaMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
    const stageMat = new THREE.MeshStandardMaterial({ color: 0x2b0d17, roughness: 0.4, metalness: 0.25 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.25, metalness: 0.85 });
    const neonMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });

    // Circular Amphitheater Plaza Floor at (0, 0)
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(20, 20.5, 0.24, 48), plazaMat);
    floor.position.y = 0.12;
    floor.receiveShadow = true;
    grp.add(floor);

    // Outer 24K Gold Ring Trim
    const ring = new THREE.Mesh(new THREE.TorusGeometry(20, 0.28, 12, 64), goldMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.26;
    grp.add(ring);

    // Elevated Go-Go Concert Stage
    const deck = new THREE.Mesh(new THREE.BoxGeometry(14, 1.1, 8.5), stageMat);
    deck.position.set(0, 0.65, -2.5);
    deck.castShadow = true;
    deck.receiveShadow = true;
    grp.add(deck);

    // Stage Gold Front Trim + Steps
    const trim = new THREE.Mesh(new THREE.BoxGeometry(14.3, 0.22, 8.8), goldMat);
    trim.position.set(0, 1.22, -2.5);
    const steps = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.55, 1.8), stageMat);
    steps.position.set(0, 0.38, 2.4);
    grp.add(trim, steps);

    // 4 Stage Lighting Truss Pillars + Canopy Roof
    [[-6.5, -6.2], [6.5, -6.2], [-6.5, 1.2], [6.5, 1.2]].forEach(([px, pz]) => {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 6.2, 12), goldMat);
      pillar.position.set(px, 4.3, pz);
      grp.add(pillar);
    });

    const canopy = new THREE.Mesh(new THREE.BoxGeometry(14.4, 0.55, 8.8), stageMat);
    canopy.position.set(0, 7.5, -2.5);
    const canopyGlow = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.18, 0.25), neonMat);
    canopyGlow.position.set(0, 7.15, 1.8);
    grp.add(canopy, canopyGlow);

    // Go-Go Conga & Speaker Stacks on Stage
    [-5.2, 5.2].forEach((sx) => {
      const speaker = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.8, 1.4), plazaMat);
      speaker.position.set(sx, 2.6, -0.5);
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.12, 16), goldMat);
      cone.rotation.x = Math.PI / 2;
      cone.position.set(sx, 3.1, 0.22);
      grp.add(speaker, cone);
    });

    grp.position.set(0, 0, 0);
    this.scene.add(grp);
    this.centerStage = grp;
  }
  _addGardenBed(grp, x, y, z, w, d, stoneMat) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.36, d), stoneMat);
    base.position.set(x, y + 0.18, z);
    const hedge = new THREE.Mesh(
      new THREE.BoxGeometry(w - 0.28, 0.65, d - 0.28),
      new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.85 })
    );
    hedge.position.set(x, y + 0.68, z);
    grp.add(base, hedge);

    const colors = [0xf43f5e, 0xfbbf24, 0x38bdf8, 0xf97316, 0xe879f9];
    for (let i = 0; i < 6; i++) {
      const fx = x + ((i / 5) - 0.5) * (w - 0.7);
      const bloom = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.24, 0),
        new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 0.55 })
      );
      bloom.position.set(fx, y + 1.06, z);
      grp.add(bloom);
    }
  }

  _buildAllBranches() {
    if (!this.scene) return;
    const emeraldMat = new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.35, metalness: 0.25 });
    const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.1 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.22, metalness: 0.85 });
    const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.5 });
    const windowGlowMat = new THREE.MeshBasicMaterial({ color: 0xfde68a });

    for (const loc of BANK_LOCATIONS) {
      const grp = new THREE.Group();
      const w = loc.isFlagship ? 22 : 12;
      const h = loc.isFlagship ? 15 : 9.5;
      const d = loc.isFlagship ? 16 : 10;

      // Stepped Marble Courtyard Plinth & Front Steps
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 3.6, 0.8, d + 4.4), marbleMat);
      plinth.position.set(0, 0.4, 0.8);
      plinth.receiveShadow = true;
      grp.add(plinth);

      for (let s = 0; s < 3; s++) {
        const step = new THREE.Mesh(new THREE.BoxGeometry(6.8 - s * 0.4, 0.26, 0.6), marbleMat);
        step.position.set(0, 0.13 + s * 0.26, d / 2 + 2.8 - s * 0.55);
        grp.add(step);
      }

      // Main Emerald & Marble Neoclassical Bank Body
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), emeraldMat);
      body.position.y = 0.8 + h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      grp.add(body);

      // 24K Gold Crown Entablature
      const crown = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, 1.1, d + 1.2), goldMat);
      crown.position.y = 0.8 + h + 0.55;
      grp.add(crown);

      if (loc.isFlagship) {
        // DC Neoclassical Rotunda Drum & Ribbed 24K Gold Dome
        const drum = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 7.0, 4.4, 32), marbleMat);
        drum.position.y = 0.8 + h + 3.2;
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(6.5, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.5),
          goldMat
        );
        dome.position.y = 0.8 + h + 5.4;
        const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.45, 2.6, 12), goldMat);
        finial.position.y = 0.8 + h + 12.8;
        grp.add(drum, dome, finial);
      }

      // Classical White Marble Colonnade
      const colCount = loc.isFlagship ? 6 : 2;
      for (let i = 0; i < colCount; i++) {
        const offset = ((i / (colCount - 1 || 1)) - 0.5) * (w - 3.2);
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, h * 0.82, 16), marbleMat);
        col.position.set(offset, 0.8 + (h * 0.82) / 2, d / 2 + 0.65);
        col.castShadow = true;
        grp.add(col);
                 if (!loc.isFlagship) {
                 }
        // Classical Rotunda Cupola & Spinning 24K Gold "CC" (Chocolate City) Coin on Quadrant Bank Roof
        const cupola = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.9, 1.8, 24), marbleMat);
        cupola.position.set(0, 0.8 + h + 1.8, 0); grp.add(cupola);
        const domeCap = new THREE.Mesh(new THREE.SphereGeometry(2.65, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), goldMat);
        domeCap.position.set(0, 0.8 + h + 2.7, 0); grp.add(domeCap);

        const ccCanvas = document.createElement('canvas'); ccCanvas.width = 256; ccCanvas.height = 256;
        const ck = ccCanvas.getContext('2d');
        ck.fillStyle = '#F59E0B'; ck.fillRect(0, 0, 256, 256);
        ck.strokeStyle = '#78350f'; ck.lineWidth = 14;
        ck.beginPath(); ck.arc(128, 128, 112, 0, Math.PI * 2); ck.stroke();
        ck.fillStyle = '#451a03'; ck.font = '900 96px Georgia, serif';
        ck.textAlign = 'center'; ck.textBaseline = 'middle';
        ck.fillText('CC', 128, 122);
        ck.font = 'bold 20px sans-serif';
        ck.fillText('★ CHOCOLATE CITY ★', 128, 182);
        const ccTex = new THREE.CanvasTexture(ccCanvas); ccTex.colorSpace = THREE.SRGBColorSpace;
        const ccFaceMat = new THREE.MeshStandardMaterial({ map: ccTex, metalness: 0.75, roughness: 0.22 });

        const roofCoin = new THREE.Mesh(
          new THREE.CylinderGeometry(1.55, 1.55, 0.28, 32),
          [goldMat, ccFaceMat, ccFaceMat]
        );
        roofCoin.rotation.z = Math.PI / 2;
        roofCoin.position.set(0, 0.8 + h + 5.6, 0);
        grp.add(roofCoin);
        if (Array.isArray(this.animators)) this.animators.push((t) => { roofCoin.rotation.y = t * 1.4; });
      }
    

      // Tall Arched Illuminated Windows
      const winOffsets = loc.isFlagship ? [-7.2, -4.4, 4.4, 7.2] : [-3.4, 3.4];
      winOffsets.forEach((wx) => {
        const winFrame = new THREE.Mesh(new THREE.BoxGeometry(1.7, h * 0.52, 0.25), goldMat);
        winFrame.position.set(wx, 0.8 + h * 0.48, d / 2 + 0.08);
        const winPane = new THREE.Mesh(new THREE.BoxGeometry(1.3, h * 0.46, 0.3), windowGlowMat);
        winPane.position.set(wx, 0.8 + h * 0.48, d / 2 + 0.12);
        grp.add(winFrame, winPane);
      });

      // Glowing Gold Double Doors
      const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(3.8, 4.2, 0.4), goldMat);
      doorFrame.position.set(0, 2.9, d / 2 + 0.12);
      const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(3.1, 3.6, 0.46), darkTrimMat);
      doorGlass.position.set(0, 2.85, d / 2 + 0.16);
      grp.add(doorFrame, doorGlass);

      // Front Courtyard Bushes, Blooming Flowerbeds & Lantern Posts
      const bedW = loc.isFlagship ? 5.8 : 3.2;
      this._addGardenBed(grp, -(w / 2 - 2.4), 0.8, d / 2 + 1.85, bedW, 1.4, marbleMat);
      this._addGardenBed(grp, (w / 2 - 2.4), 0.8, d / 2 + 1.85, bedW, 1.4, marbleMat);

      [-3.8, 3.8].forEach((lx) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 2.8, 10), darkTrimMat);
        post.position.set(lx, 2.2, d / 2 + 2.3);
        const globe = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), windowGlowMat);
        globe.position.set(lx, 3.7, d / 2 + 2.3);
        grp.add(post, globe);
      });

      // Walk-Up ATM Kiosk beside the entrance
      const atmBox = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.3, 0.9), darkTrimMat);
      atmBox.position.set(w / 2 - 1.3, 1.95, d / 2 + 0.6);
      const atmScreen = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.75, 0.1),
        new THREE.MeshBasicMaterial({ color: 0x34d399 })
      );
      atmScreen.position.set(w / 2 - 1.3, 2.3, d / 2 + 1.08);
      grp.add(atmBox, atmScreen);

      // Illuminated Bank & Realty Banner Sign
      const tex = this._makeSignTexture(
        loc.isFlagship ? '🏦 TWOOH TWO CENTRAL BANK & REALTY' : `🏦 202 BANK • ${loc.quad} BRANCH`,
        'CHECKING • 2% SAVINGS • CREDIT • EQUAL HOUSING MORTGAGES',
        loc.isFlagship ? '#064e3b' : '#0f172a'
      );
      const signMesh = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.92, 2.3, 0.35),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      signMesh.position.set(0, 0.8 + h - 1.5, d / 2 + 0.28);
      grp.add(signMesh);

      grp.position.set(loc.x, 0, loc.z);
      grp.rotation.y = loc.rotY;
      this.scene.add(grp);

      const forwardX = Math.sin(loc.rotY);
      const forwardZ = Math.cos(loc.rotY);
      this.branches.push({
        ...loc,
        mesh: grp,
        doorX: loc.x + forwardX * (d / 2 + 3.2),
        doorZ: loc.z + forwardZ * (d / 2 + 3.2)
      });
    }
  }


  _bindEnterKey() {
    window.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'e' && this.nearestBranch && !this.state.pausedFor2DOverlay) {
        this.openBankLobby(this.nearestBranch);
      }
    });
  }

  update(playerPos) {
    if (!playerPos) return;
    let found = null;
    for (const b of this.branches) {
      const dist = Math.hypot(playerPos.x - b.doorX, playerPos.z - b.doorZ);
      if (dist <= 6.5) {
        found = b;
        break;
      }
    }
    this.nearestBranch = found;

    let promptEl = document.getElementById('u202-bank-door-prompt');
    if (found) {
      if (!promptEl) {
        promptEl = document.createElement('div');
        promptEl.id = 'u202-bank-door-prompt';
        promptEl.style.cssText = 'position:fixed; bottom:168px; left:50%; transform:translateX(-50%); z-index:96; background:rgba(6,78,59,0.95); border:2px solid #FBBF24; color:#FFFBEB; padding:8px 16px; border-radius:999px; font-size:12px; font-weight:900; box-shadow:0 8px 20px rgba(0,0,0,0.65); cursor:pointer;';
        promptEl.onclick = () => this.openBankLobby(found);
        document.body.appendChild(promptEl);
      }
      promptEl.style.display = 'block';
      promptEl.textContent = `🏦 Press [E] to Enter ${found.name}`;
    } else if (promptEl) {
      promptEl.style.display = 'none';
    }
  }

  openBankLobby(branch) {
    const Engine = window.BankingAndCreditEngine;
    const bank = Engine ? Engine.ensureBankState(this.state) : { checking: 0, savings: 0, creditScore: 620 };
    const rating = Engine ? Engine.getCreditRatingLabel(bank.creditScore) : { label: 'Fair', color: '#FBBF24' };

    this.h.openModal(`🏦 ${branch.name}`, `
      <div style="background:radial-gradient(circle at 50% 18%, #064e3b 0%, #2b0d17 78%); border:2px solid #FBBF24; border-radius:18px; padding:14px; color:#FFFBEB;">
        <div style="text-align:center; margin-bottom:12px;">
          <div style="font-size:10px; font-weight:900; letter-spacing:0.12em; color:#FBBF24;">2.5D GRAND MARBLE LOBBY &amp; REALTY DESK • ${branch.quad}</div>
          <div style="font-size:15px; font-weight:900; margin:4px 0;">Welcome to Twooh Two Central Bank</div>
          <div style="font-size:11px; color:#A7F3D0;">Credit Score: <strong style="color:${rating.color};">${bank.creditScore} (${rating.label})</strong> • Checking: <strong>$${(bank.checking || 0).toLocaleString()}</strong></div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px;">
          <div onclick="window.phone202?.openPhone('bank')" style="cursor:pointer; background:#090d16; border:1.5px solid #34D399; border-radius:14px; padding:12px; text-align:center;">
            <div style="font-size:26px; margin-bottom:4px;">💰</div>
            <div style="font-size:12px; font-weight:900; color:#34D399;">TELLER WINDOWS</div>
            <div style="font-size:10px; color:#A7F3D0; margin-top:2px;">Checking, 2%/Day Savings &amp; Cash Transfers</div>
          </div>

          <div onclick="window.phone202?.openPhone('bank_cards')" style="cursor:pointer; background:#090d16; border:1.5px solid #FBBF24; border-radius:14px; padding:12px; text-align:center;">
            <div style="font-size:26px; margin-bottom:4px;">💳</div>
            <div style="font-size:12px; font-weight:900; color:#FBBF24;">CREDIT &amp; UNDERWRITING</div>
            <div style="font-size:10px; color:#FDE68A; margin-top:2px;">5 Card Tiers, Sunday Bill Day &amp; Terms</div>
          </div>
        </div>

        <div onclick="window.residenceMgr?.openRealtyHub?.('${branch.quad}')" style="cursor:pointer; background:linear-gradient(135deg,#1e3a8a 0%,#2b0d17 100%); border:2px solid #38BDF8; border-radius:14px; padding:12px; text-align:center;">
          <div style="font-size:26px; margin-bottom:4px;">🏠</div>
          <div style="font-size:12.5px; font-weight:900; color:#38BDF8;">DISTRICT REALTY &amp; HOME MORTGAGES</div>
          <div style="font-size:10.5px; color:#BAE6FD; margin-top:2px;">Equal Housing Tiers Across NW, NE, SW &amp; SE • Cash or 25% Down Mortgage</div>
        </div>
      </div>
    `);
  }
}

window.TwoohTwoBankWorld = TwoohTwoBankWorld;
