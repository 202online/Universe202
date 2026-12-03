// World/WorldExpansionLoader.js
// Self-contained initializer & updater for all Universe #202 World Expansion Modules

export async function initWorldExpansion(scene, renderer, camera, avatarMgr, state, helpers) {
  const mods = [
    ['swRpgHarbor', './SwRpgHarborGateway.js', 'SwRpgHarborGateway'],
    ['nwXGames', './NwXGamesArena.js', 'NwXGamesArena'],
    ['neMmaCage', './NeMmaFightCage.js', 'NeMmaFightCage'],
    ['neGrandArcade2', './NeGrandArcade2.js', 'NeGrandArcade2'],
    ['swTradeJob', './SwTradeJobCampus.js', 'SwTradeJobCampus'],
// --- START: Register SwWinterXGamesArena in WorldExpansionLoader.js ---
    ['seLibrary202', './SeLibrary202Pavilion.js', 'SeLibrary202Pavilion'],
    ['swWinterXGames', './SwWinterXGamesArena.js', 'SwWinterXGamesArena']
// --- END: Register SwWinterXGamesArena in WorldExpansionLoader.js ---

  ];

  for (const [winKey, relPath, exportName] of mods) {
    try {
      const mod = await import(relPath);
      const Cls = mod[exportName] || mod.default;
      if (!Cls) {
        console.error(`[WorldExpansion] Export "${exportName}" missing in ${relPath}`);
        continue;
      }
      window[winKey] = new Cls(scene, avatarMgr, state, helpers);
      console.info(`[WorldExpansion] ✅ Loaded & spawned ${exportName}`);
    } catch (err) {
      console.error(`[WorldExpansion] ❌ Failed loading ${relPath}:`, err);
    }
  }

   // Ad, Reward & Clean Wallet Item System (Global Settings + Phone Settings Sync)
  let adWallet = null;
  try {
    const adMod = await import('./AdRewardAndWalletSystem.js');
    const AdCls = adMod.AdRewardAndWalletSystem || adMod.default;
    if (AdCls) {
      adWallet = new AdCls(state, helpers);
      console.info('[WorldExpansion] ✅ Loaded AdRewardAndWalletSystem');
    }
  } catch (err) {
    console.error('[WorldExpansion] ❌ Failed loading AdRewardAndWalletSystem.js:', err);
  }

  // Multi-Modal GPS, 8 Metro Entrances -> 5 Stations & 44 Metrobus Stops
  let transitGps = null;
  try {
    const trMod = await import('./TransitAndGpsSystem.js');
    const TrCls = trMod.TransitAndGpsSystem || trMod.default;
    if (TrCls) {
      transitGps = new TrCls(scene, avatarMgr, camera, state, helpers);
      window.transitGps = transitGps;
      console.info('[WorldExpansion] ✅ Loaded TransitAndGpsSystem');
    }
  } catch (err) {
    console.error('[WorldExpansion] ❌ Failed loading TransitAndGpsSystem.js:', err);
  }

  // Lower-Right Rotating 8-Point Compass Minimap + Expandable Map ([M]) + Coords Pin
  let compassRadar = null;
  try {
    const radMod = await import('./MinimapCompass8Point.js');
    const RadCls = radMod.MinimapCompass8Point || radMod.default;
    if (RadCls) {
      compassRadar = new RadCls(avatarMgr, camera, state, transitGps);
      window.compassRadar = compassRadar;
      console.info('[WorldExpansion] ✅ Loaded MinimapCompass8Point');
    }
  } catch (err) {
    console.error('[WorldExpansion] ❌ Failed loading MinimapCompass8Point.js:', err);
  }

  // Run WebGLOptimizer last so all new static meshes get batched into InstancedMesh
  let optimizer = null;
  try {
    const optMod = await import('./WebGLOptimizer.js');
    const OptCls = optMod.WebGLOptimizer || optMod.default;
    if (OptCls) {
      optimizer = new OptCls(scene, renderer, camera);
      optimizer.optimizeScene(avatarMgr?.playerRoot);
      window.webglOptimizer = optimizer;
    }
  } catch (err) {
    console.error('[WorldExpansion] ❌ Failed loading WebGLOptimizer.js:', err);
  }

  // Unified [E] interaction listener for all buildings, Metro Entrances & Metrobus Stops
  window.addEventListener('keydown', (e) => {
    if ((e.key === 'e' || e.key === 'E') && !e.repeat) {
      if (window.swRpgHarbor?._promptVisible) window.swRpgHarbor.startExpeditionVoyage();
      else if (window.neMmaCage?._promptVisible) window.neMmaCage.openMmaGame();
      else if (window.neGrandArcade2?._promptVisible) window.neGrandArcade2.openArcadeMenu();
      else if (window.nwXGames?._promptVisible) window.nwXGames.openXGames();
      else if (window.swTradeJob?._promptVisible) window.swTradeJob.openTradeJobHub();
      else if (window.seLibrary202?._promptVisible) window.seLibrary202.openLibrary();
      else if (window.quadRecCenters?._activeCenter) window.quadRecCenters.triggerActivePrompt();
    }
  });

  return {
    update(nowSec, dt, envMode) {
      window.swRpgHarbor?.update?.(nowSec, dt, camera);
           window.neMmaCage?.update?.(nowSec);
      window.neGrandArcade2?.update?.(nowSec);
      window.nwXGames?.update?.(nowSec);
      window.swTradeJob?.update?.(nowSec);
      window.seLibrary202?.update?.(nowSec, dt);
      window.quadRecCenters?.update?.();
      transitGps?.update?.(dt);
      compassRadar?.update?.();
      optimizer?.update?.(performance.now(), envMode);
    }
  };
}

