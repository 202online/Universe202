// World/WebGLOptimizer.js — Part 1 of 2
import * as THREE from 'three';

export class WebGLOptimizer {
  constructor(scene, renderer, camera, options = {}) {
    this.scene = scene;
    this.renderer = renderer;
    this.camera = camera;

    this.options = {
      minBatchCount: 4,
      maxPointLightDist: 85,
      staticShadowRefreshMs: 2500,
      enableTelemetryHotkey: true,
      ...options
    };

    this.instancedBatches = [];
    this.managedPointLights = [];
    this.animatedSubtrees = new Set();
    this._lastShadowUpdate = 0;
    this._lastTimeMode = null;
    this._stats = {
      originalMeshes: 0,
      batchedMeshes: 0,
      drawCallsSaved: 0,
      dedupedMaterials: 0,
      activeLights: 0,
      totalLights: 0
    };

    this._fpsFrames = 0;
    this._fpsLastTime = performance.now();
    this._currentFps = 60;
    this._hudEl = null;
    this._hudVisible = false;
  }

  optimizeScene(focusObject = null) {
    this.focusObject = focusObject;
    this.scene.updateMatrixWorld(true);

    this._tagDynamicSubtrees();
    this._deduplicateMaterials();
    this._batchStaticMeshes();
    this._optimizeCullingAndBounds();
    this._indexPointLights();
    this._configureShadowBudget();

    if (this.renderer && this.camera && typeof this.renderer.compileAsync === 'function') {
      this.renderer.compileAsync(this.scene, this.camera).catch(() => {});
    }

    if (this.options.enableTelemetryHotkey) {
      this._initTelemetryHUD();
    }

    console.info('[WebGLOptimizer] Optimization complete:', this._stats);
    return this._stats;
  }

  _tagDynamicSubtrees() {
    this.animatedSubtrees.clear();
    const dynamicPattern = /(player|avatar|pet|vehicle|car|boat|portal|water|ripple|fountain|clock|bird|butterfly|leaf|petal|particle|npc|crowd|stage|screen|beacon|wheel)/i;

    this.scene.traverse((obj) => {
      if (
        obj.isSkinnedMesh ||
        obj.isInstancedMesh ||
        obj.isPoints ||
        obj.userData?.dynamic ||
        obj.userData?.noBatch ||
        dynamicPattern.test(obj.name || '')
      ) {
        obj.traverse((child) => this.animatedSubtrees.add(child));
      }
    });
  }

  _deduplicateMaterials() {
    const matCache = new Map();
    let deduped = 0;

    this.scene.traverse((obj) => {
      if (!obj.isMesh || Array.isArray(obj.material) || !obj.material) return;
      const m = obj.material;
      if (m.isShaderMaterial || m.isRawShaderMaterial) return;

      const key = [
        m.type,
        m.color ? m.color.getHexString() : '',
        m.emissive ? m.emissive.getHexString() : '',
        m.emissiveIntensity ?? 1,
        m.roughness ?? '',
        m.metalness ?? '',
        m.opacity ?? 1,
        m.transparent ? 1 : 0,
        m.side,
        m.map ? m.map.uuid : 'nomap',
        m.normalMap ? m.normalMap.uuid : 'nonorm',
        m.roughnessMap ? m.roughnessMap.uuid : 'norough'
      ].join('|');

      if (matCache.has(key)) {
        const shared = matCache.get(key);
        if (obj.material !== shared) {
          obj.material = shared;
          deduped++;
        }
      } else {
        matCache.set(key, m);
      }
    });

    this._stats.dedupedMaterials = deduped;
  }
// World/WebGLOptimizer.js — Part 2 of 2
  _batchStaticMeshes() {
    const groups = new Map();
    let totalStatic = 0;

    this.scene.traverse((obj) => {
      if (!obj.isMesh || obj.isInstancedMesh || obj.isSkinnedMesh) return;
      if (this.animatedSubtrees.has(obj)) return;
      if (!obj.geometry || !obj.material || Array.isArray(obj.material)) return;
      if (!obj.visible) return;
      if (obj.userData?.noBatch || obj.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender) return;

      totalStatic++;
      const key = `${obj.geometry.uuid}::${obj.material.uuid}::${obj.castShadow ? 1 : 0}::${obj.receiveShadow ? 1 : 0}`;
      let list = groups.get(key);
      if (!list) {
        list = [];
        groups.set(key, list);
      }
      list.push(obj);
    });

    this._stats.originalMeshes = totalStatic;
    const batchRoot = new THREE.Group();
    batchRoot.name = 'WebGLOptimizer_StaticBatches';

    let batchedCount = 0;
    let batchesCreated = 0;

    for (const [, meshes] of groups.entries()) {
      if (meshes.length < this.options.minBatchCount) continue;

      const sample = meshes[0];
      const instMesh = new THREE.InstancedMesh(sample.geometry, sample.material, meshes.length);
      instMesh.name = `Batched_${sample.geometry.type}_${batchesCreated}`;
      instMesh.castShadow = sample.castShadow;
      instMesh.receiveShadow = sample.receiveShadow;
      instMesh.frustumCulled = true;

      for (let i = 0; i < meshes.length; i++) {
        const m = meshes[i];
        m.updateWorldMatrix(true, false);
        instMesh.setMatrixAt(i, m.matrixWorld);
        m.visible = false;
        m.userData._batchedIntoInstancedMesh = true;
      }

      instMesh.instanceMatrix.needsUpdate = true;
      instMesh.computeBoundingSphere();
      batchRoot.add(instMesh);
      this.instancedBatches.push(instMesh);

      batchedCount += meshes.length;
      batchesCreated++;
    }

    if (batchesCreated > 0) this.scene.add(batchRoot);

    this._stats.batchedMeshes = batchedCount;
    this._stats.drawCallsSaved = Math.max(0, batchedCount - batchesCreated);
  }

  _optimizeCullingAndBounds() {
    this.scene.traverse((obj) => {
      if (obj.isMesh && obj.visible) {
        obj.frustumCulled = true;
        if (obj.geometry && obj.geometry.boundingSphere === null) {
          obj.geometry.computeBoundingSphere();
        }
        if (!this.animatedSubtrees.has(obj) && obj.parent && !this.animatedSubtrees.has(obj.parent)) {
          obj.matrixAutoUpdate = false;
        }
      }
    });
  }

  _indexPointLights() {
    this.managedPointLights.length = 0;
    const worldPos = new THREE.Vector3();

    this.scene.traverse((obj) => {
      if (obj.isPointLight) {
        obj.getWorldPosition(worldPos);
        if (obj.castShadow && !obj.userData?.heroShadow) obj.castShadow = false;
        this.managedPointLights.push({
          light: obj,
          x: worldPos.x,
          y: worldPos.y,
          z: worldPos.z,
          baseIntensity: obj.intensity
        });
      }
    });

    this._stats.totalLights = this.managedPointLights.length;
  }

  _configureShadowBudget() {
    if (!this.renderer?.shadowMap?.enabled) return;
    this.scene.traverse((obj) => {
      if (obj.isDirectionalLight && obj.shadow && obj.shadow.mapSize.width > 2048) {
        obj.shadow.mapSize.set(2048, 2048);
        obj.shadow.map?.dispose();
        obj.shadow.map = null;
      }
    });
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;
  }

  update(nowMs = performance.now(), timeMode = null) {
    const focus = this.focusObject?.position || this.camera?.position;

    if (focus && this.managedPointLights.length > 0) {
      const maxDistSq = this.options.maxPointLightDist * this.options.maxPointLightDist;
      let active = 0;

      for (let i = 0; i < this.managedPointLights.length; i++) {
        const item = this.managedPointLights[i];
        const dx = item.x - focus.x;
        const dz = item.z - focus.z;
        const shouldBeVisible = (dx * dx + dz * dz) <= maxDistSq && item.baseIntensity > 0;
        if (item.light.visible !== shouldBeVisible) item.light.visible = shouldBeVisible;
        if (shouldBeVisible) active++;
      }
      this._stats.activeLights = active;
    }

    if (this.renderer?.shadowMap?.enabled) {
      if (timeMode !== null && timeMode !== this._lastTimeMode) {
        this._lastTimeMode = timeMode;
        this.renderer.shadowMap.needsUpdate = true;
        this._lastShadowUpdate = nowMs;
      } else if (nowMs - this._lastShadowUpdate >= this.options.staticShadowRefreshMs) {
        this.renderer.shadowMap.needsUpdate = true;
        this._lastShadowUpdate = nowMs;
      }
    }

    this._fpsFrames++;
    if (nowMs - this._fpsLastTime >= 500) {
      this._currentFps = Math.round((this._fpsFrames * 1000) / (nowMs - this._fpsLastTime));
      this._fpsFrames = 0;
      this._fpsLastTime = nowMs;

      if (this._hudVisible && this._hudEl && this.renderer?.info) {
        const r = this.renderer.info.render;
        const m = this.renderer.info.memory;
        this._hudEl.innerHTML =
          `⚡ <strong>${this._currentFps} FPS</strong> • ` +
          `Draws: <strong>${r.calls}</strong> <span style="color:#10B981">(-${this._stats.drawCallsSaved} batched)</span> • ` +
          `Tris: <strong>${Math.round(r.triangles / 1000)}k</strong> • ` +
          `Lights: <strong>${this._stats.activeLights}/${this._stats.totalLights}</strong> • ` +
          `Geoms/Tex: ${m.geometries}/${m.textures}`;
      }
    }
  }

  refresh() {
    for (const batch of this.instancedBatches) {
      batch.parent?.remove(batch);
      batch.dispose();
    }
    this.instancedBatches.length = 0;

    this.scene.traverse((obj) => {
      if (obj.userData?._batchedIntoInstancedMesh) {
        obj.visible = true;
        delete obj.userData._batchedIntoInstancedMesh;
      }
    });

    return this.optimizeScene(this.focusObject);
  }

  _initTelemetryHUD() {
    if (document.getElementById('u202-perf-hud')) return;
    const div = document.createElement('div');
    div.id = 'u202-perf-hud';
    div.style.cssText =
      'position:fixed;bottom:52px;left:14px;z-index:35;display:none;' +
      'background:rgba(15,23,42,0.92);border:1px solid #10B981;border-radius:10px;' +
      'padding:6px 11px;font-size:11px;color:#e2e8f0;pointer-events:none;' +
      'box-shadow:0 6px 18px rgba(0,0,0,0.5);';
    document.body.appendChild(div);
    this._hudEl = div;

    window.addEventListener('keydown', (e) => {
      if (e.key === 'F9') {
        e.preventDefault();
        this._hudVisible = !this._hudVisible;
        div.style.display = this._hudVisible ? 'block' : 'none';
      }
    });
  }
}

export default WebGLOptimizer;
