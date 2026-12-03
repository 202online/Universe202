// Universe202/Core/JobsCatalog.js
// ALL 12 PHYSICAL TRADE CAREERS + CIVIC GIGS
// DAILY RULE: 1 LEVEL-1 SHIFT + 1 LEVEL-2 SHIFT + 1 LEVEL-3 SHIFT (ANY CAREER)
// PRIOR-DAY 3/3 PASS MULTIPLIERS:
//   -> INSIDE SPECIALTY CASH: 1.2X (LV1), 1.3X (LV2), 1.4X (LV3)
//   -> OUTSIDE SPECIALTY XP:  1.3X (LV1), 1.6X (LV2), 1.8X (LV3)
// ATTEMPTS RULE: 3 BASE ATTEMPTS (+1 AT LV30, +1 AT LV70, +1 AT LV100 | -10% PAY PER FAIL)

export const SHIFT_TIERS = {
  1: { tier: 1, label: 'Level 1 Shift (Apprentice)', cashMult: 1.0, specCashMult: 1.2, baseXp: 120, outSpecXpMult: 1.3 },
  2: { tier: 2, label: 'Level 2 Shift (Journeyman)', cashMult: 1.45, specCashMult: 1.3, baseXp: 175, outSpecXpMult: 1.6 },
  3: { tier: 3, label: 'Level 3 Shift (Master)', cashMult: 2.0, specCashMult: 1.4, baseXp: 240, outSpecXpMult: 1.8 }
};

export const TRADE_CAREERS_CATALOG = [
  {
    id: 'job_carpentry',
    title: 'District Master Carpentry',
    skillKey: 'carpentry',
    hub: 'Foundry Row Millwork (SE)',
    basePay: 190,
    taskPrompt: 'Frame custom cedar beams & install storefront trim at Chuck Brown Plaza.',
    steps: [
      { prompt: 'Measure & Cut Cedar Beams', correct: 'Measure Twice & Miter Cut', decoys: ['Eyeball Freehand Cut', 'Skip Laser Level'] },
      { prompt: 'Level Structural Wall Studs', correct: 'Plumb & Shim 16" On-Center', decoys: ['Nail Without Plumb Line', 'Leave Loose Anchor'] },
      { prompt: 'Anchor Plaza Storefront Trim', correct: 'Countersink & Wood-Fill Trim', decoys: ['Overdrive Split Nails', 'Skip Weather Seal'] }
    ]
  },
  {
    id: 'job_electrical',
    title: 'Metro Grid Electrical Tech',
    skillKey: 'electrical',
    hub: 'Origin Square Substation (NE)',
    basePay: 215,
    taskPrompt: 'Rewire high-voltage arcade breakers & Plaza Go-Go stage lighting.',
    steps: [
      { prompt: 'De-Energize Main Panel', correct: 'Lockout / Tagout & Verify 0V', decoys: ['Pull Live Busbar Barehanded', 'Bypass Ground Fault'] },
      { prompt: 'Splice Stage Conduit Feeders', correct: 'Torque Rated Wire Nuts & Tape', decoys: ['Twist Loose Exposed Copper', 'Mix Neutral & Hot'] },
      { prompt: 'Test 240V Load Balance', correct: 'Clamp Ammeter & Step-Up Load', decoys: ['Flip All Breakers Blind', 'Ignore Arc Trip'] }
    ]
  },
  {
    id: 'job_plumbing',
    title: 'Potomac Pipe & Hydro Plumbing',
    skillKey: 'plumbing',
    hub: 'Harbor Point Waterworks (SW)',
    basePay: 205,
    taskPrompt: 'Pressurize copper water mains & clear marina dock drainage lines.',
    steps: [
      { prompt: 'Isolate Harbor Main Valve', correct: 'Close Gate Valve & Bleed Line', decoys: ['Cut Pressurized Pipe', 'Leave Drain Open'] },
      { prompt: 'Join Type-L Copper Tubing', correct: 'Ream, Flux & Sweat Solder Joint', decoys: ['Dry-Fit Without Flux', 'Overheat Fitting'] },
      { prompt: 'Verify Dock Line PSI', correct: 'Hydro-Test at 65 PSI Gauge', decoys: ['Skip Leak Check', 'Max Pump Surge'] }
    ]
  },
  {
    id: 'job_hvac',
    title: 'Twooh Two Climate & HVAC',
    skillKey: 'hvac',
    hub: 'Twooh Two Super Dome Mechanical (NW)',
    basePay: 210,
    taskPrompt: 'Calibrate arena chillers & rooftop penthouse air handlers.',
    steps: [
      { prompt: 'Check Chiller Refrigerant Loop', correct: 'Attach Manifold & Check Subcool', decoys: ['Vent Line to Air', 'Guess Charge Weight'] },
      { prompt: 'Service Air Handler Filtration', correct: 'Seat MERV-13 HEPA Array', decoys: ['Install Backwards', 'Leave Bypass Gap'] },
      { prompt: 'Balance Quadrant Supply Ducts', correct: 'Calibrate Anemometer Dampers', decoys: ['Lock All Vents Shut', 'Over-Amp Blower'] }
    ]
  },
  {
    id: 'job_welding',
    title: 'Foundry Structural Welding',
    skillKey: 'welding',
    hub: 'Foundry Row Steelworks (SE)',
    basePay: 225,
    taskPrompt: 'MIG-weld reinforced steel barriers for Gridlock Coliseum.',
    steps: [
      { prompt: 'Prep Steel Joint Bevel', correct: 'Grind Mill Scale & Clamp Jig', decoys: ['Weld Over Rust & Oil', 'Skip Ground Clamp'] },
      { prompt: 'Run Root & Cap Pass', correct: 'Steady 75/25 Shielding Gas Bead', decoys: ['Turn Off Shielding Gas', 'Max Wire Feed Jam'] },
      { prompt: 'Inspect Barrier Seam', correct: 'Chip Slag & Dye-Penetrant Test', decoys: ['Paint Over Cracks', 'Drop Hot Steel'] }
    ]
  },
  {
    id: 'job_masonry',
    title: 'Monument Stone & Masonry',
    skillKey: 'masonry',
    hub: 'District Museum Restoration (NW)',
    basePay: 200,
    taskPrompt: 'Lay heritage limestone pavers & mortar retaining walls.',
    steps: [
      { prompt: 'Mix Type-S Mortar Batch', correct: 'Blend Water to Butter Consistency', decoys: ['Pour Soupy Mix', 'Use Dry Sand Only'] },
      { prompt: 'Set Heritage Limestone Course', correct: 'Butter Bed & Tap to String Line', decoys: ['Stack Dry Without Mortar', 'Ignore Level'] },
      { prompt: 'Tool & Seal Joints', correct: 'Concave Strike & Breathable Seal', decoys: ['Smear Face Stone', 'Leave Open Gaps'] }
    ]
  },
  {
    id: 'job_auto_mechanic',
    title: 'Gridlock Pit Auto Mechanic',
    skillKey: 'auto_mechanic',
    hub: 'Foundry Row Garage (SE)',
    basePay: 220,
    taskPrompt: 'Rebuild twin-turbo manifolds & align track suspension geometry.',
    steps: [
      { prompt: 'Diagnose Boost Leak', correct: 'Smoke-Test Intake & Read OBD', decoys: ['Clear Codes & Guess', 'Unplug MAF Sensor'] },
      { prompt: 'Install Twin-Turbo Manifold', correct: 'Torque Studs in Star Sequence', decoys: ['Impact-Wrench Cross-Thread', 'Reuse Blown Gasket'] },
      { prompt: 'Dial In Track Alignment', correct: 'Set Camber/Toe on Laser Rack', decoys: ['Eyeball Wheel Angle', 'Skip Test Run'] }
    ]
  },
  {
    id: 'job_landscaping',
    title: 'Ourboretum Grounds & Forestry',
    skillKey: 'landscaping',
    hub: 'Ourboretum Conservatory (NE)',
    basePay: 180,
    taskPrompt: 'Prune cherry blossom groves & grade botanical walkways.',
    steps: [
      { prompt: 'Prune Cherry Blossom Canopy', correct: 'Sanitize Shears & Cut Outside Collar', decoys: ['Rip Bark Down Trunk', 'Top Main Leader'] },
      { prompt: 'Dress Botanical Beds', correct: 'Spread 3" Hardwood Mulch Ring', decoys: ['Volcano-Pile Against Bark', 'Smother Crown'] },
      { prompt: 'Calibrate Drip Irrigation', correct: 'Set Morning Moisture Timer', decoys: ['Flood Walkway', 'Leave Valve Stuck'] }
    ]
  },
  {
    id: 'job_commercial_driving',
    title: 'District Freight & Commercial Fleet',
    skillKey: 'commercial_driving',
    hub: 'Harbor Point Freight Terminal (SW)',
    basePay: 220,
    taskPrompt: 'Haul containerized cargo between The Waterfront Pier & Foundry Row.',
    steps: [
      { prompt: 'Pre-Trip CDL Inspection', correct: 'Check Air Brakes, Kingpin & Tires', decoys: ['Skip Walkaround', 'Ignore Low Air Buzzer'] },
      { prompt: 'Secure Container Twist-Locks', correct: 'Lock All 4 Corners & Check Weight', decoys: ['Leave Rear Unlatched', 'Overload Axle'] },
      { prompt: 'Complete Foundry Drop-Off', correct: 'Back to Dock & Sign Bill of Lading', decoys: ['Jackknife Trailer', 'Drop Wrong Bay'] }
    ]
  },
  {
    id: 'job_line_work',
    title: 'High-Voltage Overhead Line Worker',
    skillKey: 'line_work',
    hub: 'District Power Yard (SE)',
    basePay: 240,
    taskPrompt: 'Hoist transformer relays & tension overhead District power feeders.',
    steps: [
      { prompt: 'Stabilize Bucket Rig', correct: 'Deploy Outriggers & Ground Truck', decoys: ['Boom Up on Soft Mud', 'Skip Insulated Gloves'] },
      { prompt: 'Replace Pole Insulator', correct: 'Hot-Stick Tie & Torque Jumper', decoys: ['Touch Phase to Neutral', 'Drop Hardware'] },
      { prompt: 'Energize Feeder Circuit', correct: 'Close Cutout Fuse & Verify Phase', decoys: ['Bypass Transformer', 'Leave Line Slack'] }
    ]
  },
  {
    id: 'job_culinary_prep',
    title: 'Blossom Heights Culinary Prep',
    skillKey: 'culinary_prep',
    hub: 'Blossom Heights Kitchen (NW)',
    basePay: 185,
    taskPrompt: 'Prep signature DC half-smokes, mumbo glaze & fresh waterfront catch.',
    steps: [
      { prompt: 'Prep Fresh Kitchen Station', correct: 'Sanitize Board & Chill Seafood', decoys: ['Mix Raw & Cooked Boards', 'Leave Fish Warm'] },
      { prompt: 'Sear & Glaze Signature Entrees', correct: 'Grill to Temp & Brush Mumbo Glaze', decoys: ['Char Outside Raw Inside', 'Burn Sauce'] },
      { prompt: 'Plate & Expedite Orders', correct: 'Garnish Hot Plates & Call Runner', decoys: ['Send Cold Order', 'Mix Up Tickets'] }
    ]
  },
  {
    id: 'job_sanitation_logistics',
    title: 'Clean District Sanitation & Logistics',
    skillKey: 'sanitation_logistics',
    hub: 'Central Depot (SW)',
    basePay: 190,
    taskPrompt: 'Clear post-festival Plaza recycling & optimize quadrant route bins.',
    steps: [
      { prompt: 'Sweep Plaza Event Sector', correct: 'Load Compactor & Clear Drains', decoys: ['Block Metro Entrance', 'Leave Glass'] },
      { prompt: 'Sort Recycling & Compost', correct: 'Separate Metals, Plastics & Organics', decoys: ['Dump All in One Bin', 'Skip Compaction'] },
      { prompt: 'Log Quadrant Route Completion', correct: 'Weigh Load & Sync Depot Manifest', decoys: ['Skip Weigh Station', 'Park Unsecured'] }
    ]
  },
  {
    id: 'job_channel1_field',
    title: 'Channel 1 Field Correspondent',
    skillKey: 'journalism',
    hub: 'Channel 1 Broadcast Studio (Central)',
    basePay: 205,
    taskPrompt: 'Interview District hustlers & file live headlines before the :45 broadcast.',
    steps: [
      { prompt: 'Capture Street Interview', correct: 'Mic Check & Record Clean Soundbite', decoys: ['Forget to Hit Record', 'Stand in Traffic'] },
      { prompt: 'Verify District Tip', correct: 'Confirm Source Before Airing', decoys: ['Publish Unchecked Rumor', 'Misspell Names'] },
      { prompt: 'Upload Live :45 Feed', correct: 'Sync Uplink to Channel 1 Desk', decoys: ['Miss Broadcast Cue', 'Drop Audio Track'] }
    ]
  },
  {
    id: 'job_civic_clerk',
    title: 'City Hall Permit & Policy Clerk',
    skillKey: 'civic_leadership',
    hub: 'Twooh Two City Hall (Central)',
    basePay: 195,
    taskPrompt: 'Audit quadrant zoning permits & certify neighborhood improvement grants.',
    steps: [
      { prompt: 'Review Quadrant Filing', correct: 'Cross-Check Parcel & Zoning Map', decoys: ['Approve Blank Form', 'Lose Application'] },
      { prompt: 'Verify Safety Compliance', correct: 'Confirm Fire & ADA Clearance', decoys: ['Skip Inspection Log', 'Ignore Code'] },
      { prompt: 'Issue Official District Seal', correct: 'Timestamp & File Public Record', decoys: ['Stamp Wrong Tier', 'Close Without Saving'] }
    ]
  }
];
export class TradeAndCareerJobsController {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
    this._activeShift = null;
    this._ensureDailyJobTracking();
  }

  _getEstDateKey(offsetDays = 0) {
    const d = new Date(Date.now() + offsetDays * 86400000);
    return d.toLocaleDateString('en-US', { timeZone: 'America/New_York' });
  }

  _ensureDailyJobTracking() {
    const todayKey = this._getEstDateKey(0);
    const yesterdayKey = this._getEstDateKey(-1);

    if (this.state.dailyJobTrackerDate !== todayKey) {
      const prevTiers = this.state.dailyShiftTiersCompleted || {};
      const completedAll3PriorDay =
        this.state.dailyJobTrackerDate === yesterdayKey &&
        Boolean(prevTiers && prevTiers && prevTiers);

      this.state.dailyJobTrackerDate = todayKey;
      this.state.priorDayAll3Completed = completedAll3PriorDay || (this.state.lastAll3CompletedDate === yesterdayKey);
      this.state.dailyShiftTiersCompleted = { 1: false, 2: false, 3: false };
      this.state.dailyJobOffersCompleted = {};
    }

    if (this.state.lastAll3CompletedDate === yesterdayKey) {
      this.state.priorDayAll3Completed = true;
    }

    this.state.dailyShiftTiersCompleted = this.state.dailyShiftTiersCompleted || { 1: false, 2: false, 3: false };
    this.state.chosenJobSpecialty = this.state.chosenJobSpecialty || 'carpentry';
  }

  _hasPriorDayMultiplierPass() {
    this._ensureDailyJobTracking();
    return Boolean(this.state.priorDayAll3Completed);
  }

  _getCompletedCountToday() {
    this._ensureDailyJobTracking();
    const t = this.state.dailyShiftTiersCompleted;
    return [t, t, t].filter(Boolean).length;
  }

  _getSkillLevel(skillKey) {
    if (window.skillsMgr?.getProgressInfo) {
      return window.skillsMgr.getProgressInfo(skillKey).level || 1;
    }
    return 1;
  }

  _getMaxAttemptsForLevel(skillLevel) {
    let attempts = 3;
    if (skillLevel >= 30) attempts += 1;
    if (skillLevel >= 70) attempts += 1;
    if (skillLevel >= 100) attempts += 1;
    return attempts;
  }

  setSpecialty(skillKey) {
    this._ensureDailyJobTracking();
    if (this._getCompletedCountToday() > 0) {
      return this.h.addToast('🔒 Specialty can only be changed before starting your first shift of the day!', '#F59E0B');
    }
    this.state.chosenJobSpecialty = skillKey;
    const pretty = skillKey.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    this.h.addToast(`⭐ Chosen Specialty set to <strong>${pretty}</strong>!`, '#10B981');
    this.openJobsDirectory();
  }

  _calculateShiftRewards(job, tierNum) {
    const tierSpec = SHIFT_TIERS[tierNum] || SHIFT_TIERS;
    const lv = this._getSkillLevel(job.skillKey);
    const maxAttempts = this._getMaxAttemptsForLevel(lv);
    const isSpecialty = this.state.chosenJobSpecialty === job.skillKey;
    const hasPass = this._hasPriorDayMultiplierPass();

    const skillPayScale = 1 + (lv - 1) * 0.02;
    const cashMult = (isSpecialty && hasPass) ? tierSpec.specCashMult : 1.0;
    const cash = Math.round(job.basePay * tierSpec.cashMult * skillPayScale * cashMult);

    const xpMult = (!isSpecialty && hasPass) ? tierSpec.outSpecXpMult : 1.0;
    const xp = Math.round(tierSpec.baseXp * xpMult);

    return {
      tier: tierNum,
      level: lv,
      maxAttempts,
      isSpecialty,
      hasPass,
      cashMult,
      xpMult,
      cash,
      xp
    };
  }

  startShift(jobId, tierNum) {
    this._ensureDailyJobTracking();
    const job = TRADE_CAREERS_CATALOG.find((j) => j.id === jobId);
    if (!job) return;

    const doneCount = this._getCompletedCountToday();
    if (doneCount >= 3) {
      return this.h.addToast('🛑 Daily Shift Cap Reached (Lv 1, Lv 2 & Lv 3 completed today). Resets at Midnight EST!', '#F59E0B');
    }

    if (this.state.dailyShiftTiersCompleted[tierNum]) {
      return this.h.addToast(`🔒 Today's Level ${tierNum} shift slot is already used! Pick an open shift tier.`, '#F59E0B');
    }

    const rewards = this._calculateShiftRewards(job, tierNum);
    this._activeShift = {
      job,
      tierNum,
      stepIndex: 0,
      maxAttempts: rewards.maxAttempts,
      attemptsLeft: rewards.maxAttempts,
      failCount: 0,
      rewards
    };
    this._renderShiftModal();
  }

  submitShiftChoice(isCorrect) {
    const shift = this._activeShift;
    if (!shift) return;

    if (!isCorrect) {
      shift.attemptsLeft -= 1;
      shift.failCount += 1;

      if (shift.attemptsLeft <= 0) {
        const { job, tierNum, maxAttempts } = shift;
        this._activeShift = null;
        this._ensureDailyJobTracking();
        this.state.dailyShiftTiersCompleted[tierNum] = true;
        this.h.addToast(`❌ <strong>Shift Failed (0/${maxAttempts} Attempts Left):</strong> ${job.title} Lv.${tierNum} ended with $0 payout.`, '#FB7185');
        return this.openJobsDirectory();
      }

      const retainPct = Math.max(10, Math.round((1 - shift.failCount * 0.10) * 100));
      this.h.addToast(`⚠️ Mistake on the job! <strong>${shift.attemptsLeft}/${shift.maxAttempts} attempts left</strong> — payout reduced to <strong>${retainPct}%</strong> (-10%).`, '#F59E0B');
      return this._renderShiftModal();
    }

    shift.stepIndex += 1;
    if (shift.stepIndex >= shift.job.steps.length) {
      const { job, tierNum, rewards, failCount } = shift;
      this._activeShift = null;
      this._ensureDailyJobTracking();

      this.state.dailyShiftTiersCompleted[tierNum] = true;
      const doneNow = this._getCompletedCountToday();
      const payoutScale = Math.max(0.1, 1 - failCount * 0.10);
      const finalCash = Math.round(rewards.cash * payoutScale);

      this.h.logTx(`Lv.${tierNum} Shift (${doneNow}/3): ${job.title}`, finalCash);
      this.h.grantSkillXp?.(job.skillKey, rewards.xp, `${job.title} (Lv.${tierNum})`);

      let statusNote = '';
      if (rewards.cashMult > 1) statusNote = ` (${rewards.cashMult}x Specialty Cash)`;
      else if (rewards.xpMult > 1) statusNote = ` (${rewards.xpMult}x Cross-Train XP)`;
      if (failCount > 0) statusNote += ` [-${failCount * 10}% attempt penalty]`;

      if (doneNow === 3) {
        this.state.lastAll3CompletedDate = this._getEstDateKey(0);
        this.h.addToast(
          `🏆 <strong>3/3 Daily Shifts Complete!</strong> +$${finalCash.toLocaleString()} &amp; +${rewards.xp} XP${statusNote} • Tomorrow's <strong>1.2x/1.3x/1.4x Cash &amp; 1.3x/1.6x/1.8x XP Pass</strong> Unlocked!`,
          '#10B981'
        );
      } else {
        this.h.addToast(
          `🛠️ <strong>Lv.${tierNum} Shift Complete (${doneNow}/3)!</strong> +$${finalCash.toLocaleString()} &amp; +${rewards.xp} XP${statusNote}`,
          '#10B981'
        );
      }

      return this.openJobsDirectory();
    }

    this._renderShiftModal();
  }
  _renderShiftModal() {
    const shift = this._activeShift;
    if (!shift) return;
    const { job, tierNum, stepIndex, rewards, attemptsLeft, maxAttempts, failCount } = shift;
    const stepObj = job.steps[stepIndex];
    const pct = Math.round((stepIndex / job.steps.length) * 100);
    const retainScale = Math.max(0.1, 1 - failCount * 0.10);
    const currentCash = Math.round(rewards.cash * retainScale);

    const options = [
      { label: stepObj.correct, ok: true },
      ...stepObj.decoys.map((d) => ({ label: d, ok: false }))
    ].sort(() => Math.random() - 0.5);

    const choiceButtonsHtml = options.map((opt) => `
      <button class="btn" style="width:100%; text-align:left; padding:9px 12px; margin-bottom:6px; font-size:12px;"
              onclick="window.tradeJobs.submitShiftChoice(${opt.ok})">
        ▶ ${opt.label}
      </button>
    `).join('');

    this.h.openModal(`🛠️ ${job.title} — Level ${tierNum} Shift (Lv.${rewards.level})`, `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px; font-size:11.5px;">
        <span>Attempts Left: <strong class="${attemptsLeft === maxAttempts ? 'emerald' : 'gold'}">${attemptsLeft} / ${maxAttempts}</strong> (${Math.round(retainScale * 100)}% Pay)</span>
        <span>
          Current Payout: <strong class="emerald">$${currentCash.toLocaleString()}</strong> •
          <strong class="gold">+${rewards.xp} XP</strong>
        </span>
      </div>
      <div style="height:8px; background:#1e293b; border-radius:6px; overflow:hidden; margin-bottom:10px;">
        <div style="width:${pct}%; height:100%; background:#10B981; transition:0.2s;"></div>
      </div>
      <div class="card" style="cursor:default; border-color:#38BDF8; margin-bottom:10px;">
        <h4 style="font-size:12px; color:#38BDF8;">Step ${stepIndex + 1} of ${job.steps.length}: ${stepObj.prompt}</h4>
        <p style="font-size:11px; color:#94a3b8; margin-top:3px;">Select the proper trade procedure (each wrong choice costs 1 attempt &amp; -10% cash payout):</p>
      </div>
      ${choiceButtonsHtml}
      <div style="text-align:right; margin-top:6px;">
        <button class="btn" onclick="window.tradeJobs.openJobsDirectory()">Abandon Shift</button>
      </div>
    `);
  }

  openJobsDirectory() {
    this._activeShift = null;
    this._ensureDailyJobTracking();
    const tiersDone = this.state.dailyShiftTiersCompleted;
    const doneCount = this._getCompletedCountToday();
    const hasPass = this._hasPriorDayMultiplierPass();
    const specKey = this.state.chosenJobSpecialty;
    const prettySpec = specKey.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    const specOptions = TRADE_CAREERS_CATALOG.map((j) => {
      const label = j.skillKey.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      return `<option value="${j.skillKey}" ${j.skillKey === specKey ? 'selected' : ''}>${label}</option>`;
    }).join('');

    const passStatusHtml = hasPass
      ? '<span class="emerald">🟢 Prior-Day 3/3 Pass ACTIVE: Specialty Cash (1.2x / 1.3x / 1.4x) &amp; Cross-Train XP (1.3x / 1.6x / 1.8x)!</span>'
      : '<span class="gold">🔒 Prior-Day 3/3 Pass Inactive: Complete all 3 shifts today (Lv 1 + Lv 2 + Lv 3) to unlock tomorrow\'s multipliers!</span>';

    const headerCard = `
      <div class="card" style="cursor:default; border-color:${hasPass ? '#10B981' : '#F59E0B'}; margin-bottom:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <h4>⭐ Chosen Specialty: <span class="gold">${prettySpec}</span> (${doneCount}/3 Shifts Today)</h4>
            <p style="font-size:11px; margin-top:3px;">${passStatusHtml}</p>
            <p style="font-size:10.5px; color:#94a3b8; margin-top:3px;">
              • Daily Rule: <strong>1x Lv.1 + 1x Lv.2 + 1x Lv.3</strong> shift • Base 3 Attempts (+1 at Lv.30, +1 at Lv.70, +1 at Lv.100 • -10% pay/fail).
            </p>
          </div>
          <div>
            <label style="font-size:10.5px; color:#94a3b8; display:block; margin-bottom:3px;">Switch Daily Specialty:</label>
            <select onchange="window.tradeJobs.setSpecialty(this.value)"
                    style="background:#0f172a; color:#f8fafc; border:1px solid #38BDF8; border-radius:6px; padding:5px 8px; font-size:11.5px;">
              ${specOptions}
            </select>
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px; font-size:11px;">
          <span style="padding:3px 8px; border-radius:6px; background:${tiersDone ? '#064e3b' : '#1e293b'}; border:1px solid ${tiersDone ? '#10B981' : '#38BDF8'};">
            ${tiersDone ? '✓ Level 1 Done' : '🟢 Level 1 Open'}
          </span>
          <span style="padding:3px 8px; border-radius:6px; background:${tiersDone ? '#064e3b' : '#1e293b'}; border:1px solid ${tiersDone ? '#10B981' : '#38BDF8'};">
            ${tiersDone ? '✓ Level 2 Done' : '🟢 Level 2 Open'}
          </span>
          <span style="padding:3px 8px; border-radius:6px; background:${tiersDone ? '#064e3b' : '#1e293b'}; border:1px solid ${tiersDone ? '#10B981' : '#38BDF8'};">
            ${tiersDone ? '✓ Level 3 Done' : '🟢 Level 3 Open'}
          </span>
        </div>
      </div>
    `;

    const cardsHtml = TRADE_CAREERS_CATALOG.map((job) => {
      const isSpec = job.skillKey === specKey;
      const r1 = this._calculateShiftRewards(job, 1);
      const r2 = this._calculateShiftRewards(job, 2);
      const r3 = this._calculateShiftRewards(job, 3);

      return `
        <div class="card" style="cursor:default; border-color:${isSpec ? '#F59E0B' : '#334155'};">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
            <h4 style="font-size:12.5px;">${isSpec ? '⭐ ' : ''}${job.title}</h4>
            <span class="emerald" style="font-size:11px;">Lv.${r1.level} • ${r1.maxAttempts} Att.</span>
          </div>
          <p style="font-size:10.5px; color:#94a3b8; margin-top:2px;">
            📍 ${job.hub} • ${isSpec ? '<strong class="gold">Specialty (1.2x / 1.3x / 1.4x Cash)</strong>' : '<span class="cyan">Outside Specialty (1.3x / 1.6x / 1.8x XP)</span>'}
          </p>
          <p style="font-size:11px; color:#cbd5e1; margin-top:4px;">${job.taskPrompt}</p>
          <div style="display:flex; gap:5px; flex-wrap:wrap; margin-top:8px;">
            <button class="btn ${tiersDone ? '' : 'active'}" style="flex:1; padding:5px 6px; font-size:10.5px; opacity:${tiersDone ? '0.5' : '1'};"
                    onclick="window.tradeJobs.startShift('${job.id}', 1)">
              ${tiersDone ? '✓ Lv.1' : `Lv.1 ($${r1.cash} | +${r1.xp}xp)`}
            </button>
            <button class="btn ${tiersDone ? '' : 'active'}" style="flex:1; padding:5px 6px; font-size:10.5px; opacity:${tiersDone ? '0.5' : '1'};"
                    onclick="window.tradeJobs.startShift('${job.id}', 2)">
              ${tiersDone ? '✓ Lv.2' : `Lv.2 ($${r2.cash} | +${r2.xp}xp)`}
            </button>
            <button class="btn ${tiersDone ? '' : 'active'}" style="flex:1; padding:5px 6px; font-size:10.5px; opacity:${tiersDone ? '0.5' : '1'};"
                    onclick="window.tradeJobs.startShift('${job.id}', 3)">
              ${tiersDone ? '✓ Lv.3' : `Lv.3 ($${r3.cash} | +${r3.xp}xp)`}
            </button>
          </div>
        </div>
      `;
    }).join('');

    this.h.openModal('🛠️ District #202 Trade & Career Directory', headerCard + `<div class="grid-2">${cardsHtml}</div>`);
  }
}

window.SHIFT_TIERS = SHIFT_TIERS;
window.TRADE_CAREERS_CATALOG = TRADE_CAREERS_CATALOG;
