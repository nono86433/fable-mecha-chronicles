/**
 * 全域命名空間與平台適配層（為未來打包成 Android APK / Capacitor 預留）
 */
window.SFTW = window.SFTW || {};

window.SFTW.Config = {
  VERSION: "0.1.0-prototype",
  TITLE: "超級童話大戰",
  // 偵測是否運行在未來的 Capacitor Android 容器中
  isNativeApp() {
    return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  }
};

/**
 * 存檔適配介面：目前使用 localStorage，未來接 APK 可無縫換成 Capacitor Preferences / SQLite
 */
window.SFTW.StorageAdapter = {
  save(key, data) {
    try {
      localStorage.setItem("sftw_" + key, JSON.stringify(data));
    } catch (_) {
      // 略過無痕模式或受限環境錯誤
    }
  },
  load(key, fallback = null) {
    try {
      const raw = localStorage.getItem("sftw_" + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }
};

/**
 * 輕量級復古機戰合成音效（免外部音檔，離線 APK 也能響）
 */
window.SFTW.AudioAdapter = {
  enabled: true,
  ctx: null,

  ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  tone(freq, duration, type = "square", volume = 0.06, slideTo = null) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + duration);
    }
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  },

  playClick() { this.tone(660, 0.06, "square", 0.04, 880); },
  playMove() { this.tone(340, 0.1, "triangle", 0.07, 520); },
  playSpirit() {
    this.tone(523, 0.12, "sawtooth", 0.06, 784);
    setTimeout(() => this.tone(784, 0.22, "sawtooth", 0.07, 1046), 100);
  },
  playAttack() { this.tone(420, 0.18, "sawtooth", 0.08, 120); },
  playHit() { this.tone(160, 0.22, "square", 0.09, 55); },
  playMiss() { this.tone(500, 0.12, "sine", 0.05, 240); },
  playBoom() {
    this.tone(140, 0.35, "sawtooth", 0.1, 38);
    setTimeout(() => this.tone(95, 0.3, "square", 0.08, 28), 90);
  },
  playPhase() {
    this.tone(440, 0.12, "triangle", 0.07);
    setTimeout(() => this.tone(660, 0.18, "triangle", 0.07), 110);
  },
  playCrit() {
    this.tone(720, 0.08, "sawtooth", 0.09, 1180);
    setTimeout(() => this.tone(180, 0.25, "square", 0.11, 50), 70);
  },
  playUpgrade() {
    this.tone(523, 0.08, "triangle", 0.07);
    setTimeout(() => this.tone(659, 0.08, "triangle", 0.07), 75);
    setTimeout(() => this.tone(1046, 0.18, "triangle", 0.08), 150);
  },
  playCoin() {
    this.tone(988, 0.07, "square", 0.05);
    setTimeout(() => this.tone(1319, 0.16, "square", 0.06), 70);
  },
  playLevelUp() {
    this.tone(523, 0.09, "triangle", 0.08);
    setTimeout(() => this.tone(659, 0.09, "triangle", 0.08), 90);
    setTimeout(() => this.tone(784, 0.09, "triangle", 0.08), 180);
    setTimeout(() => this.tone(1046, 0.24, "triangle", 0.09), 270);
  }
};
