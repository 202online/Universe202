// Core/AssetLoadingManager.js
// Shared Three.js loading progress for lazy-loaded outdoor GLBs.

import * as THREE from 'three';
import { getAssetMetadata } from './AssetManifest.js';
export { ASSET_MANIFEST } from './AssetManifest.js';

export class AssetLoadingManager {
  constructor() {
    this.startedAt = performance.now();
    this.startupReadyMs = null;
    this.overlay = document.getElementById('u202-asset-loader');
    this.title = document.getElementById('u202-asset-loader-title');
    this.detail = document.getElementById('u202-asset-loader-detail');
    this.fill = document.getElementById('u202-asset-loader-fill');
    this.loadingManager = new THREE.LoadingManager();
    this.currentUrl = null;
    this.bootstrapComplete = false;
    this.active = false;

    this.loadingManager.onStart = (url, itemsLoaded, itemsTotal) => {
      this.currentUrl = url;
      this.active = true;
      this._render(url, itemsLoaded, itemsTotal);
    };
    this.loadingManager.onProgress = (url, itemsLoaded, itemsTotal) => {
      this.currentUrl = url;
      this._render(url, itemsLoaded, itemsTotal);
    };
    this.loadingManager.onLoad = () => {
      this.active = false;
      this._recordStartupReady();
      window.setTimeout(() => this._hideIfIdle(), 180);
    };
    this.loadingManager.onError = (url) => {
      if (this.detail) this.detail.textContent = `Could not load ${this._label(url)}. A fallback will be used.`;
    };
  }

  completeBootstrap() {
    this.bootstrapComplete = true;
    if (!this.active) {
      this._recordStartupReady();
      this._hideIfIdle();
    }
  }

  report() {
    return {
      active: this.active,
      currentUrl: this.currentUrl,
      metadata: this.currentUrl ? getAssetMetadata(this.currentUrl) : null
    };
  }

  _render(url, loaded, total) {
    if (!this.overlay) return;
    const metadata = getAssetMetadata(url);
    const percent = total > 0 ? Math.min(100, Math.round((loaded / total) * 100)) : 8;
    const label = this._label(url);
    this.overlay.hidden = false;
    this.overlay.classList.add('is-active');
    if (this.title) this.title.textContent = this.bootstrapComplete ? 'Loading 3D asset' : 'Building District Twooh Two';
    if (this.detail) {
      const size = metadata ? ` • ${(metadata.bytes / (1024 * 1024)).toFixed(1)} MB` : '';
      this.detail.textContent = `${label}${size} • ${loaded}/${Math.max(total, 1)} files`;
    }
    if (this.fill) this.fill.style.width = `${percent}%`;
  }

  _hideIfIdle() {
    if (this.active || !this.bootstrapComplete || !this.overlay) return;
    this.overlay.classList.remove('is-active');
    window.setTimeout(() => {
      if (!this.active) this.overlay.hidden = true;
    }, 240);
  }

  _recordStartupReady() {
    if (!this.bootstrapComplete || this.active || this.startupReadyMs !== null) return;
    this.startupReadyMs = performance.now() - this.startedAt;
    window.u202StartupTimeMs = this.startupReadyMs;
  }

  _label(url) {
    return String(url || 'District assets').split('/').pop() || 'District assets';
  }
}

export default AssetLoadingManager;
