// Universe202/World/LandmarkPortals.js
// 3D PROXIMITY [E] LANDMARK PORTALS + 4 QUADRANT ARCADES & FISHING SPOTS

import * as THREE from 'three';

export function attachLandmarkPortals(scene) {
   const DISTRICT_3D_PORTALS = [
    // Central Plaza Ring (Centered Dead-On at Each Entrance Doorway & Height)
    { id: 'portal_stage',   label: '🎷 Chuck Brown Plaza Live Stage (Center)', x: -4.2, y: 0.145, z: 5.5,  ry: Math.PI / 2, radius: 13, action: () => window.tradeJobs?.openJobsDirectory?.() },
    { id: 'portal_theater', label: '🎬 Theater Two Entrance (North Plaza)',    x: 0,    y: 0.58,  z: 66.8, ry: 0,           radius: 13, action: () => window.miniGames?.openTheaterTwo?.() },
    { id: 'portal_casino',  label: '🎰 Chroma Club Casino & Hotel Entrance (West)', x: -66.5, y: 0.68, z: 0, ry: Math.PI / 2, radius: 14, action: () => window.casinoUI?.openCasinoHub?.() },
    { id: 'portal_mall',    label: '🏬 Twooh Two Galleria Mall — Central Shopping Hub (East)', x: 65.5, y: 0.68, z: -10, ry: Math.PI / 2, radius: 16, action: () => openCarryoutOrMall('MALL') },

    // 4 Quadrant Mini-Arcades (Centered Directly at Each Front Glass Door)
    { id: 'portal_arcade_nw', label: '🕹️ NW Mini-Arcade & TCG Lounge', x: -92.0, y: 0.15, z: 80.0,  ry: Math.PI / 4,  radius: 10, action: () => window.zimuUI?.openZimuHub?.('NW_MINI') },
    { id: 'portal_arcade_ne', label: '🕹️ NE Mini-Arcade & TCG Lounge', x: 92.0,  y: 0.15, z: 80.0,  ry: -Math.PI / 4, radius: 10, action: () => window.zimuUI?.openZimuHub?.('NE_MINI') },
    { id: 'portal_arcade_sw', label: '🕹️ SW Mini-Arcade & TCG Lounge', x: -92.0, y: 0.15, z: -80.0, ry: -Math.PI / 4, radius: 10, action: () => window.zimuUI?.openZimuHub?.('SW_MINI') },
    { id: 'portal_arcade_se', label: '🕹️ SE Mini-Arcade & TCG Lounge', x: 92.0,  y: 0.15, z: -80.0, ry: Math.PI / 4,  radius: 10, action: () => window.zimuUI?.openZimuHub?.('SE_MINI') },

    // 4 Quadrant Go-Go Carryout & Grill Spots (Centered Directly at Each Front Door)
    { id: 'portal_carryout_nw', label: '🍗 Go-Go Carryout & Grill (NW)', x: -76.1, y: 0.15, z: 63.9,  ry: Math.PI / 4,  radius: 10, action: () => openCarryoutOrMall('NW') },
    { id: 'portal_carryout_ne', label: '🍗 Go-Go Carryout & Grill (NE)', x: 76.1,  y: 0.15, z: 63.9,  ry: -Math.PI / 4, radius: 10, action: () => openCarryoutOrMall('NE') },
    { id: 'portal_carryout_sw', label: '🍗 Go-Go Carryout & Grill (SW)', x: -76.1, y: 0.15, z: -63.9, ry: -Math.PI / 4, radius: 10, action: () => openCarryoutOrMall('SW') },
    { id: 'portal_carryout_se', label: '🍗 Go-Go Carryout & Grill (SE)', x: 76.1,  y: 0.15, z: -63.9, ry: Math.PI / 4,  radius: 10, action: () => openCarryoutOrMall('SE') },

    // 4 Quadrant Twooh Two Bank & Realty Branches (Centered Directly at Each Front Vault Door)
    { id: 'portal_bank_nw', label: '🏦 Twooh Two Bank & Realty (NW)', x: -64.4, y: 0.15, z: 83.5,  ry: Math.PI / 4,  radius: 10, action: () => window.phone202?.openPhone?.('bank') },
    { id: 'portal_bank_ne', label: '🏦 Twooh Two Bank & Realty (NE)', x: 64.4,  y: 0.15, z: 83.5,  ry: -Math.PI / 4, radius: 10, action: () => window.phone202?.openPhone?.('bank') },
    { id: 'portal_bank_sw', label: '🏦 Twooh Two Bank & Realty (SW)', x: -64.4, y: 0.15, z: -83.5, ry: -Math.PI / 4, radius: 10, action: () => window.phone202?.openPhone?.('bank') },
    { id: 'portal_bank_se', label: '🏦 Twooh Two Bank & Realty (SE)', x: 64.4,  y: 0.15, z: -83.5, ry: Math.PI / 4,  radius: 10, action: () => window.phone202?.openPhone?.('bank') },

    // 4 Deep Outer Quadrant Main Flagships (Centered Directly Under Each Entrance Arch / Doorway)
    { id: 'portal_superdome', label: '🏟️ NW Flagship: The 202 Super Arena & Sports',       x: -204.8, y: 0.48, z: 204.8,  ry: -Math.PI / 4, radius: 9, action: () => window.miniGames?.openSuperDome?.() },
    { id: 'portal_arcade',    label: '🕹️ NE Flagship: Grand Twooh Two Arcade & ZIMU Arena', x: 211.0,  y: 0.58, z: 211.0,  ry: Math.PI / 4,  radius: 9, action: () => window.zimuUI?.openZimuHub?.('FLAGSHIP') },
    { id: 'portal_xgames',    label: '🛹 SW Flagship: X-Games & Snow Dome',                 x: -211.0, y: 0.58, z: -211.0, ry: Math.PI / 4,  radius: 9, action: () => window.miniGames?.openActivitiesHub?.() },
    { id: 'portal_ferry',     label: '⛴️ SW Waterfront Wharf & Elemental RPG Ferry',        x: -294.5, y: 0.62, z: -128.0, ry: Math.PI / 2,  radius: 14, action: () => window.rpgIsland?.boardWaterfrontFerry?.() },
    { id: 'portal_gridlock',  label: '🏁 SE Flagship: Gridlock Demolition Coliseum',        x: 204.2,  y: 0.58, z: -204.2, ry: -Math.PI / 4, radius: 9, action: () => window.motorDistrictUI?.openArenaHub?.('PARK') },

    // District Realty & Services (Centered Directly at Each Entrance)
    { id: 'portal_housing', label: '🏘️ District Realty & Mortgages (South Plaza HQ)', x: 0,   y: 0.15, z: -63,  ry: 0,           radius: 13, action: () => window.residenceMgr?.openRealEstateUI?.() },
    { id: 'portal_pets',    label: '🐾 Origin Square Pet Sanctuary (NE)',            x: 196, y: 0.15, z: 156,  ry: Math.PI / 2, radius: 13, action: () => window.petShop?.openPetShop?.('NE') },
    { id: 'portal_cars',    label: '🏎️ Gridlock Auto & Garage (SE)',                 x: 192, y: 0.15, z: -156, ry: Math.PI / 2, radius: 14, action: () => window.phone202?.openPhone?.('garage') },

       // 4 Waterfront Fishing Docks (Centered on Each Wooden Pier Deck)
    { id: 'portal_fish_nw', label: '🏞️ NW Rock Creek Fishing Pier',  x: -204, y: 0.76, z: 102.9,  ry: 0, radius: 13, action: () => window.miniGames?.openPierFishing?.('NW') },
    { id: 'portal_fish_ne', label: '🪷 NE Lotus Koi Pond Pier',       x: 204,  y: 0.76, z: 102.9,  ry: 0, radius: 13, action: () => window.miniGames?.openPierFishing?.('NE') },
    { id: 'portal_fish_sw', label: '🌊 SW Potomac Basin Lake Pier',   x: -204, y: 0.76, z: -102.9, ry: 0, radius: 13, action: () => window.miniGames?.openPierFishing?.('SW') },
    { id: 'portal_fish_se', label: '🌿 SE Anacostia River Cove Pier', x: 204,  y: 0.76, z: -102.9, ry: 0, radius: 13, action: () => window.miniGames?.openPierFishing?.('SE') },

      // Chuck Brown Pavilion 2nd-Floor Glass VIP Lounge Door (Balcony Terrace Entrance)
    { id: 'portal_vip_lounge', label: '👑 Glass VIP Sky Lounge (Balcony Door)', x: -7.75, y: 4.62, z: 15.9, ry: -1.5 + Math.PI / 2, radius: 4.5, action: () => openVipLoungeMenu() },

    // Library 202 Main Entrance (-46, -65.5)
    { id: 'portal_library', label: '📚 Library 202 — Equities, Archive & Learning Wing', x: -46, y: 0.58, z: -65.5, ry: 0, radius: 10, action: () => openLibraryHub() }
  ];

  // ============================================ LIBRARY 202 HELPERS (INTELLECT, NON-STACKING BARGAIN & 202X EQUITIES)
  function ensureLibraryState() {
    const st = window.state || (window.state = {});
    const today = new Date().toISOString().slice(0, 10);
    if (!st.library || typeof st.library !== 'object') {
      st.library = {
        intellectLevel: 1,
        intellectXp: 0,
        readIds: [],
        claimedMilestones: [],
        apexMath: 0,
        apexWord: 0,
        apexLogicJob: 0,
        lifetimeStockProfit: 0,
        volatileCapHit: false,
        studyDay: today,
        studyCountToday: 0,
        marketDay: today,
        tradesToday: 0,
        dailyProfit: 0,
        holdings: {}
      };
    }
    const lib = st.library;
    if (lib.studyDay !== today) { lib.studyDay = today; lib.studyCountToday = 0; }
    if (lib.marketDay !== today) { lib.marketDay = today; lib.tradesToday = 0; lib.dailyProfit = 0; }
    lib.readIds = Array.isArray(lib.readIds) ? lib.readIds : [];
    lib.claimedMilestones = Array.isArray(lib.claimedMilestones) ? lib.claimedMilestones : [];
    lib.holdings = lib.holdings && typeof lib.holdings === 'object' ? lib.holdings : {};
    return lib;
  }

  function grantIntellectXp(amount, label = 'Library Study') {
    const lib = ensureLibraryState();
    lib.intellectXp = (lib.intellectXp || 0) + amount;
    let leveledUp = false;
    while (lib.intellectLevel < 100) {
      const req = 100 + (lib.intellectLevel - 1) * 25;
      if (lib.intellectXp < req) break;
      lib.intellectXp -= req;
      lib.intellectLevel += 1;
      leveledUp = true;
    }
    if (leveledUp) {
      window.helpers?.addToast?.(`🎓 Intellect Level Up! Now Lv ${lib.intellectLevel} (+$${(lib.intellectLevel * 1000).toLocaleString()} Daily Equities Cap)`, '#FBBF24');
    } else {
      window.helpers?.addToast?.(`🧠 +${amount} Intellect XP (${label})`, '#38BDF8');
    }
    window.saveGameState?.();
  }

  // Non-Stacking Shopkeeper Bargain + Community Service Retail Discount Helper (Max 10%)
  window.applyLibraryRetailDiscount = (basePrice) => {
    const st = window.state || {};
    const lib = ensureLibraryState();
    const intLv = Math.min(100, Math.max(1, lib.intellectLevel || 1));
    const csLv = Number(st.communityService?.level || st.skills?.communityService?.level || 0);
    const csDisc = csLv >= 80 ? 5.0 : (csLv >= 40 ? 3.0 : 0.0);

    const attempts = Math.min(5, Math.floor((intLv - 1) / 20) + 1);
    const hitChance = Math.min(0.50, Math.max(0.05, 0.05 + intLv * 0.0045));
    const maxRoll = Math.min(10.0, Math.max(0.0, intLv / 10));

    let bestBargain = 0;
    for (let i = 0; i < attempts; i++) {
      if (Math.random() < hitChance && maxRoll > 0) {
        const rolled = 0.5 + Math.random() * Math.max(0, maxRoll - 0.5);
        if (rolled > bestBargain) bestBargain = Math.min(maxRoll, rolled);
      }
    }
    const finalPct = Math.min(10.0, Math.max(csDisc, bestBargain));
    const finalPrice = Math.max(1, Math.round(basePrice * (1 - finalPct / 100)));
    return {
      finalPrice,
      discountPct: Number(finalPct.toFixed(2)),
      source: bestBargain >= csDisc && bestBargain > 0 ? 'Shopkeeper Bargain' : (csDisc > 0 ? 'Community Service' : 'None')
    };
  };

  function getDailyEquitiesData() {
    const lib = ensureLibraryState();
    const dayStr = lib.marketDay;
    let seed = 0;
    for (let i = 0; i < dayStr.length; i++) seed = (seed * 31 + dayStr.charCodeAt(i)) >>> 0;
    const nextRand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

    const tickers = [
      { sym: 'MMB', name: 'Mumbo Sauce Corp', base: 42, risk: 'SAFE', desc: 'Staple culinary & carryout manufacturing empire.' },
      { sym: 'CPT', name: 'Capital Motors Inc', base: 68, risk: 'SAFE', desc: 'Tier 1–4 vehicle manufacturing & parts.' },
      { sym: 'TNT', name: 'TwoohTwo Energy', base: 54, risk: 'SAFE', desc: 'Citywide power grid & plaza illumination.' },
      { sym: 'KCK', name: '202 Kicks Flagship', base: 76, risk: 'SAFE', desc: 'Streetwear & limited sneaker drops.' },
      { sym: 'GGB', name: 'Go-Go Beats Ent.', base: 48, risk: 'SAFE', desc: 'Live amphitheaters & local music media.' },
      { sym: 'MET', name: 'District Metro Transit', base: 35, risk: 'SAFE', desc: 'Municipal rail & transit infrastructure.' },
      { sym: 'VLT', name: 'Volt-Neon Tech Labs', base: 92, risk: 'WILD', desc: 'Experimental neon mods & high-beta tech.' },
      { sym: 'CRW', name: 'Crown Vault Global', base: 115, risk: 'WILD', desc: 'High-risk Arcade Crown Vault holdings.' }
    ];

    const indices = [0, 1, 2, 3, 4, 5, 6, 7];
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(nextRand() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    const positiveSet = new Set(indices.slice(0, 5));

    return tickers.map((tk, idx) => {
      const isPos = positiveSet.has(idx);
      const maxSwing = tk.risk === 'WILD' ? 0.24 : 0.085;
      const minSwing = tk.risk === 'WILD' ? 0.07 : 0.015;
      const mag = minSwing + nextRand() * (maxSwing - minSwing);
      const pct = isPos ? mag : -mag * 0.72;
      const price = Math.max(5, Number((tk.base * (1 + pct)).toFixed(2)));
      return { ...tk, pct: Number((pct * 100).toFixed(2)), price };
    });
  }


  const LIBRARY_ARCHIVE_PART1 = [
    // 1. Heritage, History & Culture
    { id: 'hc_1', shelf: 'Heritage, History & Culture', mins: 5, xp: 35, title: 'The Pocket Change Revolution', author: 'District Archives', text: 'Charting the birth of Go-Go music in Washington, DC—from heavy conga polyrhythms and cowbell syncopation to Chuck Brown locking the continuous pocket beat.' },
    { id: 'hc_2', shelf: 'Heritage, History & Culture', mins: 4, xp: 30, title: 'The Blueprint of U Street', author: 'District Archives', text: 'Exploring the historic legacy of Black Broadway during the early-to-mid 20th century, spotlighting legendary jazz ballrooms and late-night diners.' },
    { id: 'hc_3', shelf: 'Heritage, History & Culture', mins: 7, xp: 45, title: 'Chroma & Culture: The 1970s Era', author: 'District Archives', text: 'An immersive look at community-driven movements, brick rowhouse architecture, and bold street-art murals across the capital.' },
    { id: 'hc_4', shelf: 'Heritage, History & Culture', mins: 4, xp: 30, title: 'The Midnight Siren of U Street', author: 'District Archives', text: 'The dramatic night Pearl Bailey stepped onto a Black Broadway stage in 1948, captivating a packed house with unmistakable poise.' },
    { id: 'hc_5', shelf: 'Heritage, History & Culture', mins: 3, xp: 25, title: 'The Day the Conga Spoke', author: 'District Archives', text: 'Tracking the hot summer afternoon in 1975 when percussive pocket grooves echoed across Malcolm X Park.' },
    { id: 'hc_6', shelf: 'Heritage, History & Culture', mins: 5, xp: 35, title: 'Paint the Block: Rowhouse Murals', author: 'District Archives', text: 'Investigating the colorful visual language painted across brick side-walls from 1982 to 1991.' },
    { id: 'hc_7', shelf: 'Heritage, History & Culture', mins: 6, xp: 40, title: 'Narrative of the Life of Frederick Douglass', author: 'Frederick Douglass (1845)', text: 'Selected chapters chronicling Frederick Douglass’s early years navigating Baltimore’s shipyards and forging an unbreakable voice.' },
    { id: 'hc_8', shelf: 'Heritage, History & Culture', mins: 5, xp: 35, title: 'Limestone & L’Enfant’s Grid', author: 'Civic Planning Desk', text: 'How diagonal grand avenues intersect classic neighborhood squares to create the signature geometry of the capital.' },
    { id: 'hc_9', shelf: 'Heritage, History & Culture', mins: 4, xp: 30, title: 'The Art of War (Selected Chapters)', author: 'Sun Tzu', text: 'Timeless strategic frameworks on positioning, patience, and knowing when to advance or hold your ground.' },
    { id: 'hc_10', shelf: 'Heritage, History & Culture', mins: 4, xp: 30, title: 'Meditations (Excerpts)', author: 'Marcus Aurelius', text: 'Stoic reflections on focus, discipline, and keeping a steady mind amidst noise and pressure.' },
    // 2. Inter-City & World Pipelines
    { id: 'ip_1', shelf: 'Inter-City & World Pipelines', mins: 6, xp: 40, title: 'The 95 North Pipeline: Philly to the District', author: 'Cultural Desk', text: 'Mapping how Philadelphia soul chord progressions collided with DC street funk along Interstate 95.' },
    { id: 'ip_2', shelf: 'Inter-City & World Pipelines', mins: 4, xp: 30, title: 'The Richmond Rhythm Bridge', author: 'Cultural Desk', text: 'Exploring the historic swap of talent between Virginia brass bands and District funk troupes.' },
    { id: 'ip_3', shelf: 'Inter-City & World Pipelines', mins: 5, xp: 35, title: 'Atlanta’s 808s & DC’s Pocket', author: 'Cultural Desk', text: 'Tracing how heavy low-end percussion structures bridge southern bass and mid-Atlantic pocket grooves.' },
    { id: 'ip_4', shelf: 'Inter-City & World Pipelines', mins: 5, xp: 35, title: 'Harlem to U Street: The Renaissance Line', author: 'Cultural Desk', text: 'How poets, jazz arrangers, and playwrights rode the Northeast rail corridor between New York and Washington, DC.' },
    { id: 'ip_5', shelf: 'Inter-City & World Pipelines', mins: 5, xp: 35, title: 'B&O Iron: The Baltimore Harbor Link', author: 'Industrial Archives', text: 'How the historic Baltimore & Ohio Railroad connected Chesapeake docks to inland markets.' },
    { id: 'ip_6', shelf: 'Inter-City & World Pipelines', mins: 6, xp: 40, title: 'Kingston Sound Systems to Block Parties', author: 'World Sound Desk', text: 'How outdoor mobile sound-system culture traveled across oceans to inspire block-party DJs worldwide.' },
    { id: 'ip_7', shelf: 'Inter-City & World Pipelines', mins: 5, xp: 35, title: 'Tokyo Midnight Vinyl & Jazz Kissaten', author: 'World Sound Desk', text: 'Inside Tokyo’s intimate listening cafes where rare American soul and jazz pressings are preserved like fine art.' },
    { id: 'ip_8', shelf: 'Inter-City & World Pipelines', mins: 5, xp: 35, title: 'Lagos Afrobeat & Polyrhythm Roots', author: 'World Sound Desk', text: 'Tracing the shared percussive DNA linking West African talking drums to modern urban pocket grooves.' },
    // 3. Sports — Fiction & Non-Fiction
    { id: 'sp_1', shelf: 'Sports — Fiction & Non-Fiction', mins: 5, xp: 35, title: 'Kings of the Asphalt: Summer League Legends', author: 'Sports Desk', text: 'Non-fiction chronicle of outdoor playground tournaments where local phenoms faced pros under chain-link backboards.' },
    { id: 'sp_2', shelf: 'Sports — Fiction & Non-Fiction', mins: 6, xp: 40, title: 'Heavy Gloves on 14th Street', author: 'Sports Desk', text: 'The true history of DC’s legendary neighborhood boxing gyms that produced world champions.' },
    { id: 'sp_3', shelf: 'Sports — Fiction & Non-Fiction', mins: 5, xp: 35, title: 'Overtime at the Complex (Fiction)', author: 'Big Two Press', text: 'Down two with four seconds left in the Sunday tournament final, a walk-on guard risks everything on a half-court heave.' },
    { id: 'sp_4', shelf: 'Sports — Fiction & Non-Fiction', mins: 5, xp: 35, title: 'Ninety Minutes in Rio & London (Fiction)', author: 'Big Two Press', text: 'Two rival street-futsal captains from across the Atlantic meet in an underground floodlit cage match.' },
    { id: 'sp_5', shelf: 'Sports — Fiction & Non-Fiction', mins: 4, xp: 30, title: 'The Anchor Leg (Fiction)', author: 'Big Two Press', text: 'A 400-meter relay sprinter fights through late-lap burn to chase down a ten-meter deficit at the tape.' },
    { id: 'sp_6', shelf: 'Sports — Fiction & Non-Fiction', mins: 5, xp: 35, title: 'Capital Ice & Hardwood Dynasty', author: 'Sports Desk', text: 'Recounting unforgettable championship runs across hockey, basketball, football, and baseball.' },
    // 4. Romance, Drama & Comedy
    { id: 'rd_1', shelf: 'Romance, Drama & Comedy', mins: 4, xp: 30, title: 'The Station Master’s Waltz (Romance)', author: 'Grand Central Press', text: 'A missed connection at Grand Central Terminal resolves years later on a southbound express train.' },
    { id: 'rd_2', shelf: 'Romance, Drama & Comedy', mins: 5, xp: 35, title: 'Love on the Late Shift (Drama/Romance)', author: 'Big Two Press', text: 'Two night-shift paramedics crossing the river bridges find loyalty and warmth amidst hectic city calls.' },
    { id: 'rd_3', shelf: 'Romance, Drama & Comedy', mins: 5, xp: 35, title: 'Extra Mumbo, Hold the Drama (Comedy)', author: 'Big Two Press', text: 'A rookie carryout delivery driver mixes up a mayor’s catering order with a neighborhood block party platter.' },
    { id: 'rd_4', shelf: 'Romance, Drama & Comedy', mins: 6, xp: 40, title: 'Letters From Kyoto Station (Romance)', author: 'World Fiction', text: 'Two architecture students leave sketchbook notes inside a shared library table drawer across semesters.' },
    { id: 'rd_5', shelf: 'Romance, Drama & Comedy', mins: 5, xp: 35, title: 'The Sunday Table (Family Drama)', author: 'Big Two Press', text: 'Three generations gather around a crowded rowhouse dining room to settle an old family recipe dispute.' }
  ];

  const LIBRARY_ARCHIVE_PART2 = [
    // 5. Urban, Mystery, Sci-Fi & Westerns
    { id: 'um_1', shelf: 'Urban, Mystery, Sci-Fi & Westerns', mins: 6, xp: 40, title: 'The Midnight Hand (Urban Thriller)', author: 'Big Two Press', text: 'A sharp night-owl trader notices an anomalous pattern on the volatile equities board just before midnight.' },
    { id: 'um_2', shelf: 'Urban, Mystery, Sci-Fi & Westerns', mins: 5, xp: 35, title: 'Concrete Horizon: 4 Cities at Dawn', author: 'World Vignettes', text: 'Interwoven slice-of-life stories following bakers, cab drivers, and street artists in London, Tokyo, New York, and DC.' },
    { id: 'um_3', shelf: 'Urban, Mystery, Sci-Fi & Westerns', mins: 7, xp: 45, title: 'The Iron Horse of the Potomac (Western)', author: 'Frontier Pulp', text: 'A period western heist aboard a steam locomotive hauling bullion down the mid-Atlantic gorge.' },
    { id: 'um_4', shelf: 'Urban, Mystery, Sci-Fi & Westerns', mins: 5, xp: 35, title: 'The Last Stagecoach Out of Richmond (Western)', author: 'Frontier Pulp', text: 'A tense standoff at a canyon relay post tests wit and nerve before sundown.' },
    { id: 'um_5', shelf: 'Urban, Mystery, Sci-Fi & Westerns', mins: 5, xp: 35, title: 'The Quantum 15-Minute Loop (Sci-Fi)', author: 'Chronos Press', text: 'A substation engineer accidentally traps a downtown plaza inside a repeating 15-minute clock cycle.' },
    { id: 'um_6', shelf: 'Urban, Mystery, Sci-Fi & Westerns', mins: 6, xp: 40, title: 'The Jade Dragon Express (Mystery)', author: 'World Mystery', text: 'An investigator traces a missing museum seal across cargo ports from Shanghai to the East Coast.' },
    // 6. Classics & 50-Poem Anthology
    { id: 'cl_1', shelf: 'Classics & 50-Poem Anthology', mins: 6, xp: 40, title: 'The Tell-Tale Heart', author: 'Edgar Allan Poe', text: 'Poe’s classic psychological thriller tracking guilt, heightened senses, and an unforgettable midnight confession.' },
    { id: 'cl_2', shelf: 'Classics & 50-Poem Anthology', mins: 8, xp: 50, title: 'The Red-Headed League (Sherlock Holmes)', author: 'Sir Arthur Conan Doyle', text: 'Sherlock Holmes unravels a bizarre society recruitment scheme hiding an underground bank vault tunnel.' },
    { id: 'cl_3', shelf: 'Classics & 50-Poem Anthology', mins: 5, xp: 35, title: 'The Necklace', author: 'Guy de Maupassant', text: 'A sharp, ironic tale of status, borrowed luxury, and a twist ending that reframes ten years of sacrifice.' },
    { id: 'cl_4', shelf: 'Classics & 50-Poem Anthology', mins: 5, xp: 35, title: 'The Gift of the Magi', author: 'O. Henry', text: 'A timeless New York story of selfless generosity and what true wealth actually means.' },
    { id: 'cl_5', shelf: 'Classics & 50-Poem Anthology', mins: 5, xp: 35, title: 'The Cop and the Anthem', author: 'O. Henry', text: 'A witty Manhattan satire following a winter wanderer whose plans go hilariously sideways.' },
    { id: 'cl_6', shelf: 'Classics & 50-Poem Anthology', mins: 7, xp: 45, title: 'Sweat', author: 'Zora Neale Hurston', text: 'A gripping regional classic celebrating resilience, sharp dialogue, and hard-earned dignity.' },
    { id: 'cl_7', shelf: 'Classics & 50-Poem Anthology', mins: 4, xp: 30, title: 'The Murders in the Rue Morgue (Excerpt)', author: 'Edgar Allan Poe', text: 'C. Auguste Dupin demonstrates analytical deduction in the world’s first modern detective mystery.' },
    { id: 'cl_8', shelf: 'Classics & 50-Poem Anthology', mins: 6, xp: 40, title: 'The Diamond as Big as the Ritz (Excerpt)', author: 'F. Scott Fitzgerald', text: 'Jazz-age prose exploring the dazzling, surreal illusions of unchecked material excess.' },
    { id: 'pm_dmv', shelf: 'Classics & 50-Poem Anthology', mins: 5, xp: 35, title: 'DMV & DC Verse Anthology (Poems #1–10)', author: 'Dunbar, Sterling Brown & Regional Poets', text: '10 rhythmic poems including Paul Laurence Dunbar’s "When Malindy Sings" and Sterling Brown’s "Southern Road".' },
    { id: 'pm_balt', shelf: 'Classics & 50-Poem Anthology', mins: 5, xp: 35, title: 'Baltimore Gothic & Lyric Verse (Poems #11–20)', author: 'Poe, Lizette Reese & Regional Voices', text: '10 atmospheric poems featuring Edgar Allan Poe’s "The Raven" and "The City in the Sea".' },
    { id: 'pm_ny', shelf: 'Classics & 50-Poem Anthology', mins: 5, xp: 35, title: 'Northeast & Civil Pipeline Verse (Poems #21–30)', author: 'Hughes, Whitman & McKay', text: '10 urban poems including Langston Hughes’s "The Weary Blues" and Walt Whitman’s "Crossing Brooklyn Ferry".' },
    { id: 'pm_emo', shelf: 'Classics & 50-Poem Anthology', mins: 4, xp: 30, title: 'Emotional & Dramatic Solos (Poems #31–40)', author: 'Poe, Teasdale & Classic Poets', text: '10 dramatic and reflective poems including "Annabel Lee" and Sara Teasdale’s "I Shall Not Care".' },
    { id: 'pm_hum', shelf: 'Classics & 50-Poem Anthology', mins: 4, xp: 30, title: 'Humor, Satire & Wit Verse (Poems #41–50)', author: 'Ogden Nash, Lear & Burgess', text: '10 lighthearted poems including Ogden Nash’s "The Boy Who Laughed at Santa Claus" and Edward Lear’s "The Owl and the Pussy-Cat".' },
    // 7. Graphic Novels & Comics
    { id: 'cm_1', shelf: 'Graphic Novels & Comics', mins: 4, xp: 30, title: 'The Golden Age District — Issues #1–5', author: 'Big Two Comics', text: 'Stylized gold-and-cyan illustrated panels following neighborhood heroes protecting mid-Atlantic blocks across eras.' },
    { id: 'cm_2', shelf: 'Graphic Novels & Comics', mins: 4, xp: 30, title: 'Neon Hearts — Issues #1–5', author: 'Big Two Comics', text: 'Contemporary illustrated romance following a late-night radio DJ and a custom car tuner.' },
    { id: 'cm_3', shelf: 'Graphic Novels & Comics', mins: 5, xp: 35, title: 'Chasing the Beat — Issues #1–5', author: 'Big Two Comics', text: 'A young percussionist practices pocket rhythms every night to earn a spot on the Chuck Brown Plaza stage.' },
    { id: 'cm_4', shelf: 'Graphic Novels & Comics', mins: 4, xp: 30, title: 'Classic Detective Pulps (1930s–40s Restorations)', author: 'Public Domain Vault', text: 'Restored vintage mystery comic strips challenging readers to spot visual clues in every panel.' }
  ];

  const LIBRARY_ARCHIVE_CATALOG = (() => {
    const items = [...LIBRARY_ARCHIVE_PART1, ...LIBRARY_ARCHIVE_PART2];
    const extraTitles = [
      ['Heritage, History & Culture', 'Harbor Lights & Chesapeake Tides', 'Maritime Desk'],
      ['Heritage, History & Culture', 'The Kyoto Lantern Maker', 'World Heritage'],
      ['Inter-City & World Pipelines', 'London Underground to Metro Center', 'Transit History'],
      ['Inter-City & World Pipelines', 'Seoul Street Food & Night Markets', 'Culinary Desk'],
      ['Sports — Fiction & Non-Fiction', 'The Ninth-Inning Splitter (Fiction)', 'Big Two Press'],
      ['Sports — Fiction & Non-Fiction', 'Slapshot on Frozen Pond (Fiction)', 'Big Two Press'],
      ['Romance, Drama & Comedy', 'Rain Over Dupont Circle (Romance)', 'Big Two Press'],
      ['Romance, Drama & Comedy', 'Midnight Bakery in Paris (Romance)', 'World Fiction'],
      ['Urban, Mystery, Sci-Fi & Westerns', 'Signal on 48.6 MHz (Mystery)', 'Big Two Press'],
      ['Urban, Mystery, Sci-Fi & Westerns', 'Neon Rain in Neo-Osaka (Sci-Fi)', 'World Sci-Fi']
    ];
    let seq = 1;
    while (items.length < 132) {
      const [shelf, baseTitle, author] = extraTitles[(seq - 1) % extraTitles.length];
      const vol = Math.floor((seq - 1) / extraTitles.length) + 1;
      items.push({
        id: `vol_${seq}`,
        shelf,
        mins: 4 + (seq % 5),
        xp: 28 + (seq % 4) * 5,
        title: vol > 1 ? `${baseTitle} — Vol. ${vol}` : baseTitle,
        author,
        text: `An engaging ${4 + (seq % 5)}-minute narrative entry in the ${shelf} collection, written with vivid storytelling.`
      });
      seq++;
    }
    return items;
  })();

  function getArchiveTheaterStatus() {
    const now = new Date();
    const hr = now.getHours();
    const min = now.getMinutes();
    const isDmvHour = hr % 4 === 0;
    if (min < 10) return { block: 'DC CORE ANCHOR — REEL 1 (:00–:10)', title: 'Urban Chocolate City: The Pocket & The Porch', desc: '10-minute deep dive into native block culture, U Street history, and Go-Go pocket percussion.', remaining: `${10 - min}m`, xp: 55 };
    if (min < 15) return { block: 'DC CORE ANCHOR — REEL 2 (:10–:15)', title: 'Classic Washington, DC: Monuments, Matchups & Melodies', desc: '5-minute feature covering Pierre L’Enfant’s blueprints, National Mall, Ben’s Chili Bowl, Duke Ellington, Marvin Gaye, and Capitals/Wizards/Nationals sports history.', remaining: `${15 - min}m`, xp: 40 };
    if (isDmvHour && min >= 45) {
      const sub = min < 50 ? { part: 'Reel 1 of 3 — Maryland (~5m)', title: 'Chesapeake Maritime & Suburban Rail Pipelines' } : (min < 55 ? { part: 'Reel 2 of 3 — Baltimore (~5m)', title: 'B&O Railroad Iron & Inner Harbor Grit' } : { part: 'Reel 3 of 3 — Virginia (~5m)', title: 'Old Dominion Borderland Trails & Blue Ridge Lines' });
      return { block: `4-HOUR DMV TRILOGY (:45–:00) • ${sub.part}`, title: sub.title, desc: '15-minute regional trilogy airing every 4 hours (5m Maryland, 5m Baltimore, 5m Virginia).', remaining: `${60 - min}m`, xp: 65 };
    }
    return { block: 'INTERSTITIAL DOCUMENTARY SLATE', title: 'Networks of Trade, Steam & Global Rhythm', desc: 'Historical documentaries tracing global trade routes, railway expansion, and percussive traditions.', remaining: `${(isDmvHour && min < 45 ? 45 : 60) - min}m`, xp: 45 };
  }

  function hasVipAccess() {
    const st = window.state || {};
    const inv = Array.isArray(st.inventory) ? st.inventory : [];
    return Boolean(st.vipPass || st.hasVipPass || inv.some((i) => String(i?.id || i).toLowerCase().includes('vip')));
  }

  function openVipLoungeMenu() {
    const st = window.state || (window.state = {});
    const isVip = hasVipAccess();
    const root = window.avatarMgr?.playerRoot;
    const insideLounge = root && root.position.y > 4.8 && root.position.x > -7.2 && root.position.x < 1.5;

    window.buyVipDayPass = () => {
      if ((st.cash || 0) < 2500) return window.helpers?.addToast?.('Need $2,500 Cash for a VIP All-Access Pass!', '#F59E0B');
      st.cash -= 2500;
      st.vipPass = true;
      window.helpers?.logTx?.('Chuck Brown VIP All-Access Pass', -2500);
      window.helpers?.addToast?.('👑 VIP All-Access Pass Unlocked!', '#FBBF24');
 // --- START: Remove Stray Closing Brace in World/LandmarkPortals.js ---
      window.saveGameState?.();
      openLibraryHub('EQUITIES');
    };

    window.launchStudyDesk = (deskType, diff) => {
// --- END: Remove Stray Closing Brace in World/LandmarkPortals.js ---

      if (lib.studyCountToday >= 20) {
        return window.helpers?.addToast?.('📚 Daily Study Soft Cap (20/20) reached! Come back tomorrow or read in the Archive.', '#F59E0B');
      }
      const xpMap = {
        MATH:  { Easy: 15, Medium: 35, Hard: 65, Apex: 110 },
        WORD:  { Easy: 15, Medium: 35, Hard: 65, Apex: 110 },
        LOGIC: { Easy: 20, Medium: 45, Hard: 75, Apex: 130 },
        JOB:   { Easy: 20, Medium: 45, Hard: 75, Apex: 130 }
      };
      const prompts = {
        MATH: {
          Easy:   { q: 'Oak Chalkboard: 18 + 27 = ?', opts: ['45', '43', '55'], ans: 0 },
          Medium: { q: 'Oak Chalkboard: 14 × 12 = ?', opts: ['156', '168', '172'], ans: 1 },
          Hard:   { q: 'Oak Chalkboard: 15% of $4,200 = ?', opts: ['$630', '$580', '$650'], ans: 0 },
          Apex:   { q: 'Oak Chalkboard: $10,000 compounded 10% for 2 cycles = ?', opts: ['$12,000', '$12,100', '$12,500'], ans: 1 }
        },
        WORD: {
          Easy:   { q: 'Typewriter Carrel: Which spelling is correct?', opts: ['Neighborhood', 'Neighberhood', 'Nieghborhood'], ans: 0 },
          Medium: { q: 'Typewriter Carrel: Synonym for "Resilient"?', opts: ['Fragile', 'Adaptable', 'Hesitant'], ans: 1 },
          Hard:   { q: 'Typewriter Carrel: Identify the preposition: "Trains run beneath the avenue."', opts: ['Trains', 'beneath', 'avenue'], ans: 1 },
          Apex:   { q: 'Typewriter Carrel: In DC Go-Go music, what anchors the continuous groove?', opts: ['The Pocket Beat', 'A Solo Aria', 'Waltz Tempo'], ans: 0 }
        },
        LOGIC: {
          Easy:   { q: 'Computer Lab: Complete sequence: 2, 4, 8, 16, __', opts: ['24', '32', '30'], ans: 1 },
          Medium: { q: 'Computer Lab: If Relay A powers B, and B powers C, what happens if A trips?', opts: ['Only A stops', 'B & C lose power', 'C stays lit'], ans: 1 },
          Hard:   { q: 'Computer Lab: Shortest loop across 4 quadrant nodes without repeating edges?', opts: ['Hamiltonian Cycle', 'Linear Stack', 'Binary Tree'], ans: 0 },
          Apex:   { q: 'Computer Lab: Balance node load: Input 120A split 2:1 across buses X and Y. Bus X = ?', opts: ['60A', '80A', '90A'], ans: 1 }
        },
        JOB: {
          Easy:   { q: 'Reference Desk (DMV): What does a flashing yellow traffic signal mean?', opts: ['Full Stop', 'Proceed with Caution', 'Speed Up'], ans: 1 },
          Medium: { q: 'Reference Desk (DMV): Right-of-way at an uncontrolled 4-way intersection goes to:', opts: ['Vehicle on the right', 'Fastest vehicle', 'Vehicle turning left'], ans: 0 },
          Hard:   { q: 'Reference Desk (Business): Revenue minus Cost of Goods Sold equals:', opts: ['Gross Profit', 'Net Liability', 'Dividend Yield'], ans: 0 },
          Apex:   { q: 'Reference Desk (Equities): Holding shares 60+ mins before selling avoids:', opts: ['Early Hold Lockouts', 'Dividend Payouts', 'Market Ticks'], ans: 0 }
        }
      };
      const item = prompts[deskType][diff];
      openLibraryHub('LEARNING', selectedShelf, null, { deskType, diff, xp: xpMap[deskType][diff], ...item });
    };

    window.submitStudyAnswer = (deskType, diff, pickedIdx, correctIdx, xpReward) => {
      if (pickedIdx !== correctIdx) {
        window.helpers?.addToast?.('❌ Incorrect — check the desk notes and try another module!', '#EF4444');
        return openLibraryHub('LEARNING');
      }
      lib.studyCountToday += 1;
      if (diff === 'Apex') {
        if (deskType === 'MATH') lib.apexMath = (lib.apexMath || 0) + 1;
        if (deskType === 'WORD') lib.apexWord = (lib.apexWord || 0) + 1;
        if (deskType === 'LOGIC' || deskType === 'JOB') lib.apexLogicJob = (lib.apexLogicJob || 0) + 1;
      }
      grantIntellectXp(xpReward, `${deskType} (${diff}) • ${lib.studyCountToday}/20 Today`);
      openLibraryHub('LEARNING');
    };

    window.watchArchiveTheaterReel = (xpReward) => {
      grantIntellectXp(xpReward, 'Archive Theater Screening');
      openLibraryHub('THEATER');
    };

    const MILESTONES = [
      { id: 'ms_int_10',  title: 'Intellect Lv 10: The Literate Runner', desc: '$1,000 + Bronze Quill Lapel Pin', ok: lib.intellectLevel >= 10, cash: 1000, cg: 0, item: 'Bronze Quill Lapel Pin' },
      { id: 'ms_int_25',  title: 'Intellect Lv 25: Reference Clerk', desc: '$5,000 + Academic Tweed Blazer', ok: lib.intellectLevel >= 25, cash: 5000, cg: 0, item: 'Academic Tweed Blazer' },
      { id: 'ms_int_50',  title: 'Intellect Lv 50: District Archivist', desc: '$15,000 + 100 CG + Cyan Smart-Glasses', ok: lib.intellectLevel >= 50, cash: 15000, cg: 100, item: 'Glowing Cyan Smart-Glasses' },
      { id: 'ms_int_75',  title: 'Intellect Lv 75: The Scholar', desc: '$35,000 + 250 CG + Pages of History Aura', ok: lib.intellectLevel >= 75, cash: 35000, cg: 250, item: 'Pages of History Aura' },
      { id: 'ms_int_100', title: 'Intellect Lv 100: The Paragon Mind', desc: '$100,000 + 500 CG + Crown of the District Fedora + [Grand Archivist]', ok: lib.intellectLevel >= 100, cash: 100000, cg: 500, item: 'Crown of the District Fedora' },
      { id: 'ms_bk_10',   title: 'Bookworm I (10 Unique Reads)', desc: '$2,000 + Classic Paperback Prop', ok: lib.readIds.length >= 10, cash: 2000, cg: 0, item: 'Classic Paperback Prop' },
      { id: 'ms_bk_40',   title: 'Archive Historian (40+ Unique Reads)', desc: '$12,500 + 150 CG + Chocolate City Classic Tee', ok: lib.readIds.length >= 40, cash: 12500, cg: 150, item: 'Chocolate City Classic Tee' },
      { id: 'ms_bk_100',  title: 'Universal Collector (100+ Archive Reads)', desc: '$50,000 + 300 CG + Infinite Ink Leather Trenchcoat', ok: lib.readIds.length >= 100, cash: 50000, cg: 300, item: 'Infinite Ink Leather Trenchcoat' },
      { id: 'ms_ap_math', title: 'Math Storm Master (25 Apex Clears)', desc: '$10,000 + Abacus Grid License Plate', ok: (lib.apexMath || 0) >= 25, cash: 10000, cg: 0, item: 'Abacus Grid Plate' },
      { id: 'ms_ap_word', title: 'Polyglot Runner (25 Apex Clears)', desc: '$10,000 + Typewriter Key Neck Chain', ok: (lib.apexWord || 0) >= 25, cash: 10000, cg: 0, item: 'Typewriter Key Chain' },
      { id: 'ms_ap_lgjb', title: 'Grid Architect (50 Logic/Job Apex Clears)', desc: '$20,000 + 200 CG + System Admin Vest', ok: (lib.apexLogicJob || 0) >= 50, cash: 20000, cg: 200, item: 'System Admin Utility Vest' },
      { id: 'ms_eq_50k',  title: 'The Venture Capitalist ($50k Holdings)', desc: '$15,000 + Ticker Tape Silk Scarf', ok: Object.entries(lib.holdings).reduce((s, [sym, p]) => s + p.shares * (market.find((m) => m.sym === sym)?.price || p.avgCost), 0) >= 50000, cash: 15000, cg: 0, item: 'Ticker Tape Silk Scarf' },
      { id: 'ms_eq_500k', title: 'The District Whale ($500k Lifetime Profit)', desc: '$75,000 + 400 CG + Gold Bullion Phone Skin', ok: (lib.lifetimeStockProfit || 0) >= 500000, cash: 75000, cg: 400, item: 'Gold Bullion Phone Skin' },
      { id: 'ms_eq_wild', title: 'The Perfect Day-Trade (Volatile Cap Hit)', desc: '$5,000 + High-Roller Orange Aviators', ok: Boolean(lib.volatileCapHit), cash: 5000, cg: 0, item: 'High-Roller Orange Aviators' }
    ];

    window.claimLibraryMilestone = (msId) => {
      const ms = MILESTONES.find((m) => m.id === msId);
      if (!ms || !ms.ok || lib.claimedMilestones.includes(msId)) return;
      lib.claimedMilestones.push(msId);
      st.cash = (st.cash || 0) + ms.cash;
      if (ms.cg > 0) st.crownGold = (st.crownGold || 0) + ms.cg;
      st.inventory = Array.isArray(st.inventory) ? st.inventory : [];
      st.inventory.push({ id: ms.id, name: ms.item, source: 'Library 202' });
      window.helpers?.logTx?.(`Library Milestone: ${ms.title}`, ms.cash);
      window.helpers?.addToast?.(`🏆 Claimed ${ms.title}! (+$${ms.cash.toLocaleString()}${ms.cg ? ` + ${ms.cg} CG` : ''} + ${ms.item})`, '#FBBF24');
      window.saveGameState?.();
      openLibraryHub('MILESTONES');
    };

    const nextReq = 100 + (lib.intellectLevel - 1) * 25;
    const bargainAttempts = Math.min(5, Math.floor((lib.intellectLevel - 1) / 20) + 1);
    const bargainHit = Math.min(50, 5 + lib.intellectLevel * 0.45).toFixed(1);
    const bargainMax = Math.min(10, lib.intellectLevel / 10).toFixed(1);

    const tabsHtml = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        <button class="btn ${activeTab === 'EQUITIES' ? 'active' : ''}" onclick="window.switchLibraryTab('EQUITIES')">📈 202X Equities</button>
        <button class="btn ${activeTab === 'ARCHIVE' ? 'active' : ''}" onclick="window.switchLibraryTab('ARCHIVE')">📚 Archive (${lib.readIds.length}/${LIBRARY_ARCHIVE_CATALOG.length})</button>
        <button class="btn ${activeTab === 'LEARNING' ? 'active' : ''}" onclick="window.switchLibraryTab('LEARNING')">🧠 Learning Wing (${lib.studyCountToday}/20)</button>
        <button class="btn ${activeTab === 'THEATER' ? 'active' : ''}" onclick="window.switchLibraryTab('THEATER')">🎞️ Archive Theater</button>
        <button class="btn ${activeTab === 'MILESTONES' ? 'active' : ''}" onclick="window.switchLibraryTab('MILESTONES')">🏆 Milestones</button>
      </div>
      <div style="background:#0f172a;border:1px solid #334155;border-radius:8px;padding:7px 10px;margin-bottom:10px;font-size:11px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
        <span>🧠 <strong>Intellect Lv ${lib.intellectLevel}/100</strong> (${lib.intellectXp}/${nextReq} XP)</span>
        <span>🛍️ Bargain: <strong>${bargainAttempts} tries @ ${bargainHit}%</strong> (up to <strong>${bargainMax}%</strong> off)</span>
        <span>📈 Daily Cap: <strong>$${Math.round(lib.dailyProfit).toLocaleString()} / $${dailyProfitCap.toLocaleString()}</strong></span>
      </div>
    `;

    let bodyHtml = '';
    if (activeTab === 'EQUITIES') {
      const settled = lib.dailyProfit >= dailyProfitCap;
      const cards = market.map((tk) => {
        const pos = lib.holdings[tk.sym];
        const isUp = tk.pct >= 0;
        const badge = tk.risk === 'SAFE'
          ? `<span style="background:#065f46;color:#34d399;padding:2px 6px;border-radius:4px;font-size:9.5px;font-weight:800;">SAFE / REALISTIC</span>`
          : `<span style="background:#7c2d12;color:#fb923c;padding:2px 6px;border-radius:4px;font-size:9.5px;font-weight:800;">HIGH-RISK / WILD</span>`;
        const maxShares = Math.max(1, Math.floor(maxBuyCap / tk.price));
        return `
          <div class="card" style="cursor:default;border-color:${tk.risk === 'WILD' ? '#f97316' : '#334155'};">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
              <strong>${tk.sym} — ${tk.name}</strong>
              ${badge}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;">
              <span class="gold" style="font-size:13px;">$${tk.price.toFixed(2)}</span>
              <span style="color:${isUp ? '#34d399' : '#f87171'};font-weight:800;font-size:11.5px;">${isUp ? '▲ +' : '▼ '}${tk.pct}%</span>
            </div>
            <p style="font-size:10.5px;color:#94a3b8;margin:4px 0;">${tk.desc}</p>
            ${pos ? `<div style="font-size:10.5px;color:#38BDF8;margin-bottom:5px;">Owned: ${pos.shares} sh @ $${pos.avgCost.toFixed(2)}</div>` : ''}
            <div style="display:flex;gap:5px;align-items:center;margin-top:4px;">
              <input id="qty_${tk.sym}" type="number" min="1" max="${maxShares}" value="5" style="width:54px;padding:4px;border-radius:6px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:11px;">
              <button class="btn active" style="background:#10b981;color:#022c22;padding:4px 8px;" ${settled || lib.tradesToday >= 3 ? 'disabled' : ''} onclick="window.buy202Stock('${tk.sym}', document.getElementById('qty_${tk.sym}').value)">BUY</button>
              ${pos ? `<button class="btn" style="background:#ef4444;color:#fff;padding:4px 8px;" onclick="window.sell202Stock('${tk.sym}')">SELL ALL</button>` : ''}
            </div>
          </div>`;
      }).join('');

      bodyHtml = `
        <div style="font-size:11px;color:${settled ? '#f87171' : '#cbd5e1'};margin-bottom:8px;">
          ${settled ? '🔒 <strong>SETTLEMENT MODE LOCKED:</strong> Daily net profit limit reached. Sales permitted; new buys unlock tomorrow.' : `Trades Today: <strong>${lib.tradesToday}/3</strong> • Max Single Buy: <strong>$${maxBuyCap.toLocaleString()}</strong> • Min Hold: <strong>1 Hour</strong>`}
        </div>
        <div class="grid-2" style="max-height:310px;overflow-y:auto;">${cards}</div>
      `;
    } else if (activeTab === 'ARCHIVE') {
      if (readingBookId) {
        const bk = LIBRARY_ARCHIVE_CATALOG.find((b) => b.id === readingBookId) || LIBRARY_ARCHIVE_CATALOG[0];
        bodyHtml = `
          <div class="card" style="cursor:default;border-color:#FBBF24;">
            <div style="font-size:10.5px;color:#38BDF8;font-weight:700;">${bk.shelf.toUpperCase()} • ${bk.mins}-MIN READ</div>
            <h3 style="margin:4px 0;color:#FBBF24;">${bk.title}</h3>
            <div style="font-size:11px;color:#94a3b8;margin-bottom:10px;">By ${bk.author}</div>
            <p style="font-size:12.5px;line-height:1.55;color:#f1f5f9;background:#0f172a;padding:12px;border-radius:8px;margin-bottom:12px;">${bk.text}</p>
            <div style="display:flex;gap:8px;">
              <button class="btn active" onclick="window.completeArchiveRead('${bk.id}')">✅ Finish Reading (+${bk.xp} Intellect XP)</button>
              <button class="btn" onclick="window.filterLibraryShelf('${selectedShelf}')">← Back to Shelf</button>
            </div>
          </div>`;
      } else {
        const shelves = ['ALL', ...new Set(LIBRARY_ARCHIVE_CATALOG.map((b) => b.shelf))];
        const shelfBar = shelves.map((sh) => `<button class="btn ${selectedShelf === sh ? 'active' : ''}" style="font-size:10px;padding:4px 7px;" onclick="window.filterLibraryShelf('${sh}')">${sh}</button>`).join('');
        const filtered = selectedShelf === 'ALL' ? LIBRARY_ARCHIVE_CATALOG : LIBRARY_ARCHIVE_CATALOG.filter((b) => b.shelf === selectedShelf);
        const list = filtered.slice(0, 48).map((bk) => {
          const done = lib.readIds.includes(bk.id);
          return `
            <div class="card" style="cursor:default;border-color:${done ? '#10B981' : '#334155'};">
              <div style="display:flex;justify-content:space-between;gap:4px;">
                <h4 style="font-size:11.5px;">${done ? '✅ ' : ''}${bk.title}</h4>
                <span style="font-size:10px;color:#38BDF8;">${bk.mins}m</span>
              </div>
              <div style="font-size:10px;color:#94a3b8;margin:3px 0;">${bk.author} • +${bk.xp} XP</div>
              <button class="btn active" style="padding:3px 8px;margin-top:4px;" onclick="window.openLibraryReader('${bk.id}')">📖 Read Entry</button>
            </div>`;
        }).join('');
        bodyHtml = `
          <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px;">${shelfBar}</div>
          <div class="grid-2" style="max-height:285px;overflow-y:auto;">${list}</div>
        `;
      }
    }

    else if (activeTab === 'LEARNING') {
      if (activeGame) {
        const btns = activeGame.opts.map((opt, idx) => `<button class="btn active" style="width:100%;text-align:left;margin-top:6px;" onclick="window.submitStudyAnswer('${activeGame.deskType}','${activeGame.diff}',${idx},${activeGame.ans},${activeGame.xp})">${opt}</button>`).join('');
        bodyHtml = `
          <div class="card" style="cursor:default;border-color:#38BDF8;">
            <div style="font-size:10.5px;color:#FBBF24;font-weight:800;">${activeGame.deskType} DESK • ${activeGame.diff.toUpperCase()} TIER (+${activeGame.xp} INTELLECT XP • ZERO CASH)</div>
            <h4 style="margin:8px 0;font-size:13px;">${activeGame.q}</h4>
            ${btns}
            <button class="btn" style="margin-top:10px;" onclick="window.switchLibraryTab('LEARNING')">Cancel</button>
          </div>`;
      } else {
        const desks = [
          { key: 'MATH',  name: '🪵 Math Storm (Oak Chalkboard Desks)', desc: 'Elementary arithmetic to compound interest equations.' },
          { key: 'WORD',  name: '⌨️ Word Sprint (Typewriter Carrels)', desc: 'Spelling, vocabulary, grammar & regional dialect mastery.' },
          { key: 'LOGIC', name: '🖥️ Logic Switch (Computer Lab Terminals)', desc: 'Circuit routing, sequences & grid network diagnostics.' },
          { key: 'JOB',   name: '📋 Job Ready (Reference Desks & DMV Prep)', desc: 'Driving permit rules, business terminology & equities logic.' }
        ];
        bodyHtml = `
          <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;">Environmental study stations award <strong>pure Intellect XP</strong> (0 Cash/Tokens) • Daily Soft Cap: <strong>${lib.studyCountToday}/20</strong></div>
          <div class="grid-2" style="max-height:300px;overflow-y:auto;">
            ${desks.map((d) => `
              <div class="card" style="cursor:default;border-color:#334155;">
                <h4 style="font-size:12px;">${d.name}</h4>
                <p style="font-size:10.5px;color:#94a3b8;margin:4px 0 8px;">${d.desc}</p>
                <div style="display:flex;gap:4px;flex-wrap:wrap;">
                  ${['Easy', 'Medium', 'Hard', 'Apex'].map((df) => `<button class="btn active" style="font-size:10px;padding:3px 7px;" onclick="window.launchStudyDesk('${d.key}','${df}')">${df}</button>`).join('')}
                </div>
              </div>`).join('')}
          </div>`;
      }
    } else if (activeTab === 'THEATER') {
      const show = getArchiveTheaterStatus();
      bodyHtml = `
        <div class="card" style="cursor:default;border-color:#FBBF24;margin-bottom:10px;">
          <div style="font-size:10.5px;color:#FBBF24;font-weight:800;">NOW PLAYING • ${show.block} (${show.remaining} left)</div>
          <h3 style="margin:5px 0;color:#38BDF8;">🎞️ ${show.title}</h3>
          <p style="font-size:12px;color:#cbd5e1;margin-bottom:10px;">${show.desc}</p>
          <button class="btn active" onclick="window.watchArchiveTheaterReel(${show.xp})">🍿 Watch Full Screening (+${show.xp} Intellect XP • Zero Cash)</button>
        </div>
        <div class="card" style="cursor:default;border-color:#334155;font-size:11px;color:#94a3b8;">
          <strong>Hourly Archive Theater Schedule:</strong><br>
          • <strong>:00–:10</strong> — Urban Chocolate City Reel (10m)<br>
          • <strong>:10–:15</strong> — Classic Washington, DC Reel: Monuments, Sports &amp; Entertainers (5m)<br>
          • <strong>:15–:45</strong> — Documentary Slate (30m)<br>
          • <strong>:45–:00 (Every 4 Hours)</strong> — 15-Min DMV Trilogy: Maryland (5m) → Baltimore (5m) → Virginia (5m)
        </div>`;
    } else if (activeTab === 'MILESTONES') {
      const msCards = MILESTONES.map((ms) => {
        const claimed = lib.claimedMilestones.includes(ms.id);
        return `
          <div class="card" style="cursor:default;border-color:${claimed ? '#10B981' : (ms.ok ? '#FBBF24' : '#334155')};">
            <h4 style="font-size:11.5px;">${claimed ? '✅ ' : (ms.ok ? '🌟 ' : '🔒 ')}${ms.title}</h4>
            <p style="font-size:10.5px;color:#38BDF8;margin:4px 0;">${ms.desc}</p>
            ${claimed
              ? `<button class="btn" disabled style="opacity:0.65;">Claimed</button>`
              : (ms.ok
                ? `<button class="btn active" onclick="window.claimLibraryMilestone('${ms.id}')">Claim Reward</button>`
                : `<button class="btn" disabled style="opacity:0.5;">In Progress</button>`)}
          </div>`;
      }).join('');
      bodyHtml = `<div class="grid-2" style="max-height:315px;overflow-y:auto;">${msCards}</div>`;
    }

   // --- START: Close openLibraryHub Properly in World/LandmarkPortals.js ---
    window.helpers?.openModal?.('📚 Library 202 — District #202 Intellectual & Equities Hub', `${tabsHtml}${bodyHtml}`);
  }

  const DISTRICT_FISHING_SPOTS = [];
// --- END: Close openLibraryHub Properly in World/LandmarkPortals.js ---



  function openCarryoutOrMall(mode) {
    const universal = [
      { id: 'food_mumbo_wings', name: '4-Piece Chicken Wings & Fries w/ Mumbo Sauce', price: 5000, desc: 'Crispy fried wings & fries drenched in sweet-tangy mumbo sauce.' },
      { id: 'food_half_half', name: 'Large Half & Half', price: 3500, desc: 'Chilled cup of half sweet iced tea, half fresh lemonade.' },
      { id: 'food_steak_cheese', name: 'Steak & Cheese Sub ("Fully Loaded" w/ Hots)', price: 2400, desc: 'Chopped ribeye, provolone, grilled onions, lettuce, tomato, mayo & hots.' },
      { id: 'food_half_smoke', name: 'All-Beef Half-Smoke w/ Chili, Mustard & Onions', price: 1800, desc: 'Split-grilled smoked sausage on a steamed bun with spicy chili & mustard.' }
    ];
    const quadMenus = {
      NE: [
        { id: 'food_steamed_shrimp', name: 'Old Bay Steamed Shrimp Basket (1/2 lb)', price: 3200, desc: 'Jumbo steamed shrimp seasoned heavily with Old Bay.' },
        { id: 'food_lake_trout', name: 'Crispy Lake Trout Box', price: 2100, desc: 'Golden cornmeal-fried fish fillets on white bread with hot sauce & fries.' },
        { id: 'food_chopped_cheese', name: 'Loaded Chopped Cheese Hero', price: 1500, desc: 'Seasoned ground beef chopped with melted American cheese & special sauce.' },
        { id: 'food_sp_fries', name: 'Seasoned Fries w/ Salt, Pepper & Ketchup', price: 500, desc: 'Crispy crinkle-cut fries dusted with salt, black pepper & ketchup.' }
      ],
      NW: [
        { id: 'food_crab_cake', name: 'Jumbo Lump Crab Cake Platter', price: 4200, desc: 'Broiled all-lump crab cake with remoulade, coleslaw & fries.' },
        { id: 'food_beef_tibs', name: 'Spiced Beef Tibs & Injera Platter', price: 2800, desc: 'Sautéed spiced beef strips served with warm injera bread.' },
        { id: 'food_rotisserie_half', name: 'Charcoal Rotisserie Half-Chicken & Yuca', price: 2200, desc: 'Wood-fired rotisserie half-chicken with yuca fries & herb sauces.' },
        { id: 'food_ham_biscuits', name: 'Country Ham & Cheddar Biscuits (2-Pc)', price: 850, desc: 'Warm buttermilk biscuits stuffed with hickory-smoked ham & cheddar.' }
      ],
      SW: [
        { id: 'food_softshell_crab', name: 'Crispy Soft-Shell Crab Sandwich', price: 3800, desc: 'Crispy fried whole soft-shell crab on brioche with seasoned aioli.' },
        { id: 'food_oyster_poboy', name: "Fried Oyster & Shrimp Po'Boy", price: 3000, desc: 'Golden fried oysters & shrimp on a toasted roll with shredded lettuce.' },
        { id: 'food_oldbay_wings', name: 'Old Bay Honey Butter Chicken Box', price: 1900, desc: 'Crispy fried chicken tossed in Old Bay & warm honey butter with fries.' },
        { id: 'food_whiting_sub', name: 'Crispy Fried Whiting Fish Sub', price: 1600, desc: 'Golden cornmeal-battered whiting fillets on a soft sub roll.' }
      ],
      SE: [
        { id: 'food_oxtails_mac', name: 'Braised Oxtails & Baked Mac Platter', price: 4500, desc: 'Slow-braised tender oxtails, rice & peas, and baked mac & cheese.' },
        { id: 'food_pit_beef', name: 'Pit Beef Sandwich w/ Tiger Sauce', price: 2600, desc: 'Charcoal-seared top round sliced thin on a Kaiser roll with tiger sauce.' },
        { id: 'food_pulled_pork', name: 'Hickory Pulled Pork & Vinegar BBQ Plate', price: 2000, desc: 'Slow-smoked pulled pork with tangy vinegar BBQ sauce & hushpuppies.' },
        { id: 'food_hot_tenders', name: 'Spicy Hot Chicken Tenders', price: 1200, desc: 'Crispy jumbo tenders brushed with cayenne glaze & pickles.' }
      ]
    };

    const isMall = mode === 'MALL';
    const rawList = isMall
      ? [...universal, ...quadMenus.NE, ...quadMenus.NW, ...quadMenus.SW, ...quadMenus.SE]
      : [...universal, ...(quadMenus[mode] || quadMenus.NE)];
    const menu = rawList.map((it) => ({ ...it, finalPrice: isMall ? Math.round(it.price * 1.02) : it.price }));

    window.buyMallOrCarryoutFood = (id) => {
      const item = menu.find((m) => m.id === id);
      const st = window.state || {};
      if (!item) return;
      if ((st.cash || 0) < item.finalPrice) return window.helpers?.addToast?.(`Need $${item.finalPrice.toLocaleString()} Cash!`, '#F59E0B');
      st.cash -= item.finalPrice;
      window.helpers?.logTx?.(`${isMall ? 'Galleria Food Court' : 'Go-Go Carryout'}: ${item.name}`, -item.finalPrice);
      window.helpers?.addToast?.(`🍗 Ordered <strong>${item.name}</strong>!`, '#10B981');
      openCarryoutOrMall(mode);
    };

    const cards = menu.map((it) => `
      <div class="card" style="cursor:default;border-color:${it.price >= 3500 ? '#F59E0B' : '#334155'};">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
          <h4 style="font-size:12px;">${it.name}</h4>
          <span class="gold" style="font-size:11.5px;">$${it.finalPrice.toLocaleString()}</span>
        </div>
        <p style="font-size:10.5px;color:#cbd5e1;margin-top:4px;">${it.desc}</p>
        <button class="btn active" style="padding:4px 9px;margin-top:7px;" onclick="window.buyMallOrCarryoutFood('${it.id}')">Order Cash</button>
      </div>`).join('');

    const nav = isMall ? `
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        <button class="btn active" onclick="window.openCarryoutOrMall('MALL')">🍗 Master Food Court (+2%)</button>
        <button class="btn" onclick="window.wardrobeUI?.openWardrobeHub('Tops','ALL')">👕 202 Threads &amp; Kicks</button>
        <button class="btn" onclick="window.wardrobeUI?.openWardrobeHub('Accessories','Chains')">💎 Fine Jewelry Vault</button>
        <button class="btn" onclick="window.petShop?.openPetShop?.('gear')">🐾 Pet Gear &amp; Care</button>
        <button class="btn" onclick="window.interiorDecorator?.openCatalogModal?.()">🛋️ Home &amp; $10k+ Arcades</button>
      </div>` : '';

    window.helpers?.openModal?.(isMall ? '🏬 Twooh Two Galleria — Central Shopping Hub' : `🍗 Go-Go Carryout & Grill (${mode})`, `${nav}<div class="grid-2" style="max-height:340px;overflow-y:auto;">${cards}</div>`);
  }
  window.openCarryoutOrMall = openCarryoutOrMall;

  const portalMeshes = [];
  DISTRICT_3D_PORTALS.forEach((p, idx) => {
    const isFishing = p.id.startsWith('portal_fish_');
    const isArcade = p.id.startsWith('portal_arcade');
    const colHex = isFishing ? 0x10b981 : (isArcade ? 0xa855f7 : 0x38bdf8);

    // Subtle, Compact Door-Threshold Light Strip (Replaces Large Pulsing Floor Ring)
    const stripGeo = new THREE.BoxGeometry(5.8, 0.035, 0.88);
    const stripMat = new THREE.MeshBasicMaterial({
      color: colHex,
      transparent: true,
      opacity: 0.65,
      toneMapped: false
    });
    const strip = new THREE.Mesh(stripGeo, stripMat);
      strip.position.set(p.x, p.y ?? 0.145, p.z);
    strip.rotation.y = p.ry ?? 0;
    scene.add(strip);
    portalMeshes.push({ mesh: strip, portal: p, idx });
  });


  let promptBanner = document.getElementById('u202-interact-prompt');
  if (!promptBanner) {
    promptBanner = document.createElement('div');
    promptBanner.id = 'u202-interact-prompt';
    promptBanner.style.cssText = `
      position: fixed; bottom: 165px; left: 50%; transform: translateX(-50%);
      z-index: 30; display: none; padding: 8px 18px; border-radius: 999px;
      background: rgba(15, 23, 42, 0.94); border: 1px solid #38BDF8;
      color: #f8fafc; font-size: 12.5px; font-weight: 700;
      box-shadow: 0 8px 24px rgba(0,0,0,0.6); cursor: pointer;
    `;
    document.body.appendChild(promptBanner);
  }

   // Mansion Ownership & 4-Car Showroom Garage Overlay Modal
  let mansionModal = document.getElementById('u202-mansion-modal');
  if (!mansionModal) {
    mansionModal = document.createElement('div');
    mansionModal.id = 'u202-mansion-modal';
    mansionModal.style.cssText = `
      position: fixed; inset: 0; z-index: 60; display: none; align-items: center; justify-content: center;
      background: rgba(2, 6, 23, 0.82); backdrop-filter: blur(6px); font-family: system-ui, sans-serif;
    `;
    document.body.appendChild(mansionModal);
  }

  function closeMansionModal() {
    mansionModal.style.display = 'none';
    if (window.state) window.state.pausedFor2DOverlay = false;
  }

  function openMansionTrigger(trig) {
    const st = window.state || (window.state = {});
    st.ownedMansions = Array.isArray(st.ownedMansions) ? st.ownedMansions : [];
    const info = window.MANSION_CATALOG?.[trig.estateId] || { name: 'Luxury Estate', price: 1500000, district: 'Residential' };
    const owned = st.ownedMansions.includes(trig.estateId);
    st.pausedFor2DOverlay = true;
    mansionModal.style.display = 'flex';

    if (!owned) {
      mansionModal.innerHTML = `
        <div style="width:min(440px,92vw);background:#0f172a;border:1px solid #f59e0b;border-radius:16px;padding:22px;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,0.75);">
          <div style="font-size:11px;letter-spacing:1.4px;color:#fbbf24;font-weight:800;">🔒 PRIVATE ESTATE • OWNERSHIP REQUIRED</div>
          <h2 style="margin:6px 0 4px;font-size:20px;">${info.name}</h2>
          <div style="font-size:12px;color:#94a3b8;margin-bottom:14px;">${info.district} • Includes 4-Car Showroom Garage & Motor Court</div>
          <div style="background:#1e293b;padding:12px;border-radius:10px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;color:#cbd5e1;">Estate Price</span>
            <span style="font-size:18px;font-weight:800;color:#34d399;">$${info.price.toLocaleString()}</span>
          </div>
          <div style="display:flex;gap:10px;">
            <button id="mansion-buy-btn" style="flex:1;padding:10px 14px;border:none;border-radius:10px;background:#10b981;color:#022c22;font-weight:800;cursor:pointer;">Buy Estate</button>
            <button id="mansion-close-btn" style="padding:10px 14px;border:1px solid #475569;border-radius:10px;background:transparent;color:#cbd5e1;font-weight:700;cursor:pointer;">Close</button>
          </div>
          <div id="mansion-buy-msg" style="margin-top:10px;font-size:12px;color:#f87171;"></div>
        </div>
      `;
      document.getElementById('mansion-close-btn').onclick = closeMansionModal;
      document.getElementById('mansion-buy-btn').onclick = () => {
        if ((st.cash || 0) >= info.price) {
          st.cash -= info.price;
          st.ownedMansions.push(trig.estateId);
          window.saveGameState?.();
          openMansionTrigger(trig);
        } else {
          document.getElementById('mansion-buy-msg').textContent = `Insufficient cash ($${(st.cash || 0).toLocaleString()} available).`;
        }
      };
      return;
    }

    const ownedCars = Array.isArray(st.ownedVehicles) && st.ownedVehicles.length ? st.ownedVehicles : ['impala_96_ppv', 'audi_tt_rs', 'clk_gtr', 'mazda_rx7_fd'];
    const carButtons = ownedCars.map((vId) => `
      <button data-spawn-car="${vId}" style="width:100%;text-align:left;padding:10px 12px;margin-bottom:8px;border-radius:10px;border:1px solid #38bdf8;background:#1e293b;color:#f8fafc;font-weight:700;cursor:pointer;display:flex;justify-content:space-between;">
        <span>🏎️ ${String(vId).replace(/_/g, ' ').toUpperCase()}</span>
        <span style="color:#38bdf8;">Summon to Driveway →</span>
      </button>
    `).join('');

    mansionModal.innerHTML = `
      <div style="width:min(460px,92vw);background:#0f172a;border:1px solid #38bdf8;border-radius:16px;padding:22px;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,0.75);">
        <div style="font-size:11px;letter-spacing:1.4px;color:#38bdf8;font-weight:800;">✅ VERIFIED OWNER • ${info.district.toUpperCase()}</div>
        <h2 style="margin:6px 0 4px;font-size:20px;">${info.name} — Garage</h2>
        <div style="font-size:12px;color:#94a3b8;margin-bottom:14px;">Select a vehicle to spawn onto your motor court facing the street:</div>
        <div style="max-height:240px;overflow-y:auto;margin-bottom:12px;">${carButtons}</div>
        <div style="display:flex;gap:10px;">
          ${st.inVehicle ? '<button id="mansion-park-btn" style="flex:1;padding:10px;border:none;border-radius:10px;background:#f59e0b;color:#0f172a;font-weight:800;cursor:pointer;">Park Current Vehicle Inside</button>' : ''}
          <button id="mansion-close-btn" style="flex:1;padding:10px;border:1px solid #475569;border-radius:10px;background:transparent;color:#cbd5e1;font-weight:700;cursor:pointer;">Close</button>
        </div>
      </div>
    `;
    document.getElementById('mansion-close-btn').onclick = closeMansionModal;
    const parkBtn = document.getElementById('mansion-park-btn');
    if (parkBtn) {
      parkBtn.onclick = () => {
        st.inVehicle = false;
        st.activeVehicle = null;
        window.vehicleRegistry?.despawnActiveVehicle?.();
        closeMansionModal();
      };
    }
    mansionModal.querySelectorAll('[data-spawn-car]').forEach((btn) => {
      btn.onclick = () => {
        const vId = btn.getAttribute('data-spawn-car');
        const spawnX = trig.x + Math.sin(trig.rotY) * 4.5;
        const spawnZ = trig.z + Math.cos(trig.rotY) * 4.5;
        st.activeVehicle = vId;
        st.inVehicle = true;
        if (window.vehicleRegistry?.spawnVehicle) {
          window.vehicleRegistry.spawnVehicle(vId, { x: spawnX, y: 0.16, z: spawnZ, rotY: trig.rotY });
        } else if (window.avatarMgr?.playerRoot) {
          window.avatarMgr.playerRoot.position.set(spawnX, 0.16, spawnZ);
          window.avatarMgr.playerRoot.rotation.y = trig.rotY;
        }
        closeMansionModal();
      };
    });
  }

  let activeNearbyPortal = null;
  promptBanner.onclick = () => { if (activeNearbyPortal) activeNearbyPortal.action(); };

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mansionModal.style.display === 'flex') {
      closeMansionModal();
      return;
    }
    if (e.key.toLowerCase() === 'v' && !window.state?.pausedFor2DOverlay) {
      const rp = window.avatarMgr?.playerRoot?.position;
      const inVipZone = rp && ((rp.y > 4.2 && rp.x > -10 && rp.x < 2) || VIP_POD_SPOTS.some((pod) => Math.hypot(rp.x - pod.x, rp.z - pod.z) <= 3.4));
      if (window.state?.vipStageCam || inVipZone) {
        e.preventDefault();
        window.toggleVipStageCam();
        return;
      }
    }
    if (e.key.toLowerCase() === 'e' && activeNearbyPortal && !window.state?.pausedFor2DOverlay) {
      e.preventDefault();
      activeNearbyPortal.action();
    }
  });

  return function updatePortals(playerPos, elapsedSec = 0) {
    if (!playerPos) return;
    let closest = null;
    let bestDist = Infinity;

     for (const item of portalMeshes) {
      item.mesh.material.opacity = 0.83 + Math.sin(elapsedSec * 1.15 + item.idx) * 0.15;
      const d = Math.hypot(playerPos.x - item.portal.x, playerPos.z - item.portal.z);
      const yOk = item.portal.id === 'portal_vip_lounge' ? playerPos.y > 3.2 : true;
      if (yOk && d <= item.portal.radius && d < bestDist) {
        bestDist = d;
        closest = item.portal;
      }
    }

  // --- START: Fix VIP_POD_SPOTS Lookup in updatePortals ---
    const podList = window.VIP_POD_SPOTS || [
      { id: 'pod_1', name: 'VIP Concert Pod #1 (Front-Left)',  x: -15.5, z: -5.5 },
      { id: 'pod_2', name: 'VIP Concert Pod #2 (Front-Right)', x: -15.5, z: 5.5 },
      { id: 'pod_3', name: 'VIP Concert Pod #3 (Back-Left)',   x: -23.5, z: -5.5 },
      { id: 'pod_4', name: 'VIP Concert Pod #4 (Back-Right)',  x: -23.5, z: 5.5 }
    ];
    for (const pod of podList) {
      const d = Math.hypot(playerPos.x - pod.x, playerPos.z - pod.z);
      if (d <= 3.1 && d < bestDist) {
        bestDist = d;
        closest = {
          label: `💎 ${pod.name} — Tablet & Bottle Service`,
          action: () => openVipPodMenu(pod)
        };
      }
    }

    const mansionTriggers = window.NEIGHBORHOOD_INTERACTABLES || [];
// --- END: Fix VIP_POD_SPOTS Lookup in updatePortals ---

    for (let i = 0; i < mansionTriggers.length; i++) {
      const trig = mansionTriggers[i];
      const d = Math.hypot(playerPos.x - trig.x, playerPos.z - trig.z);
      if (d <= (trig.radius || 6.0) && d < bestDist) {
        bestDist = d;
        const owned = window.isMansionOwned?.(trig.estateId);
        const info = window.MANSION_CATALOG?.[trig.estateId];
        closest = {
          label: owned
            ? `${trig.label} (Owned)`
            : `🔒 ${info?.name || 'Luxury Mansion'} — Inspect / Buy ($${(info?.price || 1500000).toLocaleString()})`,
          action: () => openMansionTrigger(trig)
        };
      }
    }

    activeNearbyPortal = closest;
 // --- START: Fix Illegal Return in World/LandmarkPortals.js ---
  // --- START: Fix Illegal Return in World/LandmarkPortals.js ---
// --- START: Close attachLandmarkPortals in World/LandmarkPortals.js ---
    if (closest) {
      promptBanner.style.display = 'block';
      promptBanner.innerHTML = `Press <span style="color:#F59E0B;">[E]</span> or Click: ${closest.label}`;
    } else {
      promptBanner.style.display = 'none';
    }
  };
}
// --- END: Close attachLandmarkPortals in World/LandmarkPortals.js ---



