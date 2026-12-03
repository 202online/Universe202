/**
 * ============================================================================
 * UNIVERSE #202 — PLAYER/AVATARMANAGER.JS (STAGE 0 & STAGE 2 LOCKED)
 * ============================================================================
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const AVATAR_CATALOG = {
  bases: [
    { id: 'base_runner_m', name: 'District Runner M1', path: './Assets/Avatars/Base/runner_male.glb' },
    { id: 'base_runner_f', name: 'District Runner F1', path: './Assets/Avatars/Base/runner_female.glb' }
  ],
  wardrobe: {
    Tops: [
      { id: 'top_202_windbreaker', name: 'Universe #202 Windbreaker', path: './Assets/Avatars/Wardrobe/Tops/202_windbreaker.glb', color: '#141B29' },
      { id: 'top_cherry_bomber', name: 'Cherry Blossom Varsity Bomber', path: './Assets/Avatars/Wardrobe/Tops/cherry_bomber.glb', color: '#FFB7C5' }
    ],
    Bottoms: [
      { id: 'bot_cargo_stealth', name: '202 Tactical Cargos', path: './Assets/Avatars/Wardrobe/Bottoms/tactical_cargos.glb', color: '#1F2633' },
      { id: 'bot_neodeco_track', name: 'Neo-Deco Track Pants', path: './Assets/Avatars/Wardrobe/Bottoms/neodeco_track.glb', color: '#00E5FF' }
    ],
    Footwear: [
      { id: 'shoe_202_kicks', name: '202 Kicks Flagship High-Tops', path: './Assets/Avatars/Wardrobe/Footwear/202_kicks.glb', color: '#FFD76E' }
    ],
    Accessories: [
      { id: 'acc_ice_chrono', name: '202 Ice Vault Diamond Chrono', path: './Assets/Avatars/Wardrobe/Accessories/ice_chrono.glb', color: '#00E5FF' }
    ]
  }
};

export const CUTSCENE_TEMPLATES = [
  { id: 'TRAVEL_SHORT', label: 'Neighborhood Metro Hop', durationMs: 1500 },
  { id: 'TRAVEL_MID', label: 'Cross-Quadrant 202 Ride', durationMs: 3000 },
  { id: 'TRAVEL_LONG', label: 'Potomac Express Ferry Crossing', durationMs: 4500 },
  { id: 'THEATER_TWO', label: 'Theater Two 5-Week Series Cameo', durationMs: 3500 },
  { id: 'RUNWAY_WALK', label: 'Chuck Brown Plaza Runway Spotlight', durationMs: 4000 },
  { id: 'PACK_RIP_GRAIL', label: '#1/1 Crown of the Twooh Two Pack-Rip', durationMs: 4000 },
  { id: 'SUPER_DOME_INTRO', label: 'The 202 Super Dome Tunnel Walkout', durationMs: 3000 },
  { id: 'SPORTS_TROPHY', label: 'Mega Sports Complex Champion Lift', durationMs: 3000 },
  { id: 'XGAMES_PODIUM', label: 'X Games & Snow Dome Gold Medal', durationMs: 3000 },
  { id: 'GRIDLOCK_WIN', label: 'Gridlock Demolition Last Car Standing', durationMs: 3000 },
  { id: 'HOME_PURCHASE', label: 'Residence Keys Handover', durationMs: 2500 },
  { id: 'CORONATION', label: 'Monthly 1/1 Grand Vault Coronation', durationMs: 4500 }
];

export class AvatarManager {
  constructor(scene, camera, gameState, stage4System) {
    this.scene = scene;
    this.camera = camera;
    this.state = gameState;
    this.sys = stage4System;
    this.loader = new GLTFLoader();

    this.playerRoot = new THREE.Group();
        this.playerRoot.scale.setScalar(0.82);
    this.playerRoot.position.set(0, 0.25, -4);
    this.scene.add(this.playerRoot);

    this.avatarModel = null;
    this.equipped = {
      base: 'base_runner_m',
      Tops: 'top_202_windbreaker',
      Bottoms: 'bot_cargo_stealth',
      Footwear: 'shoe_202_kicks',
      Accessories: 'acc_ice_chrono'
    };

    this.isShowcaseZoom = false;
    this.showcaseYaw = 0;

    this.adSettings = this.state.adSettings || {
      masterRealAdsEnabled: false,
      travelCutscenes: false,
      theaterTwo: false,
      fishing: false,
      crateRerolls: false,
      rewardedAdStacksToday: 0
    };
    this.state.adSettings = this.adSettings;

    this._buildStyledFallbackAvatar();
    this.loadBaseAvatar(this.equipped.base);
    this._injectSettingsAndWardrobeModal();
  }

  _buildStyledFallbackAvatar() {
    if (this.avatarModel) this.playerRoot.remove(this.avatarModel);
    const rig = new THREE.Group();

    const torso = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.48, 0.85, 6, 12),
      new THREE.MeshStandardMaterial({ color: '#141B29', roughness: 0.4 })
    );
    torso.position.y = 1.45;
    torso.castShadow = true;
    rig.add(torso);

    const legs = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.34, 0.9, 12),
      new THREE.MeshStandardMaterial({ color: '#1F2633', roughness: 0.6 })
    );
    legs.position.y = 0.65;
    legs.castShadow = true;
    rig.add(legs);

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 16, 16),
      new THREE.MeshStandardMaterial({ color: '#6E4730', roughness: 0.5 })
    );
    head.position.y = 2.25;
    head.castShadow = true;
    rig.add(head);

    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.16, 0.25),
      new THREE.MeshStandardMaterial({ color: '#00E5FF', emissive: '#00E5FF', emissiveIntensity: 0.75 })
    );
    visor.position.set(0, 2.27, 0.28);
    rig.add(visor);

    const kicks = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.22, 0.55),
      new THREE.MeshStandardMaterial({ color: '#FFD76E', roughness: 0.3, metalness: 0.4 })
    );
    kicks.position.set(0, 0.12, 0.08);
    rig.add(kicks);

    this.avatarModel = rig;
    this.playerRoot.add(rig);
  }

  loadBaseAvatar(baseId) {
    const spec = AVATAR_CATALOG.bases.find(b => b.id === baseId) || AVATAR_CATALOG.bases[0];
    this.equipped.base = spec.id;

    this.loader.load(
      spec.path,
      (gltf) => {
        if (this.avatarModel) this.playerRoot.remove(this.avatarModel);
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        box.getSize(size);
        model.scale.setScalar(2.4 / (Math.max(size.x, size.y, size.z) || 1));
        model.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
        this.avatarModel = model;
        this.playerRoot.add(model);
      },
      undefined,
      () => {}
    );
  }

  equipWardrobeItem(category, itemId) {
    const item = (AVATAR_CATALOG.wardrobe[category] || []).find(i => i.id === itemId);
    if (!item) return;
    this.equipped[category] = item.id;

    if (this.avatarModel && this.avatarModel.children && item.color) {
      if (category === 'Tops' && this.avatarModel.children[0]?.material) {
        this.avatarModel.children[0].material.color.set(item.color);
      }
      if (category === 'Bottoms' && this.avatarModel.children[1]?.material) {
        this.avatarModel.children[1].material.color.set(item.color);
      }
    }
    this.sys?.toast(`Equipped ${item.name}!`);
  }

  toggleShowcaseZoom(forceState = null) {
    this.isShowcaseZoom = forceState !== null ? forceState : !this.isShowcaseZoom;
    this.showcaseYaw = this.playerRoot.rotation.y;
    this.sys?.toast(this.isShowcaseZoom
      ? 'Showcase Zoom Active (Press A/D to spin avatar 360°)'
      : 'Returned to 2.5D Overworld Camera');
    return this.isShowcaseZoom;
  }

  updateCamera(dt, keys = {}) {
    const p = this.playerRoot.position;
    if (this.isShowcaseZoom) {
      if (keys['a'] || keys['arrowleft']) this.showcaseYaw -= 2.2 * dt;
      if (keys['d'] || keys['arrowright']) this.showcaseYaw += 2.2 * dt;
      this.playerRoot.rotation.y = this.showcaseYaw;

      const closeCam = new THREE.Vector3(p.x, p.y + 1.55, p.z + 3.4);
      this.camera.position.lerp(closeCam, 0.16);
      this.camera.lookAt(p.x, p.y + 1.35, p.z);
    } else {
      const followCam = new THREE.Vector3(p.x, 34, p.z - 38);
      this.camera.position.lerp(followCam, 0.14);
      this.camera.lookAt(p.x, 0.5, p.z + 10);
    }
  }
  playLiveClonedCutscene(templateId, onComplete = null) {
    const tpl = CUTSCENE_TEMPLATES.find(c => c.id === templateId) || CUTSCENE_TEMPLATES[0];
    const clonedAvatar = this.avatarModel.clone();

    let overlay = document.getElementById('u202-cutscene-banner');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'u202-cutscene-banner';
      overlay.style.cssText = `
        position: fixed; inset: 0; z-index: 10015; display: flex; flex-direction: column;
        justify-content: space-between; align-items: center; padding: 36px 24px;
        background: linear-gradient(180deg, rgba(11,15,25,0.92) 0%, rgba(11,15,25,0.35) 50%, rgba(11,15,25,0.94) 100%);
        color: #FFF1DC;
      `;
      document.body.appendChild(overlay);
    }

    const adNote = (this.adSettings.masterRealAdsEnabled && this.adSettings.travelCutscenes)
      ? 'Sponsored Reel Enabled'
      : `In-Universe Promo • Live Player Spotlight: ${this.state.playerName}`;

    overlay.innerHTML = `
      <div style="text-align:center;">
        <div style="color:#00E5FF;font-size:12px;font-weight:800;letter-spacing:2px;">UNIVERSE #202 LIVE-CLONED CUTSCENE (${(tpl.durationMs / 1000).toFixed(1)}s)</div>
        <h2 style="color:#FFD76E;margin-top:6px;">${tpl.label}</h2>
      </div>
      <div style="padding:10px 18px;border:1px solid rgba(255,215,110,0.45);border-radius:999px;background:rgba(12,16,26,0.85);font-size:12px;">
        ${adNote} • Cloned Rig Parts: ${clonedAvatar.children.length}
      </div>
    `;
    overlay.style.display = 'flex';

    const prevZoom = this.isShowcaseZoom;
    this.isShowcaseZoom = true;

    setTimeout(() => {
      overlay.style.display = 'none';
      this.isShowcaseZoom = prevZoom;
      if (typeof onComplete === 'function') onComplete();
    }, tpl.durationMs);
  }

  watchOptionalRewardedAdForLuck() {
    if (!this.adSettings.masterRealAdsEnabled) {
      return { ok: false, msg: 'Enable Master Real-Ad Toggle in Settings first (OFF by default).' };
    }
    if (this.adSettings.rewardedAdStacksToday >= 4) {
      return { ok: false, msg: 'Max 4 Rewarded Ad Luck boosts (+4% for 20m) active!' };
    }
    this.adSettings.rewardedAdStacksToday += 1;
    const stackBonus = this.adSettings.rewardedAdStacksToday;
    const totalLuck = this.sys.applyTemporaryLuckBuff('Rewarded Ad Boost', stackBonus, 20);
    return {
      ok: true,
      msg: `Ad Watched (${stackBonus}/4)! +${stackBonus}% Luck for 20m (Global Cap: +${totalLuck}% / +15%).`
    };
  }

  _injectSettingsAndWardrobeModal() {
    const topBar = document.querySelector('#top-status-bar .hud-pill-group:last-child');
    if (!topBar || document.getElementById('btn-avatar-studio')) return;

    const btnZoom = document.createElement('button');
    btnZoom.className = 'top-btn';
    btnZoom.textContent = '🔍 Showcase Zoom';
    btnZoom.onclick = () => this.toggleShowcaseZoom();

    const btnStudio = document.createElement('button');
    btnStudio.id = 'btn-avatar-studio';
    btnStudio.className = 'top-btn';
    btnStudio.textContent = '👕 Wardrobe & Ads';
    btnStudio.onclick = () => this.openWardrobeAndSettings();

    topBar.appendChild(btnZoom);
    topBar.appendChild(btnStudio);
  }

  openWardrobeAndSettings() {
    const modal = document.getElementById('u202-modal');
    if (!modal) return;

    this.state.pausedFor2DOverlay = true;
    document.getElementById('u202-modal-title').textContent = '👕 AVATAR WARDROBE, CUTSCENES & GRANULAR AD SETTINGS';
    document.getElementById('u202-modal-stats').innerHTML = `Active Luck: <span class="badge-cyan">+${this.sys.getEffectiveGlobalLuck()}% / +15% Cap</span>`;
    modal.style.display = 'flex';

    const bodyEl = document.getElementById('u202-modal-body');
    bodyEl.innerHTML = `
      <div class="u202-grid">
        <div class="u202-card">
          <div class="u202-gold">WARDROBE QUICK-SWAP</div>
          ${Object.entries(AVATAR_CATALOG.wardrobe).map(([cat, items]) => `
            <div style="margin-top:6px;">
              <div style="font-size:11px;color:#00E5FF;">${cat}</div>
              ${items.map(it => `<button class="u202-pill-btn" style="margin:3px 4px 0 0;" data-equip="${cat}:${it.id}">${it.name}</button>`).join('')}
            </div>
          `).join('')}
        </div>

        <div class="u202-card">
          <div class="u202-gold">GRANULAR AD SETTINGS (MASTER OFF BY DEFAULT)</div>
          <label style="font-size:12px;display:flex;justify-content:space-between;margin-top:6px;">
            <span>Master Real-Ad Toggle</span>
            <input type="checkbox" id="ad-master" ${this.adSettings.masterRealAdsEnabled ? 'checked' : ''} />
          </label>
          <label style="font-size:12px;display:flex;justify-content:space-between;">
            <span>Travel Cutscene Ads</span>
            <input type="checkbox" id="ad-travel" ${this.adSettings.travelCutscenes ? 'checked' : ''} />
          </label>
          <label style="font-size:12px;display:flex;justify-content:space-between;">
            <span>Theater Two Intermissions</span>
            <input type="checkbox" id="ad-theater" ${this.adSettings.theaterTwo ? 'checked' : ''} />
          </label>
          <label style="font-size:12px;display:flex;justify-content:space-between;">
            <span>Fishing Bonus Rerolls</span>
            <input type="checkbox" id="ad-fish" ${this.adSettings.fishing ? 'checked' : ''} />
          </label>
          <label style="font-size:12px;display:flex;justify-content:space-between;">
            <span>Crate Reroll Ads</span>
            <input type="checkbox" id="ad-crate" ${this.adSettings.crateRerolls ? 'checked' : ''} />
          </label>
          <button class="u202-action" id="btn-ad-luck" style="margin-top:10px;">
            Watch Optional Rewarded Ad (+1% Luck 20m • ${this.adSettings.rewardedAdStacksToday}/4)
          </button>
        </div>

        <div class="u202-card">
          <div class="u202-gold">TEST LIVE-CLONED 3D CUTSCENES</div>
          <div style="font-size:12px;">Distance-scaled 1.5s / 3.0s / 4.5s live-cloned avatar reels:</div>
          <button class="u202-action" id="btn-cs-short">▶ 1.5s Short Metro Cutscene</button>
          <button class="u202-action" id="btn-cs-ferry">▶ 4.5s Potomac Ferry Cutscene</button>
        </div>
      </div>
    `;

    bodyEl.querySelectorAll('[data-equip]').forEach(btn => {
      btn.onclick = () => {
        const [cat, id] = btn.getAttribute('data-equip').split(':');
        this.equipWardrobeItem(cat, id);
      };
    });

    bodyEl.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.onchange = () => {
        this.adSettings.masterRealAdsEnabled = bodyEl.querySelector('#ad-master').checked;
        this.adSettings.travelCutscenes = bodyEl.querySelector('#ad-travel').checked;
        this.adSettings.theaterTwo = bodyEl.querySelector('#ad-theater').checked;
        this.adSettings.fishing = bodyEl.querySelector('#ad-fish').checked;
        this.adSettings.crateRerolls = bodyEl.querySelector('#ad-crate').checked;
      };
    });

    bodyEl.querySelector('#btn-ad-luck').onclick = () => {
      const res = this.watchOptionalRewardedAdForLuck();
      this.sys.toast(res.msg);
      this.openWardrobeAndSettings();
    };

    bodyEl.querySelector('#btn-cs-short').onclick = () => {
      modal.style.display = 'none';
      this.state.pausedFor2DOverlay = false;
      this.playLiveClonedCutscene('TRAVEL_SHORT');
    };

    bodyEl.querySelector('#btn-cs-ferry').onclick = () => {
      modal.style.display = 'none';
      this.state.pausedFor2DOverlay = false;
      this.playLiveClonedCutscene('TRAVEL_LONG');
    };
  }
}
