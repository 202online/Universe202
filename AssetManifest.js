// Core/AssetManifest.js
// Metadata for installed 3D assets. 2.5D/2D interior content is intentionally excluded.

const asset = (path, category, bytes, priority, mobileVariant = null) => ({
  path,
  category,
  bytes,
  priority,
  mobileVariant
});

export const ASSET_MANIFEST = [
  asset('./Assets/Avatars/Base/avaturn_mobile.glb', 'avatar', 3260864, 'startup'),
  asset('./Assets/Avatars/Base/avaturn_high_detail.glb', 'avatar', 14115948, 'optional', './Assets/Avatars/Base/avaturn_mobile.glb'),
  asset('./Assets/Vehicles/Cars/upload_cybertruck.glb', 'vehicle', 211452, 'lazy'),
  asset('./Assets/Vehicles/Cars/upload_muscle.glb', 'vehicle', 355548, 'lazy'),
  asset('./Assets/Vehicles/Cars/1998_mercedes_benz_cl55_amg.glb', 'vehicle', 540332, 'lazy'),
  asset('./Assets/Vehicles/Cars/upload_city_car.glb', 'vehicle', 639952, 'lazy'),
  asset('./Assets/Vehicles/Cars/1996_chevrolet_impala_ppv.glb', 'vehicle', 871032, 'lazy'),
  asset('./Assets/Vehicles/Cars/upload_eclipse.glb', 'vehicle', 1237792, 'lazy'),
  asset('./Assets/Vehicles/Bikes/upload_bmx.glb', 'vehicle', 1645504, 'lazy'),
  asset('./Assets/Vehicles/Bikes/upload_motorcycle.glb', 'vehicle', 1957120, 'lazy'),
  asset('./Assets/Vehicles/Cars/1996_lotus_esprit_v8.glb', 'vehicle', 2661412, 'lazy'),
  asset('./Assets/Vehicles/Cars/upload_lowpoly_muscle.glb', 'vehicle', 3102836, 'lazy'),
  asset('./Assets/Vehicles/bikes-atv/dirtbike.glb', 'vehicle', 3529220, 'lazy'),
  asset('./Assets/Vehicles/Cars/2010_audi_tt_rs.glb', 'vehicle', 4020896, 'lazy'),
  asset('./Assets/Vehicles/bikes-atv/atv.glb', 'vehicle', 4319656, 'lazy'),
  asset('./Assets/Vehicles/Cars/mazda_rx-7_fd.glb', 'vehicle', 5243568, 'lazy'),
  asset('./Assets/Vehicles/Bikes/beta_450_rx.glb', 'vehicle', 6611608, 'lazy'),
  asset('./Assets/Vehicles/Cars/2023_lexus_gx_550_h_overtrail.glb', 'vehicle', 22210796, 'desktop', './Assets/Vehicles/Cars/upload_city_car.glb'),
  asset('./Assets/Vehicles/Cars/generic_passenger_car_pack.glb', 'vehicle', 26701140, 'desktop', './Assets/Vehicles/Cars/upload_city_car.glb')
];

const normalizePath = (path) => String(path || '').replace(/^\.?\//, '');
const manifestByPath = new Map(ASSET_MANIFEST.map((entry) => [normalizePath(entry.path), entry]));

export function getAssetMetadata(path) {
  return manifestByPath.get(normalizePath(path)) || null;
}

export function selectAssetForDevice(path, isMobile) {
  const entry = getAssetMetadata(path);
  return isMobile && entry?.mobileVariant ? entry.mobileVariant : path;
}

export default ASSET_MANIFEST;
