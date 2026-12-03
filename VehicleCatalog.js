// Universe202/Core/VehicleCatalog.js
// COMPLETE UNIVERSE #202 VEHICLE CATALOG — BASIC ARCHETYPE NAMES (LAND, WATER, PLANE & HELICOPTER)

export const VEHICLE_CATALOG = [
  // ================= LAND VEHICLES (14 STANDARD DISTRICT ARCHETYPES) =================
  { id: 'land_city_sedan', name: 'City Sedan', category: 'LAND', seats: 4, topSpeed: 98, handling: 76, price: 4500, hub: 'Foundry Row Auto', desc: 'Standard four-door daily sedan built for smooth city avenues.' },
  { id: 'land_utility_pickup', name: 'Utility Pickup', category: 'LAND', seats: 2, topSpeed: 92, handling: 70, price: 6800, hub: 'Foundry Row Auto', desc: 'Heavy-duty utility pickup truck for Trade Career hauling.' },
  { id: 'land_compact_hatch', name: 'Compact Hatchback', category: 'LAND', seats: 2, topSpeed: 105, handling: 84, price: 8200, hub: 'Blossom Motors', desc: 'Agile compact hatchback with tight street cornering.' },
  { id: 'land_drift_coupe', name: 'Street Drift Coupe', category: 'LAND', seats: 2, topSpeed: 124, handling: 88, price: 16500, hub: 'Gridlock Showroom', desc: 'Rear-wheel-drive sport coupe tuned for sideways control.' },
  { id: 'land_6seat_suv', name: '6-Seat SUV', category: 'LAND', seats: 6, topSpeed: 112, handling: 74, price: 22000, hub: 'Blossom Motors', desc: 'Full-size 6-seat crew & Twooh Two Ride XL SUV.' },
  { id: 'land_v8_muscle', name: 'V8 Muscle Car', category: 'LAND', seats: 2, topSpeed: 136, handling: 78, price: 29500, hub: 'Gridlock Showroom', desc: 'Classic V8 muscle car with heavy straight-line torque.' },
  { id: 'land_sport_roadster', name: 'Sport Roadster', category: 'LAND', seats: 2, topSpeed: 142, handling: 90, price: 42000, hub: 'Blossom Motors', desc: 'Open-top two-seat roadster built for evening cruises.' },
  { id: 'land_armored_rig', name: 'Armored Derby Rig', category: 'LAND', seats: 4, topSpeed: 108, handling: 68, price: 54000, hub: 'Gridlock Showroom', desc: 'Reinforced steel frame built for Gridlock Demolition Derby.' },
  { id: 'land_mid_supercar', name: 'Mid-Engine Supercar', category: 'LAND', seats: 2, topSpeed: 158, handling: 93, price: 88000, hub: 'Blossom Motors', desc: 'Mid-engine carbon supercar with high downforce.' },
  { id: 'land_electric_gt', name: 'Electric Performance Sedan', category: 'LAND', seats: 4, topSpeed: 162, handling: 92, price: 115000, hub: 'Origin Tech Motors', desc: 'Quad-motor electric sedan with instant acceleration.' },
  { id: 'land_vip_limo', name: 'Executive Limousine', category: 'LAND', seats: 6, topSpeed: 128, handling: 79, price: 145000, hub: 'Blossom Motors', desc: 'Extended executive limousine with tinted armored glass.' },
  { id: 'land_track_proto', name: 'Open-Wheel Track Racer', category: 'LAND', seats: 1, topSpeed: 176, handling: 96, price: 240000, hub: 'Gridlock Showroom', desc: 'Single-seat track racer engineered for Coliseum lap records.' },
  { id: 'land_hybrid_hyper', name: 'Twin-Turbo Hypercar', category: 'LAND', seats: 2, topSpeed: 194, handling: 97, price: 480000, hub: 'Origin Tech Motors', desc: 'Hybrid hypercar dominating long District straights.' },
  { id: 'land_collector_flagship', name: 'Collector Flagship Hypercar', category: 'LAND', seats: 2, topSpeed: 205, handling: 99, price: 950000, hub: 'Crown Vault Exotics', desc: 'Ultra-rare collector flagship reserved for top earners.' },

  // ================= WATER VEHICLES (SW WATERFRONT PIER) =================
  { id: 'water_jet_ski', name: 'Personal Jet Ski', category: 'WATER', seats: 2, topSpeed: 74, handling: 92, price: 9500, hub: 'The Waterfront Marina (SW)', desc: 'Nimble personal jet ski for high-speed channel runs.' },
  { id: 'water_speedboat', name: 'Offshore Speedboat', category: 'WATER', seats: 4, topSpeed: 96, handling: 85, price: 38000, hub: 'The Waterfront Marina (SW)', desc: 'Twin-hull performance speedboat for fast harbor crossings.' },
  { id: 'water_fishing_boat', name: 'Sonar Fishing Boat', category: 'WATER', seats: 4, topSpeed: 62, handling: 80, price: 52000, hub: 'The Waterfront Marina (SW)', desc: 'Equipped with deep-water sonar for bonus Angler Token catches.' },
  { id: 'water_luxury_yacht', name: 'Luxury Deck Yacht', category: 'WATER', seats: 8, topSpeed: 78, handling: 74, price: 420000, hub: 'The Waterfront Marina (SW)', desc: 'Floating luxury yacht with helipad deck and lounge.' },

  // ================= PLANES (DISTRICT AIRFIELD & HARBOR RUNWAY) =================
  { id: 'plane_prop_plane', name: 'Light Prop Plane', category: 'PLANE', seats: 2, topSpeed: 165, handling: 86, price: 95000, hub: 'Twooh Two Airfield', desc: 'Single-engine prop plane capable of short runway landings.' },
  { id: 'plane_stunt_plane', name: 'Aerobatic Stunt Plane', category: 'PLANE', seats: 1, topSpeed: 190, handling: 96, price: 185000, hub: 'Twooh Two Airfield', desc: 'High-roll-rate stunt monoplane with smoke trail toggles.' },
  { id: 'plane_twin_jet', name: 'Light Twin-Jet', category: 'PLANE', seats: 6, topSpeed: 285, handling: 84, price: 550000, hub: 'Twooh Two Airfield', desc: 'Fast twin-turbine light jet for rapid cross-map flights.' },
  { id: 'plane_executive_jet', name: 'Executive Private Jet', category: 'PLANE', seats: 10, topSpeed: 340, handling: 82, price: 1450000, hub: 'Crown Vault Hangar', desc: 'Long-range flagship private jet with supersonic cruise.' },

  // ================= HELICOPTERS (ROOFTOP HELIPADS & MARINA DECKS) =================
  { id: 'heli_news_chopper', name: 'News Helicopter', category: 'HELICOPTER', seats: 4, topSpeed: 148, handling: 91, price: 160000, hub: 'Twooh Two Helipad', desc: 'Hover-stabilized broadcast helicopter with panoramic glass cockpit.' },
  { id: 'heli_rescue_chopper', name: 'Heavy Rescue Helicopter', category: 'HELICOPTER', seats: 6, topSpeed: 172, handling: 88, price: 390000, hub: 'Twooh Two Helipad', desc: 'Twin-turbine utility helicopter with rapid vertical climb.' },
  { id: 'heli_vip_stealth', name: 'VIP Stealth Helicopter', category: 'HELICOPTER', seats: 4, topSpeed: 210, handling: 95, price: 1100000, hub: 'Crown Vault Hangar', desc: 'Low-noise matte-black VIP helicopter for penthouse pads.' }
];

export class VehicleCatalogManager {
  static getByCategory(category) {
    if (!category || category === 'ALL') return VEHICLE_CATALOG;
    return VEHICLE_CATALOG.filter((v) => v.category === category);
  }

  static getById(vehicleId) {
    return VEHICLE_CATALOG.find((v) => v.id === vehicleId) || null;
  }

  static purchaseVehicle(state, vehicleId, helpers, useCreditCard = false) {
    const item = this.getById(vehicleId);
    if (!item) return { ok: false, reason: 'Vehicle not found in catalog.' };

    state.ownedVehicles = state.ownedVehicles || [];
    if (state.ownedVehicles.includes(item.id)) {
      return { ok: false, reason: `You already own the ${item.name}!` };
    }

    if (useCreditCard && window.BankingAndCreditEngine) {
      const chargeRes = window.BankingAndCreditEngine.chargeCreditCard(
        state,
        item.price,
        `Dealership: ${item.name}`,
        'dealership'
      );
      if (!chargeRes.ok) return chargeRes;
    } else {
      if ((state.cash || 0) < item.price) {
        return { ok: false, reason: `Need $${item.price.toLocaleString()} Wallet Cash for the ${item.name}.` };
      }
      if (helpers?.logTx) {
        helpers.logTx(`Vehicle Purchase: ${item.name}`, -item.price);
      } else {
        state.cash -= item.price;
      }
    }

    state.ownedVehicles.push(item.id);
    if (state.unlockedPhoneApps) state.unlockedPhoneApps.chopShop = true;
    return { ok: true, vehicle: item };
  }
}

window.VEHICLE_CATALOG = VEHICLE_CATALOG;
window.VehicleCatalogManager = VehicleCatalogManager;
