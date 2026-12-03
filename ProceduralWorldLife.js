// World/ProceduralWorldLife.js
// Instanced nature and stylized NPC activity for the 3D overworld only.

import * as THREE from 'three';

export function createProceduralWorldLife(scene) {
  const root = new THREE.Group();
  root.name = 'ProceduralWorldLife';
  root.userData.noBatch = true;
  scene.add(root);

  const qualityState = { tier: window.mobileQuality?.tier ?? 2 };
  const onQualityChanged = (event) => {
    qualityState.tier = event.detail?.tier ?? qualityState.tier;
  };
  window.addEventListener('u202-quality-changed', onQualityChanged);

  const geometries = new Set();
  const materials = new Set();
  const geometry = (value) => { geometries.add(value); return value; };
  const material = (options) => {
    const value = new THREE.MeshStandardMaterial(options);
    materials.add(value);
    return value;
  };

  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const position = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const rotation = new THREE.Euler();
  const setMatrix = (mesh, index, x, y, z, sx = 1, sy = 1, sz = 1, yaw = 0, pitch = 0, roll = 0) => {
    position.set(x, y, z);
    rotation.set(pitch, yaw, roll);
    quaternion.setFromEuler(rotation);
    scale.set(sx, sy, sz);
    matrix.compose(position, quaternion, scale);
    mesh.setMatrixAt(index, matrix);
  };

  const treeCount = 72;
  const trunks = new THREE.InstancedMesh(
    geometry(new THREE.CylinderGeometry(0.18, 0.26, 3.4, 7)),
    material({ color: '#5b3927', roughness: 0.95 }),
    treeCount
  );
  const canopies = new THREE.InstancedMesh(
    geometry(new THREE.IcosahedronGeometry(1.35, 1)),
    material({ color: '#2f7f45', roughness: 0.84 }),
    treeCount
  );
  trunks.castShadow = true;
  trunks.receiveShadow = true;
  canopies.castShadow = qualityState.tier > 0;
  canopies.receiveShadow = true;
  root.add(trunks, canopies);

  const trees = [];
  for (let i = 0; i < treeCount; i++) {
    const side = i % 4;
    const along = -170 + (i / 4 | 0) * 20;
    const offset = 20 + ((i * 17) % 15);
    let x, z;
    if (side === 0) { x = along; z = -offset; }
    else if (side === 1) { x = along; z = offset; }
    else if (side === 2) { x = -offset; z = along; }
    else { x = offset; z = along; }
    const size = 0.82 + ((i * 11) % 9) / 20;
    trees.push({ x, z, size, phase: i * 0.67 });
    setMatrix(trunks, i, x, 1.7 * size, z, size, size, size, i * 0.91);
    setMatrix(canopies, i, x, 3.9 * size, z, size, size * 0.92, size, i * 0.91);
  }
  trunks.instanceMatrix.needsUpdate = true;
  canopies.instanceMatrix.needsUpdate = true;
  trunks.computeBoundingSphere();
  canopies.computeBoundingSphere();

  const flowerCount = 160;
  const flowers = new THREE.InstancedMesh(
    geometry(new THREE.ConeGeometry(0.055, 0.22, 5)),
    material({ color: '#F472B6', roughness: 0.75 }),
    flowerCount
  );
  flowers.receiveShadow = true;
  const flowerColors = ['#f472b6', '#facc15', '#c084fc', '#38bdf8', '#fb7185'];
  for (let i = 0; i < flowerCount; i++) {
    const ring = 38 + (i % 4) * 8;
    const angle = (i / flowerCount) * Math.PI * 8;
    const jitter = ((i * 29) % 11) / 12;
    setMatrix(flowers, i, Math.cos(angle) * (ring + jitter), 0.18, Math.sin(angle) * (ring + jitter), 0.8, 0.8 + (i % 3) * 0.2, 0.8);
    flowers.setColorAt(i, new THREE.Color(flowerColors[i % flowerColors.length]));
  }
  flowers.instanceMatrix.needsUpdate = true;
  if (flowers.instanceColor) flowers.instanceColor.needsUpdate = true;
  root.add(flowers);

  const npcProfiles = [
    { name: 'Maya', region: 'DMV', greeting: "What's good, moe? This jont is jhi nice today." },
    { name: 'Jalen', region: 'New York', greeting: "That new spot is mad good—let's catch the train downtown." },
    { name: 'Nia', region: 'New Jersey', greeting: "I'm heading down the Shore this weekend—bring a hoodie, it gets breezy." },
    { name: 'Carter', region: 'Baltimore', greeting: "Hon, the harbor's lookin' nice—let's grab a crab cake." },
    { name: 'Ari', region: 'DMV', greeting: "Slim, I'm siced—the go-go by the arcade is crankin'!" },
    { name: 'Dre', region: 'Atlanta', greeting: "Let's meet by Peachtree, then find a spot with some good music." },
    { name: 'Sage', region: 'Chicago', greeting: "The lakefront's lookin' good. Let's catch the L and head downtown." },
    { name: 'Zoe', region: 'West Coast', greeting: "It's hella nice out—let's catch the sunset by the coast." },
    { name: 'Malik', region: 'DMV', greeting: "That fit's clean, Joe. Don't let a bamma well you about it." },
    { name: 'Ivy', region: 'Midwest', greeting: "Ope, didn't see you there! Save me a spot at the fair, neighbor." },
    { name: 'Kian', region: 'Baltimore', greeting: "The harbor breeze is perfect today. You stopping for a crab cake?" },
    { name: 'Remi', region: 'Atlanta', greeting: "It's warm out—let's grab something sweet before the show starts." },
    { name: 'Noor', region: 'DMV', greeting: "Y'all lunchin' over that jont? Moe, don't kirk—let's go before we start loafin'." },
    { name: 'Theo', region: 'Chicago', greeting: "The city's lookin' sharp today. Meet me by the lakefront later." },
    { name: 'Talia', region: 'West Coast', greeting: "That sunset's a whole vibe—let's take a pic by the water." },
    { name: 'Andre', region: 'New York', greeting: "We can grab a slice, then take the train over to the plaza." },
    { name: 'Keisha', region: 'Baltimore', greeting: "You know a good spot near the harbor? I'm ready to explore." },
    { name: 'Micah', region: 'New Jersey', greeting: "The boardwalk sounds good this weekend. You coming along?" },
    { name: 'Layla', region: 'Atlanta', greeting: "The city's got good energy today—let's go hear some live music." },
    { name: 'Jordan', region: 'West Coast', greeting: "Let's cruise by the coast before the sun goes down." },
    { name: 'Sam', region: 'Chicago', greeting: "Ope, you made it! The lakefront's just a short walk from here." },
    { name: 'Elena', region: 'DMV', greeting: "Youngin, that go-go is crankin'—come catch the next set!" },
    { name: 'Devon', region: 'West Coast', greeting: "The weather's perfect for a walk—meet me by the palm trees." },
    { name: 'Riley', region: 'DMV', greeting: "Moe, don't be loafin'—the plaza's ji lively today." },
    { name: 'Casey', region: 'DMV', greeting: "You siced for the show, slim? This jont's about to get crankin'." }
  ];
  const npcCount = npcProfiles.length;
  const npcParts = {
    bodies: new THREE.InstancedMesh(geometry(new THREE.CapsuleGeometry(0.23, 0.55, 3, 7)), material({ roughness: 0.68 }), npcCount),
    heads: new THREE.InstancedMesh(geometry(new THREE.SphereGeometry(0.17, 8, 8)), material({ roughness: 0.7 }), npcCount),
    legs: new THREE.InstancedMesh(geometry(new THREE.BoxGeometry(0.105, 0.5, 0.12)), material({ color: '#1e293b', roughness: 0.78 }), npcCount * 2),
    arms: new THREE.InstancedMesh(geometry(new THREE.BoxGeometry(0.08, 0.42, 0.08)), material({ color: '#172033', roughness: 0.76 }), npcCount * 2)
  };
  Object.values(npcParts).forEach((mesh) => {
    mesh.name = 'ProceduralNpcInstances';
    mesh.userData.dynamic = true;
    mesh.castShadow = qualityState.tier > 0;
    mesh.receiveShadow = true;
    root.add(mesh);
  });

  const npcColors = ['#dc2626', '#0284c7', '#7c3aed', '#059669', '#f59e0b', '#be185d', '#334155'];
  const skinColors = ['#5c3826', '#8b5e3c', '#c58f68', '#f1c6a0', '#6f4632'];
  const npcs = Array.from({ length: npcCount }, (_, i) => ({
    anchorX: (i % 2 ? -1 : 1) * (28 + (i % 5) * 12),
    anchorZ: -68 + Math.floor(i / 2) * 20,
    range: 3.5 + (i % 4),
    phase: i * 1.73,
    speed: 0.18 + (i % 3) * 0.035
  }));
  npcs.forEach((npc, i) => {
    npc.name = npcProfiles[i].name;
    npc.region = npcProfiles[i].region;
    npc.greeting = npcProfiles[i].greeting;
    npc.x = npc.anchorX;
    npc.z = npc.anchorZ;
    npcParts.bodies.setColorAt(i, new THREE.Color(npcColors[i % npcColors.length]));
    npcParts.heads.setColorAt(i, new THREE.Color(skinColors[i % skinColors.length]));
  });
  npcParts.bodies.instanceColor.needsUpdate = true;
  npcParts.heads.instanceColor.needsUpdate = true;

  const updateNpcs = (elapsed, density) => {
    const count = Math.min(npcs.length, density);
    npcParts.bodies.count = count;
    npcParts.heads.count = count;
    npcParts.legs.count = count * 2;
    npcParts.arms.count = count * 2;
    for (let i = 0; i < count; i++) {
      const npc = npcs[i];
      const travel = Math.sin(elapsed * npc.speed + npc.phase) * npc.range;
      const x = npc.anchorX + travel;
      const z = npc.anchorZ;
      npc.x = x;
      npc.z = z;
      const yaw = travel > 0 ? Math.PI / 2 : -Math.PI / 2;
      const stride = Math.sin(elapsed * 5 + npc.phase) * 0.3;
      setMatrix(npcParts.bodies, i, x, 1.15, z, 1, 1, 1, yaw);
      setMatrix(npcParts.heads, i, x, 1.8, z, 1, 1, 1, yaw);
      setMatrix(npcParts.legs, i * 2, x - Math.sin(yaw) * 0.09, 0.48, z - Math.cos(yaw) * 0.09, 1, 1, 1, yaw, stride);
      setMatrix(npcParts.legs, i * 2 + 1, x + Math.sin(yaw) * 0.09, 0.48, z + Math.cos(yaw) * 0.09, 1, 1, 1, yaw, -stride);
      setMatrix(npcParts.arms, i * 2, x - Math.sin(yaw) * 0.28, 1.12, z - Math.cos(yaw) * 0.28, 1, 1, 1, yaw, -stride * 0.75);
      setMatrix(npcParts.arms, i * 2 + 1, x + Math.sin(yaw) * 0.28, 1.12, z + Math.cos(yaw) * 0.28, 1, 1, 1, yaw, stride * 0.75);
    }
    Object.values(npcParts).forEach((mesh) => { mesh.instanceMatrix.needsUpdate = true; });
  };

  const update = (elapsed) => {
    const density = qualityState.tier <= 0 ? 5 : (qualityState.tier === 1 ? 9 : npcCount);
    updateNpcs(elapsed, density);
    canopies.castShadow = qualityState.tier >= 1;
    npcParts.bodies.castShadow = qualityState.tier >= 1;
    npcParts.heads.castShadow = qualityState.tier >= 2;
    for (let i = 0; i < trees.length; i++) {
      const tree = trees[i];
      const sway = Math.sin(elapsed * 0.85 + tree.phase) * (qualityState.tier >= 2 ? 0.025 : 0.012);
      setMatrix(canopies, i, tree.x, 3.9 * tree.size, tree.z, tree.size, tree.size * 0.92, tree.size, tree.phase, sway);
    }
    canopies.instanceMatrix.needsUpdate = true;
  };

  const propGroups = [
    { x: -8, z: -39, action: 'sit', label: 'Plaza Bench' },
    { x: 8, z: -39, action: 'sit', label: 'Plaza Bench' },
    { x: -13, z: -54, action: 'photo', label: 'Photo Spot' },
    { x: 13, z: -54, action: 'dance', label: 'Dance Spot' },
    { x: -23, z: -42, action: 'sit', label: 'Street Bench' },
    { x: 23, z: -42, action: 'sit', label: 'Street Bench' }
  ];
  const benchSeats = new THREE.InstancedMesh(
    geometry(new THREE.BoxGeometry(1.8, 0.16, 0.55)),
    material({ color: '#7c4a2d', roughness: 0.72 }),
    4
  );
  const benchBacks = new THREE.InstancedMesh(
    geometry(new THREE.BoxGeometry(1.8, 0.75, 0.14)),
    material({ color: '#5f3824', roughness: 0.76 }),
    4
  );
  const planters = new THREE.InstancedMesh(
    geometry(new THREE.CylinderGeometry(0.55, 0.7, 0.65, 10)),
    material({ color: '#64748b', roughness: 0.62 }),
    8
  );
  const planterGreens = new THREE.InstancedMesh(
    geometry(new THREE.IcosahedronGeometry(0.55, 1)),
    material({ color: '#15803d', roughness: 0.8 }),
    8
  );
  const signs = new THREE.InstancedMesh(
    geometry(new THREE.BoxGeometry(1.15, 0.7, 0.08)),
    material({ color: '#0f172a', emissive: '#00E5FF', emissiveIntensity: 0.5, roughness: 0.42 }),
    2
  );
  const hotspotRings = new THREE.InstancedMesh(
    geometry(new THREE.RingGeometry(0.75, 0.88, 24)),
    new THREE.MeshBasicMaterial({ color: '#00E5FF', transparent: true, opacity: 0.56, side: THREE.DoubleSide, toneMapped: false }),
    propGroups.length
  );
  materials.add(hotspotRings.material);
  [benchSeats, benchBacks, planters, planterGreens, signs].forEach((mesh) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    root.add(mesh);
  });
  root.add(hotspotRings);

  propGroups.forEach((prop, i) => {
    setMatrix(hotspotRings, i, prop.x, 0.08, prop.z, 1, 1, 1, 0, -Math.PI / 2);
  });
  propGroups.filter((prop) => prop.action === 'sit').forEach((prop, i) => {
    setMatrix(benchSeats, i, prop.x, 0.48, prop.z, 1, 1, 1, i % 2 ? Math.PI : 0);
    setMatrix(benchBacks, i, prop.x, 0.9, prop.z + (i % 2 ? 0.27 : -0.27), 1, 1, 1, i % 2 ? Math.PI : 0);
  });
  for (let i = 0; i < 8; i++) {
    const prop = propGroups[i % propGroups.length];
    const offset = i % 2 ? 1.45 : -1.45;
    setMatrix(planters, i, prop.x + offset, 0.34, prop.z + (Math.floor(i / 2) % 2), 1, 1, 1);
    setMatrix(planterGreens, i, prop.x + offset, 0.92, prop.z + (Math.floor(i / 2) % 2), 1, 1, 1);
  }
  setMatrix(signs, 0, -13, 1.4, -54);
  setMatrix(signs, 1, 13, 1.4, -54);
  [benchSeats, benchBacks, planters, planterGreens, signs, hotspotRings].forEach((mesh) => {
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  });

  const bubble = document.createElement('div');
  bubble.id = 'u202-world-chat-bubble';
  bubble.style.cssText = 'position:fixed;z-index:39;display:none;max-width:min(220px,calc(100vw - 24px));padding:7px 10px;border:1px solid #38BDF8;border-radius:12px;background:rgba(15,23,42,.94);color:#f8fafc;font-size:11px;pointer-events:none;box-shadow:0 8px 20px rgba(0,0,0,.45);transform:translate(-50%,-100%);';
  document.body.appendChild(bubble);
  const prompt = document.createElement('div');
  prompt.id = 'u202-social-prompt';
  prompt.style.cssText = 'position:fixed;left:50%;bottom:76px;z-index:31;display:none;max-width:calc(100vw - 24px);transform:translateX(-50%);padding:8px 14px;border:1px solid #00E5FF;border-radius:999px;background:rgba(8,15,28,.9);color:#FFF1DC;font-size:12px;font-weight:800;text-align:center;pointer-events:none;box-shadow:0 7px 22px rgba(0,0,0,.45);';
  document.body.appendChild(prompt);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const projected = new THREE.Vector3();
  let avatar = null;
  let camera = null;
  let helpers = null;
  let nearestHotspot = null;
  let activeHotspot = null;
  let activeNpc = null;
  let bubbleHeight = 0;
  let bubbleUntil = 0;
  let promptName = '';
  let rendererDom = null;

  const showNpcMessage = (npc) => {
    activeNpc = npc;
    bubble.innerHTML = `<strong style="color:#38BDF8">${npc.name}</strong><br>${npc.greeting}`;
    bubble.style.display = 'block';
    bubbleHeight = bubble.offsetHeight;
    bubbleUntil = performance.now() + 4200;
    if (!window.matchMedia('(pointer: coarse)').matches) {
      helpers?.addToast?.(`💬 <strong>${npc.name}:</strong> ${npc.greeting}`, '#38BDF8');
    }
    window.avatarManager?.playEmote?.('wave', 1400);
  };

  const interact = () => {
    if (window.state?.pausedFor2DOverlay || !avatar) return false;
    if (activeHotspot) {
      if (activeHotspot.action === 'photo') avatar.toggleShowcaseZoom?.(false);
      activeHotspot = null;
      avatar.setAnimationState?.('idle');
      helpers?.addToast?.('🧍 Left the social spot.', '#38BDF8');
      return true;
    }
    if (!nearestHotspot) return false;
    activeHotspot = nearestHotspot;
    if (nearestHotspot.action === 'sit') {
      avatar.playerRoot.position.x = nearestHotspot.x;
      avatar.playerRoot.position.z = nearestHotspot.z;
      avatar.setAnimationState?.('sit');
      helpers?.addToast?.(`🪑 Sitting at <strong>${nearestHotspot.label}</strong>. Press E to stand.`, '#10B981');
    } else if (nearestHotspot.action === 'dance') {
      avatar.playEmote?.('dance', 4200);
      helpers?.addToast?.('🪩 Dance Spot active — show off your fit!', '#A855F7');
      activeHotspot = null;
    } else {
      avatar.toggleShowcaseZoom?.(true);
      helpers?.addToast?.('📸 Photo Spot active. Use A/D to frame your avatar, then E to exit.', '#38BDF8');
    }
    return true;
  };

  const onInteractKey = (event) => {
    if ((event.key === 'e' || event.key === 'E') && !event.repeat && interact()) event.stopImmediatePropagation();
  };

  const onPointerDown = (event) => {
    if (!camera || window.state?.pausedFor2DOverlay || event.target.closest?.('button, input, select, #modal-backdrop')) return;
    const rect = event.target.getBoundingClientRect?.();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObject(npcParts.bodies, false)[0];
    if (hit?.instanceId !== undefined && hit.instanceId < npcs.length) {
      event.stopPropagation();
      showNpcMessage(npcs[hit.instanceId]);
      return;
    }
    const hotspotHit = raycaster.intersectObject(hotspotRings, false)[0];
    if (hotspotHit?.instanceId !== undefined && hotspotHit.instanceId < propGroups.length) {
      event.stopPropagation();
      nearestHotspot = propGroups[hotspotHit.instanceId];
      interact();
    }
  };

  const configure = (options = {}) => {
    avatar = options.avatar || null;
    camera = options.camera || null;
    helpers = options.helpers || null;
    rendererDom = options.renderer?.domElement || null;
    rendererDom?.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onInteractKey);
  };

  const updateBase = update;
  updateBase(0);
  return {
    root,
    configure,
    interact,
    isMovementLocked: () => activeHotspot?.action === 'sit',
    update(elapsed) {
      updateBase(elapsed);
      if (!avatar?.playerRoot || !camera) return;

      const player = avatar.playerRoot.position;
      nearestHotspot = null;
      let nearestDistance = 3.8;
      for (let i = 0; i < propGroups.length; i++) {
        const distance = Math.hypot(player.x - propGroups[i].x, player.z - propGroups[i].z);
        if (distance < nearestDistance) {
          nearestHotspot = propGroups[i];
          nearestDistance = distance;
        }
      }
      const interactionHint = window.matchMedia('(pointer: coarse)').matches ? '[Tap / Enter]' : '[E]';
      const nextPromptName = nearestHotspot ? `${interactionHint} ${nearestHotspot.action === 'sit' ? 'Sit at' : nearestHotspot.action === 'dance' ? 'Use' : 'Enter'} ${nearestHotspot.label}` : '';
      if (nextPromptName !== promptName) {
        promptName = nextPromptName;
        if (!window.state?.pausedFor2DOverlay) {
          prompt.textContent = promptName;
          prompt.style.display = promptName ? 'block' : 'none';
        }
      }

      if (activeNpc && performance.now() <= bubbleUntil) {
        projected.set(activeNpc.x, 2.25, activeNpc.z).project(camera);
        const halfBubbleWidth = Math.min(110, (window.innerWidth - 24) / 2);
        const screenX = (projected.x * 0.5 + 0.5) * window.innerWidth;
        const screenY = (-projected.y * 0.5 + 0.5) * window.innerHeight;
        bubble.style.left = `${Math.min(Math.max(screenX, 12 + halfBubbleWidth), window.innerWidth - 12 - halfBubbleWidth)}px`;
        bubble.style.top = `${Math.min(Math.max(screenY, bubbleHeight + 12, 108), window.innerHeight - 12)}px`;
      } else if (bubble.style.display !== 'none') {
        bubble.style.display = 'none';
        activeNpc = null;
      }
    },
    dispose() {
      window.removeEventListener('u202-quality-changed', onQualityChanged);
      window.removeEventListener('keydown', onInteractKey);
      rendererDom?.removeEventListener('pointerdown', onPointerDown);
      bubble.remove();
      prompt.remove();
      root.parent?.remove(root);
      geometries.forEach((entry) => entry.dispose());
      materials.forEach((entry) => entry.dispose());
    }
  };
}
