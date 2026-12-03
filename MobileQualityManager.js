// Core/MobileQualityManager.js
// Adaptive renderer budget for mobile and thermally constrained devices.

export class MobileQualityManager {
  constructor(renderer, scene, camera) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.isMobile = Boolean(
      navigator.maxTouchPoints > 0 ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
    );
    this.tier = this.isMobile ? 1 : 2;
    this.frameTime = 16.7;
    this.sampleTime = 0;
    this.sampleFrames = 0;
    this.cooldown = 0;
    this.configured = false;
  }

  configure() {
    const maxPixelRatio = this.isMobile ? 1.5 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxPixelRatio));
    this.renderer.shadowMap.enabled = this.tier >= 1;
    this.renderer.shadowMap.autoUpdate = this.tier >= 2;
    this.renderer.toneMappingExposure = this.isMobile ? 1.05 : 1.1;
    this.configured = true;
    this._applyTier();
  }

  update(dt) {
    if (!this.configured || !Number.isFinite(dt) || dt <= 0) return;
    this.frameTime = this.frameTime * 0.92 + (dt * 1000) * 0.08;
    this.sampleTime += dt;
    this.sampleFrames++;
    this.cooldown = Math.max(0, this.cooldown - dt);

    if (this.sampleTime < 2 || this.cooldown > 0) return;
    const fps = this.sampleFrames / this.sampleTime;
    this.sampleTime = 0;
    this.sampleFrames = 0;

    if (fps < 42 && this.tier > 0) {
      this.tier--;
      this.cooldown = 4;
      this._applyTier();
    } else if (fps > 56 && this.tier < (this.isMobile ? 2 : 3)) {
      this.tier++;
      this.cooldown = 6;
      this._applyTier();
    }
  }

  _applyTier() {
    const mobileScale = this.isMobile ? 1 : 1.15;
    const pixelRatios = [0.75, 1, 1.25, 1.5];
    const ratio = Math.min(window.devicePixelRatio || 1, pixelRatios[this.tier] * mobileScale);
    this.renderer.setPixelRatio(ratio);
    this.renderer.shadowMap.enabled = this.tier >= 1;
    this.renderer.shadowMap.autoUpdate = this.tier >= 2;
    this.renderer.shadowMap.needsUpdate = true;

    if (this.scene.fog) {
      const fogDistance = [210, 300, 420, 520][this.tier];
      this.scene.fog.far = Math.max(this.scene.fog.near + 40, fogDistance);
    }

    if (this.camera) {
      this.camera.far = [650, 800, 1000, 1200][this.tier];
      this.camera.updateProjectionMatrix();
    }

    window.dispatchEvent(new CustomEvent('u202-quality-changed', {
      detail: { tier: this.tier, mobile: this.isMobile, frameTime: this.frameTime }
    }));
  }
}

export default MobileQualityManager;
