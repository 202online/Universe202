// Universe202/UI/PetShopUI.js
// TWOOH TWO PETS — 6-HOUR RESTOCK SHOP, KENNEL, 2.5D PET GEAR & CARE CATALOG

import * as THREE from 'three';
import {
  PET_TIER_BRACKETS,
  AQUARIUM_PET_FISH,
  WildlifeAndPetShopEngine
} from './WildlifeAndFishCatalog.js';
import { createProceduralPetGear } from './ProceduralPetAccessories.js';

export const PET_GEAR_CATALOG = [
  // Collars & Neckwear
  { id: 'pgear_collar_basic', name: 'Classic Nylon Everyday Collar', subCat: 'Collars', slot: 'collar', price: 0, color: '#dc2626', desc: 'Free starter woven collar with silver D-ring.' },
  { id: 'pgear_collar_studded', name: 'Heavyweight Studded Leather Collar', subCat: 'Collars', slot: 'collar', price: 220, color: '#111827', desc: 'Matte-black leather band with chrome pyramid studs.' },
  { id: 'pgear_bandana_plaid', name: 'Plaid Streetwear Pet Bandana', subCat: 'Collars', slot: 'collar', price: 340, color: '#991b1b', desc: 'Triangular crimson & charcoal bandana tied around neck.' },
  { id: 'pgear_collar_neon', name: 'Neon Cyan LED Night-Runner Collar', subCat: 'Collars', slot: 'collar', price: 580, color: '#00E5FF', glow: true, desc: 'Glowing electric-cyan fiber-optic collar for night walks.' },
  { id: 'pgear_chain_rope', name: '14K Solid Gold Rope Pet Chain', subCat: 'Collars', slot: 'collar', price: 1400, color: '#F59E0B', glow: true, desc: 'Twisted solid gold chain scaled to your pet.' },
  { id: 'pgear_chain_cuban', name: 'Twooh Two Heavyweight Cuban Link Pet Chain', subCat: 'Collars', slot: 'collar', price: 6500, color: '#FFD76E', glow: true, desc: 'Brand signature mirror-polished gold Cuban link collar.' },
  // Headwear & Eyewear
  { id: 'pgear_hat_beanie', name: 'Mini Ribbed Knit Beanie', subCat: 'Headwear & Shades', slot: 'head', price: 180, color: '#334155', desc: 'Cuffed slate-grey knit beanie perched between ears.' },
  { id: 'pgear_hat_snapback', name: 'Tiny Flat-Brim Snapback Cap', subCat: 'Headwear & Shades', slot: 'head', price: 320, color: '#0f172a', desc: 'Mini black & cyan flat-brim cap.' },
  { id: 'pgear_hat_bucket', name: 'Sun-Shield Pet Bucket Hat', subCat: 'Headwear & Shades', slot: 'head', price: 360, color: '#d6b88d', desc: 'Wide-brim desert-tan canvas bucket hat.' },
  { id: 'pgear_shades_gold', name: 'Tiny Tinted Street Shades', subCat: 'Headwear & Shades', slot: 'head', price: 520, color: '#F59E0B', desc: 'Mini gold-wire rose-tinted sunglasses.' },
  { id: 'pgear_hat_propeller', name: 'Propeller Spinner Party Cap', subCat: 'Headwear & Shades', slot: 'head', price: 750, color: '#38BDF8', glow: true, desc: 'Multi-color cap with spinning top propeller.' },
  { id: 'pgear_crown_gold', name: 'Twooh Two 24K Gold Royal Pet Crown', subCat: 'Headwear & Shades', slot: 'head', price: 7500, color: '#FFD76E', glow: true, desc: 'Brand signature 24K gold spiked crown with sapphire gems.' },
  // Back Harnesses & Packs
  { id: 'pgear_harness_tac', name: 'Tactical Reflective Walk Harness', subCat: 'Harnesses & Packs', slot: 'back', price: 280, color: '#10B981', desc: 'Padded vest harness with emerald reflective safety strips.' },
  { id: 'pgear_pack_saddle', name: 'Mini Nylon Pet Saddlebag Backpack', subCat: 'Harnesses & Packs', slot: 'back', price: 480, color: '#1e293b', desc: 'Dual side-pocket utility pack strapped to pet.' },
  { id: 'pgear_wings_angel', name: 'Angel Wing Plush Harness', subCat: 'Harnesses & Packs', slot: 'back', price: 1650, color: '#f8fafc', glow: true, desc: 'Sculpted pearl-white feathered wings on a gold harness.' },
  { id: 'pgear_jetpack_mini', name: 'Twooh Two Mini Thruster Harness', subCat: 'Harnesses & Packs', slot: 'back', price: 8500, color: '#94a3b8', glow: true, desc: 'Brand signature twin-cylinder chrome booster pack.' },
  // Home Pet Care Gear (Perks & Boosts)
  { id: 'pgear_care_bowls', name: 'Stainless Steel Food & Water Bowls', subCat: 'Home Pet Care', slot: 'care', price: 120, color: '#cbd5e1', desc: 'Dual chrome bowls on a non-slip mat (+10% Pet Comfort).' },
  { id: 'pgear_care_feeder', name: 'Automatic Smart Feeder & Fountain', subCat: 'Home Pet Care', slot: 'care', price: 650, color: '#38BDF8', desc: 'Keeps pet hunger & hydration topped off automatically at home.' },
  { id: 'pgear_care_rope', name: 'Heavy-Duty Braided Rope & Squeak Toy', subCat: 'Home Pet Care', slot: 'care', price: 150, color: '#f43f5e', desc: 'Interactive play toy (+15 Happiness & Bond XP boost).' },
  { id: 'pgear_care_launcher', name: 'Automated Laser & Ball Launcher', subCat: 'Home Pet Care', slot: 'care', price: 850, color: '#10B981', desc: 'Entertains active pets automatically while you are out.' },
  { id: 'pgear_care_donut', name: 'Plush Memory-Foam Donut Pet Bed', subCat: 'Home Pet Care', slot: 'care', price: 320, color: '#d6b88d', desc: 'Cozy quilted round bed for faster pet energy recovery.' },
  { id: 'pgear_care_sofa', name: 'Luxury Velvet Canopy Pet Sofa', subCat: 'Home Pet Care', slot: 'care', price: 1800, color: '#881337', desc: 'Tufted miniature Chesterfield sofa (2x Pet Bond XP at home).' },
  { id: 'pgear_care_condo', name: 'Multi-Tier Carpeted Pet Condo', subCat: 'Home Pet Care', slot: 'care', price: 1250, color: '#64748b', desc: 'Scratching posts, perch platforms & hanging feather toy.' },
  { id: 'pgear_care_reef', name: 'LED Reef Aquarium Filter & Coral Kit', subCat: 'Home Pet Care', slot: 'care', price: 2200, color: '#00E5FF', desc: 'Upgrades your decorative home aquarium with glowing coral & bubbles.' }
];

export class TwoohTwoPetShopUI {

  constructor(scene, avatarMgr, state, helpers) {
    this.scene = scene;
    this.avatarMgr = avatarMgr;
    this.state = state;
    this.h = helpers;

    this.state.ownedPets = this.state.ownedPets || [];
    this.state.ownedAquariumFish = this.state.ownedAquariumFish || [];
    this.state.activePetUid = this.state.activePetUid || null;
    this.state.petMarketListings = this.state.petMarketListings || [];
    this.state.petShopRestock = this.state.petShopRestock || {
      expiresAt: 0,
      claimedThisCycle: false,
      slots: []
    };

    this.petMesh = null;
    this.petGear = null;
    this._ensureFreshRestock();
    this._syncEquippedPetOnBoot();
  }

  _ensureFreshRestock() {
    const now = Date.now();
    if (!this.state.petShopRestock.slots.length || now >= this.state.petShopRestock.expiresAt) {
      this.state.petShopRestock = {
        expiresAt: now + 6 * 60 * 60 * 1000,
        claimedThisCycle: false,
        slots: WildlifeAndPetShopEngine.generateSixHourRestock(12)
      };
    }
  }

  _syncEquippedPetOnBoot() {
    const active = this.state.ownedPets.find((p) => p.uid === this.state.activePetUid) || null;
    WildlifeAndPetShopEngine.syncHighRarityPetBuff(this.state, active);
    if (active) this._spawn3DPetFollower(active);
  }

  _spawn3DPetFollower(petRecord) {
    if (!this.scene || !this.avatarMgr?.playerRoot) return;
    if (this.petMesh) {
      this.petGear?.dispose();
      this.petGear = null;
      this.scene.remove(this.petMesh);
      this._disposePetMesh(this.petMesh);
      this.petMesh = null;
    }
    if (petRecord.species.tankOnly) return;

    const group = new THREE.Group();
    const colorMap = { Dog: '#D97706', Cat: '#94A3B8', Reptile: '#10B981', Bird: '#38BDF8', Mythic: '#F59E0B' };
    const mainColor = colorMap[petRecord.species.category] || '#38BDF8';
    const scale = petRecord.isBaby ? 0.65 : 1.0;

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.55 * scale, 0.42 * scale, 0.85 * scale),
      new THREE.MeshStandardMaterial({ color: mainColor, roughness: 0.45 })
    );
    body.position.y = 0.32 * scale;
    body.castShadow = true;

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.26 * scale, 12, 12),
      new THREE.MeshStandardMaterial({ color: mainColor, roughness: 0.4 })
    );
    head.position.set(0, 0.56 * scale, 0.42 * scale);

    if (petRecord.traitRarityPct > 75) {
      const aura = new THREE.Mesh(
        new THREE.TorusGeometry(0.45 * scale, 0.03, 8, 20),
        new THREE.MeshBasicMaterial({ color: '#F59E0B' })
      );
      aura.rotation.x = Math.PI / 2;
      aura.position.y = 0.08;
      group.add(aura);
    }

    group.add(body, head);
    const p = this.avatarMgr.playerRoot.position;
    group.position.set(p.x + 1.8, p.y, p.z - 1.2);
    this.scene.add(group);
    this.petMesh = group;
    this._sync3DPetGear();
  }

  _sync3DPetGear() {
    if (!this.petMesh) return;
    this.petGear?.dispose();
    const equipped = this.state.equippedPetGear || {};
    const items = [equipped.collar, equipped.head, equipped.back]
      .map((id) => PET_GEAR_CATALOG.find((item) => item.id === id))
      .filter(Boolean);
    this.petGear = createProceduralPetGear(this.petMesh, items);
  }

  _disposePetMesh(root) {
    const materials = new Set();
    root.traverse((child) => {
      child.geometry?.dispose();
      const list = Array.isArray(child.material) ? child.material : [child.material];
      list.forEach((material) => { if (material) materials.add(material); });
    });
    materials.forEach((material) => material.dispose());
  }

  updateFollower(elapsed, dt) {
    if (!this.petMesh || !this.avatarMgr?.playerRoot) return;
    const p = this.avatarMgr.playerRoot.position;
    const target = new THREE.Vector3(p.x + 1.8, p.y, p.z - 1.4);
    this.petMesh.position.lerp(target, Math.min(1, 5.5 * dt));
    this.petMesh.position.y = p.y + Math.abs(Math.sin(elapsed * 7)) * 0.12;
    this.petMesh.lookAt(p.x, this.petMesh.position.y, p.z);
  }
  adoptFromShop(slotId) {
    this._ensureFreshRestock();
    if (this.state.petShopRestock.claimedThisCycle) {
      return this.h.addToast('⏳ Limit 1 pet adoption per 6-hour restock cycle!', '#F59E0B');
    }
    const slot = this.state.petShopRestock.slots.find((s) => s.slotId === slotId);
    if (!slot || slot.claimedByPlayer) return;

    if ((this.state.cash || 0) < slot.adoptionPrice) {
      return this.h.addToast(`Need $${slot.adoptionPrice.toLocaleString()} Cash to adopt.`, '#FB7185');
    }

    this.h.logTx(`Twooh Two Pets: Adopted ${slot.isBaby ? 'Baby ' : ''}${slot.species.name}`, -slot.adoptionPrice);
    slot.claimedByPlayer = true;
    this.state.petShopRestock.claimedThisCycle = true;

    const petRecord = {
      uid: `pet_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      species: slot.species,
      isBaby: slot.isBaby,
      genetics: slot.genetics,
      traitRarityPct: slot.traitRarityPct,
      traitAdjustedAdultPrice: slot.traitAdjustedAdultPrice,
      kennelSellBackValue: slot.kennelSellBackValue,
      maxMarketListPrice: slot.maxMarketListPrice,
      isSerialized: false
    };

    this.state.ownedPets.push(petRecord);
    this.equipPet(petRecord.uid, true);

    const g = petRecord.genetics;
    this.h.addToast(
      `🎲 <strong>Traits Revealed (${petRecord.traitRarityPct}% Overall Rarity):</strong> ${g.temperament.label} • ${g.agility.label} • ${g.bondAffinity.label}${petRecord.traitRarityPct > 75 ? ' — ★ +1% Luck Buff Unlocked!' : ''}`,
      petRecord.traitRarityPct > 75 ? '#F59E0B' : '#38BDF8'
    );
    this.openPetShop('kennel');
  }

  equipPet(petUid, silent = false) {
    const pet = this.state.ownedPets.find((p) => p.uid === petUid) || null;
    this.state.activePetUid = pet ? pet.uid : null;
    const buffStatus = WildlifeAndPetShopEngine.syncHighRarityPetBuff(this.state, pet);

    if (pet) {
      this._spawn3DPetFollower(pet);
      if (!silent) {
        this.h.addToast(
          buffStatus.active
            ? `🐾 Equipped <strong>${pet.species.name}</strong> (${pet.traitRarityPct}% Rare — <strong>+1% Companion Luck Buff Active!</strong>)`
            : `🐾 Equipped <strong>${pet.species.name}</strong> (${pet.traitRarityPct}% Trait Rarity).`,
          buffStatus.active ? '#F59E0B' : '#38BDF8'
        );
      }
    } else if (this.petMesh) {
      this.petGear?.dispose();
      this.petGear = null;
      this.scene.remove(this.petMesh);
      this._disposePetMesh(this.petMesh);
      this.petMesh = null;
    }
    if (!silent) this.openPetShop('kennel');
  }

  sellPetToKennel(petUid) {
    const idx = this.state.ownedPets.findIndex((p) => p.uid === petUid);
    if (idx === -1) return;
    const pet = this.state.ownedPets[idx];
    this.state.ownedPets.splice(idx, 1);

    if (this.state.activePetUid === petUid) this.equipPet(null, true);
    this.h.logTx(`Kennel Sell-Back (50% Adult Value): ${pet.species.name}`, pet.kennelSellBackValue);
    this.h.addToast(`Sold ${pet.species.name} to Kennel for +$${pet.kennelSellBackValue.toLocaleString()} (50% Adult base parity).`, '#10B981');
    this.openPetShop('kennel');
  }

  listRarePetOnMarket(petUid) {
    const idx = this.state.ownedPets.findIndex((p) => p.uid === petUid);
    if (idx === -1) return;
    const pet = this.state.ownedPets[idx];
    const maxPrice = pet.maxMarketListPrice;
    const check = WildlifeAndPetShopEngine.validateRarePetMarketPrice(pet, maxPrice);
    if (!check.ok) return this.h.addToast(`⚠️ ${check.reason}`, '#FB7185');

    this.state.ownedPets.splice(idx, 1);
    if (this.state.activePetUid === petUid) this.equipPet(null, true);

    this.state.petMarketListings.unshift({
      listingId: `pm_${Date.now()}`,
      pet,
      listPrice: check.listPrice,
      seller: this.state.playerName || 'Runner_202'
    });
    this.h.addToast(`📈 Listed <strong>${pet.species.name}</strong> (${pet.traitRarityPct}% Rare) on P2P Market for $${check.listPrice.toLocaleString()} (+25% max profit)!`, '#10B981');
    this.openPetShop('market');
  }

  buyAquariumFish(fishId) {
    const fish = AQUARIUM_PET_FISH.find((f) => f.id === fishId);
    if (!fish) return;
    if ((this.state.cash || 0) < fish.price) return this.h.addToast(`Need $${fish.price.toLocaleString()} Cash.`, '#FB7185');
    this.h.logTx(`Aquarium Pet Fish: ${fish.name}`, -fish.price);
    this.state.ownedAquariumFish.push({ ...fish, purchasedAt: Date.now() });
    this.h.addToast(`🐠 Added <strong>${fish.name}</strong> to your Residence Aquarium Tank!`, '#38BDF8');
    this.openPetShop('aquarium');
  }
  openPetShopHub() {
    this.openPetShop('gear');
  }

  buyOrEquipPetGear(gearId, useCreditCard = false) {
    this.state.ownedPetApparel = Array.isArray(this.state.ownedPetApparel) ? this.state.ownedPetApparel : ['pgear_collar_basic'];
    this.state.equippedPetGear = this.state.equippedPetGear || { collar: 'pgear_collar_basic', head: null, back: null };

    const item = PET_GEAR_CATALOG.find((g) => g.id === gearId);
    if (!item) return;

    const owned = this.state.ownedPetApparel.includes(item.id) || item.price === 0;
    if (!owned) {
      if (useCreditCard && window.BankingAndCreditEngine) {
        const res = window.BankingAndCreditEngine.chargeCreditCard(this.state, item.price, `202 Pets Gear: ${item.name}`);
        if (!res.ok) return this.h.addToast(`💳 ${res.reason}`, '#F59E0B');
      } else {
        if ((this.state.cash || 0) < item.price) {
          return this.h.addToast(`🐾 Need $${item.price.toLocaleString()} Wallet Cash for ${item.name}!`, '#F59E0B');
        }
        this.h.logTx(`202 Pets Gear: ${item.name}`, -item.price);
      }
      this.state.ownedPetApparel.push(item.id);
    }

    if (item.slot !== 'care') {
      this.state.equippedPetGear[item.slot] = item.id;
      this._sync3DPetGear();
      this.h.addToast(`🐾 Equipped <strong>${item.name}</strong> on your pet!`, '#10B981');
    } else {
      this.h.addToast(`🏠 Added <strong>${item.name}</strong> to your home pet setup!`, '#10B981');
    }
    this.openPetShop('gear', this.activeGearSubCat || 'ALL');
  }

  _draw25DPetPreview() {
    const cvs = document.getElementById('u202-pet-25d-cvs');
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    const w = cvs.width, h = cvs.height;
    ctx.clearRect(0, 0, w, h);

    const eq = this.state.equippedPetGear || {};
    const collar = PET_GEAR_CATALOG.find((g) => g.id === eq.collar);
    const head = PET_GEAR_CATALOG.find((g) => g.id === eq.head);
    const back = PET_GEAR_CATALOG.find((g) => g.id === eq.back);

    // 2.5D Platform
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.beginPath(); ctx.ellipse(w / 2, h - 16, 44, 10, 0, 0, Math.PI * 2); ctx.fill();

    // Back Harness / Wings / Mini Thruster
    if (back) {
      ctx.fillStyle = back.color;
      if (back.id.includes('wings')) {
        ctx.beginPath(); ctx.ellipse(w / 2 - 14, 72, 18, 9, -0.5, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.beginPath(); ctx.roundRect(w / 2 - 18, 76, 26, 16, 5); ctx.fill();
      }
    }

    // Pet Body, Legs & Head (2.5D Side-3/4 Silhouette)
    ctx.fillStyle = '#D97706';
    ctx.fillRect(w / 2 - 22, 114, 9, 24);
    ctx.fillRect(w / 2 + 10, 114, 9, 24);
    ctx.beginPath(); ctx.roundRect(w / 2 - 28, 84, 54, 34, 14); ctx.fill();
    ctx.beginPath(); ctx.arc(w / 2 + 22, 74, 18, 0, Math.PI * 2); ctx.fill();
    // Ear & Eye
    ctx.fillStyle = '#92400e';
    ctx.beginPath(); ctx.ellipse(w / 2 + 14, 62, 6, 11, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#090d16';
    ctx.beginPath(); ctx.arc(w / 2 + 29, 71, 2.5, 0, Math.PI * 2); ctx.fill();

    // Collar / Chain
    if (collar) {
      ctx.strokeStyle = collar.color;
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(w / 2 + 10, 84); ctx.lineTo(w / 2 + 24, 96); ctx.stroke();
    }

    // Hat / Crown / Shades
    if (head) {
      ctx.fillStyle = head.color;
      if (head.id.includes('shades')) {
        ctx.fillRect(w / 2 + 22, 68, 16, 5);
      } else {
        ctx.beginPath(); ctx.arc(w / 2 + 22, 57, 13, Math.PI, 0); ctx.fill();
      }
    }
  }

  openPetShop(tab = 'restock', gearSubCat = null) {
    this._ensureFreshRestock();
    if (gearSubCat) this.activeGearSubCat = gearSubCat;
    this.activeGearSubCat = this.activeGearSubCat || 'ALL';
    const minsLeft = Math.max(1, Math.ceil((this.state.petShopRestock.expiresAt - Date.now()) / 60000));

    const nav = `
      <div style="display:flex; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
        <button class="btn ${tab === 'restock' ? 'active' : ''}" onclick="petShop.openPetShop('restock')">🏪 6h Restock (${minsLeft}m left)</button>
        <button class="btn ${tab === 'kennel' ? 'active' : ''}" onclick="petShop.openPetShop('kennel')">🐾 My Kennel (${this.state.ownedPets.length})</button>
        <button class="btn ${tab === 'gear' ? 'active' : ''}" onclick="petShop.openPetShop('gear')">🎽 Pet Gear &amp; Care</button>
        <button class="btn ${tab === 'market' ? 'active' : ''}" onclick="petShop.openPetShop('market')">📈 Rare+ P2P Market (${this.state.petMarketListings.length})</button>
        <button class="btn ${tab === 'aquarium' ? 'active' : ''}" onclick="petShop.openPetShop('aquarium')">🐠 Aquarium Fish (${this.state.ownedAquariumFish.length})</button>
      </div>
    `;

    if (tab === 'gear') {
      this.state.ownedPetApparel = Array.isArray(this.state.ownedPetApparel) ? this.state.ownedPetApparel : ['pgear_collar_basic'];
      this.state.equippedPetGear = this.state.equippedPetGear || { collar: 'pgear_collar_basic', head: null, back: null };
      const hasCard = Boolean(window.BankingAndCreditEngine?.getActiveCard?.(this.state));
      const cats = ['ALL', 'Collars', 'Headwear & Shades', 'Harnesses & Packs', 'Home Pet Care'];

      const subTabs = cats.map((c) => `
        <button class="btn ${this.activeGearSubCat === c ? 'active' : ''}" style="padding:3px 8px; font-size:10px;"
          onclick="petShop.openPetShop('gear', '${c}')">${c}</button>
      `).join('');

      const gearCards = PET_GEAR_CATALOG.filter((g) => this.activeGearSubCat === 'ALL' || g.subCat === this.activeGearSubCat).map((g) => {
        const owned = this.state.ownedPetApparel.includes(g.id) || g.price === 0;
        const equipped = g.slot !== 'care' && this.state.equippedPetGear[g.slot] === g.id;
        return `
          <div class="card" style="cursor:default; border-color:${equipped ? '#10B981' : (g.glow ? '#F59E0B' : '#334155')};">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
              <h4 style="font-size:12px;">${g.name}</h4>
              <span class="${owned ? 'emerald' : 'gold'}" style="font-size:11px;">${owned ? 'Owned' : `$${g.price.toLocaleString()}`}</span>
            </div>
            <p style="font-size:10.5px; color:#cbd5e1; margin-top:4px;">${g.desc}</p>
            <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:7px;">
              ${equipped
                ? '<span class="emerald" style="font-size:11px;">✓ Equipped on Pet</span>'
                : (owned
                  ? (g.slot === 'care'
                    ? '<span class="cyan" style="font-size:11px;">✓ Active in Home Setup</span>'
                    : `<button class="btn active" style="padding:4px 9px;" onclick="petShop.buyOrEquipPetGear('${g.id}', false)">Equip</button>`)
                  : `
                    <button class="btn active" style="padding:4px 9px;" onclick="petShop.buyOrEquipPetGear('${g.id}', false)">Buy Cash</button>
                    ${hasCard ? `<button class="btn" style="padding:4px 9px;" onclick="petShop.buyOrEquipPetGear('${g.id}', true)">💳 Card</button>` : ''}
                  `)
              }
            </div>
          </div>
        `;
      }).join('');

      this.h.openModal('🐾 Twooh Two Pets — 2.5D Gear & Care Catalog', nav + `
        <div style="display:flex; gap:12px; align-items:stretch; flex-wrap:wrap;">
          <div style="width:140px; flex-shrink:0; background:#090d16; border:1px solid #334155; border-radius:12px; padding:8px; text-align:center;">
            <div style="font-size:10px; font-weight:800; color:#38BDF8; margin-bottom:4px;">2.5D PET FIT</div>
            <canvas id="u202-pet-25d-cvs" width="124" height="155" style="display:block; margin:0 auto;"></canvas>
          </div>
          <div style="flex:1; min-width:240px;">
            <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:8px;">${subTabs}</div>
            <div class="grid-2" style="max-height:310px; overflow-y:auto;">${gearCards}</div>
          </div>
        </div>
      `);
      this._draw25DPetPreview();
      return;
    }


    if (tab === 'restock') {
      const cards = this.state.petShopRestock.slots.map((s) => {
        const tierInfo = PET_TIER_BRACKETS[s.species.tier];
        const g = s.genetics;
        return `
          <div class="card" style="cursor:default; border-color:#334155;">
            <h4>${s.isBaby ? '🍼 Baby ' : ''}${s.species.name} <span class="cyan">[Tier ${s.species.tier} ${tierInfo.name}]</span></h4>
            <p style="font-size:11px; color:#cbd5e1;">
              Visible Physicals: <strong>${g.coatOrScaleMorph.label} • ${g.eyeHue.label} Eyes • ${g.buildSize.label}</strong>
            </p>
            <p style="font-size:10.5px; color:#F59E0B; margin-top:3px;">
              🔒 Hidden Traits (3/6): <strong>Temperament: ??? • Agility: ??? • Bond: ???</strong> <em>(Rolled on adoption)</em>
            </p>
            <button class="btn active" style="margin-top:6px; width:100%;" ${s.claimedByPlayer || this.state.petShopRestock.claimedThisCycle ? 'disabled' : ''}
                    onclick="petShop.adoptFromShop('${s.slotId}')">
              ${s.claimedByPlayer ? 'Adopted' : `Adopt ($${s.adoptionPrice.toLocaleString()})`}
            </button>
          </div>
        `;
      }).join('');

      return this.h.openModal('🐾 Twooh Two Pets — Origin Square (NE)', nav + `<div class="grid-2">${cards}</div>`);
    }

    if (tab === 'kennel') {
      const cards = this.state.ownedPets.map((p) => {
        const isActive = this.state.activePetUid === p.uid;
        const g = p.genetics;
        return `
          <div class="card" style="cursor:default; border-color:${isActive ? '#10B981' : '#334155'};">
            <h4>${p.isBaby ? '🍼 Baby ' : ''}${p.species.name} <span class="gold">[${p.traitRarityPct}% Rare]</span></h4>
            <p style="font-size:10.5px; color:#94a3b8;">
              ${g.coatOrScaleMorph.label} • ${g.eyeHue.label} • ${g.buildSize.label} • ${g.temperament.label} • ${g.agility.label} • ${g.bondAffinity.label}
            </p>
            <p style="font-size:11px; color:#cbd5e1; margin-top:2px;">${p.traitRarityPct > 75 ? '★ >75% Rare: Grants +1% Luck while equipped!' : 'Standard Companion (<=75% Trait Rarity)'}</p>
            <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">
              <button class="btn ${isActive ? 'active' : ''}" onclick="petShop.equipPet('${p.uid}')">${isActive ? '✓ Equipped' : 'Equip'}</button>
              <button class="btn" onclick="petShop.sellPetToKennel('${p.uid}')">Kennel Sell ($${p.kennelSellBackValue.toLocaleString()})</button>
              ${p.species.tier >= 3 ? `<button class="btn" onclick="petShop.listRarePetOnMarket('${p.uid}')">List P2P ($${p.maxMarketListPrice.toLocaleString()})</button>` : ''}
            </div>
          </div>
        `;
      }).join('') || '<p style="font-size:12px; color:#94a3b8;">No pets adopted yet. Visit the 6h Restock tab!</p>';

      return this.h.openModal('🐾 My Kennel & Active Companion', nav + `<div class="grid-2">${cards}</div>`);
    }

    if (tab === 'market') {
      const rows = this.state.petMarketListings.map((m) => `
        <div class="card" style="cursor:default;">
          <h4>${m.pet.species.name} <span class="gold">[Tier ${m.pet.species.tier} • ${m.pet.traitRarityPct}% Rare]</span></h4>
          <p style="font-size:11px; color:#cbd5e1;">Listed at $${m.listPrice.toLocaleString()} (Max +25% Profit Cap) • Seller: ${m.seller}</p>
        </div>
      `).join('') || '<p style="font-size:12px; color:#94a3b8;">No Rare+ (Tier 3+) pets listed on the P2P Market yet.</p>';

      return this.h.openModal('📈 Rare+ P2P Pet Market (Up to +25% Profit)', nav + `<div class="grid-2">${rows}</div>`);
    }

    const fishCards = AQUARIUM_PET_FISH.map((f) => `
      <div class="card" onclick="petShop.buyAquariumFish('${f.id}')">
        <h4>🐠 ${f.name}</h4>
        <p style="font-size:11px; color:#10B981;">Add to Home Aquarium Tank — $${f.price.toLocaleString()}</p>
      </div>
    `).join('');
    return this.h.openModal('🐠 Aquarium Pet Fish ($95 – $5,000)', nav + `<div class="grid-2">${fishCards}</div>`);
  }
}