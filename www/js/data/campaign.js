/**
 * 戰役進度、整備改造（HP/裝甲值/命中/運動性＋武器改造，最多5改）與駕駛員等級／六維屬性模組
 */
window.SFTW = window.SFTW || {};

window.SFTW.MAX_PILOT_STAT = 400;
window.SFTW.MAX_PILOT_LEVEL = 30;
window.SFTW.EXP_PER_LEVEL = 500;
window.SFTW.PilotTrainingConfig = {
  cost: 150,
  gain: 5,
  maxStat: 400
};

window.SFTW.PilotStatMeta = [
  { key: "melee",    icon: "⚔️", label: "格鬥", desc: "提高近戰武器的攻擊效益" },
  { key: "shooting", icon: "🔫", label: "射擊", desc: "提高遠程武器的攻擊效益" },
  { key: "evasion",  icon: "💨", label: "迴避", desc: "與機體運動性合併，每 2 點約提升 1% 迴避率" },
  { key: "accuracy", icon: "🎯", label: "命中", desc: "與機體命中合併，每 2 點約提升 1% 命中率" },
  { key: "defense",  icon: "🛡️", label: "防禦", desc: "與機體裝甲連動放大防護力，大幅減輕受擊傷害" },
  { key: "skill",    icon: "⚡", label: "技量", desc: "高於敵方技量時提高爆擊率" }
];

window.SFTW.TOTAL_CAMPAIGN_STAGES = 26; // 全長篇戰役：一周目 1～25 話（含 11～14 話 A/B 分支），二周目以上解鎖第 26 話真結局（賣火柴的小女孩）！
window.SFTW.IMPLEMENTED_MAX_STAGE = 26; // 全 26 話（含 A／B 分支與真結局共 30 關）完整實裝！
// 注意：測試工具集中開關（含圖鑑全開 TEST_UNLOCK_ALL_CODEX）已統一集中於 www/js/data/testTools.js 管理！
if (typeof window.SFTW.isTestToolEnabled !== "function") {
  window.SFTW.TEST_UNLOCK_ALL_CODEX = true;
}
window.SFTW.ACE_KILL_THRESHOLD = 50; // 擊破數達 50 台即覺醒王牌（ACE）特殊能力！
window.SFTW.ALL_PLAYABLE_STAGE_KEYS = [
  "1","2","3","4","5","6","7","8","9","10",
  "11A","12A","13A","14A","11B","12B","13B","14B",
  "15","16","17","18","19","20","21","22","23","24","25"
];

/**
 * 第 11～14 話 A／B 分兵作戰隊員配置：
 * - core：固定跟隨玩家選擇路線（小紅帽、皮諾丘、睡美人）
 * - A：A 路線同行成員（走 B 線時前往 A 線出勤）
 * - B：B 路線同行成員（走 A 線時前往 B 線出勤）
 */
window.SFTW.ROUTE_SPLIT_CONFIG = {
  core: ["redhood", "pinocchio", "sleepingbeauty"],
  A: ["brickpig", "strawpig", "cinderella"],
  B: ["scarecrow", "tinman", "lion"]
};

/**
 * 15 項成就任務定義（含即時進度計算與跨輪次永久保存解鎖！）
 */
window.SFTW.Achievements = [
  {
    id: "first_full_upgrade",
    icon: "🔧",
    name: "究極匠魂",
    desc: "跨輪次累計完成 5 台不同我方機體的四屬性與武器皆達 10 改（50 格全改造）。",
    getProgress(camp) {
      const req = 5;
      const set = new Set((camp.data.achStats && Array.isArray(camp.data.achStats.fullUpgradedUnits)) ? camp.data.achStats.fullUpgradedUnits : []);
      for (const id of (camp.data.roster || [])) {
        if (camp.isFullUpgraded(id)) {
          set.add(camp.getUpgradeKey(id));
        }
      }
      return { cur: Math.min(set.size, req), max: req, unit: "台" };
    }
  },
  {
    id: "first_ace_pilot",
    icon: "👑",
    name: "傳說王牌誕生",
    desc: "跨輪次累計培養 5 位我方駕駛員擊破數達 50 台，覺醒 ACE 王牌資格。",
    getProgress(camp) {
      const req = 5;
      const threshold = window.SFTW.ACE_KILL_THRESHOLD || 50;
      const set = new Set((camp.data.achStats && Array.isArray(camp.data.achStats.acePilots)) ? camp.data.achStats.acePilots : []);
      for (const [id, p] of Object.entries(camp.data.pilots || {})) {
        if (p && (p.kills || 0) >= threshold) {
          set.add(id);
          const tpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[id];
          if (tpl && tpl.transformPair) set.add(tpl.transformPair);
        }
      }
      return { cur: Math.min(set.size, req), max: req, unit: "位" };
    }
  },
  {
    id: "all_stages_cleared",
    icon: "🗺️",
    name: "童話大陸完全制霸",
    desc: "全部 29 關卡全破（主線 1～25 話＋第 11～14 話 A／B 雙分支全數通關！）。",
    getProgress(camp) {
      const all = window.SFTW.ALL_PLAYABLE_STAGE_KEYS;
      const cleared = camp.getEverClearedSet ? camp.getEverClearedSet() : new Set((camp.data.clearedStages || []).map(c => String(window.SFTW.normalizeStageId(c))));
      const count = all.filter(k => cleared.has(k)).length;
      return { cur: count, max: all.length, unit: "關" };
    }
  },
  {
    id: "blitz_commander",
    icon: "⚡",
    name: "閃電戰指揮官",
    desc: "單輪完整通關 1～25 話主線的總回合數 ≤ 140 回合。",
    getProgress(camp) {
      const targetTurns = 140;
      const best = (camp.data.achStats && camp.data.achStats.bestClearTurns) || 0;
      const runMap = (camp.data && camp.data.runStageTurns && typeof camp.data.runStageTurns === "object") ? camp.data.runStageTurns : {};
      const mainEntries = Object.entries(runMap).filter(([k]) => String(k) !== "26");
      const clearedInRun = mainEntries.length;
      const runSum = mainEntries.reduce((acc, [, v]) => acc + (Number(v) || 0), 0);
      if (best > 0 && best <= targetTurns) {
        return {
          cur: 1,
          max: 1,
          unit: "次",
          percent: 100,
          progText: `最佳紀錄 ${best} 回合（≤ ${targetTurns}）`
        };
      }
      if (best > targetTurns) {
        return {
          cur: 0,
          max: 1,
          unit: "次",
          percent: Math.min(95, Math.round((targetTurns / best) * 100)),
          progText: `最佳紀錄 ${best} 回合（目標 ≤ ${targetTurns}）`
        };
      }
      return {
        cur: 0,
        max: 1,
        unit: "次",
        percent: Math.min(95, Math.round((clearedInRun / 25) * 100)),
        progText: `本輪 ${runSum} 回合（已過 ${clearedInRun} / 25 話）`
      };
    }
  },
  {
    id: "millionaire_gold",
    icon: "💰",
    name: "百年紅豆湯大富翁",
    desc: "戰役跨輪累計獲得金幣總額達到 3,000,000 G（300 萬金幣）。",
    getProgress(camp) {
      const req = 3000000;
      const cur = Math.max((camp.data.achStats && camp.data.achStats.totalGoldEarned) || 0, camp.data.gold || 0);
      return { cur: Math.min(cur, req), max: req, unit: "G" };
    }
  },
  {
    id: "over_10k_damage",
    icon: "💥",
    name: "一擊兩萬五！極限紅蓮",
    desc: "戰鬥中我方機體單次攻擊造成超過 25,000 點傷害（建議搭配熱血／魂＋爆擊＋奧義＋強化零件與工廠）。",
    getProgress(camp) {
      const req = 25000;
      const cur = (camp.data.achStats && camp.data.achStats.maxSingleDamage) || 0;
      return { cur: Math.min(cur, req), max: req, unit: "傷害" };
    }
  },
  {
    id: "factory_all_grades",
    icon: "🏭",
    name: "秘密工廠完全體",
    desc: "在《外婆的秘密工廠》跨輪累計觸發全部 4 階段 × 3 選項（共 12 項）強化（第 3 周目起可搭配繼承 PP 快速達成）。",
    getProgress(camp) {
      const req = 12;
      const set = camp.getEverUnlockedFactoryOptions
        ? camp.getEverUnlockedFactoryOptions()
        : new Set((camp.data.achStats && Array.isArray(camp.data.achStats.unlockedFactoryOptions)) ? camp.data.achStats.unlockedFactoryOptions : []);
      return { cur: Math.min(set.size, req), max: req, unit: "項" };
    }
  },
  {
    id: "rival_dialogue_collector",
    icon: "💬",
    name: "嘴砲收藏家",
    desc: "跨輪次累計觸發 20 組以上不同的宿敵專屬戰鬥對話。",
    getProgress(camp) {
      const req = 20;
      const arr = (camp.data.achStats && Array.isArray(camp.data.achStats.triggeredBattleDialogueKeys))
        ? camp.data.achStats.triggeredBattleDialogueKeys
        : [];
      const uniqueCount = new Set(arr).size;
      return { cur: Math.min(uniqueCount, req), max: req, unit: "組" };
    }
  },
  {
    id: "full_codex",
    icon: "📘",
    name: "童話機甲全圖鑑",
    desc: "正式收集全部 43 筆敵我機體與駕駛員圖鑑（含外婆武神機與真結局賣火柴的小女孩雙型態）。",
    getProgress(camp) {
      const all = window.SFTW.CodexIds || [];
      const req = all.length || 43;
      const discSet = new Set(Array.isArray(camp.data.discovered) ? camp.data.discovered : []);
      const found = all.filter(id => discSet.has(id)).length;
      return { cur: Math.min(found, req), max: req, unit: "筆" };
    }
  },
  {
    id: "phantom_evasion",
    icon: "💨",
    name: "幻影舞步",
    desc: "我方機體在戰鬥中跨輪累計成功閃避敵方攻擊達 50 次。",
    getProgress(camp) {
      const req = 50;
      const cur = (camp.data.achStats && camp.data.achStats.totalEvades) || 0;
      return { cur: Math.min(cur, req), max: req, unit: "次" };
    }
  },
  {
    id: "master_mechanic",
    icon: "🛠️",
    name: "戰場守護神",
    desc: "使用修理機（皮諾丘或人魚公主）跨輪累計施展「🔧 修理隊友」達 50 次。",
    getProgress(camp) {
      const req = 50;
      const cur = (camp.data.achStats && camp.data.achStats.totalRepairs) || 0;
      return { cur: Math.min(cur, req), max: req, unit: "次" };
    }
  },
  {
    id: "veteran_commander",
    icon: "⏱️",
    name: "百年熬湯・資深指揮官",
    desc: "累計遊戲遊玩時間達到 60 分鐘以上。",
    getProgress(camp) {
      const req = 60;
      const secs = (camp.data.achStats && camp.data.achStats.totalPlaySeconds) || 0;
      const mins = Math.floor(secs / 60);
      return { cur: Math.min(mins, req), max: req, unit: "分鐘" };
    }
  },
  {
    id: "persuade_strawpig",
    icon: "🤝",
    name: "兄弟齊心・說得成功",
    desc: "在戰場上使用經典「💬 說得」指令，成功勸降【豬大哥・斯特羅】重返我方陣營。",
    getProgress(camp) {
      const done = !!((camp.data.achStats && camp.data.achStats.persuadedStrawpig) || (camp.data.roster || []).includes("strawpig"));
      return { cur: done ? 1 : 0, max: 1, unit: "次" };
    }
  },
  {
    id: "redhood_mk2_awakened",
    icon: "🔥",
    name: "赤紅的繼承者",
    desc: "衝進《奶奶紅豆湯實驗室》，成功啟動並換乘傳說後繼機【紅帽二號機 RED-02】。",
    getProgress(camp) {
      const done = camp.data.redhoodState === "mk2";
      return { cur: done ? 1 : 0, max: 1, unit: "次" };
    }
  },
  {
    id: "grandma_graduate",
    icon: "🥣",
    name: "百年火候滿分畢業",
    desc: "通關第 25 話，通過外婆【紅豆湯武神・百年大鍋皇】的最終畢業考！",
    hidden: true,
    getProgress(camp) {
      const cleared = camp.getEverClearedSet ? camp.getEverClearedSet() : new Set((camp.data.clearedStages || []).map(c => String(c)));
      return { cur: cleared.has("25") ? 1 : 0, max: 1, unit: "次" };
    }
  },
  {
    id: "true_ending_matchgirl",
    icon: "🕯️",
    name: "寒冬中不滅的微光",
    desc: "於二周目走完雙線並通關第 26 話真結局，讓賣火柴的小女孩在外婆溫暖的懷抱中安心成佛！",
    hidden: true,
    getProgress(camp) {
      const cleared = camp.getEverClearedSet ? camp.getEverClearedSet() : new Set((camp.data.clearedStages || []).map(c => String(c)));
      return { cur: cleared.has("26") ? 1 : 0, max: 1, unit: "次" };
    }
  }
];

/**
 * 各駕駛員 50 擊破 ACE 王牌特殊能力清單（v2 平衡精調版，全員 15 人專屬被動）
 * - 資金加成採「相加制」：例如 +20% 搭配幸運 (+100%) = 總倍率 ×2.20
 * - 糖果屋兄妹（hansel / gretel）共用累計擊破數，合計滿 50 殺即兩人同時覺醒 ACE！
 */
window.SFTW.PilotAceBonuses = {
  redhood: {
    name: "赤紅王牌",
    desc: "格鬥武器傷害 +8%，且精神力【熱血】SP 消耗由 35 降為 30。",
    effects: { meleeDmgPct: 0.08, spiritCostOverrides: { hotblood: 30 } }
  },
  pinocchio: {
    name: "誠實匠師",
    desc: "【修理】距離擴大至 1～2 格，且修理回復量 +30%。",
    effects: { repairRange: 2, repairHealPct: 0.30 }
  },
  brickpig: {
    name: "鋼筋要塞",
    desc: "所受最終傷害 -10%，且反擊時傷害 +12%。",
    effects: { damageTakenPct: -0.10, counterDmgPct: 0.12 }
  },
  scarecrow: {
    name: "超智戰術",
    desc: "遠程武器命中率 +15%、爆擊率 +15%，且擊破敵機獲得 PP +30%（加法疊加）。",
    effects: { rangedHitBonus: 15, rangedCritBonus: 15, ppBonusPct: 0.30 }
  },
  tinman: {
    name: "鋼鐵紅心",
    desc: "只要本關出擊並通關，過關結算額外獲得 +10,000 G 獎金與 +80 PP。",
    effects: { stageClearGoldBonus: 10000, stageClearPpBonus: 80 }
  },
  lion: {
    name: "百獸霸氣",
    desc: "主動攻擊（先攻）時傷害 +12%、爆擊率 +10%。",
    effects: { initiateDmgPct: 12 / 100, initiateCritBonus: 10 }
  },
  cinderella: {
    name: "午夜舞者",
    desc: "迴避率 +8%，且反擊時傷害 +15%。",
    effects: { evadeBonus: 8, counterDmgPct: 0.15 }
  },
  strawpig: {
    name: "極速草屋",
    desc: "機體移動力永久 +1，擊破敵機獲得資金 +20%、PP +20%（皆採加法疊加）。",
    effects: { moveBonus: 1, goldBonusPct: 0.20, ppBonusPct: 0.20 }
  },
  sleepingbeauty: {
    name: "深眠領域",
    desc: "本回合未移動直接攻擊時，傷害 +15%、命中率 +12%。",
    effects: { stationaryDmgPct: 0.15, stationaryHitBonus: 12 }
  },
  woodpig: {
    name: "千年木魂",
    desc: "近戰（格鬥）傷害 +10%，且攻擊時無視敵方地形防禦加成。",
    effects: { meleeDmgPct: 0.10, ignoreTerrainDef: true }
  },
  snowwhite: {
    name: "極光魔鏡",
    desc: "射擊武器傷害 +10%，且擊破敵機獲得資金 +15%（與幸運相加計算）。",
    effects: { rangedDmgPct: 0.10, goldBonusPct: 0.15 }
  },
  alice: {
    name: "量子茶會",
    desc: "出擊首回合自動附加【⚡ 加速】，且每回合我方階段開始回復 SP +5。",
    effects: { startWithAccel: true, spRegenPerTurn: 5 }
  },
  mermaid: {
    name: "潮汐歌姬",
    desc: "【祝福】SP 消耗 50→40、【信賴】25→20；每回合開始周圍 1 格友軍回復 8% HP。",
    effects: { spiritCostOverrides: { bless: 40, trust: 20 }, auraHealRange: 1, auraHealPct: 0.08 }
  },
  hansel: {
    name: "薑餅壁壘",
    desc: "所受最終傷害 -10%，【鐵壁】SP 消耗 20→12。（與葛蕾特共用 50 殺雙人覺醒）",
    effects: { damageTakenPct: -0.10, spiritCostOverrides: { ironwall: 12 } }
  },
  gretel: {
    name: "糖霜疾風",
    desc: "爆擊率 +15%，且爆擊傷害倍率由 1.5× 提升至 1.6×。（與漢賽爾共用 50 殺雙人覺醒）",
    effects: { critBonus: 15, critMultiplier: 1.6 }
  },
  grandma_ally: {
    name: "百年溫火",
    desc: "主動攻擊傷害 +10%，且每回合開始周圍 2 格內友軍回復 10% HP。",
    effects: { initiateDmgPct: 0.10, auraHealRange: 2, auraHealPct: 0.10 }
  }
};

/**
 * 取得指定單位／駕駛員目前「已覺醒」的 ACE 王牌能力物件（未達 50 殺回傳 null）
 */
window.SFTW.getActiveAceBonus = function getActiveAceBonus(unitOrId) {
  if (!unitOrId) return null;
  let id = null;
  let isAce = false;
  if (typeof unitOrId === "string") {
    id = unitOrId;
    isAce = !!(window.SFTW.Campaign && window.SFTW.Campaign.isPilotAce(id));
  } else {
    if (unitOrId.faction && unitOrId.faction !== "player") return null;
    id = unitOrId.templateId || unitOrId.spriteId || null;
    const req = (id && window.SFTW.Campaign && window.SFTW.Campaign.getPilotAceThreshold)
      ? window.SFTW.Campaign.getPilotAceThreshold(id)
      : (window.SFTW.ACE_KILL_THRESHOLD || 50);
    if (typeof unitOrId.isAce === "boolean") {
      isAce = unitOrId.isAce || (typeof unitOrId.kills === "number" && unitOrId.kills >= req);
    } else if (typeof unitOrId.kills === "number") {
      isAce = unitOrId.kills >= req;
    } else if (id && window.SFTW.Campaign) {
      isAce = window.SFTW.Campaign.isPilotAce(id);
    }
  }
  if (!id || !isAce) return null;
  if (String(id).startsWith("redhood")) id = "redhood";
  const bonus = window.SFTW.PilotAceBonuses && window.SFTW.PilotAceBonuses[id];
  return bonus || null;
};

/**
 * 關卡鍵值標準化與 A／B 分支輔助函式
 */
window.SFTW.normalizeStageId = function normalizeStageId(stageKey) {
  if (stageKey === null || stageKey === undefined) return 1;
  const s = String(stageKey).trim().toUpperCase();
  if (/^(11|12|13|14)[AB]$/.test(s)) return s;
  const n = Number(s);
  if (!Number.isNaN(n) && n >= 1) {
    if (n >= 11 && n <= 14) {
      const route = (window.SFTW.Campaign && window.SFTW.Campaign.data && window.SFTW.Campaign.data.selectedRoute === "B") ? "B" : "A";
      return `${n}${route}`;
    }
    return n;
  }
  return 1;
};

window.SFTW.getStageOrderNum = function getStageOrderNum(stageKey) {
  if (typeof stageKey === "number") return stageKey;
  const m = String(stageKey || "1").match(/^(\d+)/);
  return m ? Number(m[1]) : 1;
};

window.SFTW.getStage = function getStage(stageKey) {
  const norm = window.SFTW.normalizeStageId(stageKey);
  if (window.SFTW.Stages && window.SFTW.Stages[norm]) return window.SFTW.Stages[norm];
  if (window.SFTW.Stages && window.SFTW.Stages[stageKey]) return window.SFTW.Stages[stageKey];
  return (window.SFTW.Stages && window.SFTW.Stages[1]) || window.SFTW.Stage1;
};

window.SFTW.getNextStageId = function getNextStageId(stageKey, routeOverride = null) {
  const norm = window.SFTW.normalizeStageId(stageKey);
  if (norm === 10) {
    const r = routeOverride || (window.SFTW.Campaign && window.SFTW.Campaign.data && window.SFTW.Campaign.data.selectedRoute) || "A";
    return r === "B" ? "11B" : "11A";
  }
  if (norm === "11A") return "12A";
  if (norm === "12A") return "13A";
  if (norm === "13A") return "14A";
  if (norm === "14A") return 15;
  if (norm === "11B") return "12B";
  if (norm === "12B") return "13B";
  if (norm === "13B") return "14B";
  if (norm === "14B") return 15;
  const num = window.SFTW.getStageOrderNum(norm);
  if (num === 25) {
    const canTrue = window.SFTW.Campaign && window.SFTW.Campaign.isTrueEndingEligible && window.SFTW.Campaign.isTrueEndingEligible();
    return canTrue ? 26 : 25;
  }
  return Math.min(window.SFTW.IMPLEMENTED_MAX_STAGE || 26, num + 1);
};

/**
 * 50 格全改造 BONUS（每台機體 5 項各滿 10 改 = 50 格完成後，6 選 1 永久鎖定不可更改！）
 */
window.SFTW.FullUpgradeBonuses = [
  { id: "range_plus_1",        icon: "🎯", label: "攻擊距離 +1 格", desc: "全武裝最大射程 +1 格（原本射程上限為 1 格的武器無法增加）" },
  { id: "move_plus_1",         icon: "🚀", label: "移動速度 +1 格", desc: "機體基礎移動力永久 +1 格" },
  { id: "hp_plus_10pct",       icon: "❤️", label: "體力 +10%",      desc: "機體最大 HP 永久提升 +10%" },
  { id: "armor_plus_10pct",    icon: "🛡️", label: "裝甲 +10%",      desc: "機體裝甲值永久提升 +10%" },
  { id: "mobility_plus_10pct", icon: "💨", label: "運動性 +10%",    desc: "機體運動性永久提升 +10%" },
  { id: "crit_plus_10pct",     icon: "⚡", label: "爆擊率 +10%",    desc: "全武裝最終爆擊機率永久提升 +10%" }
];

window.SFTW.getFullBonusInfo = function getFullBonusInfo(bonusId) {
  return (window.SFTW.FullUpgradeBonuses || []).find(b => b.id === bonusId) || null;
};

window.SFTW.UpgradeConfig = {
  maxLevel: 10,
  ngPlusMaxLevel: 15,
  totalMaxSlots: 50,
  ngPlusTotalMaxSlots: 75,
  masterSmithWeaponBonus: 500,
  costs:       [1000, 1500, 2200, 3000, 4000, 5200, 6600, 8200, 10000, 12500, 15000, 18000, 21500, 25500, 30000],
  weaponCosts: [1500, 2200, 3000, 4200, 5500, 7000, 8800, 10800, 13000, 16000, 19000, 22500, 26500, 31000, 36000],
  weaponStep: 110,
  stats: [
    { key: "hp",       label: "HP 上限", step: 220, unit: "", desc: "每改 +220 HP" },
    { key: "armor",    label: "裝甲值",  step: 16,  unit: "", desc: "每改 +16 裝甲（降低受傷）" },
    { key: "accuracy", label: "命中",    step: 4,   unit: "", desc: "每改 +4 機體命中（照準）" },
    { key: "mobility", label: "運動性",  step: 5,   unit: "", desc: "每改 +5 運動性（與迴避合併計算）" }
  ]
};

window.SFTW.Campaign = {
  data: null,

  buildDefaultPilotState(templateId) {
    const tpl = window.SFTW.UnitTemplates[templateId];
    return {
      level: tpl ? (tpl.level || 1) : 1,
      exp: 0,
      kills: 0,
      maxSp: tpl ? tpl.maxSp : 60,
      stats: tpl && tpl.pilotStats ? { ...tpl.pilotStats } : {
        melee: 120, shooting: 120, evasion: 120, accuracy: 120, defense: 120, skill: 120
      },
      trainedStats: {
        melee: 0, shooting: 0, evasion: 0, accuracy: 0, defense: 0, skill: 0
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
      pp: 0, // 全隊共用 PP（TacP）點數池
      runGoldAvailable: 0, // 本輪總可用資金（開場繼承＋本輪實賺，供下輪滾雪球繼承 20%/50%/80%）
      runPpAvailable: 0, // 本輪總可用 PP（開場繼承＋本輪實賺，供下輪滾雪球繼承 20%/50%/80%）
      pilotCommonSkills: {}, // 各駕駛員裝備之 6 格 PP 共通技能 { [skillKey]: [id|null x6] }（不可拆除可取代，跨周目重置）
      factoryChoices: { 1: [], 2: [], 3: [], 4: [] }, // 外婆秘密工廠 GRADE 1~4 啟用清單（第 1 輪每階 1 項、第 2 輪 2 項、第 3 輪 3 項，二周目保留且持續生效！）
      partsInventory: {}, // 強化零件背包庫存 { [partId]: count }
      equippedParts: {}, // 各機體裝備之強化零件 { [upgradeKey]: [partId1, partId2] }（每機 2 格）
      playthroughCount: 1, // 目前周目數（1 = 第一輪，2+ = 二周目以上，開放 15 改與真結局！）
      everClearedCampaign: false, // 是否曾通關第 25 話（解鎖主畫面「🔄 下一輪」二周目按鈕）
      firstClearRoute: null, // 第一周目通關之路線（"A" | "B"），二周目強制走另一路線觸發真結局！
      trueEndingCleared: false, // 是否已通關第 26 話真結局
      secondPlaythroughCleared: false, // 是否已完整結束第二周目（解鎖《外婆的試煉塔》的必要旗標，永久保留！）
      grandmaAllyUnlocked: false, // 通關第 26 話後永久解鎖：第 3 周目起第 8 話固定入隊永久可用！
      lastClearPartsSnapshot: {}, // 通關時保有的全部零件清單快照（供開啟多周目挑選零件帶入！）
      highestPlaythroughSnapshot: null, // 永久僅保留「目前最高周目」之開局繼承快照（支援隨時重選攜帶零件重開最高周目！）
      selectedRoute: null, // null | "A" | "B"（第 10 話通關後選擇！）
      currentStageId: 1,
      lastStageId: 1,
      lastScene: "stage", // "stage" | "intermission"
      lastSortieSelection: null, // { stageId, units: [...] } 記住玩家該關自選的出擊機體
      battleSnapshot: null, // 戰場中途／出擊即時快照（方案A單一最新存檔）
      lastSavedAt: null,
      hasProgress: false,
      clearedStages: [],
      everClearedStages: [], // 全輪次累計通關紀錄（重新開新遊戲亦永久保留，除非刪除存檔！）
      runStageTurns: {}, // 本輪各關通關回合數紀錄（用於計算單輪總回合 ≤ 125 閃電戰成就，開新遊戲時重置）
      redhoodState: "mk1", // "mk1" | "injured" | "mk2"
      roster,
      discovered: roster.slice(),
      upgrades,
      fullBonuses: {}, // { [templateId]: bonusId } 50格全改獎勵（選定後永久鎖定）
      pilots,
      achievements: [], // 已解鎖成就 ID 清單（跨輪次永久保留）
      achStats: {
        totalGoldEarned: 0,
        totalPpEarned: 0, // 跨輪次累計獲得之總 PP（供二周目以上繼承 20% 總 PP！）
        maxSingleDamage: 0,
        maxUpgradeSlots: 0,
        maxPilotKills: 0,
        maxFactoryGrades: 0, // 跨輪次最高解鎖之工廠 GRADE 階數（0～4）
        unlockedFactoryOptions: [], // 跨輪次累計觸發之工廠選項（"1A"~"4C"，滿 12 項達成秘密工廠完全體！）
        fullUpgradedUnits: [], // 跨輪次累計達成 50 格全改之不重複機體 key
        acePilots: [], // 跨輪次累計達成 50 殺 ACE 之不重複駕駛員 key
        bestClearTurns: 0, // 單輪完整通關 1～25 話之最佳總回合數（0 表示尚未完成完整 25 話紀錄）
        triggeredBattleDialogueKeys: [], // 跨輪次累計觸發之不重複宿敵戰鬥對話鍵值
        totalEvades: 0, // 跨輪次累計我方閃避成功次數
        totalPlaySeconds: 0, // 跨輪次累計遊玩秒數
        totalRepairs: 0,
        persuadedStrawpig: false
      }
    };
  },

  load() {
    const saved = window.SFTW.StorageAdapter.load("campaign_v4", null)
      || window.SFTW.StorageAdapter.load("campaign_v3", null)
      || window.SFTW.StorageAdapter.load("campaign_v2", null)
      || window.SFTW.StorageAdapter.load("campaign_v1", null);
    const base = this.defaultData();

    if (saved && typeof saved === "object") {
      const selectedRoute = (saved.selectedRoute === "A" || saved.selectedRoute === "B") ? saved.selectedRoute : null;
      const cleared = Array.isArray(saved.clearedStages) ? saved.clearedStages.slice() : [];
      const clearedNums = cleared.map(c => window.SFTW.getStageOrderNum(c));
      const maxCleared = clearedNums.length ? Math.max(...clearedNums) : 0;
      const defaultNext = maxCleared >= 10 && maxCleared < 14
        ? `${maxCleared + 1}${selectedRoute || "A"}`
        : Math.min(window.SFTW.IMPLEMENTED_MAX_STAGE || 25, maxCleared + 1);
      const curStageId = (saved.currentStageId !== undefined && saved.currentStageId !== null)
        ? saved.currentStageId
        : defaultNext;
      const lastStageIdVal = (saved.lastStageId !== undefined && saved.lastStageId !== null)
        ? saved.lastStageId
        : curStageId;
      const effectiveProgressStage = Math.max(
        window.SFTW.getStageOrderNum(curStageId),
        window.SFTW.getStageOrderNum(lastStageIdVal),
        maxCleared + 1
      );

      // 自動修正並嚴格把關：任何「現場新加入／劇情入隊機體」在尚未通關其入隊關卡前，絕不允許提前出現在格納庫！
      const routeForFilter = selectedRoute || (String(lastStageIdVal).toUpperCase().endsWith("B") ? "B" : "A");
      const isUnitAllowedAtProgress = (id) => {
        if (id === "redhood" || id === "pinocchio") return true;
        const clearedStrSet = new Set(cleared.map(c => String(c).toUpperCase()));
        if (id === "brickpig") return clearedNums.includes(2) || maxCleared >= 2 || effectiveProgressStage > 2;
        if (id === "scarecrow") return clearedNums.includes(3) || maxCleared >= 3 || effectiveProgressStage > 3;
        if (id === "tinman") return clearedNums.includes(4) || maxCleared >= 4 || effectiveProgressStage > 4;
        if (id === "lion") return clearedNums.includes(5) || maxCleared >= 5 || effectiveProgressStage > 5;
        if (id === "cinderella" || id === "strawpig") return clearedNums.includes(6) || maxCleared >= 6 || effectiveProgressStage > 6;
        if (id === "sleepingbeauty") return clearedNums.includes(7) || maxCleared >= 7 || effectiveProgressStage > 7;
        if (id === "woodpig") {
          if (clearedStrSet.has("11A") || clearedStrSet.has("14B") || maxCleared >= 14 || effectiveProgressStage >= 15) return true;
          return routeForFilter === "A" && effectiveProgressStage > 11;
        }
        if (id === "mermaid") {
          if (clearedStrSet.has("11B") || clearedStrSet.has("14A") || maxCleared >= 14 || effectiveProgressStage >= 15) return true;
          return routeForFilter === "B" && effectiveProgressStage > 11;
        }
        if (id === "alice") {
          if (clearedStrSet.has("13B") || clearedStrSet.has("14A") || maxCleared >= 14 || effectiveProgressStage >= 15) return true;
          return routeForFilter === "B" && effectiveProgressStage > 13;
        }
        if (id === "snowwhite") {
          return clearedStrSet.has("14A") || clearedStrSet.has("14B") || maxCleared >= 14 || effectiveProgressStage >= 15;
        }
        if (id === "hansel" || id === "gretel") {
          return clearedNums.includes(16) || maxCleared >= 16 || effectiveProgressStage > 16;
        }
        if (id === "grandma_ally") {
          const pCount = typeof saved.playthroughCount === "number" ? Math.max(1, Math.floor(saved.playthroughCount)) : 1;
          const grandmaPerm = !!(saved.grandmaAllyUnlocked || saved.trueEndingCleared || clearedStrSet.has("26"));
          if (pCount >= 2 && (clearedNums.includes(25) || maxCleared >= 25 || effectiveProgressStage >= 26)) return true;
          if (pCount >= 3 && grandmaPerm && (clearedNums.includes(8) || maxCleared >= 8 || effectiveProgressStage > 8)) return true;
          return false;
        }
        return true;
      };
      const rawRoster = Array.isArray(saved.roster) && saved.roster.length ? saved.roster.slice() : base.roster;
      const roster = rawRoster.filter(isUnitAllowedAtProgress);

      const discSet = new Set(Array.isArray(saved.discovered) ? saved.discovered : []);
      for (const id of roster) discSet.add(id);

      const inferredProgress = Boolean(
        saved.hasProgress
        || cleared.length > 0
        || (saved.gold || 0) > 0
        || window.SFTW.getStageOrderNum(curStageId) > 1
        || roster.length > 2
        || saved.redhoodState === "injured"
        || saved.redhoodState === "mk2"
      );

      const rawFactory = (saved.factoryChoices && typeof saved.factoryChoices === "object") ? saved.factoryChoices : {};
      const normFactory = { 1: [], 2: [], 3: [], 4: [] };
      const factoryOptionSet = new Set(
        (saved.achStats && Array.isArray(saved.achStats.unlockedFactoryOptions))
          ? saved.achStats.unlockedFactoryOptions.filter(k => /^[1-4][ABC]$/.test(String(k)))
          : []
      );
      let spentFactoryPP = 0;
      const gradeCostMap = {};
      for (const gm of (window.SFTW.FactoryGrades || [])) {
        gradeCostMap[gm.grade] = gm.cost || 0;
      }
      for (const g of [1, 2, 3, 4]) {
        const rawVal = rawFactory[g] !== undefined ? rawFactory[g] : rawFactory[String(g)];
        const arr = Array.isArray(rawVal) ? rawVal : (rawVal ? [rawVal] : []);
        const validUnique = [];
        for (const item of arr) {
          const k = String(item || "").toUpperCase();
          if ((k === "A" || k === "B" || k === "C") && !validUnique.includes(k)) {
            validUnique.push(k);
            factoryOptionSet.add(`${g}${k}`);
            spentFactoryPP += gradeCostMap[g] || 0;
          }
        }
        normFactory[g] = validUnique;
      }
      const normPartsInv = {};
      if (saved.partsInventory && typeof saved.partsInventory === "object") {
        for (const [pid, cnt] of Object.entries(saved.partsInventory)) {
          if (window.SFTW.PartsCatalog && window.SFTW.PartsCatalog[pid] && Number(cnt) > 0) {
            normPartsInv[pid] = Math.floor(Number(cnt));
          }
        }
      }
      const normEquippedParts = {};
      if (saved.equippedParts && typeof saved.equippedParts === "object") {
        for (const [ukey, arr] of Object.entries(saved.equippedParts)) {
          if (Array.isArray(arr)) {
            const validArr = arr.filter(pid => pid && window.SFTW.PartsCatalog && window.SFTW.PartsCatalog[pid]).slice(0, window.SFTW.MAX_PART_SLOTS || 2);
            if (validArr.length) normEquippedParts[ukey] = validArr;
          }
        }
      }
      const normLastClearParts = {};
      if (saved.lastClearPartsSnapshot && typeof saved.lastClearPartsSnapshot === "object") {
        for (const [pid, cnt] of Object.entries(saved.lastClearPartsSnapshot)) {
          if (window.SFTW.PartsCatalog && window.SFTW.PartsCatalog[pid] && Number(cnt) > 0) {
            normLastClearParts[pid] = Math.floor(Number(cnt));
          }
        }
      }
      const unlockedFactoryCnt = [1, 2, 3, 4].filter(g => normFactory[g].length > 0).length;
      const savedPPNum = typeof saved.pp === "number" ? Math.max(0, Math.floor(saved.pp)) : 0;
      const inferredTotalPP = Math.max(
        (saved.achStats && typeof saved.achStats.totalPpEarned === "number") ? Math.max(0, Math.floor(saved.achStats.totalPpEarned)) : 0,
        savedPPNum + spentFactoryPP
      );
      const normUnlockedFactoryOptions = Array.from(factoryOptionSet);
      // 校正舊版成就：若先前僅靠 4 階單選誤觸發「秘密工廠完全體」，在集滿 12/12 前先還原為未解鎖
      const loadedAchievements = (Array.isArray(saved.achievements) ? saved.achievements.slice() : [])
        .filter(aid => !(aid === "factory_all_grades" && normUnlockedFactoryOptions.length < 12));
      const everClearedFinal = Boolean(
        saved.everClearedCampaign
        || cleared.some(c => Number(c) === 25 || String(c) === "25")
        || (Array.isArray(saved.everClearedStages) && saved.everClearedStages.some(c => Number(c) === 25 || String(c) === "25"))
      );

      this.data = {
        gold: typeof saved.gold === "number" ? Math.max(0, saved.gold) : 0,
        pp: savedPPNum,
        runGoldAvailable: typeof saved.runGoldAvailable === "number"
          ? Math.max(saved.runGoldAvailable, typeof saved.gold === "number" ? Math.max(0, saved.gold) : 0)
          : Math.max(typeof saved.gold === "number" ? Math.max(0, saved.gold) : 0, (saved.achStats && typeof saved.achStats.totalGoldEarned === "number") ? saved.achStats.totalGoldEarned : 0),
        runPpAvailable: typeof saved.runPpAvailable === "number"
          ? Math.max(saved.runPpAvailable, savedPPNum)
          : Math.max(savedPPNum, inferredTotalPP),
        pilotCommonSkills: (() => {
          const out = {};
          const maxS = window.SFTW.MAX_COMMON_SKILL_SLOTS || 6;
          if (saved.pilotCommonSkills && typeof saved.pilotCommonSkills === "object") {
            for (const [k, arr] of Object.entries(saved.pilotCommonSkills)) {
              if (!Array.isArray(arr)) continue;
              const norm = [];
              for (let i = 0; i < maxS; i++) {
                const sid = arr[i];
                norm.push((sid && window.SFTW.CommonSkills && window.SFTW.CommonSkills[sid]) ? sid : null);
              }
              out[k] = norm;
            }
          }
          return out;
        })(),
        factoryChoices: normFactory,
        partsInventory: normPartsInv,
        equippedParts: normEquippedParts,
        playthroughCount: typeof saved.playthroughCount === "number" ? Math.max(1, Math.floor(saved.playthroughCount)) : 1,
        everClearedCampaign: everClearedFinal,
        firstClearRoute: (saved.firstClearRoute === "A" || saved.firstClearRoute === "B")
          ? saved.firstClearRoute
          : (everClearedFinal ? (selectedRoute || (cleared.some(c => String(c).toUpperCase().endsWith("B")) ? "B" : "A")) : null),
        trueEndingCleared: Boolean(
          saved.trueEndingCleared
          || cleared.some(c => Number(c) === 26 || String(c) === "26")
          || (Array.isArray(saved.everClearedStages) && saved.everClearedStages.some(c => Number(c) === 26 || String(c) === "26"))
        ),
        secondPlaythroughCleared: Boolean(
          saved.secondPlaythroughCleared
          || saved.trueEndingCleared
          || (typeof saved.playthroughCount === "number" && saved.playthroughCount >= 3)
          || cleared.some(c => Number(c) === 26 || String(c) === "26")
          || (Array.isArray(saved.everClearedStages) && saved.everClearedStages.some(c => Number(c) === 26 || String(c) === "26"))
        ),
        grandmaAllyUnlocked: Boolean(
          saved.grandmaAllyUnlocked
          || saved.trueEndingCleared
          || cleared.some(c => Number(c) === 26 || String(c) === "26")
          || (Array.isArray(saved.everClearedStages) && saved.everClearedStages.some(c => Number(c) === 26 || String(c) === "26"))
        ),
        lastClearPartsSnapshot: normLastClearParts,
        highestPlaythroughSnapshot: (saved.highestPlaythroughSnapshot && typeof saved.highestPlaythroughSnapshot === "object" && saved.highestPlaythroughSnapshot.targetPlaythrough >= 2)
          ? JSON.parse(JSON.stringify(saved.highestPlaythroughSnapshot))
          : null,
        selectedRoute,
        currentStageId: curStageId,
        lastStageId: lastStageIdVal,
        lastScene: saved.lastScene === "intermission" ? "intermission" : "stage",
        lastSortieSelection: (saved.lastSortieSelection && typeof saved.lastSortieSelection === "object" && Array.isArray(saved.lastSortieSelection.units))
          ? {
              stageId: saved.lastSortieSelection.stageId || curStageId,
              units: saved.lastSortieSelection.units.filter(uid => roster.includes(uid))
            }
          : null,
        battleSnapshot: (saved.battleSnapshot && typeof saved.battleSnapshot === "object" && Array.isArray(saved.battleSnapshot.units) && saved.battleSnapshot.units.length > 0)
          ? saved.battleSnapshot
          : null,
        lastSavedAt: saved.lastSavedAt || null,
        hasProgress: inferredProgress,
        clearedStages: cleared,
        everClearedStages: Array.from(new Set([
          ...(Array.isArray(saved.everClearedStages) ? saved.everClearedStages : []),
          ...cleared
        ].map(c => {
          const s = String(c).trim().toUpperCase();
          if (/^(11|12|13|14)[AB]$/.test(s)) return s;
          const n = Number(s);
          if (!Number.isNaN(n) && n >= 11 && n <= 14) return `${n}${selectedRoute || "A"}`;
          return Number.isNaN(n) ? s : n;
        }))),
        runStageTurns: (saved.runStageTurns && typeof saved.runStageTurns === "object") ? { ...saved.runStageTurns } : {},
        redhoodState: saved.redhoodState || (clearedNums.includes(10) ? "mk2" : "mk1"),
        roster,
        discovered: Array.from(discSet),
        upgrades: {},
        fullBonuses: (saved.fullBonuses && typeof saved.fullBonuses === "object") ? { ...saved.fullBonuses } : {},
        pilots: {},
        achievements: loadedAchievements,
        achStats: {
          totalGoldEarned: (saved.achStats && typeof saved.achStats.totalGoldEarned === "number")
            ? Math.max(saved.achStats.totalGoldEarned, typeof saved.gold === "number" ? saved.gold : 0)
            : (typeof saved.gold === "number" ? saved.gold : 0),
          totalPpEarned: inferredTotalPP,
          maxSingleDamage: (saved.achStats && typeof saved.achStats.maxSingleDamage === "number") ? saved.achStats.maxSingleDamage : 0,
          maxUpgradeSlots: (saved.achStats && typeof saved.achStats.maxUpgradeSlots === "number") ? saved.achStats.maxUpgradeSlots : 0,
          maxPilotKills: (saved.achStats && typeof saved.achStats.maxPilotKills === "number") ? saved.achStats.maxPilotKills : 0,
          maxFactoryGrades: Math.max(
            (saved.achStats && typeof saved.achStats.maxFactoryGrades === "number") ? saved.achStats.maxFactoryGrades : 0,
            unlockedFactoryCnt
          ),
          unlockedFactoryOptions: normUnlockedFactoryOptions,
          fullUpgradedUnits: (saved.achStats && Array.isArray(saved.achStats.fullUpgradedUnits)) ? Array.from(new Set(saved.achStats.fullUpgradedUnits)) : [],
          acePilots: (saved.achStats && Array.isArray(saved.achStats.acePilots)) ? Array.from(new Set(saved.achStats.acePilots)) : [],
          bestClearTurns: (saved.achStats && typeof saved.achStats.bestClearTurns === "number") ? Math.max(0, saved.achStats.bestClearTurns) : 0,
          triggeredBattleDialogueKeys: (saved.achStats && Array.isArray(saved.achStats.triggeredBattleDialogueKeys)) ? Array.from(new Set(saved.achStats.triggeredBattleDialogueKeys)) : [],
          totalEvades: (saved.achStats && typeof saved.achStats.totalEvades === "number") ? Math.max(0, saved.achStats.totalEvades) : 0,
          totalPlaySeconds: (saved.achStats && typeof saved.achStats.totalPlaySeconds === "number") ? Math.max(0, saved.achStats.totalPlaySeconds) : 0,
          totalRepairs: (saved.achStats && typeof saved.achStats.totalRepairs === "number") ? saved.achStats.totalRepairs : 0,
          persuadedStrawpig: !!(saved.achStats && saved.achStats.persuadedStrawpig)
        }
      };
      for (const id of this.data.roster) {
        const upKey = this.getUpgradeKey(id);
        if (!this.data.upgrades[upKey]) {
          const oldUp = (saved.upgrades && saved.upgrades[upKey]) || (saved.upgrades && saved.upgrades[id]) || {};
          this.data.upgrades[upKey] = {
            hp: oldUp.hp || 0,
            armor: oldUp.armor || 0,
            accuracy: oldUp.accuracy || 0,
            mobility: typeof oldUp.mobility === "number" ? oldUp.mobility : (oldUp.evasion || 0),
            weapon: oldUp.weapon || 0
          };
        }

        const defP = this.buildDefaultPilotState(id);
        const oldP = saved.pilots && saved.pilots[id];
        if (oldP && oldP.stats) {
          const maxLv = window.SFTW.MAX_PILOT_LEVEL || 30;
          const clampedLv = Math.min(maxLv, oldP.level || defP.level);
          this.data.pilots[id] = {
            level: clampedLv,
            exp: clampedLv >= maxLv ? 0 : (oldP.exp || 0),
            kills: typeof oldP.kills === "number" ? Math.max(0, oldP.kills) : 0,
            maxSp: oldP.maxSp || defP.maxSp,
            stats: { ...defP.stats, ...oldP.stats },
            trainedStats: { ...defP.trainedStats, ...(oldP.trainedStats && typeof oldP.trainedStats === "object" ? oldP.trainedStats : {}) }
          };
        } else {
          this.data.pilots[id] = defP;
        }
      }
      // 雙核變形機（糖果屋兄妹）擊破數共用統一（取兩者較高值同步）
      for (const id of Object.keys(this.data.pilots)) {
        const tpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[id];
        if (tpl && tpl.transformPair && this.data.pilots[tpl.transformPair]) {
          const shared = Math.max(this.data.pilots[id].kills || 0, this.data.pilots[tpl.transformPair].kills || 0);
          this.data.pilots[id].kills = shared;
          this.data.pilots[tpl.transformPair].kills = shared;
        }
      }
      // 同步舊存檔目前已有的最高改造格數、全改名單與 ACE 名單至跨輪累計歷史紀錄
      const maxSlotsReq = (window.SFTW.UpgradeConfig && window.SFTW.UpgradeConfig.totalMaxSlots) || 50;
      const aceReq = window.SFTW.ACE_KILL_THRESHOLD || 50;
      const fullSet = new Set(this.data.achStats.fullUpgradedUnits || []);
      const aceSet = new Set(this.data.achStats.acePilots || []);
      for (const id of this.data.roster) {
        const slots = this.getTotalUpgradeCount(id);
        if (slots > this.data.achStats.maxUpgradeSlots) this.data.achStats.maxUpgradeSlots = slots;
        if (slots >= maxSlotsReq) fullSet.add(this.getUpgradeKey(id));
      }
      for (const [id, p] of Object.entries(this.data.pilots)) {
        const k = (p && p.kills) || 0;
        if (k > this.data.achStats.maxPilotKills) this.data.achStats.maxPilotKills = k;
        if (k >= aceReq) {
          aceSet.add(id);
          const tpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[id];
          if (tpl && tpl.transformPair) aceSet.add(tpl.transformPair);
        }
      }
      this.data.achStats.fullUpgradedUnits = Array.from(fullSet);
      this.data.achStats.acePilots = Array.from(aceSet);

      // 清理已移除之舊成就並依最新門檻重新校驗累計型成就，避免舊存檔殘留過時解鎖狀態
      const validIds = new Set((window.SFTW.Achievements || []).map(a => a.id));
      const thresholdRecheckIds = new Set([
        "first_full_upgrade",
        "first_ace_pilot",
        "millionaire_gold",
        "over_10k_damage",
        "master_mechanic"
      ]);
      const achMap = new Map((window.SFTW.Achievements || []).map(a => [a.id, a]));
      this.data.achievements = (this.data.achievements || []).filter(id => {
        if (!validIds.has(id)) return false;
        if (thresholdRecheckIds.has(id)) {
          const def = achMap.get(id);
          if (def) {
            const p = def.getProgress(this);
            return p.cur >= p.max;
          }
        }
        return true;
      });
    } else {
      this.data = base;
    }

    this.checkAchievements(false);
    this.save();
    return this.data;
  },

  setSelectedRoute(route) {
    if (!this.data) this.load();
    const r = route === "B" ? "B" : "A";
    this.data.selectedRoute = r;
    const nextId = r === "B" ? "11B" : "11A";
    this.data.currentStageId = nextId;
    this.data.lastStageId = nextId;
    this.save();
    return nextId;
  },

  hasSavedGame() {
    if (!this.data) this.load();
    return !!this.data.hasProgress;
  },

  recordLastPlayed(stageId, scene = "stage") {
    if (!this.data) this.load();
    this.data.hasProgress = true;
    if (stageId !== null && stageId !== undefined && stageId !== "") {
      this.data.lastStageId = window.SFTW.normalizeStageId(stageId);
    }
    this.data.lastScene = scene === "intermission" ? "intermission" : "stage";
    this.data.lastSavedAt = Date.now();
    this.save();
  },

  /**
   * 儲存戰場即時快照（完整記錄回合、站位、HP/SP、已行動狀態、Buff/DEBUFF、已觸發事件）
   */
  saveBattleSnapshot(gameState, reason = "manual") {
    if (!this.data) this.load();
    if (!gameState || !gameState.stage || !Array.isArray(gameState.units)) return false;

    const cleanUnits = JSON.parse(JSON.stringify(gameState.units)).map(u => {
      u.justSpawned = false;
      return u;
    });

    this.data.battleSnapshot = {
      stageId: gameState.stage.id,
      turn: gameState.turn || 1,
      phase: "player",
      units: cleanUnits,
      triggeredReinforcements: Array.from(gameState.triggeredReinforcements || []),
      triggeredDefeatDialogues: Array.from(gameState.triggeredDefeatDialogues || []),
      triggeredPersuasions: Array.from(gameState.triggeredPersuasions || []),
      triggeredBattleDialogues: Array.from(gameState.triggeredBattleDialogues || []),
      triggeredScriptedEvents: Array.from(gameState.triggeredScriptedEvents || []),
      defeatedEnemies: gameState.defeatedEnemies || 0,
      stageGoldEarned: gameState.stageGoldEarned || 0,
      stageDamageDealt: gameState.stageDamageDealt || 0,
      stagePpEarned: gameState.stagePpEarned || 0,
      stageDroppedParts: JSON.parse(JSON.stringify(gameState.stageDroppedParts || [])),
      deployedTemplateIds: Array.from(gameState.deployedTemplateIds || []),
      destroyedAllies: JSON.parse(JSON.stringify(gameState.destroyedAllies || [])),
      reason,
      savedAt: Date.now()
    };
    this.data.hasProgress = true;
    this.data.lastStageId = gameState.stage.id;
    this.data.lastScene = "stage";
    this.data.lastSavedAt = Date.now();
    this.save();
    return true;
  },

  clearBattleSnapshot() {
    if (!this.data) this.load();
    if (this.data.battleSnapshot !== null) {
      this.data.battleSnapshot = null;
      this.save();
    }
  },

  getBattleSnapshot() {
    if (!this.data) this.load();
    const snap = this.data.battleSnapshot;
    if (!snap || typeof snap !== "object" || !Array.isArray(snap.units) || snap.units.length === 0) {
      return null;
    }
    if (window.SFTW.Stages && !window.SFTW.Stages[snap.stageId]) {
      return null;
    }
    return snap;
  },

  setLastSortieSelection(stageId, units) {
    if (!this.data) this.load();
    if (Array.isArray(units) && units.length > 0) {
      this.data.lastSortieSelection = { stageId: window.SFTW.normalizeStageId(stageId), units: units.slice() };
    } else {
      this.data.lastSortieSelection = null;
    }
    this.save();
  },

  getLastSortieUnits(stageId) {
    if (!this.data) this.load();
    const sel = this.data.lastSortieSelection;
    const norm = window.SFTW.normalizeStageId(stageId);
    if (!sel || String(sel.stageId) !== String(norm) || !Array.isArray(sel.units) || sel.units.length === 0) {
      return null;
    }
    const valid = sel.units.filter(uid => this.data.roster.includes(uid));
    return valid.length > 0 ? valid : null;
  },

  getContinueSummary() {
    if (!this.data) this.load();
    const snap = this.getBattleSnapshot();
    const sid = (this.data.lastScene === "stage" && snap)
      ? snap.stageId
      : (this.data.lastStageId || this.data.currentStageId || 1);
    const st = window.SFTW.getStage ? window.SFTW.getStage(sid) : ((window.SFTW.Stages && window.SFTW.Stages[sid]) || null);
    return {
      stageId: sid,
      stageTitle: st ? st.shortTitle : `第 ${sid} 話`,
      scene: this.data.lastScene || "stage",
      hasBattleSnapshot: !!(this.data.lastScene === "stage" && snap),
      battleTurn: snap ? (snap.turn || 1) : 1,
      battleSaveReason: snap ? (snap.reason || "manual") : null,
      savedAt: this.data.lastSavedAt || null,
      gold: this.data.gold || 0,
      clearedCount: (this.data.clearedStages || []).length,
      rosterCount: (this.data.roster || []).length
    };
  },

  /**
   * 開始新遊戲：重置本輪關卡進度、資金、隊伍、改造與駕駛員等級
   * （永久保留：圖鑑、全輪次通關歷史 everClearedStages、成就解鎖與各項成就最高紀錄 achStats，除非整個存檔被刪除！）
   */
  resetNewGame() {
    const prevDiscovered = (this.data && Array.isArray(this.data.discovered)) ? this.data.discovered.slice() : [];
    const prevAchievements = (this.data && Array.isArray(this.data.achievements)) ? this.data.achievements.slice() : [];
    const prevEverCleared = this.data ? Array.from(this.getEverClearedSet()) : [];

    // 重置前先將本輪最高改造格數、全改機體與 ACE 駕駛員名單寫入跨輪累計紀錄
    let bestSlots = (this.data && this.data.achStats && this.data.achStats.maxUpgradeSlots) || 0;
    let bestKills = (this.data && this.data.achStats && this.data.achStats.maxPilotKills) || 0;
    const fullSet = new Set((this.data && this.data.achStats && Array.isArray(this.data.achStats.fullUpgradedUnits)) ? this.data.achStats.fullUpgradedUnits : []);
    const aceSet = new Set((this.data && this.data.achStats && Array.isArray(this.data.achStats.acePilots)) ? this.data.achStats.acePilots : []);
    const maxSlotsReq = (window.SFTW.UpgradeConfig && window.SFTW.UpgradeConfig.totalMaxSlots) || 50;
    const aceReq = window.SFTW.ACE_KILL_THRESHOLD || 50;
    if (this.data) {
      for (const id of (this.data.roster || [])) {
        const slots = this.getTotalUpgradeCount(id);
        bestSlots = Math.max(bestSlots, slots);
        if (slots >= maxSlotsReq) fullSet.add(this.getUpgradeKey(id));
      }
      for (const [id, p] of Object.entries(this.data.pilots || {})) {
        const k = (p && p.kills) || 0;
        bestKills = Math.max(bestKills, k);
        if (k >= aceReq) {
          aceSet.add(id);
          const tpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[id];
          if (tpl && tpl.transformPair) aceSet.add(tpl.transformPair);
        }
      }
    }
    const prevAchStats = (this.data && this.data.achStats)
      ? {
          ...this.data.achStats,
          maxUpgradeSlots: bestSlots,
          maxPilotKills: bestKills,
          fullUpgradedUnits: Array.from(fullSet),
          acePilots: Array.from(aceSet),
          triggeredBattleDialogueKeys: Array.isArray(this.data.achStats.triggeredBattleDialogueKeys)
            ? Array.from(new Set(this.data.achStats.triggeredBattleDialogueKeys))
            : []
        }
      : {
          totalGoldEarned: 0,
          maxSingleDamage: 0,
          maxUpgradeSlots: bestSlots,
          maxPilotKills: bestKills,
          fullUpgradedUnits: Array.from(fullSet),
          acePilots: Array.from(aceSet),
          bestClearTurns: 0,
          triggeredBattleDialogueKeys: [],
          totalEvades: 0,
          totalPlaySeconds: 0,
          totalRepairs: 0,
          persuadedStrawpig: false
        };

    const prevEverClearedCampaign = !!(this.data && (this.data.everClearedCampaign || prevEverCleared.some(c => String(c) === "25")));
    const prevFirstClearRoute = (this.data && (this.data.firstClearRoute === "A" || this.data.firstClearRoute === "B")) ? this.data.firstClearRoute : null;
    const prevTrueEndingCleared = !!(this.data && (this.data.trueEndingCleared || prevEverCleared.some(c => String(c) === "26")));
    const prevSecondPtCleared = !!(this.data && (this.data.secondPlaythroughCleared || prevTrueEndingCleared || (this.data.playthroughCount || 1) >= 3));
    const prevGrandmaUnlocked = !!(this.data && (this.data.grandmaAllyUnlocked || prevTrueEndingCleared));
    const prevLastClearParts = (this.data && this.data.lastClearPartsSnapshot) ? { ...this.data.lastClearPartsSnapshot } : {};
    const prevHighestPtSnap = (this.data && this.data.highestPlaythroughSnapshot && typeof this.data.highestPlaythroughSnapshot === "object")
      ? JSON.parse(JSON.stringify(this.data.highestPlaythroughSnapshot))
      : null;
    const prevMaxFactory = Math.max(
      (this.data && this.data.achStats && this.data.achStats.maxFactoryGrades) || 0,
      this.getUnlockedFactoryGradeCount ? this.getUnlockedFactoryGradeCount() : 0
    );
    const prevTotalPpEarned = this.getTotalPpEarned ? this.getTotalPpEarned() : ((this.data && this.data.achStats && this.data.achStats.totalPpEarned) || 0);
    const prevUnlockedFactoryOptions = this.getEverUnlockedFactoryOptions
      ? Array.from(this.getEverUnlockedFactoryOptions())
      : ((this.data && this.data.achStats && Array.isArray(this.data.achStats.unlockedFactoryOptions)) ? Array.from(new Set(this.data.achStats.unlockedFactoryOptions)) : []);

    const fresh = this.defaultData();
    const discSet = new Set(fresh.discovered);
    for (const cid of prevDiscovered) discSet.add(cid);
    fresh.discovered = Array.from(discSet);
    fresh.everClearedStages = prevEverCleared;
    fresh.everClearedCampaign = prevEverClearedCampaign;
    fresh.firstClearRoute = prevFirstClearRoute;
    fresh.trueEndingCleared = prevTrueEndingCleared;
    fresh.secondPlaythroughCleared = prevSecondPtCleared;
    fresh.grandmaAllyUnlocked = prevGrandmaUnlocked;
    fresh.lastClearPartsSnapshot = prevLastClearParts;
    fresh.highestPlaythroughSnapshot = prevHighestPtSnap;
    fresh.achievements = prevAchievements;
    fresh.achStats = {
      ...prevAchStats,
      totalPpEarned: prevTotalPpEarned,
      maxFactoryGrades: prevMaxFactory,
      unlockedFactoryOptions: prevUnlockedFactoryOptions
    };
    fresh.hasProgress = true;
    fresh.lastStageId = 1;
    fresh.lastScene = "stage";
    this.data = fresh;
    this.save();
    return this.data;
  },

  /**
   * 查詢是否已解鎖二周目（下一輪 NG+）：只要曾經通關過第 25 話即可開啟！
   */
  canStartNewGamePlus() {
    if (!this.data) this.load();
    return Boolean(this.data.everClearedCampaign || this.hasEverClearedStage(25));
  },

  /**
   * 取得可供二周目繼承挑選的強化零件總表（整合目前持有＋已裝備＋通關快照）
   */
  getNewGamePlusSelectableParts() {
    if (!this.data) this.load();
    const currentOwned = this.getAllOwnedPartsSummary();
    const hasCurrent = Object.values(currentOwned).some(v => v > 0);
    return hasCurrent ? currentOwned : { ...(this.data.lastClearPartsSnapshot || {}) };
  },

  /**
   * 取得進入下一周目時的完整繼承預覽（v6.0 正統機戰滾雪球方案 1）：
   * - 第 2 周目繼承上一輪總可用資金與 PP 的 20%、可帶 2 件零件
   * - 第 3 周目繼承 50%、可帶 4 件零件
   * - 第 4 周目以上繼承 80%、零件依周目 +2 件遞增（6 → 8 → 最高 10 件）
   * - 共通技能不跨周目保留（每輪重置重新配裝）
   */
  getNewGamePlusCarryPartsLimit() {
    if (!this.data) this.load();
    const prevPlaythrough = Math.max(1, Math.floor(this.data.playthroughCount || 1));
    return window.SFTW.getNewGamePlusCarryPartsLimit
      ? window.SFTW.getNewGamePlusCarryPartsLimit(prevPlaythrough)
      : Math.min(10, prevPlaythrough * 2);
  },

  getNewGamePlusCarryRateForNext() {
    if (!this.data) this.load();
    const nextPlaythrough = Math.max(1, Math.floor(this.data.playthroughCount || 1)) + 1;
    return window.SFTW.getNewGamePlusCarryRate
      ? window.SFTW.getNewGamePlusCarryRate(nextPlaythrough)
      : (nextPlaythrough === 2 ? 0.20 : nextPlaythrough === 3 ? 0.50 : 0.80);
  },

  getRunGoldAvailable() {
    if (!this.data) this.load();
    const g = Math.max(0, Math.floor(this.data.gold || 0));
    const runG = Math.max(0, Math.floor(this.data.runGoldAvailable || 0));
    if (runG > 0) return Math.max(runG, g);
    const achG = (this.data.achStats && this.data.achStats.totalGoldEarned) || 0;
    return Math.max(g, achG);
  },

  getRunPpAvailable() {
    if (!this.data) this.load();
    const p = this.getPP();
    const runP = Math.max(0, Math.floor(this.data.runPpAvailable || 0));
    if (runP > 0) return Math.max(runP, p);
    return Math.max(p, this.getTotalPpEarned());
  },

  getNewGamePlusCarryGold() {
    const rate = this.getNewGamePlusCarryRateForNext();
    return Math.max(50000, Math.round(this.getRunGoldAvailable() * rate));
  },

  getNewGamePlusCarryPP() {
    const rate = this.getNewGamePlusCarryRateForNext();
    return Math.round(this.getRunPpAvailable() * rate);
  },

  /**
   * 建構指定目標周目（targetRound >= 2）的繼承開局快照
   */
  buildPlaythroughSnapshotForTarget(targetRound) {
    if (!this.data) this.load();
    const tRound = Math.max(2, Math.floor(Number(targetRound) || 2));
    const prevRound = tRound - 1;
    const carryRate = window.SFTW.getNewGamePlusCarryRate
      ? window.SFTW.getNewGamePlusCarryRate(tRound)
      : (tRound === 2 ? 0.20 : tRound === 3 ? 0.50 : 0.80);
    const carryPartsLimit = window.SFTW.getNewGamePlusCarryPartsLimit
      ? window.SFTW.getNewGamePlusCarryPartsLimit(prevRound)
      : Math.min(10, prevRound * 2);
    const prevFactory = { 1: [], 2: [], 3: [], 4: [] };
    for (const g of [1, 2, 3, 4]) {
      prevFactory[g] = this.getFactoryGradeChoices ? this.getFactoryGradeChoices(g).slice() : [];
    }
    const prevRunGoldAvailable = this.getRunGoldAvailable();
    const prevRunPpAvailable = this.getRunPpAvailable();
    const carryGold = Math.max(50000, Math.round(prevRunGoldAvailable * carryRate));
    const carryPP = Math.round(prevRunPpAvailable * carryRate);
    const ownedPool = this.getNewGamePlusSelectableParts();
    const pilotKills = {};
    for (const [id, p] of Object.entries(this.data.pilots || {})) {
      if (p && typeof p.kills === "number" && p.kills > 0) {
        pilotKills[id] = p.kills;
      }
    }
    const prevSelectedRoute = this.data.selectedRoute || null;
    const prevFirstClearRoute = this.data.firstClearRoute || prevSelectedRoute || "A";
    const prevTrueEndingCleared = !!this.data.trueEndingCleared;
    const prevSecondPtCleared = !!(this.data.secondPlaythroughCleared || prevTrueEndingCleared || tRound >= 3);
    const prevGrandmaUnlocked = !!(this.data.grandmaAllyUnlocked || prevTrueEndingCleared);

    return {
      targetPlaythrough: tRound,
      carryRate,
      carryPartsLimit,
      carryGold,
      carryPP,
      prevRunGoldAvailable,
      prevRunPpAvailable,
      factoryChoices: prevFactory,
      partsPool: { ...ownedPool },
      pilotKills,
      firstClearRoute: prevFirstClearRoute,
      trueEndingCleared: prevTrueEndingCleared,
      secondPlaythroughCleared: prevSecondPtCleared,
      grandmaAllyUnlocked: prevGrandmaUnlocked,
      updatedAt: Date.now()
    };
  },

  /**
   * 僅保留目前最高周目（targetPlaythrough 最大）之繼承開局資料（低周目絕不覆蓋高周目！）
   */
  updateHighestPlaythroughSnapshot(targetRound, forceReplace = false) {
    if (!this.data) this.load();
    const tRound = Math.max(2, Math.floor(Number(targetRound) || 2));
    const cur = this.data.highestPlaythroughSnapshot;
    if (!forceReplace && cur && cur.targetPlaythrough > tRound) {
      return cur;
    }
    const snap = this.buildPlaythroughSnapshotForTarget(tRound);
    this.data.highestPlaythroughSnapshot = snap;
    return snap;
  },

  /**
   * 取得「周目按鈕」專用之最高周目資料（相容舊存檔自動推導，且只保留最高周目那一份！）
   */
  getHighestPlaythroughSnapshot() {
    if (!this.data) this.load();
    const curPt = this.getPlaythroughCount();
    const clearedThisRun25 = (this.data.clearedStages || []).some(c => Number(c) === 25 || String(c) === "25");
    const clearedThisRun26 = (this.data.clearedStages || []).some(c => Number(c) === 26 || String(c) === "26");
    const finishedCurrentRun = (curPt === 1 && clearedThisRun25)
      || (curPt >= 2 && (clearedThisRun26 || (clearedThisRun25 && !this.isTrueEndingEligible())));

    // 若本輪剛破關而尚未升級更高周目快照，立即推算並保留最高周目
    const curSnap = this.data.highestPlaythroughSnapshot;
    if (finishedCurrentRun) {
      const nextTarget = curPt + 1;
      if (!curSnap || curSnap.targetPlaythrough < nextTarget) {
        const built = this.updateHighestPlaythroughSnapshot(nextTarget);
        this.save();
        return built;
      }
    }
    if (curSnap && curSnap.targetPlaythrough >= 2) {
      return curSnap;
    }
    // 舊存檔相容：若已在第 2 周目以上或曾通關過第 25 話，自動建構對應周目快照
    if (curPt >= 2) {
      // 處於第 N 周目進行中：保留本輪開局基準（若有 lastClearPartsSnapshot 則沿用，且直接保留目前資金/PP 作為重開基準）
      const snap = this.buildPlaythroughSnapshotForTarget(curPt);
      const savedPool = (this.data.lastClearPartsSnapshot && Object.keys(this.data.lastClearPartsSnapshot).length > 0)
        ? { ...this.data.lastClearPartsSnapshot }
        : snap.partsPool;
      snap.partsPool = savedPool;
      snap.carryGold = Math.max(50000, this.getGold());
      snap.carryPP = Math.max(0, this.getPP());
      snap.prevRunGoldAvailable = Math.round(snap.carryGold / Math.max(0.1, snap.carryRate));
      snap.prevRunPpAvailable = Math.round(snap.carryPP / Math.max(0.1, snap.carryRate));
      this.data.highestPlaythroughSnapshot = snap;
      this.save();
      return snap;
    }
    if (this.canStartNewGamePlus()) {
      const built = this.updateHighestPlaythroughSnapshot(2);
      this.save();
      return built;
    }
    return null;
  },

  /**
   * 🔄 從「目前最高周目快照」重新開始該周目（讓玩家重新挑選要攜帶的零件，並只保留最高周目資料！）
   */
  startFromHighestPlaythrough(selectedPartIds = []) {
    const snap = this.getHighestPlaythroughSnapshot();
    if (!snap) return null;
    const savedSnap = JSON.parse(JSON.stringify(snap));

    const limit = savedSnap.carryPartsLimit || 2;
    const ownedPool = savedSnap.partsPool || {};
    const carryInv = {};
    let pickedTotal = 0;
    for (const pid of (Array.isArray(selectedPartIds) ? selectedPartIds : [])) {
      if (pickedTotal >= limit) break;
      if (!window.SFTW.PartsCatalog || !window.SFTW.PartsCatalog[pid]) continue;
      const avail = ownedPool[pid] || 0;
      const already = carryInv[pid] || 0;
      if (avail > already) {
        carryInv[pid] = already + 1;
        pickedTotal += 1;
      }
    }

    const prevTrueEnd = !!(this.data.trueEndingCleared || savedSnap.trueEndingCleared);
    const prevSecondPt = !!(this.data.secondPlaythroughCleared || savedSnap.secondPlaythroughCleared || prevTrueEnd || savedSnap.targetPlaythrough >= 3);
    const prevGrandma = !!(this.data.grandmaAllyUnlocked || savedSnap.grandmaAllyUnlocked || prevTrueEnd);

    this.resetNewGame();

    this.data.playthroughCount = savedSnap.targetPlaythrough;
    this.data.everClearedCampaign = true;
    this.data.firstClearRoute = savedSnap.firstClearRoute || "A";
    this.data.trueEndingCleared = prevTrueEnd;
    this.data.secondPlaythroughCleared = prevSecondPt;
    this.data.grandmaAllyUnlocked = prevGrandma;
    this.data.lastClearPartsSnapshot = { ...ownedPool };
    this.data.highestPlaythroughSnapshot = savedSnap;
    this.data.gold = savedSnap.carryGold;
    this.data.pp = savedSnap.carryPP;
    this.data.runGoldAvailable = savedSnap.carryGold;
    this.data.runPpAvailable = savedSnap.carryPP;
    this.data.pilotCommonSkills = {};
    this.data.factoryChoices = {
      1: (savedSnap.factoryChoices && savedSnap.factoryChoices[1]) ? savedSnap.factoryChoices[1].slice() : [],
      2: (savedSnap.factoryChoices && savedSnap.factoryChoices[2]) ? savedSnap.factoryChoices[2].slice() : [],
      3: (savedSnap.factoryChoices && savedSnap.factoryChoices[3]) ? savedSnap.factoryChoices[3].slice() : [],
      4: (savedSnap.factoryChoices && savedSnap.factoryChoices[4]) ? savedSnap.factoryChoices[4].slice() : []
    };
    this.data.partsInventory = carryInv;
    this.data.equippedParts = {};

    for (const [id, k] of Object.entries(savedSnap.pilotKills || {})) {
      if (!k || k <= 0) continue;
      if (!this.data.pilots[id]) this.data.pilots[id] = this.buildDefaultPilotState(id);
      this.data.pilots[id].kills = k;
    }

    this.checkAchievements(false);
    this.save();
    return {
      playthroughCount: this.data.playthroughCount,
      carryRate: savedSnap.carryRate,
      carryPartsLimit: limit,
      prevRunGoldAvailable: savedSnap.prevRunGoldAvailable,
      prevRunPpAvailable: savedSnap.prevRunPpAvailable,
      carryGold: savedSnap.carryGold,
      carryPP: savedSnap.carryPP,
      factoryChoices: this.data.factoryChoices,
      carryParts: { ...carryInv }
    };
  },

  /**
   * 開始「🔄 下一輪（多周目 NG+）」：
   * 1. 保留工廠 GRADE 1～4 已解鎖項目（第 2 輪 2/3、第 3 輪起 3/3 共 12/12）
   * 2. 正統機戰滾雪球繼承上一輪總可用資金與 PP：2 周目 20%、3 周目 50%、4 周目以上 80%（資金保底 50,000 G）
   * 3. 階梯遞增零件攜帶上限：1→2周目 2 件、2→3周目 4 件、3→4周目 6 件、4→5周目 8 件、5→6周目以上最多 10 件
   * 4. 共通技能不跨周目保留（重置為 6 格空槽），全員擊破數、圖鑑與成就永久保留！
   */
  startNewGamePlus(selectedPartIds = []) {
    if (!this.data) this.load();
    const prevPlaythrough = Math.max(1, Math.floor(this.data.playthroughCount || 1));
    const nextPlaythrough = prevPlaythrough + 1;
    this.updateHighestPlaythroughSnapshot(nextPlaythrough, false);
    const snapForRun = this.buildPlaythroughSnapshotForTarget(nextPlaythrough);
    const prevFactory = snapForRun.factoryChoices;
    const carryRate = snapForRun.carryRate;
    const prevRunGoldAvailable = snapForRun.prevRunGoldAvailable;
    const prevRunPpAvailable = snapForRun.prevRunPpAvailable;
    const totalPpEarned = this.getTotalPpEarned ? this.getTotalPpEarned() : Math.max(0, Math.floor(this.data.pp || 0));
    const carryGold = snapForRun.carryGold;
    const carryPP = snapForRun.carryPP;
    const prevFirstClearRoute = snapForRun.firstClearRoute;
    const prevTrueEndingCleared = snapForRun.trueEndingCleared;
    const prevSecondPtCleared = snapForRun.secondPlaythroughCleared;
    const prevGrandmaUnlocked = snapForRun.grandmaAllyUnlocked;
    const prevPilots = JSON.parse(JSON.stringify(this.data.pilots || {}));
    const ownedPool = snapForRun.partsPool;
    const limit = snapForRun.carryPartsLimit;

    // 驗證挑選之繼承零件（2/4/6/8/10 件階梯上限，不可超出實際擁有數量）
    const carryInv = {};
    let pickedTotal = 0;
    for (const pid of (Array.isArray(selectedPartIds) ? selectedPartIds : [])) {
      if (pickedTotal >= limit) break;
      if (!window.SFTW.PartsCatalog || !window.SFTW.PartsCatalog[pid]) continue;
      const avail = ownedPool[pid] || 0;
      const already = carryInv[pid] || 0;
      if (avail > already) {
        carryInv[pid] = already + 1;
        pickedTotal += 1;
      }
    }

    // 先以標準重開保留圖鑑／成就／最高周目快照／跨輪紀錄
    this.resetNewGame();

    // 套用多周目滾雪球繼承（直接寫入 carryGold/carryPP，並以此作為本輪 runAvailable 起點；共通技能清空不保留！）
    this.data.playthroughCount = nextPlaythrough;
    this.data.everClearedCampaign = true;
    this.data.firstClearRoute = prevFirstClearRoute;
    this.data.trueEndingCleared = prevTrueEndingCleared;
    this.data.secondPlaythroughCleared = prevSecondPtCleared;
    this.data.grandmaAllyUnlocked = prevGrandmaUnlocked;
    this.data.lastClearPartsSnapshot = { ...ownedPool };
    this.data.gold = carryGold;
    this.data.pp = carryPP;
    this.data.runGoldAvailable = carryGold;
    this.data.runPpAvailable = carryPP;
    this.data.pilotCommonSkills = {};
    this.data.factoryChoices = prevFactory;
    this.data.partsInventory = carryInv;
    this.data.equippedParts = {};

    // 保留所有駕駛員擊破數（等級／六維回到初階以便享受養成，擊破數永久繼承助於累積 ACE）
    for (const [id, oldP] of Object.entries(prevPilots)) {
      if (!oldP || typeof oldP.kills !== "number" || oldP.kills <= 0) continue;
      if (!this.data.pilots[id]) {
        this.data.pilots[id] = this.buildDefaultPilotState(id);
      }
      this.data.pilots[id].kills = oldP.kills;
    }

    this.checkAchievements(false);
    this.save();
    return {
      playthroughCount: this.data.playthroughCount,
      carryRate,
      carryPartsLimit: limit,
      prevRunGoldAvailable,
      prevRunPpAvailable,
      carryGold,
      carryPP,
      totalPpEarned,
      factoryChoices: {
        1: prevFactory[1].slice(),
        2: prevFactory[2].slice(),
        3: prevFactory[3].slice(),
        4: prevFactory[4].slice()
      },
      carryParts: { ...carryInv }
    };
  },

  _inTowerMode: false,
  _mainBackupData: null,

  isInTowerMode() {
    return !!this._inTowerMode;
  },

  /**
   * 🗼 進入《外婆的試煉塔》完全隔離沙盒（完整備份主線資料，所有操作只寫入 sftw_tower_save_v1，絕不污染主線！）
   */
  enterTowerSandbox(sandboxData) {
    if (!this.data) this.load();
    if (!this._inTowerMode) {
      this._mainBackupData = JSON.parse(JSON.stringify(this.data));
      this._inTowerMode = true;
    }
    this.data = sandboxData;
    return this.data;
  },

  /**
   * 🗼 離開《外婆的試煉塔》並 100% 還原主線存檔資料
   */
  exitTowerSandbox() {
    if (!this._inTowerMode) return;
    if (window.SFTW.Tower && window.SFTW.Tower.saveData && this.data && this.data.isTowerSandbox) {
      window.SFTW.Tower.saveData.prepSandbox = this.data;
      window.SFTW.Tower.save();
    }
    this._inTowerMode = false;
    if (this._mainBackupData) {
      this.data = this._mainBackupData;
      this._mainBackupData = null;
    } else {
      this.load();
    }
  },

  save() {
    if (!this.data) return;
    if (this._inTowerMode) {
      if (window.SFTW.Tower && window.SFTW.Tower.saveData && this.data.isTowerSandbox) {
        window.SFTW.Tower.saveData.prepSandbox = this.data;
        window.SFTW.Tower.save();
      }
      return;
    }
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
      this.checkAchievements(true);
      this.save();
    }
  },

  isDiscovered(codexId) {
    if (!this.data) this.load();
    if (window.SFTW.TEST_UNLOCK_ALL_CODEX) return true;
    return this.data.discovered.includes(codexId);
  },

  getCodexProgress() {
    if (!this.data) this.load();
    const all = window.SFTW.CodexIds || [];
    const found = window.SFTW.TEST_UNLOCK_ALL_CODEX
      ? all.length
      : all.filter(id => this.data.discovered.includes(id)).length;
    const total = all.length || 1;
    return {
      found,
      total,
      percent: Math.round((found / total) * 100)
    };
  },

  hasClearedStage(stageId) {
    if (!this.data) this.load();
    const cleared = this.data.clearedStages || [];
    const targetStr = String(stageId);
    if (cleared.some(c => String(c) === targetStr)) return true;
    if (typeof stageId === "number") {
      const nums = cleared.map(c => window.SFTW.getStageOrderNum(c));
      const maxCleared = nums.length ? Math.max(...nums) : 0;
      if (maxCleared >= stageId) return true;
      if (window.SFTW.getStageOrderNum(this.data.lastStageId) > stageId || window.SFTW.getStageOrderNum(this.data.currentStageId) > stageId) return true;
    }
    return false;
  },

  /**
   * 取得「跨輪次所有曾經通關過的關卡」集合（用於流程圖打勾、大綱解鎖與全 29 關成就）
   */
  getEverClearedSet() {
    if (!this.data) this.load();
    const set = new Set();
    const addList = (arr) => {
      if (!Array.isArray(arr)) return;
      for (const c of arr) {
        set.add(String(window.SFTW.normalizeStageId ? window.SFTW.normalizeStageId(c) : c));
      }
    };
    addList(this.data.everClearedStages);
    addList(this.data.clearedStages);
    return set;
  },

  hasEverClearedStage(stageId) {
    if (!this.data) this.load();
    const norm = String(window.SFTW.normalizeStageId ? window.SFTW.normalizeStageId(stageId) : stageId);
    return this.getEverClearedSet().has(norm);
  },

  getUpgradeKey(templateId) {
    const tpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[templateId];
    return (tpl && tpl.syncUpgradeKey) ? tpl.syncUpgradeKey : templateId;
  },

  /**
   * 取得指定關卡「正在另一條路線出勤、暫時不在本隊」的機體集合（僅適用於第 11～14 話分兵期間！）
   */
  getAwayRouteUnits(stageId) {
    const s = String(stageId || "").trim().toUpperCase();
    const cfg = window.SFTW.ROUTE_SPLIT_CONFIG;
    if (!cfg) return new Set();
    if (/^(11|12|13|14)A$/.test(s)) return new Set(cfg.B);
    if (/^(11|12|13|14)B$/.test(s)) return new Set(cfg.A);
    return new Set();
  },

  getUnitAwayInfo(unitId, stageId) {
    if (this._inTowerMode) return { away: false, otherRoute: null, label: "" };
    const s = String(stageId || "").trim().toUpperCase();
    const awaySet = this.getAwayRouteUnits(s);
    if (!awaySet.has(unitId)) return { away: false, otherRoute: null, label: "" };
    const otherRoute = s.endsWith("A") ? "B" : "A";
    return {
      away: true,
      otherRoute,
      label: `🛫 ${otherRoute} 路線出勤中（第 14 話合流歸隊）`
    };
  },

  /**
   * 嚴格檢查格納庫名單：確保任何尚未通關對應入隊話數的新機體絕不會提前出現在格納庫（含路線分歧把關！）
   */
  sanitizeRoster(targetStageId = null) {
    if (this._inTowerMode) return;
    if (!this.data) this.load();
    const cleared = Array.isArray(this.data.clearedStages) ? this.data.clearedStages : [];
    const clearedNums = cleared.map(c => window.SFTW.getStageOrderNum(c));
    const clearedStrSet = new Set(cleared.map(c => String(c).toUpperCase()));
    const maxCleared = clearedNums.length ? Math.max(...clearedNums) : 0;
    const refStage = targetStageId !== null && targetStageId !== undefined
      ? targetStageId
      : (this.data.lastStageId || this.data.currentStageId || 1);
    const effectiveStage = Math.max(
      window.SFTW.getStageOrderNum(refStage),
      maxCleared + 1
    );
    const route = this.data.selectedRoute || (String(refStage).toUpperCase().endsWith("B") ? "B" : "A");

    const isAllowed = (id) => {
      if (id === "redhood" || id === "pinocchio") return true;
      if (id === "brickpig") return clearedNums.includes(2) || maxCleared >= 2 || effectiveStage > 2;
      if (id === "scarecrow") return clearedNums.includes(3) || maxCleared >= 3 || effectiveStage > 3;
      if (id === "tinman") return clearedNums.includes(4) || maxCleared >= 4 || effectiveStage > 4;
      if (id === "lion") return clearedNums.includes(5) || maxCleared >= 5 || effectiveStage > 5;
      if (id === "cinderella") return clearedNums.includes(6) || maxCleared >= 6 || effectiveStage > 6;
      if (id === "strawpig") {
        // 第 6 話內若已於戰場當場說得，或已過第 6 話皆允許保留
        return clearedNums.includes(6) || maxCleared >= 6 || effectiveStage > 6
          || !!(this.data.achStats && this.data.achStats.persuadedStrawpig && effectiveStage >= 6);
      }
      if (id === "sleepingbeauty") return clearedNums.includes(7) || maxCleared >= 7 || effectiveStage > 7;
      if (id === "woodpig") {
        if (clearedStrSet.has("11A") || clearedStrSet.has("14B") || maxCleared >= 14 || effectiveStage >= 15) return true;
        return route === "A" && effectiveStage > 11;
      }
      if (id === "mermaid") {
        if (clearedStrSet.has("11B") || clearedStrSet.has("14A") || maxCleared >= 14 || effectiveStage >= 15) return true;
        return route === "B" && effectiveStage > 11;
      }
      if (id === "alice") {
        if (clearedStrSet.has("13B") || clearedStrSet.has("14A") || maxCleared >= 14 || effectiveStage >= 15) return true;
        return route === "B" && effectiveStage > 13;
      }
      if (id === "snowwhite") {
        return clearedStrSet.has("14A") || clearedStrSet.has("14B") || maxCleared >= 14 || effectiveStage >= 15;
      }
      if (id === "hansel" || id === "gretel") {
        return clearedNums.includes(16) || maxCleared >= 16 || effectiveStage > 16;
      }
      if (id === "grandma_ally") {
        const pCount = Math.max(1, Math.floor((this.data && this.data.playthroughCount) || 1));
        const grandmaPerm = !!(this.data && (this.data.grandmaAllyUnlocked || this.data.trueEndingCleared || clearedStrSet.has("26")));
        if (pCount >= 2 && (clearedNums.includes(25) || maxCleared >= 25 || effectiveStage >= 26)) return true;
        if (pCount >= 3 && grandmaPerm && (clearedNums.includes(8) || maxCleared >= 8 || effectiveStage >= 8)) return true;
        return false;
      }
      return true;
    };

    const beforeLen = (this.data.roster || []).length;
    this.data.roster = (this.data.roster || ["redhood", "pinocchio"]).filter(isAllowed);
    if (this.data.roster.length === 0) this.data.roster = ["redhood", "pinocchio"];
    if (this.data.roster.length !== beforeLen) {
      this.save();
    }
    return this.data.roster;
  },

  unlockUnit(templateId) {
    if (!this.data) this.load();
    const tpl = window.SFTW.UnitTemplates[templateId];
    if (!tpl) return;
    this.discoverUnit(templateId);
    if (!this.data.roster.includes(templateId)) {
      this.data.roster.push(templateId);
    }
    const upKey = this.getUpgradeKey(templateId);
    if (!this.data.upgrades[upKey]) {
      this.data.upgrades[upKey] = { hp: 0, armor: 0, accuracy: 0, mobility: 0, weapon: 0 };
    }
    if (!this.data.pilots[templateId]) {
      this.data.pilots[templateId] = this.buildDefaultPilotState(templateId);
    }
    // 雙核變形機（糖果屋兄妹 hansel ⇄ gretel）：解鎖其中一體時，另一形態同步登錄至格納庫與圖鑑！
    if (tpl.transformPair && window.SFTW.UnitTemplates[tpl.transformPair] && !this.data.roster.includes(tpl.transformPair)) {
      const pairId = tpl.transformPair;
      this.discoverUnit(pairId);
      this.data.roster.push(pairId);
      if (!this.data.pilots[pairId]) {
        this.data.pilots[pairId] = this.buildDefaultPilotState(pairId);
      }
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
    if (amount > 0) {
      this.data.runGoldAvailable = Math.max(0, Math.floor(this.data.runGoldAvailable || 0)) + Math.round(amount);
      if (!this.data.achStats) this.data.achStats = { totalGoldEarned: 0, maxSingleDamage: 0, totalRepairs: 0, totalTransforms: 0, persuadedStrawpig: false };
      this.data.achStats.totalGoldEarned = (this.data.achStats.totalGoldEarned || 0) + amount;
    }
    this.checkAchievements(true);
    this.save();
    return this.data.gold;
  },

  // ==================== 🏭 外婆的秘密工廠（PP 與 GRADE 1～4，多周目累加開放至 12/12 完全體） ====================
  getPP() {
    if (!this.data) this.load();
    return Math.max(0, Math.floor(this.data.pp || 0));
  },

  getTotalPpEarned() {
    if (!this.data) this.load();
    const st = this.ensureAchStats();
    if (typeof st.totalPpEarned === "number" && st.totalPpEarned > 0) {
      return Math.floor(st.totalPpEarned);
    }
    let spent = 0;
    for (const gm of (window.SFTW.FactoryGrades || [])) {
      const cnt = this.getFactoryGradeChoices ? this.getFactoryGradeChoices(gm.grade).length : 0;
      spent += cnt * (gm.cost || 0);
    }
    return Math.max(0, this.getPP() + spent);
  },

  addPP(amount) {
    if (!this.data) this.load();
    const delta = Math.round(Number(amount) || 0);
    this.data.pp = Math.max(0, Math.floor((this.data.pp || 0) + delta));
    if (delta > 0) {
      this.data.runPpAvailable = Math.max(0, Math.floor(this.data.runPpAvailable || 0)) + delta;
      const st = this.ensureAchStats();
      st.totalPpEarned = Math.max(0, Math.floor(st.totalPpEarned || 0)) + delta;
    }
    this.save();
    return this.data.pp;
  },

  // ==================== ⭐ PP 共通技能（每人 6 格・不可拆除可取代・跨周目重置） ====================
  getPilotCommonSkillSlots(templateId) {
    if (!this.data) this.load();
    if (!this.data.pilotCommonSkills || typeof this.data.pilotCommonSkills !== "object") {
      this.data.pilotCommonSkills = {};
    }
    const key = window.SFTW.getCommonSkillStorageKey
      ? window.SFTW.getCommonSkillStorageKey(templateId)
      : (String(templateId || "").startsWith("redhood") ? "redhood" : (templateId === "gretel" ? "hansel" : templateId));
    const maxS = window.SFTW.MAX_COMMON_SKILL_SLOTS || 6;
    const raw = Array.isArray(this.data.pilotCommonSkills[key]) ? this.data.pilotCommonSkills[key] : [];
    const slots = [];
    for (let i = 0; i < maxS; i++) {
      const sid = raw[i];
      slots.push((sid && window.SFTW.CommonSkills && window.SFTW.CommonSkills[sid]) ? sid : null);
    }
    this.data.pilotCommonSkills[key] = slots;
    return slots.slice();
  },

  getPilotCommonSkills(templateId) {
    return this.getPilotCommonSkillSlots(templateId).filter(Boolean);
  },

  /**
   * 以全隊共享 PP 購買並裝備共通技能至指定角色（裝上不可拆除，但可用新技能覆蓋取代指定格位）
   */
  buyCommonSkill(templateId, skillId, replaceSlotIndex = null) {
    if (!this.data) this.load();
    const skill = window.SFTW.getCommonSkill ? window.SFTW.getCommonSkill(skillId) : null;
    if (!skill) return { ok: false, reason: "找不到該共通技能！" };
    const key = window.SFTW.getCommonSkillStorageKey
      ? window.SFTW.getCommonSkillStorageKey(templateId)
      : (String(templateId || "").startsWith("redhood") ? "redhood" : (templateId === "gretel" ? "hansel" : templateId));
    const maxS = window.SFTW.MAX_COMMON_SKILL_SLOTS || 6;
    const slots = this.getPilotCommonSkillSlots(key);
    if (slots.includes(skillId)) {
      return { ok: false, reason: `已裝備【${skill.name}】，同一駕駛員不可重複裝備相同技能！` };
    }
    let targetIdx = null;
    if (replaceSlotIndex !== null && replaceSlotIndex !== undefined) {
      const idx = Math.floor(Number(replaceSlotIndex));
      if (idx < 0 || idx >= maxS) return { ok: false, reason: "指定的技能槽位無效！" };
      targetIdx = idx;
    } else {
      targetIdx = slots.findIndex(s => !s);
      if (targetIdx < 0) {
        return { ok: false, reason: "6 格共通技能槽已滿！請先選擇一個現有技能槽進行覆蓋取代。" };
      }
    }
    const cost = Math.max(0, Math.floor(skill.cost || 0));
    if (this.getPP() < cost) {
      return { ok: false, reason: `PP 不足！（需要 ${cost} PP，目前僅有 ${this.getPP()} PP）` };
    }
    const replacedSkillId = slots[targetIdx] || null;
    slots[targetIdx] = skillId;
    this.data.pilotCommonSkills[key] = slots;
    this.data.pp = Math.max(0, this.getPP() - cost);

    // 若剛裝備【王牌速成】，立即檢查是否已達 40 殺解鎖 ACE 成就！
    if (skillId === "ace_prodigy") {
      const req = this.getPilotAceThreshold(key);
      const p = this.getPilotProgress(key);
      const achSt = this.ensureAchStats();
      if ((p.kills || 0) >= req) {
        if (!achSt.acePilots.includes(key)) achSt.acePilots.push(key);
        const tpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[key];
        if (tpl && tpl.transformPair && !achSt.acePilots.includes(tpl.transformPair)) {
          achSt.acePilots.push(tpl.transformPair);
        }
      }
      this.checkAchievements(true);
    }
    this.save();
    return {
      ok: true,
      slotIndex: targetIdx,
      replacedSkillId,
      replacedSkill: replacedSkillId ? window.SFTW.getCommonSkill(replacedSkillId) : null,
      skill,
      cost,
      remainingPP: this.getPP(),
      slots: slots.slice()
    };
  },

  // ==================== 💪 駕駛員六維屬性 PP 養成（150 PP → 指定六維 +5，上限 400） ====================
  getPilotTrainedStats(templateId) {
    if (!this.data) this.load();
    const key = String(templateId || "").startsWith("redhood") ? "redhood" : templateId;
    const p = this.getPilotProgress(key);
    const base = { melee: 0, shooting: 0, evasion: 0, accuracy: 0, defense: 0, skill: 0 };
    if (!p.trainedStats || typeof p.trainedStats !== "object") {
      p.trainedStats = { ...base };
    }
    return { ...base, ...p.trainedStats };
  },

  trainPilotStat(templateId, statKey) {
    if (!this.data) this.load();
    if (this._inTowerMode) {
      return { ok: false, reason: "試煉塔整備室六維統一 400，屬性突破 400 請透過塔內肉鴿 BUFF 達成！" };
    }
    const meta = (window.SFTW.PilotStatMeta || []).find(m => m.key === statKey);
    if (!meta) return { ok: false, reason: "無效的屬性項目！" };
    const key = String(templateId || "").startsWith("redhood") ? "redhood" : templateId;
    const tpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[key];
    if (!tpl || tpl.faction !== "player") return { ok: false, reason: "找不到該我方駕駛員！" };

    const cfg = window.SFTW.PilotTrainingConfig || { cost: 150, gain: 5, maxStat: window.SFTW.MAX_PILOT_STAT || 400 };
    const cost = Math.max(1, Math.floor(cfg.cost || 150));
    const gain = Math.max(1, Math.floor(cfg.gain || 5));
    const maxStat = Math.max(1, Math.floor(cfg.maxStat || window.SFTW.MAX_PILOT_STAT || 400));

    const p = this.getPilotProgress(key);
    if (!p.stats) p.stats = this.buildDefaultPilotState(key).stats;
    if (!p.trainedStats || typeof p.trainedStats !== "object") {
      p.trainedStats = { melee: 0, shooting: 0, evasion: 0, accuracy: 0, defense: 0, skill: 0 };
    }

    const before = Math.floor(p.stats[statKey] || 100);
    if (before >= maxStat) {
      return { ok: false, reason: `【${meta.label}】已達上限 ${maxStat}！` };
    }
    if (this.getPP() < cost) {
      return { ok: false, reason: `PP 不足！（需要 ${cost} PP，目前僅有 ${this.getPP()} PP）` };
    }

    const after = Math.min(maxStat, before + gain);
    const actualGain = after - before;
    p.stats[statKey] = after;
    p.trainedStats[statKey] = (p.trainedStats[statKey] || 0) + actualGain;
    this.data.pp = Math.max(0, this.getPP() - cost);
    this.save();

    return {
      ok: true,
      pilotId: key,
      statKey,
      statLabel: meta.label,
      statIcon: meta.icon || "💪",
      before,
      after,
      gained: actualGain,
      cost,
      remainingPP: this.getPP(),
      trainedStats: { ...p.trainedStats }
    };
  },

  getMaxFactoryChoicesPerGrade() {
    if (!this.data) this.load();
    const round = Math.max(1, Math.floor((this.data && this.data.playthroughCount) || 1));
    return Math.min(3, round);
  },

  getFactoryChoices() {
    if (!this.data) this.load();
    if (!this.data.factoryChoices || typeof this.data.factoryChoices !== "object") {
      this.data.factoryChoices = { 1: [], 2: [], 3: [], 4: [] };
    }
    for (const g of [1, 2, 3, 4]) {
      const raw = this.data.factoryChoices[g] !== undefined ? this.data.factoryChoices[g] : this.data.factoryChoices[String(g)];
      if (Array.isArray(raw)) {
        this.data.factoryChoices[g] = Array.from(new Set(raw.map(v => String(v || "").toUpperCase()).filter(v => v === "A" || v === "B" || v === "C")));
      } else if (typeof raw === "string" && (raw === "A" || raw === "B" || raw === "C")) {
        this.data.factoryChoices[g] = [raw];
      } else {
        this.data.factoryChoices[g] = [];
      }
    }
    return this.data.factoryChoices;
  },

  getFactoryGradeChoices(grade) {
    const fc = this.getFactoryChoices();
    const arr = fc[Number(grade)];
    return Array.isArray(arr) ? arr : [];
  },

  // 向下相容舊呼叫：回傳該階第一個已啟用選項（無則回傳 null）
  getFactoryChoice(grade) {
    const arr = this.getFactoryGradeChoices(grade);
    return arr.length > 0 ? arr[0] : null;
  },

  hasFactoryOption(grade, choiceKey) {
    const k = String(choiceKey || "").toUpperCase();
    return this.getFactoryGradeChoices(grade).includes(k);
  },

  getUnlockedFactoryGradeCount() {
    return [1, 2, 3, 4].filter(g => this.getFactoryGradeChoices(g).length > 0).length;
  },

  getUnlockedFactoryOptionCount() {
    return [1, 2, 3, 4].reduce((sum, g) => sum + this.getFactoryGradeChoices(g).length, 0);
  },

  getEverUnlockedFactoryOptions() {
    if (!this.data) this.load();
    const st = this.ensureAchStats();
    const set = new Set(Array.isArray(st.unlockedFactoryOptions) ? st.unlockedFactoryOptions : []);
    for (const g of [1, 2, 3, 4]) {
      for (const k of this.getFactoryGradeChoices(g)) {
        set.add(`${g}${k}`);
      }
    }
    return set;
  },

  canPurchaseFactoryGrade(grade, choiceKey = null) {
    if (!this.data) this.load();
    const gNum = Number(grade);
    const meta = (window.SFTW.FactoryGrades || []).find(item => item.grade === gNum);
    if (!meta) return { ok: false, reason: "無效的工廠階段" };
    const chosenList = this.getFactoryGradeChoices(gNum);
    const key = choiceKey ? String(choiceKey).toUpperCase() : null;
    if (key && chosenList.includes(key)) {
      return { ok: false, reason: `GRADE ${gNum}-${key} 已啟用！` };
    }
    const maxPerGrade = this.getMaxFactoryChoicesPerGrade();
    if (chosenList.length >= 3) {
      return { ok: false, reason: `GRADE ${gNum} 全部 3 項皆已解鎖！` };
    }
    if (chosenList.length >= maxPerGrade) {
      return { ok: false, reason: `目前第 ${this.data.playthroughCount || 1} 周目每階上限 ${maxPerGrade}/3 項（進入第 ${maxPerGrade + 1} 周目可再解鎖下 1 項）` };
    }
    if (gNum > 1 && this.getFactoryGradeChoices(gNum - 1).length === 0) {
      return { ok: false, reason: `請先解鎖 GRADE ${gNum - 1}` };
    }
    if (this.getPP() < meta.cost) {
      return { ok: false, reason: `PP 不足（需要 ${meta.cost.toLocaleString()} PP）` };
    }
    return { ok: true, cost: meta.cost };
  },

  purchaseFactoryGrade(grade, choiceKey) {
    if (!this.data) this.load();
    const gNum = Number(grade);
    const key = String(choiceKey || "").toUpperCase();
    const check = this.canPurchaseFactoryGrade(gNum, key);
    if (!check.ok) return check;
    const opt = window.SFTW.getFactoryOptionMeta ? window.SFTW.getFactoryOptionMeta(gNum, key) : null;
    if (!opt) return { ok: false, reason: "無效的選項" };

    this.data.pp = Math.max(0, this.getPP() - check.cost);
    const fc = this.getFactoryChoices();
    if (!fc[gNum].includes(key)) {
      fc[gNum].push(key);
    }

    const st = this.ensureAchStats();
    const unlockedCnt = this.getUnlockedFactoryGradeCount();
    if (unlockedCnt > (st.maxFactoryGrades || 0)) {
      st.maxFactoryGrades = unlockedCnt;
    }
    const optCode = `${gNum}${key}`;
    if (!st.unlockedFactoryOptions.includes(optCode)) {
      st.unlockedFactoryOptions.push(optCode);
    }

    this.checkAchievements(true);
    this.save();
    return {
      ok: true,
      grade: gNum,
      choiceKey: key,
      option: opt,
      remainingPP: this.data.pp,
      totalUnlockedOptions: this.getEverUnlockedFactoryOptions().size
    };
  },

  // ==================== 🧩 強化零件系統（每機 2 格插槽） ====================
  getPartInventory() {
    if (!this.data) this.load();
    if (!this.data.partsInventory || typeof this.data.partsInventory !== "object") {
      this.data.partsInventory = {};
    }
    return this.data.partsInventory;
  },

  getPartInventoryCount(partId) {
    const inv = this.getPartInventory();
    return Math.max(0, Math.floor(inv[partId] || 0));
  },

  addPart(partId, count = 1) {
    if (!this.data) this.load();
    if (!window.SFTW.PartsCatalog || !window.SFTW.PartsCatalog[partId] || count <= 0) return false;
    const inv = this.getPartInventory();
    inv[partId] = (inv[partId] || 0) + Math.floor(count);
    this.save();
    return true;
  },

  getEquippedParts(templateId) {
    if (!this.data) this.load();
    if (!this.data.equippedParts || typeof this.data.equippedParts !== "object") {
      this.data.equippedParts = {};
    }
    const upKey = this.getUpgradeKey(templateId);
    const arr = Array.isArray(this.data.equippedParts[upKey]) ? this.data.equippedParts[upKey] : [];
    const maxSlots = window.SFTW.MAX_PART_SLOTS || 2;
    const result = [];
    for (let i = 0; i < maxSlots; i++) {
      const pid = arr[i] || null;
      result.push((pid && window.SFTW.PartsCatalog && window.SFTW.PartsCatalog[pid]) ? pid : null);
    }
    return result;
  },

  getAllOwnedPartsSummary() {
    if (!this.data) this.load();
    const summary = {};
    const inv = this.getPartInventory();
    for (const [pid, cnt] of Object.entries(inv)) {
      if (window.SFTW.PartsCatalog && window.SFTW.PartsCatalog[pid] && cnt > 0) {
        summary[pid] = (summary[pid] || 0) + Math.floor(cnt);
      }
    }
    const eqMap = this.data.equippedParts || {};
    for (const arr of Object.values(eqMap)) {
      if (!Array.isArray(arr)) continue;
      for (const pid of arr) {
        if (pid && window.SFTW.PartsCatalog && window.SFTW.PartsCatalog[pid]) {
          summary[pid] = (summary[pid] || 0) + 1;
        }
      }
    }
    return summary;
  },

  equipPart(templateId, slotIndex, partId) {
    if (!this.data) this.load();
    const maxSlots = window.SFTW.MAX_PART_SLOTS || 2;
    const sIdx = Number(slotIndex);
    if (sIdx < 0 || sIdx >= maxSlots) return { ok: false, reason: "無效的插槽位置" };
    if (!window.SFTW.PartsCatalog || !window.SFTW.PartsCatalog[partId]) {
      return { ok: false, reason: "無效的強化零件" };
    }
    const upKey = this.getUpgradeKey(templateId);
    const current = this.getEquippedParts(templateId);
    if (current[sIdx] === partId) {
      return { ok: true, equipped: current };
    }
    // 防疊爆限制：同一機體不可裝兩顆同名零件
    for (let i = 0; i < maxSlots; i++) {
      if (i !== sIdx && current[i] === partId) {
        return { ok: false, reason: "同一機體不可裝備兩顆同名零件！" };
      }
    }
    const inv = this.getPartInventory();
    if ((inv[partId] || 0) <= 0) {
      return { ok: false, reason: "背包中已無此零件庫存！" };
    }
    // 原槽位若有零件先退回背包
    const prevPart = current[sIdx];
    if (prevPart) {
      inv[prevPart] = (inv[prevPart] || 0) + 1;
    }
    inv[partId] -= 1;
    if (inv[partId] <= 0) delete inv[partId];
    current[sIdx] = partId;
    this.data.equippedParts[upKey] = current;
    this.save();
    return { ok: true, equipped: current };
  },

  unequipPart(templateId, slotIndex) {
    if (!this.data) this.load();
    const maxSlots = window.SFTW.MAX_PART_SLOTS || 2;
    const sIdx = Number(slotIndex);
    if (sIdx < 0 || sIdx >= maxSlots) return { ok: false, reason: "無效的插槽位置" };
    const upKey = this.getUpgradeKey(templateId);
    const current = this.getEquippedParts(templateId);
    const prevPart = current[sIdx];
    if (!prevPart) return { ok: true, equipped: current };
    const inv = this.getPartInventory();
    inv[prevPart] = (inv[prevPart] || 0) + 1;
    current[sIdx] = null;
    this.data.equippedParts[upKey] = current;
    this.save();
    return { ok: true, removed: prevPart, equipped: current };
  },

  getUnitPartsEffects(templateId) {
    const equipped = this.getEquippedParts(templateId).filter(Boolean);
    return window.SFTW.aggregatePartsEffects
      ? window.SFTW.aggregatePartsEffects(equipped)
      : { hp: 0, armor: 0, mechAccuracy: 0, mobility: 0, move: 0, maxSp: 0, rangeBonus: 0, critBonus: 0, critMultBonus: 0, allDmgPct: 0, damageTakenPct: 0, goldBonusPct: 0, repairHealPct: 0, hpRegenPct: 0, spRegen: 0 };
  },

  ensureAchStats() {
    if (!this.data) this.load();
    if (!Array.isArray(this.data.achievements)) this.data.achievements = [];
    if (!Array.isArray(this.data.everClearedStages)) this.data.everClearedStages = [];
    if (!this.data.runStageTurns || typeof this.data.runStageTurns !== "object") this.data.runStageTurns = {};
    if (!this.data.achStats) {
      this.data.achStats = {
        totalGoldEarned: this.data.gold || 0,
        maxSingleDamage: 0,
        maxUpgradeSlots: 0,
        maxPilotKills: 0,
        fullUpgradedUnits: [],
        acePilots: [],
        bestClearTurns: 0,
        triggeredBattleDialogueKeys: [],
        totalEvades: 0,
        totalPlaySeconds: 0,
        totalRepairs: 0,
        persuadedStrawpig: false
      };
    }
    if (typeof this.data.achStats.maxUpgradeSlots !== "number") this.data.achStats.maxUpgradeSlots = 0;
    if (typeof this.data.achStats.maxPilotKills !== "number") this.data.achStats.maxPilotKills = 0;
    if (typeof this.data.achStats.totalPpEarned !== "number") this.data.achStats.totalPpEarned = Math.max(0, Math.floor(this.data.pp || 0));
    if (!Array.isArray(this.data.achStats.unlockedFactoryOptions)) this.data.achStats.unlockedFactoryOptions = [];
    if (!Array.isArray(this.data.achStats.fullUpgradedUnits)) this.data.achStats.fullUpgradedUnits = [];
    if (!Array.isArray(this.data.achStats.acePilots)) this.data.achStats.acePilots = [];
    if (typeof this.data.achStats.bestClearTurns !== "number") this.data.achStats.bestClearTurns = 0;
    if (!Array.isArray(this.data.achStats.triggeredBattleDialogueKeys)) this.data.achStats.triggeredBattleDialogueKeys = [];
    if (typeof this.data.achStats.totalEvades !== "number") this.data.achStats.totalEvades = 0;
    if (typeof this.data.achStats.totalPlaySeconds !== "number") this.data.achStats.totalPlaySeconds = 0;
    return this.data.achStats;
  },

  recordSingleDamage(dmg) {
    const st = this.ensureAchStats();
    if (typeof dmg === "number" && dmg > (st.maxSingleDamage || 0)) {
      st.maxSingleDamage = dmg;
    }
    return this.checkAchievements(true);
  },

  recordRepairAction() {
    const st = this.ensureAchStats();
    st.totalRepairs = (st.totalRepairs || 0) + 1;
    this.save();
    return this.checkAchievements(true);
  },

  recordTransformAction() {
    // 已移除原地變形次數成就，保留空函式維持向後相容
    return [];
  },

  recordEvadeAction() {
    const st = this.ensureAchStats();
    st.totalEvades = (st.totalEvades || 0) + 1;
    this.save();
    return this.checkAchievements(true);
  },

  recordBattleDialogue(stageId, dialogueId) {
    const st = this.ensureAchStats();
    const key = `${window.SFTW.normalizeStageId ? window.SFTW.normalizeStageId(stageId) : stageId}:${dialogueId}`;
    if (!st.triggeredBattleDialogueKeys.includes(key)) {
      st.triggeredBattleDialogueKeys.push(key);
      this.save();
      return this.checkAchievements(true);
    }
    return [];
  },

  addPlaySeconds(seconds, shouldSave = false) {
    if (typeof seconds !== "number" || seconds <= 0) return [];
    const st = this.ensureAchStats();
    st.totalPlaySeconds = (st.totalPlaySeconds || 0) + seconds;
    const unlocked = this.checkAchievements(true);
    if (shouldSave || unlocked.length > 0) {
      this.save();
    }
    return unlocked;
  },

  recordPersuadeStrawpig() {
    const st = this.ensureAchStats();
    st.persuadedStrawpig = true;
    this.save();
    return this.checkAchievements(true);
  },

  checkAchievements(notifyUI = false) {
    if (this._inTowerMode) return [];
    if (!this.data) this.load();
    this.ensureAchStats();
    const newlyUnlocked = [];
    for (const ach of (window.SFTW.Achievements || [])) {
      if (this.data.achievements.includes(ach.id)) continue;
      const prog = ach.getProgress(this);
      if (prog.cur >= prog.max) {
        this.data.achievements.push(ach.id);
        newlyUnlocked.push(ach);
      }
    }
    if (newlyUnlocked.length > 0) {
      this.save();
      if (notifyUI && window.SFTW.Renderer && window.SFTW.Renderer.showSaveToast) {
        const names = newlyUnlocked.map(a => `${a.icon}【${a.name}】`).join("、");
        window.SFTW.Renderer.showSaveToast(`🏆 成就解鎖：${names}！`);
        if (window.SFTW.AudioAdapter && window.SFTW.AudioAdapter.playLevelUp) {
          window.SFTW.AudioAdapter.playLevelUp();
        }
      }
    }
    return newlyUnlocked;
  },

  getAchievementsStatus() {
    if (!this.data) this.load();
    this.checkAchievements(false);
    const unlockedSet = new Set(this.data.achievements || []);
    return (window.SFTW.Achievements || []).map(ach => {
      const prog = ach.getProgress(this);
      const unlocked = unlockedSet.has(ach.id) || prog.cur >= prog.max;
      const isHiddenLocked = !!(ach.hidden && !unlocked);
      const computedPct = typeof prog.percent === "number"
        ? (unlocked ? 100 : Math.min(100, Math.max(0, prog.percent)))
        : (prog.max > 0 ? Math.min(100, Math.round(((unlocked ? prog.max : prog.cur) / prog.max) * 100)) : 0);
      return {
        ...ach,
        hidden: !!ach.hidden,
        isHiddenLocked,
        unlocked,
        cur: unlocked ? prog.max : prog.cur,
        max: prog.max,
        unit: prog.unit,
        progText: prog.progText || null,
        percent: computedPct
      };
    });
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
    if (state === "injured") {
      this.discoverUnit("redhood_shuttle");
    } else if (state === "mk2") {
      this.discoverUnit("redhood_mk2");
    }
    this.checkAchievements(true);
    this.save();
  },

  markStageCleared(stageId, turnsTaken = null) {
    if (!this.data) this.load();
    const norm = window.SFTW.normalizeStageId(stageId);
    if (!this.data.clearedStages.some(c => String(c) === String(norm))) {
      this.data.clearedStages.push(norm);
    }
    if (!Array.isArray(this.data.everClearedStages)) this.data.everClearedStages = [];
    if (!this.data.everClearedStages.some(c => String(c) === String(norm))) {
      this.data.everClearedStages.push(norm);
    }

    // 記錄本輪各關通關回合數，於完整打完 25 話（第 25 話破關）時結算單輪總回合紀錄
    const st = this.ensureAchStats();
    const normKey = String(norm);
    if (typeof turnsTaken === "number" && turnsTaken > 0) {
      this.data.runStageTurns[normKey] = Math.round(turnsTaken);
    }
    const clearedOrder = window.SFTW.getStageOrderNum(norm);
    if (clearedOrder === 25) {
      this.data.everClearedCampaign = true;
      if (!this.data.firstClearRoute) {
        this.data.firstClearRoute = this.data.selectedRoute || "A";
      }
      this.data.lastClearPartsSnapshot = this.getAllOwnedPartsSummary();
      const curPt = this.getPlaythroughCount();
      if (curPt === 1 || !this.isTrueEndingEligible()) {
        if (curPt >= 2) this.data.secondPlaythroughCleared = true;
        this.updateHighestPlaythroughSnapshot(curPt + 1, false);
      } else if (curPt >= 3) {
        this.updateHighestPlaythroughSnapshot(curPt + 1, false);
      }
      const mainEntries = Object.entries(this.data.runStageTurns || {}).filter(([k]) => String(k) !== "26");
      if (mainEntries.length >= 25) {
        const totalRunTurns = mainEntries.reduce((acc, [, v]) => acc + (Number(v) || 0), 0);
        if (totalRunTurns > 0 && (!st.bestClearTurns || totalRunTurns < st.bestClearTurns)) {
          st.bestClearTurns = totalRunTurns;
        }
      }
    }
    if (clearedOrder === 26) {
      this.data.everClearedCampaign = true;
      this.data.trueEndingCleared = true;
      this.data.secondPlaythroughCleared = true;
      this.data.grandmaAllyUnlocked = true;
      this.data.lastClearPartsSnapshot = this.getAllOwnedPartsSummary();
      this.updateHighestPlaythroughSnapshot(this.getPlaythroughCount() + 1, false);
    }

    const nextId = window.SFTW.getNextStageId(norm);
    const curOrder = window.SFTW.getStageOrderNum(this.data.currentStageId);
    const maxStageThisRun = this.isTrueEndingEligible() ? 26 : 25;
    if (clearedOrder < maxStageThisRun && curOrder <= clearedOrder) {
      this.data.currentStageId = nextId;
    }
    this.checkAchievements(true);
    this.save();
  },

  // ==================== 🕯️ 二周目以上：真結局、強制換線、15改神匠＆外婆入隊 ====================
  getPlaythroughCount() {
    if (!this.data) this.load();
    return Math.max(1, Math.floor((this.data && this.data.playthroughCount) || 1));
  },

  isNgPlus() {
    return this.getPlaythroughCount() >= 2;
  },

  isTrueEndingEligible() {
    return this.getPlaythroughCount() >= 2;
  },

  getForcedRouteForCurrentRun() {
    if (!this.data) this.load();
    if (this.getPlaythroughCount() !== 2) return null;
    if (this.data.firstClearRoute === "A") return "B";
    if (this.data.firstClearRoute === "B") return "A";
    return null;
  },

  getMaxUpgradeLevel() {
    const cfg = window.SFTW.UpgradeConfig || {};
    return this.isNgPlus() ? (cfg.ngPlusMaxLevel || 15) : (cfg.maxLevel || 10);
  },

  getMaxTotalUpgradeSlots() {
    return this.getMaxUpgradeLevel() * 5;
  },

  isMasterSmithUpgraded(templateId) {
    const cfg = window.SFTW.UpgradeConfig || {};
    const reqLv = cfg.ngPlusMaxLevel || 15;
    return this.getStatsAtMinLevelCount(templateId, reqLv) >= 5;
  },

  /**
   * 第 25 話結束（二周目以上）迎戰第 26 話真結局：外婆以 Lv.30 且直接改滿（75 格滿 15 改＋神匠 +500）狀態華麗加入！
   */
  unlockGrandmaAtMaxForStage26() {
    if (!this.data) this.load();
    this.unlockUnit("grandma_ally");
    const maxLv = window.SFTW.MAX_PILOT_LEVEL || 30;
    const tpl = window.SFTW.UnitTemplates.grandma_ally;
    const p = this.getPilotProgress("grandma_ally");
    if (p.level < maxLv) {
      const diff = maxLv - p.level;
      p.level = maxLv;
      p.exp = 0;
      p.maxSp = (tpl ? tpl.maxSp : 80) + (maxLv - 1) * 3;
      const growth = (tpl && tpl.growth) || { melee: 5, shooting: 5, evasion: 4, accuracy: 5, defense: 5, skill: 5 };
      const baseStats = (tpl && tpl.pilotStats) || { melee: 152, shooting: 148, evasion: 132, accuracy: 146, defense: 148, skill: 150 };
      for (const k of Object.keys(baseStats)) {
        p.stats[k] = Math.min(window.SFTW.MAX_PILOT_STAT || 400, baseStats[k] + (maxLv - 1) * (growth[k] || 4));
      }
      if ((p.kills || 0) < 50) p.kills = 50; // 傳說初代王牌自帶 ACE 資格！
    }
    const maxUpLv = this.getMaxUpgradeLevel();
    const up = this.getUnitUpgrades("grandma_ally");
    up.hp = Math.max(up.hp || 0, maxUpLv);
    up.armor = Math.max(up.armor || 0, maxUpLv);
    up.accuracy = Math.max(up.accuracy || 0, maxUpLv);
    up.mobility = Math.max(up.mobility || 0, maxUpLv);
    up.weapon = Math.max(up.weapon || 0, maxUpLv);
    if (!this.getFullUpgradeBonus("grandma_ally")) {
      this.data.fullBonuses["grandma_ally"] = "hp_plus_10pct";
    }
    this.discoverUnit("grandma_ally");
    this.checkAchievements(true);
    this.save();
  },

  /**
   * 測試工具專用：快速切換目前周目數（1 / 2 / 3 周目）方便驗收 15 改、強制換線、第 8 話外婆與第 26 話真結局！
   */
  setPlaythroughForTest(roundNum) {
    if (!this.data) this.load();
    const r = Math.max(1, Math.min(5, Math.floor(Number(roundNum) || 1)));
    this.data.playthroughCount = r;
    if (r === 1) {
      this.data.everClearedCampaign = false;
      this.data.trueEndingCleared = false;
      this.data.secondPlaythroughCleared = false;
      this.data.everClearedStages = (this.data.everClearedStages || []).filter(c => String(c) !== "26");
      this.data.clearedStages = (this.data.clearedStages || []).filter(c => String(c) !== "26");
      this.data.highestPlaythroughSnapshot = null;
    } else if (r === 2) {
      this.data.everClearedCampaign = true;
      this.data.trueEndingCleared = false;
      this.data.secondPlaythroughCleared = false;
      this.data.everClearedStages = (this.data.everClearedStages || []).filter(c => String(c) !== "26");
      this.data.clearedStages = (this.data.clearedStages || []).filter(c => String(c) !== "26");
      if (!this.data.firstClearRoute) this.data.firstClearRoute = "A";
      this.updateHighestPlaythroughSnapshot(2, true);
    } else if (r >= 3) {
      this.data.everClearedCampaign = true;
      this.data.trueEndingCleared = true;
      this.data.secondPlaythroughCleared = true;
      this.data.grandmaAllyUnlocked = true;
      if (!this.data.firstClearRoute) this.data.firstClearRoute = "A";
      this.updateHighestPlaythroughSnapshot(r, true);
    }
    this.save();
    return r;
  },

  getTotalUpgradeCount(templateId) {
    const up = this.getUnitUpgrades(templateId);
    return (up.hp || 0) + (up.armor || 0) + (up.accuracy || 0) + (up.mobility || 0) + (up.weapon || 0);
  },

  getStatsAtMinLevelCount(templateId, minLv = 10) {
    const up = this.getUnitUpgrades(templateId);
    let cnt = 0;
    if ((up.hp || 0) >= minLv) cnt++;
    if ((up.armor || 0) >= minLv) cnt++;
    if ((up.accuracy || 0) >= minLv) cnt++;
    if ((up.mobility || 0) >= minLv) cnt++;
    if ((up.weapon || 0) >= minLv) cnt++;
    return cnt;
  },

  isFullUpgraded(templateId) {
    const reqLv = (window.SFTW.UpgradeConfig && window.SFTW.UpgradeConfig.maxLevel) || 10;
    return this.getStatsAtMinLevelCount(templateId, reqLv) >= 5;
  },

  getFullUpgradeBonus(templateId) {
    if (!this.data) this.load();
    if (!this.data.fullBonuses) this.data.fullBonuses = {};
    const upKey = this.getUpgradeKey(templateId);
    return this.data.fullBonuses[upKey] || null;
  },

  setFullUpgradeBonus(templateId, bonusId) {
    if (!this.data) this.load();
    if (!this.data.fullBonuses) this.data.fullBonuses = {};
    const upKey = this.getUpgradeKey(templateId);
    if (this.data.fullBonuses[upKey] && !this._inTowerMode) {
      return { ok: false, reason: "全改造獎勵選定後無法更改！" };
    }
    if (!this.isFullUpgraded(templateId)) {
      return { ok: false, reason: "需四屬性與武器皆達 10 改（50 格）才可選擇全改造獎勵！" };
    }
    if (!window.SFTW.getFullBonusInfo(bonusId)) {
      return { ok: false, reason: "無效的獎勵項目！" };
    }
    this.data.fullBonuses[upKey] = bonusId;
    this.save();
    return { ok: true, bonusId };
  },

  getUnitUpgrades(templateId) {
    if (!this.data) this.load();
    const upKey = this.getUpgradeKey(templateId);
    if (!this.data.upgrades[upKey]) {
      this.data.upgrades[upKey] = { hp: 0, armor: 0, accuracy: 0, mobility: 0, weapon: 0 };
    }
    if (typeof this.data.upgrades[upKey].weapon !== "number") {
      this.data.upgrades[upKey].weapon = 0;
    }
    return this.data.upgrades[upKey];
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
    if (typeof this.data.pilots[templateId].kills !== "number") {
      this.data.pilots[templateId].kills = 0;
    }
    // 雙核變形機（糖果屋兄妹 hansel ⇄ gretel）：自動同步共享擊破數！
    if (tpl.transformPair && window.SFTW.UnitTemplates[tpl.transformPair]) {
      const pairId = tpl.transformPair;
      if (!this.data.pilots[pairId]) {
        this.data.pilots[pairId] = this.buildDefaultPilotState(pairId);
      }
      const shared = Math.max(this.data.pilots[templateId].kills || 0, this.data.pilots[pairId].kills || 0);
      this.data.pilots[templateId].kills = shared;
      this.data.pilots[pairId].kills = shared;
    }
    return this.data.pilots[templateId];
  },

  getPilotAceBonus(templateId) {
    const key = String(templateId || "").startsWith("redhood") ? "redhood" : templateId;
    const map = window.SFTW.PilotAceBonuses || {};
    return map[key] || { name: "王牌駕駛員", desc: "累計擊破 50 台敵機覺醒！", effects: {} };
  },

  getPilotAceThreshold(templateId) {
    const base = window.SFTW.ACE_KILL_THRESHOLD || 50;
    if (!templateId) return base;
    const commons = this.getPilotCommonSkills ? this.getPilotCommonSkills(templateId) : [];
    if (commons.includes("ace_prodigy")) return 40;
    return base;
  },

  isPilotAce(templateId) {
    const key = String(templateId || "").startsWith("redhood") ? "redhood" : templateId;
    const p = this.getPilotProgress(key);
    return (p.kills || 0) >= this.getPilotAceThreshold(key);
  },

  addPilotKill(templateId, count = 1) {
    if (!this.data) this.load();
    const key = String(templateId || "").startsWith("redhood") ? "redhood" : templateId;
    const tpl = window.SFTW.UnitTemplates[key];
    if (!tpl || tpl.faction !== "player" || count <= 0) return null;
    const p = this.getPilotProgress(key);
    const pairId = (tpl.transformPair && window.SFTW.UnitTemplates[tpl.transformPair]) ? tpl.transformPair : null;
    const pairPilot = pairId ? this.getPilotProgress(pairId) : null;
    const threshold = this.getPilotAceThreshold(key);
    const before = Math.max(p.kills || 0, pairPilot ? (pairPilot.kills || 0) : 0);
    const nextKills = before + count;
    p.kills = nextKills;
    if (pairPilot) {
      pairPilot.kills = nextKills;
    }
    const achSt = this.ensureAchStats();
    if (nextKills > (achSt.maxPilotKills || 0)) {
      achSt.maxPilotKills = nextKills;
    }
    if (nextKills >= threshold) {
      if (!achSt.acePilots.includes(key)) achSt.acePilots.push(key);
      if (pairId && !achSt.acePilots.includes(pairId)) achSt.acePilots.push(pairId);
    }
    const justReachedAce = before < threshold && nextKills >= threshold;
    this.checkAchievements(true);
    this.save();
    return {
      kills: nextKills,
      isAce: nextKills >= threshold,
      justReachedAce,
      remainingToAce: Math.max(0, threshold - nextKills),
      aceBonus: this.getPilotAceBonus(key),
      pairAceBonus: pairId ? this.getPilotAceBonus(pairId) : null,
      pairId,
      sharedWithPair: !!pairPilot
    };
  },

  /**
   * 測試工具專用：直接設定指定駕駛員的擊破數（支援糖果屋兄妹同步，方便驗收 ACE 王牌能力！）
   */
  setPilotKills(templateId, targetKills) {
    if (!this.data) this.load();
    const key = String(templateId || "").startsWith("redhood") ? "redhood" : templateId;
    const tpl = window.SFTW.UnitTemplates[key];
    if (!tpl || tpl.faction !== "player") return null;
    const nextKills = Math.max(0, Math.min(999, Math.floor(Number(targetKills) || 0)));
    const p = this.getPilotProgress(key);
    const pairId = (tpl.transformPair && window.SFTW.UnitTemplates[tpl.transformPair]) ? tpl.transformPair : null;
    const pairPilot = pairId ? this.getPilotProgress(pairId) : null;
    p.kills = nextKills;
    if (pairPilot) pairPilot.kills = nextKills;

    const threshold = this.getPilotAceThreshold(key);
    const achSt = this.ensureAchStats();
    if (nextKills > (achSt.maxPilotKills || 0)) {
      achSt.maxPilotKills = nextKills;
    }
    if (nextKills >= threshold) {
      if (!achSt.acePilots.includes(key)) achSt.acePilots.push(key);
      if (pairId && !achSt.acePilots.includes(pairId)) achSt.acePilots.push(pairId);
    }
    this.checkAchievements(false);
    this.save();
    return {
      kills: nextKills,
      isAce: nextKills >= threshold,
      aceBonus: this.getPilotAceBonus(key),
      sharedWithPair: !!pairPilot
    };
  },

  /**
   * 測試工具專用：一鍵批次設定格納庫所有駕駛員的擊破數
   */
  setAllPilotKills(targetKills) {
    if (!this.data) this.load();
    const nextKills = Math.max(0, Math.min(999, Math.floor(Number(targetKills) || 0)));
    for (const id of (this.data.roster || [])) {
      this.setPilotKills(id, nextKills);
    }
    return nextKills;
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
    // 臨時指揮艇 RED-CMD 為脆皮替代機，不套用一號機的機體／武器改造（原有改造與全改獎勵會完整保留並於換乘二號機時 100% 繼承！）
    const applyMechUp = isPlayer && !tpl.noMechUpgradeScaling;
    const weaponLv = applyMechUp ? (up.weapon || 0) : 0;
    const fullBonusId = applyMechUp ? this.getFullUpgradeBonus(keyId) : null;

    let maxHp = tpl.maxHp + (applyMechUp ? up.hp * stepOf("hp") : 0);
    let armor = tpl.armor + (applyMechUp ? up.armor * stepOf("armor") : 0);
    let mechAccuracy = tpl.mechAccuracy + (applyMechUp ? up.accuracy * stepOf("accuracy") : 0);
    let mobility = tpl.mobility + (applyMechUp ? up.mobility * stepOf("mobility") : 0);
    let move = tpl.move;
    let maxSp = pilot.maxSp;
    let weaponRangeBonus = 0;
    let critBonusPct = 0;

    if (fullBonusId === "hp_plus_10pct") maxHp = Math.round(maxHp * 1.1);
    else if (fullBonusId === "armor_plus_10pct") armor = Math.round(armor * 1.1);
    else if (fullBonusId === "mobility_plus_10pct") mobility = Math.round(mobility * 1.1);
    else if (fullBonusId === "move_plus_1") move += 1;
    else if (fullBonusId === "range_plus_1") weaponRangeBonus = 1;
    else if (fullBonusId === "crit_plus_10pct") critBonusPct = 10;

    // 🧩 強化零件加成（小紅帽指揮艇過渡期不套用改造但仍套用裝備之零件）
    const equippedParts = isPlayer ? this.getEquippedParts(keyId) : [null, null];
    const partsEffects = isPlayer
      ? this.getUnitPartsEffects(keyId)
      : { hp: 0, armor: 0, mechAccuracy: 0, mobility: 0, move: 0, maxSp: 0, rangeBonus: 0, critBonus: 0, critMultBonus: 0, allDmgPct: 0, damageTakenPct: 0, goldBonusPct: 0, repairHealPct: 0, hpRegenPct: 0, spRegen: 0 };

    if (isPlayer) {
      maxHp += partsEffects.hp || 0;
      armor += partsEffects.armor || 0;
      mechAccuracy += partsEffects.mechAccuracy || 0;
      mobility += partsEffects.mobility || 0;
      move += partsEffects.move || 0;
      maxSp += partsEffects.maxSp || 0;
      weaponRangeBonus += partsEffects.rangeBonus || 0;
      critBonusPct += partsEffects.critBonus || 0;
    }

    const aceThreshold = isPlayer ? this.getPilotAceThreshold(keyId) : (window.SFTW.ACE_KILL_THRESHOLD || 50);
    const isAceNow = isPlayer && (pilot.kills || 0) >= aceThreshold;
    const aceBonusObj = this.getPilotAceBonus(keyId);
    // ACE 永久屬性加成（例：豬大哥移動力 +1）
    if (isAceNow && aceBonusObj && aceBonusObj.effects && aceBonusObj.effects.moveBonus) {
      move += aceBonusObj.effects.moveBonus;
    }

    // ⭐ 角色固有專屬特技 ＋ 6 格 PP 共通技能（衝刺 moveBonus / SP上限提升 maxSpBonus）
    const personalSkill = (isPlayer && window.SFTW.getPersonalSkill) ? window.SFTW.getPersonalSkill(keyId) : null;
    const commonSkillSlots = isPlayer ? this.getPilotCommonSkillSlots(keyId) : [];
    const commonSkills = commonSkillSlots.filter(Boolean);
    if (isPlayer && window.SFTW.getUnitSkillProfile) {
      const spProf = window.SFTW.getUnitSkillProfile({ faction: "player", templateId: keyId, commonSkills });
      if (spProf && spProf.eff) {
        move += spProf.eff.moveBonus || 0;
        maxSp += spProf.eff.maxSpBonus || 0;
      }
    }

    const isMasterSmith = applyMechUp && this.isMasterSmithUpgraded(keyId);
    const masterSmithWeaponBonus = isMasterSmith ? (cfg.masterSmithWeaponBonus || 500) : 0;

    return {
      maxHp,
      armor,
      mechAccuracy,
      mobility,
      move,
      maxSp,
      level: pilot.level,
      isMaxLevel: pilot.level >= (window.SFTW.MAX_PILOT_LEVEL || 30),
      exp: pilot.level >= (window.SFTW.MAX_PILOT_LEVEL || 30) ? 0 : pilot.exp,
      kills: pilot.kills || 0,
      aceThreshold,
      isAce: isAceNow,
      aceBonus: aceBonusObj,
      personalSkill,
      commonSkills,
      commonSkillSlots,
      equippedParts,
      partsEffects,
      weaponLevel: weaponLv,
      weaponBonus: weaponLv * cfg.weaponStep,
      isMasterSmith,
      masterSmithWeaponBonus,
      weaponRangeBonus,
      critBonusPct,
      fullBonusId,
      pilotStats: { ...pilot.stats },
      trainedStats: {
        melee: 0, shooting: 0, evasion: 0, accuracy: 0, defense: 0, skill: 0,
        ...(pilot.trainedStats && typeof pilot.trainedStats === "object" ? pilot.trainedStats : {})
      },
      upgrades: { ...up }
    };
  },

  addPilotExp(templateId, expGained, isTwinSync = false) {
    if (!this.data) this.load();
    const tpl = window.SFTW.UnitTemplates[templateId];
    if (!tpl || tpl.faction !== "player" || expGained <= 0) return null;

    const p = this.getPilotProgress(templateId);
    const maxLv = window.SFTW.MAX_PILOT_LEVEL || 30;
    const oldLevel = Math.min(maxLv, p.level || 1);
    p.level = oldLevel;

    const statGains = { melee: 0, shooting: 0, evasion: 0, accuracy: 0, defense: 0, skill: 0 };
    let levelsGained = 0;

    if (p.level >= maxLv) {
      p.exp = 0;
    } else {
      p.exp += expGained;
      while (p.exp >= window.SFTW.EXP_PER_LEVEL && p.level < maxLv) {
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
      if (p.level >= maxLv) {
        p.exp = 0;
      }
    }

    // 雙核變形機（兄妹共乘同一台機甲）：副駕同乘亦同步獲得相同經驗值！
    if (!isTwinSync && tpl.transformPair && window.SFTW.UnitTemplates[tpl.transformPair]) {
      this.addPilotExp(tpl.transformPair, expGained, true);
    }

    const newlyUnlockedSpirits = window.SFTW.getNewlyUnlockedSpirits
      ? window.SFTW.getNewlyUnlockedSpirits(tpl, oldLevel, p.level)
      : [];

    this.save();
    return {
      expGained,
      leveledUp: levelsGained > 0,
      isMaxLevel: p.level >= maxLv,
      oldLevel,
      newLevel: p.level,
      currentExp: p.exp,
      expToNext: window.SFTW.EXP_PER_LEVEL,
      maxSp: p.maxSp,
      stats: { ...p.stats },
      statGains,
      newlyUnlockedSpirits
    };
  },

  getNextUpgradeCost(currentLevel, isWeapon = false) {
    const cfg = window.SFTW.UpgradeConfig;
    const maxLv = this.getMaxUpgradeLevel();
    if (currentLevel >= maxLv) return null;
    return isWeapon ? cfg.weaponCosts[currentLevel] : cfg.costs[currentLevel];
  },

  purchaseUpgrade(templateId, statKey) {
    if (!this.data) this.load();
    const up = this.getUnitUpgrades(templateId);
    const isWeapon = statKey === "weapon";
    const lv = up[statKey] || 0;
    const maxLv = this.getMaxUpgradeLevel();
    const cost = this.getNextUpgradeCost(lv, isWeapon);
    if (cost === null) return { ok: false, reason: `已達目前最高 ${maxLv} 改上限！` };
    if (this.data.gold < cost) return { ok: false, reason: "資金不足！" };

    const wasFull50 = this.isFullUpgraded(templateId);
    const wasMaster75 = this.isMasterSmithUpgraded(templateId);

    this.data.gold -= cost;
    up[statKey] = lv + 1;
    const totalNow = this.getTotalUpgradeCount(templateId);
    const isNowFull50 = this.isFullUpgraded(templateId);
    const isNowMaster75 = this.isMasterSmithUpgraded(templateId);
    const achSt = this.ensureAchStats();
    if (totalNow > (achSt.maxUpgradeSlots || 0)) {
      achSt.maxUpgradeSlots = totalNow;
    }
    if (isNowFull50) {
      const upKey = this.getUpgradeKey(templateId);
      if (!achSt.fullUpgradedUnits.includes(upKey)) {
        achSt.fullUpgradedUnits.push(upKey);
      }
    }
    this.checkAchievements(true);
    this.save();
    const justCompletedFull = !wasFull50 && isNowFull50 && !this.getFullUpgradeBonus(templateId);
    const justCompletedMaster75 = !wasMaster75 && isNowMaster75;
    return {
      ok: true,
      newLevel: up[statKey],
      cost,
      remainingGold: this.data.gold,
      totalUpgrades: totalNow,
      justCompletedFull25: justCompletedFull,
      justCompletedFull,
      justCompletedMaster75
    };
  }
};
