/**
 * 🏭 《外婆的秘密工廠（GRADE 1～4）》與 🧩 《強化零件系統（21 種無免死零件＆全 29 關掉落表）》
 * ------------------------------------------------------------
 * 工廠規則：
 * - 全隊共用 PP 池（擊破敵軍獲得：小兵 +10、小王 +40、大王 +80、第 25 話外婆 P2 +150）
 * - 第 1 周目每個 GRADE 階段 3 選 1（須依序解鎖 GRADE 1 → 2 → 3 → 4）
 * - 二周目（下一輪 NG+）保留已選擇之 GRADE 項目且持續生效，同時繼承累計總 PP 的 20%！
 * - 每多 1 周目，每個 GRADE 階段開放多解鎖 1 個選項（第 2 周目可選 2/3、第 3 周目以上可買滿 3/3 共 12/12 全體生效！）
 *
 * 強化零件規則：
 * - 每台機體擁有 2 個強化零件插槽（整備室自由裝卸；同機不可裝兩顆同名零件）
 * - 糖果兄妹（hansel / gretel）共享插槽；小紅帽一號機→二號機自動繼承
 * - 第 1～5 話僅由 BOSS（大王／小王）掉落基礎零件；第 6～10 話小怪追加基礎零件、11～20 話小怪追加進階零件，加上全 29 關大小王掉落（單輪 A／B 線各 50 件，全 29 關共 61 處）
 * - 通關一輪後開啟二周目時，可挑選最多 2 個強化零件帶入下一輪開局！
 */
window.SFTW = window.SFTW || {};

window.SFTW.MAX_PART_SLOTS = 2;
window.SFTW.NGPLUS_CARRY_PARTS_LIMIT = 2;
window.SFTW.NGPLUS_CARRY_PARTS_MAX = 10;
window.SFTW.NGPLUS_PP_CARRY_RATE = 0.20;
window.SFTW.ZERO_LOSS_PP_BONUS = 50; // 單關零損機通關獎勵 +50 PP

/**
 * 依目標周目次取得「資金＆PP 滾雪球繼承比例」：
 * - 第 2 周目：20%
 * - 第 3 周目：50%
 * - 第 4 周目以上：80%
 */
window.SFTW.getNewGamePlusCarryRate = function getNewGamePlusCarryRate(nextPlaythrough) {
  const pt = Math.max(1, Math.floor(Number(nextPlaythrough) || 1));
  if (pt <= 1) return 0;
  if (pt === 2) return 0.20;
  if (pt === 3) return 0.50;
  return 0.80;
};

/**
 * 依通關周目次取得可攜帶強化零件上限：
 * 1→2周目 2件、2→3周目 4件、3→4周目 6件、4→5周目 8件、5→6周目以上最多 10件
 */
window.SFTW.getNewGamePlusCarryPartsLimit = function getNewGamePlusCarryPartsLimit(prevPlaythrough) {
  const prev = Math.max(1, Math.floor(Number(prevPlaythrough) || 1));
  return Math.min(window.SFTW.NGPLUS_CARRY_PARTS_MAX || 10, prev * 2);
};

window.SFTW.PPConfig = {
  gruntKill: 15,
  subBossKill: 60,
  mainBossKill: 120,
  finalBossP2Kill: 250,
  trueEndP2Kill: 350
};

/**
 * 計算擊破指定敵機應獲得之基礎 PP 點數
 */
window.SFTW.getEnemyKillPP = function getEnemyKillPP(enemy, stageId = null) {
  if (!enemy || enemy.faction !== "enemy") return 0;
  const cfg = window.SFTW.PPConfig;
  const stNum = window.SFTW.getStageOrderNum ? window.SFTW.getStageOrderNum(stageId) : Number(stageId || 0);
  if (stNum === 26 && (enemy.id === "u26_boss_matchgirl_p2" || enemy.templateId === "matchgirl_p2")) {
    return cfg.trueEndP2Kill || 350;
  }
  if (stNum === 25 && (enemy.id === "u25_boss_grandma_p2" || (enemy.isBoss && enemy.statBuff))) {
    return cfg.finalBossP2Kill;
  }
  if (enemy.bossTier === "main") return cfg.mainBossKill;
  if (enemy.bossTier === "sub" || enemy.isBoss) return cfg.subBossKill;
  return cfg.gruntKill;
};

/**
 * 計算擊破敵機最終實得 PP（嚴格採用「加法疊加」：基礎 × (1 + 零件 + 共通技能 + 固有特技 + ACE)）
 */
window.SFTW.getEffectiveKillPP = function getEffectiveKillPP(killerUnit, enemy, stageId = null) {
  const basePP = window.SFTW.getEnemyKillPP(enemy, stageId);
  if (basePP <= 0) return { basePP: 0, finalPP: 0, bonusPct: 0, breakdown: [] };
  let bonusPct = 0;
  const breakdown = [];
  if (killerUnit && killerUnit.faction === "player") {
    const isBossEnemy = !!(enemy && (enemy.isBoss || enemy.bossTier === "sub" || enemy.bossTier === "main"));
    // 1. 強化零件（雙格各自相加）
    const pEff = killerUnit.partEffects || (window.SFTW.aggregatePartsEffects && window.SFTW.aggregatePartsEffects(killerUnit.equippedParts || []));
    if (pEff && pEff.ppBonusPct > 0) {
      bonusPct += pEff.ppBonusPct;
      breakdown.push(`零件+${Math.round(pEff.ppBonusPct * 100)}%`);
    }
    // 2. 固有專屬特技 ＋ PP 共通技能（嚴格加法）
    const sp = window.SFTW.getUnitSkillProfile ? window.SFTW.getUnitSkillProfile(killerUnit) : null;
    if (sp && sp.eff) {
      if (sp.eff.ppBonusPct > 0) {
        bonusPct += sp.eff.ppBonusPct;
        breakdown.push(`技能+${Math.round(sp.eff.ppBonusPct * 100)}%`);
      }
      if (isBossEnemy && sp.eff.bossPpBonusPct > 0) {
        bonusPct += sp.eff.bossPpBonusPct;
        breakdown.push(`宗師討王+${Math.round(sp.eff.bossPpBonusPct * 100)}%`);
      }
    }
    // 3. ACE 王牌技能（嚴格加法）
    const ace = window.SFTW.getActiveAceBonus ? window.SFTW.getActiveAceBonus(killerUnit) : null;
    if (ace && ace.effects && ace.effects.ppBonusPct > 0) {
      bonusPct += ace.effects.ppBonusPct;
      breakdown.push(`ACE+${Math.round(ace.effects.ppBonusPct * 100)}%`);
    }
  }
  const finalPP = Math.round(basePP * (1 + bonusPct));
  return { basePP, finalPP, bonusPct, breakdown };
};

/**
 * 🏭 外婆的秘密工廠 GRADE 1～4 完整規格（每階 3 選 1，二周目保留並生效）
 */
window.SFTW.FactoryGrades = [
  {
    grade: 1,
    title: "GRADE 1・戰果結算分紅",
    cost: 300,
    subtitle: "提升每話通關結算時的額外資金與 PP 轉化效率",
    options: [
      {
        key: "A",
        id: "g1_a",
        icon: "💰",
        name: "紅豆湯營業轉換",
        shortDesc: "過關結算：本關總傷害 ÷ 20 轉化為資金",
        desc: "完成關卡結算時，依照該關卡給予敵方總傷害的 1/20 轉化為額外資金（G）。"
      },
      {
        key: "B",
        id: "g1_b",
        icon: "🧪",
        name: "戰術實戰回報",
        shortDesc: "過關結算：本關總擊墜數 × 10 PP",
        desc: "完成關卡結算時，額外獲得該關卡總擊墜數 × 10 的 PP 點數。"
      },
      {
        key: "C",
        id: "g1_c",
        icon: "⚖️",
        name: "雙軌後勤分紅",
        shortDesc: "過關結算：總傷害 ÷ 40 資金 ＋ 擊墜數 × 5 PP",
        desc: "完成關卡結算時，獲得該關卡給予敵方總傷害的 1/40 轉化為資金，並獲得總擊墜數 × 5 的 PP 點數。"
      }
    ]
  },
  {
    grade: 2,
    title: "GRADE 2・戰場持續支援",
    cost: 800,
    subtitle: "強化全隊每回合續航回復或全體作戰精度",
    options: [
      {
        key: "A",
        id: "g2_a",
        icon: "✨",
        name: "滾燙紅豆湯補給",
        shortDesc: "我方回合開始時，全員回復 +5 SP",
        desc: "每回合我方階段開始時，全體出擊機體自動回復 5 點 SP（不超過最大 SP）。"
      },
      {
        key: "B",
        id: "g2_b",
        icon: "🔧",
        name: "自動補焊系統",
        shortDesc: "我方回合開始時，全機回復 10% 最大 HP",
        desc: "每回合我方階段開始時，全體我方機體自動回復最大 HP 的 10%。"
      },
      {
        key: "C",
        id: "g2_c",
        icon: "🎯",
        name: "戰術雷達同步",
        shortDesc: "我方全體命中率與迴避率 +5%",
        desc: "我方全體機體在戰鬥中命中率 +5%、迴避率 +5%。"
      }
    ]
  },
  {
    grade: 3,
    title: "GRADE 3・精神力極限優化",
    cost: 1400,
    subtitle: "大幅降低主力爆發、賺錢或續戰精神力的 SP 消耗",
    options: [
      {
        key: "A",
        id: "g3_a",
        icon: "🔥",
        name: "熱血迴路超頻",
        shortDesc: "【熱血】【魂】SP 消耗減少 15%",
        desc: "全體我方駕駛員施放【熱血】、【魂】時的 SP 消耗減少 15%（四捨五入）。"
      },
      {
        key: "B",
        id: "g3_b",
        icon: "🍀",
        name: "幸運祝福共振",
        shortDesc: "【幸運】【祝福】SP 消耗減少 25%",
        desc: "全體我方駕駛員施放【幸運】、【祝福】時的 SP 消耗減少 25%（四捨五入）。"
      },
      {
        key: "C",
        id: "g3_c",
        icon: "👁️",
        name: "極簡集中協議",
        shortDesc: "【集中】SP 消耗固定降為 10",
        desc: "全體我方駕駛員施放【集中】時的 SP 消耗直接變成 10 SP。"
      }
    ]
  },
  {
    grade: 4,
    title: "GRADE 4・王牌決戰科技",
    cost: 2500,
    subtitle: "解鎖最終決戰等級的部隊全體質變強化",
    options: [
      {
        key: "A",
        id: "g4_a",
        icon: "⚡",
        name: "爆擊超頻模組",
        shortDesc: "全體爆擊率 +10%、爆擊倍率 +0.05×",
        desc: "我方全體機體攻擊時爆擊率 +10%，且爆擊傷害倍率額外 +0.05×（基準 1.5× → 1.55×）。"
      },
      {
        key: "B",
        id: "g4_b",
        icon: "🛡️",
        name: "複合防禦力場",
        shortDesc: "我方全體所受最終傷害 -5%",
        desc: "我方全體機體受到敵方攻擊時，最終傷害減免 5%。"
      },
      {
        key: "C",
        id: "g4_c",
        icon: "🚀",
        name: "全軍緊急出擊",
        shortDesc: "每關第 1 回合我方全體移動力 +1",
        desc: "每話作戰的第 1 回合（TURN 1），我方全體機體移動力額外 +1 格。"
      }
    ]
  }
];

window.SFTW.getFactoryOptionMeta = function getFactoryOptionMeta(grade, choiceKey) {
  const g = (window.SFTW.FactoryGrades || []).find(item => item.grade === Number(grade));
  if (!g || !choiceKey) return null;
  return g.options.find(o => o.key === String(choiceKey).toUpperCase()) || null;
};

/**
 * 🧩 強化零件圖鑑（共 21 種，全面移除免死／擋死類零件！）
 */
window.SFTW.PartsCatalog = {
  // ===== 🟢 基礎品階（6 種） =====
  granny_thermos: {
    id: "granny_thermos",
    tier: "basic",
    tierLabel: "🟢 基礎",
    icon: "🍵",
    name: "外婆保溫瓶",
    desc: "最大 HP +600",
    effects: { hp: 600 }
  },
  steel_patch: {
    id: "steel_patch",
    tier: "basic",
    tierLabel: "🟢 基礎",
    icon: "🧱",
    name: "耐震鋼筋貼片",
    desc: "裝甲值 +22",
    effects: { armor: 22 }
  },
  hunter_scope: {
    id: "hunter_scope",
    tier: "basic",
    tierLabel: "🟢 基礎",
    icon: "🎯",
    name: "獵人瞄準鏡",
    desc: "機體命中 +12",
    effects: { mechAccuracy: 12 }
  },
  cocoa_can: {
    id: "cocoa_can",
    tier: "basic",
    tierLabel: "🟢 基礎",
    icon: "☕",
    name: "熱可可能量罐",
    desc: "最大 SP +15",
    effects: { maxSp: 15 }
  },
  turbo_broom: {
    id: "turbo_broom",
    tier: "basic",
    tierLabel: "🟢 基礎",
    icon: "🧹",
    name: "渦輪掃把",
    desc: "移動力 +1",
    effects: { move: 1 }
  },
  slip_insole: {
    id: "slip_insole",
    tier: "basic",
    tierLabel: "🟢 基礎",
    icon: "👠",
    name: "防滑舞鞋墊",
    desc: "運動性 +10",
    effects: { mobility: 10 }
  },

  // ===== 🔵 進階品階（8 種） =====
  memory_foam_pad: {
    id: "memory_foam_pad",
    tier: "advanced",
    tierLabel: "🔵 進階",
    icon: "🛏️",
    name: "頂級記憶棉護墊",
    desc: "最大 HP +1,100、裝甲值 +15",
    effects: { hp: 1100, armor: 15 }
  },
  sugar_furnace: {
    id: "sugar_furnace",
    tier: "advanced",
    tierLabel: "🔵 進階",
    icon: "🍪",
    name: "糖分自動補給爐",
    desc: "我方回合開始時回復 10% 最大 HP",
    effects: { hpRegenPct: 0.10 }
  },
  dwarf_crystal: {
    id: "dwarf_crystal",
    tier: "advanced",
    tierLabel: "🔵 進階",
    icon: "💎",
    name: "七矮人紅晶裝甲",
    desc: "裝甲值 +38",
    effects: { armor: 38 }
  },
  wonderland_gear: {
    id: "wonderland_gear",
    tier: "advanced",
    tierLabel: "🔵 進階",
    icon: "⏱️",
    name: "奇境懷錶齒輪",
    desc: "運動性 +16、機體命中 +8",
    effects: { mobility: 16, mechAccuracy: 8 }
  },
  golden_sniper: {
    id: "golden_sniper",
    tier: "advanced",
    tierLabel: "🔵 進階",
    icon: "🔭",
    name: "黃金狙擊鏡",
    desc: "非近身武器（射程 > 1）射程 +1",
    effects: { rangeBonus: 1 }
  },
  overclock_core: {
    id: "overclock_core",
    tier: "advanced",
    tierLabel: "🔵 進階",
    icon: "⚡",
    name: "超頻熱能核心",
    desc: "爆擊率 +12%、機體命中 +8",
    effects: { critBonus: 12, mechAccuracy: 8 }
  },
  fairy_tea: {
    id: "fairy_tea",
    tier: "advanced",
    tierLabel: "🔵 進階",
    icon: "🍵",
    name: "精靈冥想茶包",
    desc: "我方回合開始時回復 SP +5",
    effects: { spRegen: 5 }
  },
  geppetto_wrench: {
    id: "geppetto_wrench",
    tier: "advanced",
    tierLabel: "🔵 進階",
    icon: "🔧",
    name: "傑佩托萬用扳手",
    desc: "【修理】回復量 +30%、移動力 +1",
    effects: { repairHealPct: 0.30, move: 1 }
  },

  // ===== 🟣 稀有品階（6 種，已移除任何免死效果！） =====
  blackcore_thruster: {
    id: "blackcore_thruster",
    tier: "rare",
    tierLabel: "🟣 稀有",
    icon: "🚀",
    name: "黑核噴射推進器",
    desc: "移動力 +1、運動性 +15",
    effects: { move: 1, mobility: 15 }
  },
  frost_beam_coat: {
    id: "frost_beam_coat",
    tier: "rare",
    tierLabel: "🟣 稀有",
    icon: "❄️",
    name: "極冰光束塗層",
    desc: "所受最終傷害 -12%",
    effects: { damageTakenPct: -0.12 }
  },
  dragon_scale_crest: {
    id: "dragon_scale_crest",
    tier: "rare",
    tierLabel: "🟣 稀有",
    icon: "🐉",
    name: "龍鱗戰魂徽章",
    desc: "全武裝傷害 +8%、爆擊率 +10%",
    effects: { allDmgPct: 0.08, critBonus: 10 }
  },
  headless_flame_core: {
    id: "headless_flame_core",
    tier: "rare",
    tierLabel: "🟣 稀有",
    icon: "🔥",
    name: "無頭騎士煉獄核心",
    desc: "全武裝傷害 +10%、爆擊倍率 +0.10×",
    effects: { allDmgPct: 0.10, critMultBonus: 0.10 }
  },
  pirate_compass: {
    id: "pirate_compass",
    tier: "rare",
    tierLabel: "🟣 稀有",
    icon: "🧭",
    name: "海盜黃金羅盤",
    desc: "擊破敵機資金 +15%（與幸運／ACE 相加制）",
    effects: { goldBonusPct: 0.15 }
  },
  royal_star_battery: {
    id: "royal_star_battery",
    tier: "rare",
    tierLabel: "🟣 稀有",
    icon: "🔋",
    name: "皇家星光電池",
    desc: "最大 SP +25、每回合回復 SP +5",
    effects: { maxSp: 25, spRegen: 5 }
  },
  tactical_blackbox: {
    id: "tactical_blackbox",
    tier: "advanced",
    tierLabel: "🔵 進階",
    icon: "🧪",
    name: "戰術黑盒記錄器",
    desc: "擊破敵機獲得 PP +25%（嚴格加法疊加）",
    effects: { ppBonusPct: 0.25 }
  },
  grimm_guild_crest: {
    id: "grimm_guild_crest",
    tier: "rare",
    tierLabel: "🟣 稀有",
    icon: "💎",
    name: "格林皇家商會徽章",
    desc: "擊破敵機資金 +25%、獲得 PP +20%（嚴格加法疊加）",
    effects: { goldBonusPct: 0.25, ppBonusPct: 0.20 }
  },

  // ===== 🟡 傳說品階（2 種） =====
  grandma_grand_seal: {
    id: "grandma_grand_seal",
    tier: "legendary",
    tierLabel: "🟡 傳說",
    icon: "👑",
    name: "百年大鍋皇宗師印",
    desc: "HP +1,500、裝甲 +30、移動 +1、全武裝傷害 +10%",
    effects: { hp: 1500, armor: 30, move: 1, allDmgPct: 0.10 }
  },
  redbean_imperial_charter: {
    id: "redbean_imperial_charter",
    tier: "legendary",
    tierLabel: "🟡 傳說",
    icon: "📜",
    name: "紅豆湯帝國特許狀",
    desc: "全武裝傷害 +6%、擊破資金 +30%、擊破 PP +30%（嚴格加法疊加）",
    effects: { allDmgPct: 0.06, goldBonusPct: 0.30, ppBonusPct: 0.30 }
  }
};

window.SFTW.PartsOrder = Object.keys(window.SFTW.PartsCatalog);

/**
 * 全 29 關敵機強化零件掉落表（stageKey -> { [enemyUnitId]: partId }）
 * - 1～5 話：僅由 BOSS（大王／小王）掉落【🟢 基礎零件】（小怪不掉落）
 * - 6～10 話：除 BOSS 掉落外，每話皆有 1 隻小怪攜帶【🟢 基礎零件】
 * - 11～20 話：除 BOSS 掉落外，每話皆有 1 隻小怪攜帶【🔵 進階零件】
 * - 21～25 話：大王／小王掉落【🟣 稀有】與【🟡 傳說】零件（二階段 BOSS 僅於 Phase 2 掉落）
 */
window.SFTW.StagePartDrops = {
  "1": {
    u_wolf_boss: "granny_thermos"
  },
  "2": {
    u2_boss: "steel_patch"
  },
  "3": {
    u3_subboss_witch: "hunter_scope"
  },
  "4": {
    u4_boss_wolf: "cocoa_can"
  },
  "5": {
    u5_subboss_witch: "hunter_scope",
    u5_mainboss_wolf: "turbo_broom"
  },
  "6": {
    u3_clock_4: "tactical_blackbox",
    u3_boss: "slip_insole"
  },
  "7": {
    u4_pillow_5: "steel_patch",
    u4_subboss: "cocoa_can",
    u4_mainboss_rage: "memory_foam_pad"
  },
  "8": {
    u5_wolf_1: "turbo_broom",
    u5_mainboss_step: "granny_thermos"
  },
  "9": {
    u6_wolf_1: "hunter_scope",
    u6_boss_witch: "slip_insole"
  },
  "10": {
    u7_wolf_1: "cocoa_can",
    u7_subboss_witch: "slip_insole",
    u7_mainboss_wolf: "sugar_furnace"
  },

  // ===== A 路線（11A～14A） =====
  "11A": {
    u11a_w1: "memory_foam_pad",
    u11a_subboss_wolf: "steel_patch",
    u11a_mainboss_step: "steel_patch"
  },
  "12A": {
    u12a_w1: "sugar_furnace",
    u12a_sub_wolf: "overclock_core",
    u12a_boss_step: "pirate_compass"
  },
  "13A": {
    u13a_apple_6: "tactical_blackbox",
    u13a_boss_queen: "golden_sniper"
  },
  "14A": {
    u14a_e3: "overclock_core",
    u14a_sub_witch: "fairy_tea",
    u14a_boss_queen: "dwarf_crystal"
  },

  // ===== B 路線（11B～14B） =====
  "11B": {
    u11b_e1: "memory_foam_pad",
    u11b_boss_seawitch: "cocoa_can"
  },
  "12B": {
    u12b_e1: "sugar_furnace",
    u12b_sub_step: "wonderland_gear",
    u12b_boss_seawitch: "geppetto_wrench"
  },
  "13B": {
    u13b_apple_3: "tactical_blackbox",
    u13b_subboss_witch: "overclock_core",
    u13b_mainboss_queen: "fairy_tea"
  },
  "14B": {
    u14b_e3: "overclock_core",
    u14b_sub_witch: "dwarf_crystal",
    u14b_boss_queen: "wonderland_gear"
  },

  // ===== 合流篇（15～20 話） =====
  "15": {
    u15_e1: "fairy_tea",
    u15_sub_witch: "grimm_guild_crest",
    u15_boss_giant: "turbo_broom"
  },
  "16": {
    u16_e1: "memory_foam_pad",
    u16_sub_wolf: "golden_sniper",
    u16_boss_candy: "sugar_furnace"
  },
  "17": {
    u17_e3: "golden_sniper",
    u17_boss_bluebeard: "overclock_core"
  },
  "18": {
    u18_e1: "wonderland_gear",
    u18_boss_icequeen: "frost_beam_coat"
  },
  "19": {
    u19_e1: "geppetto_wrench",
    u19_boss_dragon: "dragon_scale_crest"
  },
  "20": {
    u20_e3: "grimm_guild_crest",
    u20_boss_headless: "headless_flame_core"
  },

  // ===== 最終章五連戰（21～25 話） =====
  "21": {
    u21_boss_hook: "pirate_compass"
  },
  "22": {
    u22_boss_step: "memory_foam_pad",
    u22_boss_queen: "wonderland_gear",
    u22_boss_witch: "royal_star_battery"
  },
  "23": {
    u23_boss_wolf_p2: "blackcore_thruster"
  },
  "24": {
    u24_boss_fortress: "redbean_imperial_charter"
  },
  "25": {
    u25_boss_grandma_p2: "grandma_grand_seal"
  }
};

window.SFTW.getPartInfo = function getPartInfo(partId) {
  return (window.SFTW.PartsCatalog && window.SFTW.PartsCatalog[partId]) || null;
};

window.SFTW.getPartDropForUnit = function getPartDropForUnit(stageId, unitId) {
  if (!stageId || !unitId) return null;
  const norm = String(window.SFTW.normalizeStageId ? window.SFTW.normalizeStageId(stageId) : stageId).toUpperCase();
  const stageMap = window.SFTW.StagePartDrops && window.SFTW.StagePartDrops[norm];
  if (!stageMap) return null;
  return stageMap[unitId] || null;
};

/**
 * 匯總單一機體裝備之所有強化零件效果
 */
window.SFTW.aggregatePartsEffects = function aggregatePartsEffects(partIds) {
  const sum = {
    hp: 0,
    armor: 0,
    mechAccuracy: 0,
    mobility: 0,
    move: 0,
    maxSp: 0,
    rangeBonus: 0,
    critBonus: 0,
    critMultBonus: 0,
    allDmgPct: 0,
    damageTakenPct: 0,
    goldBonusPct: 0,
    ppBonusPct: 0,
    repairHealPct: 0,
    hpRegenPct: 0,
    spRegen: 0
  };
  if (!Array.isArray(partIds) || !partIds.length) return sum;
  for (const pid of partIds) {
    const info = window.SFTW.getPartInfo(pid);
    if (!info || !info.effects) continue;
    for (const [k, v] of Object.entries(info.effects)) {
      if (typeof sum[k] === "number" && typeof v === "number") {
        sum[k] += v;
      }
    }
  }
  return sum;
};
