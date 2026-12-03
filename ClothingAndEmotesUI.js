// Universe202/UI/ClothingAndEmotesUI.js
// UNIFIED 4-QUADRANT 2.5D WARDROBE, 41-PAIR FOOTWEAR & HIGH-SHINE FINE JEWELRY CATALOG

const US_STATES_50 = [
  ['AL', 'Alabama', '#991b1b', '#f8fafc'], ['AK', 'Alaska', '#1e3a8a', '#F59E0B'],
  ['AZ', 'Arizona', '#991b1b', '#F59E0B'], ['AR', 'Arkansas', '#dc2626', '#f8fafc'],
  ['CA', 'California', '#1d4ed8', '#F59E0B'], ['CO', 'Colorado', '#1e3a8a', '#F59E0B'],
  ['CT', 'Connecticut', '#1e40af', '#f8fafc'], ['DE', 'Delaware', '#0e7490', '#d6b88d'],
  ['FL', 'Florida', '#ea580c', '#0d9488'], ['GA', 'Georgia', '#991b1b', '#111827'],
  ['HI', 'Hawaii', '#0284c7', '#f43f5e'], ['ID', 'Idaho', '#1e3a8a', '#94a3b8'],
  ['IL', 'Illinois', '#1e3a8a', '#ea580c'], ['IN', 'Indiana', '#1e3a8a', '#F59E0B'],
  ['IA', 'Iowa', '#111827', '#F59E0B'], ['KS', 'Kansas', '#1d4ed8', '#F59E0B'],
  ['KY', 'Kentucky', '#1d4ed8', '#f8fafc'], ['LA', 'Louisiana', '#581c87', '#F59E0B'],
  ['ME', 'Maine', '#1e3a8a', '#f8fafc'], ['MD', 'Maryland', '#991b1b', '#F59E0B'],
  ['MA', 'Massachusetts', '#065f46', '#f8fafc'], ['MI', 'Michigan', '#1e3a8a', '#F59E0B'],
  ['MN', 'Minnesota', '#581c87', '#F59E0B'], ['MS', 'Mississippi', '#991b1b', '#1e3a8a'],
  ['MO', 'Missouri', '#991b1b', '#F59E0B'], ['MT', 'Montana', '#1e3a8a', '#F59E0B'],
  ['NE', 'Nebraska', '#dc2626', '#f8fafc'], ['NV', 'Nevada', '#1e3a8a', '#cbd5e1'],
  ['NH', 'New Hampshire', '#065f46', '#f8fafc'], ['NJ', 'New Jersey', '#111827', '#dc2626'],
  ['NM', 'New Mexico', '#F59E0B', '#dc2626'], ['NY', 'New York', '#1d4ed8', '#ea580c'],
  ['NC', 'North Carolina', '#38BDF8', '#1e3a8a'], ['ND', 'North Dakota', '#065f46', '#F59E0B'],
  ['OH', 'Ohio', '#991b1b', '#cbd5e1'], ['OK', 'Oklahoma', '#0284c7', '#f8fafc'],
  ['OR', 'Oregon', '#065f46', '#F59E0B'], ['PA', 'Pennsylvania', '#111827', '#F59E0B'],
  ['RI', 'Rhode Island', '#1e3a8a', '#F59E0B'], ['SC', 'South Carolina', '#881337', '#111827'],
  ['SD', 'South Dakota', '#0284c7', '#F59E0B'], ['TN', 'Tennessee', '#ea580c', '#f8fafc'],
  ['TX', 'Texas', '#c2410c', '#f8fafc'], ['UT', 'Utah', '#1e3a8a', '#991b1b'],
  ['VT', 'Vermont', '#065f46', '#F59E0B'], ['VA', 'Virginia', '#1e3a8a', '#ea580c'],
  ['WA', 'Washington', '#065f46', '#F59E0B'], ['WV', 'West Virginia', '#1e3a8a', '#F59E0B'],
  ['WI', 'Wisconsin', '#991b1b', '#f8fafc'], ['WY', 'Wyoming', '#451a03', '#F59E0B']
];

const EMOJI_GRAPHIC_SERIES = [
  ['voltage', 'High-Voltage', '#111827', '⚡', '🔋'],
  ['crown_dia', 'Crown & Diamond', '#f8fafc', '💎', '👑'],
  ['nolimit', 'No-Limit Flame', '#334155', '🔥', '💯'],
  ['lucky_ace', 'Lucky Ace', '#065f46', '🍀', '🃏'],
  ['orbit', 'Midnight Orbit', '#1e3a8a', '🪐', '🚀'],
  ['ice_drip', 'Ice Cold Drip', '#0284c7', '🧊', '💧'],
  ['moneybag', 'Heavyweight Money-Bag', '#e7e5e4', '💵', '💰'],
  ['soundwave', 'Studio Soundwave', '#475569', '🎧', '🔊'],
  ['trophy', 'Championship Trophy', '#881337', '🏀', '🏆'],
  ['cobra', 'Cobra Strike', '#3f6212', '🐍', '🗡️']
];

const QUADRANT_PRIDE_ITEMS = [
  ['norf', 'The Norf', '#090d16', '#00E5FF', '#00E5FF'],
  ['southside', 'Southside', '#881337', '#FFD76E', '#F59E0B'],
  ['soufwest', 'Souf West', '#0e7490', '#f8fafc', '#38BDF8'],
  ['uptown', 'Uptown', '#065f46', '#FFD76E', '#10B981']
];

export const TWOOH_TWO_WARDROBE_CATALOG = [
  // ================= TOPS =================
  { id: 'top_boxy_black', name: 'Heavyweight Boxy Tee (Black)', slot: 'Tops', subCat: 'Tees & Hoodies', tier: 1, price: 0, color: '#111827', desc: 'Free starter heavyweight boxy cotton tee.' },
  { id: 'top_boxy_white', name: 'Heavyweight Boxy Tee (White)', slot: 'Tops', subCat: 'Tees & Hoodies', tier: 1, price: 0, color: '#f8fafc', desc: 'Free starter crisp heavyweight white tee.' },
  { id: 'top_washed_graphic', name: 'Vintage Washed Graphic Tee', slot: 'Tops', subCat: 'Tees & Hoodies', tier: 1, price: 150, color: '#334155', desc: 'Everyday washed charcoal graphic tee.' },
  { id: 'top_pastel_tee', name: 'Pastel Boxy Crewneck Tee', slot: 'Tops', subCat: 'Tees & Hoodies', tier: 1, price: 180, color: '#fda4af', desc: 'Soft heavyweight cotton boxy tee.' },
  ...EMOJI_GRAPHIC_SERIES.map(([slug, label, hex, fEmo, bEmo]) => ({
    id: `top_emoji_tee_${slug}`, name: `${label} Box Tee (${fEmo}/${bEmo})`, slot: 'Tops', subCat: 'Tees & Hoodies',
    tier: 1, price: 250, color: hex, frontEmoji: fEmo, backEmoji: bEmo,
    desc: `Boxy graphic tee with ${fEmo} front crest and large ${bEmo} back print.`
  })),
  { id: 'top_hoodie_cobalt', name: 'Classic Pullover Fleece Hoodie (Cobalt)', slot: 'Tops', subCat: 'Tees & Hoodies', tier: 2, price: 380, color: '#0284c7', desc: 'Drop-shoulder heavyweight fleece hoodie.' },
  { id: 'top_hoodie_grey', name: 'Washed Heather Grey Hoodie', slot: 'Tops', subCat: 'Tees & Hoodies', tier: 2, price: 380, color: '#64748b', desc: 'Everyday washed grey pullover hoodie.' },
  { id: 'top_hoodie_burgundy', name: 'Deep Burgundy Heavy Hoodie', slot: 'Tops', subCat: 'Tees & Hoodies', tier: 2, price: 380, color: '#881337', desc: 'Tonal stitched heavyweight fleece hoodie.' },
  { id: 'top_crewneck_forest', name: 'Boxy Forest Fleece Crewneck', slot: 'Tops', subCat: 'Tees & Hoodies', tier: 2, price: 420, color: '#065f46', desc: 'Brushed cotton fleece sweatshirt.' },
  ...EMOJI_GRAPHIC_SERIES.map(([slug, label, hex, fEmo, bEmo]) => ({
    id: `top_emoji_hoodie_${slug}`, name: `${label} Heavy Hoodie (${fEmo}/${bEmo})`, slot: 'Tops', subCat: 'Tees & Hoodies',
    tier: 2, price: 500, color: hex, frontEmoji: fEmo, backEmoji: bEmo,
    desc: `500gsm pullover hoodie with ${fEmo} chest print and large ${bEmo} back graphic.`
  })),
  { id: 'top_track_zip', name: 'Color-Block Full-Zip Track Jacket', slot: 'Tops', subCat: 'Jackets & Brand', tier: 2, price: 750, color: '#0f172a', desc: 'Wind-resistant zip jacket with reflective piping.' },
  { id: 'top_canvas_work', name: 'Heavy Duck-Canvas Work Jacket', slot: 'Tops', subCat: 'Jackets & Brand', tier: 3, price: 950, color: '#b45309', desc: 'Collared utility work jacket with brass zipper.' },
  { id: 'top_rugby_polo', name: 'Striped Heavyweight Rugby Polo', slot: 'Tops', subCat: 'Jackets & Brand', tier: 3, price: 1250, color: '#0e7490', desc: 'Heavy knit collar rugby shirt.' },
  { id: 'top_202_throwback', name: 'Twooh Two Mesh Throwback Jersey (#202)', slot: 'Tops', subCat: 'Jackets & Brand', tier: 3, price: 1450, color: '#991b1b', jerseyLabel: 'TWOOH TWO', accentColor: '#FFD76E', desc: 'Brand signature heavy mesh jersey with #202 tackle twill.' },
  { id: 'top_202_champ_jersey', name: 'Twooh Two Championship Gold-Trim Jersey (#202)', slot: 'Tops', subCat: 'Jackets & Brand', tier: 3, price: 1650, color: '#1e1b4b', jerseyLabel: 'TWOOH TWO', accentColor: '#F59E0B', desc: 'Brand signature navy & gold #202 jersey.' },
  { id: 'top_202_puffer', name: 'Twooh Two Matte Obsidian Down Puffer', slot: 'Tops', subCat: 'Jackets & Brand', tier: 4, price: 2800, color: '#090d16', isPuffer: true, desc: 'Brand signature high-loft quilted down puffer jacket.' },
  { id: 'top_202_bomber', name: 'Twooh Two Embroidered Satin Varsity Bomber', slot: 'Tops', subCat: 'Jackets & Brand', tier: 4, price: 3400, color: '#f43f5e', isBomber: true, desc: 'Brand signature embroidered satin varsity bomber.' },
  { id: 'top_202_trench', name: 'Twooh Two Vault Couture Runway Trench', slot: 'Tops', subCat: 'Jackets & Brand', tier: 5, price: 12500, color: '#059669', desc: 'Brand flagship couture runway trench with gold hardware.' },
  ...QUADRANT_PRIDE_ITEMS.map(([slug, qName, hex, acc, flare]) => ({
    id: `top_quad_jersey_${slug}`, name: `${qName} #202 Signature Mesh Jersey`, slot: 'Tops', subCat: 'Quadrant Gear',
    tier: 4, price: 5000, color: hex, accentColor: acc, flareColor: flare, jerseyLabel: qName,
    desc: `${qName} heavyweight mesh jersey with glowing side piping & #202 crest.`
  })),
  ...QUADRANT_PRIDE_ITEMS.map(([slug, qName, hex, acc, flare]) => ({
    id: `top_quad_bomber_${slug}`, name: `${qName} #202 Embroidered Satin Bomber`, slot: 'Tops', subCat: 'Quadrant Gear',
    tier: 4, price: 10000, color: hex, accentColor: acc, flareColor: flare, jerseyLabel: qName, isBomber: true,
    desc: `Glossy satin varsity bomber with embroidered #202 crest & striped collar/cuffs.`
  })),
  ...QUADRANT_PRIDE_ITEMS.map(([slug, qName, hex, acc, flare]) => ({
    id: `top_quad_puffer_${slug}`, name: `${qName} #202 Quilted Luxury Puffer`, slot: 'Tops', subCat: 'Quadrant Gear',
    tier: 5, price: 15000, color: hex, accentColor: acc, flareColor: flare, jerseyLabel: qName, isPuffer: true,
    desc: `Oversized sculpted baffles, metallic hardware & luminous #202 crest with maximum pop.`
  })),
  ...US_STATES_50.map(([code, stName, pHex, aHex]) => ({
    id: `top_fb_${code.toLowerCase()}`, name: `${stName} #202 Gridiron Football Jersey`, slot: 'Tops', subCat: 'Football Jerseys',
    tier: 3, price: 2000, color: pHex, accentColor: aHex, jerseyLabel: stName,
    desc: `${stName} football jersey featuring #202 front & back numbers.`
  })),
  ...US_STATES_50.map(([code, stName, pHex, aHex]) => ({
    id: `top_bb_${code.toLowerCase()}`, name: `${stName} #202 Hardwood Basketball Jersey`, slot: 'Tops', subCat: 'Basketball Jerseys',
    tier: 3, price: 2000, color: pHex, accentColor: aHex, jerseyLabel: stName,
    desc: `${stName} basketball jersey featuring #202 front & back numbers.`
  })),
  // ================= BOTTOMS (Shorts, 9 Jeans, 8 Sweatpants, 8 Cargos, Quad & State Shorts) =================
  { id: 'bot_sweatshorts_charcoal', name: 'Heavyweight Fleece Sweatshorts (Charcoal)', slot: 'Bottoms', subCat: 'Shorts', isShorts: true, tier: 1, price: 0, color: '#1f2937', desc: 'Free starter above-the-knee fleece sweatshorts.' },
  { id: 'bot_sweatshorts_grey', name: 'Heather Grey Fleece Sweatshorts', slot: 'Bottoms', subCat: 'Shorts', isShorts: true, tier: 1, price: 140, color: '#94a3b8', desc: 'Everyday raw-hem fleece shorts.' },
  { id: 'bot_mesh_shorts_blue', name: 'Double-Layer Mesh Basketball Shorts (Blue)', slot: 'Bottoms', subCat: 'Shorts', isShorts: true, tier: 1, price: 240, color: '#0284c7', desc: 'Breathable streetball mesh shorts.' },
  { id: 'bot_mesh_shorts_crimson', name: 'Double-Layer Mesh Basketball Shorts (Crimson)', slot: 'Bottoms', subCat: 'Shorts', isShorts: true, tier: 2, price: 240, color: '#991b1b', desc: 'White contrast-trim court shorts.' },
  { id: 'bot_cargo_shorts', name: 'Ripstop Utility Cargo Shorts', slot: 'Bottoms', subCat: 'Shorts', isShorts: true, tier: 2, price: 360, color: '#d6b88d', desc: 'Relaxed ripstop shorts with gusseted pockets.' },
  { id: 'bot_denim_shorts', name: 'Vintage Washed Baggy Denim Shorts', slot: 'Bottoms', subCat: 'Shorts', isShorts: true, tier: 2, price: 420, color: '#1d4ed8', desc: 'Washed indigo below-the-knee denim shorts.' },
  ...QUADRANT_PRIDE_ITEMS.map(([slug, qName, hex, acc, flare]) => ({
    id: `bot_quad_${slug}`, name: `${qName} #202 Matching Mesh Shorts`, slot: 'Bottoms', subCat: 'Quadrant Shorts',
    isShorts: true, tier: 4, price: 5000, color: hex, accentColor: acc, flareColor: flare, jerseyLabel: qName,
    desc: `Matching ${qName} mesh basketball shorts with glowing flare trim & #202.`
  })),
  ...US_STATES_50.map(([code, stName, pHex, aHex]) => ({
    id: `bot_bb_${code.toLowerCase()}`, name: `${stName} #202 Mesh Basketball Shorts`, slot: 'Bottoms', subCat: 'State Shorts',
    isShorts: true, tier: 3, price: 2000, color: pHex, accentColor: aHex, jerseyLabel: stName,
    desc: `${stName} basketball shorts stamped with #202.`
  })),
  { id: 'bot_jeans_straight_ind', name: 'Classic Straight-Leg Denim (Indigo)', slot: 'Bottoms', subCat: 'Jeans', isShorts: false, tier: 1, price: 260, color: '#1e3a8a', desc: 'Everyday regular-fit 5-pocket indigo denim.' },
  { id: 'bot_jeans_straight_blk', name: 'Classic Straight-Leg Denim (Jet Black)', slot: 'Bottoms', subCat: 'Jeans', isShorts: false, tier: 1, price: 260, color: '#111827', desc: 'Clean everyday matte-black straight jeans.' },
  { id: 'bot_jeans_lightwash', name: 'Vintage Light-Wash Relaxed Jeans', slot: 'Bottoms', subCat: 'Jeans', isShorts: false, tier: 1, price: 340, color: '#60a5fa', desc: 'Soft 90s light-stonewash relaxed-fit denim.' },
  { id: 'bot_jeans_selvedge', name: 'Raw Selvedge Cuffed Denim', slot: 'Bottoms', subCat: 'Jeans', isShorts: false, tier: 2, price: 520, color: '#172554', desc: 'Heavyweight dark selvedge jeans with rolled cuffs.' },
  { id: 'bot_jeans_stacked_ind', name: 'Relaxed-Fit Stacked Denim (Indigo)', slot: 'Bottoms', subCat: 'Jeans', isShorts: false, tier: 2, price: 650, color: '#1d4ed8', desc: 'Extended-inseam straight jeans with ankle stack.' },
  { id: 'bot_jeans_stacked_blk', name: 'Washed Black Stacked Jeans', slot: 'Bottoms', subCat: 'Jeans', isShorts: false, tier: 2, price: 680, color: '#27272a', desc: 'Sun-faded charcoal denim with layered ankle stack.' },
  { id: 'bot_jeans_ripped', name: 'Distressed Ripped Knee Stacked Jeans', slot: 'Bottoms', subCat: 'Jeans', isShorts: false, tier: 3, price: 1150, color: '#64748b', desc: 'Custom knee distressing with tonal backing & stacked hem.' },
  { id: 'bot_jeans_carpenter', name: 'Multi-Pocket Carpenter Utility Denim', slot: 'Bottoms', subCat: 'Jeans', isShorts: false, tier: 3, price: 1350, color: '#334155', desc: 'Double-knee carpenter jeans with hammer loop.' },
  { id: 'bot_jeans_moto', name: 'Paint-Splatter & Patchwork Moto Jeans', slot: 'Bottoms', subCat: 'Jeans', isShorts: false, tier: 3, price: 1750, color: '#090d16', desc: 'Artisan custom-paneled denim with stitched moto ribbing.' },
  { id: 'bot_sweats_grey', name: 'Everyday Fleece Sweatpants (Heather Grey)', slot: 'Bottoms', subCat: 'Sweatpants', isShorts: false, tier: 1, price: 220, color: '#94a3b8', desc: 'Classic relaxed elastic-ankle cotton sweatpants.' },
  { id: 'bot_sweats_black', name: 'Everyday Fleece Sweatpants (Jet Black)', slot: 'Bottoms', subCat: 'Sweatpants', isShorts: false, tier: 1, price: 220, color: '#111827', desc: 'Clean everyday black fleece lounge pants.' },
  { id: 'bot_sweats_bone', name: 'Heavyweight Bone Fleece Sweatpants', slot: 'Bottoms', subCat: 'Sweatpants', isShorts: false, tier: 2, price: 480, color: '#e7e5e4', desc: '500gsm stacked-cuff heavyweight sweatpants.' },
  { id: 'bot_sweats_forest', name: 'Washed Forest Reverse-Weave Joggers', slot: 'Bottoms', subCat: 'Sweatpants', isShorts: false, tier: 2, price: 540, color: '#065f46', desc: 'Cross-grain fleece joggers with zippered pockets.' },
  { id: 'bot_sweats_burgundy', name: 'Vintage Sun-Faded Burgundy Sweatpants', slot: 'Bottoms', subCat: 'Sweatpants', isShorts: false, tier: 2, price: 580, color: '#881337', desc: 'Pigment-dyed heavyweight open-hem sweatpants.' },
  { id: 'bot_sweats_tech', name: 'Tapered Tech-Fleece Zip Joggers (Slate)', slot: 'Bottoms', subCat: 'Sweatpants', isShorts: false, tier: 3, price: 780, color: '#475569', desc: 'Articulated knee seams with bonded zip pockets.' },
  { id: 'bot_202_sweats', name: 'Twooh Two Heavyweight Stacked Sweatpants', slot: 'Bottoms', subCat: 'Sweatpants', isShorts: false, tier: 4, price: 1650, color: '#0284c7', flareColor: '#F59E0B', desc: 'Brand signature 550gsm stacked sweats with #202 crest.' },
  { id: 'bot_202_track', name: 'Twooh Two Reflective Side-Stripe Track Sweats', slot: 'Bottoms', subCat: 'Sweatpants', isShorts: false, tier: 4, price: 2600, color: '#090d16', flareColor: '#00E5FF', desc: 'Brand signature hybrid track-sweats with glowing cyan piping.' },
  { id: 'bot_cargo_khaki', name: 'Classic Ripstop 6-Pocket Cargos (Khaki)', slot: 'Bottoms', subCat: 'Cargos', isShorts: false, tier: 1, price: 360, color: '#d6b88d', desc: 'Everyday straight-leg cotton ripstop cargo pants.' },
  { id: 'bot_cargo_black', name: 'Classic Ripstop 6-Pocket Cargos (Black)', slot: 'Bottoms', subCat: 'Cargos', isShorts: false, tier: 1, price: 360, color: '#18181b', desc: 'Clean everyday black utility cargo pants.' },
  { id: 'bot_cargo_olive', name: 'Wide-Leg Olive Parachute Cargos', slot: 'Bottoms', subCat: 'Cargos', isShorts: false, tier: 2, price: 680, color: '#3f6212', desc: 'Lightweight nylon parachute pants with drawcord hems.' },
  { id: 'bot_cargo_camo', name: 'Woodland Camo Baggy Fatigue Cargos', slot: 'Bottoms', subCat: 'Cargos', isShorts: false, tier: 2, price: 820, color: '#4d7c0f', desc: 'Oversized vintage military-fatigue pocket cargos.' },
  { id: 'bot_cargo_strapped', name: 'Multi-Zip Strapped Bondage Cargos', slot: 'Bottoms', subCat: 'Cargos', isShorts: false, tier: 3, price: 1150, color: '#334155', desc: 'Heavy twill cargos with woven ankle cinch straps.' },
  { id: 'bot_cargo_waxed', name: 'Waxed Canvas Double-Knee Utility Cargos', slot: 'Bottoms', subCat: 'Cargos', isShorts: false, tier: 3, price: 1350, color: '#451a03', desc: 'Reinforced workwear double-knee panels with brass rivets.' },
  { id: 'bot_202_cargos', name: 'Twooh Two Stacked Tactical 8-Pocket Cargos', slot: 'Bottoms', subCat: 'Cargos', isShorts: false, tier: 4, price: 1850, color: '#0f172a', desc: 'Brand signature stacked cargos with #202 woven pull-tabs.' },
  { id: 'bot_202_chrome_cargo', name: 'Twooh Two Metallic Hardware Tech Cargos', slot: 'Bottoms', subCat: 'Cargos', isShorts: false, tier: 4, price: 3200, color: '#475569', flareColor: '#e2e8f0', desc: 'Brand signature water-repellent tech cargos with silver buckles.' },
  // ================= FOOTWEAR — PART 1 (BASKETBALL & CASUAL) =================
  { id: 'shoe_bred_1', name: '"Bred" Retro-1 High-Tops', slot: 'Footwear', subCat: 'Basketball', style: 'hightop', tier: 3, price: 1150, color: '#dc2626', accentColor: '#111827', desc: 'Black & varsity crimson leather high-tops with padded collar.' },
  { id: 'shoe_royal_1', name: '"Royal" Retro-1 High-Tops', slot: 'Footwear', subCat: 'Basketball', style: 'hightop', tier: 3, price: 1150, color: '#1d4ed8', accentColor: '#111827', desc: 'Game royal blue & black color-blocked leather high-tops.' },
  { id: 'shoe_concord_11', name: '"Concord" Patent-Trim High-Tops', slot: 'Footwear', subCat: 'Basketball', style: 'patent', tier: 3, price: 1450, color: '#f8fafc', accentColor: '#090d16', desc: 'White ballistic mesh upper with glossy black patent mudguard & icy sole.' },
  { id: 'shoe_spacejam_11', name: '"Space Jam" Midnight High-Tops', slot: 'Footwear', subCat: 'Basketball', style: 'patent', tier: 3, price: 1550, color: '#090d16', accentColor: '#00E5FF', desc: 'All-black mesh & glossy patent wrap with glowing cyan translucent outsole.' },
  { id: 'shoe_cement_4', name: '"Cement" Netted Flight High-Tops', slot: 'Footwear', subCat: 'Basketball', style: 'hightop', tier: 3, price: 1650, color: '#f8fafc', accentColor: '#64748b', desc: 'White leather, speckled cement wings, side netting & visible air unit.' },
  { id: 'shoe_bred_4', name: '"Bred" Nubuck Flight High-Tops', slot: 'Footwear', subCat: 'Basketball', style: 'hightop', tier: 3, price: 1650, color: '#111827', accentColor: '#dc2626', desc: 'Matte black nubuck, crimson lace wings & visible air bubble.' },
  { id: 'shoe_forum_84', name: '"Forum 84" Strap High-Tops', slot: 'Footwear', subCat: 'Basketball', style: 'hightop', tier: 3, price: 1050, color: '#f8fafc', accentColor: '#1d4ed8', desc: 'White & royal-blue leather with signature ankle strap.' },
  { id: 'shoe_clyde_court', name: '"Clyde Court" Disrupt High-Tops', slot: 'Footwear', subCat: 'Basketball', style: 'hightop', tier: 3, price: 1100, color: '#f8fafc', accentColor: '#ea580c', desc: 'Crisp white knit with fiery orange curved side stripe.' },
  { id: 'shoe_honeycomb_mid', name: '"AE Honeycomb" Cage Mid-Tops', slot: 'Footwear', subCat: 'Basketball', style: 'foam', tier: 3, price: 1350, color: '#84cc16', accentColor: '#090d16', desc: 'Cyber-lime sculpted honeycomb support cage over inner bootie.' },
  { id: 'shoe_foam_eggplant', name: '"Eggplant" Molded Foam High-Tops', slot: 'Footwear', subCat: 'Basketball', style: 'foam', tier: 4, price: 2200, color: '#6b21a8', accentColor: '#090d16', desc: 'Iridescent metallic purple molded shell with icy translucent sole.' },
  { id: 'shoe_foam_copper', name: '"Copper" Metallic Foam High-Tops', slot: 'Footwear', subCat: 'Basketball', style: 'foam', tier: 4, price: 2200, color: '#b45309', accentColor: '#090d16', desc: 'Glossy liquid-copper molded shell with black nubuck collar.' },
  { id: 'shoe_foam_galaxy', name: '"Galaxy" Nebula Foam High-Tops', slot: 'Footwear', subCat: 'Basketball', style: 'foam', tier: 4, price: 3800, color: '#312e81', accentColor: '#22c55e', desc: 'Cosmic starfield printed molded shell with glow-in-the-dark sole.' },
  { id: 'shoe_202_gold_foam', name: 'Twooh Two "24K Gold" Championship Foams', slot: 'Footwear', subCat: 'Basketball', style: 'foam', tier: 5, price: 8500, color: '#F59E0B', accentColor: '#090d16', desc: 'Brand flagship mirror-metallic 24K gold molded foam high-tops.' },
  { id: 'shoe_court_lows', name: 'Classic Low-Top Court Sneakers (Black)', slot: 'Footwear', subCat: 'Casual', style: 'low', tier: 1, price: 0, color: '#1e293b', accentColor: '#f8fafc', desc: 'Free starter everyday low-top court sneakers.' },
  { id: 'shoe_af1_white', name: '"Triple-White" Uptown Force Lows', slot: 'Footwear', subCat: 'Casual', style: 'low', tier: 1, price: 420, color: '#f8fafc', accentColor: '#cbd5e1', desc: 'Crisp all-white full-grain leather lows with chunky cupsole.' },
  { id: 'shoe_af1_black', name: '"Triple-Black" Uptown Force Lows', slot: 'Footwear', subCat: 'Casual', style: 'low', tier: 1, price: 420, color: '#090d16', accentColor: '#334155', desc: 'Matte all-black leather lows with gunmetal lace tag.' },
  { id: 'shoe_panda_low', name: '"Panda" Two-Tone Court Lows', slot: 'Footwear', subCat: 'Casual', style: 'low', tier: 2, price: 540, color: '#111827', accentColor: '#f8fafc', desc: 'Contrast black & white leather panels with padded tongue.' },
  { id: 'shoe_shelltoe', name: '"Shell-Toe" Classic 3-Stripe Lows', slot: 'Footwear', subCat: 'Casual', style: 'low', tier: 2, price: 480, color: '#f8fafc', accentColor: '#111827', desc: 'White leather with serrated black 3-stripes & rubber shell toe.' },
  { id: 'shoe_terrace_gum', name: '"Suede Terrace" Gum-Sole Lows', slot: 'Footwear', subCat: 'Casual', style: 'low', tier: 2, price: 560, color: '#334155', accentColor: '#b45309', desc: 'Charcoal & cream suede T-toe lows with classic gum sole.' },
  { id: 'shoe_campus_00', name: '"3-Stripe Campus" Suede Lows', slot: 'Footwear', subCat: 'Casual', style: 'low', tier: 2, price: 520, color: '#64748b', accentColor: '#f8fafc', desc: 'Thick grey suede upper with chunky white 3-stripes & fat laces.' },
  { id: 'shoe_spezial', name: '"Handball Spezial" Gum Lows', slot: 'Footwear', subCat: 'Casual', style: 'low', tier: 2, price: 560, color: '#1e3a8a', accentColor: '#38BDF8', desc: 'Collegiate navy & sky-blue suede with dark-gum outsole.' },
  { id: 'shoe_puma_suede', name: '"Classic Suede" Formstrip Lows', slot: 'Footwear', subCat: 'Casual', style: 'low', tier: 2, price: 480, color: '#991b1b', accentColor: '#f8fafc', desc: 'Varsity crimson suede with crisp white curved formstrip.' },
  // ================= FOOTWEAR — PART 2 (NEW BALANCE, ATHLETIC & BOOTS) =================
  { id: 'shoe_speedcat', name: '"Speedcat" Motorsport Driving Lows', slot: 'Footwear', subCat: 'Casual', style: 'low', tier: 2, price: 640, color: '#111827', accentColor: '#dc2626', desc: 'Low-profile black & crimson suede with wrapped tire-tread heel.' },
  { id: 'shoe_nb_574', name: '"574 Classic" Navy & Grey Suede Lows', slot: 'Footwear', subCat: 'Casual', style: 'runner', tier: 1, price: 440, color: '#1e3a8a', accentColor: '#94a3b8', desc: 'Everyday collegiate navy & slate suede/mesh classic.' },
  { id: 'shoe_nb_327', name: '"327" Retro Wedge Nylon & Suede Lows', slot: 'Footwear', subCat: 'Casual', style: 'runner', tier: 2, price: 540, color: '#065f46', accentColor: '#d6b88d', desc: 'Flared gum lug-sole with forest-green nylon & grey suede.' },
  { id: 'shoe_nb_550', name: '"550 Court" White & Green Lows', slot: 'Footwear', subCat: 'Casual', style: 'low', tier: 2, price: 620, color: '#f8fafc', accentColor: '#15803d', desc: 'Perforated white leather low-top with vintage green collar.' },
  { id: 'shoe_nb_998', name: '"998" Steel Blue & Silver Runners', slot: 'Footwear', subCat: 'Casual', style: 'runner', tier: 3, price: 860, color: '#0284c7', accentColor: '#cbd5e1', desc: 'Classic steel-blue & light-grey suede/mesh cushioned runner.' },
  { id: 'shoe_nb_9060', name: '"9060" Sea Salt & Black Chunky Lows', slot: 'Footwear', subCat: 'Casual', style: 'runner', tier: 3, price: 890, color: '#e7e5e4', accentColor: '#111827', desc: 'Sculpted wavy dual-density pod midsole with sea-salt suede.' },
  { id: 'shoe_nb_991', name: '"991" Burgundy & Grey Heritage Runners', slot: 'Footwear', subCat: 'Casual', style: 'runner', tier: 3, price: 920, color: '#881337', accentColor: '#64748b', desc: 'Deep D.C. burgundy & charcoal pigskin suede heritage runner.' },
  { id: 'shoe_nb_2002r', name: '"2002R Protection Pack" Rain Cloud', slot: 'Footwear', subCat: 'Casual', style: 'runner', tier: 3, price: 920, color: '#64748b', accentColor: '#e7e5e4', desc: 'Jagged raw-edge grey/charcoal suede overlays with cream sole.' },
  { id: 'shoe_nb_992', name: '"992" Tan & Cream Suede Runners', slot: 'Footwear', subCat: 'Casual', style: 'runner', tier: 3, price: 950, color: '#d6b88d', accentColor: '#f8fafc', desc: 'Warm desert-tan & oatmeal pigskin suede layered runner.' },
  { id: 'shoe_nb_993', name: '"993 Heritage" Grey Suede Runners', slot: 'Footwear', subCat: 'Athletic', style: 'runner', tier: 3, price: 850, color: '#94a3b8', accentColor: '#f8fafc', desc: 'Iconic castle-rock grey pigskin suede & mesh D.C. staple.' },
  { id: 'shoe_nb_990v6', name: '"990v6" Triple-Black Runners', slot: 'Footwear', subCat: 'Athletic', style: 'runner', tier: 3, price: 880, color: '#111827', accentColor: '#475569', desc: 'Matte black suede & mesh layered panels with sculpted midsole.' },
  { id: 'shoe_am90_inf', name: '"Infrared" Visible-Air Runners', slot: 'Footwear', subCat: 'Athletic', style: 'runner', tier: 2, price: 720, color: '#e2e8f0', accentColor: '#f43f5e', desc: 'White mesh, cool grey suede & vibrant infrared heel air wedge.' },
  { id: 'shoe_am97_silver', name: '"Silver Bullet" Wave Runners', slot: 'Footwear', subCat: 'Athletic', style: 'runner', tier: 3, price: 880, color: '#cbd5e1', accentColor: '#dc2626', desc: 'Metallic silver reflective wave lines with full-length air unit.' },
  { id: 'shoe_cloud_knit', name: '"Cloud-Knit" Boost Cage Runners', slot: 'Footwear', subCat: 'Athletic', style: 'runner', tier: 2, price: 780, color: '#18181b', accentColor: '#f8fafc', desc: 'Breathable black knit sock upper with sculpted midfoot cage.' },
  { id: 'shoe_tennis_green', name: '"Court Classic" Green-Tab Tennis Lows', slot: 'Footwear', subCat: 'Athletic', style: 'low', tier: 1, price: 460, color: '#f8fafc', accentColor: '#15803d', desc: 'Smooth white leather tennis lows with emerald heel tab.' },
  { id: 'shoe_rsx_chunky', name: '"RS-X" Chunky Tech-Mesh Runners', slot: 'Footwear', subCat: 'Athletic', style: 'runner', tier: 2, price: 820, color: '#f8fafc', accentColor: '#1d4ed8', desc: 'Layered white, cobalt & gold mesh/suede chunky cushioning pods.' },
  { id: 'shoe_202_carbon', name: 'Twooh Two "Neon Volt" Carbon-Plate Racers', slot: 'Footwear', subCat: 'Athletic', style: 'runner', tier: 4, price: 2400, color: '#090d16', accentColor: '#00E5FF', desc: 'Brand signature electric cyan & obsidian aerodynamic carbon racer.' },
  { id: 'shoe_6inch_wheat', name: '"6-Inch Wheat" Waterproof Nubuck Boots', slot: 'Footwear', subCat: 'Boots', style: 'boot', tier: 3, price: 1750, color: '#b45309', accentColor: '#451a03', desc: 'Classic honey-wheat waterproof nubuck with padded dark collar & lug sole.' },
  { id: 'shoe_goadome_blk', name: '"Goadome" Triple-Black ACG Air Boots', slot: 'Footwear', subCat: 'Boots', style: 'boot', tier: 3, price: 1850, color: '#090d16', accentColor: '#334155', desc: 'Waterproof black full-grain leather boots with visible air pockets.' },
  { id: 'shoe_air_bacon', name: '"Air Bacon" Flame-Ribbed High Boots', slot: 'Footwear', subCat: 'Boots', style: 'boot', tier: 4, price: 1950, color: '#dc2626', accentColor: '#111827', desc: 'Crimson leather upper with sculpted black wavy flame ribs & gold tabs.' },
  { id: 'shoe_combat_lug', name: 'Foundry Heavy-Duty Tactical Lug Boots', slot: 'Footwear', subCat: 'Boots', style: 'boot', tier: 3, price: 1650, color: '#1e293b', accentColor: '#94a3b8', desc: 'Reinforced lace-up street boots with deep-tread lug outsole.' },
  // ================= ACCESSORIES & HIGH-SHINE FINE JEWELRY ($1,600 - $75,000) =================
  { id: 'acc_beanie_slate', name: 'Ribbed Knit Cuff Beanie (Slate)', slot: 'Accessories', subCat: 'Headwear & Bags', tier: 1, price: 120, color: '#334155', desc: 'Everyday heavyweight cuffed knit beanie.' },
  { id: 'acc_beanie_crimson', name: 'Short-Cuff Fisherman Beanie (Crimson)', slot: 'Accessories', subCat: 'Headwear & Bags', tier: 1, price: 120, color: '#991b1b', desc: 'Short-cuff ribbed knit beanie.' },
  { id: 'acc_snapback_black', name: 'Structured Flat-Brim Snapback (Black)', slot: 'Accessories', subCat: 'Headwear & Bags', tier: 2, price: 280, color: '#0f172a', desc: 'Classic 6-panel flat-brim snapback cap.' },
  { id: 'acc_fitted_gold', name: 'Gold-Emblem Structured Fitted Cap', slot: 'Accessories', subCat: 'Headwear & Bags', tier: 2, price: 340, color: '#111827', desc: 'Structured fitted cap with metallic gold crest.' },
  { id: 'acc_crossbody_black', name: 'Nylon Utility Crossbody Bag (Black)', slot: 'Accessories', subCat: 'Headwear & Bags', tier: 2, price: 480, color: '#1e293b', desc: 'Chest-slung utility crossbody with reflective strap.' },
  { id: 'acc_sling_cobalt', name: 'Water-Resistant Cobalt Sling Bag', slot: 'Accessories', subCat: 'Headwear & Bags', tier: 2, price: 480, color: '#0284c7', desc: 'Compact water-resistant crossbody pack.' },
  { id: 'acc_gold_shades', name: 'Gold-Wire Tinted Street Shades', slot: 'Accessories', subCat: 'Headwear & Bags', tier: 3, price: 780, color: '#F59E0B', desc: 'Rectangular acetate & gold-wire street frames.' },
  { id: 'acc_black_frames', name: 'Thick-Rim Matte Black Runway Frames', slot: 'Accessories', subCat: 'Headwear & Bags', tier: 3, price: 850, color: '#090d16', desc: 'Dark-tint luxury acetate frames.' },
  { id: 'jewel_chain_silver', name: 'Heavyweight Italian .925 Silver Franco Chain', slot: 'Accessories', subCat: 'Chains', tier: 3, price: 1650, color: '#e2e8f0', shine: true, desc: 'Mirror-polished diamond-cut Italian sterling silver box-link chain.' },
  { id: 'jewel_chain_figaro', name: '14K Solid Gold Figaro Link Chain', slot: 'Accessories', subCat: 'Chains', tier: 3, price: 4800, color: '#F59E0B', shine: true, desc: 'High-polish alternating short-and-long solid 14K gold links.' },
  { id: 'jewel_chain_rope', name: '18K Solid Gold Heavy Rope Chain', slot: 'Accessories', subCat: 'Chains', tier: 4, price: 12500, color: '#FFD76E', shine: true, desc: 'Dense twisted 18K gold rope chain with animated light-sweep glint.' },
  { id: 'jewel_chain_cuban', name: '18K Heavyweight Miami Cuban Link Chain', slot: 'Accessories', subCat: 'Chains', tier: 5, price: 38000, color: '#FFD76E', shine: true, intenseShine: true, desc: 'Thick solid interlocking 18K gold curb links with radiant golden shimmer.' },
  { id: 'jewel_watch_silver', name: 'Polished .925 Silver & Steel Link Watch', slot: 'Accessories', subCat: 'Watches', tier: 3, price: 3600, color: '#cbd5e1', shine: true, desc: 'Heavyweight solid-link timepiece with a clean sunburst silver dial.' },
  { id: 'jewel_watch_twotone', name: '18K Two-Tone Gold & Steel Link Watch', slot: 'Accessories', subCat: 'Watches', tier: 4, price: 11500, color: '#F59E0B', shine: true, desc: 'Mirror-finished gold-and-steel bracelet watch with smooth dial.' },
  { id: 'jewel_watch_presi', name: 'Solid 18K Yellow Gold Presidential Watch', slot: 'Accessories', subCat: 'Watches', tier: 5, price: 42000, color: '#FFD76E', shine: true, intenseShine: true, desc: 'Heavy all-gold link timepiece with luminous gold shimmer.' },
  { id: 'jewel_watch_plat', name: 'Solid Platinum Perpetual Link Watch', slot: 'Accessories', subCat: 'Watches', tier: 5, price: 75000, color: '#f8fafc', shine: true, intenseShine: true, desc: 'Flagship heavyweight platinum timepiece with intense prismatic dial pop.' },
  { id: 'jewel_brace_silver', name: 'Heavyweight Italian .925 Silver Curb Bracelet', slot: 'Accessories', subCat: 'Rings & Bracelets', tier: 3, price: 1600, color: '#e2e8f0', shine: true, desc: 'Thick mirror-polished flat sterling silver wrist bracelet.' },
  { id: 'jewel_ring_signet', name: '18K Solid Gold Flat-Top Signet Ring', slot: 'Accessories', subCat: 'Rings & Bracelets', tier: 3, price: 4200, color: '#F59E0B', shine: true, desc: 'Heavyweight high-polish solid gold pinky ring (plain face).' },
  { id: 'jewel_brace_gold', name: '18K Solid Gold Curb Link Bracelet', slot: 'Accessories', subCat: 'Rings & Bracelets', tier: 4, price: 16500, color: '#FFD76E', shine: true, desc: 'Heavy flat solid gold interlocking wrist bracelet with animated sheen.' },
  { id: 'jewel_brace_vvs', name: 'VVS Diamond Tennis Bracelet (18K White Gold)', slot: 'Accessories', subCat: 'Rings & Bracelets', tier: 5, price: 45000, color: '#e0f2fe', shine: true, intenseShine: true, desc: 'Continuous single-row line of round VVS diamonds with star-glint sparkles.' },
  { id: 'jewel_ear_huggie', name: '14K Solid Gold Thick Huggie Hoops', slot: 'Accessories', subCat: 'Earrings', tier: 3, price: 1600, color: '#F59E0B', shine: true, desc: 'Pair of heavyweight mirror-polished solid gold mini-hoops.' },
  { id: 'jewel_ear_hoops', name: '18K Solid Gold Classic Tube Hoops', slot: 'Accessories', subCat: 'Earrings', tier: 3, price: 4500, color: '#FFD76E', shine: true, desc: 'Pair of smooth high-shine 18K gold hoops.' },
  { id: 'jewel_ear_vvs1', name: '1.5 Carat VVS Solitaire Diamond Studs (14K Gold)', slot: 'Accessories', subCat: 'Earrings', tier: 4, price: 14000, color: '#e0f2fe', shine: true, desc: 'Pair of 4-prong round VVS diamond studs with animated sparkle flash.' },
  { id: 'jewel_ear_vvs4', name: '4.0 Carat VVS Solitaire Diamond Studs (Platinum)', slot: 'Accessories', subCat: 'Earrings', tier: 5, price: 36000, color: '#f8fafc', shine: true, intenseShine: true, desc: 'Pair of large round VVS solitaire studs in platinum with prismatic pop.' }
];

export const AVATAR_EMOTES = [
  { id: 'emote_gogo', icon: '🥁', name: 'Go-Go Pocket Bounce', durationMs: 3200, desc: 'Rhythmic DC Go-Go shoulder bounce synced to Chuck Brown Plaza.' },
  { id: 'emote_salute', icon: '🫡', name: '202 District Salute', durationMs: 2400, desc: 'Clean two-finger salute to fellow District residents.' },
  { id: 'emote_zimu', icon: '🃏', name: 'ZIMU Draw & Flex', durationMs: 2800, desc: 'Dramatic card-draw stance from Grand Twooh Two Arcade.' },
  { id: 'emote_hype', icon: '🔥', name: 'Super Dome Victory', durationMs: 3000, desc: 'Championship celebration after winning a 3v3 or Derby heat.' }
];
export class ClothingAndEmotesController {
  constructor(state, avatarMgr, helpers) {
    this.state = state;
    this.avatarMgr = avatarMgr;
    this.h = helpers;
    this._emoteTimer = null;
    this._previewAnimId = null;
    this.activeSlot = 'Tops';
    this.activeSubCat = 'ALL';
    this._ensureWardrobeState();
    if (!window.goGoCarryout) {
      window.goGoCarryout = new GoGoCarryoutController(state, helpers);
    }
    this._onAvatarReady = () => this.syncEquippedWardrobe();
    window.addEventListener('u202-avatar-ready', this._onAvatarReady);
    this.syncEquippedWardrobe();
  }

  _ensureWardrobeState() {
    this.state.ownedWardrobeIds = this.state.ownedWardrobeIds || [
      'top_boxy_black', 'top_boxy_white', 'bot_sweatshorts_charcoal', 'shoe_court_lows'
    ];
    this.state.equippedBySlot = this.state.equippedBySlot || {
      Tops: 'top_boxy_black',
      Bottoms: 'bot_sweatshorts_charcoal',
      Footwear: 'shoe_court_lows',
      Accessories: null
    };
    this.state.useCrewColorway = Boolean(this.state.useCrewColorway);
  }

  toggleCrewColorway() {
    this._ensureWardrobeState();
    this.state.useCrewColorway = !this.state.useCrewColorway;
    this.h.addToast(
      this.state.useCrewColorway ? '🎨 Applied Free <strong>Crew Colorway</strong>!' : '👕 Restored Personal Item Colors.',
      '#38BDF8'
    );
    this.syncEquippedWardrobe();
    this.openWardrobeHub();
  }

  getEquippedPalette() {
    return this.state.useCrewColorway
      ? (this.state.crewPalette || window.crewSystem?.getActiveCrewPalette?.(this.state))
      : null;
  }

  syncEquippedWardrobe() {
    if (!this.avatarMgr?.equipCatalogItem) return;
    const palette = this.getEquippedPalette();
    for (const slot of ['Tops', 'Bottoms', 'Footwear', 'Accessories']) {
      const item = TWOOH_TWO_WARDROBE_CATALOG.find((entry) => entry.id === this.state.equippedBySlot?.[slot]);
      if (item) this.avatarMgr.equipCatalogItem(item, palette);
      else this.avatarMgr.clearCatalogItem?.(slot);
    }
  }

  equipOrBuyItem(itemId, useCreditCard = false) {
    this._ensureWardrobeState();
    const item = TWOOH_TWO_WARDROBE_CATALOG.find((i) => i.id === itemId);
    if (!item) return;

    const alreadyOwned = this.state.ownedWardrobeIds.includes(item.id) || item.price === 0;
    if (!alreadyOwned) {
      if (useCreditCard && window.BankingAndCreditEngine) {
        const res = window.BankingAndCreditEngine.chargeCreditCard(this.state, item.price, `202 Threads: ${item.name}`);
        if (!res.ok) return this.h.addToast(`💳 ${res.reason}`, '#F59E0B');
      } else {
        if ((this.state.cash || 0) < item.price) {
          return this.h.addToast(`👕 Need $${item.price.toLocaleString()} Wallet Cash for ${item.name}!`, '#F59E0B');
        }
        this.h.logTx(`202 Threads: ${item.name}`, -item.price);
      }
      this.state.ownedWardrobeIds.push(item.id);
    }

    this.state.equippedBySlot[item.slot] = item.id;
    this.avatarMgr?.equipCatalogItem?.(item, this.getEquippedPalette());
    this.state.avatarBaseId = this.avatarMgr?.equipped?.base || this.state.avatarBaseId;
    window.saveState?.();
    this.h.addToast(`👕 Equipped <strong>${item.name}</strong>!`, '#10B981');
    this.openWardrobeHub();
  }

  triggerEmote(emoteId) {
    const emote = AVATAR_EMOTES.find((e) => e.id === emoteId);
    if (!emote) return;
    const pose = emoteId === 'emote_salute' ? 'wave' : (emoteId === 'emote_hype' ? 'cheer' : 'dance');
    this.avatarMgr?.playEmote?.(pose, emote.durationMs);
    if (this._emoteTimer) clearInterval(this._emoteTimer);

    const root = this.avatarMgr?.playerRoot;
    const baseY = root ? root.position.y : 0.25;
    let tick = 0;

    this._emoteTimer = setInterval(() => {
      tick += 1;
      if (root) {
        root.position.y = baseY + Math.abs(Math.sin(tick * 0.45)) * 0.28;
        root.rotation.y += 0.22;
      }
    }, 45);

    setTimeout(() => {
      if (this._emoteTimer) clearInterval(this._emoteTimer);
      this._emoteTimer = null;
      if (root) root.position.y = baseY;
    }, emote.durationMs);

    this.h.addToast(`${emote.icon} <strong>Emote:</strong> ${emote.name}`, '#38BDF8');
    this.h.closeModal();
  }

  _start25DPreviewLoop() {
    if (this._previewAnimId) cancelAnimationFrame(this._previewAnimId);
    const render = (now) => {
      const cvs = document.getElementById('u202-paperdoll-cvs');
      if (!cvs) { this._previewAnimId = null; return; }
      const ctx = cvs.getContext('2d');
      const w = cvs.width, h = cvs.height;
      ctx.clearRect(0, 0, w, h);

      const palette = this.state.useCrewColorway
        ? (this.state.crewPalette || window.crewSystem?.getActiveCrewPalette?.(this.state))
        : null;

      const top = TWOOH_TWO_WARDROBE_CATALOG.find((i) => i.id === this.state.equippedBySlot.Tops) || TWOOH_TWO_WARDROBE_CATALOG[0];
      const bot = TWOOH_TWO_WARDROBE_CATALOG.find((i) => i.id === this.state.equippedBySlot.Bottoms) || TWOOH_TWO_WARDROBE_CATALOG.find((i) => i.slot === 'Bottoms');
      const shoe = TWOOH_TWO_WARDROBE_CATALOG.find((i) => i.id === this.state.equippedBySlot.Footwear) || TWOOH_TWO_WARDROBE_CATALOG.find((i) => i.slot === 'Footwear');
      const acc = TWOOH_TWO_WARDROBE_CATALOG.find((i) => i.id === this.state.equippedBySlot.Accessories);

      const topCol = palette?.primaryColor || top?.color || '#111827';
      const botCol = palette?.secondaryColor || bot?.color || '#1f2937';
      const shoeCol = palette?.accentColor || shoe?.color || '#1e293b';

      ctx.fillStyle = 'rgba(0, 229, 255, 0.16)';
      ctx.beginPath(); ctx.ellipse(w / 2, h - 18, 48, 11, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#6E4730';
      ctx.fillRect(w / 2 - 8, 56, 16, 16);
      ctx.beginPath(); ctx.arc(w / 2, 42, 20, 0, Math.PI * 2); ctx.fill();

      const isShorts = Boolean(bot?.isShorts);
      ctx.fillStyle = '#6E4730';
      ctx.fillRect(w / 2 - 20, 145, 15, 62);
      ctx.fillRect(w / 2 + 5, 145, 15, 62);

      ctx.fillStyle = botCol;
      const legH = isShorts ? 34 : 62;
      ctx.beginPath();
      ctx.roundRect(w / 2 - 22, 142, 18, legH, 5);
      ctx.roundRect(w / 2 + 4, 142, 18, legH, 5);
      ctx.fill();
      if (bot?.flareColor) {
        ctx.fillStyle = bot.flareColor;
        ctx.fillRect(w / 2 - 23, 144, 3, legH - 4);
        ctx.fillRect(w / 2 + 20, 144, 3, legH - 4);
      }
      if (bot?.jerseyLabel) {
        ctx.fillStyle = bot.accentColor || '#FFD76E';
        ctx.font = 'bold 8px sans-serif';
        ctx.fillText('#202', w / 2 - 19, 166);
      }
      const isBoot = shoe?.style === 'boot';
      const isHigh = shoe?.style === 'hightop' || shoe?.style === 'patent' || shoe?.style === 'foam';
      const shoeH = isBoot ? 24 : (isHigh ? 18 : 13);
      const shoeY = 212 - shoeH;
      ctx.fillStyle = shoeCol;
      ctx.beginPath();
      ctx.roundRect(w / 2 - 26, shoeY, 24, shoeH, 5);
      ctx.roundRect(w / 2 + 2, shoeY, 24, shoeH, 5);
      ctx.fill();
      if (shoe?.accentColor) {
        ctx.fillStyle = shoe.accentColor;
        ctx.fillRect(w / 2 - 24, shoeY + 4, 18, 4);
        ctx.fillRect(w / 2 + 4, shoeY + 4, 18, 4);
      }
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(w / 2 - 27, 210, 26, 4);
      ctx.fillRect(w / 2 + 1, 210, 26, 4);

      ctx.fillStyle = topCol;
      ctx.beginPath();
      ctx.roundRect(w / 2 - 28, 70, 56, 76, top?.isPuffer ? 14 : 8);
      ctx.roundRect(w / 2 - 42, 74, 13, 58, 6);
      ctx.roundRect(w / 2 + 29, 74, 13, 58, 6);
      ctx.fill();

      if (top?.isPuffer) {
        ctx.strokeStyle = 'rgba(255,255,255,0.24)';
        ctx.lineWidth = 2;
        [88, 106, 124].forEach((by) => {
          ctx.beginPath(); ctx.moveTo(w / 2 - 26, by); ctx.lineTo(w / 2 + 26, by); ctx.stroke();
        });
      }
      if (top?.flareColor) {
        ctx.fillStyle = top.flareColor;
        ctx.fillRect(w / 2 - 28, 74, 4, 68);
        ctx.fillRect(w / 2 + 24, 74, 4, 68);
      }
      if (top?.frontEmoji) {
        ctx.font = '20px serif';
        ctx.fillText(top.frontEmoji, w / 2 + 4, 98);
      } else if (top?.jerseyLabel) {
        ctx.fillStyle = top.accentColor || '#FFD76E';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(top.jerseyLabel.slice(0, 11), w / 2, 98);
        ctx.font = '900 18px sans-serif';
        ctx.fillText('#202', w / 2, 122);
        ctx.textAlign = 'left';
      }

      if (acc) {
        const pulse = 0.65 + Math.sin(now * 0.006) * 0.35;
        if (acc.subCat === 'Chains') {
          ctx.strokeStyle = acc.color;
          ctx.lineWidth = acc.intenseShine ? 5.5 : 3.5;
          ctx.beginPath();
          ctx.arc(w / 2, 72, 16, 0.15 * Math.PI, 0.85 * Math.PI);
          ctx.stroke();
        } else if (acc.subCat === 'Watches' || acc.subCat === 'Rings & Bracelets') {
          ctx.fillStyle = acc.color;
          ctx.fillRect(w / 2 + 29, 122, 13, 6);
        } else if (acc.subCat === 'Earrings') {
          ctx.fillStyle = acc.color;
          ctx.beginPath();
          ctx.arc(w / 2 - 20, 46, 3.8, 0, Math.PI * 2);
          ctx.arc(w / 2 + 20, 46, 3.8, 0, Math.PI * 2);
          ctx.fill();
        } else if (acc.id.includes('beanie') || acc.id.includes('snapback') || acc.id.includes('fitted')) {
          ctx.fillStyle = acc.color;
          ctx.beginPath(); ctx.arc(w / 2, 30, 20, Math.PI, 0); ctx.fill();
          if (!acc.id.includes('beanie')) ctx.fillRect(w / 2 - 18, 28, 42, 5);
        } else if (acc.id.includes('shades') || acc.id.includes('frames')) {
          ctx.fillStyle = acc.color;
          ctx.fillRect(w / 2 - 16, 37, 32, 7);
        } else if (acc.id.includes('bag') || acc.id.includes('sling')) {
          ctx.strokeStyle = acc.color;
          ctx.lineWidth = 5;
          ctx.beginPath(); ctx.moveTo(w / 2 - 22, 72); ctx.lineTo(w / 2 + 22, 126); ctx.stroke();
        }

        if (acc.shine) {
          const glintX = w / 2 + Math.cos(now * 0.004) * 14;
          const glintY = (acc.subCat === 'Earrings' ? 46 : (acc.subCat === 'Chains' ? 86 : 124)) + Math.sin(now * 0.005) * 4;
          ctx.save();
          ctx.globalAlpha = pulse;
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.moveTo(glintX, glintY - 9); ctx.lineTo(glintX + 3, glintY - 3);
          ctx.lineTo(glintX + 9, glintY); ctx.lineTo(glintX + 3, glintY + 3);
          ctx.lineTo(glintX, glintY + 9); ctx.lineTo(glintX - 3, glintY + 3);
          ctx.lineTo(glintX - 9, glintY); ctx.lineTo(glintX - 3, glintY - 3);
          ctx.closePath(); ctx.fill();
          ctx.restore();
        }
      }

      this._previewAnimId = requestAnimationFrame(render);
    };
    this._previewAnimId = requestAnimationFrame(render);
  }

  openWardrobeHub(slotTab = null, subCat = null) {
    this._ensureWardrobeState();
    if (slotTab) {
      this.activeSlot = slotTab;
      this.activeSubCat = 'ALL';
    }
    if (subCat) this.activeSubCat = subCat;

    const hasCard = Boolean(window.BankingAndCreditEngine?.getActiveCard?.(this.state));
    const slots = ['Tops', 'Bottoms', 'Footwear', 'Accessories'];

    const slotTabsHtml = slots.map((s) => `
      <button class="btn ${this.activeSlot === s ? 'active' : ''}" style="padding:5px 10px;"
        onclick="window.wardrobeUI.openWardrobeHub('${s}', 'ALL')">${s}</button>
    `).join('');

    const subCatMap = {
      Tops: ['ALL', 'Tees & Hoodies', 'Jackets & Brand', 'Quadrant Gear', 'Football Jerseys', 'Basketball Jerseys'],
      Bottoms: ['ALL', 'Shorts', 'Jeans', 'Sweatpants', 'Cargos', 'Quadrant Shorts', 'State Shorts'],
      Footwear: ['ALL', 'Basketball', 'Casual', 'Athletic', 'Boots'],
      Accessories: ['ALL', 'Headwear & Bags', 'Chains', 'Watches', 'Rings & Bracelets', 'Earrings']
    };
    const subCats = subCatMap[this.activeSlot] || [];
    const subTabsHtml = subCats.length ? `<div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:8px;">${
      subCats.map((sc) => `
        <button class="btn ${this.activeSubCat === sc ? 'active' : ''}" style="padding:3px 8px; font-size:10px;"
          onclick="window.wardrobeUI.openWardrobeHub(null, '${sc}')">${sc}</button>
      `).join('')
    }</div>` : '';

    const itemsHtml = TWOOH_TWO_WARDROBE_CATALOG.filter((i) => {
      if (i.slot !== this.activeSlot) return false;
      if (this.activeSubCat !== 'ALL' && i.subCat !== this.activeSubCat) return false;
      return true;
    }).map((item) => {
      const owned = this.state.ownedWardrobeIds.includes(item.id) || item.price === 0;
      const equipped = this.state.equippedBySlot[item.slot] === item.id;
      const badge = item.shine
        ? '<span style="font-size:10px; color:#FFD76E; font-weight:700;">✨ HIGH-SHINE FINE JEWELRY</span>'
        : (item.flareColor ? '<span style="font-size:10px; color:#38BDF8; font-weight:700;">⚡ #202 QUADRANT FLARE</span>' : '');

      return `
        <div class="card" style="cursor:default; border-color:${equipped ? '#10B981' : (item.shine ? '#F59E0B' : '#334155')};">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
            <h4 style="font-size:12px;">${item.name}</h4>
            <span class="${owned ? 'emerald' : 'gold'}" style="font-size:11px;">${owned ? 'Owned' : `$${item.price.toLocaleString()}`}</span>
          </div>
          ${badge ? `<div style="margin-top:2px;">${badge}</div>` : ''}
          <p style="font-size:10.5px; color:#cbd5e1; margin-top:4px;">${item.desc}</p>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:7px;">
            ${equipped
              ? '<span class="emerald" style="font-size:11px;">✓ Currently Equipped</span>'
              : (owned
                ? `<button class="btn active" style="padding:4px 10px;" onclick="window.wardrobeUI.equipOrBuyItem('${item.id}', false)">Equip</button>`
                : `
                  <button class="btn active" style="padding:4px 9px;" onclick="window.wardrobeUI.equipOrBuyItem('${item.id}', false)">Buy Cash</button>
                  ${hasCard ? `<button class="btn" style="padding:4px 9px;" onclick="window.wardrobeUI.equipOrBuyItem('${item.id}', true)">💳 Credit Card</button>` : ''}
                `)
            }
          </div>
        </div>
      `;
    }).join('');

    const emotesHtml = AVATAR_EMOTES.map((e) => `
      <button class="btn" style="text-align:left; padding:6px 9px;" onclick="window.wardrobeUI.triggerEmote('${e.id}')">
        <strong>${e.icon} ${e.name}</strong>
      </button>
    `).join('');

    this.h.openModal('👕 Twooh Two Threads & 2.5D Wardrobe', `
      <div style="display:flex; gap:12px; align-items:stretch; flex-wrap:wrap; margin-bottom:10px;">
        <div style="width:150px; flex-shrink:0; background:#090d16; border:1px solid #334155; border-radius:12px; padding:8px; text-align:center;">
          <div style="font-size:10px; font-weight:800; color:#38BDF8; letter-spacing:1px; margin-bottom:4px;">2.5D LIVE FIT PREVIEW</div>
          <canvas id="u202-paperdoll-cvs" width="134" height="224" style="display:block; margin:0 auto;"></canvas>
        </div>
        <div style="flex:1; min-width:240px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
            <div style="display:flex; gap:6px; flex-wrap:wrap;">${slotTabsHtml}</div>
            <button class="btn ${this.state.useCrewColorway ? 'active' : ''}" style="padding:4px 9px; font-size:10.5px;"
              onclick="window.wardrobeUI.toggleCrewColorway()">🎨 Crew Colorway: ${this.state.useCrewColorway ? 'ON' : 'OFF'}</button>
          </div>
          ${subTabsHtml}
          <div class="grid-2" style="max-height:270px; overflow-y:auto;">${itemsHtml}</div>
        </div>
      </div>
      <h4 style="font-size:11px; color:#F59E0B; margin-bottom:5px;">AVATAR EMOTES</h4>
      <div class="grid-2">${emotesHtml}</div>
    `);
    this._start25DPreviewLoop();
  }
}

window.TWOOH_TWO_WARDROBE_CATALOG = TWOOH_TWO_WARDROBE_CATALOG;
window.AVATAR_EMOTES = AVATAR_EMOTES;
window.ClothingAndEmotesController = ClothingAndEmotesController;
export const CARRYOUT_UNIVERSAL_ITEMS = [
  { id: 'food_mumbo_wings', name: '4-Piece Chicken Wings & Fries w/ Mumbo Sauce', basePrice: 5000, desc: 'Crispy fried wings & fries drenched in sweet-tangy mumbo sauce.' },
  { id: 'food_half_half', name: 'Large Half & Half', basePrice: 3500, desc: 'Chilled cup of half sweet iced tea, half fresh lemonade.' },
  { id: 'food_steak_cheese', name: 'Steak & Cheese Sub ("Fully Loaded" w/ Hots)', basePrice: 2400, desc: 'Chopped ribeye, provolone, grilled onions, lettuce, tomato, mayo & hots.' },
  { id: 'food_half_smoke', name: 'All-Beef Half-Smoke w/ Chili, Mustard & Onions', basePrice: 1800, desc: 'Split-grilled smoked sausage on a steamed bun with spicy chili & mustard.' }
];

export const CARRYOUT_QUAD_SPECIALTIES = {
  NE: [
    { id: 'food_steamed_shrimp', name: 'Old Bay Steamed Shrimp Basket (1/2 lb)', basePrice: 3200, desc: 'Jumbo steamed shrimp seasoned heavily with Old Bay.' },
    { id: 'food_lake_trout', name: 'Crispy Lake Trout Box', basePrice: 2100, desc: 'Golden cornmeal-fried fish fillets on white bread with hot sauce & fries.' },
    { id: 'food_chopped_cheese', name: 'Loaded Chopped Cheese Hero', basePrice: 1500, desc: 'Seasoned ground beef chopped with melted American cheese & special sauce.' },
    { id: 'food_sp_fries', name: 'Seasoned Fries w/ Salt, Pepper & Ketchup', basePrice: 500, desc: 'Crispy crinkle-cut fries dusted with salt, black pepper & ketchup.' }
  ],
  NW: [
    { id: 'food_crab_cake', name: 'Jumbo Lump Crab Cake Platter', basePrice: 4200, desc: 'Broiled all-lump crab cake with remoulade, coleslaw & fries.' },
    { id: 'food_beef_tibs', name: 'Spiced Beef Tibs & Injera Platter', basePrice: 2800, desc: 'Sautéed spiced beef strips served with warm injera bread.' },
    { id: 'food_rotisserie_half', name: 'Charcoal Rotisserie Half-Chicken & Yuca', basePrice: 2200, desc: 'Wood-fired rotisserie half-chicken with yuca fries & herb sauces.' },
    { id: 'food_ham_biscuits', name: 'Country Ham & Cheddar Biscuits (2-Pc)', basePrice: 850, desc: 'Warm buttermilk biscuits stuffed with hickory-smoked ham & cheddar.' }
  ],
  SW: [
    { id: 'food_softshell_crab', name: 'Crispy Soft-Shell Crab Sandwich', basePrice: 3800, desc: 'Crispy fried whole soft-shell crab on brioche with seasoned aioli.' },
    { id: 'food_oyster_poboy', name: "Fried Oyster & Shrimp Po'Boy", basePrice: 3000, desc: 'Golden fried oysters & shrimp on a toasted roll with shredded lettuce.' },
    { id: 'food_oldbay_wings', name: 'Old Bay Honey Butter Chicken Box', basePrice: 1900, desc: 'Crispy fried chicken tossed in Old Bay & warm honey butter with fries.' },
    { id: 'food_whiting_sub', name: 'Crispy Fried Whiting Fish Sub', basePrice: 1600, desc: 'Golden cornmeal-battered whiting fillets on a soft sub roll.' }
  ],
  SE: [
    { id: 'food_oxtails_mac', name: 'Braised Oxtails & Baked Mac Platter', basePrice: 4500, desc: 'Slow-braised tender oxtails, rice & peas, and baked mac & cheese.' },
    { id: 'food_pit_beef', name: 'Pit Beef Sandwich w/ Tiger Sauce', basePrice: 2600, desc: 'Charcoal-seared top round sliced thin on a Kaiser roll with tiger sauce.' },
    { id: 'food_pulled_pork', name: 'Hickory Pulled Pork & Vinegar BBQ Plate', basePrice: 2000, desc: 'Slow-smoked pulled pork with tangy vinegar BBQ sauce & hushpuppies.' },
    { id: 'food_hot_tenders', name: 'Spicy Hot Chicken Tenders', basePrice: 1200, desc: 'Crispy jumbo tenders brushed with cayenne glaze & pickles.' }
  ]
};
export class GoGoCarryoutController {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
  }

  _getMenuForLocation(quad = 'NE', isMall = false) {
    const markup = isMall ? 1.02 : 1.0;
    const specialties = isMall
      ? [...CARRYOUT_QUAD_SPECIALTIES.NE, ...CARRYOUT_QUAD_SPECIALTIES.NW, ...CARRYOUT_QUAD_SPECIALTIES.SW, ...CARRYOUT_QUAD_SPECIALTIES.SE]
      : (CARRYOUT_QUAD_SPECIALTIES[quad] || CARRYOUT_QUAD_SPECIALTIES.NE);
    return [...CARRYOUT_UNIVERSAL_ITEMS, ...specialties].map((item) => ({ ...item, finalPrice: Math.round(item.basePrice * markup) }));
  }

  buyFoodItem(itemId, quad = 'NE', isMall = false, useCreditCard = false) {
    const item = this._getMenuForLocation(quad, isMall).find((i) => i.id === itemId);
    if (!item) return;
    const label = isMall ? `Galleria Food Court: ${item.name}` : `Go-Go Carryout (${quad}): ${item.name}`;
    if (useCreditCard && window.BankingAndCreditEngine) {
      const res = window.BankingAndCreditEngine.chargeCreditCard(this.state, item.finalPrice, label);
      if (!res.ok) return this.h.addToast(`💳 ${res.reason}`, '#F59E0B');
    } else {
      if ((this.state.cash || 0) < item.finalPrice) return this.h.addToast(`🍗 Need $${item.finalPrice.toLocaleString()} Wallet Cash!`, '#F59E0B');
      this.h.logTx(label, -item.finalPrice);
    }
    this.state.ownedFoodInventory = Array.isArray(this.state.ownedFoodInventory) ? this.state.ownedFoodInventory : [];
    this.state.ownedFoodInventory.push({ id: item.id, name: item.name, boughtAt: Date.now() });
    window.saveState?.();
    this.h.addToast(`🍗 Ordered <strong>${item.name}</strong>!`, '#10B981');
    isMall ? this.openMallHub('food') : this.openMenu(quad);
  }

  openMenu(quad = 'NE') {
    const q = ['NE', 'NW', 'SW', 'SE'].includes(quad) ? quad : 'NE';
    const hasCard = Boolean(window.BankingAndCreditEngine?.getActiveCard?.(this.state));
    const cardsHtml = this._getMenuForLocation(q, false).map((item) => `
      <div class="card" style="cursor:default; border-color:${item.basePrice >= 3500 ? '#F59E0B' : '#334155'};">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
          <h4 style="font-size:12px;">${item.name}</h4>
          <span class="gold" style="font-size:11.5px;">$${item.finalPrice.toLocaleString()}</span>
        </div>
        <p style="font-size:10.5px; color:#cbd5e1; margin-top:4px;">${item.desc}</p>
        <div style="display:flex; gap:6px; margin-top:7px;">
          <button class="btn active" style="padding:4px 9px;" onclick="window.goGoCarryout.buyFoodItem('${item.id}', '${q}', false, false)">Order Cash</button>
          ${hasCard ? `<button class="btn" style="padding:4px 9px;" onclick="window.goGoCarryout.buyFoodItem('${item.id}', '${q}', false, true)">💳 Card</button>` : ''}
        </div>
      </div>`).join('');
    this.h.openModal(`🍗 Go-Go Carryout & Grill (${q})`, `<div class="grid-2" style="max-height:360px; overflow-y:auto;">${cardsHtml}</div>`);
  }

  openMallHub(tab = 'food') {
    const hasCard = Boolean(window.BankingAndCreditEngine?.getActiveCard?.(this.state));
    const foodHtml = this._getMenuForLocation('NE', true).map((item) => `
      <div class="card" style="cursor:default; border-color:${item.basePrice >= 3500 ? '#F59E0B' : '#334155'};">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
          <h4 style="font-size:12px;">${item.name}</h4>
          <span class="gold" style="font-size:11.5px;">$${item.finalPrice.toLocaleString()}</span>
        </div>
        <p style="font-size:10.5px; color:#cbd5e1; margin-top:4px;">${item.desc}</p>
        <div style="display:flex; gap:6px; margin-top:7px;">
          <button class="btn active" style="padding:4px 9px;" onclick="window.goGoCarryout.buyFoodItem('${item.id}', 'NE', true, false)">Order Cash</button>
          ${hasCard ? `<button class="btn" style="padding:4px 9px;" onclick="window.goGoCarryout.buyFoodItem('${item.id}', 'NE', true, true)">💳 Card</button>` : ''}
        </div>
      </div>`).join('');
    this.h.openModal('🏬 Twooh Two Galleria — Central Shopping Hub', `
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
        <button class="btn ${tab === 'food' ? 'active' : ''}" onclick="window.goGoCarryout.openMallHub('food')">🍗 Master Food Court (+2%)</button>
        <button class="btn" onclick="window.wardrobeUI?.openWardrobeHub('Tops', 'ALL')">👕 202 Threads &amp; Kicks</button>
        <button class="btn" onclick="window.wardrobeUI?.openWardrobeHub('Accessories', 'Chains')">💎 Fine Jewelry Vault</button>
        <button class="btn" onclick="window.petShop?.openPetShop?.('gear')">🐾 Pet Gear &amp; Care</button>
        <button class="btn" onclick="window.interiorDecorator?.openCatalogModal?.()">🛋️ Home &amp; $10k+ Arcades</button>
      </div>
      <div class="grid-2" style="max-height:330px; overflow-y:auto;">${foodHtml}</div>
    `);
  }
}
window.GoGoCarryoutController = GoGoCarryoutController;
