/**
 * 全域命名空間、版本資訊、存檔與離線 Web Audio 音樂／音效引擎（v0.2）
 */
window.SFTW = window.SFTW || {};

window.SFTW.Config = {
  VERSION: "0.4.1",
  TITLE: "童話機兵戰記",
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
 * 離線復古機戰音樂（BGM）與合成音效（SFX）引擎（純 Web Audio，免外部音檔）
 * 支援：音樂／音效獨立開關、即時音量滑桿、標題／戰鬥／敵方階段／整備室背景音樂，以及升級／擊墜／勝利／失敗等完整音效
 */
window.SFTW.AudioAdapter = {
  bgmEnabled: true,
  sfxEnabled: true,
  bgmVolume: 0.45,
  sfxVolume: 0.75,
  ctx: null,
  bgmGain: null,
  sfxGain: null,
  currentTrack: null,
  pendingTrack: "title",
  _bgmTimer: null,
  _bgmStep: 0,
  _settingsLoaded: false,

  // 供舊程式碼相容（任一開啟即視為有聲音）
  get enabled() {
    return this.bgmEnabled || this.sfxEnabled;
  },
  set enabled(val) {
    const on = !!val;
    this.bgmEnabled = on;
    this.sfxEnabled = on;
    this.saveSettings();
    this.applyVolumes();
    if (!on) {
      this._stopBgmLoop();
    } else if (this.pendingTrack) {
      this.playBgm(this.pendingTrack);
    }
  },

  loadSettings() {
    if (this._settingsLoaded) return;
    this._settingsLoaded = true;
    const saved = window.SFTW.StorageAdapter.load("audio_v1", null);
    if (saved && typeof saved === "object") {
      if (typeof saved.bgmEnabled === "boolean") this.bgmEnabled = saved.bgmEnabled;
      if (typeof saved.sfxEnabled === "boolean") this.sfxEnabled = saved.sfxEnabled;
      if (typeof saved.bgmVolume === "number") this.bgmVolume = Math.max(0, Math.min(1, saved.bgmVolume));
      if (typeof saved.sfxVolume === "number") this.sfxVolume = Math.max(0, Math.min(1, saved.sfxVolume));
    }
  },

  saveSettings() {
    window.SFTW.StorageAdapter.save("audio_v1", {
      bgmEnabled: this.bgmEnabled,
      sfxEnabled: this.sfxEnabled,
      bgmVolume: this.bgmVolume,
      sfxVolume: this.sfxVolume
    });
  },

  ensureCtx() {
    this.loadSettings();
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.bgmGain = this.ctx.createGain();
      this.bgmFilter = this.ctx.createBiquadFilter();
      this.bgmFilter.type = "lowpass";
      this.bgmFilter.frequency.setValueAtTime(3400, this.ctx.currentTime);
      this.bgmFilter.Q.setValueAtTime(0.7, this.ctx.currentTime);
      this.sfxGain = this.ctx.createGain();
      this.bgmGain.connect(this.bgmFilter);
      this.bgmFilter.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);
      this.applyVolumes();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  unlock() {
    const ctx = this.ensureCtx();
    if (ctx && this.bgmEnabled && this.pendingTrack && !this._bgmTimer) {
      this.playBgm(this.pendingTrack);
    }
  },

  applyVolumes() {
    if (this.bgmGain && this.ctx) {
      this.bgmGain.gain.setTargetAtTime(this.bgmEnabled ? this.bgmVolume * 0.28 : 0.0001, this.ctx.currentTime, 0.03);
    }
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(this.sfxEnabled ? this.sfxVolume : 0.0001, this.ctx.currentTime, 0.01);
    }
  },

  setBgmEnabled(val) {
    this.loadSettings();
    this.bgmEnabled = !!val;
    this.saveSettings();
    this.applyVolumes();
    if (!this.bgmEnabled) {
      this._stopBgmLoop();
    } else {
      this.playBgm(this.pendingTrack || "title");
    }
  },

  setSfxEnabled(val) {
    this.loadSettings();
    this.sfxEnabled = !!val;
    this.saveSettings();
    this.applyVolumes();
  },

  setBgmVolume(val) {
    this.loadSettings();
    this.bgmVolume = Math.max(0, Math.min(1, Number(val)));
    this.saveSettings();
    this.applyVolumes();
  },

  setSfxVolume(val) {
    this.loadSettings();
    this.sfxVolume = Math.max(0, Math.min(1, Number(val)));
    this.saveSettings();
    this.applyVolumes();
  },

  // ==================== BGM 四聲道復古機戰旋律循環系統（主旋律＋和聲＋低音＋合成鼓組） ====================
  TRACKS: {
    // 1. 標題畫面：鋼鐵童話序曲（C大調・英雄冒險進行曲 64步）
    title: {
      label: "標題主題曲：鋼鐵童話序曲",
      tempoMs: 175,
      leadType: "square",
      harmonyType: "triangle",
      bassType: "triangle",
      lead: [
        523.25, 0, 659.25, 783.99, 1046.5, 0, 987.77, 783.99,
        880.0, 783.99, 659.25, 0, 587.33, 659.25, 783.99, 0,
        523.25, 0, 659.25, 783.99, 1174.66, 0, 1046.5, 987.77,
        880.0, 987.77, 1046.5, 0, 783.99, 0, 1046.5, 0,
        1046.5, 0, 987.77, 880.0, 783.99, 0, 659.25, 783.99,
        880.0, 0, 783.99, 659.25, 587.33, 0, 523.25, 587.33,
        659.25, 783.99, 880.0, 987.77, 1046.5, 0, 1174.66, 1046.5,
        987.77, 880.0, 783.99, 659.25, 523.25, 0, 0, 0
      ],
      harmony: [
        329.63, 0, 392.0, 523.25, 659.25, 0, 587.33, 493.88,
        523.25, 493.88, 392.0, 0, 349.23, 392.0, 493.88, 0,
        329.63, 0, 392.0, 523.25, 698.46, 0, 659.25, 587.33,
        523.25, 587.33, 659.25, 0, 493.88, 0, 659.25, 0,
        659.25, 0, 587.33, 523.25, 493.88, 0, 392.0, 493.88,
        523.25, 0, 493.88, 392.0, 349.23, 0, 329.63, 349.23,
        392.0, 493.88, 523.25, 587.33, 659.25, 0, 698.46, 659.25,
        587.33, 523.25, 493.88, 392.0, 329.63, 0, 0, 0
      ],
      bass: [
        130.81, 130.81, 196.0, 130.81, 164.81, 164.81, 196.0, 164.81,
        174.61, 174.61, 220.0, 174.61, 196.0, 196.0, 146.83, 196.0,
        130.81, 130.81, 196.0, 130.81, 146.83, 146.83, 220.0, 146.83,
        174.61, 196.0, 130.81, 196.0, 130.81, 196.0, 130.81, 0,
        130.81, 196.0, 130.81, 196.0, 164.81, 196.0, 164.81, 196.0,
        174.61, 220.0, 174.61, 220.0, 146.83, 196.0, 146.83, 196.0,
        130.81, 164.81, 174.61, 196.0, 220.0, 196.0, 174.61, 164.81,
        146.83, 174.61, 196.0, 196.0, 130.81, 0, 196.0, 0
      ],
      drums: "K.H.S.H.K.H.S.HK".repeat(4)
    },
    // 2. 我方戰場曲：赤紅進擊戰線（A小調／C大調熱血機戰曲 64步）
    battle: {
      label: "我方戰場曲：赤紅進擊戰線",
      tempoMs: 145,
      leadType: "sawtooth",
      harmonyType: "square",
      bassType: "triangle",
      lead: [
        440.0, 0, 523.25, 587.33, 659.25, 0, 587.33, 523.25,
        493.88, 523.25, 587.33, 0, 659.25, 783.99, 880.0, 0,
        880.0, 0, 783.99, 659.25, 587.33, 659.25, 523.25, 0,
        493.88, 0, 587.33, 659.25, 523.25, 493.88, 440.0, 0,
        659.25, 659.25, 783.99, 880.0, 1046.5, 0, 987.77, 880.0,
        783.99, 0, 659.25, 587.33, 659.25, 783.99, 880.0, 0,
        1046.5, 0, 987.77, 880.0, 783.99, 880.0, 659.25, 0,
        587.33, 659.25, 783.99, 659.25, 880.0, 0, 0, 0
      ],
      harmony: [
        261.63, 0, 329.63, 349.23, 392.0, 0, 349.23, 329.63,
        329.63, 0, 392.0, 0, 440.0, 493.88, 523.25, 0,
        523.25, 0, 493.88, 440.0, 349.23, 392.0, 329.63, 0,
        329.63, 0, 392.0, 440.0, 329.63, 329.63, 261.63, 0,
        392.0, 392.0, 493.88, 523.25, 659.25, 0, 587.33, 523.25,
        493.88, 0, 392.0, 349.23, 392.0, 493.88, 523.25, 0,
        659.25, 0, 587.33, 523.25, 493.88, 523.25, 392.0, 0,
        349.23, 392.0, 493.88, 392.0, 523.25, 0, 0, 0
      ],
      bass: [
        110.0, 110.0, 164.81, 110.0, 130.81, 130.81, 196.0, 130.81,
        123.47, 123.47, 185.0, 123.47, 164.81, 164.81, 196.0, 164.81,
        174.61, 174.61, 220.0, 174.61, 146.83, 146.83, 196.0, 146.83,
        123.47, 164.81, 196.0, 164.81, 110.0, 164.81, 110.0, 110.0,
        130.81, 130.81, 196.0, 130.81, 174.61, 174.61, 220.0, 174.61,
        196.0, 196.0, 146.83, 196.0, 110.0, 164.81, 110.0, 164.81,
        174.61, 174.61, 220.0, 174.61, 196.0, 196.0, 164.81, 196.0,
        146.83, 164.81, 196.0, 164.81, 110.0, 110.0, 164.81, 110.0
      ],
      drums: "K.H.S.H.K.K.S.HKK.H.S.H.K.H.S.SS".repeat(2)
    },
    // 3. 敵方階段曲：黑童話帝國進軍（E小調・壓迫感軍樂進行曲 64步）
    enemy: {
      label: "敵方階段曲：黑童話帝國進軍",
      tempoMs: 158,
      leadType: "square",
      harmonyType: "sawtooth",
      bassType: "sawtooth",
      lead: [
        329.63, 0, 349.23, 329.63, 311.13, 0, 329.63, 0,
        392.0, 0, 369.99, 349.23, 329.63, 0, 246.94, 0,
        329.63, 0, 392.0, 440.0, 466.16, 0, 440.0, 392.0,
        349.23, 329.63, 311.13, 0, 246.94, 293.66, 329.63, 0,
        493.88, 0, 466.16, 440.0, 392.0, 0, 369.99, 329.63,
        349.23, 0, 329.63, 311.13, 246.94, 0, 293.66, 0,
        329.63, 369.99, 392.0, 466.16, 493.88, 0, 466.16, 392.0,
        369.99, 329.63, 311.13, 246.94, 329.63, 0, 0, 0
      ],
      harmony: [
        246.94, 0, 261.63, 246.94, 233.08, 0, 246.94, 0,
        293.66, 0, 277.18, 261.63, 246.94, 0, 196.0, 0,
        246.94, 0, 293.66, 329.63, 349.23, 0, 329.63, 293.66,
        261.63, 246.94, 233.08, 0, 196.0, 220.0, 246.94, 0,
        329.63, 0, 311.13, 293.66, 261.63, 0, 246.94, 220.0,
        233.08, 0, 220.0, 196.0, 185.0, 0, 196.0, 0,
        246.94, 261.63, 293.66, 329.63, 349.23, 0, 329.63, 293.66,
        246.94, 220.0, 196.0, 185.0, 246.94, 0, 0, 0
      ],
      bass: [
        82.41, 82.41, 123.47, 82.41, 77.78, 77.78, 116.54, 77.78,
        98.0, 98.0, 146.83, 98.0, 82.41, 82.41, 123.47, 82.41,
        82.41, 82.41, 130.81, 110.0, 116.54, 116.54, 146.83, 116.54,
        87.31, 82.41, 77.78, 77.78, 82.41, 98.0, 82.41, 0,
        82.41, 82.41, 116.54, 110.0, 98.0, 98.0, 123.47, 98.0,
        87.31, 87.31, 116.54, 87.31, 82.41, 82.41, 98.0, 82.41,
        82.41, 98.0, 110.0, 116.54, 123.47, 123.47, 116.54, 110.0,
        98.0, 87.31, 82.41, 77.78, 82.41, 0, 82.41, 0
      ],
      drums: "K.S.K.S.K.K.S.S.".repeat(4)
    },
    // 4. 最終決戰曲：紅蓮終焉之戰（D小調・第21~25話五連戰高速燃曲 64步）
    boss: {
      label: "最終決戰曲：紅蓮終焉之戰",
      tempoMs: 128,
      leadType: "sawtooth",
      harmonyType: "square",
      bassType: "sawtooth",
      lead: [
        587.33, 0, 659.25, 698.46, 880.0, 0, 783.99, 698.46,
        659.25, 698.46, 783.99, 0, 880.0, 1046.5, 1174.66, 0,
        1174.66, 1046.5, 880.0, 783.99, 880.0, 0, 698.46, 659.25,
        587.33, 659.25, 698.46, 783.99, 659.25, 0, 587.33, 0,
        880.0, 880.0, 932.33, 880.0, 783.99, 0, 698.46, 783.99,
        880.0, 0, 1046.5, 1174.66, 1318.5, 0, 1174.66, 1046.5,
        932.33, 880.0, 783.99, 698.46, 880.0, 783.99, 698.46, 659.25,
        587.33, 698.46, 880.0, 1046.5, 1174.66, 0, 1174.66, 0
      ],
      harmony: [
        349.23, 0, 440.0, 466.16, 523.25, 0, 466.16, 440.0,
        392.0, 440.0, 466.16, 0, 523.25, 659.25, 698.46, 0,
        698.46, 659.25, 523.25, 466.16, 523.25, 0, 440.0, 392.0,
        349.23, 392.0, 440.0, 466.16, 392.0, 0, 349.23, 0,
        523.25, 523.25, 587.33, 523.25, 466.16, 0, 440.0, 466.16,
        523.25, 0, 659.25, 698.46, 783.99, 0, 698.46, 659.25,
        587.33, 523.25, 466.16, 440.0, 523.25, 466.16, 440.0, 392.0,
        349.23, 440.0, 523.25, 659.25, 698.46, 0, 698.46, 0
      ],
      bass: [
        146.83, 146.83, 220.0, 146.83, 116.54, 116.54, 174.61, 116.54,
        130.81, 130.81, 196.0, 130.81, 146.83, 146.83, 220.0, 146.83,
        116.54, 116.54, 174.61, 116.54, 130.81, 130.81, 196.0, 130.81,
        110.0, 110.0, 164.81, 110.0, 146.83, 220.0, 146.83, 146.83,
        116.54, 116.54, 174.61, 116.54, 130.81, 130.81, 196.0, 130.81,
        146.83, 146.83, 220.0, 146.83, 164.81, 164.81, 220.0, 164.81,
        116.54, 116.54, 174.61, 116.54, 130.81, 130.81, 196.0, 130.81,
        146.83, 164.81, 174.61, 196.0, 220.0, 146.83, 220.0, 146.83
      ],
      drums: "KHKHSKHKKSKHSKSS".repeat(4)
    },
    // 5. 整備格納庫：紅豆湯整備時光（G大調・溫暖科幻整備室弛放旋律 64步）
    intermission: {
      label: "整備格納庫：紅豆湯整備時光",
      tempoMs: 210,
      leadType: "triangle",
      harmonyType: "sine",
      bassType: "sine",
      lead: [
        392.0, 493.88, 587.33, 739.99, 659.25, 0, 587.33, 493.88,
        523.25, 659.25, 783.99, 0, 659.25, 587.33, 493.88, 0,
        440.0, 523.25, 659.25, 783.99, 739.99, 0, 659.25, 587.33,
        493.88, 587.33, 659.25, 587.33, 392.0, 0, 0, 0,
        783.99, 0, 739.99, 659.25, 587.33, 0, 493.88, 587.33,
        659.25, 0, 587.33, 523.25, 493.88, 0, 440.0, 493.88,
        523.25, 587.33, 659.25, 739.99, 783.99, 0, 659.25, 587.33,
        493.88, 0, 440.0, 392.0, 392.0, 0, 0, 0
      ],
      harmony: [
        246.94, 0, 293.66, 0, 329.63, 0, 293.66, 0,
        261.63, 0, 329.63, 0, 293.66, 0, 246.94, 0,
        220.0, 0, 261.63, 0, 293.66, 0, 369.99, 0,
        246.94, 0, 293.66, 0, 246.94, 0, 196.0, 0,
        392.0, 0, 369.99, 0, 329.63, 0, 293.66, 0,
        329.63, 0, 293.66, 0, 246.94, 0, 220.0, 0,
        261.63, 0, 329.63, 0, 369.99, 0, 329.63, 0,
        246.94, 0, 220.0, 0, 196.0, 0, 0, 0
      ],
      bass: [
        196.0, 0, 146.83, 0, 164.81, 0, 196.0, 0,
        130.81, 0, 196.0, 0, 146.83, 0, 196.0, 0,
        110.0, 0, 164.81, 0, 146.83, 0, 185.0, 0,
        196.0, 0, 146.83, 0, 196.0, 0, 146.83, 0,
        196.0, 0, 185.0, 0, 164.81, 0, 146.83, 0,
        130.81, 0, 146.83, 0, 164.81, 0, 110.0, 0,
        130.81, 0, 164.81, 0, 146.83, 0, 185.0, 0,
        196.0, 0, 146.83, 0, 196.0, 0, 146.83, 0
      ],
      drums: "K...H...S...H...".repeat(4)
    },
    // 6. 過關凱旋曲：童話凱旋行進曲（F大調・明亮歡快勝利旋律 32步）
    victory: {
      label: "過關凱旋曲：童話凱旋行進曲",
      tempoMs: 168,
      leadType: "square",
      harmonyType: "triangle",
      bassType: "triangle",
      lead: [
        698.46, 0, 783.99, 880.0, 1046.5, 0, 880.0, 1046.5,
        1174.66, 0, 1046.5, 880.0, 783.99, 0, 698.46, 0,
        698.46, 783.99, 880.0, 1046.5, 1174.66, 0, 1318.5, 1174.66,
        1046.5, 880.0, 783.99, 880.0, 698.46, 0, 0, 0
      ],
      harmony: [
        440.0, 0, 523.25, 587.33, 698.46, 0, 587.33, 698.46,
        783.99, 0, 698.46, 587.33, 523.25, 0, 440.0, 0,
        440.0, 523.25, 587.33, 698.46, 783.99, 0, 880.0, 783.99,
        698.46, 587.33, 523.25, 587.33, 440.0, 0, 0, 0
      ],
      bass: [
        174.61, 0, 130.81, 174.61, 220.0, 0, 174.61, 220.0,
        196.0, 0, 146.83, 196.0, 130.81, 0, 174.61, 0,
        174.61, 130.81, 174.61, 220.0, 233.08, 0, 196.0, 174.61,
        130.81, 174.61, 196.0, 130.81, 174.61, 0, 130.81, 0
      ],
      drums: "K.H.S.H.K.H.S.HK".repeat(2)
    }
  },

  getTrackLabel(trackName) {
    const t = this.TRACKS[trackName || this.currentTrack || this.pendingTrack];
    return t ? t.label : "無";
  },

  _bgmNote(freq, dur, type, vol, detune = 0) {
    if (!this.ctx || !this.bgmGain || !freq) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (detune) osc.detune.setValueAtTime(detune, now);
    g.gain.setValueAtTime(0.0008, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.014);
    g.gain.setTargetAtTime(vol * 0.65, now + 0.03, Math.max(0.02, dur * 0.35));
    g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    osc.connect(g);
    g.connect(this.bgmGain);
    osc.start(now);
    osc.stop(now + dur + 0.025);
  },

  _bgmDrum(hit, vol = 0.16) {
    if (!this.ctx || !this.bgmGain || !hit || hit === ".") return;
    const now = this.ctx.currentTime;
    if (hit === "K") {
      // 合成大鼓（Kick）
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(135, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.09);
      g.gain.setValueAtTime(vol * 1.4, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(g);
      g.connect(this.bgmGain);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (hit === "S" || hit === "H") {
      // 合成小鼓（Snare）／踩鈸（Hi-Hat）
      const dur = hit === "S" ? 0.09 : 0.038;
      const sampleCount = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
      const buffer = this.ctx.createBuffer(1, sampleCount, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * (hit === "S" ? 0.38 : 0.22)));
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      const filt = this.ctx.createBiquadFilter();
      filt.type = hit === "S" ? "bandpass" : "highpass";
      filt.frequency.setValueAtTime(hit === "S" ? 1600 : 5200, now);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(hit === "S" ? vol * 0.85 : vol * 0.38, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(filt);
      filt.connect(g);
      g.connect(this.bgmGain);
      src.start(now);
      src.stop(now + dur + 0.01);
    }
  },

  _stopBgmLoop() {
    if (this._bgmTimer) {
      clearInterval(this._bgmTimer);
      this._bgmTimer = null;
    }
  },

  playBgm(trackName) {
    this.loadSettings();
    if (!this.TRACKS[trackName]) return;
    this.pendingTrack = trackName;
    if (!this.bgmEnabled) {
      this._stopBgmLoop();
      this.currentTrack = trackName;
      return;
    }
    const ctx = this.ensureCtx();
    if (!ctx) return;

    if (this.currentTrack === trackName && this._bgmTimer) return;
    this._stopBgmLoop();
    this.currentTrack = trackName;
    this._bgmStep = 0;

    const track = this.TRACKS[trackName];
    const stepSec = track.tempoMs / 1000;
    const isChill = trackName === "intermission";

    const tick = () => {
      if (!this.bgmEnabled || !this.ctx || this.ctx.state !== "running") return;
      const idx = this._bgmStep % track.lead.length;
      const leadFreq = track.lead[idx];
      const harmFreq = track.harmony ? track.harmony[idx % track.harmony.length] : 0;
      const bassFreq = track.bass[idx % track.bass.length];
      const drumHit = track.drums ? track.drums[idx % track.drums.length] : ".";

      if (leadFreq) this._bgmNote(leadFreq, stepSec * 0.88, track.leadType, isChill ? 0.22 : 0.20, 3);
      if (harmFreq) this._bgmNote(harmFreq, stepSec * 0.84, track.harmonyType || "triangle", isChill ? 0.13 : 0.11, -3);
      if (bassFreq) this._bgmNote(bassFreq, stepSec * 0.92, track.bassType, isChill ? 0.20 : 0.22);
      if (drumHit && drumHit !== ".") this._bgmDrum(drumHit, isChill ? 0.08 : 0.15);
      this._bgmStep++;
    };

    tick();
    this._bgmTimer = setInterval(tick, track.tempoMs);
  },

  stopBgm() {
    this._stopBgmLoop();
    this.currentTrack = null;
  },

  // ==================== SFX 基礎合成器（單音＋噪音爆破） ====================
  tone(freq, duration, type = "square", volume = 0.08, slideTo = null, delaySec = 0) {
    this.loadSettings();
    if (!this.sfxEnabled) return;
    const ctx = this.ensureCtx();
    if (!ctx || !this.sfxGain) return;

    const start = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), start);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), start + duration);
    }
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(start);
    osc.stop(start + duration + 0.01);
  },

  noiseBurst(duration = 0.28, volume = 0.14, cutoff = 900, delaySec = 0) {
    this.loadSettings();
    if (!this.sfxEnabled) return;
    const ctx = this.ensureCtx();
    if (!ctx || !this.sfxGain) return;

    const start = ctx.currentTime + delaySec;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.45));
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoff, start);
    filter.frequency.exponentialRampToValueAtTime(140, start + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(start);
    src.stop(start + duration + 0.02);
  },

  // ==================== 各類遊戲音效 ====================
  playClick() {
    this.tone(680, 0.055, "square", 0.06, 920);
  },

  playMove() {
    this.tone(320, 0.09, "triangle", 0.09, 540);
    this.tone(480, 0.07, "sine", 0.05, 620, 0.05);
  },

  playSpirit() {
    this.tone(523.25, 0.11, "sawtooth", 0.08, 783.99, 0);
    this.tone(783.99, 0.14, "sawtooth", 0.09, 1046.5, 0.09);
    this.tone(1046.5, 0.24, "triangle", 0.1, 1318.5, 0.18);
  },

  playAttack() {
    this.tone(460, 0.16, "sawtooth", 0.1, 130);
    this.noiseBurst(0.12, 0.08, 1800, 0.02);
  },

  playHit() {
    this.tone(175, 0.2, "square", 0.11, 52);
    this.noiseBurst(0.16, 0.12, 1100, 0);
  },

  playMiss() {
    this.tone(540, 0.13, "sine", 0.07, 230);
    this.tone(360, 0.1, "triangle", 0.04, 180, 0.06);
  },

  // 機體擊墜連環爆炸音效（主爆震＋白噪音碎片＋二次殉爆！）
  playBoom() {
    this.noiseBurst(0.42, 0.2, 1200, 0);
    this.tone(150, 0.36, "sawtooth", 0.13, 34, 0);
    this.noiseBurst(0.38, 0.18, 850, 0.14);
    this.tone(110, 0.34, "square", 0.11, 26, 0.14);
    this.noiseBurst(0.45, 0.16, 620, 0.30);
    this.tone(85, 0.38, "sawtooth", 0.1, 22, 0.30);
  },

  playDestroy() {
    this.playBoom();
  },

  playPhase(isEnemy = false) {
    if (isEnemy) {
      this.tone(311.13, 0.14, "sawtooth", 0.08, 293.66, 0);
      this.tone(246.94, 0.24, "sawtooth", 0.09, 220.0, 0.13);
    } else {
      this.tone(440.0, 0.11, "triangle", 0.09, 440.0, 0);
      this.tone(554.37, 0.11, "triangle", 0.09, 554.37, 0.09);
      this.tone(659.25, 0.22, "triangle", 0.1, 659.25, 0.18);
    }
  },

  playCrit() {
    this.tone(760, 0.08, "sawtooth", 0.11, 1320, 0);
    this.noiseBurst(0.22, 0.15, 2200, 0.04);
    this.tone(200, 0.26, "square", 0.13, 45, 0.07);
  },

  // 整備室強化改造音效（機械上鎖＋能量充能）
  playUpgrade() {
    this.tone(392.0, 0.06, "square", 0.07, 440.0, 0);
    this.tone(523.25, 0.07, "triangle", 0.09, 587.33, 0.06);
    this.tone(659.25, 0.08, "triangle", 0.09, 783.99, 0.12);
    this.tone(1046.5, 0.24, "triangle", 0.11, 1046.5, 0.19);
    this.tone(1318.5, 0.22, "sine", 0.07, 1318.5, 0.21);
  },

  // 進入整備室格納庫閘門啟動音效
  playIntermissionOpen() {
    this.tone(180, 0.14, "sawtooth", 0.07, 260, 0);
    this.tone(330, 0.12, "triangle", 0.08, 493.88, 0.10);
    this.tone(587.33, 0.2, "triangle", 0.09, 783.99, 0.20);
  },

  playCoin() {
    this.tone(987.77, 0.07, "square", 0.07, 987.77, 0);
    this.tone(1318.51, 0.18, "square", 0.08, 1318.51, 0.07);
  },

  // 升級號角音效（經典機戰 5 音上行＋和弦共鳴）
  playLevelUp() {
    this.tone(523.25, 0.08, "triangle", 0.1, 523.25, 0);
    this.tone(659.25, 0.08, "triangle", 0.1, 659.25, 0.08);
    this.tone(783.99, 0.08, "triangle", 0.1, 783.99, 0.16);
    this.tone(1046.5, 0.1, "square", 0.08, 1046.5, 0.24);
    this.tone(1318.5, 0.34, "triangle", 0.12, 1318.5, 0.33);
    this.tone(1046.5, 0.34, "sine", 0.09, 1046.5, 0.33);
    this.tone(783.99, 0.34, "sine", 0.07, 783.99, 0.33);
  },

  // 說得成功感動和弦
  playPersuade() {
    this.tone(440.0, 0.12, "triangle", 0.09, 440.0, 0);
    this.tone(554.37, 0.14, "triangle", 0.09, 554.37, 0.11);
    this.tone(659.25, 0.16, "triangle", 0.1, 659.25, 0.22);
    this.tone(880.0, 0.32, "sine", 0.11, 880.0, 0.34);
  },

  // BOSS 半血撤退推進器逃逸音效
  playRetreat() {
    this.noiseBurst(0.24, 0.1, 1600, 0);
    this.tone(620, 0.26, "sawtooth", 0.08, 160, 0.04);
  },

  // 雷達緊急警報音效（帝國大軍包圍時鳴響！）
  playAlarm() {
    this.tone(880, 0.12, "square", 0.09, 660, 0);
    this.tone(880, 0.12, "square", 0.09, 660, 0.18);
    this.tone(988, 0.18, "sawtooth", 0.1, 620, 0.36);
  },

  // 增援機體降落／包圍登場短促機械音
  playSpawn() {
    this.tone(240, 0.07, "sawtooth", 0.07, 460, 0);
    this.noiseBurst(0.06, 0.06, 1200, 0.01);
  },

  // 皮諾丘輔助修理回血音效（溫暖上升機械修復音）
  playRepair() {
    this.tone(440, 0.09, "triangle", 0.08, 554.37, 0);
    this.tone(587.33, 0.1, "triangle", 0.09, 783.99, 0.08);
    this.tone(880, 0.2, "sine", 0.1, 1046.5, 0.17);
  },

  // 過關凱旋號角
  playVictory() {
    this.tone(523.25, 0.11, "square", 0.08, 523.25, 0);
    this.tone(659.25, 0.11, "square", 0.08, 659.25, 0.11);
    this.tone(783.99, 0.11, "square", 0.09, 783.99, 0.22);
    this.tone(1046.5, 0.42, "triangle", 0.12, 1046.5, 0.33);
    this.tone(783.99, 0.42, "sine", 0.08, 783.99, 0.33);
    this.tone(659.25, 0.42, "sine", 0.07, 659.25, 0.33);
  },

  // 任務失敗低沉下行和弦
  playDefeat() {
    this.tone(392.0, 0.18, "sawtooth", 0.08, 369.99, 0);
    this.tone(349.23, 0.18, "sawtooth", 0.08, 329.63, 0.19);
    this.tone(311.13, 0.22, "sawtooth", 0.08, 293.66, 0.38);
    this.tone(220.0, 0.45, "triangle", 0.1, 196.0, 0.58);
  }
};
