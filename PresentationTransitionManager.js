// Core/PresentationTransitionManager.js
// Shared lifecycle for pausing the 3D exterior while a 2.5D/2D presentation is active.

export class PresentationTransitionManager {
  constructor(state) {
    this.state = state;
    this.activeModes = new Map();
    this.currentMode = null;
  }

  enter(mode = 'overlay', metadata = {}) {
    const key = String(mode);
    this.activeModes.set(key, (this.activeModes.get(key) || 0) + 1);
    this.currentMode = key;
    this.state.pausedFor2DOverlay = true;
    this.state.presentationMode = key;
    this.state.presentationMetadata = metadata;
    return key;
  }

  exit(mode = this.currentMode) {
    if (!mode) return false;
    const key = String(mode);
    const count = this.activeModes.get(key) || 0;
    if (count <= 1) this.activeModes.delete(key);
    else this.activeModes.set(key, count - 1);

    this.currentMode = Array.from(this.activeModes.keys()).at(-1) || null;
    this.state.pausedFor2DOverlay = this.activeModes.size > 0;
    this.state.presentationMode = this.currentMode;
    if (!this.currentMode) delete this.state.presentationMetadata;
    return true;
  }

  isActive(mode = null) {
    return mode === null ? this.activeModes.size > 0 : this.activeModes.has(String(mode));
  }
}

export default PresentationTransitionManager;
