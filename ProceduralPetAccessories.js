// Player/ProceduralPetAccessories.js
// Lightweight 3D pet gear generated from PET_GEAR_CATALOG metadata.

import * as THREE from 'three';

export function createProceduralPetGear(petRoot, gearItems = []) {
  if (!petRoot) return null;
  const root = new THREE.Group();
  root.name = 'ProceduralPetGear';
  petRoot.add(root);

  const owned = { geometries: new Set(), materials: new Set() };
  const materialFor = (item, extra = {}) => {
    const material = new THREE.MeshStandardMaterial({
      color: item.color || '#38BDF8',
      roughness: item.glow ? 0.26 : 0.62,
      metalness: item.id.includes('chain') || item.id.includes('gold') || item.id.includes('crown') ? 0.88 : 0.05,
      emissive: item.glow ? item.color : '#000000',
      emissiveIntensity: item.glow ? 0.45 : 0,
      ...extra
    });
    owned.materials.add(material);
    return material;
  };
  const addMesh = (geometry, material, position, rotation = null) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    if (rotation) mesh.rotation.set(...rotation);
    mesh.castShadow = true;
    root.add(mesh);
    owned.geometries.add(geometry);
    return mesh;
  };

  for (const item of gearItems.filter(Boolean)) {
    const id = item.id.toLowerCase();
    const material = materialFor(item);
    if (item.slot === 'collar') {
      if (id.includes('chain')) {
        for (let i = 0; i < 12; i++) {
          const angle = (i / 12) * Math.PI * 2;
          addMesh(
            new THREE.TorusGeometry(0.045, 0.012, 4, 8),
            material,
            [Math.cos(angle) * 0.25, 0.49 + Math.sin(angle) * 0.025, 0.31 + Math.sin(angle) * 0.15],
            [0, angle, Math.PI / 2]
          );
        }
      } else if (id.includes('bandana')) {
        const bandana = addMesh(
          new THREE.ConeGeometry(0.22, 0.34, 3),
          material,
          [0, 0.38, 0.27],
          [Math.PI, 0, Math.PI / 2]
        );
        bandana.scale.z = 0.2;
      } else {
        addMesh(
          new THREE.TorusGeometry(0.235, 0.028, 5, 18),
          material,
          [0, 0.49, 0.3],
          [Math.PI / 2, 0, 0]
        );
        if (id.includes('studded')) {
          for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            addMesh(
              new THREE.ConeGeometry(0.018, 0.045, 4),
              materialFor({ ...item, color: '#cbd5e1' }),
              [Math.cos(angle) * 0.24, 0.49, 0.3 + Math.sin(angle) * 0.15],
              [Math.PI / 2, 0, angle]
            );
          }
        }
      }
    } else if (item.slot === 'head') {
      if (id.includes('shade')) {
        const lensMat = materialFor(item, { transparent: true, opacity: 0.72, color: '#7f1d1d' });
        addMesh(new THREE.BoxGeometry(0.2, 0.07, 0.025), lensMat, [-0.11, 0.6, 0.64]);
        addMesh(new THREE.BoxGeometry(0.2, 0.07, 0.025), lensMat, [0.11, 0.6, 0.64]);
        addMesh(new THREE.BoxGeometry(0.055, 0.02, 0.02), material, [0, 0.6, 0.64]);
      } else if (id.includes('crown')) {
        addMesh(new THREE.CylinderGeometry(0.13, 0.18, 0.1, 6, 1, true), material, [0, 0.83, 0.42]);
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2;
          addMesh(
            new THREE.ConeGeometry(0.025, 0.12, 5),
            material,
            [Math.cos(angle) * 0.13, 0.94, 0.42 + Math.sin(angle) * 0.13]
          );
        }
      } else if (id.includes('snapback') || id.includes('bucket')) {
        addMesh(new THREE.CylinderGeometry(0.18, 0.2, 0.13, 12), material, [0, 0.78, 0.43]);
        addMesh(new THREE.BoxGeometry(0.28, 0.025, 0.2), material, [0, 0.75, 0.57]);
      } else if (id.includes('beanie')) {
        addMesh(new THREE.SphereGeometry(0.2, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), material, [0, 0.75, 0.42]);
      } else if (id.includes('propeller')) {
        addMesh(new THREE.CylinderGeometry(0.17, 0.2, 0.09, 10), material, [0, 0.78, 0.42]);
        addMesh(new THREE.BoxGeometry(0.42, 0.018, 0.04), material, [0, 0.88, 0.42]);
      }
    } else if (item.slot === 'back') {
      if (id.includes('wings')) {
        const left = addMesh(new THREE.SphereGeometry(0.28, 10, 6), material, [-0.28, 0.5, -0.05], [0, 0, -0.35]);
        left.scale.set(0.45, 1, 0.2);
        const right = addMesh(new THREE.SphereGeometry(0.28, 10, 6), material, [0.28, 0.5, -0.05], [0, 0, 0.35]);
        right.scale.set(0.45, 1, 0.2);
      } else if (id.includes('jetpack')) {
        addMesh(new THREE.CylinderGeometry(0.07, 0.08, 0.38, 8), material, [-0.13, 0.48, -0.2]);
        addMesh(new THREE.CylinderGeometry(0.07, 0.08, 0.38, 8), material, [0.13, 0.48, -0.2]);
      } else {
        addMesh(new THREE.BoxGeometry(0.46, 0.2, 0.28), material, [0, 0.48, -0.2]);
        if (id.includes('harness')) {
          addMesh(new THREE.TorusGeometry(0.31, 0.025, 5, 18), material, [0, 0.42, 0], [Math.PI / 2, 0, 0]);
        }
      }
    }
  }

  return {
    root,
    dispose() {
      root.parent?.remove(root);
      owned.geometries.forEach((geometry) => geometry.dispose());
      owned.materials.forEach((material) => material.dispose());
    }
  };
}
