// Universe202/Housing/InteriorDecorator25D.js
// SCULPTED 2.5D ISOMETRIC INTERIOR STUDIO + 40 FURNITURE & $10K+ ARCADE/CONSOLE CATALOG

export const HOME_FURNITURE_CATALOG = [
  // ================= 1. LIVING ROOM & LOUNGE (3 T1, 3 T2, 2 T3) =================
  { id: 'furn_loveseat', name: 'Compact Woven Loveseat Sofa', cat: 'Living Room', shape: 'sofa', price: 550, color: '#334155', accent: '#94a3b8', w: 2, h: 1, height: 22, perk: 'Restores Stamina at Home' },
  { id: 'furn_coffee_tbl', name: 'Simple Wood & Glass Coffee Table', cat: 'Living Room', shape: 'table', price: 320, color: '#78350f', accent: '#38BDF8', w: 1, h: 1, height: 12, perk: 'Living Room Accent' },
  { id: 'furn_cord_chair', name: 'Plush Corduroy Accent Armchair', cat: 'Living Room', shape: 'sofa', price: 420, color: '#92400e', accent: '#fbbf24', w: 1, h: 1, height: 22, perk: 'Quick Stamina Recovery' },
  { id: 'furn_cloud_sec', name: 'Modular Cloud L-Sectional Sofa', cat: 'Living Room', shape: 'sofa', price: 2400, color: '#e2e8f0', accent: '#38BDF8', w: 2, h: 1, height: 24, perk: 'Fast Stamina & Comfort Recovery' },
  { id: 'furn_chesterfield', name: 'Tufted Espresso Leather Chesterfield', cat: 'Living Room', shape: 'sofa', price: 3200, color: '#451a03', accent: '#F59E0B', w: 2, h: 1, height: 24, perk: 'Executive Lounge Comfort' },
  { id: 'furn_marble_media', name: 'Marble & Brushed-Steel Media Console', cat: 'Living Room', shape: 'tv', price: 1850, color: '#cbd5e1', accent: '#00E5FF', w: 2, h: 1, height: 28, perk: 'Streams Channel 1 News Boosts' },
  { id: 'furn_fireplace', name: 'Floating Marble & Gold Ember Fireplace', cat: 'Living Room', shape: 'fireplace', price: 5800, color: '#f8fafc', accent: '#f97316', w: 2, h: 1, height: 36, perk: 'Warm Ember Glow & Home Comfort' },
  { id: 'furn_velvet_pit', name: 'Sunken Velvet Pit-Lounge & LED Glow', cat: 'Living Room', shape: 'sofa', price: 9500, color: '#1e1b4b', accent: '#00E5FF', w: 2, h: 2, height: 22, perk: 'Maximum Home Energy Recovery' },

  // ================= 2. BEDROOM & LUXURY CLOSET (3 T1, 3 T2, 2 T3) =================
  { id: 'furn_queen_bed', name: 'Minimalist Walnut Platform Queen Bed', cat: 'Bedroom & Closet', shape: 'bed', price: 750, color: '#78350f', accent: '#f8fafc', w: 2, h: 2, height: 18, perk: 'Full Sleep Energy Reset' },
  { id: 'furn_dresser_blk', name: '4-Drawer Matte-Black Bedroom Dresser', cat: 'Bedroom & Closet', shape: 'cabinet', price: 480, color: '#111827', accent: '#64748b', w: 1, h: 1, height: 26, perk: 'Opens 2.5D Wardrobe' },
  { id: 'furn_garment_rack', name: 'Freestanding Metal Garment Rolling Rack', cat: 'Bedroom & Closet', shape: 'rack', price: 350, color: '#475569', accent: '#38BDF8', w: 1, h: 1, height: 34, perk: 'Quick Outfit Swap' },
  { id: 'furn_wing_king', name: 'Upholstered Velvet Wingback King Bed', cat: 'Bedroom & Closet', shape: 'bed', price: 2800, color: '#312e81', accent: '#FFD76E', w: 2, h: 2, height: 22, perk: 'Full Sleep Reset + Bonus Energy' },
  { id: 'furn_sneaker_wall', name: 'Backlit Glass Sneaker Display Wall', cat: 'Bedroom & Closet', shape: 'display', price: 3500, color: '#0f172a', accent: '#00E5FF', w: 2, h: 1, height: 42, perk: 'Showcases Equipped Kicks' },
  { id: 'furn_vanity_mirror', name: 'Illuminated Vanity & Full-Length Mirror', cat: 'Bedroom & Closet', shape: 'display', price: 1950, color: '#f8fafc', accent: '#FFD76E', w: 1, h: 1, height: 38, perk: 'Opens Wardrobe & Fit Preview' },
  { id: 'furn_canopy_king', name: 'Floating Canopy King Bed & Amber Cove', cat: 'Bedroom & Closet', shape: 'bed', price: 7800, color: '#090d16', accent: '#F59E0B', w: 2, h: 2, height: 28, perk: 'Penthouse Sleep & Stamina Surge' },
  { id: 'furn_202_vault', name: 'Twooh Two Walk-In Vault Wardrobe Showcase', cat: 'Bedroom & Closet', shape: 'display', price: 12000, color: '#090d16', accent: '#FFD76E', w: 2, h: 1, height: 46, perk: 'Brand Flagship Wardrobe & Jewelry Vault' },

  // ================= 3. KITCHEN, DINING & BAR (3 T1, 3 T2, 2 T3) =================
  { id: 'furn_bistro_set', name: 'Compact Round Bistro Table & 2 Chairs', cat: 'Kitchen & Bar', shape: 'table', price: 450, color: '#92400e', accent: '#e2e8f0', w: 1, h: 1, height: 18, perk: 'Home Dining Spot' },
  { id: 'furn_drip_coffee', name: 'Countertop Drip Coffee & Blender Station', cat: 'Kitchen & Bar', shape: 'counter', price: 380, color: '#1e293b', accent: '#10B981', w: 1, h: 1, height: 22, perk: 'Daily Morning Sprint Boost' },
  { id: 'furn_mini_fridge', name: 'Retro Mini-Fridge & Snack Cart', cat: 'Kitchen & Bar', shape: 'cabinet', price: 520, color: '#dc2626', accent: '#f8fafc', w: 1, h: 1, height: 24, perk: 'Quick Home Energy Snack' },
  { id: 'furn_chef_island', name: 'Stainless Chef\'s Prep Island & 3 Stools', cat: 'Kitchen & Bar', shape: 'counter', price: 2600, color: '#64748b', accent: '#38BDF8', w: 2, h: 1, height: 24, perk: '+10% Home Culinary XP' },
  { id: 'furn_oak_dining', name: '6-Seat Modern Oak & Leather Dining Set', cat: 'Kitchen & Bar', shape: 'table', price: 2950, color: '#78350f', accent: '#F59E0B', w: 2, h: 1, height: 20, perk: 'Full Crew Dining Table' },
  { id: 'furn_espresso_bar', name: 'Espresso Bar & Smoothie Station', cat: 'Kitchen & Bar', shape: 'counter', price: 1650, color: '#0f172a', accent: '#FFD76E', w: 1, h: 1, height: 26, perk: '+15% Daily Energy & Speed Surge' },
  { id: 'furn_marble_banquet', name: '8-Seat Formal Marble Banquet Table', cat: 'Kitchen & Bar', shape: 'table', price: 5400, color: '#f8fafc', accent: '#FFD76E', w: 2, h: 2, height: 20, perk: 'Mansion Banquet Dining' },
  { id: 'furn_spirit_bar', name: 'Backlit Glass Wine & Spirit Wall Bar', cat: 'Kitchen & Bar', shape: 'display', price: 7200, color: '#1e1b4b', accent: '#F59E0B', w: 2, h: 1, height: 42, perk: 'VIP Lounge Hosting Bar' },
  // ================= 4. GAME ROOM, TROPHIES & AQUARIUMS (3 T1, 3 T2, 2 T3) =================
  { id: 'furn_mini_foosball', name: 'Tabletop Mini-Foosball Game', cat: 'Game Room & Tanks', shape: 'table', price: 480, color: '#15803d', accent: '#f8fafc', w: 1, h: 1, height: 20, perk: 'Quick Home Recreation' },
  { id: 'furn_dartboard', name: 'Wall-Mounted Bristle Dartboard Cabinet', cat: 'Game Room & Tanks', shape: 'display', price: 360, color: '#78350f', accent: '#dc2626', w: 1, h: 1, height: 34, perk: 'Focus Practice' },
  { id: 'furn_fish_bowl', name: 'Starter Glass Freshwater Tank & Stand', cat: 'Game Room & Tanks', shape: 'aquarium', price: 600, color: '#0284c7', accent: '#00E5FF', w: 1, h: 1, height: 28, perk: 'Displays Pet Shop Aquarium Fish' },
  { id: 'furn_trophy_ped', name: 'Hardwood Trophy Display Pedestal', cat: 'Game Room & Tanks', shape: 'display', price: 1400, color: '#451a03', accent: '#FFD76E', w: 1, h: 1, height: 36, perk: 'Activates Earned Trophy XP Buffs' },
  { id: 'furn_air_hockey', name: 'Full-Size LED Air Hockey Table', cat: 'Game Room & Tanks', shape: 'table', price: 2200, color: '#0f172a', accent: '#00E5FF', w: 2, h: 1, height: 22, perk: 'Home Arcade Table' },
  { id: 'furn_panoramic_tank', name: 'Panoramic Built-In Freshwater Aquarium', cat: 'Game Room & Tanks', shape: 'aquarium', price: 4500, color: '#0369a1', accent: '#38BDF8', w: 2, h: 1, height: 34, perk: 'Displays Pet Shop Fish (+1% Coastal XP)' },
  { id: 'furn_pool_table', name: 'Regulation Slate Pool & Billiards Table', cat: 'Game Room & Tanks', shape: 'table', price: 5200, color: '#065f46', accent: '#F59E0B', w: 2, h: 1, height: 22, perk: 'Championship Home Billiards' },
  { id: 'furn_reef_wall', name: 'Floor-to-Ceiling Saltwater Reef Wall Tank', cat: 'Game Room & Tanks', shape: 'aquarium', price: 14500, color: '#0e7490', accent: '#00E5FF', w: 2, h: 1, height: 48, perk: 'Illuminated Reef Wall (+2% Coastal XP)' },

  // ================= 5. LIGHTING, RUGS & WALL ART (3 T1, 3 T2, 2 T3) =================
  { id: 'furn_geo_rug', name: 'Woven Geometric Area Rug', cat: 'Lighting & Art', shape: 'rug', price: 280, color: '#334155', accent: '#F59E0B', w: 2, h: 2, height: 2, perk: 'Floor Accent' },
  { id: 'furn_monstera', name: 'Potted Ceramic Monstera & Snake Plants', cat: 'Lighting & Art', shape: 'plant', price: 320, color: '#15803d', accent: '#f8fafc', w: 1, h: 1, height: 28, perk: 'Fresh Indoor Greenery' },
  { id: 'furn_tripod_lamp', name: 'Minimalist Matte-Black Tripod Floor Lamp', cat: 'Lighting & Art', shape: 'lamp', price: 350, color: '#111827', accent: '#fde047', w: 1, h: 1, height: 38, perk: 'Warm Ambient Lighting' },
  { id: 'furn_arc_lamp', name: 'Curved Brushed-Brass Arc Floor Lamp', cat: 'Lighting & Art', shape: 'lamp', price: 1150, color: '#F59E0B', accent: '#fef08a', w: 1, h: 1, height: 44, perk: 'Designer Overhead Glow' },
  { id: 'furn_gold_vinyl', name: 'Framed Gold Vinyl Record & Plaque Wall', cat: 'Lighting & Art', shape: 'display', price: 1800, color: '#111827', accent: '#FFD76E', w: 1, h: 1, height: 36, perk: 'Studio Collector Art' },
  { id: 'furn_neon_202', name: 'Custom Glowing #202 Neon Wall Sign', cat: 'Lighting & Art', shape: 'display', price: 2200, color: '#090d16', accent: '#00E5FF', w: 1, h: 1, height: 36, perk: 'Electric Cyan #202 Glow' },
  { id: 'furn_led_panels', name: 'Smart Color-Changing LED Wall Light Panels', cat: 'Lighting & Art', shape: 'display', price: 4600, color: '#1e1b4b', accent: '#a855f7', w: 2, h: 1, height: 38, perk: 'Dynamic Room Mood Glow' },
  { id: 'furn_chandelier', name: 'Multi-Tier Crystal Chandelier', cat: 'Lighting & Art', shape: 'lamp', price: 7500, color: '#f8fafc', accent: '#FFD76E', w: 1, h: 1, height: 48, perk: 'Luxury Penthouse Lighting' },

  // ================= 6. $10K+ DISTRICT ARCADE CABINETS & CONSOLES =================
  { id: 'arc_gridlock', name: '"Gridlock Derby" Upright Arcade Cabinet', cat: 'Arcades & Consoles', shape: 'arcade', price: 10500, color: '#111827', accent: '#f97316', w: 1, h: 1, height: 44, perk: 'Home Gridlock Practice (+Driving & Mechanic XP)' },
  { id: 'arc_superdome', name: '"Super Dome 3v3" Hardwood Arcade Cabinet', cat: 'Arcades & Consoles', shape: 'arcade', price: 12000, color: '#1e3a8a', accent: '#F59E0B', w: 1, h: 1, height: 44, perk: 'Home 3v3 Hoops Drills (+Sports & Athletics XP)' },
  { id: 'arc_xgames', name: '"X-Games & Halfpipe" Shred Arcade Cabinet', cat: 'Arcades & Consoles', shape: 'arcade', price: 13500, color: '#0f172a', accent: '#00E5FF', w: 1, h: 1, height: 44, perk: 'Home Trick Training (+Agility & Extreme XP)' },
  { id: 'arc_gogo', name: '"Go-Go Pocket Rhythm" Deluxe Sound Cabinet', cat: 'Arcades & Consoles', shape: 'arcade', price: 15000, color: '#881337', accent: '#FFD76E', w: 1, h: 1, height: 44, perk: 'Home Rhythm Practice (+Social & Rhythm XP)' },
  { id: 'arc_fishing', name: '"Potomac Bass & Pier" Angler Sim Cabinet', cat: 'Arcades & Consoles', shape: 'arcade', price: 16500, color: '#065f46', accent: '#38BDF8', w: 1, h: 1, height: 44, perk: 'Home Cast Timing Sim (+Coastal & Fishing XP)' },
  { id: 'con_4k_console', name: 'Next-Gen 4K Home Console & Dual Wireless Pads', cat: 'Arcades & Consoles', shape: 'tv', price: 11500, color: '#f8fafc', accent: '#38BDF8', w: 1, h: 1, height: 24, perk: 'Launches All 5 District Training Mini-Games' },
  { id: 'con_motion_sim', name: 'Pro Racing & Sports Motion-Sim Cockpit Rig', cat: 'Arcades & Consoles', shape: 'arcade', price: 24000, color: '#090d16', accent: '#10B981', w: 2, h: 1, height: 34, perk: 'Pro Gridlock & X-Games Sim (+Bonus Training XP)' },
  { id: 'arc_202_twin', name: 'Twooh Two Twin-Screen Deluxe Multi-Cade', cat: 'Arcades & Consoles', shape: 'arcade', price: 32000, color: '#090d16', accent: '#FFD76E', w: 2, h: 1, height: 46, perk: 'Flagship Multi-Cade (+Max Home Training XP)' }
];
export class InteriorDecorator25D {
  constructor(stage4System, onExitCallback = null) {
    this.sys = stage4System;
    this.onExit = onExitCallback;
    this.isOpen = false;
    this.animFrameId = null;

    this.tileW = 54;
    this.tileH = 27;
    this.gridCols = 8;
    this.gridRows = 8;

    this.themes = [
      { id: 'neo_deco', name: 'Neo-Deco Gold & Cyan', floorA: '#1A2234', floorB: '#222D44', wall: '#121826', trim: '#FFD76E' },
      { id: 'historic_brick', name: 'Historic Brick & Oak', floorA: '#5C3A28', floorB: '#6B4430', wall: '#7A2E2E', trim: '#FFF1DC' },
      { id: 'cherry_zen', name: 'Cherry Blossom Limestone', floorA: '#D8CFC4', floorB: '#CFC4B7', wall: '#E8D5D8', trim: '#00E5FF' }
    ];
    this.activeThemeIdx = 0;

    this.furnitureCatalog = HOME_FURNITURE_CATALOG;
    this.activeCat = 'ALL';
    this.selectedCatalogId = 'furn_loveseat';
    this.hoverCell = { col: 3, row: 3 };

    const st = window.state || {};
    st.ownedFurnitureIds = Array.isArray(st.ownedFurnitureIds) && st.ownedFurnitureIds.length
      ? st.ownedFurnitureIds
      : ['furn_loveseat', 'furn_queen_bed', 'furn_bistro_set'];
    st.placedHomeFurniture = Array.isArray(st.placedHomeFurniture)
      ? st.placedHomeFurniture
      : [{ catalogId: 'furn_loveseat', col: 1, row: 1 }, { catalogId: 'furn_queen_bed', col: 4, row: 1 }];

    this.placedItems = st.placedHomeFurniture;
    this._buildDOM();
  }

  _getOwnedItems() {
    const ownedIds = window.state?.ownedFurnitureIds || ['furn_loveseat', 'furn_queen_bed', 'furn_bistro_set'];
    return this.furnitureCatalog.filter((f) => ownedIds.includes(f.id));
  }

  buyFurnitureItem(itemId, useCreditCard = false) {
    const st = window.state || {};
    st.ownedFurnitureIds = Array.isArray(st.ownedFurnitureIds) ? st.ownedFurnitureIds : [];
    const item = this.furnitureCatalog.find((f) => f.id === itemId);
    if (!item || st.ownedFurnitureIds.includes(item.id)) return;

    if (useCreditCard && window.BankingAndCreditEngine) {
      const res = window.BankingAndCreditEngine.chargeCreditCard(st, item.price, `202 Home & Arcade: ${item.name}`);
      if (!res.ok) return window.helpers?.addToast?.(`💳 ${res.reason}`, '#F59E0B');
    } else {
      if ((st.cash || 0) < item.price) {
        return window.helpers?.addToast?.(`🛋️ Need $${item.price.toLocaleString()} Wallet Cash for ${item.name}!`, '#F59E0B');
      }
      window.helpers?.logTx?.(`202 Home & Arcade: ${item.name}`, -item.price);
    }

    st.ownedFurnitureIds.push(item.id);
    this.selectedCatalogId = item.id;
    window.saveState?.();
    window.helpers?.addToast?.(`🛋️ Purchased <strong>${item.name}</strong>! Place it anytime in My Residence.`, '#10B981');
    this.openCatalogModal(this.activeCat);
  }
  openCatalogModal(cat = null) {
    if (cat) this.activeCat = cat;
    const st = window.state || {};
    const ownedIds = st.ownedFurnitureIds || [];
    const hasCard = Boolean(window.BankingAndCreditEngine?.getActiveCard?.(st));
    const cats = ['ALL', 'Living Room', 'Bedroom & Closet', 'Kitchen & Bar', 'Game Room & Tanks', 'Lighting & Art', 'Arcades & Consoles'];

    const tabsHtml = cats.map((c) => `
      <button class="btn ${this.activeCat === c ? 'active' : ''}" style="padding:4px 8px; font-size:10.5px;"
        onclick="window.interiorDecorator.openCatalogModal('${c}')">${c}</button>
    `).join('');

    const cardsHtml = this.furnitureCatalog.filter((f) => this.activeCat === 'ALL' || f.cat === this.activeCat).map((item) => {
      const owned = ownedIds.includes(item.id);
      const isArcade = item.cat === 'Arcades & Consoles';
      return `
        <div class="card" style="cursor:default; border-color:${owned ? '#10B981' : (isArcade ? '#F59E0B' : '#334155')};">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
            <h4 style="font-size:12px;">${item.name}</h4>
            <span class="${owned ? 'emerald' : 'gold'}" style="font-size:11px;">${owned ? 'Owned' : `$${item.price.toLocaleString()}`}</span>
          </div>
          <p style="font-size:10.5px; color:#38BDF8; margin-top:3px; font-weight:700;">★ ${item.perk}</p>
          <div style="display:flex; gap:6px; margin-top:7px;">
            ${owned
              ? '<span class="emerald" style="font-size:11px;">✓ Ready in Residence Inventory</span>'
              : `
                <button class="btn active" style="padding:4px 9px;" onclick="window.interiorDecorator.buyFurnitureItem('${item.id}', false)">Buy Cash</button>
                ${hasCard ? `<button class="btn" style="padding:4px 9px;" onclick="window.interiorDecorator.buyFurnitureItem('${item.id}', true)">💳 Card</button>` : ''}
              `
            }
          </div>
        </div>
      `;
    }).join('');

    window.helpers?.openModal?.('🛋️ Twooh Two Home Furniture & $10k+ Arcades', `
      <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:10px;">${tabsHtml}</div>
      <div class="grid-2" style="max-height:360px; overflow-y:auto;">${cardsHtml}</div>
    `);
  }

  _buildDOM() {
    if (document.getElementById('u202-interior-overlay')) return;
    const wrap = document.createElement('div');
    wrap.id = 'u202-interior-overlay';
    wrap.style.cssText = 'position:fixed;inset:0;z-index:10005;display:none;flex-direction:column;background:radial-gradient(circle at center,#182032 0%,#0B0F19 100%);color:#FFF1DC;font-family:system-ui,sans-serif;';
    wrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 22px;background:rgba(12,16,26,0.92);border-bottom:1px solid rgba(255,215,110,0.4);flex-wrap:wrap;gap:8px;">
        <div><strong style="color:#FFD76E;" id="u202-int-title">MY RESIDENCE — 2.5D INTERIOR STUDIO</strong></div>
        <div style="display:flex;gap:8px;">
          <button id="u202-int-shop" class="btn active">🛒 Furniture &amp; Arcades</button>
          <button id="u202-int-theme" class="btn">🎨 Wall/Floor Theme</button>
          <button id="u202-int-exit" class="btn danger">✕ Exit</button>
        </div>
      </div>
      <div style="flex:1;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;"><canvas id="u202-int-canvas"></canvas></div>
      <div id="u202-int-toolbar" style="display:flex;gap:8px;justify-content:center;padding:10px;background:rgba(12,16,26,0.92);border-top:1px solid rgba(0,229,255,0.3);flex-wrap:wrap;max-height:110px;overflow-y:auto;"></div>
    `;
    document.body.appendChild(wrap);
    this.overlay = wrap;
    this.canvas = wrap.querySelector('#u202-int-canvas');
    this.ctx = this.canvas.getContext('2d');
    wrap.querySelector('#u202-int-shop').onclick = () => this.openCatalogModal();
    wrap.querySelector('#u202-int-theme').onclick = () => { this.activeThemeIdx = (this.activeThemeIdx + 1) % this.themes.length; };
    wrap.querySelector('#u202-int-exit').onclick = () => this.close();
    this.canvas.addEventListener('mousemove', (e) => this._handlePointerMove(e));
    this.canvas.addEventListener('click', (e) => this._handleCanvasClick(e));
    this.canvas.addEventListener('contextmenu', (e) => { e.preventDefault(); this._removeItemAt(this.hoverCell.col, this.hoverCell.row); });
    this._renderToolbar();
  }

  _renderToolbar() {
    const bar = this.overlay.querySelector('#u202-int-toolbar');
    bar.innerHTML = this._getOwnedItems().map((item) => `
      <button data-fid="${item.id}" style="padding:6px 11px;border-radius:10px;cursor:pointer;font-size:11px;font-weight:700;background:${item.id === this.selectedCatalogId ? 'rgba(255,215,110,0.28)' : 'rgba(255,255,255,0.06)'};color:#FFF1DC;border:1px solid ${item.id === this.selectedCatalogId ? '#FFD76E' : 'rgba(0,229,255,0.35)'};">
        ${item.name} <span style="color:#00E5FF;display:block;font-size:9.5px;">${item.perk}</span>
      </button>
    `).join('');
    bar.querySelectorAll('[data-fid]').forEach((btn) => {
      btn.onclick = () => { this.selectedCatalogId = btn.getAttribute('data-fid'); this._renderToolbar(); };
    });
  }
  open() {
    if (this.isOpen) return;
    const tier = window.state?.ownedResidenceTier || 1;
    const size = Math.min(10, 5 + tier);
    this.gridCols = size;
    this.gridRows = size;
    this._renderToolbar();
    this.overlay.querySelector('#u202-int-title').textContent = `MY RESIDENCE — 2.5D INTERIOR STUDIO (${size}x${size})`;
    this.overlay.style.display = 'flex';
    this.isOpen = true;
    window.presentationTransitions?.enter('home-interior');
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight - 135;
    this._loop();
  }

  close() {
    this.isOpen = false;
    this.overlay.style.display = 'none';
    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
    if (window.presentationTransitions?.isActive('home-interior')) {
      window.presentationTransitions.exit('home-interior');
    }
    window.saveState?.();
    if (typeof this.onExit === 'function') this.onExit();
  }

  _isoToScreen(col, row) {
    return {
      x: this.canvas.width / 2 + (col - row) * (this.tileW / 2),
      y: this.canvas.height * 0.28 + (col + row) * (this.tileH / 2)
    };
  }

  _screenToIso(sx, sy) {
    const dx = sx - this.canvas.width / 2;
    const dy = sy - this.canvas.height * 0.28;
    return {
      col: Math.floor((dx / (this.tileW / 2) + dy / (this.tileH / 2)) / 2),
      row: Math.floor((dy / (this.tileH / 2) - dx / (this.tileW / 2)) / 2)
    };
  }

  _handlePointerMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    const cell = this._screenToIso(e.clientX - rect.left, e.clientY - rect.top);
    if (cell.col >= 0 && cell.col < this.gridCols && cell.row >= 0 && cell.row < this.gridRows) this.hoverCell = cell;
  }

  _handleCanvasClick(e) {
    this._handlePointerMove(e);
    const { col, row } = this.hoverCell;
    const existingIdx = this.placedItems.findIndex((i) => i.col === col && i.row === row);
    if (existingIdx >= 0) { this.placedItems.splice(existingIdx, 1); window.saveState?.(); return; }
    const spec = this.furnitureCatalog.find((f) => f.id === this.selectedCatalogId) || this.furnitureCatalog[0];
    if (col + spec.w <= this.gridCols && row + spec.h <= this.gridRows) {
      this.placedItems.push({ catalogId: spec.id, col, row });
      window.saveState?.();
    }
  }

  _removeItemAt(col, row) {
    const idx = this.placedItems.findIndex((i) => i.col === col && i.row === row);
    if (idx >= 0) { this.placedItems.splice(idx, 1); window.saveState?.(); }
  }
  _drawTile(col, row, fillStyle, strokeStyle) {
    const { x, y } = this._isoToScreen(col, row);
    const hw = this.tileW / 2, hh = this.tileH / 2, ctx = this.ctx;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + hw, y + hh); ctx.lineTo(x, y + this.tileH); ctx.lineTo(x - hw, y + hh); ctx.closePath();
    ctx.fillStyle = fillStyle; ctx.fill(); ctx.strokeStyle = strokeStyle; ctx.lineWidth = 1; ctx.stroke();
  }

  _drawSculptedProp(col, row, spec) {
    const { x, y } = this._isoToScreen(col, row);
    const hw = (this.tileW / 2) * spec.w, hh = (this.tileH / 2) * spec.h, bh = spec.height, ctx = this.ctx;
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath(); ctx.ellipse(x, y + hh + 2, hw * 0.85, hh * 0.85, 0, 0, Math.PI * 2); ctx.fill();

    if (spec.shape === 'rug') {
      ctx.beginPath(); ctx.moveTo(x, y + 3); ctx.lineTo(x + hw - 4, y + hh); ctx.lineTo(x, y + hh * 2 - 3); ctx.lineTo(x - hw + 4, y + hh); ctx.closePath();
      ctx.fillStyle = spec.color; ctx.fill(); ctx.strokeStyle = spec.accent; ctx.lineWidth = 2; ctx.stroke(); return;
    }
    if (spec.shape === 'lamp' || spec.shape === 'plant') {
      ctx.fillStyle = spec.color; ctx.beginPath(); ctx.ellipse(x, y + hh, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = spec.color; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x, y + hh); ctx.quadraticCurveTo(x + 8, y + hh - bh * 0.6, x, y + hh - bh); ctx.stroke();
      ctx.fillStyle = spec.shape === 'lamp' ? spec.accent : '#16a34a';
      ctx.beginPath(); ctx.arc(x, y + hh - bh, spec.shape === 'lamp' ? 11 : 14, 0, Math.PI * 2); ctx.fill(); return;
    }

    const isAq = spec.shape === 'aquarium';
    ctx.beginPath(); ctx.moveTo(x - hw * 0.88, y + hh - bh); ctx.lineTo(x, y + hh * 1.88 - bh); ctx.lineTo(x, y + hh * 1.88); ctx.lineTo(x - hw * 0.88, y + hh); ctx.closePath();
    ctx.fillStyle = isAq ? 'rgba(14,116,144,0.72)' : spec.color; ctx.fill(); ctx.strokeStyle = spec.accent; ctx.lineWidth = 1.4; ctx.stroke();

    ctx.beginPath(); ctx.moveTo(x + hw * 0.88, y + hh - bh); ctx.lineTo(x, y + hh * 1.88 - bh); ctx.lineTo(x, y + hh * 1.88); ctx.lineTo(x + hw * 0.88, y + hh); ctx.closePath();
    ctx.fillStyle = isAq ? 'rgba(6,182,212,0.55)' : 'rgba(15,23,42,0.78)'; ctx.fill(); ctx.stroke();

    ctx.beginPath(); ctx.moveTo(x, y - bh + 2); ctx.lineTo(x + hw * 0.88, y + hh - bh); ctx.lineTo(x, y + hh * 1.88 - bh); ctx.lineTo(x - hw * 0.88, y + hh - bh); ctx.closePath();
    ctx.fillStyle = spec.color; ctx.fill(); ctx.stroke();

    if (spec.shape === 'sofa' || spec.shape === 'bed') {
      ctx.fillStyle = spec.accent;
      ctx.beginPath(); ctx.ellipse(x - 6, y + hh - bh + 2, 7, 4, -0.3, 0, Math.PI * 2); ctx.ellipse(x + 6, y + hh - bh + 2, 7, 4, 0.3, 0, Math.PI * 2); ctx.fill();
    } else if (spec.shape === 'arcade' || spec.shape === 'tv' || spec.shape === 'display') {
      ctx.fillStyle = spec.accent; ctx.beginPath(); ctx.roundRect(x - 10, y + hh - bh + 6, 20, 12, 3); ctx.fill();
    } else if (isAq) {
      ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.ellipse(x - 4, y + hh - bh * 0.45, 5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#FFF1DC'; ctx.font = 'bold 9.5px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(spec.name, x, y - bh - 5);
  }

  _loop() {
    if (!this.isOpen) return;
    const ctx = this.ctx, theme = this.themes[this.activeThemeIdx];
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const topPt = this._isoToScreen(0, 0), leftPt = this._isoToScreen(0, this.gridRows), rightPt = this._isoToScreen(this.gridCols, 0), wallH = 95;
    ctx.fillStyle = theme.wall; ctx.strokeStyle = theme.trim; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(topPt.x, topPt.y); ctx.lineTo(leftPt.x, leftPt.y); ctx.lineTo(leftPt.x, leftPt.y - wallH); ctx.lineTo(topPt.x, topPt.y - wallH); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(topPt.x, topPt.y); ctx.lineTo(rightPt.x, rightPt.y); ctx.lineTo(rightPt.x, rightPt.y - wallH); ctx.lineTo(topPt.x, topPt.y - wallH); ctx.closePath(); ctx.fill(); ctx.stroke();

    for (let r = 0; r < this.gridRows; r++) {
      for (let c = 0; c < this.gridCols; c++) {
        const isHover = c === this.hoverCell.col && r === this.hoverCell.row;
        this._drawTile(c, r, isHover ? 'rgba(0,229,255,0.45)' : ((c + r) % 2 === 0 ? theme.floorA : theme.floorB), 'rgba(255,255,255,0.08)');
      }
    }
    [...this.placedItems].sort((a, b) => (a.col + a.row) - (b.col + b.row)).forEach((item) => {
      const spec = this.furnitureCatalog.find((f) => f.id === item.catalogId);
      if (spec) this._drawSculptedProp(item.col, item.row, spec);
    });
    this.animFrameId = requestAnimationFrame(() => this._loop());
  }
}

window.HOME_FURNITURE_CATALOG = HOME_FURNITURE_CATALOG;
window.InteriorDecorator25D = InteriorDecorator25D;
