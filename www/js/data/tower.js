/**
 * 🗼 《外婆的試煉塔（二周目通關解鎖・完全體無限波肉鴿模式）》（v7.0）
 * ------------------------------------------------------------
 * 核心規範（嚴格隔離主線，絕不影響 sftw_campaign_v4）：
 * 1. 獨立存檔鍵：sftw_tower_save_v1（永久紀錄最高波數、紀錄陣容，支援波間自動存檔＋戰場手動儲存）。
 * 2. 專屬沙盒整備室：
 *    - 全 16 位我方主角解鎖（含外婆、小紅帽二號機）
 *    - 全機體與武器 15 改神匠滿改（75/75）、Lv.30 滿等、六維統一 400、全員 50 殺 ACE
 *    - 自選 6 選 1 全改 BONUS（整備室可自由調整）、全 24 種強化零件各 2 件、外婆工廠 12/12 全開
 *    - 贈送 30,000 PP 專用於配置 6 格後天（共通）技能（整備室不開放拿 PP 預先灌破 400，破 400 統一靠塔內 BUFF！）
 * 3. 8 機出擊＆波間不自動回血／回 SP／不自動復活（陣亡可透過稀有復活 BUFF 卡復活 1 名回 50% HP/SP）。
 * 4. 採用第 26 話 17×17 極寒雪夜戰場：第 1～10 波 1 王、第 11～20 波 2 王、第 21 波起 3 王，搭 3～5 隻精銳護衛兵；
 *    敵軍刷新於地圖偏中央（y = 5～8），縮短移動空轉回合。
 * 5. 動態狂暴倒數防拖回合：1 王 8 回合 ／ 2 王 10 回合 ／ 3 王 12 回合；超時敵全體【💢 超時狂暴：攻擊逐回 +15%】。
 * 6. 16 張肉鴿 BUFF 三選一（屬性提升類權重略高，嚴格上限防呆、滿額自動移出卡池）。
 */
window.SFTW = window.SFTW || {};

window.SFTW.TOWER_STORAGE_KEY = "tower_save_v1";
window.SFTW.TOWER_MAX_DEPLOY = 8;
window.SFTW.TOWER_INIT_PP = 30000;

window.SFTW.TowerBossPool = [
  "wolf_boss",
  "stepmother_boss",
  "witch_subboss",
  "evilqueen",
  "seawitch_boss",
  "cloud_giant",
  "candy_witch",
  "bluebeard_boss",
  "icequeen_boss",
  "dragon_boss",
  "headless_boss",
  "hook_boss",
  "dark_fortress_boss",
  "grandma_boss",
  "matchgirl_p1"
];

window.SFTW.TowerGruntPool = [
  "wolf_grunt",
  "wolf_demolisher",
  "clock_knight",
  "pillow_golem",
  "apple_drone"
];

/**
 * 🃏 16 張肉鴿 BUFF 卡池（屬性破限類權重 16 略高於其他類型）
 */
window.SFTW.TowerBuffCatalog = {
  // ===== 🔥 火力＆屬性破限流（權重較高：16） =====
  atk_stats_35: {
    id: "atk_stats_35",
    category: "offense",
    categoryLabel: "🔥 火力破限",
    icon: "⚔️",
    name: "紅蓮極限鍛造",
    weight: 16,
    maxStacks: 999,
    shortDesc: "全隊格鬥／射擊 +35（突破 400 上限）",
    desc: "全體出擊駕駛員的格鬥與射擊屬性永久 +35（可突破 400 上限，無疊加上限）。"
  },
  hit_eva_25: {
    id: "hit_eva_25",
    category: "offense",
    categoryLabel: "🔥 火力破限",
    icon: "🎯",
    name: "超感應神經 синх",
    weight: 16,
    maxStacks: 999,
    shortDesc: "全隊命中／迴避 +25（突破 400 上限）",
    desc: "全體出擊駕駛員的命中與迴避屬性永久 +25（可突破 400 上限，無疊加上限）。"
  },
  def_stat_25: {
    id: "def_stat_25",
    category: "offense",
    categoryLabel: "🔥 火力破限",
    icon: "🧱",
    name: "神匠鋼筋硬化",
    weight: 16,
    maxStacks: 999,
    shortDesc: "全隊防禦 +25（突破 400 上限）",
    desc: "全體出擊駕駛員的防禦屬性永久 +25（可突破 400 上限，強化減傷與裝甲連動，無疊加上限）。"
  },
  wpn_power_300: {
    id: "wpn_power_300",
    category: "offense",
    categoryLabel: "🔥 火力破限",
    icon: "💥",
    name: "糖分反應爐超載",
    weight: 15,
    maxStacks: 999,
    shortDesc: "全武裝威力 +300",
    desc: "我方全體機體的所有武裝基礎威力永久 +300（無疊加上限）。"
  },
  crit_mult_20: {
    id: "crit_mult_20",
    category: "offense",
    categoryLabel: "🔥 火力破限",
    icon: "⚡",
    name: "致命星火增幅",
    weight: 14,
    maxStacks: 999,
    shortDesc: "全隊爆擊倍率 +0.20×",
    desc: "我方全體機體觸發爆擊時的傷害倍率永久 +0.20×（無疊加上限）。"
  },
  armor_pierce_15: {
    id: "armor_pierce_15",
    category: "offense",
    categoryLabel: "🔥 火力破限",
    icon: "🗡️",
    name: "破甲貫穿彈頭",
    weight: 13,
    maxStacks: 4,
    shortDesc: "攻擊無視敵方裝甲 +15%（上限 4 次）",
    desc: "我方全體機體攻擊時額外無視敵方 15% 裝甲值（最多疊加 4 次＝60%，滿額移出卡池）。"
  },

  // ===== 🛡️ 鋼鐵續航流 =====
  turn_hp_regen_8: {
    id: "turn_hp_regen_8",
    category: "sustain",
    categoryLabel: "🛡️ 鋼鐵續航",
    icon: "💚",
    name: "百年紅豆湯溫補",
    weight: 10,
    maxStacks: 4,
    shortDesc: "每回合開始全隊回最大 HP +8%（上限 4 次）",
    desc: "每回合我方階段開始時，存活機體額外回復最大 HP 的 8%（最多疊加 4 次＝+32%/回，滿額移出卡池）。"
  },
  dmg_reduce_10: {
    id: "dmg_reduce_10",
    category: "sustain",
    categoryLabel: "🛡️ 鋼鐵續航",
    icon: "🛡️",
    name: "童話奇蹟力場",
    weight: 10,
    maxStacks: 5,
    shortDesc: "全隊最終受傷 ×0.9（上限 5 次≈-41%）",
    desc: "我方全體所受最終傷害乘以 0.9（乘法遞減防無敵，最多疊加 5 次約減傷 41%，滿額移出卡池）。"
  },
  instant_heal_50: {
    id: "instant_heal_50",
    category: "sustain",
    categoryLabel: "🛡️ 鋼鐵續航",
    icon: "🍲",
    name: "熱騰騰大鍋救急",
    weight: 10,
    maxStacks: 999,
    instant: true,
    shortDesc: "立即回復全體存活機體 50% HP 與 50% SP",
    desc: "一次性即時補給！立刻為目前所有存活我方機體回復 50% 最大 HP 與 50% 最大 SP。"
  },
  revive_ally_50: {
    id: "revive_ally_50",
    category: "sustain",
    categoryLabel: "🛡️ 稀有復活",
    icon: "🕊️",
    name: "外婆的奇蹟復活湯",
    weight: 13,
    maxStacks: 999,
    instant: true,
    requireDeadAlly: true,
    tier: "rare",
    shortDesc: "復活 1 名陣亡機體並回復 50% HP／SP",
    desc: "僅於隊伍存在陣亡機體時出現！隨機復活 1 名已陣亡的出擊機體重返戰場，並恢復 50% HP 與 50% SP。"
  },

  // ===== ⚡ 精神爆發流 =====
  max_sp_25: {
    id: "max_sp_25",
    category: "spirit",
    categoryLabel: "⚡ 精神爆發",
    icon: "🔮",
    name: "精神力限界突破",
    weight: 11,
    maxStacks: 999,
    shortDesc: "全隊最大 SP +25（並立即回復 +25 SP）",
    desc: "全體存活機體的最大 SP 永久 +25（突破原本上限），且立即回復 +25 SP（無疊加上限）。"
  },
  turn_sp_regen_5: {
    id: "turn_sp_regen_5",
    category: "spirit",
    categoryLabel: "⚡ 精神爆發",
    icon: "✨",
    name: "星光茶會湧泉",
    weight: 11,
    maxStacks: 999,
    shortDesc: "每回合開始全隊回復 +5 SP",
    desc: "每回合我方階段開始時，全體存活機體額外回復 +5 SP（無疊加上限）。"
  },
  spirit_cost_15: {
    id: "spirit_cost_15",
    category: "spirit",
    categoryLabel: "⚡ 精神爆發",
    icon: "💠",
    name: "超頻精神迴路",
    weight: 10,
    maxStacks: 3,
    shortDesc: "全精神力 SP 消耗 -15%（上限 3 次，保底 5 SP）",
    desc: "我方全體施放所有精神力時 SP 消耗降低 15%（最多 3 次＝-45%，單次消耗最低保底 5 SP）。"
  },

  // ===== 💨 戰術奇技流 =====
  move_plus_1: {
    id: "move_plus_1",
    category: "tactical",
    categoryLabel: "💨 戰術奇技",
    icon: "🚀",
    name: "極寒推進器擴張",
    weight: 9,
    maxStacks: 3,
    shortDesc: "全隊移動力 +1（上限 3 次）",
    desc: "我方全體出擊機體移動力永久 +1 格（最多疊加 3 次，滿額移出卡池）。"
  },
  range_plus_1: {
    id: "range_plus_1",
    category: "tactical",
    categoryLabel: "💨 戰術奇技",
    icon: "🔭",
    name: "全領域射程擴增",
    weight: 9,
    maxStacks: 3,
    shortDesc: "全武裝最大射程 +1（上限 3 次）",
    desc: "我方全體機體的所有武裝最大射程永久 +1 格（最多疊加 3 次，滿額移出卡池）。"
  },
  kill_extra_action: {
    id: "kill_extra_action",
    category: "tactical",
    categoryLabel: "🟡 傳說神卡",
    icon: "👑",
    name: "王牌連斬・再動突擊",
    weight: 7,
    maxStacks: 1,
    tier: "legendary",
    shortDesc: "擊破敵機後立即再行動 1 次（每機每回 1 次・限拿 1 次）",
    desc: "【傳說級神卡】我方機體在主動攻擊階段擊破敵機時，立即重置行動狀態可再行動 1 次（每機每回合限觸發 1 次，全場限拿 1 次）！"
  }
};

// 修正 hit_eva_25 名稱避免外文殘留
window.SFTW.TowerBuffCatalog.hit_eva_25.name = "超感應神經同步";
window.SFTW.TowerBuffOrder = Object.keys(window.SFTW.TowerBuffCatalog);

window.SFTW.Tower = {
  saveData: null,

  /**
   * 建立全新完全體試煉塔沙盒資料（供 Campaign 沙盒載入，絕不寫入主線）
   */
  buildFreshSandboxData() {
    const roster = [
      "redhood", "pinocchio", "brickpig", "scarecrow", "tinman", "lion",
      "cinderella", "strawpig", "sleepingbeauty", "woodpig", "snowwhite",
      "alice", "mermaid", "hansel", "gretel", "grandma_ally"
    ];
    const upgrades = {};
    const pilots = {};
    const upgradeKeys = new Set();
    for (const id of roster) {
      const upKey = (id === "gretel") ? "hansel" : id;
      upgradeKeys.add(upKey);
      const tpl = (id === "redhood" && window.SFTW.UnitTemplates.redhood_mk2)
        ? window.SFTW.UnitTemplates.redhood_mk2
        : window.SFTW.UnitTemplates[id];
      const maxLv = window.SFTW.MAX_PILOT_LEVEL || 30;
      const baseSp = tpl ? (tpl.maxSp || 70) : 70;
      const lvSp = Math.min(200, baseSp + Math.max(0, maxLv - (tpl ? (tpl.level || 1) : 1)) * 3);
      pilots[id] = {
        level: maxLv,
        exp: 0,
        kills: 50,
        maxSp: lvSp,
        stats: { melee: 400, shooting: 400, evasion: 400, accuracy: 400, defense: 400, skill: 400 },
        ppStatBonus: { melee: 0, shooting: 0, evasion: 0, accuracy: 0, defense: 0, skill: 0 }
      };
    }
    for (const k of upgradeKeys) {
      upgrades[k] = { hp: 15, armor: 15, accuracy: 15, mobility: 15, weapon: 15 };
    }
    const partsInventory = {};
    const allParts = window.SFTW.PartsOrder || Object.keys(window.SFTW.PartsCatalog || {});
    for (const pid of allParts) {
      partsInventory[pid] = 2;
    }
    // 預設每台先給予合理 6 選 1 全改 BONUS，玩家在整備室仍可隨時免費更換！
    const defaultBonuses = {};
    for (const k of upgradeKeys) {
      defaultBonuses[k] = null;
    }

    return {
      isTowerSandbox: true,
      gold: 0,
      pp: window.SFTW.TOWER_INIT_PP || 30000,
      runGoldAvailable: 0,
      runPpAvailable: window.SFTW.TOWER_INIT_PP || 30000,
      pilotCommonSkills: {},
      factoryChoices: {
        1: ["A", "B", "C"],
        2: ["A", "B", "C"],
        3: ["A", "B", "C"],
        4: ["A", "B", "C"]
      },
      partsInventory,
      equippedParts: {},
      playthroughCount: 3,
      everClearedCampaign: true,
      firstClearRoute: "A",
      trueEndingCleared: true,
      grandmaAllyUnlocked: true,
      lastClearPartsSnapshot: {},
      selectedRoute: "A",
      currentStageId: 26,
      lastStageId: 26,
      lastScene: "intermission",
      lastSortieSelection: null,
      battleSnapshot: null,
      lastSavedAt: null,
      hasProgress: true,
      clearedStages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "11A", "12A", "13A", "14A", 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26],
      everClearedStages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "11A", "12A", "13A", "14A", "11B", "12B", "13B", "14B", 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26],
      runStageTurns: {},
      redhoodState: "mk2",
      roster,
      discovered: (window.SFTW.CodexIds || roster).slice(),
      upgrades,
      fullBonuses: defaultBonuses,
      pilots,
      achievements: [],
      achStats: {
        totalGoldEarned: 0,
        totalPpEarned: 30000,
        maxSingleDamage: 0,
        maxUpgradeSlots: 75,
        maxPilotKills: 50,
        maxFactoryGrades: 12,
        unlockedFactoryOptions: ["1A","1B","1C","2A","2B","2C","3A","3B","3C","4A","4B","4C"],
        fullUpgradedUnits: Array.from(upgradeKeys),
        acePilots: roster.slice(),
        bestClearTurns: 0,
        triggeredBattleDialogueKeys: [],
        totalEvades: 0,
        totalPlaySeconds: 0,
        totalRepairs: 0,
        totalTransforms: 0,
        persuadedStrawpig: true
      }
    };
  },

  defaultSaveData() {
    return {
      bestWave: 0,
      bestSquad: [],
      bestBuffCount: 0,
      totalRuns: 0,
      lastDeployIds: ["redhood", "grandma_ally", "sleepingbeauty", "cinderella", "brickpig", "snowwhite", "pinocchio", "mermaid"],
      prepSandbox: this.buildFreshSandboxData(),
      activeRun: null
    };
  },

  load() {
    const raw = window.SFTW.StorageAdapter ? window.SFTW.StorageAdapter.load(window.SFTW.TOWER_STORAGE_KEY, null) : null;
    if (!raw || typeof raw !== "object") {
      this.saveData = this.defaultSaveData();
      return this.saveData;
    }
    const base = this.defaultSaveData();
    this.saveData = {
      bestWave: Math.max(0, Math.floor(Number(raw.bestWave) || 0)),
      bestSquad: Array.isArray(raw.bestSquad) ? raw.bestSquad.slice() : [],
      bestBuffCount: Math.max(0, Math.floor(Number(raw.bestBuffCount) || 0)),
      totalRuns: Math.max(0, Math.floor(Number(raw.totalRuns) || 0)),
      lastDeployIds: Array.isArray(raw.lastDeployIds) && raw.lastDeployIds.length > 0 ? raw.lastDeployIds.slice(0, 8) : base.lastDeployIds,
      prepSandbox: (raw.prepSandbox && typeof raw.prepSandbox === "object" && raw.prepSandbox.isTowerSandbox)
        ? raw.prepSandbox
        : base.prepSandbox,
      activeRun: (raw.activeRun && typeof raw.activeRun === "object" && raw.activeRun.wave >= 1) ? raw.activeRun : null
    };
    // 確保沙盒中所有 24 種零件都存在（未來若有新增零件能自動補齊）
    const freshInv = base.prepSandbox.partsInventory;
    if (!this.saveData.prepSandbox.partsInventory) this.saveData.prepSandbox.partsInventory = { ...freshInv };
    return this.saveData;
  },

  save() {
    if (!this.saveData) this.load();
    if (window.SFTW.StorageAdapter) {
      window.SFTW.StorageAdapter.save(window.SFTW.TOWER_STORAGE_KEY, this.saveData);
    }
  },

  resetPrepSandbox() {
    if (!this.saveData) this.load();
    this.saveData.prepSandbox = this.buildFreshSandboxData();
    this.save();
    return this.saveData.prepSandbox;
  },

  /**
   * 檢查是否已解鎖《外婆的試煉塔》：必須「第二周目正式結束」後才解鎖！
   * 判定條件（嚴格排除剛進二周目第 1～25 話的進行中狀態）：
   * 1. 已通關二周目真結局第 26 話（trueEndingCleared 或 everClearedStages 包含 26）
   * 2. 或明確標記 secondPlaythroughCleared === true（曾完整通關第二周目）
   * 3. 或目前已進入第 3 周目以上（playthroughCount >= 3，代表第二周目已結束）
   */
  isUnlocked() {
    const C = window.SFTW.Campaign;
    if (!C) return false;
    const data = (C._inTowerMode && C._mainBackupData) ? C._mainBackupData : C.data;
    if (!data) return false;
    if (data.trueEndingCleared || data.secondPlaythroughCleared) return true;
    const everCleared = Array.isArray(data.everClearedStages) ? data.everClearedStages : [];
    if (everCleared.some(c => Number(c) === 26 || String(c) === "26")) return true;
    if ((data.playthroughCount || 1) >= 3) return true;
    return false;
  },

  hasActiveRun() {
    if (!this.saveData) this.load();
    return !!(this.saveData.activeRun && this.saveData.activeRun.wave >= 1);
  },

  getActiveRun() {
    if (!this.saveData) this.load();
    return this.saveData.activeRun || null;
  },

  clearActiveRun() {
    if (!this.saveData) this.load();
    this.saveData.activeRun = null;
    this.save();
  },

  /**
   * 更新歷史最高波數紀錄
   */
  recordWaveCleared(clearedWave, deployedIds = [], buffsMap = {}) {
    if (!this.saveData) this.load();
    const w = Math.max(0, Math.floor(Number(clearedWave) || 0));
    let isNewRecord = false;
    if (w > (this.saveData.bestWave || 0)) {
      this.saveData.bestWave = w;
      this.saveData.bestSquad = Array.isArray(deployedIds) ? deployedIds.slice() : [];
      this.saveData.bestBuffCount = Object.values(buffsMap || {}).reduce((a, b) => a + (Number(b) || 0), 0);
      isNewRecord = true;
    }
    this.save();
    return { bestWave: this.saveData.bestWave, isNewRecord };
  },

  /**
   * 彙整目前已獲得之所有肉鴿 BUFF 數值
   */
  aggregateBuffs(buffsMap) {
    const b = buffsMap || {};
    const cnt = (id) => Math.max(0, Math.floor(Number(b[id]) || 0));
    const dmgReduceStacks = Math.min(5, cnt("dmg_reduce_10"));
    const spiritCostStacks = Math.min(3, cnt("spirit_cost_15"));
    const armorPierceStacks = Math.min(4, cnt("armor_pierce_15"));
    const hpRegenStacks = Math.min(4, cnt("turn_hp_regen_8"));
    const moveStacks = Math.min(3, cnt("move_plus_1"));
    const rangeStacks = Math.min(3, cnt("range_plus_1"));
    const extraActionStacks = Math.min(1, cnt("kill_extra_action"));

    return {
      atkStatBonus: cnt("atk_stats_35") * 35,
      hitEvaBonus: cnt("hit_eva_25") * 25,
      defStatBonus: cnt("def_stat_25") * 25,
      weaponPowerBonus: cnt("wpn_power_300") * 300,
      critMultBonus: Math.round(cnt("crit_mult_20") * 0.20 * 100) / 100,
      armorPiercePct: Math.round(armorPierceStacks * 0.15 * 100) / 100,
      turnHpRegenPct: Math.round(hpRegenStacks * 0.08 * 100) / 100,
      damageTakenMult: Math.pow(0.9, dmgReduceStacks),
      maxSpBonus: cnt("max_sp_25") * 25,
      turnSpRegen: cnt("turn_sp_regen_5") * 5,
      spiritCostReductionPct: Math.round(spiritCostStacks * 0.15 * 100) / 100,
      moveBonus: moveStacks,
      rangeBonus: rangeStacks,
      killExtraAction: extraActionStacks > 0,
      totalBuffStacks: Object.values(b).reduce((acc, v) => acc + Math.max(0, Math.floor(Number(v) || 0)), 0)
    };
  },

  /**
   * 依權重與上限防呆規則抽出 3 張不重複的 BUFF 卡
   */
  drawThreeBuffCards(buffsMap = {}, deadAllyCount = 0) {
    const b = buffsMap || {};
    const eligible = [];
    for (const id of window.SFTW.TowerBuffOrder) {
      const card = window.SFTW.TowerBuffCatalog[id];
      if (!card) continue;
      const cur = Math.max(0, Math.floor(Number(b[id]) || 0));
      if (card.maxStacks && cur >= card.maxStacks) continue;
      if (card.requireDeadAlly && deadAllyCount <= 0) continue;
      eligible.push({ card, weight: card.weight || 10, curStacks: cur });
    }
    const picked = [];
    const pool = eligible.slice();
    while (picked.length < 3 && pool.length > 0) {
      const totalW = pool.reduce((s, x) => s + x.weight, 0);
      let r = Math.random() * totalW;
      let idx = 0;
      for (let i = 0; i < pool.length; i++) {
        r -= pool[i].weight;
        if (r <= 0) { idx = i; break; }
      }
      picked.push(pool[idx]);
      pool.splice(idx, 1);
    }
    return picked;
  },

  /**
   * 計算指定波次的 BOSS 數、狂暴倒數門檻與敵軍破限成長倍率（v7.2：對標 Lv.30 完全體高壓開局＋單軸線性成長防斷崖）
   */
  getWaveConfig(waveNum) {
    const wave = Math.max(1, Math.floor(Number(waveNum) || 1));
    const bossCount = wave <= 10 ? 1 : (wave <= 20 ? 2 : 3);
    const enrageLimit = bossCount === 1 ? 8 : (bossCount === 2 ? 10 : 12);
    const gruntCount = wave <= 5 ? 3 : (wave <= 15 ? 4 : 5);
    const d = wave - 1;
    const hpMult = 1 + d * 0.12 + Math.pow(d, 1.15) * 0.012;
    const atkMult = 1 + d * 0.045;
    const defMult = 1 + d * 0.02;
    const accEvaMult = 1 + d * 0.015;
    const enemyLevel = 30 + d * 2;
    return { wave, bossCount, enrageLimit, gruntCount, hpMult, atkMult, defMult, accEvaMult, defAccMult: defMult, enemyLevel };
  },

  /**
   * 動態生成第 W 波試煉塔關卡物件（採用第 26 話 17×17 極寒雪夜地圖、敵軍刷新於偏中央 y=5~8、BOSS 防連莊！）
   */
  buildWaveStage(waveNum, allyIds = [], excludeBossIds = null) {
    const cfg = this.getWaveConfig(waveNum);
    const st26 = window.SFTW.Stage26;
    const mapData = st26 ? st26.map.map(row => row.slice()) : [];
    const allySlots = [
      { x: 8, y: 13 }, { x: 7, y: 13 }, { x: 9, y: 13 }, { x: 6, y: 13 },
      { x: 10, y: 13 }, { x: 8, y: 14 }, { x: 7, y: 14 }, { x: 9, y: 14 }
    ];
    const bossSlots = [
      { x: 8, y: 5 }, { x: 5, y: 6 }, { x: 11, y: 6 }
    ];
    const gruntSlots = [
      { x: 6, y: 7 }, { x: 10, y: 7 }, { x: 8, y: 8 }, { x: 4, y: 8 }, { x: 12, y: 8 }
    ];

    // 隨機抽選不重複 BOSS（防連莊：優先排除上一波剛登場過的 BOSS！）
    const lastExclude = Array.isArray(excludeBossIds)
      ? excludeBossIds
      : (cfg.wave > 1 && Array.isArray(this._lastWaveBossIds) ? this._lastWaveBossIds : []);
    const excludeSet = new Set(lastExclude);
    let bossPool = window.SFTW.TowerBossPool.filter(id => !excludeSet.has(id));
    if (bossPool.length < cfg.bossCount) {
      bossPool = window.SFTW.TowerBossPool.slice();
    }
    const chosenBosses = [];
    for (let i = 0; i < cfg.bossCount && bossPool.length > 0; i++) {
      const idx = Math.floor(Math.random() * bossPool.length);
      chosenBosses.push(bossPool.splice(idx, 1)[0]);
    }
    this._lastWaveBossIds = chosenBosses.slice();

    const gruntPool = window.SFTW.TowerGruntPool.slice();
    const chosenGrunts = [];
    for (let i = 0; i < cfg.gruntCount; i++) {
      chosenGrunts.push(gruntPool[Math.floor(Math.random() * gruntPool.length)]);
    }

    const initialUnits = [];
    allyIds.slice(0, 8).forEach((tid, idx) => {
      const pos = allySlots[idx] || { x: 5 + idx, y: 14 };
      initialUnits.push({
        id: `tower_ally_${tid}`,
        templateId: tid,
        x: pos.x,
        y: pos.y,
        overrides: tid === "redhood" ? { forceTemplateKey: "redhood_mk2" } : {}
      });
    });

    // 依 Lv.30 完全體對標基準正規化：武器基準固定、由駕駛攻擊屬性單軸線性成長，徹底避免二次方斷崖暴衝！
    const makeEnemyOverrides = (tplId, isBoss) => {
      const tpl = window.SFTW.UnitTemplates[tplId];
      const baseHp = isBoss ? 115000 : 38000;
      const baseArmor = isBoss ? 355 : 280;
      const baseAcc = isBoss ? 195 : 170;
      const baseMob = isBoss ? 165 : 145;
      const baseWpnTarget = isBoss ? 2150 : 1750;
      const tplMaxWpn = (tpl && tpl.weapons && tpl.weapons.length)
        ? Math.max(...tpl.weapons.map(w => w.power || 1000))
        : 1500;
      const wMult = Math.max(0.55, Math.round((baseWpnTarget / Math.max(600, tplMaxWpn)) * 100) / 100);
      const baseAtkPilot = Math.round((isBoss ? 365 : 310) * cfg.atkMult);
      const baseDefPilot = Math.round((isBoss ? 310 : 255) * cfg.defMult);
      const baseAccPilot = Math.round((isBoss ? 355 : 320) * cfg.accEvaMult);
      const baseEvaPilot = Math.round((isBoss ? 310 : 260) * cfg.accEvaMult);
      const baseSkillPilot = Math.round((isBoss ? 310 : 255) * cfg.accEvaMult);

      return {
        isBoss,
        bossTier: isBoss ? "main" : "normal",
        level: cfg.enemyLevel,
        maxHp: Math.round(baseHp * cfg.hpMult),
        armor: Math.round(baseArmor * cfg.defMult),
        mechAccuracy: Math.round(baseAcc * cfg.accEvaMult),
        mobility: Math.round(baseMob * cfg.accEvaMult),
        weaponPowerMult: wMult,
        bounty: 0,
        dropPartId: null,
        retreatHpRatio: 0,
        requirePersuadeCount: 0,
        halfHpTriggerRatio: 0,
        requireFinisherTemplateId: null,
        specialDamageReductionPct: 0,
        wakeUpTurn: 0,
        towerPilotStats: {
          melee: baseAtkPilot,
          shooting: baseAtkPilot,
          defense: baseDefPilot,
          accuracy: baseAccPilot,
          evasion: baseEvaPilot,
          skill: baseSkillPilot
        }
      };
    };

    chosenBosses.forEach((tid, idx) => {
      const pos = bossSlots[idx] || { x: 8, y: 5 };
      const tpl = window.SFTW.UnitTemplates[tid];
      initialUnits.push({
        id: `tower_w${cfg.wave}_boss_${idx + 1}`,
        templateId: tid,
        x: pos.x,
        y: pos.y,
        customName: `${tpl ? tpl.pilotName : tid}（試煉第 ${cfg.wave} 波）`,
        overrides: makeEnemyOverrides(tid, true)
      });
    });

    chosenGrunts.forEach((tid, idx) => {
      const pos = gruntSlots[idx] || { x: 5 + idx, y: 8 };
      const tpl = window.SFTW.UnitTemplates[tid];
      initialUnits.push({
        id: `tower_w${cfg.wave}_grunt_${idx + 1}`,
        templateId: tid,
        x: pos.x,
        y: pos.y,
        customName: `${tpl ? tpl.pilotName : tid}・精銳`,
        overrides: makeEnemyOverrides(tid, false)
      });
    });

    return {
      id: "tower",
      isTowerStage: true,
      towerWave: cfg.wave,
      towerBossCount: cfg.bossCount,
      towerEnrageLimit: cfg.enrageLimit,
      maxDeploy: window.SFTW.TOWER_MAX_DEPLOY || 8,
      forcedUnits: [],
      protectedUnits: [],
      allowRedhoodDefeat: true,
      width: 17,
      height: 17,
      map: mapData,
      title: `🗼 外婆的試煉塔 — 第 ${cfg.wave} 波（${cfg.bossCount} 王＋${cfg.gruntCount} 精銳）`,
      shortTitle: `🗼 試煉塔 第 ${cfg.wave} 波`,
      objectiveText: `勝利條件：殲滅第 ${cfg.wave} 波全數敵軍（⏱️ 狂暴倒數 ${cfg.enrageLimit} 回合，超時敵攻每回 +15%）｜敗北：8 機全滅`,
      allySpawnSlots: allySlots,
      initialUnits,
      reinforcements: [],
      scriptedEvents: [],
      persuasions: [],
      battleDialogues: [],
      prologueDialogue: [],
      victoryDialogue: []
    };
  }
};
