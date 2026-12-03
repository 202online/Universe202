// Player/ProceduralWardrobe.js
// Original low-poly 3D wardrobe pieces generated from the 2.5D catalog metadata.

import * as THREE from 'three';

const bonePosition = (bone, target) => bone ? bone.getWorldPosition(target) : target.set(0, 0, 0);

function createMaterial(item, overrides = {}) {
  const material = new THREE.MeshStandardMaterial({
    color: item.color || '#334155',
    roughness: item.shine ? 0.18 : (item.isBomber || item.style === 'patent' ? 0.28 : 0.72),
    metalness: item.shine ? 0.9 : 0.04,
    envMapIntensity: item.shine ? 1.8 : 0.9,
    ...overrides
  });
  return material;
}

export function createProceduralWardrobeItem(avatarModel, item, palette = null) {
  const bones = new Map();
  avatarModel.updateWorldMatrix(true, true);
  avatarModel.traverse((child) => {
    if (child.isBone && child.name && !bones.has(child.name)) bones.set(child.name, child);
  });
  if (bones.size === 0) return null;

  const meshes = [];
  const materials = new Set();
  const geometries = new Set();
  const styleItem = {
    ...item,
    color: palette?.primaryColor || item.color
  };
  const material = createMaterial(styleItem);
  materials.add(material);

  const start = new THREE.Vector3();
  const end = new THREE.Vector3();
  const center = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);

  const attach = (geometry, mat, parentName, startName, endName, radiusScale = 1, offset = null) => {
    const parent = bones.get(parentName);
    const fromBone = bones.get(startName) || parent;
    const toBone = bones.get(endName) || parent;
    if (!parent || !fromBone || !toBone) return null;

    bonePosition(fromBone, start);
    bonePosition(toBone, end);
    center.copy(start).add(end).multiplyScalar(0.5);
    if (offset) center.add(offset);
    direction.copy(end).sub(start);
    const length = direction.length();
    if (length < 0.0001) return null;

    const mesh = new THREE.Mesh(geometry, mat);
    mesh.position.copy(center);
    mesh.quaternion.setFromUnitVectors(up, direction.normalize());
    mesh.scale.setScalar(radiusScale);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.attach(mesh);
    meshes.push(mesh);
    geometries.add(geometry);
    return mesh;
  };

  const capsuleBetween = (parent, from, to, radius, mat = material, scale = 1) => {
    const fromBone = bones.get(from);
    const toBone = bones.get(to);
    if (!fromBone || !toBone) return null;
    bonePosition(fromBone, start);
    bonePosition(toBone, end);
    const length = Math.max(0.01, start.distanceTo(end) - radius * 1.25);
    return attach(new THREE.CapsuleGeometry(radius, length, 3, 8), mat, parent, from, to, scale);
  };

  const accent = new THREE.MeshStandardMaterial({
    color: palette?.accentColor || item.accentColor || item.flareColor || '#FFD76E',
    roughness: item.flareColor ? 0.3 : 0.5,
    metalness: item.shine ? 0.85 : 0.08,
    emissive: item.flareColor || '#000000',
    emissiveIntensity: item.flareColor ? 0.45 : 0
  });
  materials.add(accent);

  if (item.slot === 'Tops') {
    const pufferScale = item.isPuffer ? 1.22 : 1;
    capsuleBetween('Spine1', 'Hips', 'Neck', item.isPuffer ? 0.32 : 0.27, material, pufferScale);
    capsuleBetween('LeftArm', 'LeftShoulder', 'LeftHand', item.isPuffer ? 0.15 : 0.12, material);
    capsuleBetween('RightArm', 'RightShoulder', 'RightHand', item.isPuffer ? 0.15 : 0.12, material);

    if (item.isPuffer) {
      for (let i = 0; i < 3; i++) {
        const band = new THREE.Mesh(
          new THREE.TorusGeometry(0.29, 0.014, 4, 12),
          accent
        );
        const spine = bones.get('Spine1');
        bonePosition(spine, center);
        band.position.copy(center).add(new THREE.Vector3(0, (i - 1) * 0.12, 0));
        band.rotation.x = Math.PI / 2;
        spine.attach(band);
        meshes.push(band);
        geometries.add(band.geometry);
      }
    }
    if (item.flareColor || item.jerseyLabel) {
      capsuleBetween('Spine1', 'Spine', 'Neck', 0.018, accent);
    }
  } else if (item.slot === 'Bottoms') {
    const legRadius = item.subCat === 'Cargos' ? 0.16 : 0.135;
    capsuleBetween('Hips', 'Hips', 'Spine', 0.25, material, 0.8);
    const lowerLeft = item.isShorts ? 'LeftLeg' : 'LeftFoot';
    const lowerRight = item.isShorts ? 'RightLeg' : 'RightFoot';
    capsuleBetween('LeftUpLeg', 'LeftUpLeg', lowerLeft, legRadius, material);
    capsuleBetween('RightUpLeg', 'RightUpLeg', lowerRight, legRadius, material);
    if (!item.isShorts) {
      capsuleBetween('LeftLeg', 'LeftLeg', 'LeftFoot', legRadius * 0.84, material);
      capsuleBetween('RightLeg', 'RightLeg', 'RightFoot', legRadius * 0.84, material);
    }
    if (item.flareColor) {
      capsuleBetween('LeftUpLeg', 'LeftUpLeg', 'LeftLeg', 0.012, accent);
      capsuleBetween('RightUpLeg', 'RightUpLeg', 'RightLeg', 0.012, accent);
    }
  } else if (item.slot === 'Footwear') {
    const height = item.style === 'boot' ? 0.2 : (item.style === 'hightop' || item.style === 'foam' || item.style === 'patent' ? 0.15 : 0.1);
    for (const foot of ['LeftFoot', 'RightFoot']) {
      const bone = bones.get(foot);
      if (!bone) continue;
      bonePosition(bone, center);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.2, height, 0.34), material);
      shoe.position.copy(center).add(new THREE.Vector3(0, -height * 0.2, 0.04));
      bone.attach(shoe);
      meshes.push(shoe);
      geometries.add(shoe.geometry);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.215, 0.035, 0.35), accent);
      sole.position.copy(center).add(new THREE.Vector3(0, -height * 0.72, 0.04));
      bone.attach(sole);
      meshes.push(sole);
      geometries.add(sole.geometry);
    }
  } else if (item.slot === 'Accessories') {
    const accessoryId = item.id.toLowerCase();
    if (item.subCat === 'Chains') {
      const neck = bones.get('Neck');
      if (neck) {
        bonePosition(neck, center);
        const linkCount = item.intenseShine ? 18 : 14;
        for (let i = 0; i < linkCount; i++) {
          const angle = (i / (linkCount - 1)) * Math.PI;
          const link = new THREE.Mesh(new THREE.TorusGeometry(item.intenseShine ? 0.027 : 0.021, 0.007, 4, 8), material);
          link.position.copy(center).add(new THREE.Vector3(Math.cos(angle) * 0.14, -0.02 - Math.sin(angle) * 0.16, 0.04));
          link.rotation.y = Math.PI / 2;
          link.rotation.z = Math.cos(angle) * 0.35;
          neck.attach(link);
          meshes.push(link);
          geometries.add(link.geometry);
        }
      }
    } else if (item.subCat === 'Earrings') {
      const head = bones.get('Head');
      if (head) {
        for (const x of [-1, 1]) {
          bonePosition(head, center);
          const earring = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.009, 5, 10), material);
          earring.position.copy(center).add(new THREE.Vector3(x * 0.13, -0.04, 0));
          head.attach(earring);
          meshes.push(earring);
          geometries.add(earring.geometry);
        }
      }
    } else if (item.subCat === 'Watches') {
      capsuleBetween('LeftForeArm', 'LeftForeArm', 'LeftHand', 0.07, material);
      const hand = bones.get('LeftHand');
      if (hand) {
        bonePosition(hand, center);
        const face = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.028, 12), material);
        face.position.copy(center).add(new THREE.Vector3(0, 0.07, 0.02));
        face.rotation.x = Math.PI / 2;
        hand.attach(face);
        meshes.push(face);
        geometries.add(face.geometry);
      }
    } else if (item.subCat === 'Rings & Bracelets') {
      if (accessoryId.includes('ring')) {
        const hand = bones.get('LeftHand');
        if (hand) {
          bonePosition(hand, center);
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.009, 5, 10), material);
          ring.position.copy(center).add(new THREE.Vector3(0.02, -0.05, 0));
          hand.attach(ring);
          meshes.push(ring);
          geometries.add(ring.geometry);
        }
      } else {
        capsuleBetween('LeftForeArm', 'LeftForeArm', 'LeftHand', 0.07, material);
      }
    } else if (accessoryId.includes('bag') || accessoryId.includes('sling') || accessoryId.includes('crossbody')) {
      capsuleBetween('Spine2', 'LeftShoulder', 'RightShoulder', 0.018, accent);
      const spine = bones.get('Spine2');
      if (spine) {
        bonePosition(spine, center);
        const bag = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.1), material);
        bag.position.copy(center).add(new THREE.Vector3(0.14, -0.08, 0.12));
        spine.attach(bag);
        meshes.push(bag);
        geometries.add(bag.geometry);
      }
    } else if (accessoryId.includes('beanie') || accessoryId.includes('snapback') || accessoryId.includes('fitted')) {
      const head = bones.get('Head');
      if (head) {
        bonePosition(head, center);
        const hat = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), material);
        hat.position.copy(center).add(new THREE.Vector3(0, 0.16, 0));
        head.attach(hat);
        meshes.push(hat);
        geometries.add(hat.geometry);
        if (!accessoryId.includes('beanie')) {
          const brim = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.018, 0.18), material);
          brim.position.copy(center).add(new THREE.Vector3(0, 0.12, 0.16));
          head.attach(brim);
          meshes.push(brim);
          geometries.add(brim.geometry);
        }
      }
    } else if (accessoryId.includes('shades') || accessoryId.includes('frames')) {
      capsuleBetween('Head', 'Head', 'Neck', 0.028, accent);
    }
  }

  if (meshes.length === 0) {
    materials.forEach((mat) => mat.dispose());
    return null;
  }

  return {
    item,
    meshes,
    dispose() {
      for (const mesh of meshes) mesh.parent?.remove(mesh);
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((mat) => mat.dispose());
    }
  };
}
