/**
 * 戰役進度、整備改造（HP/裝甲值/命中/運動性＋武器改造，最多5改）與駕駛員等級／六維屬性模組
 */
window.SFTW = window.SFTW || {};

window.SFTW.MAX_PILOT_STAT = 400;
window.SFTW.EXP_PER_LEVEL = 500;

window.SFTW.PilotStatMeta = [
  { key: "melee",    label: "格鬥", desc: "提高近戰武器的攻擊效益" },
  { key: "shooting", label: "射擊", desc: "提高遠程武器的攻擊效益" },
  { key: "evasion",  label: "迴避", desc: "與機體運動性合併，提高迴避率" },
  { key: "accuracy", label: "命中", desc: "與機體命中合併，提高命中率" },
  { key: "defense",  label: "防禦", desc: "受攻擊時減輕傷害" },
  { key: "skill",    label: "技量", desc: "高於敵方技量時提高爆擊率" }
];

window.SFTW.UpgradeConfig = {
  maxLevel: 5,
  costs: [1000, 1500, 2200, 3000, 4000],
  weaponCosts: [1500, 2200, 3000, 4200, 5500],
  weaponStep: 50,
  stats: [
    { key: "hp",       label: "HP 上限", step: 150, unit: "", desc: "每改 +150 HP" },
    { key: "armor",    label: "裝甲值",  step: 18,  unit: "", desc: "每改 +18 裝甲（降低受傷）" },
    { key: "accuracy", label: "命中",    step: 6,   unit: "", desc: "每改 +6 機體命中（照準）" },
    { key: "mobility", label: "運動性",  step: 8,   unit: "", desc: "每改 +8 運動性（與迴避合併計算）" }
  ]
};

window.SFTW.Campaign = {
  data: null,

  buildDefaultPilotState(templateId) {
    const tpl = window.SFTW.UnitTemplates[templateId];
    return {
      level: tpl ? (tpl.level || 1) : 1,
      exp: 0,
      maxSp: tpl ? tpl.maxSp : 60,
      stats: tpl && tpl.pilotStats ? { ...tpl.pilotStats } : {
        melee: 120, shooting: 120, evasion: 120, accuracy: 120, defense: 120, skill: 120
      }
    };
  },

  defaultData() {
    const roster = ["redhood", "pinocchio"];
    const upgrades = {};
    const pilots = {};
    for (const id of roster) {
      upgrades[id] = { hp: 0, armor: 0, accuracy: 0, mobility: 0, weapon: 0 };
      pilots[id] = this.buildDefaultPilotState(id);
    }
    return {
      gold: 0,
      currentStageId: 1,
      lastStageId: 1,
      lastScene: "stage", // "stage" | "intermission"
      hasProgress: false,
      clearedStages: [],
      redhoodState: "mk1", // "mk1" | "injured" (第5話大破後、第6話無法出戰) | "mk2" (第7話換乘二號機，繼承全部改造!)
      roster,
      discovered: roster.slice(),
      upgrades,
      pilots
    };
  },

  load() {
    const saved = window.SFTW.StorageAdapter.load("campaign_v4", null)
      || window.SFTW.StorageAdapter.load("campaign_v3", null)
      || window.SFTW.StorageAdapter.load("campaign_v2", null)
      || window.SFTW.StorageAdapter.load("campaign_v1", null);
    const base = this.defaultData();

    if (saved && typeof saved === "object") {
      const cleared = Array.isArray(saved.clearedStages) ? saved.clearedStages : [];
      const defaultNext = cleared.includes(6) ? 7 : cleared.includes(5) ? 6 : cleared.includes(4) ? 5 : cleared.includes(3) ? 4 : cleared.includes(2) ? 3 : cleared.includes(1) ? 2 : 1;
      const roster = Array.isArray(saved.roster) && saved.roster.length ? saved.roster.slice() : base.roster;
      const discSet = new Set(Array.isArray(saved.discovered) ? saved.discovered : []);
      for (const id of roster) discSet.add(id);
      if (cleared.includes(1)) { discSet.add("wolf_grunt"); discSet.add("wolf_boss"); }
      if (cleared.includes(2)) { discSet.add("brickpig"); discSet.add("wolf_demolisher"); discSet.add("wolf_boss"); }
      if (cleared.includes(3)) { discSet.add("cinderella"); discSet.add("strawpig"); discSet.add("clock_knight"); discSet.add("stepmother_boss"); }
      if (cleared.includes(4)) { discSet.add("sleepingbeauty"); discSet.add("pillow_golem"); discSet.add("witch_subboss"); }
      if (saved.redhoodState === "mk2" || cleared.includes(7)) { discSet.add("redhood_mk2"); }

      const inferredProgress = Boolean(
        saved.hasProgress
        || cleared.length > 0
        || (saved.gold || 0) > 0
        || (saved.currentStageId || 1) > 1
        || roster.length > 2
        || saved.redhoodState === "injured"
        || saved.redhoodState === "mk2"
      );

      this.data = {
        gold: typeof saved.gold === "number" ? Math.max(0, saved.gold) : 0,
        currentStageId: typeof saved.currentStageId === "number" ? saved.currentStageId : defaultNext,
        lastStageId: typeof saved.lastStageId === "number" ? saved.lastStageId : (typeof saved.currentStageId === "number" ? saved.currentStageId : defaultNext),
        lastScene: saved.lastScene === "intermission" ? "intermission" : "stage",
        hasProgress: inferredProgress,
        clearedStages: cleared,
        redhoodState: saved.redhoodState || (cleared.includes(7) ? "mk2" : "mk1"),
        roster,
        discovered: Array.from(discSet),
        upgrades: {},
        pilots: {}
      };
      for (const id of this.data.roster) {
        const oldUp = (saved.upgrades && saved.upgrades[id]) || {};
        this.data.upgrades[id] = {
          hp: oldUp.hp || 0,
          armor: oldUp.armor || 0,
          accuracy: oldUp.accuracy || 0,
          mobility: typeof oldUp.mobility === "number" ? oldUp.mobility : (oldUp.evasion || 0),
          weapon: oldUp.weapon || 0
        };

        const defP = this.buildDefaultPilotState(id);
        const oldP = saved.pilots && saved.pilots[id];
        if (oldP && oldP.stats) {
          this.data.pilots[id] = {
            level: oldP.level || defP.level,
            exp: oldP.exp || 0,
            maxSp: oldP.maxSp || defP.maxSp,
            stats: { ...defP.stats, ...oldP.stats }
          };
        } else {
          this.data.pilots[id] = defP;
        }
      }
    } else {
      this.data = base;
    }

    this.save();
    return this.data;
  },

  hasSavedGame() {
    if (!this.data) this.load();
    return !!this.data.hasProgress;
  },

  recordLastPlayed(stageId, scene = "stage") {
    if (!this.data) this.load();
    this.data.hasProgress = true;
    if (typeof stageId === "number" && stageId >= 1) {
      this.data.lastStageId = stageId;
    }
    this.data.lastScene = scene === "intermission" ? "intermission" : "stage";
    this.save();
  },

  getContinueSummary() {
    if (!this.data) this.load();
    const sid = this.data.lastStageId || this.data.currentStageId || 1;
    const st = (window.SFTW.Stages && window.SFTW.Stages[sid]) || null;
    return {
      stageId: sid,
      stageTitle: st ? st.shortTitle : `第 ${sid} 話`,
      scene: this.data.lastScene || "stage",
      gold: this.data.gold || 0,
      clearedCount: (this.data.clearedStages || []).length,
      rosterCount: (this.data.roster || []).length
    };
  },

  /**
   * 開始新遊戲：重置關卡進度、資金、隊伍、改造與駕駛員等級（保留圖鑑收集紀錄）
   */
  resetNewGame() {
    const prevDiscovered = (this.data && Array.isArray(this.data.discovered)) ? this.data.discovered.slice() : [];
    const fresh = this.defaultData();
    const discSet = new Set(fresh.discovered);
    for (const cid of prevDiscovered) discSet.add(cid);
    fresh.discovered = Array.from(discSet);
    fresh.hasProgress = true;
    fresh.lastStageId = 1;
    fresh.lastScene = "stage";
    this.data = fresh;
    this.save();
    return this.data;
  },

  save() {
    if (!this.data) return;
    window.SFTW.StorageAdapter.save("campaign_v4", this.data);
  },

  /**
   * 登錄遭遇過的敵我機體與駕駛員至圖鑑
   */
  discoverUnit(templateId) {
    if (!this.data) this.load();
    const tpl = window.SFTW.UnitTemplates[templateId];
    const cid = tpl ? (tpl.codexId || tpl.templateId) : templateId;
    if (!cid) return;
    if (!this.data.discovered.includes(cid)) {
      this.data.discovered.push(cid);
      this.save();
    }
  },

  isDiscovered(codexId) {
    if (!this.data) this.load();
    return this.data.discovered.includes(codexId);
  },

  getCodexProgress() {
    if (!this.data) this.load();
    const all = window.SFTW.CodexIds || [];
    const found = all.filter(id => this.data.discovered.includes(id)).length;
    const total = all.length || 1;
    return {
      found,
      total,
      percent: Math.round((found / total) * 100)
    };
  },

  unlockUnit(templateId) {
    if (!this.data) this.load();
    if (!window.SFTW.UnitTemplates[templateId]) return;
    this.discoverUnit(templateId);
    if (!this.data.roster.includes(templateId)) {
      this.data.roster.push(templateId);
    }
    if (!this.data.upgrades[templateId]) {
      this.data.upgrades[templateId] = { hp: 0, armor: 0, accuracy: 0, mobility: 0, weapon: 0 };
    }
    if (!this.data.pilots[templateId]) {
      this.data.pilots[templateId] = this.buildDefaultPilotState(templateId);
    }
    this.save();
  },

  getGold() {
    if (!this.data) this.load();
    return this.data.gold;
  },

  addGold(amount) {
    if (!this.data) this.load();
    this.data.gold = Math.max(0, this.data.gold + amount);
    this.save();
    return this.data.gold;
  },

  isRedhoodInjured() {
    if (!this.data) this.load();
    return this.data.redhoodState === "injured";
  },

  isRedhoodMk2() {
    if (!this.data) this.load();
    return this.data.redhoodState === "mk2";
  },

  setRedhoodState(state) {
    if (!this.data) this.load();
    this.data.redhoodState = state;
    if (state === "mk2") {
      this.discoverUnit("redhood_mk2");
    }
    this.save();
  },

  markStageCleared(stageId) {
    if (!this.data) this.load();
    if (!this.data.clearedStages.includes(stageId)) {
      this.data.clearedStages.push(stageId);
    }
    if (stageId < 7 && this.data.currentStageId <= stageId) {
      this.data.currentStageId = stageId + 1;
    }
    this.save();
  },

  getUnitUpgrades(templateId) {
    if (!this.data) this.load();
    if (!this.data.upgrades[templateId]) {
      this.data.upgrades[templateId] = { hp: 0, armor: 0, accuracy: 0, mobility: 0, weapon: 0 };
    }
    if (typeof this.data.upgrades[templateId].weapon !== "number") {
      this.data.upgrades[templateId].weapon = 0;
    }
    return this.data.upgrades[templateId];
  },

  getPilotProgress(templateId) {
    if (!this.data) this.load();
    const tpl = window.SFTW.UnitTemplates[templateId];
    if (!tpl || tpl.faction !== "player") {
      return this.buildDefaultPilotState(templateId);
    }
    if (!this.data.pilots[templateId]) {
      this.data.pilots[templateId] = this.buildDefaultPilotState(templateId);
    }
    return this.data.pilots[templateId];
  },

  /**
   * 計算機體套用改造＋武器改造後的數值，以及駕駛員目前等級與六維屬性
   * （小紅帽換乘二號機時自動以 redhood_mk2 為基礎數值並 100% 繼承 upgrades.redhood 與 pilots.redhood！）
   */
  getEffectiveStats(templateId, forceTemplateKey = null) {
    const tpl = window.SFTW.getActiveTemplate
      ? window.SFTW.getActiveTemplate(templateId, forceTemplateKey)
      : window.SFTW.UnitTemplates[templateId];
    if (!tpl) return null;
    const isPlayer = tpl.faction === "player";
    const keyId = tpl.templateId || templateId;
    const up = isPlayer
      ? this.getUnitUpgrades(keyId)
      : { hp: 0, armor: 0, accuracy: 0, mobility: 0, weapon: 0 };
    const pilot = this.getPilotProgress(keyId);

    const cfg = window.SFTW.UpgradeConfig;
    const stepOf = (k) => cfg.stats.find(s => s.key === k).step;
    const weaponLv = up.weapon || 0;

    return {
      maxHp: tpl.maxHp + up.hp * stepOf("hp"),
      armor: tpl.armor + up.armor * stepOf("armor"),
      mechAccuracy: tpl.mechAccuracy + up.accuracy * stepOf("accuracy"),
      mobility: tpl.mobility + up.mobility * stepOf("mobility"),
      move: tpl.move,
      maxSp: pilot.maxSp,
      level: pilot.level,
      exp: pilot.exp,
      weaponLevel: weaponLv,
      weaponBonus: weaponLv * cfg.weaponStep,
      pilotStats: { ...pilot.stats },
      upgrades: { ...up }
    };
  },

  addPilotExp(templateId, expGained) {
    if (!this.data) this.load();
    const tpl = window.SFTW.UnitTemplates[templateId];
    if (!tpl || tpl.faction !== "player" || expGained <= 0) return null;

    const p = this.getPilotProgress(templateId);
    const oldLevel = p.level;
    p.exp += expGained;

    const statGains = { melee: 0, shooting: 0, evasion: 0, accuracy: 0, defense: 0, skill: 0 };
    let levelsGained = 0;

    while (p.exp >= window.SFTW.EXP_PER_LEVEL) {
      p.exp -= window.SFTW.EXP_PER_LEVEL;
      p.level += 1;
      p.maxSp += 3;
      levelsGained += 1;

      const growth = tpl.growth || { melee: 3, shooting: 3, evasion: 3, accuracy: 3, defense: 3, skill: 3 };
      for (const key of Object.keys(statGains)) {
        const before = p.stats[key] || 100;
        const next = Math.min(window.SFTW.MAX_PILOT_STAT, before + (growth[key] || 2));
        statGains[key] += (next - before);
        p.stats[key] = next;
      }
    }

    this.save();
    return {
      expGained,
      leveledUp: levelsGained > 0,
      oldLevel,
      newLevel: p.level,
      currentExp: p.exp,
      expToNext: window.SFTW.EXP_PER_LEVEL,
      maxSp: p.maxSp,
      stats: { ...p.stats },
      statGains
    };
  },

  getNextUpgradeCost(currentLevel, isWeapon = false) {
    const cfg = window.SFTW.UpgradeConfig;
    if (currentLevel >= cfg.maxLevel) return null;
    return isWeapon ? cfg.weaponCosts[currentLevel] : cfg.costs[currentLevel];
  },

  purchaseUpgrade(templateId, statKey) {
    if (!this.data) this.load();
    const up = this.getUnitUpgrades(templateId);
    const isWeapon = statKey === "weapon";
    const lv = up[statKey] || 0;
    const cost = this.getNextUpgradeCost(lv, isWeapon);
    if (cost === null) return { ok: false, reason: "已達最高 5 改上限！" };
    if (this.data.gold < cost) return { ok: false, reason: "資金不足！" };

    this.data.gold -= cost;
    up[statKey] = lv + 1;
    this.save();
    return { ok: true, newLevel: up[statKey], cost, remainingGold: this.data.gold };
  }
};
