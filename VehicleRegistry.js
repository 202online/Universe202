/**
 * ============================================================================
 * UNIVERSE #202 — VEHICLES/VEHICLEREGISTRY.JS (STAGE 1, 3A & CHOP-SHOP LOCKED)
 * ============================================================================
 * 1. Pre-wired to your 7 .glb Cars + Tier 2+ Dirtbikes & 4-Wheeler ATVs
 * 2. Chop-Shop Paint Booth (Common, Rare & Ultra-Rare 2-Word Finishes) + Tuning
 * 3. Chase Cam / High Cam Toggle, Auto-Gas, Mobile Touch Controls & U-Key Snap
 * ============================================================================
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { selectAssetForDevice } from './AssetManifest.js';

export const VEHICLE_MODELS = [
  { id: 'pack_compact',   name: '2-Door City Compact',             type: 'Car',  tier: 1, seats: 4, topSpeed: 40, price: 9500,   path: './Assets/Vehicles/Cars/generic_passenger_car_pack.glb', subNode: 'Compact' },
  { id: 'pack_hatchback', name: '5-Door Street Hatchback',         type: 'Car',  tier: 1, seats: 4, topSpeed: 42, price: 11500,  path: './Assets/Vehicles/Cars/generic_passenger_car_pack.glb', subNode: 'Hatchback' },
  { id: 'dirtbike_202',   name: '250cc Trail Dirtbike (Tier 2)',   type: 'Bike', tier: 2, seats: 2, topSpeed: 44, price: 12500,  path: './Assets/Vehicles/bikes-atv/dirtbike.glb' },
  { id: 'atv_quad',       name: '4x4 Sport Quad ATV (Tier 2)',     type: 'ATV',  tier: 2, seats: 2, topSpeed: 42, price: 14000,  path: './Assets/Vehicles/bikes-atv/atv.glb' },
  { id: 'uploaded_city_car', name: 'District Compact Custom',      type: 'Car',  tier: 1, seats: 4, topSpeed: 41, price: 10500, path: './Assets/Vehicles/Cars/upload_city_car.glb' },
  { id: 'uploaded_muscle',   name: 'Twooh Two Muscle Classic',      type: 'Car',  tier: 3, seats: 2, topSpeed: 55, price: 46000, path: './Assets/Vehicles/Cars/upload_muscle.glb' },
  { id: 'uploaded_lowpoly_muscle', name: 'Street Muscle Low-Poly',   type: 'Car',  tier: 3, seats: 2, topSpeed: 53, price: 39000, path: './Assets/Vehicles/Cars/upload_lowpoly_muscle.glb' },
  { id: 'uploaded_eclipse',  name: 'Eclipse Night Coupe',           type: 'Car',  tier: 4, seats: 2, topSpeed: 61, price: 72000, path: './Assets/Vehicles/Cars/upload_eclipse.glb' },
  { id: 'uploaded_cybertruck', name: 'Cyber Utility Truck',          type: 'Car',  tier: 4, seats: 6, topSpeed: 52, price: 88000, path: './Assets/Vehicles/Cars/upload_cybertruck.glb' },
  { id: 'uploaded_bmx',      name: 'District BMX',                  type: 'Bike', tier: 1, seats: 1, topSpeed: 28, price: 2800, path: './Assets/Vehicles/Bikes/upload_bmx.glb' },
  { id: 'uploaded_beta_450', name: 'Beta 450 RX Trail Bike',         type: 'Bike', tier: 3, seats: 1, topSpeed: 48, price: 18500, path: './Assets/Vehicles/Bikes/beta_450_rx.glb' },
  { id: 'uploaded_motorcycle', name: 'District Street Motorcycle',   type: 'Bike', tier: 3, seats: 2, topSpeed: 58, price: 26000, path: './Assets/Vehicles/Bikes/upload_motorcycle.glb' },
  { id: 'uploaded_quadzilla', name: 'Quadzilla 500 ATV',             type: 'ATV',  tier: 3, seats: 2, topSpeed: 46, price: 22000, path: './Assets/Vehicles/bikes-atv/atv.glb' },
  { id: 'pack_sedan',     name: '4-Door Midsize Sedan',            type: 'Car',  tier: 2, seats: 4, topSpeed: 46, price: 16500,  path: './Assets/Vehicles/Cars/generic_passenger_car_pack.glb', subNode: 'Sedan' },
  { id: 'pack_wagon',     name: '5-Door Touring Wagon',            type: 'Car',  tier: 2, seats: 4, topSpeed: 45, price: 17500,  path: './Assets/Vehicles/Cars/generic_passenger_car_pack.glb', subNode: 'Wagon' },
  { id: 'impala_96',      name: '1996 Bravado Interceptor V8',     type: 'Car',  tier: 2, seats: 4, topSpeed: 48, price: 18500,  path: './Assets/Vehicles/Cars/1996_chevrolet_impala_ppv.glb' },
  { id: 'pack_minivan',   name: 'Family Passenger Minivan',        type: 'Car',  tier: 2, seats: 6, topSpeed: 43, price: 21000,  path: './Assets/Vehicles/Cars/generic_passenger_car_pack.glb', subNode: 'Minivan' },
  { id: 'pack_pickup',    name: 'Crew Cab Utility Pickup',         type: 'Car',  tier: 3, seats: 4, topSpeed: 49, price: 28500,  path: './Assets/Vehicles/Cars/generic_passenger_car_pack.glb', subNode: 'Pickup' },
  { id: 'pack_offroad',   name: '4x4 Trail Offroad SUV',           type: 'Car',  tier: 3, seats: 4, topSpeed: 50, price: 34000,  path: './Assets/Vehicles/Cars/generic_passenger_car_pack.glb', subNode: 'Offroad' },
  { id: 'pack_coupe',     name: '2-Door Sport Coupe',              type: 'Car',  tier: 3, seats: 2, topSpeed: 53, price: 39500,  path: './Assets/Vehicles/Cars/generic_passenger_car_pack.glb', subNode: 'Coupe' },
  { id: 'cl55_98',        name: '1998 Stuttgart V8 Grand Coupe',   type: 'Car',  tier: 3, seats: 4, topSpeed: 54, price: 42000,  path: './Assets/Vehicles/Cars/1998_mercedes_benz_cl55_amg.glb' },
  { id: 'pack_sport',     name: 'Twin-Turbo Street Supercar',      type: 'Car',  tier: 4, seats: 2, topSpeed: 58, price: 58000,  path: './Assets/Vehicles/Cars/generic_passenger_car_pack.glb', subNode: 'Sport' },
  { id: 'rx7_fd',         name: '1995 Apex Twin-Rotary FD',        type: 'Car',  tier: 4, seats: 2, topSpeed: 60, price: 68000,  path: './Assets/Vehicles/Cars/mazda_rx-7_fd.glb' },
  { id: 'esprit_96',      name: '1996 Sterling Mid-Engine V8',     type: 'Car',  tier: 5, seats: 2, topSpeed: 66, price: 115000, path: './Assets/Vehicles/Cars/1996_lotus_esprit_v8.glb' },
  { id: 'audi_ttrs',      name: '2010 Quattro-5 RS Turbo',         type: 'Car',  tier: 5, seats: 2, topSpeed: 68, price: 132000, path: './Assets/Vehicles/Cars/2010_audi_tt_rs.glb' },
  { id: 'lexus_gx550',    name: '2023 Monarch GX-550 Hybrid 4x4',  type: 'Car',  tier: 6, seats: 4, topSpeed: 64, price: 185000, path: './Assets/Vehicles/Cars/2023_lexus_gx_550_h_overtrail.glb' }
];


// Finalized 2-Word Gridlock Paint Finishes w/ Rarity Tiers
// Finalized 2-Word Gridlock Paint Finishes w/ Common, Rare, Epic, Ultra-Rare & Legendary Tiers
export const CHOP_SHOP_PAINTS = [
  // Common Classic Colors ($800 – $1,800)
  { id: 'obsidian_black',  name: 'Obsidian Black',  rarity: 'Common',     hex: '#0F1117', metalness: 0.25, roughness: 0.25, price: 800 },
  { id: 'pure_white',      name: 'Pure White',      rarity: 'Common',     hex: '#FFFFFF', metalness: 0.15, roughness: 0.22, price: 800 },
  { id: 'silver_alloy',    name: 'Silver Alloy',    rarity: 'Common',     hex: '#9CA3AF', metalness: 0.55, roughness: 0.28, price: 1000 },
  { id: 'crimson_red',     name: 'Crimson Red',     rarity: 'Common',     hex: '#DC2626', metalness: 0.30, roughness: 0.22, price: 1100 },
  { id: 'cobalt_blue',     name: 'Cobalt Blue',     rarity: 'Common',     hex: '#2563EB', metalness: 0.30, roughness: 0.22, price: 1100 },
  { id: 'emerald_green',   name: 'Emerald Green',   rarity: 'Common',     hex: '#16A34A', metalness: 0.30, roughness: 0.24, price: 1100 },
  { id: 'solar_yellow',    name: 'Solar Yellow',    rarity: 'Common',     hex: '#EAB308', metalness: 0.25, roughness: 0.22, price: 1200 },
  { id: 'sunset_orange',   name: 'Sunset Orange',   rarity: 'Common',     hex: '#EA580C', metalness: 0.28, roughness: 0.22, price: 1200 },
  { id: 'midnight_navy',   name: 'Midnight Navy',   rarity: 'Common',     hex: '#1E3A8A', metalness: 0.35, roughness: 0.24, price: 1200 },
  { id: 'royal_purple',    name: 'Royal Purple',    rarity: 'Common',     hex: '#7C3AED', metalness: 0.35, roughness: 0.22, price: 1300 },
  { id: 'matte_stealth',   name: 'Matte Stealth',   rarity: 'Common',     hex: '#1E222B', metalness: 0.15, roughness: 0.85, price: 1500 },
  { id: 'pearl_gloss',     name: 'Pearl Gloss',     rarity: 'Common',     hex: '#F4F6F9', metalness: 0.30, roughness: 0.20, price: 1800 },

  // Rare Metallic & Satin Finishes ($4,200 – $6,800)
  { id: 'satin_bronze',    name: 'Satin Bronze',    rarity: 'Rare',       hex: '#B87A4B', metalness: 0.65, roughness: 0.35, price: 4500 },
  { id: 'candy_apple',     name: 'Candy Apple',     rarity: 'Rare',       hex: '#B91C1C', metalness: 0.72, roughness: 0.16, price: 5200 },
  { id: 'electric_teal',   name: 'Electric Teal',   rarity: 'Rare',       hex: '#0D9488', metalness: 0.68, roughness: 0.20, price: 5500 },
  { id: 'chrome_mirror',   name: 'Chrome Mirror',   rarity: 'Rare',       hex: '#DCE4EE', metalness: 0.95, roughness: 0.08, price: 6500 },

  // Epic Custom Finishes ($8,000 – $10,500)
  { id: 'midnight_plum',   name: 'Midnight Plum',   rarity: 'Epic',       hex: '#581C87', metalness: 0.78, roughness: 0.18, price: 8200 },
  { id: 'rose_titanium',   name: 'Rose Titanium',   rarity: 'Epic',       hex: '#E11D48', metalness: 0.82, roughness: 0.16, price: 9000 },
  { id: 'venom_lime',      name: 'Venom Lime',      rarity: 'Epic',       hex: '#65A30D', metalness: 0.76, roughness: 0.18, price: 9500 },
  { id: 'arctic_iridium',  name: 'Arctic Iridium',  rarity: 'Epic',       hex: '#38BDF8', metalness: 0.85, roughness: 0.14, price: 10500 },

  // Ultra-Rare Exotic Finishes ($12,000 – $16,500)
  { id: 'forged_carbon',   name: 'Forged Carbon',   rarity: 'Ultra-Rare', hex: '#12151C', metalness: 0.55, roughness: 0.28, price: 12000 },
  { id: 'neon_shift',      name: 'Neon Shift',      rarity: 'Ultra-Rare', hex: '#00E5FF', metalness: 0.75, roughness: 0.15, price: 15000 },
  { id: 'plasma_violet',   name: 'Plasma Violet',   rarity: 'Ultra-Rare', hex: '#A855F7', metalness: 0.88, roughness: 0.12, price: 16500 },

  // Legendary Prestige Finishes ($22,000 – $35,000)
  { id: 'bullion_gold',    name: 'Bullion Gold',    rarity: 'Legendary',  hex: '#FACC15', metalness: 0.98, roughness: 0.08, price: 22000 },
  { id: 'hyper_magenta',   name: 'Hyper Magenta',   rarity: 'Legendary',  hex: '#FF2A6D', metalness: 0.92, roughness: 0.10, price: 26000 },
  { id: 'celestial_prism', name: 'Celestial Prism', rarity: 'Legendary',  hex: '#34D399', metalness: 0.96, roughness: 0.06, price: 35000 }
 
];
// Dealership & Shop Factory Colors (Common Only — Rare/Epic/Ultra-Rare/Legendary Are Chop-Shop Exclusives!)
export const DEALERSHIP_BASIC_PAINTS = CHOP_SHOP_PAINTS.filter((p) => p.rarity === 'Common');

window.VEHICLE_MODELS = VEHICLE_MODELS;
window.CHOP_SHOP_PAINTS = CHOP_SHOP_PAINTS;
window.DEALERSHIP_BASIC_PAINTS = DEALERSHIP_BASIC_PAINTS;


export class VehicleManager {
  constructor(scene, avatarManager, stage4System, gameState, assetLoader = null) {
    this.scene = scene;
    this.avatarMgr = avatarManager;
    this.sys = stage4System;
    this.state = gameState;
    this.loader = new GLTFLoader(assetLoader?.loadingManager);
    this.isMobileDevice = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    this.assetCache = new Map();
    this.assetLoads = new Map();
    this.maxCachedAssets = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ? 3 : 5;
    this._vehicleLoadToken = 0;

    this.activeMesh = null;
    this.activeSpec = null;
    this.activeLoadPath = null;
    this.currentIdx = -1;

    this.isDriving = false;
    this.autoGas = false;
    this.cameraMode = 'HIGH'; // 'HIGH' (2.5D) | 'CHASE' (Low behind-car cam)
    this.velocity = 0;
    this.heading = 0;

    this.state.vehicleMods = this.state.vehicleMods || {};
    this.touchKeys = {};

    this._injectDrivingControlsAndChopShop();
  }

  async _loadVehicleAsset(spec) {
    const loadPath = selectAssetForDevice(spec.path, this.isMobileDevice);
    const cached = this.assetCache.get(loadPath);
    if (cached) {
      cached.lastUsed = performance.now();
      return { scene: cached.scene.clone(true), path: loadPath };
    }

    let pending = this.assetLoads.get(loadPath);
    if (!pending) {
      pending = this.loader.loadAsync(loadPath).then((gltf) => {
        const entry = { scene: gltf.scene, lastUsed: performance.now() };
        this.assetCache.set(loadPath, entry);
        this.assetLoads.delete(loadPath);
        this._trimAssetCache(loadPath);
        return entry.scene;
      }).catch((error) => {
        this.assetLoads.delete(loadPath);
        throw error;
      });
      this.assetLoads.set(loadPath, pending);
    }

    const source = await pending;
    return { scene: source.clone(true), path: loadPath };
  }

  _trimAssetCache(keepPath = null) {
    while (this.assetCache.size > this.maxCachedAssets) {
      let oldestPath = null;
      let oldestTime = Infinity;
      for (const [path, entry] of this.assetCache) {
        if (path === keepPath || path === this.activeLoadPath) continue;
        if (entry.lastUsed < oldestTime) {
          oldestPath = path;
          oldestTime = entry.lastUsed;
        }
      }
      if (!oldestPath) return;
      const entry = this.assetCache.get(oldestPath);
      this.assetCache.delete(oldestPath);
      this._disposeObjectTree(entry.scene);
    }
  }

  _disposeObjectTree(root) {
    const materials = new Set();
    root.traverse((child) => {
      if (child.geometry) child.geometry.dispose();
      const list = Array.isArray(child.material) ? child.material : [child.material];
      list.forEach((material) => {
        if (material) materials.add(material);
      });
    });
    materials.forEach((material) => {
      Object.values(material).forEach((value) => {
        if (value?.isTexture) value.dispose();
      });
      material.dispose();
    });
  }

  _injectDrivingControlsAndChopShop() {
    const dock = document.getElementById('u202-hud-bar');
    if (dock && !document.getElementById('btn-chop-shop')) {
      const btn = document.createElement('button');
      btn.id = 'btn-chop-shop';
      btn.className = 'u202-pill-btn';
      btn.textContent = '🔧 CHOP-SHOP';
      btn.onclick = () => this.openChopShopModal();
      dock.appendChild(btn);
    }

    if (document.getElementById('u202-drive-hud')) return;
    const driveHud = document.createElement('div');
    driveHud.id = 'u202-drive-hud';
    driveHud.style.cssText = `
      position: fixed; bottom: 72px; left: 50%; transform: translateX(-50%);
      display: none; gap: 10px; z-index: 9995; align-items: center;
      background: rgba(12, 16, 26, 0.88); backdrop-filter: blur(10px);
      border: 1px solid rgba(0, 229, 255, 0.45); border-radius: 999px;
      padding: 6px 14px; color: #FFF1DC; font-size: 12px;
    `;
    driveHud.innerHTML = `
      <span id="u202-speedo" style="color:#FFD76E;font-weight:800;">0 MPH</span>
      <button class="u202-pill-btn" id="btn-cam-mode">Cam: High 2.5D</button>
      <button class="u202-pill-btn" id="btn-auto-gas">Auto-Gas: OFF</button>
      <button class="u202-pill-btn" id="btn-exit-car">Exit Car (F)</button>
    `;
    document.body.appendChild(driveHud);

    driveHud.querySelector('#btn-cam-mode').onclick = () => {
      this.cameraMode = this.cameraMode === 'HIGH' ? 'CHASE' : 'HIGH';
      driveHud.querySelector('#btn-cam-mode').textContent = `Cam: ${this.cameraMode === 'HIGH' ? 'High 2.5D' : 'Chase Cam'}`;
    };
    driveHud.querySelector('#btn-auto-gas').onclick = () => {
      this.autoGas = !this.autoGas;
      driveHud.querySelector('#btn-auto-gas').textContent = `Auto-Gas: ${this.autoGas ? 'ON' : 'OFF'}`;
    };
    driveHud.querySelector('#btn-exit-car').onclick = () => this.toggleEnterExitVehicle();

    const touchPad = document.createElement('div');
    touchPad.id = 'u202-touch-controls';
    touchPad.style.cssText = `
      position: fixed; bottom: 74px; left: 16px; right: 16px;
      display: flex; justify-content: space-between; pointer-events: none; z-index: 9992;
    `;
    touchPad.innerHTML = `
      <div style="display:flex;gap:8px;pointer-events:auto;">
        <button class="u202-pill-btn" data-tkey="a">◀</button>
        <button class="u202-pill-btn" data-tkey="d">▶</button>
      </div>
      <div style="display:flex;gap:8px;pointer-events:auto;">
        <button class="u202-pill-btn" data-tkey="s">BRAKE / REV</button>
        <button class="u202-pill-btn" style="border-color:#FFD76E;" data-tkey="w">GAS / WALK</button>
      </div>
    `;
    document.body.appendChild(touchPad);

    touchPad.querySelectorAll('[data-tkey]').forEach(btn => {
      const k = btn.getAttribute('data-tkey');
      const down = (e) => { e.preventDefault(); this.touchKeys[k] = true; };
      const up = (e) => { e.preventDefault(); this.touchKeys[k] = false; };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointerleave', up);
    });
        if (!document.getElementById('btn-enter-parked-car')) {
      const enterBtn = document.createElement('button');
      enterBtn.id = 'btn-enter-parked-car';
      enterBtn.className = 'u202-pill-btn';
      enterBtn.style.cssText = 'position:fixed; bottom:126px; left:50%; transform:translateX(-50%); display:none; z-index:9996; border-color:#38BDF8; background:rgba(9,13,22,0.92); color:#FFFBEB; font-weight:900; padding:8px 16px;';
      enterBtn.textContent = '🚘 Press [F] to Enter Vehicle';
      enterBtn.onclick = () => this.toggleEnterExitVehicle();
      document.body.appendChild(enterBtn);
    }

  }
     spawnVehicleById(id) {
    const idx = VEHICLE_MODELS.findIndex((v) => v.id === id);
    if (idx >= 0) this.currentIdx = idx - 1;
    const pObj = this.avatarMgr?.playerRoot || this.avatarMgr?.root || this.avatarMgr?.group || this.avatarMgr?.mesh;
    const nearPos = pObj?.position ? { x: pObj.position.x, z: pObj.position.z } : { x: 0, z: 0 };
    const notify = this.sys?.toast || this.sys?.addToast;
    if (notify && !this.sys.toast) this.sys.toast = (msg) => notify(msg, '#38BDF8');
    this.cycleAndSpawnNext(nearPos);
  }

     cycleAndSpawnNext(nearPos) {
    // Enforce Street / Parking Lot / Driveway Spawn Rule (No Pathways, Plazas, or Grass!)
    const candidates = [
      { x: nearPos.x + 4.5, z: nearPos.z },
      { x: nearPos.x - 4.5, z: nearPos.z },
      { x: nearPos.x, z: nearPos.z + 4.5 },
      { x: nearPos.x, z: nearPos.z - 4.5 },
      { x: nearPos.x, z: nearPos.z }
    ];
    const validSpot = window.isDrivableSurface
      ? candidates.find((pt) => window.isDrivableSurface(pt.x, pt.z))
      : candidates[0];

    if (!validSpot) {
      (this.sys?.toast || this.sys?.addToast)?.(
        '🚫 Vehicles can ONLY be spawned on a street, driveway, or parking lot — step off pathways, plazas, and grass!',
        '#EF4444'
      );
      return false;
    }

    this.currentIdx = (this.currentIdx + 1) % VEHICLE_MODELS.length;
    const spec = VEHICLE_MODELS[this.currentIdx];
    this.activeSpec = spec;

    if (this.activeMesh) {
      this.scene.remove(this.activeMesh);
      this.activeMesh = null;
    }

    const spawnX = validSpot.x;
    const spawnZ = validSpot.z;

    const loadToken = ++this._vehicleLoadToken;
    this._loadVehicleAsset(spec).then((loaded) => {
        if (loadToken !== this._vehicleLoadToken) return;
        this.activeLoadPath = loaded.path;
        let sourceObj = loaded.scene;
        if (spec.subNode && loaded.path === spec.path) {
          const found = loaded.scene.getObjectByName(spec.subNode);
          if (found) sourceObj = found.clone(true);
        }

        const wrapper = new THREE.Group();
        const rawBox = new THREE.Box3().setFromObject(sourceObj);
        const rawSize = new THREE.Vector3();
        const rawCenter = new THREE.Vector3();
        rawBox.getSize(rawSize);
        rawBox.getCenter(rawCenter);

        // Center horizontally at (0,0) and sit wheels flush on y = 0
        sourceObj.position.set(-rawCenter.x, -rawBox.min.y, -rawCenter.z);
        wrapper.add(sourceObj);

        const targetLen = spec.type === 'Car' ? 4.6 : 2.3;
        const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z) || 1;
        wrapper.scale.setScalar(targetLen / maxDim);

        wrapper.position.set(spawnX, 0.14, spawnZ);
        wrapper.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
        this.scene.add(wrapper);
        this.activeMesh = wrapper;
        this._applySavedPaintToActiveMesh();
        this.sys?.toast(`Summoned ${spec.name} (Tier ${spec.tier}) — Press F to Drive!`);
      }).catch(() => {
        if (loadToken !== this._vehicleLoadToken) return;
        const isBike = spec.type !== 'Car';
        const fallback = new THREE.Mesh(
          new THREE.BoxGeometry(isBike ? 0.9 : 2.2, isBike ? 1.1 : 1.3, isBike ? 2.2 : 4.5),
          new THREE.MeshStandardMaterial({ color: '#FFD76E', roughness: 0.25, metalness: 0.65 })
        );
        fallback.position.set(spawnX, 0.75, spawnZ);
        fallback.castShadow = true;
        this.scene.add(fallback);
        this.activeMesh = fallback;
        this._applySavedPaintToActiveMesh();
        this.sys?.toast(`Summoned ${spec.name} (Tier ${spec.tier}) — Press F to Drive!`);
      });
  }

  toggleEnterExitVehicle() {
    if (!this.activeMesh) {
      this.sys?.toast('Click "Spawn Garage Car" first, then press F to drive!');
      return;
    }
    this.isDriving = !this.isDriving;
    this.velocity = 0;

    const driveHud = document.getElementById('u202-drive-hud');
    if (driveHud) driveHud.style.display = this.isDriving ? 'flex' : 'none';

    if (this.isDriving) {
      this.avatarMgr.playerRoot.visible = false;
      this.heading = this.activeMesh.rotation.y;
      this.sys?.toast(`Driving ${this.activeSpec.name} (WASD • F to Exit • U to Snap)`);
    } else {
      this.avatarMgr.playerRoot.visible = true;
      this.avatarMgr.playerRoot.position.set(this.activeMesh.position.x + 2.5, 0.25, this.activeMesh.position.z);
      this.sys?.toast('Exited vehicle safely at curb.');
    }
  }

  snapToNearestRoad() {
    this.velocity = 0;
    if (this.activeMesh) {
      this.activeMesh.position.set(4.5, 0.15, -4);
      this.activeMesh.rotation.set(0, 0, 0);
      this.heading = 0;
    }
  }

  updateDriving(dt, keys, camera) {
        const enterPrompt = document.getElementById('btn-enter-parked-car');
    if (enterPrompt) {
      if (!this.isDriving && this.activeMesh && this.avatarMgr?.playerRoot) {
        const dist = this.avatarMgr.playerRoot.position.distanceTo(this.activeMesh.position);
        enterPrompt.style.display = dist <= 7.0 ? 'block' : 'none';
      } else {
        enterPrompt.style.display = 'none';
      }
    }

    if (!this.isDriving || !this.activeMesh) return;

    const mod = this.state.vehicleMods[this.activeSpec?.id] || { engineStage: 0 };
    const maxSpd = (this.activeSpec?.topSpeed || 50) + (mod.engineStage * 6);
    const accel = 34 + (mod.engineStage * 5);

    const gas = keys['w'] || keys['arrowup'] || this.touchKeys['w'] || this.autoGas;
    const brake = keys['s'] || keys['arrowdown'] || this.touchKeys['s'];
    const left = keys['a'] || keys['arrowleft'] || this.touchKeys['a'];
    const right = keys['d'] || keys['arrowright'] || this.touchKeys['d'];

    if (gas) this.velocity = Math.min(maxSpd, this.velocity + accel * dt);
    else if (brake) this.velocity = Math.max(-18, this.velocity - accel * 1.3 * dt);
    else this.velocity *= 0.94;

    if (Math.abs(this.velocity) > 0.5) {
      const steerDir = this.velocity >= 0 ? 1 : -1;
      if (left) this.heading += 2.35 * steerDir * dt;
      if (right) this.heading -= 2.35 * steerDir * dt;
    }

    this.activeMesh.rotation.y = this.heading;
      this.activeMesh.position.x = THREE.MathUtils.clamp(this.activeMesh.position.x, -395, 395);
    this.activeMesh.position.z = THREE.MathUtils.clamp(this.activeMesh.position.z, -395, 395);


        this.activeMesh.position.x = THREE.MathUtils.clamp(this.activeMesh.position.x, -375, 375);
    this.activeMesh.position.z = THREE.MathUtils.clamp(this.activeMesh.position.z, -375, 375);
    window.constrainRoadGuardrails?.(this.activeMesh.position);
    window.constrainToBridgeDeck?.(this.activeMesh.position);


    this.avatarMgr.playerRoot.position.copy(this.activeMesh.position);

    const speedo = document.getElementById('u202-speedo');
    if (speedo) speedo.textContent = `${Math.abs(Math.round(this.velocity * 2.1))} MPH`;

    if (camera) {
      const p = this.activeMesh.position;
      if (this.cameraMode === 'CHASE') {
        const behind = new THREE.Vector3(
          p.x - Math.sin(this.heading) * 11,
          p.y + 4.8,
          p.z - Math.cos(this.heading) * 11
        );
        camera.position.lerp(behind, 0.16);
        camera.lookAt(p.x + Math.sin(this.heading) * 8, p.y + 1.2, p.z + Math.cos(this.heading) * 8);
      } else {
        camera.position.lerp(new THREE.Vector3(p.x, 34, p.z - 38), 0.14);
        camera.lookAt(p.x, 0.5, p.z + 10);
      }
    }
  }

  openChopShopModal() {
    if (!this.activeSpec) {
  (this.sys?.toast || this.sys?.addToast)?.('🚘 Spawn or equip a car first before opening the Chop Shop!', '#F59E0B');
      return;
    }
    this.state.pausedFor2DOverlay = true;
    const modal = document.getElementById('u202-modal');
    document.getElementById('u202-modal-title').textContent = `🔧 CHOP-SHOP PAINT & TUNING — ${this.activeSpec.name.toUpperCase()}`;
    document.getElementById('u202-modal-stats').innerHTML = `Cash: <span class="u202-gold">$${this.state.cash.toLocaleString()}</span>`;
    modal.style.display = 'flex';

    const mod = this.state.vehicleMods[this.activeSpec.id] || { paintId: null, engineStage: 0 };
    const preset = this.state.pendingChopShopOrder;
    if (preset && preset.carId === this.activeSpec.id) {
      const presetCost = 1500 + (preset.tuneStage || 0) * 2200;
      document.getElementById('u202-modal-body').innerHTML = `
        <div style="text-align:center; padding:8px;">
          <div style="font-size:13px; font-weight:900; color:#FBBF24; margin-bottom:6px;">
            📋 PHONE PRESET DETECTED FOR ${this.activeSpec.name.toUpperCase()}
          </div>
          <div style="font-size:11px; color:#E7CBA9; margin-bottom:14px;">
            Stage ${preset.tuneStage || 0} Tune • Custom Paint Finish • Total: $${presetCost.toLocaleString()}
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
            <button id="btn-apply-preset" class="u202-action" style="background:#065f46; border:2px solid #39FF14; padding:14px; font-weight:900;">
              ✅ USE PRESET BUILD ($${presetCost.toLocaleString()})
            </button>
            <button id="btn-clear-preset" class="u202-action" style="background:#4c0519; border:2px solid #FF2A6D; padding:14px; font-weight:900;">
              🔄 START OVER
            </button>
          </div>
        </div>
      `;
      document.getElementById('btn-apply-preset').onclick = () => {
        if (this.state.cash < presetCost) {
          (this.sys.toast || this.sys.addToast)?.(`Need $${presetCost.toLocaleString()} Cash!`, '#F59E0B');
          return;
        }
        this.state.cash -= presetCost;
        mod.engineStage = Math.max(mod.engineStage || 0, preset.tuneStage || 0);
        if (!this.state.appliedCarMods) this.state.appliedCarMods = {};
        this.state.appliedCarMods[this.activeSpec.id] = {
          color: preset.color,
          trim: preset.trim,
          tuneStage: preset.tuneStage || 0
        };
        this.state.vehicleMods[this.activeSpec.id] = mod;
        if (this.activeMesh) {
          this.activeMesh.traverse((child) => {
            if (child.isMesh && child.material && child.position.y > 0.45 && child.position.y < 1.1) {
              child.material.color?.set(preset.color);
            }
          });
        }
        delete this.state.pendingChopShopOrder;
        window.saveState?.();
        this.sys.logTransaction?.('Chop-Shop Preset Build', presetCost, 'CHOP-SHOP');
        (this.sys.toast || this.sys.addToast)?.(`✅ Preset build installed on ${this.activeSpec.name}!`, '#39FF14');
        this.openChopShopModal();
      };
      document.getElementById('btn-clear-preset').onclick = () => {
        delete this.state.pendingChopShopOrder;
        window.saveState?.();
        this.openChopShopModal();
      };
      return;
    }

    document.getElementById('u202-modal-body').innerHTML = `
      <div class="u202-card" style="margin-bottom:14px;">
        <div class="u202-gold">ENGINE & TURBO TUNING (STAGE ${mod.engineStage} / 3)</div>
        <div style="font-size:12px;">Increases top speed (+6 MPH/stage) & acceleration across the 480x480 grid.</div>
        <button class="u202-action" id="btn-tune-stage" style="max-width:280px;">
          ${mod.engineStage >= 3 ? '✓ MAX STAGE 3 TUNED' : `Upgrade to Stage ${mod.engineStage + 1} ($${((mod.engineStage + 1) * 5000).toLocaleString()})`}
        </button>
      </div>
      <div class="u202-grid">
         ${CHOP_SHOP_PAINTS.map(p => {
          const isExclusive = p.rarity !== 'Common';
          const rarityColor =
            p.rarity === 'Legendary'  ? '#FF2A6D' :
            p.rarity === 'Ultra-Rare' ? '#FFD76E' :
            p.rarity === 'Epic'       ? '#C084FC' :
            p.rarity === 'Rare'       ? '#00E5FF' : '#A8C8FF';
          return `
            <div class="u202-card" style="${isExclusive ? `border-color:${rarityColor};` : ''}">
              <div style="color:${rarityColor};font-size:11px;font-weight:800;">
                ${isExclusive ? `🔒 ${p.rarity.toUpperCase()} • CHOP-SHOP ONLY` : '✓ COMMON • FACTORY'}
              </div>
              <div class="u202-gold">${p.name}</div>
              <div style="height:24px;border-radius:6px;background:${p.hex};border:1px solid rgba(255,255,255,0.25);"></div>
              <button class="u202-action" data-paint="${p.id}">Spray Finish ($${p.price.toLocaleString()})</button>
            </div>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('btn-tune-stage').onclick = () => {
      if (mod.engineStage >= 3) return;
      const cost = (mod.engineStage + 1) * 5000;
      if (this.state.cash < cost) { this.sys.toast(`Need $${cost.toLocaleString()} Cash.`); return; }
      this.state.cash -= cost;
      mod.engineStage += 1;
      this.state.vehicleMods[this.activeSpec.id] = mod;
      this.sys.logTransaction(`Chop-Shop Stage ${mod.engineStage} Tune`, -cost, 'CHOP_SHOP');
      this.sys.toast(`Upgraded ${this.activeSpec.name} to Stage ${mod.engineStage}!`);
      this.openChopShopModal();
    };

    document.querySelectorAll('[data-paint]').forEach(btn => {
      btn.onclick = () => {
        const paint = CHOP_SHOP_PAINTS.find(p => p.id === btn.getAttribute('data-paint'));
        if (!paint) return;
        if (this.state.cash < paint.price) { this.sys.toast(`Need $${paint.price.toLocaleString()} Cash.`); return; }
        this.state.cash -= paint.price;
        mod.paintId = paint.id;
        this.state.vehicleMods[this.activeSpec.id] = mod;
        this._applySavedPaintToActiveMesh();
        this.sys.logTransaction(`Chop-Shop Paint: ${paint.name} (${paint.rarity})`, -paint.price, 'CHOP_SHOP');
        this.sys.toast(`Applied ${paint.rarity} ${paint.name} finish!`);
        this.openChopShopModal();
      };
    });
  }
}
