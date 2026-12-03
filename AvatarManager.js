/**
 * ============================================================================
 * UNIVERSE #202 — PLAYER/AVATARMANAGER.JS (STAGE 0 & STAGE 2 LOCKED)
 * ============================================================================
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createProceduralWardrobeItem } from './ProceduralWardrobe.js';

export const AVATAR_CATALOG = {
  bases: [
    { id: 'base_avaturn_mobile', name: 'Avaturn District Avatar', path: './Assets/Avatars/Base/avaturn_mobile.glb' },
    { id: 'base_avaturn_high_detail', name: 'Avaturn High-Detail Avatar', path: './Assets/Avatars/Base/avaturn_high_detail.glb' },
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
  constructor(scene, camera, gameState, stage4System, assetLoader = null) {
    this.scene = scene;
    this.camera = camera;
    this.state = gameState;
    this.sys = stage4System;
    this.loader = new GLTFLoader(assetLoader?.loadingManager);
    this.isMobileDevice = Boolean(
      navigator.maxTouchPoints > 0 ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
    );
    this._idleTime = 0;
    this._walkPhase = 0;
    this._walkBlend = 0;
    this.animationState = 'idle';
    this._activeEmote = null;
    this._emoteRemaining = 0;
    this._resumeAnimationState = 'idle';
    this._avatarBones = new Map();
    this._wardrobeModels = new Map();
    this._proceduralWardrobe = new Map();
    this._equippedCatalogItems = new Map();
    this._wardrobeLoadTokens = new Map();
    this._baseLoadToken = 0;
    this._presentation = new THREE.Group();

    this.playerRoot = new THREE.Group();
    this.playerRoot.scale.setScalar(0.82);
    this.playerRoot.position.set(0, 0.25, -4);
    this.scene.add(this.playerRoot);
    this.playerRoot.add(this._presentation);

    const aura = new THREE.Mesh(
      new THREE.TorusGeometry(0.72, 0.025, 8, 32),
      new THREE.MeshBasicMaterial({ color: '#00E5FF', transparent: true, opacity: 0.55, toneMapped: false })
    );
    aura.rotation.x = -Math.PI / 2;
    aura.position.y = 0.03;
    this._presentation.add(aura);
    this._aura = aura;

    const rimLight = new THREE.PointLight('#00E5FF', 0.7, 5, 2);
    rimLight.position.set(0, 1.6, 0.8);
    this._presentation.add(rimLight);

    this.avatarModel = null;
    const savedBase = AVATAR_CATALOG.bases.some((base) => base.id === this.state.avatarBaseId)
      ? this.state.avatarBaseId
      : 'base_avaturn_mobile';
    this.equipped = {
      base: this.isMobileDevice ? 'base_avaturn_mobile' : savedBase,
      Tops: 'top_202_windbreaker',
      Bottoms: 'bot_cargo_stealth',
      Footwear: 'shoe_202_kicks',
      Accessories: 'acc_ice_chrono'
    };

    this.isShowcaseZoom = false;
    this.showcaseYaw = 0;
    this._showcaseCam = new THREE.Vector3();
    this._showcaseTarget = new THREE.Vector3();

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
    this._prepareAvatarModel(rig);
  }

  _prepareAvatarModel(model, registerBones = true) {
    if (registerBones) this._avatarBones.clear();
    model.traverse((child) => {
      if (registerBones && child.isBone && child.name) this._avatarBones.set(child.name, {
        bone: child,
        rotation: child.rotation.clone()
      });
      if (!child.isMesh) return;
      child.castShadow = true;
      child.receiveShadow = true;
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((material) => {
        if (!material || material.isShaderMaterial) return;
        if ('envMapIntensity' in material) material.envMapIntensity = Math.max(material.envMapIntensity || 0, 1.15);
        if ('roughness' in material) material.roughness = Math.min(material.roughness, 0.72);
      });
    });
  }

  _applyBoneRotation(name, x = 0, y = 0, z = 0) {
    const pose = this._avatarBones.get(name);
    if (!pose) return;
    pose.bone.rotation.set(
      pose.rotation.x + x,
      pose.rotation.y + y,
      pose.rotation.z + z
    );
  }

  _attachWardrobeModel(category, model) {
    const avatarBones = new Map();
    this.avatarModel.traverse((child) => {
      if (child.isBone && child.name && !avatarBones.has(child.name)) avatarBones.set(child.name, child);
    });

    let skinnedMeshCount = 0;
    let missingBone = null;
    model.traverse((child) => {
      if (!child.isSkinnedMesh) return;
      skinnedMeshCount++;
      const replacementBones = child.skeleton.bones.map((bone) => {
        const replacement = avatarBones.get(bone.name);
        if (!replacement && !missingBone) missingBone = bone.name;
        return replacement || bone;
      });
      if (!missingBone) {
        child.bind(new THREE.Skeleton(replacementBones, child.skeleton.boneInverses), child.bindMatrix);
      }
    });

    if (missingBone) {
      this._disposeWardrobeModel(model);
      this.sys?.toast(`Cannot equip ${category}: avatar is missing the "${missingBone}" rig bone.`);
      return false;
    }

    if (skinnedMeshCount === 0) {
      this._disposeWardrobeModel(model);
      this.sys?.toast(`Cannot equip ${category}: clothing GLB has no skinned mesh.`);
      return false;
    }

    this._prepareAvatarModel(model, false);
    this.avatarModel.add(model);
    this._wardrobeModels.set(category, model);
    return true;
  }

  loadBaseAvatar(baseId) {
    let spec = AVATAR_CATALOG.bases.find(b => b.id === baseId) || AVATAR_CATALOG.bases[0];
    if (this.isMobileDevice && spec.id === 'base_avaturn_high_detail') {
      this.sys?.toast('High-detail avatar is disabled on mobile; using the lightweight avatar instead.');
      spec = AVATAR_CATALOG.bases.find((base) => base.id === 'base_avaturn_mobile') || spec;
    }
    this.equipped.base = spec.id;
    const loadToken = ++this._baseLoadToken;

    this.loader.load(
      spec.path,
      (gltf) => {
        if (loadToken !== this._baseLoadToken) {
          this._disposeWardrobeModel(gltf.scene);
          return;
        }
        const wardrobeToRestore = Array.from(this._wardrobeModels.keys())
          .map((category) => [category, this.equipped[category]]);
        const proceduralToRestore = Array.from(this._equippedCatalogItems.values());
        this._proceduralWardrobe.forEach((outfit) => outfit.dispose());
        this._proceduralWardrobe.clear();
        if (this.avatarModel) {
          this.playerRoot.remove(this.avatarModel);
          this._disposeWardrobeModel(this.avatarModel);
        }
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        box.getSize(size);
        model.scale.setScalar(2.4 / (Math.max(size.x, size.y, size.z) || 1));
        this._prepareAvatarModel(model);
        this.avatarModel = model;
        this.playerRoot.add(model);
        this.state.avatarBaseId = spec.id;
        window.saveState?.();
        this._wardrobeModels.clear();
        for (const [category, itemId] of wardrobeToRestore) {
          if (itemId) this._loadWardrobeItem(category, itemId);
        }
        proceduralToRestore.forEach((item) => this.equipCatalogItem(item));
        window.dispatchEvent(new CustomEvent('u202-avatar-ready', {
          detail: { baseId: spec.id }
        }));
      },
      undefined,
      (error) => {
        if (loadToken !== this._baseLoadToken) return;
        console.error(`[AvatarManager] Failed loading avatar base "${spec.id}":`, error);
        this.sys?.toast(`Unable to load ${spec.name}; keeping the current avatar.`);
      }
    );
  }

  setAnimationState(state) {
    const supportedStates = ['idle', 'walk', 'drive', 'sit', 'dance'];
    if (!supportedStates.includes(state)) return false;
    this.animationState = state;
    return true;
  }

  playEmote(emote = 'wave', durationMs = 1800) {
    if (!['wave', 'cheer', 'dance'].includes(emote)) return false;
    this._resumeAnimationState = this.animationState;
    this._activeEmote = emote;
    this._emoteRemaining = Math.max(250, durationMs) / 1000;
    return true;
  }

  update(dt, input = {}) {
    if (!this.avatarModel || !Number.isFinite(dt)) return;
    this._idleTime += dt;
    if (this._emoteRemaining > 0) {
      this._emoteRemaining = Math.max(0, this._emoteRemaining - dt);
      if (this._emoteRemaining === 0) {
        this._activeEmote = null;
        this.animationState = this._resumeAnimationState;
      }
    }

    const requestedState = input.animation || this.animationState;
    const currentState = this._activeEmote || (requestedState === 'idle' && (input.moving || input.w) ? 'walk' : requestedState);
    const moving = currentState === 'walk' || Boolean(input.moving || input.w);
    const blendRate = Math.min(1, dt * 7);
    this._walkBlend += ((moving ? 1 : 0) - this._walkBlend) * blendRate;
    this._walkPhase += dt * (input.shift ? 9 : 6) * this._walkBlend;

    const breath = Math.sin(this._idleTime * 2.1);
    const swing = Math.sin(this._walkPhase) * 0.38 * this._walkBlend;
    let leftLeg = swing, rightLeg = -swing, leftArm = -swing * 0.6, rightArm = swing * 0.6;
    let leftElbow = 0, rightElbow = 0, leftArmRoll = 0, rightArmRoll = 0;
    if (currentState === 'drive') {
      leftArm = -0.42; rightArm = -0.42; leftElbow = -0.35; rightElbow = -0.35;
    } else if (currentState === 'sit') {
      leftLeg = -1.05; rightLeg = -1.05; leftElbow = -0.12; rightElbow = -0.12;
    } else if (currentState === 'dance' || currentState === 'cheer') {
      leftArm = -1.25; rightArm = -1.25;
      leftArmRoll = -0.25; rightArmRoll = 0.25;
      leftLeg = Math.sin(this._idleTime * 5) * 0.16;
      rightLeg = -leftLeg;
    } else if (currentState === 'wave') {
      rightArm = -1.45 + Math.sin(this._idleTime * 9) * 0.18;
      rightArmRoll = -0.45;
      rightElbow = -0.35;
    }

    this._applyBoneRotation('Spine', breath * 0.012, 0, 0);
    this._applyBoneRotation('Spine1', breath * 0.018, 0, 0);
    this._applyBoneRotation('LeftUpLeg', leftLeg, 0, 0);
    this._applyBoneRotation('RightUpLeg', rightLeg, 0, 0);
    this._applyBoneRotation('LeftLeg', currentState === 'sit' ? 1.15 : Math.max(0, -swing) * 0.7, 0, 0);
    this._applyBoneRotation('RightLeg', currentState === 'sit' ? 1.15 : Math.max(0, swing) * 0.7, 0, 0);
    this._applyBoneRotation('LeftArm', leftArm, 0, leftArmRoll);
    this._applyBoneRotation('RightArm', rightArm, 0, rightArmRoll);
    this._applyBoneRotation('LeftForeArm', leftElbow, 0, 0);
    this._applyBoneRotation('RightForeArm', rightElbow, 0, 0);
    if (this._avatarBones.size === 0) this.avatarModel.position.y = breath * 0.012;

    this._aura.rotation.z += dt * 0.45;
    this._aura.material.opacity = 0.42 + Math.sin(this._idleTime * 2.4) * 0.1;
  }

  async _loadWardrobeItem(category, itemId) {
    const item = (AVATAR_CATALOG.wardrobe[category] || []).find((entry) => entry.id === itemId);
    if (!item || !this.avatarModel) return false;

    const token = (this._wardrobeLoadTokens.get(category) || 0) + 1;
    this._wardrobeLoadTokens.set(category, token);
    try {
      const gltf = await this.loader.loadAsync(item.path);
      if (this._wardrobeLoadTokens.get(category) !== token || !this.avatarModel) {
        this._disposeWardrobeModel(gltf.scene);
        return false;
      }
      const previous = this._wardrobeModels.get(category);
      if (previous) {
        this.avatarModel.remove(previous);
        this._disposeWardrobeModel(previous);
      }
      return this._attachWardrobeModel(category, gltf.scene);
    } catch (error) {
      if (this._wardrobeLoadTokens.get(category) === token) {
        this.sys?.toast(`Unable to load ${item.name}: outfit asset is unavailable.`);
      }
      return false;
    }
  }

  _disposeWardrobeModel(model) {
    const geometries = new Set();
    const materials = new Set();
    const textures = new Set();
    model.traverse((child) => {
      if (child.geometry) geometries.add(child.geometry);
      const list = Array.isArray(child.material) ? child.material : [child.material];
      list.forEach((material) => { if (material) materials.add(material); });
    });
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => {
      Object.values(material).forEach((value) => {
        if (value?.isTexture) textures.add(value);
      });
      material.dispose();
    });
    textures.forEach((texture) => texture.dispose());
  }

  equipWardrobeItem(category, itemId) {
    const item = (AVATAR_CATALOG.wardrobe[category] || []).find(i => i.id === itemId);
    if (!item) return;
    const previousItemId = this.equipped[category];
    this.equipped[category] = item.id;
    this._loadWardrobeItem(category, item.id).then((equipped) => {
      if (equipped) this.sys?.toast(`Equipped ${item.name}!`);
      else if (this.equipped[category] === item.id) this.equipped[category] = previousItemId;
    });
  }

  equipCatalogItem(item, palette = null) {
    if (!item?.slot || !this.avatarModel) return false;
    const previous = this._proceduralWardrobe.get(item.slot);
    previous?.dispose();
    const outfit = createProceduralWardrobeItem(this.avatarModel, item, palette);
    if (!outfit) return false;
    this._proceduralWardrobe.set(item.slot, outfit);
    this._equippedCatalogItems.set(item.slot, item);
    this.equipped[item.slot] = item.id;
    return true;
  }

  clearCatalogItem(slot) {
    this._proceduralWardrobe.get(slot)?.dispose();
    this._proceduralWardrobe.delete(slot);
    this._equippedCatalogItems.delete(slot);
    this.equipped[slot] = null;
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

      this._showcaseCam.set(p.x, p.y + 1.55, p.z + 3.4);
      this.camera.position.lerp(this._showcaseCam, 0.16);
      this._showcaseTarget.set(p.x, p.y + 1.35, p.z);
      this.camera.lookAt(this._showcaseTarget);
    } else {
      this._showcaseCam.set(p.x, 34, p.z - 38);
      this.camera.position.lerp(this._showcaseCam, 0.14);
      this._showcaseTarget.set(p.x, 0.5, p.z + 10);
      this.camera.lookAt(this._showcaseTarget);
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
          <div class="u202-gold">3D AVATAR QUALITY</div>
          <button class="u202-pill-btn" data-base="base_avaturn_mobile">Lightweight Avatar (Mobile)</button>
          ${this.isMobileDevice ? '' : '<button class="u202-pill-btn" data-base="base_avaturn_high_detail">High-Detail Avatar (Desktop)</button>'}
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
    bodyEl.querySelectorAll('[data-base]').forEach((btn) => {
      btn.onclick = () => this.loadBaseAvatar(btn.getAttribute('data-base'));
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
