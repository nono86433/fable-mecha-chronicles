/**
 * ⭐ 《角色固有專屬特殊技能（16 人）》＆ 《PP 共通技能系統（每人 6 格・不可拆除可取代・跨周目重置）》
 * ------------------------------------------------------------
 * 規則摘要（v6.0）：
 * 1. 每位我方駕駛員天生擁有 1 格【固有專屬特殊技能】（不可卸除，與 50 殺 ACE 王牌能力互補）。
 * 2. 每位我方駕駛員額外開啟 6 格【PP 共通技能槽】：
 *    - 透過整備室使用全隊共享 PP 購買並裝備；同角色不可重複裝備同名技能。
 *    - 比照正統機器人大戰規則：裝上後「不可拆除、不退還 PP」，但可隨時以新購買的共通技能「覆蓋取代」任一已裝格位！
 *    - 漢賽爾／葛蕾特共用 6 格共通技能槽（各自保有專屬固有特技）；小紅帽換乘各型號共用同一組技能槽。
 * 3. 多周目繼承（v6.0 新規則）：
 *    - 進入下一周目（NG+）時不保留共通技能（重置為空槽以便重新配裝與持續消耗 PP），
 *      改以滾雪球階梯繼承上一輪總可用資金與 PP（2周目 20% → 3周目 50% → 4周目以上 80%）。
 * 4. 所有擊破 PP／資金加成皆嚴格採用「加法疊加」：基礎 × (1 + 零件1 + 零件2 + 共通技能 + 固有特技 + ACE)。
 */
window.SFTW = window.SFTW || {};

window.SFTW.MAX_COMMON_SKILL_SLOTS = 6;

/**
 * 規範角色技能存儲鍵（小紅帽換乘共用、糖果屋兄妹共用 6 格共通技能槽）
 */
window.SFTW.getCommonSkillStorageKey = function getCommonSkillStorageKey(unitOrId) {
  const raw = typeof unitOrId === "string"
    ? unitOrId
    : (unitOrId && (unitOrId.pilotKey || unitOrId.templateId || unitOrId.id)) || "";
  if (!raw) return "";
  if (raw.startsWith("redhood")) return "redhood";
  if (raw === "gretel") return "hansel";
  return raw;
};

/**
 * 規範角色固有專屬技能鍵（漢賽爾與葛蕾特各自擁有專屬固有特技！）
 */
window.SFTW.getPersonalSkillKey = function getPersonalSkillKey(unitOrId) {
  const raw = typeof unitOrId === "string"
    ? unitOrId
    : (unitOrId && (unitOrId.templateId || unitOrId.pilotKey || unitOrId.id)) || "";
  if (!raw) return "";
  if (raw.startsWith("redhood")) return "redhood";
  return raw;
};

/**
 * 🌟 16 位我方主角「固有專屬特殊技能」（天生 1 格）
 */
window.SFTW.PersonalSkills = {
  redhood: {
    id: "ps_redhood",
    icon: "🔥",
    name: "紅蓮意志",
    shortDesc: "HP ≤ 50% 時傷害 +10%、命中／迴避 +10%",
    desc: "瀕危爆發的赤紅鬥志！自身 HP 降至 50% 以下時，攻擊傷害 +10%、命中率 +10%、迴避率 +10%。",
    effects: { lowHpThreshold: 0.5, lowHpDmgPct: 0.10, lowHpHitBonus: 10, lowHpEvadeBonus: 10 }
  },
  pinocchio: {
    id: "ps_pinocchio",
    icon: "🔧",
    name: "誠實木工魂",
    shortDesc: "修理附帶目標裝甲 +15%（1回）；每回自回 +3 SP",
    desc: "施展【修理】時額外為目標強化裝甲（1 回合內裝甲 +15%），且每回合我方階段開始自身回復 +3 SP。",
    effects: { repairArmorBuffPct: 0.15, spRegenPerTurn: 3 }
  },
  brickpig: {
    id: "ps_brickpig",
    icon: "🧱",
    name: "耐震壁壘",
    shortDesc: "鋼筋護盾固定吸收 350 傷；HP ≥ 50% 防禦減傷 +5%",
    desc: "內建國標抗震鋼筋防護罩，每次受到攻擊固定吸收 350 點傷害；HP ≥ 50% 時執行【防禦】額外再減傷 5%。",
    effects: { flatBarrier: 350, highHpGuardBonusPct: 0.05 }
  },
  scarecrow: {
    id: "ps_scarecrow",
    icon: "🧠",
    name: "智慧弱點解析",
    shortDesc: "射程 ≥ 3 無視 12% 裝甲；擊破敵機 PP +15%",
    desc: "遠距離（距離 ≥ 3 格）攻擊時解析結構弱點無視敵方 12% 裝甲，且擊破敵機時額外獲得 +15% PP（加法疊加）。",
    effects: { longRangeArmorPiercePct: 0.12, longRangeMinDist: 3, ppBonusPct: 0.15 }
  },
  tinman: {
    id: "ps_tinman",
    icon: "❤️",
    name: "炙熱援護心",
    shortDesc: "相鄰 1 格友軍遇襲時自動【援護防禦】（1次/回）",
    desc: "當相鄰 1 格內我方友軍遭敵軍攻擊且自身存活、尚未發動過援護時，自動衝上前代為承受該次攻擊並強制減傷 50%（每回合限 1 次）。",
    effects: { supportDefend: true }
  },
  lion: {
    id: "ps_lion",
    icon: "🦁",
    name: "覺醒獅吼",
    shortDesc: "擊墜後本回下次受擊 -15%；本關首次擊墜回 +8 SP",
    desc: "擊破敵機後震懾全場，本回合內自身下一次受到攻擊傷害 -15%；每關首次親手擊墜敵機額外回復 +8 SP。",
    effects: { postKillShieldPct: 0.15, firstKillSpGain: 8 }
  },
  cinderella: {
    id: "ps_cinderella",
    icon: "👠",
    name: "午夜幻影步",
    shortDesc: "遭非必中攻擊時 18% 機率「玻璃殘影」完全迴避",
    desc: "以華麗舞步製造玻璃殘影！受到敵軍攻擊（非【必中】）時有 18% 機率直接完全迴避該次攻擊。",
    effects: { mirageEvadeChance: 0.18 }
  },
  strawpig: {
    id: "ps_strawpig",
    icon: "💰",
    name: "還債求生術",
    shortDesc: "擊破敵機資金 +15%；本回合移動後迴避 +8%",
    desc: "為了還債磨練出的神偷身手！擊破敵機獲得資金 +15%（加法疊加），且本回合移動過後迴避率 +8%。",
    effects: { goldBonusPct: 0.15, movedEvadeBonus: 8 }
  },
  sleepingbeauty: {
    id: "ps_sleepingbeauty",
    icon: "💤",
    name: "淺眠自動再生",
    shortDesc: "每回合回 8% HP；未移動待機額外回 +6 SP",
    desc: "每回合我方階段開始回復 8% 最大 HP；若上回合未移動直接待機／不位移結束回合，下次我方階段開始額外回復 +6 SP。",
    effects: { hpRegenPct: 0.08, stationaryEndSpGain: 6 }
  },
  woodpig: {
    id: "ps_woodpig",
    icon: "🌲",
    name: "森林狂斧",
    shortDesc: "森林／建築地形攻 +12%、避 +10%；格鬥爆擊 +10%",
    desc: "身處森林或建築地形時傷害 +12%、迴避率 +10%，且使用近戰格鬥武裝時爆擊率常駐 +10%。",
    effects: { terrainDmgPct: 0.12, terrainEvadeBonus: 10, meleeCritBonus: 10 }
  },
  snowwhite: {
    id: "ps_snowwhite",
    icon: "🪞",
    name: "魔鏡折射盾",
    shortDesc: "受遠程攻擊傷害 -15%；擊破敵機 PP +15%",
    desc: "極光魔鏡偏折遠距砲火！受到射程 ≥ 2 格的敵軍攻擊時最終傷害 -15%，且擊破敵機獲得 +15% PP（加法疊加）。",
    effects: { rangedDamageTakenPct: -0.15, ppBonusPct: 0.15 }
  },
  alice: {
    id: "ps_alice",
    icon: "⏱️",
    name: "懷錶先機",
    shortDesc: "反擊時 35% 機率發動「先制反擊」搶先出手",
    desc: "操控懷錶時間差！敵方攻來且選擇【反擊】時，有 35% 機率搶在敵軍攻擊前先出手反擊（若直接擊墜敵機可免受傷害）。",
    effects: { firstStrikeCounterChance: 0.35 }
  },
  mermaid: {
    id: "ps_mermaid",
    icon: "🎵",
    name: "治癒潮汐曲",
    shortDesc: "修理／祝福／信賴後自回 5 SP；周圍 1 格命／避 +6%",
    desc: "施展【修理】或【祝福／信賴】後自身回復 +5 SP；並以歌聲鼓舞周圍 1 格內友軍（含自身以外相鄰友軍），使其命中率與迴避率 +6%。",
    effects: { supportActionSpGain: 5, auraHitBonus: 6, auraEvadeBonus: 6, auraRange: 1 }
  },
  hansel: {
    id: "ps_hansel",
    icon: "🍪",
    name: "焦糖裝甲層",
    shortDesc: "糖霜護盾固定吸收 300 傷；切換為葛蕾特該回避 +10%",
    desc: "重型焦糖塗層每次受擊固定吸收 300 點傷害；當戰場上變形切換為妹妹【葛蕾特】時，賦予該回合迴避率 +10%。",
    effects: { flatBarrier: 300, transformToSisterEvadeBonus: 10 }
  },
  gretel: {
    id: "ps_gretel",
    icon: "🍬",
    name: "糖分疾走",
    shortDesc: "未移動攻擊後可再移動 2 格；切換為漢賽爾防減傷 +10%",
    desc: "於未移動狀態下發動攻擊後可再移動最多 2 格（每回 1 次）；當戰場上變形切換為哥哥【漢賽爾】時，賦予該回合受擊減傷 -10%。",
    effects: { hitAndAwayMaxSteps: 2, transformToBrotherDmgTakenPct: -0.10 }
  },
  grandma_ally: {
    id: "ps_grandma_ally",
    icon: "🍲",
    name: "百年宗師威",
    shortDesc: "每回自回 10% HP／+5 SP；擊破 BOSS 資金與 PP +20%",
    desc: "傳奇紅豆湯宗師的從容氣度！每回合我方階段開始回復 10% HP 與 +5 SP；親手擊破 BOSS（小王／大王）時額外獲得 +20% 資金與 +20% PP（加法疊加）。",
    effects: { hpRegenPct: 0.10, spRegenPerTurn: 5, bossGoldBonusPct: 0.20, bossPpBonusPct: 0.20 }
  }
};

/**
 * 🛒 12 項「PP 購買共通技能」（每人 6 格・不可拆除可取代・同機不可重複・跨周目重置）
 */
window.SFTW.CommonSkills = {
  bounty_hunter: {
    id: "bounty_hunter",
    category: "eco",
    categoryLabel: "經濟／成長",
    icon: "💰",
    name: "賞金獵人",
    cost: 350,
    shortDesc: "擊破敵機資金 +20%（加法）",
    desc: "擊破敵機時獲得的資金額外 +20%（與幸運／強化零件／ACE／固有特技採嚴格加法疊加）。",
    effects: { goldBonusPct: 0.20 }
  },
  tactical_harvest: {
    id: "tactical_harvest",
    category: "eco",
    categoryLabel: "經濟／成長",
    icon: "🧪",
    name: "戰術採集",
    cost: 350,
    shortDesc: "擊破敵機 PP +25%（加法）",
    desc: "擊破敵機時獲得的 PP 點數額外 +25%（與強化零件／固有特技／ACE 採嚴格加法疊加）。",
    effects: { ppBonusPct: 0.25 }
  },
  ace_prodigy: {
    id: "ace_prodigy",
    category: "eco",
    categoryLabel: "經濟／成長",
    icon: "👑",
    name: "王牌速成",
    cost: 450,
    shortDesc: "ACE 王牌門檻 50 → 40 殺",
    desc: "該駕駛員的 ACE 王牌覺醒門檻由 50 擊墜大幅降至 40 擊墜，提早解放專屬王牌技能！",
    effects: { aceThreshold: 40 }
  },
  potential: {
    id: "potential",
    category: "offense",
    categoryLabel: "進攻／機動",
    icon: "🔥",
    name: "底力",
    cost: 250,
    shortDesc: "HP 越低裝甲／命中／迴避／爆擊大幅上升",
    desc: "經典機戰絕地反擊被動：HP ≤ 75%（裝甲+5%・命避爆+5%）、≤ 50%（裝甲+12%・命避爆+10%）、≤ 25%（裝甲+22%・命避爆+18%）。",
    effects: { potential: true }
  },
  armor_pierce: {
    id: "armor_pierce",
    category: "offense",
    categoryLabel: "進攻／機動",
    icon: "⚔️",
    name: "破甲打擊",
    cost: 300,
    shortDesc: "攻擊無視敵方 12% 裝甲",
    desc: "計算傷害時無視敵方機體 12% 裝甲值，對重甲 BOSS 尤為有效！",
    effects: { armorPiercePct: 0.12 }
  },
  hit_and_away: {
    id: "hit_and_away",
    category: "offense",
    categoryLabel: "進攻／機動",
    icon: "🏃",
    name: "打帶跑",
    cost: 400,
    shortDesc: "未移動攻擊或修理後可再移動（1次/回）",
    desc: "本回合尚未移動即發動攻擊或修理後，可立即再移動一次以調整陣位或後撤保命（每回合限 1 次）。",
    effects: { hitAndAway: true }
  },
  dash: {
    id: "dash",
    category: "offense",
    categoryLabel: "進攻／機動",
    icon: "⚡",
    name: "衝刺",
    cost: 550,
    shortDesc: "機體移動力永久 +1",
    desc: "出擊時機體基礎移動力永久 +1 格，搶佔先機與趕路說得的強力神技。",
    effects: { moveBonus: 1 }
  },
  foresight: {
    id: "foresight",
    category: "defense",
    categoryLabel: "防禦／反擊",
    icon: "👁️",
    name: "見切",
    cost: 300,
    shortDesc: "命中率 +8%、迴避率 +8%",
    desc: "憑藉敏銳戰場直覺，常駐提升命中率 +8% 與迴避率 +8%。",
    effects: { hitBonus: 8, evadeBonus: 8 }
  },
  guard_master: {
    id: "guard_master",
    category: "defense",
    categoryLabel: "防禦／反擊",
    icon: "🛡️",
    name: "堅壁防護",
    cost: 350,
    shortDesc: "所受最終傷害 -8%",
    desc: "常駐減免所有來自敵軍攻擊的最終傷害 8%，顯著提高前排主力續航力。",
    effects: { damageTakenPct: -0.08 }
  },
  counter_expert: {
    id: "counter_expert",
    category: "defense",
    categoryLabel: "防禦／反擊",
    icon: "↩️",
    name: "反擊專家",
    cost: 400,
    shortDesc: "反擊時傷害 +15%",
    desc: "敵方階段選擇【反擊】時，反擊造成的最終傷害額外 +15%！",
    effects: { counterDmgPct: 0.15 }
  },
  concentration: {
    id: "concentration",
    category: "spirit",
    categoryLabel: "精神／續航",
    icon: "✨",
    name: "集中力",
    cost: 500,
    shortDesc: "全精神力 SP 消耗 -15%",
    desc: "施放所有精神指令時 SP 消耗降低 15%（四捨五入，與工廠／ACE 優惠可銜接計算）。",
    effects: { allSpiritCostPct: -0.15 }
  },
  sp_up: {
    id: "sp_up",
    category: "spirit",
    categoryLabel: "精神／續航",
    icon: "🔋",
    name: "SP 上限提升",
    cost: 250,
    shortDesc: "最大與初始 SP +20",
    desc: "出擊時最大 SP 與開場初始 SP 額外 +20，讓核心主力多開一次關鍵精神！",
    effects: { maxSpBonus: 20 }
  }
};

window.SFTW.CommonSkillsOrder = Object.keys(window.SFTW.CommonSkills);

window.SFTW.getPersonalSkill = function getPersonalSkill(unitOrId) {
  const key = window.SFTW.getPersonalSkillKey(unitOrId);
  return (window.SFTW.PersonalSkills && window.SFTW.PersonalSkills[key]) || null;
};

window.SFTW.getCommonSkill = function getCommonSkill(skillId) {
  return (window.SFTW.CommonSkills && window.SFTW.CommonSkills[skillId]) || null;
};

/**
 * 取得指定單位／駕駛員目前裝備的共通技能清單（從 unit.commonSkills 或 Campaign 讀取）
 */
window.SFTW.getActiveCommonSkillIds = function getActiveCommonSkillIds(unitOrId) {
  if (!unitOrId) return [];
  if (typeof unitOrId === "object") {
    if (unitOrId.faction && unitOrId.faction !== "player") return [];
    if (Array.isArray(unitOrId.commonSkills)) return unitOrId.commonSkills.filter(Boolean);
  }
  const C = window.SFTW.Campaign;
  if (C && C.getPilotCommonSkills) {
    return C.getPilotCommonSkills(unitOrId);
  }
  return [];
};

/**
 * 彙整單位目前生效的「固有專屬特技 ＋ 6 格 PP 共通技能」所有被動效果
 */
window.SFTW.getUnitSkillProfile = function getUnitSkillProfile(unitOrId) {
  if (!unitOrId) return { personal: null, commons: [], eff: {} };
  if (typeof unitOrId === "object" && unitOrId.faction && unitOrId.faction !== "player") {
    return { personal: null, commons: [], eff: {} };
  }
  const personal = window.SFTW.getPersonalSkill(unitOrId);
  const commonIds = window.SFTW.getActiveCommonSkillIds(unitOrId);
  const commons = commonIds.map(id => window.SFTW.getCommonSkill(id)).filter(Boolean);
  const eff = {
    goldBonusPct: 0,
    ppBonusPct: 0,
    bossGoldBonusPct: 0,
    bossPpBonusPct: 0,
    armorPiercePct: 0,
    longRangeArmorPiercePct: 0,
    longRangeMinDist: 3,
    moveBonus: 0,
    maxSpBonus: 0,
    hitBonus: 0,
    evadeBonus: 0,
    damageTakenPct: 0,
    rangedDamageTakenPct: 0,
    counterDmgPct: 0,
    allSpiritCostPct: 0,
    flatBarrier: 0,
    highHpGuardBonusPct: 0,
    spRegenPerTurn: 0,
    hpRegenPct: 0,
    stationaryEndSpGain: 0,
    repairArmorBuffPct: 0,
    supportDefend: false,
    postKillShieldPct: 0,
    firstKillSpGain: 0,
    mirageEvadeChance: 0,
    movedEvadeBonus: 0,
    terrainDmgPct: 0,
    terrainEvadeBonus: 0,
    meleeCritBonus: 0,
    firstStrikeCounterChance: 0,
    supportActionSpGain: 0,
    auraHitBonus: 0,
    auraEvadeBonus: 0,
    auraRange: 0,
    transformToSisterEvadeBonus: 0,
    transformToBrotherDmgTakenPct: 0,
    hitAndAway: false,
    hitAndAwayMaxSteps: 0,
    potential: false,
    lowHpThreshold: 0,
    lowHpDmgPct: 0,
    lowHpHitBonus: 0,
    lowHpEvadeBonus: 0,
    aceThreshold: 50
  };

  const mergeOne = (e) => {
    if (!e) return;
    if (e.goldBonusPct) eff.goldBonusPct += e.goldBonusPct;
    if (e.ppBonusPct) eff.ppBonusPct += e.ppBonusPct;
    if (e.bossGoldBonusPct) eff.bossGoldBonusPct += e.bossGoldBonusPct;
    if (e.bossPpBonusPct) eff.bossPpBonusPct += e.bossPpBonusPct;
    if (e.armorPiercePct) eff.armorPiercePct += e.armorPiercePct;
    if (e.longRangeArmorPiercePct) {
      eff.longRangeArmorPiercePct += e.longRangeArmorPiercePct;
      if (e.longRangeMinDist) eff.longRangeMinDist = e.longRangeMinDist;
    }
    if (e.moveBonus) eff.moveBonus += e.moveBonus;
    if (e.maxSpBonus) eff.maxSpBonus += e.maxSpBonus;
    if (e.hitBonus) eff.hitBonus += e.hitBonus;
    if (e.evadeBonus) eff.evadeBonus += e.evadeBonus;
    if (e.damageTakenPct) eff.damageTakenPct += e.damageTakenPct;
    if (e.rangedDamageTakenPct) eff.rangedDamageTakenPct += e.rangedDamageTakenPct;
    if (e.counterDmgPct) eff.counterDmgPct += e.counterDmgPct;
    if (e.allSpiritCostPct) eff.allSpiritCostPct += e.allSpiritCostPct;
    if (e.flatBarrier) eff.flatBarrier += e.flatBarrier;
    if (e.highHpGuardBonusPct) eff.highHpGuardBonusPct += e.highHpGuardBonusPct;
    if (e.spRegenPerTurn) eff.spRegenPerTurn += e.spRegenPerTurn;
    if (e.hpRegenPct) eff.hpRegenPct += e.hpRegenPct;
    if (e.stationaryEndSpGain) eff.stationaryEndSpGain += e.stationaryEndSpGain;
    if (e.repairArmorBuffPct) eff.repairArmorBuffPct += e.repairArmorBuffPct;
    if (e.supportDefend) eff.supportDefend = true;
    if (e.postKillShieldPct) eff.postKillShieldPct += e.postKillShieldPct;
    if (e.firstKillSpGain) eff.firstKillSpGain += e.firstKillSpGain;
    if (e.mirageEvadeChance) eff.mirageEvadeChance = Math.max(eff.mirageEvadeChance, e.mirageEvadeChance);
    if (e.movedEvadeBonus) eff.movedEvadeBonus += e.movedEvadeBonus;
    if (e.terrainDmgPct) eff.terrainDmgPct += e.terrainDmgPct;
    if (e.terrainEvadeBonus) eff.terrainEvadeBonus += e.terrainEvadeBonus;
    if (e.meleeCritBonus) eff.meleeCritBonus += e.meleeCritBonus;
    if (e.firstStrikeCounterChance) eff.firstStrikeCounterChance = Math.max(eff.firstStrikeCounterChance, e.firstStrikeCounterChance);
    if (e.supportActionSpGain) eff.supportActionSpGain += e.supportActionSpGain;
    if (e.auraHitBonus) eff.auraHitBonus += e.auraHitBonus;
    if (e.auraEvadeBonus) eff.auraEvadeBonus += e.auraEvadeBonus;
    if (e.auraRange) eff.auraRange = Math.max(eff.auraRange, e.auraRange);
    if (e.transformToSisterEvadeBonus) eff.transformToSisterEvadeBonus += e.transformToSisterEvadeBonus;
    if (e.transformToBrotherDmgTakenPct) eff.transformToBrotherDmgTakenPct += e.transformToBrotherDmgTakenPct;
    if (e.hitAndAway) eff.hitAndAway = true;
    if (e.hitAndAwayMaxSteps) eff.hitAndAwayMaxSteps = Math.max(eff.hitAndAwayMaxSteps, e.hitAndAwayMaxSteps);
    if (e.potential) eff.potential = true;
    if (e.lowHpThreshold) {
      eff.lowHpThreshold = Math.max(eff.lowHpThreshold, e.lowHpThreshold);
      eff.lowHpDmgPct += (e.lowHpDmgPct || 0);
      eff.lowHpHitBonus += (e.lowHpHitBonus || 0);
      eff.lowHpEvadeBonus += (e.lowHpEvadeBonus || 0);
    }
    if (e.aceThreshold) eff.aceThreshold = Math.min(eff.aceThreshold, e.aceThreshold);
  };

  if (personal) mergeOne(personal.effects);
  for (const cs of commons) mergeOne(cs.effects);

  return { personal, commons, eff };
};
