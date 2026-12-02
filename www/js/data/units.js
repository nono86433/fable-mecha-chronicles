/**
 * 機體與駕駛員模組資料（v0.3 全面 4,000 HP 基準重製＋四大定位＋皮諾丘輔助修理＋綠野仙蹤三人組＆豬二哥）
 * 機體定位標準：
 * - 🛡️ 坦型（tank）：HP 5000–5600、裝甲 158–182、命中／運動性偏低
 * - ⚔️ 全面型（balanced）：HP 4000–4800、各項能力均衡中上
 * - 💨 敏捷型（agile）：HP 3100–3400、裝甲偏低、高命中＆高運動性（96–108）
 * - 🔧 輔助修理（support）：具備相鄰 1 格【🔧 修理隊友】指令（依等級提升回血量）
 */
window.SFTW = window.SFTW || {};

window.SFTW.getWeaponIcon = function getWeaponIcon(weapon) {
  return weapon && weapon.type === "ranged" ? "🔫" : "🗡️";
};

window.SFTW.getWeaponTypeLabel = function getWeaponTypeLabel(weapon) {
  return weapon && weapon.type === "ranged" ? "遠程" : "近戰";
};

window.SFTW.RoleTypeMeta = {
  tank:     { badge: "🛡️ 坦型",     color: "#f59e0b" },
  balanced: { badge: "⚔️ 全面型",   color: "#38bdf8" },
  agile:    { badge: "💨 敏捷型",   color: "#a78bfa" },
  support:  { badge: "🔧 輔助修理", color: "#4ade80" }
};

window.SFTW.getRoleBadge = function getRoleBadge(roleType) {
  return (window.SFTW.RoleTypeMeta[roleType] && window.SFTW.RoleTypeMeta[roleType].badge) || "⚔️ 全面型";
};

/**
 * 計算修理機體的單次修理回血量（1 等 500 HP，每升 1 等 +180 HP；皮諾丘 ACE 再 +30%！）
 */
window.SFTW.getRepairAmount = function getRepairAmount(unit) {
  const lv = (unit && unit.level) || 1;
  let amt = 500 + (lv - 1) * 180;
  let bonusPct = 0;
  const ace = window.SFTW.getActiveAceBonus ? window.SFTW.getActiveAceBonus(unit) : null;
  if (ace && ace.effects && ace.effects.repairHealPct) {
    bonusPct += ace.effects.repairHealPct;
  }
  const pEff = (unit && unit.partsEffects)
    ? unit.partsEffects
    : (unit && unit.templateId && window.SFTW.Campaign && window.SFTW.Campaign.getUnitPartsEffects
      ? window.SFTW.Campaign.getUnitPartsEffects(unit.templateId)
      : null);
  if (pEff && pEff.repairHealPct) {
    bonusPct += pEff.repairHealPct;
  }
  if (bonusPct > 0) {
    amt = Math.round(amt * (1 + bonusPct));
  }
  return amt;
};

/**
 * 計算修理機體的修理有效距離（預設相鄰 1 格；皮諾丘 ACE 擴大至 1～2 格！）
 */
window.SFTW.getRepairRange = function getRepairRange(unit) {
  const ace = window.SFTW.getActiveAceBonus ? window.SFTW.getActiveAceBonus(unit) : null;
  if (ace && ace.effects && ace.effects.repairRange) {
    return ace.effects.repairRange;
  }
  return 1;
};

/**
 * 圖鑑收錄清單（共 40 筆：18 名我方機體含糖果屋兄妹雙形態＋22 名敵方雜兵與全 25 話大小 BOSS！）
 */
window.SFTW.CodexIds = [
  "redhood",
  "redhood_shuttle",
  "redhood_mk2",
  "pinocchio",
  "brickpig",
  "scarecrow",
  "tinman",
  "lion_coward",
  "lion",
  "cinderella",
  "strawpig",
  "sleepingbeauty",
  "woodpig",
  "snowwhite",
  "alice",
  "mermaid",
  "hansel",
  "gretel",
  "grandma_ally",
  "wolf_grunt",
  "wolf_demolisher",
  "wolf_boss",
  "clock_knight",
  "stepmother_boss",
  "strawpig_enemy",
  "pillow_golem",
  "witch_subboss",
  "sleepingbeauty_sleepwalk",
  "sleepingbeauty_boss",
  "apple_drone",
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
  "matchgirl_p1",
  "matchgirl_p2"
];

window.SFTW.UnitTemplates = {
  // ==================== 我方核心主角＆格林聯軍 ====================
  redhood: {
    templateId: "redhood",
    codexId: "redhood",
    spriteId: "redhood",
    roleType: "balanced",
    faction: "player",
    factionLabel: "格林童話義勇隊",
    level: 1,
    mechName: "紅帽一號機 RED-01",
    pilotName: "小紅帽",
    pilotBio: "為了保住零用錢與外婆紅豆湯事業而開上祖傳機甲的熱血外送少女。",
    mechLore: "外婆年輕時用來在黑森林飆車送貨的傳說級泛用機甲。紅斗篷採用抗光束塗層，左手餐籃內藏高濃度糖分粒子反應爐，既能保溫紅豆湯也能瞬間轉換成光束砲！",
    pilotLore: "原本只是普通外送少女，因外送戰區運費漲太兇被迫考取機甲駕照。外婆暗中期待她透過這場大陸歷練真正成長，成為足以繼承百年紅豆湯事業的王牌接班人。",
    shortTag: "紅",
    role: "⚔️ 全面型主角機（攻守均衡・泛用主力）",
    maxHp: 4000,
    maxSp: 65,
    move: 4,
    armor: 118,
    mechAccuracy: 85,
    mobility: 78,
    repairCost: 1500,
    bounty: 0,
    pilotStats: { melee: 136, shooting: 128, evasion: 124, accuracy: 132, defense: 130, skill: 136 },
    growth: { melee: 5, shooting: 4, evasion: 4, accuracy: 4, defense: 4, skill: 4 },
    spirits: ["hotblood", "focus", "accel", "flash", "luck", "soul"],
    spiritQuotes: {
      hotblood: "為了這個月的零用錢跟外婆的紅豆湯，我燃起來啦——！",
      focus: "鎖定目標！送外賣的準頭可是百分百不會失誤的！",
      accel: "全速衝刺！紅豆湯涼掉前絕對準時送達！",
      flash: "太慢啦！這點攻擊連我的紅斗篷邊都碰不到！",
      luck: "這單獎金翻倍啦——這個月的零用錢穩了！",
      soul: "外婆祕傳赤紅魂全開——接下我最強的一擊吧！！"
    },
    weapons: [
      { id: "basket_beam", type: "ranged", name: "餐籃光束砲", minRange: 2, maxRange: 3, power: 1060, hitBonus: 8, critBonus: 8, quote: "小心燙口！高熱量紅豆粒子砲，發射！" },
      { id: "heat_axe", type: "melee", name: "伐木熱能斧", minRange: 1, maxRange: 1, power: 1180, hitBonus: 12, critBonus: 15, quote: "這招是跟獵人叔叔學的——吃我一斧啦！" },
      { id: "red_hood_cyclone", type: "melee", name: "赤紅旋風・熱能投斧", minRange: 1, maxRange: 2, power: 1280, hitBonus: 14, critBonus: 18, quote: "斗篷展開迴旋加速——吃我這記赤紅旋風投斧！" }
    ],
    defeatQuote: "嗚啊……紅豆湯灑出來了……外婆對不起……"
  },

  // 一號機大破後，小紅帽臨時改搭的高速緊急指揮艇（低血低防、高運動性與 6 格高速；精神力完全跟著駕駛員走！）
  redhood_shuttle: {
    templateId: "redhood",
    codexId: "redhood_shuttle",
    spriteId: "redhood_shuttle",
    roleType: "agile",
    noMechUpgradeScaling: true,
    faction: "player",
    factionLabel: "格林童話義勇隊（緊急替代機）",
    level: 1,
    mechName: "紅帽緊急指揮艇 RED-CMD",
    pilotName: "小紅帽",
    pilotBio: "一號機大破後改搭緊急指揮艇隨隊出擊！雖缺乏裝甲與重武裝，仍以高速機動引導夥伴突圍。",
    mechLore: "外婆格納庫備用的輕量化高速偵察指揮艇。耐久與裝甲在 4000 基準下明顯偏脆，但擁有全隊最快的 6 格移動力與超高運動性，專門高速切入關鍵據點！",
    pilotLore: "即使失去了慣用的紅帽一號機，小紅帽依然堅持與夥伴站在前線，只為親手衝進外婆家啟動傳說後繼機！",
    shortTag: "艇",
    role: "💨 臨時高速指揮艇（低血低防・移動 6 格＆超高運動性）",
    maxHp: 1900,
    maxSp: 65,
    move: 6,
    armor: 55,
    mechAccuracy: 74,
    mobility: 106,
    repairCost: 600,
    bounty: 0,
    pilotStats: { melee: 136, shooting: 128, evasion: 124, accuracy: 132, defense: 130, skill: 136 },
    growth: { melee: 5, shooting: 4, evasion: 4, accuracy: 4, defense: 4, skill: 4 },
    spirits: ["hotblood", "focus", "accel", "flash", "luck", "soul"],
    spiritQuotes: {
      hotblood: "就算只是指揮艇，為了救外婆我的鬥志一樣燃起來啦——！",
      focus: "集中精神，指揮艇一樣能精準閃過砲火！",
      accel: "引擎全開！一口氣衝進紅豆湯實驗室開出二號機！！",
      flash: "休想攔我！高速閃避突破封鎖線！",
      luck: "就算開指揮艇也不忘賺獎金！",
      soul: "赤紅鬥魂全開，為了二號機拼了！！"
    },
    weapons: [
      { id: "cmd_evasive_ram", type: "melee", name: "高速擦身衝撞", minRange: 1, maxRange: 1, power: 560, hitBonus: 5, critBonus: 5, quote: "借過借過——別擋住我衝去開二號機的路！" },
      { id: "cmd_signal_laser", type: "ranged", name: "緊急信號牽制雷射", minRange: 1, maxRange: 2, power: 640, hitBonus: 6, critBonus: 5, quote: "指揮艇的防衛雷射威力不大，但牽制你們夠用了！" },
      { id: "cmd_flare_salvo", type: "ranged", name: "緊急信號彈齊射", minRange: 1, maxRange: 3, power: 720, hitBonus: 10, critBonus: 8, quote: "閃光信號彈全彈發射！幫大家爭取突圍空隙！" }
    ],
    defeatQuote: "嗚啊！指揮艇裝甲撐不住了……大家快幫我掩護……！"
  },

  redhood_mk2: {
    templateId: "redhood",
    codexId: "redhood_mk2",
    spriteId: "redhood_mk2",
    roleType: "balanced",
    faction: "player",
    factionLabel: "格林童話義勇隊（後繼王牌機）",
    level: 1,
    mechName: "紅帽二號機 RED-02・赤紅獵手",
    pilotName: "小紅帽",
    pilotBio: "歷經一號機大破與歷練後覺醒的王牌少女，駕駛外婆秘密開發的傳說後繼機重返戰場！",
    mechLore: "外婆暗中在《奶奶紅豆湯實驗室》地下密室開發完成的決戰型後繼機！藏在 2 號紅豆壓力鍋底下，基礎性能、機動力與糖分反應爐火力全面飛躍！",
    pilotLore: "歷經一號機大破與夥伴們的並肩作戰，小紅帽一路凝聚起童話大陸各路戰友，已成長為獨當一面的赤紅王牌！",
    shortTag: "紅Ⅱ",
    role: "⚔️ 高階全面王牌機（高火力全能後繼機）",
    maxHp: 4800,
    maxSp: 65,
    move: 5,
    armor: 146,
    mechAccuracy: 94,
    mobility: 90,
    repairCost: 2200,
    bounty: 0,
    pilotStats: { melee: 136, shooting: 128, evasion: 124, accuracy: 132, defense: 130, skill: 136 },
    growth: { melee: 5, shooting: 4, evasion: 4, accuracy: 4, defense: 4, skill: 4 },
    spirits: ["hotblood", "focus", "accel", "flash", "luck", "soul"],
    spiritQuotes: {
      hotblood: "一號機的份跟外婆的份，全部用二號機雙倍奉還——！",
      focus: "赤紅獵手鎖定完畢，看穿你們所有動作！",
      accel: "紅蓮光翼加速展開——一口氣突破戰線！",
      flash: "這點攻勢根本碰不到二號機的裝甲！",
      luck: "這台二號機連獎金都能雙倍收割！",
      soul: "赤紅之魂完全解放——見識外婆祕傳的極限出力吧！！"
    },
    weapons: [
      { id: "ultimate_bean_cannon", type: "ranged", name: "究極紅豆高能加農砲", minRange: 1, maxRange: 3, power: 1320, hitBonus: 14, critBonus: 15, quote: "外婆祕傳高壓粒子爐解放！究極紅豆高能加農砲，發射！" },
      { id: "crimson_twin_axe", type: "melee", name: "緋紅裂空雙熱能斧", minRange: 1, maxRange: 1, power: 1420, hitBonus: 16, critBonus: 22, quote: "二號機出力全開——吃我這記緋紅裂空雙熱能斧！" },
      { id: "crimson_blaze_slash", type: "melee", name: "紅蓮爆炎斬（外婆祕傳）", minRange: 1, maxRange: 2, power: 1580, hitBonus: 15, critBonus: 28, quote: "赤紅光翼全開！見識外婆留下來的最終奧義——紅蓮爆炎斬！！" },
      { id: "crimson_starburst", type: "melee", name: "紅蓮星爆・雙斧連斬", minRange: 1, maxRange: 2, power: 1980, hitBonus: 22, critBonus: 35, unlockStage: 24, quote: "為迎戰外婆而覺醒的終極奧義！紅蓮光翼全開——星爆雙斧連斬！！" }
    ],
    defeatQuote: "可惡……還沒見到外婆前，我絕不能在這裡倒下……！"
  },

  pinocchio: {
    templateId: "pinocchio",
    codexId: "pinocchio",
    spriteId: "pinocchio",
    roleType: "support",
    canRepair: true,
    faction: "player",
    factionLabel: "格林童話義勇隊",
    level: 1,
    mechName: "誠實木偶號",
    pilotName: "皮諾丘",
    pilotBio: "自稱全大陸最誠實的王牌技師駕駛員，除了嘴砲伸縮鼻外，還是全隊最可靠的戰場緊急修理專家！",
    mechLore: "以千年橡木合金與黃銅齒輪打造的輕量輔助機甲！內建傑佩托老木匠開發的『戰場緊急木工補焊組』，移動到受傷隊友相鄰 1 格即可施展【🔧 修理】回復大量 HP！",
    pilotLore: "老木匠傑佩托打造的人氣機師。平常嘴硬愛吹牛，但只要夥伴裝甲受損就會第一時間衝過去補焊修理，是隊伍不可或缺的後勤核心。",
    shortTag: "修",
    role: "🔧 輔助修理支援機（相鄰 1 格可執行修理回血，依等級提升）",
    maxHp: 3600,
    maxSp: 70,
    move: 5,
    armor: 96,
    mechAccuracy: 88,
    mobility: 90,
    repairCost: 1000,
    bounty: 0,
    pilotStats: { melee: 118, shooting: 130, evasion: 140, accuracy: 132, defense: 114, skill: 146 },
    growth: { melee: 3, shooting: 4, evasion: 5, accuracy: 4, defense: 3, skill: 5 },
    spirits: ["accel", "surehit", "flash", "trust", "snipe", "bless"],
    spiritQuotes: {
      accel: "老木匠特調潤滑油！全速衝過去幫隊友修理啦！",
      surehit: "我發誓這發絕對百發百中！（鼻子微震）",
      flash: "木偶關節大迴避——才不會被打中呢！",
      trust: "撐住啊夥伴！傑佩托爺爺的遠距應急修補包送到！",
      snipe: "我發誓我真的沒伸長鼻子喔！（射程又暴增一格！）",
      bless: "把好運全分給你——這隻 BOSS 的賞金就靠你翻倍啦！"
    },
    weapons: [
      { id: "wood_cannon", type: "ranged", name: "木工釘槍連射", minRange: 1, maxRange: 3, power: 980, hitBonus: 10, critBonus: 12, quote: "免費幫你的機甲多釘幾根防震木釘！" },
      { id: "nose_pierce", type: "melee", name: "說謊伸長鼻", minRange: 1, maxRange: 2, power: 1020, hitBonus: 14, critBonus: 20, quote: "我完全沒有說謊喔——（卡擦！鼻子暴衝五公尺！）" },
      { id: "puppet_saw_combo", type: "melee", name: "木工圓鋸・誠實連擊", minRange: 1, maxRange: 1, power: 1140, hitBonus: 16, critBonus: 22, quote: "傑佩托老木匠特訓班結業招——高速圓鋸連擊！" },
      { id: "honest_rail_nose", type: "ranged", name: "誠實極限・萬米電磁長鼻砲", minRange: 2, maxRange: 4, power: 1620, hitBonus: 20, critBonus: 24, unlockStage: 19, quote: "我發誓這發絕對不痛喔——！！（超電磁長鼻全出力貫穿！）" }
    ],
    defeatQuote: "啊！木頭裂開了，傑佩托爺爺救命啊！"
  },

  brickpig: {
    templateId: "brickpig",
    codexId: "brickpig",
    spriteId: "brickpig",
    roleType: "tank",
    faction: "player",
    factionLabel: "格林童話義勇隊",
    level: 2,
    mechName: "鋼筋水泥魔神・磚屋王",
    pilotName: "豬三弟・布里克",
    pilotBio: "嚴格遵守耐震建築法規的重裝工地機師，誓言保護小隊最前排並找回失蹤的兩位哥哥。",
    mechLore: "以國標抗震鋼筋、高強度混凝土與實心紅磚層層澆築的超重量級坦型機甲。血量與裝甲全隊頂尖，但機身笨重導致命中與迴避偏低，是無可取代的鋼鐵前排！",
    pilotLore: "三隻小豬裡最腳踏實地的老么。大哥欠債、二哥失蹤後，決心跟隨小紅帽一邊打倒帝國一邊尋回兩位哥哥。",
    shortTag: "磚",
    role: "🛡️ 坦型重裝魔神（超高 HP 與裝甲・命中迴避較低）",
    maxHp: 5400,
    maxSp: 65,
    move: 4,
    armor: 175,
    mechAccuracy: 74,
    mobility: 56,
    repairCost: 1800,
    bounty: 0,
    pilotStats: { melee: 146, shooting: 118, evasion: 102, accuracy: 116, defense: 162, skill: 124 },
    growth: { melee: 5, shooting: 3, evasion: 2, accuracy: 3, defense: 6, skill: 3 },
    spirits: ["ironwall", "guts", "surehit", "hotblood", "accel", "superguts"],
    spiritQuotes: {
      ironwall: "雙層鋼筋防震裝甲展開！這種攻擊連牆皮都刮不掉！",
      guts: "這點裂縫灌點水泥就補回來了，再來！",
      surehit: "精準放樣校準完畢，這發絕不偏離施工線！",
      hotblood: "為了兩位哥哥和建築法規，鋼筋鐵拳全出力！",
      accel: "工地趕工全速推進！",
      superguts: "九級耐震結構完全重築！磚屋王滿血再戰！！"
    },
    weapons: [
      { id: "cement_cannon", type: "ranged", name: "高壓水泥攪拌砲", minRange: 1, maxRange: 2, power: 1080, hitBonus: 6, critBonus: 8, quote: "幫你的機甲免費做一組防風灌漿加固！" },
      { id: "brick_knuckle", type: "melee", name: "鋼筋水泥鐵拳", minRange: 1, maxRange: 1, power: 1180, hitBonus: 10, critBonus: 14, quote: "吃我這記經過結構技師認證的鋼筋水泥鐵拳！" },
      { id: "rebar_pile_bunker", type: "melee", name: "國標抗震・鋼筋打樁砲", minRange: 1, maxRange: 2, power: 1280, hitBonus: 12, critBonus: 16, quote: "地基打樁作業開始！抗震鋼筋打樁砲，貫穿！！" },
      { id: "fortress_mega_mortar", type: "ranged", name: "超鋼筋・城堡重砲", minRange: 2, maxRange: 4, power: 1680, hitBonus: 14, critBonus: 20, unlockStage: 17, quote: "違章建築終結者出動！超鋼筋城堡重砲，全彈轟炸！！" }
    ],
    defeatQuote: "不、不可能……這明明是抗九級強震的鋼筋水泥啊……！"
  },

  // ==================== 綠野仙蹤三人組（第 3～5 話主線加入！） ====================
  scarecrow: {
    templateId: "scarecrow",
    codexId: "scarecrow",
    spriteId: "scarecrow",
    roleType: "agile",
    faction: "player",
    factionLabel: "奧茲遠征小隊",
    level: 3,
    mechName: "智腦稻草機 SCARECROW-AI",
    pilotName: "稻草人・史凱爾",
    pilotBio: "奪回遺失的超級戰術智慧晶片後徹底開竅的機智軍師，擅長遠程精準狙擊與高機動閃避！",
    mechLore: "看似輕飄飄的稻草纖維外殼內其實藏著超輕量碳纖骨架與高速演算晶片！雖然血量與裝甲偏薄，但命中率與運動性極高，能從遠處精準瓦解敵軍陣型。",
    pilotLore: "原本成天抱怨自己沒腦子而被掛在奧茲農場當擺設，取回『智慧大腦晶片』後瞬間變成全隊的戰術分析師，跟錫鐵人、膽小獅情同手足。",
    shortTag: "智",
    role: "💨 敏捷型戰術狙擊機（超高命中與運動性・低血低防）",
    maxHp: 3200,
    maxSp: 70,
    move: 5,
    armor: 84,
    mechAccuracy: 98,
    mobility: 96,
    repairCost: 1100,
    bounty: 0,
    pilotStats: { melee: 114, shooting: 146, evasion: 148, accuracy: 158, defense: 108, skill: 150 },
    growth: { melee: 2, shooting: 5, evasion: 5, accuracy: 6, defense: 2, skill: 5 },
    spirits: ["surehit", "flash", "accel", "focus", "snipe", "hotblood"],
    spiritQuotes: {
      surehit: "智慧晶片演算完畢！命中機率 100.00%！",
      flash: "根據風向與彈道預測，往左跨一步就能完美避開！",
      accel: "最佳行軍路線計算完成，全速切入戰術點！",
      focus: "超級戰術大腦同步啟動，命中與閃避全面提升！",
      snipe: "超遠程彈道補償完成，射程延伸一格！",
      hotblood: "就算是最冷靜的軍師，關鍵時刻也是會燃起來的！"
    },
    weapons: [
      { id: "straw_staff_hit", type: "melee", name: "邏輯電擊權杖", minRange: 1, maxRange: 1, power: 1040, hitBonus: 16, critBonus: 14, quote: "讓我用高壓邏輯電流幫你醒醒腦！" },
      { id: "wisdom_beam", type: "ranged", name: "智慧演算光束狙擊", minRange: 2, maxRange: 4, power: 1220, hitBonus: 18, critBonus: 18, quote: "敵機破綻分析完成——精準狙擊發射！" },
      { id: "neural_arc_array", type: "ranged", name: "全域演算・高壓電磁狙擊", minRange: 2, maxRange: 4, power: 1340, hitBonus: 20, critBonus: 22, quote: "戰場矩陣完全解算！高壓電磁陣列狙擊，全彈命中！" }
    ],
    defeatQuote: "糟糕……智慧晶片過熱重開機了……先幫我散熱一下……！"
  },

  tinman: {
    templateId: "tinman",
    codexId: "tinman",
    spriteId: "tinman",
    roleType: "tank",
    faction: "player",
    factionLabel: "奧茲遠征小隊",
    level: 4,
    mechName: "重裝鋼心機 TIN-HEART",
    pilotName: "錫鐵人・汀曼",
    pilotBio: "找回炙熱「感情核心爐」的溫柔重甲武士，只要看到夥伴身陷危機就會義無反顧擋在最前面！",
    mechLore: "全身以雙層鍛造高碳鋼板包覆、胸口閃耀著熾熱『感情紅心爐』的超硬派重裝機甲！擁有全軍最高的耐久與防禦力，一斧下去連敵方重裝機都得退避三舍。",
    pilotLore: "曾因缺乏感情核心而鏽死在帝國鍛造廠外，在小紅帽與稻草人幫助下找回滾燙的『心』後，變成比誰都重情重義的鋼鐵守護者。",
    shortTag: "鐵",
    role: "🛡️ 坦型鋼鐵守護神（最高 HP 與裝甲・命中迴避偏低）",
    maxHp: 5600,
    maxSp: 70,
    move: 4,
    armor: 182,
    mechAccuracy: 72,
    mobility: 54,
    repairCost: 1900,
    bounty: 0,
    pilotStats: { melee: 152, shooting: 118, evasion: 98, accuracy: 114, defense: 166, skill: 126 },
    growth: { melee: 6, shooting: 2, evasion: 2, accuracy: 3, defense: 6, skill: 3 },
    spirits: ["ironwall", "guts", "surehit", "hotblood", "trust", "superguts"],
    spiritQuotes: {
      ironwall: "這副鋼鐵之軀就是為了守護夥伴的心而存在的！",
      guts: "我的心還在熾熱跳動，這點傷算不了什麼！",
      surehit: "紅心鎖定目標，這一擊絕不落空！",
      hotblood: "感受一下這顆滾燙感情爐的全出力吧——！",
      trust: "別怕，我的這顆溫柔紅心會守護你的！",
      superguts: "只要夥伴還在身邊，這副鋼鐵之軀就能無限重燃！"
    },
    weapons: [
      { id: "heart_steam_blast", type: "ranged", name: "炙熱蒸汽波動砲", minRange: 1, maxRange: 2, power: 1100, hitBonus: 8, critBonus: 10, quote: "胸口紅心爐高壓釋放！蒸汽波動砲！" },
      { id: "tin_giant_axe", type: "melee", name: "紅心重鋼巨斧", minRange: 1, maxRange: 1, power: 1240, hitBonus: 10, critBonus: 16, quote: "上好潤滑油，帶著熾熱之心斬裂敵陣！" },
      { id: "boiler_overdrive_smash", type: "melee", name: "赤心鍋爐・超壓重斧碎擊", minRange: 1, maxRange: 2, power: 1360, hitBonus: 12, critBonus: 18, quote: "感情爐壓突破臨界點！超壓重斧碎擊，守護大家！！" }
    ],
    defeatQuote: "嗚……關節又有點卡油了……大家要平安無事啊……！"
  },

  lion_coward: {
    templateId: "lion_coward",
    codexId: "lion_coward",
    spriteId: "lion_coward",
    roleType: "balanced",
    faction: "player",
    factionLabel: "奧茲遠征小隊（失去勇氣胸章期）",
    level: 5,
    mechName: "勇氣獅王機（熄火怯懦態）",
    pilotName: "膽小獅・里昂（怯懦期）",
    pilotBio: "勇氣胸章遭黑魔女搶走後陷入極度恐慌的膽小獅，雙腳發軟完全不敢往前邁出半步。",
    mechLore: "失去胸口【勇氣胸章】同步共鳴的獅王機。雙肩獅鬃火焰徹底熄滅、只冒出微弱白煙，裝甲與武裝出力大幅萎縮，只能瑟縮在後方依靠【必閃】與【毅力】苦苦自保。",
    pilotLore: "還未找回勇氣胸章時的里昂。只要聽到敵軍警報聲就渾身冷汗直冒，緊抓衣領不敢直視前線，與奪回胸章後的百獸之王判若兩人！",
    shortTag: "獅",
    role: "😨 失去勇氣狀態（無法移動・全能力減半）",
    maxHp: 2500,
    maxSp: 72,
    move: 0,
    armor: 64,
    mechAccuracy: 43,
    mobility: 40,
    repairCost: 1650,
    bounty: 0,
    pilotStats: { melee: 79, shooting: 66, evasion: 66, accuracy: 69, defense: 68, skill: 73 },
    growth: { melee: 6, shooting: 4, evasion: 4, accuracy: 4, defense: 4, skill: 5 },
    spirits: ["flash", "guts", "focus", "hotblood", "superguts", "soul"],
    spiritQuotes: {},
    weapons: [
      { id: "roar_shockwave", type: "ranged", name: "百獸咆哮衝擊波（弱化）", minRange: 1, maxRange: 3, power: 590, hitBonus: 12, critBonus: 14, quote: "拜託不要靠近我……！" },
      { id: "lion_flame_claw", type: "melee", name: "黃金烈焰獅爪裂斬（弱化）", minRange: 1, maxRange: 1, power: 670, hitBonus: 14, critBonus: 22, quote: "嗚哇、別過來啊……！" },
      { id: "coward_tail_sweep", type: "melee", name: "驚慌甩尾連擊（弱化）", minRange: 1, maxRange: 2, power: 720, hitBonus: 14, critBonus: 18, quote: "別、別再逼我啦——（胡亂狂揮！）" }
    ],
    defeatQuote: "嗚哇啊……我果然還是辦不到嗎……"
  },

  lion: {
    templateId: "lion",
    codexId: "lion",
    spriteId: "lion",
    roleType: "balanced",
    faction: "player",
    factionLabel: "奧茲遠征小隊（勇氣覺醒期）",
    level: 5,
    mechName: "勇氣獅王機 LION-BRAVE",
    pilotName: "膽小獅・里昂（覺醒）",
    pilotBio: "奪回【勇氣胸章】後徹底喚醒百獸之王氣魄的黃金雄獅，再也不對黑童話帝國退縮半步！",
    mechLore: "重新嵌入胸口【勇氣胸章】後完全覺醒的超級機體！雙肩黃金獅鬃噴射出熊熊烈焰，獅首胸甲閃耀金光，血量與近戰爆發火力皆屬全隊頂尖！",
    pilotLore: "原本嚇到腿軟的膽小獅，在黃磚大道奪回胸章瞬間徹底脫胎換骨，以無畏的笑容與烈焰獅爪帶領夥伴反攻帝國軍！",
    shortTag: "獅",
    role: "⚔️ 全面型高攻王牌機（全能中上・近戰爆發極強）",
    maxHp: 5000,
    maxSp: 72,
    move: 5,
    armor: 128,
    mechAccuracy: 86,
    mobility: 80,
    repairCost: 1650,
    bounty: 0,
    pilotStats: { melee: 158, shooting: 132, evasion: 132, accuracy: 138, defense: 136, skill: 146 },
    growth: { melee: 6, shooting: 4, evasion: 4, accuracy: 4, defense: 4, skill: 5 },
    spirits: ["flash", "guts", "focus", "hotblood", "superguts", "soul"],
    spiritQuotes: {
      hotblood: "我再也不會逃跑了！覺醒吧，百獸之王的勇氣！！",
      guts: "身為百獸之王，區區砲火怎麼可能讓我低頭！",
      flash: "百獸的直覺全開！這一擊絕對碰不到我！！"
    },
    weapons: [
      { id: "roar_shockwave", type: "ranged", name: "百獸咆哮衝擊波", minRange: 1, maxRange: 3, power: 1180, hitBonus: 12, critBonus: 14, quote: "獅王胸口共鳴砲！把膽怯與敵軍一起震飛！" },
      { id: "lion_flame_claw", type: "melee", name: "黃金烈焰獅爪裂斬", minRange: 1, maxRange: 1, power: 1340, hitBonus: 14, critBonus: 22, quote: "聽見我的咆哮了嗎？！勇氣烈焰獅爪——！" },
      { id: "courage_fang_rush", type: "melee", name: "勇氣突進・熾炎連爪", minRange: 1, maxRange: 2, power: 1440, hitBonus: 16, critBonus: 24, quote: "黃金獅鬃全開！正面突破——熾炎猛獅連爪！！" },
      { id: "king_golden_roar", type: "ranged", name: "百獸霸王・黃金咆哮砲", minRange: 1, maxRange: 4, power: 1760, hitBonus: 16, critBonus: 26, unlockStage: 19, quote: "連黃金魔龍都壓不住我的勇氣！百獸霸王黃金咆哮砲，解放！！" }
    ],
    defeatQuote: "唔喔……剛找回勇氣還不能這麼快退場啊……！"
  },

  // ==================== 中後盤童話盟友 ====================
  cinderella: {
    templateId: "cinderella",
    codexId: "cinderella",
    spriteId: "cinderella",
    roleType: "agile",
    faction: "player",
    factionLabel: "格林童話義勇隊",
    level: 6,
    mechName: "南瓜變形機 PUMPKIN-MK2",
    pilotName: "灰姑娘・辛德瑞拉",
    pilotBio: "神仙教母秘密贊助的超高機動光學機甲駕駛員，在午夜十二點斷電前是最致命的戰場舞者！",
    mechLore: "由高級皇家南瓜馬車變形而成的超輕量化敏捷機體。血量與裝甲偏薄，但擁有驚人的 98 運動性與精準玻璃光束武裝，擅長靈活閃避並高爆擊反殺！",
    pilotLore: "長期受邪惡繼母壓榨的家務少女，決定連同神仙教母改造的南瓜機一起對抗黑童話帝國，徹底解放受苦的童話居民。",
    shortTag: "灰",
    role: "💨 敏捷型高速閃避機（低血低防・超高運動性與命中）",
    maxHp: 3300,
    maxSp: 78,
    move: 5,
    armor: 86,
    mechAccuracy: 92,
    mobility: 98,
    repairCost: 1350,
    bounty: 0,
    pilotStats: { melee: 132, shooting: 148, evasion: 156, accuracy: 150, defense: 110, skill: 152 },
    growth: { melee: 4, shooting: 5, evasion: 6, accuracy: 5, defense: 2, skill: 5 },
    spirits: ["flash", "accel", "focus", "hotblood", "luck", "soul"],
    spiritQuotes: {
      flash: "像在皇家舞會上旋轉一樣——你碰不到我的裙擺喔！",
      accel: "午夜鐘聲響起前，全速衝刺！",
      hotblood: "受夠洗碗跟加班了，這一擊代表所有打工人！"
    },
    weapons: [
      { id: "glass_kick", type: "melee", name: "玻璃高跟光束飛踢", minRange: 1, maxRange: 1, power: 1140, hitBonus: 16, critBonus: 20, quote: "這雙強化玻璃舞鞋可是 300 噸鈦晶打造的喔！" },
      { id: "pumpkin_beam", type: "ranged", name: "南瓜馬車光束砲", minRange: 1, maxRange: 3, power: 1200, hitBonus: 14, critBonus: 16, quote: "午夜十二點前電力全開！南瓜能量光束砲！" },
      { id: "crystal_waltz_slash", type: "melee", name: "水晶舞步・幻影連踢", minRange: 1, maxRange: 2, power: 1320, hitBonus: 20, critBonus: 24, quote: "跟得上我的華爾滋舞步嗎？水晶殘影連踢！" },
      { id: "midnight_stardust", type: "melee", name: "午夜星塵・高跟光束斬", minRange: 1, maxRange: 2, power: 1720, hitBonus: 22, critBonus: 28, unlockStage: 18, quote: "極冰結晶化為舞會星光！午夜星塵・高跟光束斬！！" }
    ],
    defeatQuote: "呀啊！電池剩 1% 了，快要變回普通南瓜啦……！"
  },

  strawpig: {
    templateId: "strawpig",
    codexId: "strawpig",
    spriteId: "strawpig",
    roleType: "agile",
    faction: "player",
    factionLabel: "格林童話義勇隊（三隻小豬大哥）",
    level: 6,
    mechName: "稻草重裝改 STRAW-MK2",
    pilotName: "豬大哥・斯特羅",
    pilotBio: "草屋被吹爆後誤簽帝國黑心合約的豬大哥，被三弟說得救回後成為輕量高速游擊手。",
    mechLore: "以耐高溫金黃鈦纖維編織成的超輕量高速游擊機。裝甲雖薄，但命中與迴避極為靈活，專攻側翼騷擾與高機動包抄！",
    pilotLore: "三隻小豬老大，被三弟救出債務深淵後痛定思痛，與三弟約定一定要一起找回失蹤的豬二哥伍迪。",
    shortTag: "兄",
    role: "💨 敏捷型游擊先鋒（低血低防・高移動高運動性）",
    maxHp: 3400,
    maxSp: 71,
    move: 5,
    armor: 88,
    mechAccuracy: 90,
    mobility: 96,
    repairCost: 1150,
    bounty: 2400,
    pilotStats: { melee: 138, shooting: 134, evasion: 150, accuracy: 144, defense: 112, skill: 140 },
    growth: { melee: 5, shooting: 4, evasion: 5, accuracy: 5, defense: 2, skill: 4 },
    spirits: ["accel", "flash", "guts", "focus", "luck", "hotblood"],
    spiritQuotes: {
      accel: "跑得夠快，帝國合約就追不上我！",
      guts: "這次我絕對不會讓草屋再被吹飛啦！",
      flash: "超輕量化稻草閃避步！打不中我吧！"
    },
    weapons: [
      { id: "bale_rifle", type: "ranged", name: "高壓打包釘槍", minRange: 1, maxRange: 3, power: 1100, hitBonus: 12, critBonus: 12, quote: "看我把你們通通打包裝箱！" },
      { id: "straw_spear", type: "melee", name: "稻草叉熱能長槍", minRange: 1, maxRange: 1, power: 1150, hitBonus: 14, critBonus: 16, quote: "別小看稻草合金！戳下去一樣會冒火花喔！" },
      { id: "haystack_missile_barrage", type: "ranged", name: "還債必達・稻草集束飛彈", minRange: 2, maxRange: 4, power: 1300, hitBonus: 14, critBonus: 18, quote: "這波業績收割我全包了！稻草集束飛彈齊射！" }
    ],
    defeatQuote: "痛痛痛！三弟快幫我撐一下，我先閃了！"
  },

  sleepingbeauty: {
    templateId: "sleepingbeauty",
    codexId: "sleepingbeauty",
    spriteId: "sleepingbeauty",
    roleType: "tank",
    faction: "player",
    factionLabel: "格林童話義勇隊（睡眠要塞）",
    level: 8,
    mechName: "極致賴床號 BED-FORTRESS",
    pilotName: "睡美人・奧蘿拉",
    pilotBio: "被黑魔女偷接電表而徹底清醒的皇室公主，開著厚重移動雙人床砲擊要塞討回公道！",
    mechLore: "高密度記憶床墊裝甲與雙聯裝貪睡鬧鐘砲構成的重裝砲擊坦型要塞！耐久與裝甲極厚，但迴避偏低，善用【加速】與【必中】能穩定轟穿敵軍主力。",
    pilotLore: "得知黑童話帝國偷抽她床墊底下的瞌睡能量後憤怒入隊，起床氣火力讓反派聞風喪膽。",
    shortTag: "睡",
    role: "🛡️ 坦型重裝砲擊要塞（高 HP 高裝甲＋遠程重砲）",
    maxHp: 5100,
    maxSp: 81,
    move: 4,
    armor: 160,
    mechAccuracy: 78,
    mobility: 58,
    repairCost: 1750,
    bounty: 9500,
    pilotStats: { melee: 120, shooting: 158, evasion: 106, accuracy: 146, defense: 152, skill: 140 },
    growth: { melee: 2, shooting: 6, evasion: 2, accuracy: 5, defense: 5, skill: 4 },
    spirits: ["surehit", "guts", "accel", "ironwall", "snipe", "hotblood"],
    spiritQuotes: {
      surehit: "吵醒我睡覺的人，我閉著眼睛都能打中喔……！",
      guts: "再讓我瞇五秒……好，電力回來了！",
      accel: "床底萬向輪全速滑行！搶回電費絕不遲到！"
    },
    weapons: [
      { id: "blanket_slam", type: "melee", name: "棉被泰山壓頂", minRange: 1, maxRange: 1, power: 1120, hitBonus: 10, critBonus: 10, quote: "不要吵……全部給我一起乖乖蓋被子！" },
      { id: "alarm_cannon", type: "ranged", name: "雙聯裝貪睡鬧鐘砲", minRange: 2, maxRange: 4, power: 1260, hitBonus: 12, critBonus: 16, quote: "叮鈴鈴鈴——！讓你們體驗最恐怖的起床氣波動砲！" },
      { id: "lullaby_gravity_beam", type: "ranged", name: "貪睡結界・催眠重力砲", minRange: 2, maxRange: 4, power: 1380, hitBonus: 14, critBonus: 20, quote: "通通乖乖去睡回籠覺吧……高壓催眠重力砲！" },
      { id: "deep_dream_nova", type: "ranged", name: "深層夢境・超重力枕頭星爆", minRange: 2, maxRange: 5, power: 1760, hitBonus: 16, critBonus: 24, unlockStage: 17, quote: "藍鬍子禁庫改裝完成！全部給我沉進十億噸記憶棉星爆裡吧！！" }
    ],
    defeatQuote: "嗚嗚……我的頂級記憶床墊破洞了，先回去補眠……"
  },

  // 敵方第 1 階段：遭黑魔女催眠洗腦夢遊中的睡美人（第 7 話 Phase 1 BOSS）
  sleepingbeauty_sleepwalk: {
    templateId: "sleepingbeauty_sleepwalk",
    codexId: "sleepingbeauty_sleepwalk",
    spriteId: "sleepingbeauty_sleepwalk",
    roleType: "tank",
    faction: "enemy",
    isBoss: true,
    bossTier: "main",
    factionLabel: "黑童話帝國・催眠洗腦期（Phase 1）",
    level: 6,
    mechName: "極致賴床號（夢遊巡航型）",
    pilotName: "睡美人・奧蘿拉（洗腦夢遊）",
    pilotBio: "第 7 話第一階段：遭到黑魔女施放催眠控制環，在深層熟睡與夢遊自動巡航狀態下阻攔入侵者。",
    mechLore: "由黑魔女的翠綠紫霧催眠信號遙控運作的自動防禦形態。雖處於夢遊巡航模式，仍具備極厚記憶床墊裝甲與 2–4 格遠程鬧鐘主砲！",
    pilotLore: "被黑魔女洗腦陷入百年熟睡的奧蘿拉。全程緊閉雙眼迷迷糊糊迎敵——然而一旦把這台夢遊機體打爆把她徹底吵醒，就會引爆恐怖的第二階段起床氣暴走！",
    shortTag: "夢",
    role: "👑 第 7 話 BOSS（Phase 1・洗腦夢遊＋2-4 格砲擊）",
    maxHp: 7600,
    maxSp: 0,
    move: 4,
    armor: 146,
    mechAccuracy: 80,
    mobility: 58,
    repairCost: 0,
    bounty: 4200,
    pilotStats: { melee: 118, shooting: 152, evasion: 104, accuracy: 142, defense: 148, skill: 136 },
    growth: { melee: 2, shooting: 5, evasion: 2, accuracy: 4, defense: 5, skill: 4 },
    spirits: [],
    spiritQuotes: {},
    weapons: [
      { id: "sleepwalk_blanket", type: "melee", name: "夢遊棉被自動拍擊", minRange: 1, maxRange: 1, power: 1060, hitBonus: 10, critBonus: 8, quote: "呼……唔嗯……好吵喔……自動驅離……" },
      { id: "sleepwalk_alarm_cannon", type: "ranged", name: "夢遊催眠長程砲", minRange: 2, maxRange: 4, power: 1180, hitBonus: 12, critBonus: 12, quote: "唔……不准靠近床墊……催眠波動砲……發射……" }
    ],
    defeatQuote: "唔……床架……裂開了……？！"
  },

  // 敵方第 2 階段：起床氣徹底爆發的暴走睡美人（第 7 話 Phase 2 真・大 BOSS，出場套用全能力 +20% 暴走 BUFF！）
  sleepingbeauty_boss: {
    templateId: "sleepingbeauty_boss",
    codexId: "sleepingbeauty_boss",
    spriteId: "sleepingbeauty_boss",
    roleType: "tank",
    faction: "enemy",
    isBoss: true,
    bossTier: "main",
    factionLabel: "強制睡眠暴走領域（Phase 2）",
    level: 7,
    mechName: "極致賴床號（夢魘暴走要塞）",
    pilotName: "睡美人・奧蘿拉（起床氣暴走）",
    pilotBio: "第 7 話第二階段：被強行轟醒後掙脫黑魔女催眠、卻因百年份起床氣全面失控的恐怖暴走大 BOSS！",
    mechLore: "起床氣能量衝破上限後變身而成的暗紫荊棘要塞形態！機首裝甲亮起暗紅魔眼，周身纏繞暴走紫電並使自身與周圍護衛全能力飆升 +20%，搭載 2–4 格毀滅級暗紫重砲！",
    pilotLore: "雙眼泛起駭人紫紅雷光的極度暴走狀態。這時候的她毫無半點撒嬌或迷糊，只想把所有敢吵醒她睡覺的傢伙連同戰場一起炸個粉碎！",
    shortTag: "王",
    role: "👑 第 7 話大 BOSS（Phase 2・起床氣暴走＋全能力 +20%）",
    maxHp: 9600,
    maxSp: 0,
    move: 4,
    armor: 148,
    mechAccuracy: 84,
    mobility: 60,
    repairCost: 0,
    bounty: 7800,
    pilotStats: { melee: 126, shooting: 162, evasion: 108, accuracy: 148, defense: 154, skill: 146 },
    growth: { melee: 2, shooting: 5, evasion: 2, accuracy: 4, defense: 5, skill: 4 },
    spirits: [],
    spiritQuotes: {},
    weapons: [
      { id: "nightmare_blanket_slam", type: "melee", name: "夢魘荊棘粉碎壓頂", minRange: 1, maxRange: 1, power: 1160, hitBonus: 12, critBonus: 14, quote: "吵醒我睡覺的傢伙，全部給我壓成肉餅！！" },
      { id: "nightmare_alarm_cannon", type: "ranged", name: "暗紫暴走毀滅重砲", minRange: 2, maxRange: 4, power: 1280, hitBonus: 14, critBonus: 18, quote: "吵死了！！全部連同這座城堡一起灰飛煙滅吧！！" }
    ],
    defeatQuote: "可惡……暴走的力氣終於耗盡了……！"
  },

  // 失蹤的豬二哥！第 11 話創意登場，三隻小豬兄弟正式大團圓！
  woodpig: {
    templateId: "woodpig",
    codexId: "woodpig",
    spriteId: "woodpig",
    roleType: "tank",
    faction: "player",
    factionLabel: "格林童話義勇隊（三隻小豬二哥）",
    level: 12,
    mechName: "千年原木重裝機 TIMBER-REX",
    pilotName: "豬二哥・伍迪",
    pilotBio: "木屋被大野狼吹爆後失蹤多時，原來是跑去深山拜師精研抗震木構與森林機械的熱血木工大師！",
    mechLore: "以千年紅檜原木配鋼鐵箍環打造的移動木構要塞！右臂搭載整根『攻城紅檜撞角』，左臂配備『高速圓鋸再生木盾』，抗打擊力與近中距離威力極為恐怖！",
    pilotLore: "三隻小豬的二哥，立誓要證明「只要木工結構做得夠硬，連十七級颱風都吹不倒」！重逢大哥與三弟後，三隻小豬鋼鐵兄弟連正式合體！",
    shortTag: "木",
    role: "🛡️ 坦型木構攻城要塞（高 HP 高裝甲・雙重攻城火力）",
    maxHp: 5200,
    maxSp: 87,
    move: 4,
    armor: 162,
    mechAccuracy: 76,
    mobility: 60,
    repairCost: 1850,
    bounty: 0,
    pilotStats: { melee: 156, shooting: 142, evasion: 108, accuracy: 124, defense: 158, skill: 136 },
    growth: { melee: 5, shooting: 4, evasion: 2, accuracy: 4, defense: 6, skill: 4 },
    spirits: ["ironwall", "guts", "surehit", "hotblood", "focus", "superguts"],
    spiritQuotes: {
      ironwall: "百年紅檜榫卯防震結構！大野狼再吹十年也別想吹動！",
      guts: "森林的木氣正在修復裝甲，看我原地重振旗鼓！",
      hotblood: "這根千年紅檜凝聚了我們三兄弟的怒火——給我飛出去吧！"
    },
    weapons: [
      { id: "pinecone_saw", type: "ranged", name: "連鎖松果圓鋸砲", minRange: 1, maxRange: 3, power: 1180, hitBonus: 10, critBonus: 14, quote: "吃我這組全自動旋轉圓鋸加爆裂松果！" },
      { id: "timber_ram", type: "melee", name: "攻城千年紅檜撞角", minRange: 1, maxRange: 1, power: 1300, hitBonus: 12, critBonus: 18, quote: "深山修行奧義——千年紅檜攻城撞擊！！" },
      { id: "redwood_cleaver", type: "melee", name: "紅檜伐木・狂暴雙斧斬", minRange: 1, maxRange: 2, power: 1420, hitBonus: 14, critBonus: 22, quote: "見識森林木工的真本事！狂暴紅檜雙斧連斬！！" }
    ],
    defeatQuote: "唔啊……剛拋光好的紅檜木漆被刮花了啦……！"
  },

  snowwhite: {
    templateId: "snowwhite",
    codexId: "snowwhite",
    spriteId: "snowwhite",
    roleType: "balanced",
    faction: "player",
    factionLabel: "七矮人重工礦業（盟友）",
    level: 15,
    mechName: "魔鏡白雪號 SNOW-MIRROR",
    pilotName: "白雪公主・史諾",
    pilotBio: "與七位矮人工程師經營合法水晶礦場的精明公主，以遠程高命中光束狙擊壓制全場！",
    mechLore: "七矮人重工以高純度礦晶打造的高階全面型狙擊機甲。血量與裝甲均衡穩健，2–4 格超長射程光束槍更是全軍頂尖的遠程殺手！",
    pilotLore: "受夠了壞皇后三番兩次來礦坑傾倒毒蘋果，果斷帶著七矮人水晶科技與紅帽聯軍並肩作戰！",
    shortTag: "雪",
    role: "⚔️ 全面型長程狙擊機（均衡中上・2–4 格高命中光束）",
    maxHp: 4100,
    maxSp: 99,
    move: 5,
    armor: 120,
    mechAccuracy: 94,
    mobility: 80,
    repairCost: 1650,
    bounty: 0,
    pilotStats: { melee: 118, shooting: 164, evasion: 134, accuracy: 166, defense: 140, skill: 154 },
    growth: { melee: 2, shooting: 6, evasion: 4, accuracy: 6, defense: 4, skill: 5 },
    spirits: ["surehit", "ironwall", "trust", "snipe", "hotblood", "luck"],
    spiritQuotes: {
      surehit: "魔鏡雷達鎖定完畢，這一發絕對正中紅心！",
      ironwall: "七矮人特調水晶稜鏡護盾，全面展開！",
      guts: "礦場還沒收工，這點擦傷不算什麼！"
    },
    weapons: [
      { id: "mirror_shield_bash", type: "melee", name: "水晶稜鏡衝擊盾", minRange: 1, maxRange: 1, power: 1160, hitBonus: 14, critBonus: 14, quote: "近距離也別小看七矮人打造的純晶重盾！" },
      { id: "prism_beam_rifle", type: "ranged", name: "魔鏡折射高能光束槍", minRange: 2, maxRange: 4, power: 1300, hitBonus: 18, critBonus: 20, quote: "告訴我誰是最準的狙擊手？水晶光束，發射！" },
      { id: "mirror_refraction_ray", type: "ranged", name: "極光折射・雙重魔鏡砲", minRange: 2, maxRange: 4, power: 1420, hitBonus: 20, critBonus: 22, quote: "雙面極光魔鏡聚焦完畢！雙重折射砲，精準貫穿！" },
      { id: "aurora_seven_prism", type: "ranged", name: "極光菱鏡・七彩齊射", minRange: 2, maxRange: 5, power: 1740, hitBonus: 22, critBonus: 26, unlockStage: 18, quote: "七矮人水晶與極光稜鏡共鳴！七彩折射齊射，貫穿全場！！" }
    ],
    defeatQuote: "呀啊！鏡面塗層刮花了……矮人們會唸我一整個星期啦……"
  },

  alice: {
    templateId: "alice",
    codexId: "alice",
    spriteId: "alice",
    roleType: "agile",
    faction: "player",
    factionLabel: "奇境量子茶會（盟友）",
    level: 15,
    mechName: "懷錶量子機 CHRONO-RABBIT",
    pilotName: "愛麗絲・汪德蘭",
    pilotBio: "誤闖量子兔子洞後學會時間加速的元氣少女，最討厭別人害她趕不上三點鐘下午茶！",
    mechLore: "背後裝配巨型金色懷錶推進環的極限敏捷王牌！血量與裝甲偏薄，但擁有全軍最高 106 運動性與超高爆擊秒針光束劍！",
    pilotLore: "為了奪回安穩的三點鐘下午茶並揪出偷抽時間能量的黑童話帝國，正式加入聯軍一路打向帝國核心！",
    shortTag: "愛",
    role: "💨 敏捷型極限閃避王牌（低血低防・全軍最高運動性與爆擊）",
    maxHp: 3400,
    maxSp: 100,
    move: 5,
    armor: 88,
    mechAccuracy: 94,
    mobility: 106,
    repairCost: 1700,
    bounty: 0,
    pilotStats: { melee: 160, shooting: 144, evasion: 168, accuracy: 156, defense: 116, skill: 170 },
    growth: { melee: 5, shooting: 4, evasion: 6, accuracy: 5, defense: 3, skill: 6 },
    spirits: ["accel", "flash", "focus", "hotblood", "snipe", "soul"],
    spiritQuotes: {
      accel: "糟糕要遲到了！懷錶加速齒輪全開！",
      flash: "時間跳躍零點五秒——你的攻擊打在殘影上囉！",
      hotblood: "敢打翻我的紅茶跟點心，就準備吃我這記全力秒針斬！"
    },
    weapons: [
      { id: "teacup_pulse_cannon", type: "ranged", name: "超時空茶杯脈衝砲", minRange: 1, maxRange: 3, power: 1220, hitBonus: 14, critBonus: 18, quote: "請享用滾燙的伯爵紅茶粒子砲！" },
      { id: "second_hand_saber", type: "melee", name: "量子秒針光束劍", minRange: 1, maxRange: 1, power: 1340, hitBonus: 16, critBonus: 26, quote: "滴答、滴答——時間到囉，量子秒針斬！" },
      { id: "rabbit_hole_blink", type: "melee", name: "兔洞躍遷・雙針閃擊", minRange: 1, maxRange: 2, power: 1480, hitBonus: 20, critBonus: 30, quote: "穿過兔子洞繞到你背後囉！時空雙針閃擊！" },
      { id: "chrono_stop_finale", type: "melee", name: "量子時停・懷錶終焉斬", minRange: 1, maxRange: 2, power: 1840, hitBonus: 24, critBonus: 36, unlockStage: 20, quote: "三點鐘茶會宣告結束！時間靜止——量子懷錶終焉斬！！" }
    ],
    defeatQuote: "嗚哇！懷錶指針卡住了……下午茶要趕不上了啦……"
  },

  // ==================== 敵方勢力（4,000 HP 基準＋小王／大王高血量！） ====================
  strawpig_enemy: {
    templateId: "strawpig_enemy",
    codexId: "strawpig_enemy",
    spriteId: "strawpig_enemy",
    roleType: "agile",
    faction: "enemy",
    factionLabel: "黑童話帝國・查封打工部（債奴期）",
    level: 3,
    mechName: "稻草重裝改・債奴查封型",
    pilotName: "豬大哥・斯特羅（債奴期）",
    pilotBio: "茅草屋被大野狼吹爆後急著借錢重建，結果誤簽邪惡繼母 999% 複利高利貸而被迫站在敵陣打工還債。",
    mechLore: "第 6 話受邪惡繼母指揮出動查封灰姑娘南瓜機的敵對狀態機體！雖被貼滿催繳封條被迫迎戰，但本質仍是高機動的碳纖稻草輕裝機。",
    pilotLore: "敵對時期的豬大哥。滿腦子只想趕快把債還清，根本不想跟三弟動手——只要讓豬三弟靠近相鄰 1 格執行【💬 說得】幫他處理掉高利貸合約，就會立刻回歸我方陣營！",
    shortTag: "債",
    role: "💨 敵對債奴機（第 6 話可由豬三弟相鄰【說得】勸回！）",
    maxHp: 3900,
    maxSp: 0,
    move: 5,
    armor: 88,
    mechAccuracy: 90,
    mobility: 96,
    repairCost: 0,
    bounty: 2400,
    pilotStats: { melee: 136, shooting: 146, evasion: 150, accuracy: 148, defense: 112, skill: 148 },
    growth: { melee: 4, shooting: 5, evasion: 5, accuracy: 5, defense: 3, skill: 5 },
    spirits: [],
    spiritQuotes: {},
    weapons: [
      { id: "straw_whip_enemy", type: "melee", name: "超壓縮稻草鞭", minRange: 1, maxRange: 1, power: 1080, hitBonus: 16, critBonus: 20, quote: "對不起啦三弟，不打工還債繼母會扣我違約金啊！" },
      { id: "straw_needle_enemy", type: "ranged", name: "高壓稻草穿甲針", minRange: 1, maxRange: 3, power: 1040, hitBonus: 14, critBonus: 16, quote: "沒辦法，今天這單查封業績一定要交差！" }
    ],
    defeatQuote: "嗚啊——機體壞了這下債更還不完了啦……！"
  },

  wolf_grunt: {
    templateId: "wolf_grunt",
    codexId: "wolf_grunt",
    spriteId: "wolf_grunt",
    roleType: "balanced",
    faction: "enemy",
    factionLabel: "黑童話帝國・大野狼軍團",
    level: 1,
    mechName: "量產型・鋼牙狼機",
    pilotName: "餓狼雜兵",
    pilotBio: "為了年底獎金與加薪而被派來搶紅豆湯的黑童話帝國基層員工。",
    mechLore: "黑童話帝國最先投入量產的近戰雜魚機，造價便宜好維修，單眼攝影機具備夜間林間熱感應能力。",
    pilotLore: "大野狼沃爾夫麾下的打工狼群，平常最關心加班費有沒有照算、以及能不能分到一口外婆紅豆湯。",
    shortTag: "狼",
    role: "⚔️ 量產近戰兵（基礎標準機）",
    maxHp: 3000,
    maxSp: 0,
    move: 3,
    armor: 82,
    mechAccuracy: 68,
    mobility: 58,
    repairCost: 0,
    bounty: 1400,
    pilotStats: { melee: 108, shooting: 100, evasion: 102, accuracy: 108, defense: 104, skill: 100 },
    spirits: [],
    weapons: [
      { id: "wolf_claw", type: "melee", name: "鋼鐵狼爪", minRange: 1, maxRange: 1, power: 860, hitBonus: 5, critBonus: 5, quote: "老大說搶到紅豆湯就幫我們加薪！上啊！" }
    ],
    defeatQuote: "嗚哇！這年頭連送外賣的都開重裝機甲嗎——！"
  },

  wolf_demolisher: {
    templateId: "wolf_demolisher",
    codexId: "wolf_demolisher",
    spriteId: "wolf_demolisher",
    roleType: "balanced",
    faction: "enemy",
    factionLabel: "黑童話帝國・大野狼軍團",
    level: 2,
    mechName: "拆屋型・餓狼砲擊機",
    pilotName: "餓狼工程兵",
    pilotBio: "領雙倍加班費到處拆房子與強佔據點的黑童話帝國重砲兵。",
    mechLore: "在鋼牙狼機肩上加裝高壓吹風迫擊砲的遠程衍生型，火力與耐久高於一般量產機。",
    pilotLore: "擁有拆遷證照的野狼工程隊成員，直到踢到磚屋王跟千年原木機這兩塊鐵板才學會做人。",
    shortTag: "砲",
    role: "⚔️ 遠程砲擊量產機",
    maxHp: 3800,
    maxSp: 0,
    move: 3,
    armor: 104,
    mechAccuracy: 74,
    mobility: 58,
    repairCost: 0,
    bounty: 1800,
    pilotStats: { melee: 108, shooting: 126, evasion: 100, accuracy: 116, defense: 116, skill: 108 },
    spirits: [],
    weapons: [
      { id: "wolf_claw_2", type: "melee", name: "拆屋鐵鎚", minRange: 1, maxRange: 1, power: 880, hitBonus: 5, critBonus: 5, quote: "給我拆！通通都是違章建築！" },
      { id: "air_mortar", type: "ranged", name: "高壓吹風迫擊砲", minRange: 2, maxRange: 4, power: 980, hitBonus: 6, critBonus: 8, quote: "呼——吹飛你的屋頂啦！" }
    ],
    defeatQuote: "工地主任救命啊！這群主角不講武德啦！"
  },

  wolf_boss: {
    templateId: "wolf_boss",
    codexId: "wolf_boss",
    spriteId: "wolf_boss",
    roleType: "balanced",
    faction: "enemy",
    factionLabel: "黑童話帝國・大野狼軍團",
    isBoss: true,
    bossTier: "main",
    level: 2,
    mechName: "大野狼指揮官機",
    pilotName: "大野狼・沃爾夫",
    pilotBio: "黑童話帝國森林分部長，總是威風出場卻屢屢慘遭主角群痛扁的搞笑反派頭目。",
    mechLore: "黑童話帝國配發的紫色指揮官專用重裝機，裝甲與出力遠勝量產型。",
    pilotLore: "自稱黑森林最強反派，最怕的是月底修機甲帳單，以及後來在帝國總部廚房見到小紅帽外婆的恐怖氣場。",
    shortTag: "王",
    role: "👑 全面型指揮官 BOSS",
    maxHp: 6500,
    maxSp: 0,
    move: 4,
    armor: 115,
    mechAccuracy: 80,
    mobility: 72,
    repairCost: 0,
    bounty: 4800,
    pilotStats: { melee: 124, shooting: 120, evasion: 118, accuracy: 124, defense: 124, skill: 122 },
    spirits: [],
    weapons: [
      { id: "fang_blade", type: "melee", name: "惡狼熱能巨刃", minRange: 1, maxRange: 1, power: 1060, hitBonus: 10, critBonus: 12, quote: "桀桀桀！連你跟紅豆湯我全都要！" },
      { id: "howl_gun", type: "ranged", name: "吹氣颱風加農砲", minRange: 1, maxRange: 3, power: 1020, hitBonus: 8, critBonus: 10, quote: "我要深吸一口氣，把你吹到外太空！" }
    ],
    defeatQuote: "可惡的小紅帽！這台機甲分期付款還沒繳完啊——我會回來的！"
  },

  wolf_boss_s2: {
    templateId: "wolf_boss_s2",
    codexId: "wolf_boss",
    spriteId: "wolf_boss",
    roleType: "balanced",
    faction: "enemy",
    factionLabel: "黑童話帝國・大野狼軍團",
    isBoss: true,
    bossTier: "main",
    level: 4,
    mechName: "改裝指揮機・大野狼強襲型",
    pilotName: "大野狼・沃爾夫",
    pilotBio: "不斷加裝高壓吹氣砲與黑核反應爐捲土重來的帝國幹部！",
    mechLore: "將原有指揮官機換裝十七級颱風吹氣砲與黑核增壓模組後的強化決戰型態。",
    pilotLore: "越挫越勇的帝國搞笑幹部，在總部意外撞見外婆把黑核爐拿來煮紅豆湯後內心留下了極大陰影。",
    shortTag: "王",
    role: "👑 強化型指揮官 BOSS",
    maxHp: 9200,
    maxSp: 0,
    move: 4,
    armor: 138,
    mechAccuracy: 84,
    mobility: 78,
    repairCost: 0,
    bounty: 6800,
    pilotStats: { melee: 138, shooting: 140, evasion: 126, accuracy: 134, defense: 138, skill: 132 },
    spirits: [],
    weapons: [
      { id: "fang_blade_s2", type: "melee", name: "強化惡狼破城刃", minRange: 1, maxRange: 1, power: 1180, hitBonus: 12, critBonus: 14, quote: "這次我連建築工地跟你們一起劈成兩半！" },
      { id: "typhoon_cannon", type: "ranged", name: "十七級颱風吹氣砲", minRange: 2, maxRange: 4, power: 1260, hitBonus: 10, critBonus: 12, quote: "十七級強風警報！給我連機甲一起吹飛吧！" }
    ],
    defeatQuote: "不、不可能！我的十七級颱風砲居然吹不動？！分期付款怎麼辦啊——！"
  },

  clock_knight: {
    templateId: "clock_knight",
    codexId: "clock_knight",
    spriteId: "clock_knight",
    roleType: "agile",
    faction: "enemy",
    factionLabel: "黑童話帝國・邪惡繼母查封部",
    level: 4,
    mechName: "午夜發條騎士 CLOCK-KNIGHT",
    pilotName: "查封發條兵",
    pilotBio: "邪惡繼母專屬的高機動發條衛兵，高命中高迴避且專精近中程斬擊！",
    mechLore: "裝配精密黃銅發條推進器與午夜時鐘盾牌的敏捷量產兵種，命中與迴避顯著高於一般狼兵。",
    pilotLore: "只要聽到十二點鐘聲就會進入加班亢奮模式，是繼母最愛派去各地查封據點的精銳部隊。",
    shortTag: "鐘",
    role: "💨 敏捷型精銳雜兵（高命中高迴避）",
    maxHp: 3600,
    maxSp: 0,
    move: 4,
    armor: 96,
    mechAccuracy: 86,
    mobility: 88,
    repairCost: 0,
    bounty: 2000,
    pilotStats: { melee: 130, shooting: 122, evasion: 138, accuracy: 136, defense: 110, skill: 124 },
    spirits: [],
    weapons: [
      { id: "clock_halberd", type: "melee", name: "時針斬擊巨劍", minRange: 1, maxRange: 1, power: 1060, hitBonus: 12, critBonus: 12, quote: "午夜已到！立刻繳出你的機甲使用權！" },
      { id: "bell_beam", type: "ranged", name: "催繳單光束槍", minRange: 1, maxRange: 2, power: 980, hitBonus: 10, critBonus: 8, quote: "叮噹叮噹！查封通告射擊！" }
    ],
    defeatQuote: "發條斷掉了……這下沒辦法準時打卡下班了……"
  },

  stepmother_boss: {
    templateId: "stepmother_boss",
    codexId: "stepmother_boss",
    spriteId: "stepmother_boss",
    roleType: "balanced",
    faction: "enemy",
    factionLabel: "黑童話帝國・財務查封部",
    isBoss: true,
    bossTier: "main",
    level: 6,
    mechName: "魔鏡催債號 MIRROR-DEBT",
    pilotName: "邪惡繼母・特蕾梅",
    pilotBio: "黑童話帝國財務總管，專靠不平等合約與強制查封把童話主角逼上絕路。",
    mechLore: "融合暗黑魔鏡光束陣與高級貴婦裝甲的帝國幹部重裝機，血量、裝甲與火力皆屬大王等級！",
    pilotLore: "總把「一切照合約走」掛在嘴邊的冷酷貴婦，卻常被灰姑娘與主角團的熱血嘴砲氣到跳腳。",
    shortTag: "母",
    role: "👑 大王級幹部 BOSS（高血量全面火力）",
    maxHp: 11200,
    maxSp: 0,
    move: 4,
    armor: 144,
    mechAccuracy: 88,
    mobility: 80,
    repairCost: 0,
    bounty: 9200,
    pilotStats: { melee: 142, shooting: 152, evasion: 134, accuracy: 148, defense: 146, skill: 144 },
    spirits: [],
    weapons: [
      { id: "mirror_whip", type: "melee", name: "魔鏡電漿鞭擊", minRange: 1, maxRange: 1, power: 1240, hitBonus: 14, critBonus: 16, quote: "沒教養的丫頭，給我乖乖回閣樓掃地！" },
      { id: "debt_laser", type: "ranged", name: "連本帶利魔鏡砲", minRange: 2, maxRange: 4, power: 1320, hitBonus: 12, critBonus: 16, quote: "連本帶利一起清算！魔鏡主砲，發射！" }
    ],
    defeatQuote: "荒唐……我的貴賓機甲竟然被一群童話屁孩打壞了……！"
  },

  pillow_golem: {
    templateId: "pillow_golem",
    codexId: "pillow_golem",
    spriteId: "pillow_golem",
    roleType: "tank",
    faction: "enemy",
    factionLabel: "黑童話帝國・黑魔女睡眠部隊",
    level: 5,
    mechName: "羽絨催眠機 PILLOW-BOT",
    pilotName: "夢魘枕頭兵",
    pilotBio: "黑魔女以記憶枕與催眠音箱打造的防禦坦型守衛，血厚防高專門拖住敵人推進！",
    mechLore: "厚實蓬鬆的記憶棉裝甲能吸收大量物理與光束衝擊，屬於血量與裝甲偏高的敵方坦型兵種。",
    pilotLore: "連值班都會打呵欠的睡眠機器人，卻意外地非常耐打。",
    shortTag: "枕",
    role: "🛡️ 坦型防禦雜兵（高 HP 高裝甲・低迴避）",
    maxHp: 4600,
    maxSp: 0,
    move: 3,
    armor: 140,
    mechAccuracy: 74,
    mobility: 56,
    repairCost: 0,
    bounty: 2100,
    pilotStats: { melee: 118, shooting: 128, evasion: 102, accuracy: 118, defense: 146, skill: 114 },
    spirits: [],
    weapons: [
      { id: "pillow_bonk", type: "melee", name: "重磅羽絨枕頭砸擊", minRange: 1, maxRange: 1, power: 960, hitBonus: 8, critBonus: 6, quote: "乖……躺下來睡覺吧……！" },
      { id: "lullaby_wave", type: "ranged", name: "催眠羽絨擴散砲", minRange: 2, maxRange: 4, power: 1040, hitBonus: 10, critBonus: 8, quote: "搖籃曲音波最大出力……哈啊……" }
    ],
    defeatQuote: "嗚啊……羽絨漫天飛了……好想繼續睡……"
  },

  witch_subboss: {
    templateId: "witch_subboss",
    codexId: "witch_subboss",
    spriteId: "witch_subboss",
    roleType: "balanced",
    faction: "enemy",
    factionLabel: "黑童話帝國・黑魔女魔導部隊",
    isBoss: true,
    bossTier: "sub",
    level: 6,
    mechName: "荊棘紡錘機 THORN-SPINDLE",
    pilotName: "黑魔女・梅菲絲",
    pilotBio: "黑童話帝國魔導參謀！老謀深算的陰謀家，總是帶著護衛部隊處處與主角團作對。",
    mechLore: "以暗黑荊棘合金與翠綠魔導核心打造的精銳小王機甲，高機動與中遠程火力兼具。",
    pilotLore: "負責統籌各區域能源掠奪的冷豔幹部，最近發現總部廚房那位「人質老奶奶」似乎比帝國軍官還大牌而倍感困惑。",
    shortTag: "巫",
    role: "⚡ 小王級魔導幹部 BOSS",
    maxHp: 8600,
    maxSp: 0,
    move: 4,
    armor: 132,
    mechAccuracy: 90,
    mobility: 86,
    repairCost: 0,
    bounty: 6800,
    pilotStats: { melee: 140, shooting: 152, evasion: 146, accuracy: 150, defense: 136, skill: 148 },
    spirits: [],
    weapons: [
      { id: "spindle_lance", type: "melee", name: "詛咒紡錘穿刺槍", minRange: 1, maxRange: 1, power: 1220, hitBonus: 12, critBonus: 18, quote: "被這根紡錘刺到，就乖乖睡上一百年吧！" },
      { id: "thorn_beam", type: "ranged", name: "翡翠荊棘魔導砲", minRange: 2, maxRange: 4, power: 1160, hitBonus: 12, critBonus: 14, quote: "別想打擾帝國的能源計畫，全部給我退下！" }
    ],
    defeatQuote: "哼……竟然敢弄壞我的紡錘機！先撤退重整戰線！"
  },

  apple_drone: {
    templateId: "apple_drone",
    codexId: "apple_drone",
    spriteId: "apple_drone",
    roleType: "agile",
    faction: "enemy",
    factionLabel: "黑童話帝國・壞皇后生技部",
    level: 8,
    mechName: "毒蘋果自走機 APPLE-BOT",
    pilotName: "毒蘋果 AI 兵",
    pilotBio: "壞皇后大量生產的敏捷型浮游毒果無人機，擅長遠距離酸蝕雷射干擾。",
    mechLore: "球型浮游推進設計賦予其高運動性與高命中，是後半關卡極具威脅的敏捷射擊雜兵。",
    pilotLore: "發射飛彈前會循環播放試吃廣播的洗腦型無人機。",
    shortTag: "果",
    role: "💨 敏捷型遠程無人機（高迴避高命中）",
    maxHp: 3700,
    maxSp: 0,
    move: 4,
    armor: 92,
    mechAccuracy: 88,
    mobility: 90,
    repairCost: 0,
    bounty: 2600,
    pilotStats: { melee: 120, shooting: 150, evasion: 142, accuracy: 146, defense: 114, skill: 134 },
    spirits: [],
    weapons: [
      { id: "apple_ram", type: "melee", name: "鐵皮毒果撞擊", minRange: 1, maxRange: 1, power: 960, hitBonus: 10, critBonus: 8, quote: "嗶嗶——強制試吃免費毒蘋果！" },
      { id: "toxic_juice_beam", type: "ranged", name: "酸蝕果汁擴散雷射", minRange: 2, maxRange: 4, power: 1120, hitBonus: 12, critBonus: 12, quote: "滴滴答答！高濃縮過期蘋果酸雷射發射！" }
    ],
    defeatQuote: "嗶——果核過熱……蘋果派烤焦了……！"
  },

  evilqueen: {
    templateId: "evilqueen",
    codexId: "evilqueen",
    spriteId: "evilqueen",
    roleType: "balanced",
    faction: "enemy",
    factionLabel: "黑童話帝國・魔鏡審美委員會",
    isBoss: true,
    bossTier: "main",
    level: 10,
    mechName: "毒蘋果女皇號 POISON-QUEEN",
    pilotName: "壞皇后・米勒",
    pilotBio: "黑童話帝國四天王之一！擁有超遠 4 格劇毒導彈與驚人裝甲的頂級大王！",
    mechLore: "嵌有高能『劇毒蘋果核反應爐』與暗黑魔鏡光環的四天王專用重裝機甲，血量突破 14,000！",
    pilotLore: "每天都要問魔鏡誰最美，最近問『帝國裡誰最可怕』時魔鏡竟然顯示出一位在廚房攪拌紅豆湯的老奶奶，令她百思不得其解。",
    shortTag: "后",
    role: "👑 四天王級大 BOSS（超高血量＋4 格重火力）",
    maxHp: 14200,
    maxSp: 0,
    move: 4,
    armor: 162,
    mechAccuracy: 94,
    mobility: 82,
    repairCost: 0,
    bounty: 14000,
    pilotStats: { melee: 146, shooting: 178, evasion: 146, accuracy: 170, defense: 160, skill: 166 },
    spirits: [],
    weapons: [
      { id: "queen_mirror_slash", type: "melee", name: "碎鏡荊棘鞭擊", minRange: 1, maxRange: 1, power: 1360, hitBonus: 14, critBonus: 18, quote: "竟敢把我的鏡面裝甲弄髒，不可原諒！" },
      { id: "poison_apple_salvo", type: "ranged", name: "劇毒蘋果連發導彈", minRange: 1, maxRange: 4, power: 1460, hitBonus: 14, critBonus: 20, quote: "魔鏡啊魔鏡，把眼前這群討厭的傢伙通通炸飛吧！" }
    ],
    defeatQuote: "不可能！！魔鏡明明說過這台女皇號是最無敵的……我先撤回帝國要塞補妝！"
  },

  // ==================== 第 14～16 話新加入我方夥伴（人魚公主＆可變形糖果屋兄妹！） ====================
  mermaid: {
    templateId: "mermaid",
    codexId: "mermaid",
    spriteId: "mermaid",
    roleType: "support",
    canRepair: true,
    faction: "player",
    factionLabel: "糖霜海峽防衛隊（盟友）",
    level: 13,
    mechName: "潮汐聲納機 SIREN-WAVE",
    pilotName: "人魚公主・艾莉兒",
    pilotBio: "拒絕簽下『嗓音抵債合約』的海峽公主！同時具備高階戰場修理歌聲與遠程音波破甲砲的雙棲支援王牌！",
    mechLore: "以深海珍珠合金打造的優雅雙棲輔助機甲！除了內建能修復友機裝甲的『治癒潮汐聲納』，還能發射 2–4 格超高穿透力的豎琴音波光束砲。",
    pilotLore: "為了守護糖霜海峽不受帝國廢油與護盾汙染，毅然開著祖傳聲納機加入格林童話聯軍，成為繼皮諾丘後全隊第二位可靠的戰場治療者。",
    shortTag: "魚",
    role: "🔧 輔助修理＋遠程音波砲（隊伍第二位戰場修理王牌！）",
    maxHp: 4100,
    maxSp: 94,
    move: 5,
    armor: 112,
    mechAccuracy: 94,
    mobility: 94,
    repairCost: 1600,
    bounty: 0,
    pilotStats: { melee: 130, shooting: 162, evasion: 158, accuracy: 160, defense: 132, skill: 164 },
    growth: { melee: 3, shooting: 5, evasion: 5, accuracy: 5, defense: 4, skill: 5 },
    spirits: ["surehit", "flash", "trust", "focus", "snipe", "bless"],
    spiritQuotes: {
      surehit: "深海聲納鎖定完成，這道歌聲絕對直擊目標！",
      guts: "海潮會治癒一切傷痕，我還能繼續守護大家！",
      flash: "就像穿梭在浪花裡一樣輕盈，碰不到我的！",
      accel: "順著海流全速推進，立刻趕去幫隊友修理！"
    },
    weapons: [
      { id: "coral_buckler_wave", type: "melee", name: "珊瑚音浪震擊盾", minRange: 1, maxRange: 1, power: 1220, hitBonus: 14, critBonus: 16, quote: "近距離也別小看深海珊瑚震盪波！" },
      { id: "siren_harp_cannon", type: "ranged", name: "人魚豎琴聲納光束砲", minRange: 2, maxRange: 4, power: 1380, hitBonus: 18, critBonus: 22, quote: "聆聽大海的怒濤吧！人魚豎琴高頻音波砲，發射！" },
      { id: "abyssal_tide_symphony", type: "ranged", name: "深海狂潮・共鳴重奏砲", minRange: 2, maxRange: 5, power: 1520, hitBonus: 20, critBonus: 24, quote: "潮汐共鳴全出力——深海重奏波，沖散敵陣吧！" }
    ],
    defeatQuote: "嗚……聲納音叉過熱了，先下潛冷卻一下……！"
  },

  hansel: {
    templateId: "hansel",
    codexId: "hansel",
    spriteId: "hansel",
    roleType: "tank",
    transformPair: "gretel",
    syncUpgradeKey: "hansel",
    hideInSortie: false,
    faction: "player",
    factionLabel: "糖果屋雙核戰隊（盟友）",
    level: 18,
    mechName: "重裝薑餅機 GINGER-TANK（哥哥形態）",
    pilotName: "哥哥・漢賽爾",
    pilotBio: "與妹妹葛蕾特共乘同一台雙核變形機甲的可靠大哥！負責【重裝坦克形態】扛線重擊，可隨時透過【🔄 變形】切換為妹妹的敏捷形態！",
    mechLore: "糖果屋兄妹秘密改造的雙核變形機甲『形態 A』！以九層高密度焦糖威化裝甲與餅乾堡壘盾著稱，擅長前排抗傷重錘；與妹妹的『高速糖霜機』共享同一套機體改造！",
    pilotLore: "為了保護妹妹不再被糖果女巫騙進烤箱，練就一身銅牆鐵壁般的護衛本領，戰場上與妹妹各自擁有獨立精神力池（SP），輪流掌控戰局。",
    shortTag: "兄",
    role: "🛡️ 雙核變形・坦型形態（高血高防｜可隨時【🔄 變形】切換妹妹敏捷形態）",
    maxHp: 5600,
    maxSp: 96,
    move: 4,
    armor: 172,
    mechAccuracy: 90,
    mobility: 72,
    repairCost: 1900,
    bounty: 0,
    pilotStats: { melee: 168, shooting: 142, evasion: 120, accuracy: 148, defense: 176, skill: 152 },
    growth: { melee: 5, shooting: 3, evasion: 2, accuracy: 4, defense: 6, skill: 4 },
    spirits: ["ironwall", "surehit", "trust", "focus", "hotblood", "superguts"],
    spiritQuotes: {
      surehit: "別想逃！哥哥這記焦糖重錘絕對正中目標！",
      ironwall: "葛蕾特退後！九層威化堡壘盾全開，這裡由哥哥扛下來！",
      guts: "只要補一口焦糖就能再撐十回合，沒問題的！",
      hotblood: "敢欺負我妹妹的傢伙，準備吃下全火力重裝猛擊吧！"
    },
    weapons: [
      { id: "biscuit_mortar", type: "ranged", name: "威化堡壘雙聯重砲", minRange: 2, maxRange: 4, power: 1400, hitBonus: 12, critBonus: 14, quote: "雙肩餅乾砲塔裝填完畢，全彈轟炸！" },
      { id: "caramel_warhammer", type: "melee", name: "焦糖高熱重裝戰錘", minRange: 1, maxRange: 1, power: 1520, hitBonus: 14, critBonus: 20, quote: "吃我這記十噸重的焦糖高熱戰錘——！" },
      { id: "nougat_buster_slam", type: "melee", name: "牛軋糖裝甲・重壓裂地錘", minRange: 1, maxRange: 2, power: 1640, hitBonus: 16, critBonus: 22, quote: "哥哥全力出擊！高密度牛軋糖重壓裂地錘！！" },
      { id: "ginger_fortress_breaker", type: "melee", name: "焦糖重裝・薑餅城牆爆裂擊", minRange: 1, maxRange: 2, power: 1840, hitBonus: 18, critBonus: 26, unlockStage: 20, quote: "兄妹雙核覺醒！十萬卡路里焦糖重裝——薑餅城牆爆裂擊！！" }
    ],
    defeatQuote: "可惡……葛蕾特快拉彈射桿，哥哥撐不住啦……！"
  },

  gretel: {
    templateId: "gretel",
    codexId: "gretel",
    spriteId: "gretel",
    roleType: "agile",
    transformPair: "hansel",
    syncUpgradeKey: "hansel",
    hideInSortie: true,
    faction: "player",
    factionLabel: "糖果屋雙核戰隊（盟友）",
    level: 18,
    mechName: "高速糖霜機 CANDY-DASH（妹妹形態）",
    pilotName: "妹妹・葛蕾特",
    pilotBio: "與哥哥漢賽爾共乘同一台雙核變形機甲的靈巧小妹！透過【🔄 變形】卸下重甲切換成超高速敏捷型態，擁有獨立精神力池（SP）與驚人閃避爆擊！",
    mechLore: "糖果屋兄妹雙核變形機甲『形態 B』！捨棄厚重裝甲換取 6 格移動力與 108 極致運動性，雙持薄荷糖結晶雙刃斬裂敵陣；改造進度與哥哥的『重裝薑餅機』100% 同步！",
    pilotLore: "鬼靈精怪又身手敏捷的妹妹，最擅長趁哥哥吸引火力後一鍵變形突襲收割，出戰編成由哥哥代表出擊，進戰場後可隨時自由切換雙形態。",
    shortTag: "妹",
    role: "💨 雙核變形・敏捷形態（高移動高閃避｜獨立 SP｜與哥哥同步改造）",
    maxHp: 3700,
    maxSp: 101,
    move: 6,
    armor: 102,
    mechAccuracy: 98,
    mobility: 108,
    repairCost: 1900,
    bounty: 0,
    pilotStats: { melee: 164, shooting: 152, evasion: 174, accuracy: 166, defense: 118, skill: 176 },
    growth: { melee: 5, shooting: 4, evasion: 6, accuracy: 5, defense: 3, skill: 6 },
    spirits: ["accel", "flash", "focus", "surehit", "hotblood", "soul"],
    spiritQuotes: {
      accel: "糖霜推進翼全開！看我一瞬間繞到敵人背後！",
      flash: "太慢囉～妹妹的薄荷殘影你根本抓不到！",
      surehit: "哥哥幫忙牽制住，這記偷襲百分百命中！",
      hotblood: "哼，別把我們兄妹當軟糖捏喔！雙刃全速連斬！！"
    },
    weapons: [
      { id: "frosting_needle_burst", type: "ranged", name: "極速糖霜飛針連射", minRange: 1, maxRange: 3, power: 1360, hitBonus: 18, critBonus: 24, quote: "一邊高速飄移一邊射擊，這才是妹妹的風格！" },
      { id: "mint_twin_daggers", type: "melee", name: "薄荷結晶雙刃亂舞", minRange: 1, maxRange: 1, power: 1480, hitBonus: 20, critBonus: 32, quote: "唰唰唰——薄荷雙刃把你切成方糖塊！" },
      { id: "sugar_rush_flurry", type: "melee", name: "糖分超載・高速幻影斬", minRange: 1, maxRange: 2, power: 1620, hitBonus: 22, critBonus: 34, quote: "糖分補給 200%！妹妹的高速幻影連斬來囉！" },
      { id: "peppermint_blade_storm", type: "melee", name: "極速糖霜・千刃薄荷風暴", minRange: 1, maxRange: 2, power: 1820, hitBonus: 24, critBonus: 36, unlockStage: 20, quote: "糖霜引擎突破音速！極速千刃薄荷風暴，把你切成碎冰！！" }
    ],
    defeatQuote: "呀啊！哥哥快切換重甲回來救場啦……！"
  },

  // ==================== 第 14～25 話新登場大型頭目＆最終武神 BOSS ====================
  seawitch_boss: {
    templateId: "seawitch_boss",
    codexId: "seawitch_boss",
    spriteId: "seawitch_boss",
    roleType: "balanced",
    faction: "enemy",
    factionLabel: "黑童話帝國（深海護盾司令）",
    bossTier: "main",
    isBoss: true,
    level: 11,
    mechName: "觸手魔裝機 KRAKEN-WITCH",
    pilotName: "深海海巫・莫拉",
    pilotBio: "掌管帝國第一道『深海冷卻護盾』的狡猾海巫，靠逼迫海族簽下嗓音賣身契來幫帝國籌措軍費！",
    mechLore: "背後伸出八根高壓機械觸手推進翼的深海魔裝機，能以紫電三叉戟近戰抽擊，也能在 2–4 格發射深海渦流高能粒子砲。",
    pilotLore: "黑童話帝國海峽戰區最高指揮官，覬覦人魚公主的聲納共振頻率，企圖用來強化總部防禦護盾。",
    shortTag: "巫",
    role: "👑 第 14 話大 BOSS（深海魔裝＋2–4 格紫電砲擊）",
    maxHp: 17500,
    maxSp: 0,
    move: 5,
    armor: 178,
    mechAccuracy: 98,
    mobility: 88,
    repairCost: 0,
    bounty: 16000,
    pilotStats: { melee: 164, shooting: 184, evasion: 158, accuracy: 178, defense: 170, skill: 174 },
    spirits: [],
    weapons: [
      { id: "kraken_trident_lash", type: "melee", name: "八腕紫電三叉戟", minRange: 1, maxRange: 2, power: 1520, hitBonus: 16, critBonus: 22, quote: "乖乖把嗓音跟機體都簽給我吧！八腕紫電穿刺！" },
      { id: "abyssal_maelstrom_cannon", type: "ranged", name: "深淵渦流高壓砲", minRange: 2, maxRange: 4, power: 1580, hitBonus: 16, critBonus: 20, quote: "在深海高壓渦流裡化成海藻吧！" }
    ],
    defeatQuote: "可惡！！我的護盾發電塔跟賣身契全部泡湯了……先撤回深海！"
  },

  cloud_giant: {
    templateId: "cloud_giant",
    codexId: "cloud_giant",
    spriteId: "cloud_giant",
    roleType: "tank",
    faction: "enemy",
    factionLabel: "黑童話帝國（高空天幕要塞）",
    bossTier: "main",
    isBoss: true,
    level: 12,
    mechName: "雷雲巨人要塞 TITAN-GIANT",
    pilotName: "雲端巨人・泰坦",
    pilotBio: "遭黑魔女以高空雷達洗腦的遠古雲端守護巨人，雙肩內建雷暴渦輪發電機，力大無窮！",
    mechLore: "裝甲厚度驚人的巨型古銅泰坦機甲！雙肩雷雲渦輪能釋放遠程落雷轟炸，手中充能雷霆巨棒更是足以一擊震碎大地。",
    pilotLore: "原本在雲端花園安分聽豎琴、種雲朵果樹的溫和巨人，被帝國套上洗腦頭環後成為鎮守第二道高空護盾的恐怖堡壘。",
    shortTag: "巨",
    role: "👑 第 15 話大 BOSS（超高血量重裝泰坦＋遠程雷暴砲）",
    maxHp: 21000,
    maxSp: 0,
    move: 4,
    armor: 208,
    mechAccuracy: 94,
    mobility: 74,
    repairCost: 0,
    bounty: 18500,
    pilotStats: { melee: 196, shooting: 178, evasion: 132, accuracy: 168, defense: 198, skill: 168 },
    spirits: [],
    weapons: [
      { id: "titan_thunder_club", type: "melee", name: "雷霆天柱粉碎棒", minRange: 1, maxRange: 2, power: 1680, hitBonus: 14, critBonus: 20, quote: "費——菲——佛——凡！！把吵鬧的小蟲子通通砸扁！！" },
      { id: "storm_cloud_discharge", type: "ranged", name: "雙肩積雨雲落雷砲", minRange: 2, maxRange: 4, power: 1620, hitBonus: 14, critBonus: 18, quote: "高空雷暴渦輪全開！接下雲端巨人的天罰落雷！" }
    ],
    defeatQuote: "嗚喔喔……頭上的洗腦頭環碎掉了……剛剛發生什麼事了……？"
  },

  candy_witch: {
    templateId: "candy_witch",
    codexId: "candy_witch",
    spriteId: "candy_witch",
    roleType: "balanced",
    faction: "enemy",
    factionLabel: "黑童話帝國（盜版糖漿工廠長）",
    bossTier: "main",
    isBoss: true,
    level: 13,
    mechName: "焦糖熔爐機 CARAMEL-WITCH",
    pilotName: "糖果女巫・焦糖魔女",
    pilotBio: "夥同大野狼用化學代糖山寨外婆紅豆湯的黑心女巫，把糖果屋兄妹抓來當免費試吃員！",
    mechLore: "胸口搭載 1,200 度沸騰焦糖熔爐的重火炮女巫機甲，左臂高溫熔岩湯勺與右臂糖漿火砲能在遠近距離施展毀滅打擊。",
    pilotLore: "鎮守帝國第三道甜度干擾護盾的狂熱甜點魔頭，堅信高果糖玉米糖漿能打敗外婆的百年古法紅豆湯。",
    shortTag: "糖",
    role: "👑 第 16 話大 BOSS（高溫熔爐重火力＋2–4 格焦糖砲）",
    maxHp: 22500,
    maxSp: 0,
    move: 4,
    armor: 196,
    mechAccuracy: 98,
    mobility: 84,
    repairCost: 0,
    bounty: 20000,
    pilotStats: { melee: 178, shooting: 194, evasion: 152, accuracy: 184, defense: 186, skill: 180 },
    spirits: [],
    weapons: [
      { id: "molten_ladle_smash", type: "melee", name: "滾燙焦糖熔爐巨勺", minRange: 1, maxRange: 1, power: 1680, hitBonus: 16, critBonus: 22, quote: "嘻嘻嘻，全部進我的大烤箱裡當薑餅人吧！" },
      { id: "syrup_inferno_cannon", type: "ranged", name: "高壓化學糖漿烈焰砲", minRange: 2, maxRange: 4, power: 1740, hitBonus: 16, critBonus: 22, quote: "嚐嚐十倍高果糖漿的熔岩火海吧！！" }
    ],
    defeatQuote: "呀啊啊——我的盜版紅豆湯產線跟烤箱全炸了！！"
  },

  bluebeard_boss: {
    templateId: "bluebeard_boss",
    codexId: "bluebeard_boss",
    spriteId: "bluebeard_boss",
    roleType: "tank",
    faction: "enemy",
    factionLabel: "黑童話帝國（武裝禁庫典獄長）",
    bossTier: "main",
    isBoss: true,
    level: 14,
    mechName: "黑金密室要塞 BLUEBEARD-VAULT",
    pilotName: "藍鬍子・布魯比爾德",
    pilotBio: "掌管帝國『童話禁庫』的貴族軍閥，把歷代傳說機甲的強化武器設計圖全鎖在暗黑密室裡！",
    mechLore: "身披皇室海藍重裝甲與電漿藍鬍護顎的重型軍閥機，手持巨型黃金密室之鑰大劍，兼具超厚防禦與重砲壓制力。",
    pilotLore: "酷愛收藏各種禁忌武器的高傲將軍，敗給聯軍後其收藏的強化武裝藍圖將讓小紅帽與豬三弟全面覺醒！",
    shortTag: "藍",
    role: "👑 第 17 話大 BOSS（禁庫重裝軍閥＋2–4 格黑金光束砲）",
    maxHp: 24500,
    maxSp: 0,
    move: 4,
    armor: 215,
    mechAccuracy: 100,
    mobility: 82,
    repairCost: 0,
    bounty: 22000,
    pilotStats: { melee: 204, shooting: 186, evasion: 148, accuracy: 188, defense: 208, skill: 186 },
    spirits: [],
    weapons: [
      { id: "vault_key_greatsword", type: "melee", name: "黃金密室之鑰斬艦劍", minRange: 1, maxRange: 2, power: 1800, hitBonus: 18, critBonus: 24, quote: "敢窺探我最後一間密室的人，全都要嚐嚐這把大劍！" },
      { id: "armory_barrage", type: "ranged", name: "禁庫秘密武裝齊射", minRange: 2, maxRange: 4, power: 1740, hitBonus: 16, critBonus: 20, quote: "這座武裝禁庫裡的藏品，今天就拿你們來試刀！" }
    ],
    defeatQuote: "不可能……我的最後一間武裝密室鑰匙竟然被你們奪走了……！"
  },

  icequeen_boss: {
    templateId: "icequeen_boss",
    codexId: "icequeen_boss",
    spriteId: "icequeen_boss",
    roleType: "agile",
    faction: "enemy",
    factionLabel: "黑童話帝國（極寒北境女皇）",
    bossTier: "main",
    isBoss: true,
    level: 15,
    mechName: "極冰水晶皇機 FROST-EMPRESS",
    pilotName: "冰雪女王・弗蘿絲特",
    pilotBio: "統治帝國北境冰封魔宮的高傲女皇，企圖以絕對零度凍結童話聯軍的機甲反應爐！",
    mechLore: "以極地萬年寒晶打造的超高速皇級機甲！兼具極高運動性、極光晶刃長槍與超遠程絕對零度冰晶風暴砲。",
    pilotLore: "看不起任何熱情與羈絆的冰冷統治者，敗北後遺留的極光稜鏡核心將讓白雪公主與灰姑娘覺醒終極新武裝！",
    shortTag: "冰",
    role: "👑 第 18 話大 BOSS（高閃避極寒女皇＋2–4 格冰晶風暴）",
    maxHp: 25500,
    maxSp: 0,
    move: 5,
    armor: 198,
    mechAccuracy: 106,
    mobility: 104,
    repairCost: 0,
    bounty: 24000,
    pilotStats: { melee: 196, shooting: 212, evasion: 188, accuracy: 204, defense: 188, skill: 202 },
    spirits: [],
    weapons: [
      { id: "frost_empress_lance", type: "melee", name: "絕對零度冰晶長槍", minRange: 1, maxRange: 2, power: 1840, hitBonus: 20, critBonus: 26, quote: "連靈魂都給我凍結成冰雕吧！極寒穿刺！" },
      { id: "aurora_blizzard_beam", type: "ranged", name: "極光暴雪菱鏡砲", minRange: 2, maxRange: 4, power: 1880, hitBonus: 20, critBonus: 24, quote: "在零下兩百七十三度的暴風雪中停機吧！" }
    ],
    defeatQuote: "竟然用區區熱血融化了我的絕對零度……真是群不可理喻的傢伙！"
  },

  dragon_boss: {
    templateId: "dragon_boss",
    codexId: "dragon_boss",
    spriteId: "dragon_boss",
    roleType: "tank",
    faction: "enemy",
    factionLabel: "黑童話帝國（黃金護城魔龍）",
    bossTier: "main",
    isBoss: true,
    level: 16,
    mechName: "帝國黃金護城龍 GOLD-WYVERN",
    pilotName: "黃金魔龍核心 AI",
    pilotBio: "帝國投入海量軍費打造的自律型機械巨龍，雙翼與龍口裝載足以蒸發整支艦隊的紫金電漿吐息！",
    mechLore: "全長超過 30 公尺的超級機械巨龍！超高血量與黃金合金鱗甲令普通攻擊難以撼動，考驗聯軍全體集中火力與精神力配合。",
    pilotLore: "帝國國庫的終極機械守門巨龍，擊墜後其黃金共鳴爐與超電磁線圈將讓膽小獅與皮諾丘覺醒傳說新武裝！",
    shortTag: "龍",
    role: "👑 第 19 話大 BOSS（超巨型黃金機械龍＋4 格龍息砲）",
    maxHp: 29500,
    maxSp: 0,
    move: 5,
    armor: 226,
    mechAccuracy: 104,
    mobility: 92,
    repairCost: 0,
    bounty: 28000,
    pilotStats: { melee: 218, shooting: 216, evasion: 168, accuracy: 202, defense: 218, skill: 200 },
    spirits: [],
    weapons: [
      { id: "dragon_plasma_claw", type: "melee", name: "黃金裂鋼巨龍爪", minRange: 1, maxRange: 2, power: 1960, hitBonus: 18, critBonus: 24, quote: "（轟鳴咆哮——黃金電漿巨爪撕裂大氣！）" },
      { id: "imperial_dragon_breath", type: "ranged", name: "紫金超新星龍息砲", minRange: 2, maxRange: 4, power: 2040, hitBonus: 18, critBonus: 26, quote: "（核心出力 300%——帝國毀滅龍息，全出力解放！！）" }
    ],
    defeatQuote: "（警告……黃金龍核過載破裂……自律防禦系統全面離線……）"
  },

  headless_boss: {
    templateId: "headless_boss",
    codexId: "headless_boss",
    spriteId: "headless_boss",
    roleType: "agile",
    faction: "enemy",
    factionLabel: "黑童話帝國（皇城禁衛決鬥王）",
    bossTier: "main",
    isBoss: true,
    level: 17,
    mechName: "冥火戰馬機 DULLAHAN-STEED",
    pilotName: "無頭騎士・杜拉漢",
    pilotBio: "鎮守帝國終局五關大門前的最強騎士團長，追求堂堂正正的機甲決鬥，氣場深不可測！",
    mechLore: "黑曜石重甲與紫炎幽魂核心構成的無頭騎士機甲！高速突擊力、高迴避與超高爆擊冥火騎槍，堪稱終盤前最嚴苛的實力試煉！",
    pilotLore: "帝國騎士團的最終守門人；見證童話聯軍擊敗自己後，將開啟直通帝國外海門與最終五連戰的大道，並激發愛麗絲與睡美人覺醒究極必殺！",
    shortTag: "騎",
    role: "👑 第 20 話大 BOSS（終局前試煉騎士王・高爆擊高機動力）",
    maxHp: 31500,
    maxSp: 0,
    move: 6,
    armor: 222,
    mechAccuracy: 114,
    mobility: 112,
    repairCost: 0,
    bounty: 32000,
    pilotStats: { melee: 232, shooting: 214, evasion: 208, accuracy: 220, defense: 212, skill: 224 },
    spirits: [],
    weapons: [
      { id: "spectral_joust_lance", type: "melee", name: "冥火幽魂突擊騎槍", minRange: 1, maxRange: 2, power: 2080, hitBonus: 22, critBonus: 32, quote: "報上名來！讓我見識你們闖進帝國核心的覺悟——冥火突擊！" },
      { id: "phantom_flame_wave", type: "ranged", name: "煉獄紫炎斬擊波", minRange: 2, maxRange: 4, power: 1980, hitBonus: 20, critBonus: 26, quote: "別以為拉開距離就安全了，接下這道冥火斬波！" }
    ],
    defeatQuote: "精彩的一戰……你們確實有資格踏入帝國最終五重防線！我先退場療傷了！"
  },

  hook_boss: {
    templateId: "hook_boss",
    codexId: "hook_boss",
    spriteId: "hook_boss",
    roleType: "balanced",
    faction: "enemy",
    factionLabel: "黑童話帝國（外海艦隊大將）",
    bossTier: "main",
    isBoss: true,
    level: 18,
    mechName: "海賊旗艦機 HOOK-GALLEON",
    pilotName: "虎克船長・鐵鉤",
    pilotBio: "統帥帝國外海艦隊的傳奇海盜大將！左臂巨大的黃金機械鐵鉤與雙肩艦砲火力驚人，只怕滴答作響的懷錶聲！",
    mechLore: "以戰列帆船為概念打造的紅金旗艦機甲，雙肩裝備重型舷側艦砲，近戰則以巨型黃金彎刀與機械鉤爪把敵機扯成碎片。",
    pilotLore: "最終章第 21 話外海門總司令，率領龐大海賊機甲艦隊阻擋 10 機規模的童話聯軍登陸帝國本島！",
    shortTag: "鉤",
    role: "👑 第 21 話大 BOSS（外海門艦隊司令・重艦砲＋黃金鐵鉤）",
    maxHp: 35000,
    maxSp: 0,
    move: 5,
    armor: 232,
    mechAccuracy: 116,
    mobility: 106,
    repairCost: 0,
    bounty: 36000,
    pilotStats: { melee: 238, shooting: 236, evasion: 204, accuracy: 224, defense: 224, skill: 226 },
    spirits: [],
    weapons: [
      { id: "golden_hook_cleave", type: "melee", name: "黃金巨鉤・海賊斬首擊", minRange: 1, maxRange: 2, power: 2180, hitBonus: 22, critBonus: 28, quote: "哈哈哈哈！敢踏進老子的外海門，就用這把黃金鉤爪送你們餵鯊魚！" },
      { id: "galleon_broadside", type: "ranged", name: "雙肩旗艦舷側齊射砲", minRange: 2, maxRange: 4, power: 2160, hitBonus: 20, critBonus: 24, quote: "全艦火砲右滿舵——舷側齊射，把童話聯軍轟沉大海！！" }
    ],
    defeatQuote: "可惡！！怎麼還有個拿大懷錶的小丫頭一直在耳邊滴答響？！全艦棄船撤退——！"
  },

  dark_fortress_boss: {
    templateId: "dark_fortress_boss",
    codexId: "dark_fortress_boss",
    spriteId: "dark_fortress_boss",
    roleType: "tank",
    faction: "enemy",
    factionLabel: "黑童話帝國（統治主腦 AI）",
    bossTier: "main",
    isBoss: true,
    level: 20,
    mechName: "終焉黑暗要塞 DARK-FORTRESS",
    pilotName: "暗影格林 AI 主腦",
    pilotBio: "黑童話帝國真正的幕後統治系統！因主控室被外婆奪走改造成紅豆湯中央廚房而徹底暴走！",
    mechLore: "集結整個黑童話帝國黑核能量的究極毀滅要塞！擁有壓倒性裝甲、40,000 以上超巨量 HP 與 1–4 格全領域黑核粒子滅世砲。",
    pilotLore: "第 24 話總決戰大頭目，誓言抹消童話聯軍與那位『擅自改裝廚房的恐怖老奶奶』，展開全遊戲最硬派的正統機戰大決戰！",
    shortTag: "暗",
    role: "👑 第 24 話超巨型 BOSS（帝國統治主腦・全領域黑核滅世砲）",
    maxHp: 44000,
    maxSp: 0,
    move: 4,
    armor: 256,
    mechAccuracy: 124,
    mobility: 102,
    repairCost: 0,
    bounty: 50000,
    pilotStats: { melee: 256, shooting: 268, evasion: 196, accuracy: 246, defense: 258, skill: 248 },
    spirits: [],
    weapons: [
      { id: "dark_halo_crush", type: "melee", name: "終焉暗核重力壓殺", minRange: 1, maxRange: 2, power: 2360, hitBonus: 24, critBonus: 28, quote: "『系統宣告：一切不受控的童話變數，立即強制刪除！』" },
      { id: "grim_annihilation_beam", type: "ranged", name: "黑童話終焉滅世砲", minRange: 2, maxRange: 4, power: 2480, hitBonus: 24, critBonus: 30, quote: "『黑核出力 500%！連同這座廚房一起化為虛無吧！！』" }
    ],
    defeatQuote: "『警……報……核心運算崩潰……為、為什麼紅豆湯的香味還在系統裡揮之不去……』"
  },

  grandma_boss: {
    templateId: "grandma_boss",
    codexId: "grandma_boss",
    spriteId: "grandma_boss",
    roleType: "balanced",
    faction: "enemy",
    factionLabel: "傳說紅豆湯宗師（最終畢業考官）",
    bossTier: "main",
    isBoss: true,
    level: 22,
    mechName: "紅豆湯武神・百年大鍋皇",
    pilotName: "神秘老奶奶（外婆）",
    pilotBio: "童話大陸傳奇初代王牌機師兼百年紅豆湯宗師！親自駕駛金紅武神機甲，為小紅帽與全體夥伴獻上最高規格的『最終畢業考』！",
    mechLore: "背負滾燙黃金百年紅豆大鍋、手持巨型金湯勺戟的傳說終極武神！內建糖分神威爐，第 1 階段『溫火慢燉』與第 2 階段『大火收汁全開』皆擁有君臨全場的壓倒性戰力！",
    pilotLore: "看似慈祥和藹的送湯外婆，實則一進帝國總部就把高層全踢去洗碗的傳奇宗師。唯有打贏她的最終畢業考，才算真正迎來童話大陸的完美結局！",
    shortTag: "婆",
    role: "👑 第 25 話最終大 BOSS（傳說 2 階段武神・百年火候究極考驗！）",
    maxHp: 38000,
    maxSp: 0,
    move: 5,
    armor: 252,
    mechAccuracy: 128,
    mobility: 118,
    repairCost: 0,
    bounty: 99999,
    pilotStats: { melee: 274, shooting: 274, evasion: 226, accuracy: 260, defense: 256, skill: 266 },
    spirits: [],
    weapons: [
      { id: "golden_ladle_halberd", type: "melee", name: "黃金大湯勺・武神斷空斬", minRange: 1, maxRange: 2, power: 2480, hitBonus: 26, critBonus: 32, quote: "哎呀別躲呀乖孫女！接接看外婆這招百年火候黃金湯勺斬！" },
      { id: "century_redbean_tsunami", type: "ranged", name: "百年火候・銀河紅豆海嘯", minRange: 2, maxRange: 4, power: 2620, hitBonus: 26, critBonus: 34, quote: "糖分爐火全開！讓外婆看看你們這一路練出來的真本事——銀河紅豆海嘯！！" }
    ],
    defeatQuote: "哈哈哈哈！！太棒啦，這份火候跟默契滿分一百分！！外婆認輸囉，回家一起喝紅豆湯吧！"
  },

  // ==================== 二周目真結局＆三周目永久入隊：我方外婆傳說武神機 ====================
  grandma_ally: {
    templateId: "grandma_ally",
    codexId: "grandma_ally",
    spriteId: "grandma_ally",
    roleType: "balanced",
    faction: "player",
    factionLabel: "格林童話義勇隊（初代傳說武神）",
    level: 1,
    mechName: "紅豆湯武神・百年大鍋皇（外婆親駕）",
    pilotName: "外婆・格林老奶奶",
    pilotBio: "童話大陸初代傳奇王牌機師兼百年紅豆湯宗師！二周目識破寒冬幻覺後正式率機入隊，以慈愛與壓倒性武神火力守護所有孩子！",
    mechLore: "背負黃金百年紅豆大鍋、手持巨型金湯勺戟的終極武神！卸下幻覺執念後與孫女並肩作戰，不僅火力冠絕全隊，更能以百年溫火撫慰孤單的心靈。",
    pilotLore: "二周目第 25 話結束後直接以 Lv.30 滿改狀態參戰第 26 話真結局；通關真結局後，自第 3 周目起固定於第 8 話現身入隊並永久開放使用！",
    shortTag: "婆",
    role: "👑 傳說全能武神（高血高防高火力・二周目真結局＆三周目永久夥伴）",
    maxHp: 5800,
    maxSp: 80,
    move: 5,
    armor: 168,
    mechAccuracy: 98,
    mobility: 88,
    repairCost: 2600,
    bounty: 0,
    pilotStats: { melee: 152, shooting: 148, evasion: 132, accuracy: 146, defense: 148, skill: 150 },
    growth: { melee: 5, shooting: 5, evasion: 4, accuracy: 5, defense: 5, skill: 5 },
    spirits: ["hotblood", "ironwall", "surehit", "bless", "superguts", "soul"],
    spiritQuotes: {
      hotblood: "哎呀呀，外婆這把老骨頭也要燃起來囉——！",
      ironwall: "有外婆這口百年大鍋擋在前面，誰也別想碰孩子們一根寒毛！",
      surehit: "別想跑，外婆的湯勺可是從來不會撈空的！",
      bless: "孩子們加油，這單賺到的零用錢外婆幫你們加倍！",
      superguts: "喝一口熱騰騰的紅豆湯，精神百倍回來啦！",
      soul: "百年火候・慈愛武神之魂完全解放！！接下外婆最強最溫暖的一擊吧！！"
    },
    weapons: [
      { id: "grandma_bean_stream", type: "ranged", name: "百年火候・銀河紅豆海嘯", minRange: 1, maxRange: 3, power: 1480, hitBonus: 18, critBonus: 16, quote: "糖分爐火全開！滾燙紅豆粒子海嘯，發射！" },
      { id: "grandma_ladle_smash", type: "melee", name: "黃金大湯勺・武神斷空斬", minRange: 1, maxRange: 2, power: 1560, hitBonus: 20, critBonus: 22, quote: "接接看外婆這招百年火候黃金湯勺斬！" },
      { id: "grandma_hearth_embrace", type: "melee", name: "暖心百年火候・終極慈愛一擊", minRange: 1, maxRange: 2, power: 2050, hitBonus: 26, critBonus: 32, quote: "別怕，這不是為了傷害誰的火焰——這是能融化寒冬的溫熱懷抱！！" }
    ],
    defeatQuote: "哎呀……閃到腰了……乖孫女，剩下的就交給妳和夥伴們了……"
  },

  // ==================== 二周目真結局最終特化 BOSS：賣火柴的小女孩（雙階段） ====================
  matchgirl_p1: {
    templateId: "matchgirl_p1",
    codexId: "matchgirl_p1",
    spriteId: "matchgirl_p1",
    roleType: "balanced",
    faction: "enemy",
    factionLabel: "寒冬幻境・真結局幕後黑手（Phase 1）",
    bossTier: "main",
    isBoss: true,
    specialBoss: true,
    level: 36,
    mechName: "焚冬幻火皇・餘燼女帝 EMBER-EMPRESS",
    pilotName: "賣火柴的小女孩（成熟爆走態）",
    pilotBio: "在雪夜中無人問津、連長大成人的機會都被剝奪的悲劇少女。她以『寒冬幻境火柴』化作自己夢寐以求的成熟女王姿態，放大所有童話角色的執念，誓言焚盡這座只給別人幸福結局的童話大陸！",
    mechLore: "以無數未曾賣出的幻境火柴構築而成的緋紅黑金女帝機甲！披覆炙熱幻火披風與巨型火柴長戟，展開『餘燼女帝結界』大幅削減外來傷害，並能從虛幻火光中具現歷代強敵。",
    pilotLore: "二周目真結局第 26 話第一階段特化 BOSS。渴望長大的執念讓她武裝成冷酷無情的成熟女帝，但熾烈火光的背後，藏著比寒冬更深沉的孤獨。",
    shortTag: "火Ⅰ",
    role: "👑 真結局最終 BOSS Phase 1（成熟爆走態・15 改特化・餘燼結界減傷 -15%）",
    maxHp: 150000,
    maxSp: 0,
    move: 5,
    armor: 335,
    mechAccuracy: 148,
    mobility: 130,
    repairCost: 0,
    bounty: 120000,
    specialDamageReductionPct: 0.15,
    pilotStats: { melee: 305, shooting: 310, evasion: 255, accuracy: 305, defense: 295, skill: 290 },
    spirits: [],
    weapons: [
      { id: "ember_halberd", type: "melee", name: "焦炭長戟・焚冬斬", minRange: 1, maxRange: 2, power: 1850, hitBonus: 26, critBonus: 24, quote: "既然這個世界從不讓我長大——那我就以這副姿態，親手燒光你們虛偽的幸福！！" },
      { id: "illusion_match_rain", type: "ranged", name: "幻境火柴雨・虛妄烈焰", minRange: 1, maxRange: 4, power: 1750, hitBonus: 28, critBonus: 20, quote: "擦亮一根、再擦亮一根……在我的幻覺裡，連你們最信任的親人都會變成敵人！" },
      { id: "bitter_crown_flare", type: "ranged", name: "成人冠冕・寒冬怨火砲", minRange: 1, maxRange: 3, power: 1960, hitBonus: 30, critBonus: 28, quote: "看吧，這就是沒人買走的火柴所累積的怨恨——全數吞噬吧！！" }
    ],
    defeatQuote: "不可能……我好不容易才披上這身『大人的鎧甲』……為什麼它碎掉了……好冷……"
  },

  matchgirl_p2: {
    templateId: "matchgirl_p2",
    codexId: "matchgirl_p2",
    spriteId: "matchgirl_p2",
    roleType: "balanced",
    faction: "enemy",
    factionLabel: "寒冬幻境・最後一根火柴（Phase 2）",
    bossTier: "main",
    isBoss: true,
    specialBoss: true,
    level: 38,
    mechName: "寒夜微光機・最後一根火柴 LAST-MATCH",
    pilotName: "賣火柴的小女孩（真身）",
    pilotBio: "當成熟女帝的虛妄鎧甲碎裂後，露出的竟只是在零下雪夜中凍得發抖、眼眶含淚的清純小女孩。她只想知道：『為什麼大家的童話都是幸福快樂的結局，只有我一個人在雪裡好冷、好想奶奶……』",
    mechLore: "純白與暖金色交織的天使微光輕裝機甲，胸口燃燒著最後一根火柴的微弱暖光。初期由『孤獨心防結界』隔絕所有攻擊，唯有 4 位童話夥伴以【💬 說得】真誠傾聽與擁抱，才能觸及她冰封的內心。",
    pilotLore: "第 26 話最終真結局核心！需先由任意 4 位我方角色【💬 說得】解除心防，降至半血觸發『好想奶奶』後，改由【外婆】給予最後溫柔一擊，迎向最催淚的安心成佛真結局。",
    shortTag: "火Ⅱ",
    role: "🕯️ 真結局最終 BOSS Phase 2（清純真身・4次說得破盾 → 半血鎖血 → 外婆溫柔收尾）",
    maxHp: 180000,
    maxSp: 0,
    move: 4,
    armor: 315,
    mechAccuracy: 150,
    mobility: 134,
    repairCost: 0,
    bounty: 150000,
    specialDamageReductionPct: 0.12,
    pilotStats: { melee: 295, shooting: 305, evasion: 260, accuracy: 310, defense: 290, skill: 295 },
    spirits: [],
    weapons: [
      { id: "winter_tears_beam", type: "ranged", name: "雪夜泣光・寒霜孤影", minRange: 1, maxRange: 4, power: 1720, hitBonus: 26, critBonus: 18, quote: "不要靠近我……大家都有溫暖的家跟完美結局，你們根本不懂大雪夜有多冷……" },
      { id: "last_match_flare", type: "ranged", name: "最後一根火柴・虛幻暖光", minRange: 1, maxRange: 3, power: 1900, hitBonus: 28, critBonus: 24, quote: "這是我最後一根火柴了……如果連這點光都熄滅了，我就再也見不到奶奶了……！" }
    ],
    defeatQuote: "……好暖和啊……這不是火柴的幻覺……奶奶，我終於不再冷了……謝謝大家……"
  }
};

/**
 * 取得角色目前啟用的機體模板
 */
window.SFTW.getActiveTemplate = function getActiveTemplate(templateId, forceTemplateKey = null) {
  if (forceTemplateKey && window.SFTW.UnitTemplates[forceTemplateKey]) {
    return window.SFTW.UnitTemplates[forceTemplateKey];
  }
  if (templateId === "redhood" && window.SFTW.Campaign) {
    if (window.SFTW.Campaign.isRedhoodMk2()) {
      return window.SFTW.UnitTemplates.redhood_mk2;
    }
    if (window.SFTW.Campaign.isRedhoodInjured()) {
      return window.SFTW.UnitTemplates.redhood_shuttle;
    }
  }
  return window.SFTW.UnitTemplates[templateId];
};

/**
 * 套用「全能力減半 DEBUFF」（例如第 5 話膽小獅失去勇氣胸章：HP／裝甲／命中／運動性／武裝威力／六維全數 -50%）
 */
window.SFTW.applyStatDebuff = function applyStatDebuff(unit, config = {}) {
  if (!unit) return unit;
  const mult = typeof config.multiplier === "number" ? config.multiplier : 0.5;
  if (!unit._preDebuffStats) {
    unit._preDebuffStats = {
      maxHp: unit.maxHp,
      armor: unit.armor,
      mechAccuracy: unit.mechAccuracy,
      mobility: unit.mobility,
      weaponsPower: unit.weapons.map(w => w.power),
      pilotStats: { ...unit.pilotStats }
    };
  }
  const base = unit._preDebuffStats;
  unit.maxHp = Math.max(100, Math.round(base.maxHp * mult));
  unit.hp = Math.min(unit.hp, unit.maxHp);
  if (config.initHpAtDebuffedMax !== false) {
    unit.hp = unit.maxHp;
  }
  unit.armor = Math.max(1, Math.round(base.armor * mult));
  unit.mechAccuracy = Math.max(1, Math.round(base.mechAccuracy * mult));
  unit.mobility = Math.max(1, Math.round(base.mobility * mult));
  unit.weapons.forEach((w, idx) => {
    const bp = base.weaponsPower[idx] !== undefined ? base.weaponsPower[idx] : w.power;
    w.power = Math.max(50, Math.round(bp * mult));
  });
  for (const k of Object.keys(base.pilotStats)) {
    unit.pilotStats[k] = Math.max(1, Math.round(base.pilotStats[k] * mult));
  }
  unit.statDebuff = {
    id: config.id || "coward",
    icon: config.icon || "😨",
    label: config.label || "失去勇氣（全能力減半）",
    desc: config.desc || "全機體性能、武裝威力與駕駛員六維數值減半！",
    multiplier: mult,
    immobilize: !!config.immobilize,
    restoreSpriteId: config.restoreSpriteId || null,
    restoreMechName: config.restoreMechName || null,
    restorePilotName: config.restorePilotName || null
  };
  return unit;
};

/**
 * 解除「全能力減半 DEBUFF」並可選擇直接將 HP 回滿（同時完整保留期間升級獲得的六維成長，並同步切換回覺醒立繪！）
 */
window.SFTW.clearStatDebuff = function clearStatDebuff(unit, fullHeal = true) {
  if (!unit) return unit;
  const oldDebuff = unit.statDebuff;
  const useCampaign = unit.faction === "player" && window.SFTW.Campaign;
  if (useCampaign) {
    const eff = window.SFTW.Campaign.getEffectiveStats(unit.templateId);
    const tpl = window.SFTW.getActiveTemplate(unit.templateId);
    if (eff && tpl) {
      unit.maxHp = eff.maxHp;
      unit.armor = eff.armor;
      unit.mechAccuracy = eff.mechAccuracy;
      unit.mobility = eff.mobility;
      unit.pilotStats = { ...eff.pilotStats };
      const wBonus = eff.weaponBonus || 0;
      unit.weapons.forEach((w, idx) => {
        const baseW = tpl.weapons[idx];
        w.power = (baseW ? baseW.power : (w.basePower || w.power)) + wBonus;
      });
    }
  } else if (unit._preDebuffStats) {
    const base = unit._preDebuffStats;
    unit.maxHp = base.maxHp;
    unit.armor = base.armor;
    unit.mechAccuracy = base.mechAccuracy;
    unit.mobility = base.mobility;
    unit.pilotStats = { ...base.pilotStats };
    unit.weapons.forEach((w, idx) => {
      if (base.weaponsPower[idx] !== undefined) w.power = base.weaponsPower[idx];
    });
  }
  if (oldDebuff) {
    if (oldDebuff.restoreSpriteId) unit.spriteId = oldDebuff.restoreSpriteId;
    if (oldDebuff.restoreMechName) unit.mechName = oldDebuff.restoreMechName;
    if (oldDebuff.restorePilotName) unit.pilotName = oldDebuff.restorePilotName;
    if (window.SFTW.Campaign) window.SFTW.Campaign.discoverUnit(unit.templateId);
  }
  unit.statDebuff = null;
  unit._preDebuffStats = null;
  if (fullHeal) {
    unit.hp = unit.maxHp;
  } else {
    unit.hp = Math.min(unit.hp, unit.maxHp);
  }
  return unit;
};

/**
 * 套用「全能力強化 BUFF」（例如第 7 話暴走睡美人與其身旁增援敵軍：HP／裝甲／命中／運動性／武裝威力／六維全數 +20%！）
 */
window.SFTW.applyStatBuff = function applyStatBuff(unit, config = {}) {
  if (!unit) return unit;
  const mult = typeof config.multiplier === "number" ? config.multiplier : 1.2;
  const pct = Math.round((mult - 1) * 100);
  unit.maxHp = Math.round(unit.maxHp * mult);
  unit.hp = unit.maxHp;
  unit.armor = Math.round(unit.armor * mult);
  unit.mechAccuracy = Math.round(unit.mechAccuracy * mult);
  unit.mobility = Math.round(unit.mobility * mult);
  unit.weapons.forEach(w => {
    w.power = Math.round(w.power * mult);
  });
  for (const k of Object.keys(unit.pilotStats)) {
    unit.pilotStats[k] = Math.round(unit.pilotStats[k] * mult);
  }
  unit.statBuff = {
    id: config.id || "rage_up",
    icon: config.icon || "💢",
    label: config.label || `起床氣暴走（全能力 +${pct}%）`,
    desc: config.desc || `HP、裝甲、命中、運動性、武裝威力與駕駛員六維全數提升 +${pct}%！`,
    multiplier: mult,
    pct
  };
  return unit;
};

/**
 * 依武裝基礎威力由低到高穩定排序（確保新武裝解鎖或任意畫面顯示時順序固定不跳動）
 */
window.SFTW.sortWeaponsByPower = function sortWeaponsByPower(weapons) {
  if (!Array.isArray(weapons)) return [];
  return weapons
    .map((w, idx) => ({ w, idx }))
    .sort((a, b) => {
      const pa = Number(a.w && a.w.power) || 0;
      const pb = Number(b.w && b.w.power) || 0;
      if (pa !== pb) return pa - pb;
      return a.idx - b.idx;
    })
    .map(item => item.w);
};

/**
 * 依模板過濾已解鎖武裝（支援第 17～24 話劇情覺醒武器 `unlockStage`！並固定依威力由低到高排序）
 */
window.SFTW.getUnlockedWeaponsForTemplate = function getUnlockedWeaponsForTemplate(tpl, stageIdOverride = null) {
  if (!tpl || !Array.isArray(tpl.weapons)) return [];
  const Camp = window.SFTW.Campaign;
  const unlocked = tpl.weapons.filter(w => {
    if (!w.unlockStage) return true;
    if (typeof stageIdOverride === "number" && stageIdOverride > w.unlockStage) return true;
    if (Camp && Camp.hasClearedStage && Camp.hasClearedStage(w.unlockStage)) return true;
    return false;
  });
  return window.SFTW.sortWeaponsByPower(unlocked);
};

/**
 * 依模板建立戰場上的機體實例（自動套用 10 改、全改 BONUS、角色定位、輔助修理、守備待命、初始 DEBUFF／BUFF、變形雙 SP 池、以及敵方高階倍率）
 */
window.SFTW.createUnitInstance = function createUnitInstance(instanceId, templateId, x, y, customName, overrides = {}) {
  const tpl = window.SFTW.getActiveTemplate(templateId, overrides.forceTemplateKey || null);
  const finalFaction = overrides.faction || tpl.faction;
  const useCampaign = finalFaction === "player" && window.SFTW.Campaign;
  const eff = useCampaign
    ? window.SFTW.Campaign.getEffectiveStats(templateId, overrides.forceTemplateKey || null)
    : {
        maxHp: overrides.maxHp || tpl.maxHp,
        armor: overrides.armor || tpl.armor,
        mechAccuracy: overrides.mechAccuracy || tpl.mechAccuracy,
        mobility: overrides.mobility || tpl.mobility,
        move: overrides.move || tpl.move,
        maxSp: tpl.maxSp,
        level: overrides.level || tpl.level || 1,
        exp: 0,
        weaponBonus: 0,
        weaponRangeBonus: 0,
        critBonusPct: 0,
        fullBonusId: null,
        pilotStats: { ...tpl.pilotStats },
        upgrades: { hp: 0, armor: 0, accuracy: 0, mobility: 0, weapon: 0 }
      };

  const activeStageId = (overrides._stageId !== undefined && overrides._stageId !== null)
    ? window.SFTW.getStageOrderNum(overrides._stageId)
    : ((window.SFTW.Game && window.SFTW.Game.state && window.SFTW.Game.state.stage)
      ? window.SFTW.getStageOrderNum(window.SFTW.Game.state.stage.id)
      : null);

  const wBonus = (eff.weaponBonus || 0) + (eff.masterSmithWeaponBonus || 0);
  const rangeBonus = eff.weaponRangeBonus || 0;
  const finalBossTier = overrides.bossTier !== undefined ? overrides.bossTier : (tpl.bossTier || null);
  const finalIsBoss = overrides.isBoss !== undefined ? !!overrides.isBoss : (!!tpl.isBoss || !!finalBossTier);

  // 敵機數值縮放：若關卡已指定 pilotStatMult / weaponPowerMult 則直接套用（避免雙重疊乘導致秒殺）；未指定時僅對高等差補上溫和成長
  const extraEnemyLevels = finalFaction === "enemy" ? Math.max(0, (eff.level || 1) - (tpl.level || 1)) : 0;
  const enemyWMult = (finalFaction === "enemy" && typeof overrides.weaponPowerMult === "number") ? overrides.weaponPowerMult : 1;
  const enemyStatMult = (finalFaction === "enemy" && typeof overrides.pilotStatMult === "number") ? overrides.pilotStatMult : 1;
  const scaledPilotStats = { ...eff.pilotStats };
  if (finalFaction === "enemy") {
    if (overrides.towerPilotStats && typeof overrides.towerPilotStats === "object") {
      // 🗼 外婆的試煉塔專屬破限敵軍六維（不受主線 320/250 上限限制！）
      for (const k of Object.keys(overrides.towerPilotStats)) {
        scaledPilotStats[k] = Math.max(1, Math.round(overrides.towerPilotStats[k]));
      }
    } else {
      for (const k of Object.keys(scaledPilotStats)) {
        const baseVal = enemyStatMult !== 1
          ? Math.round(scaledPilotStats[k] * enemyStatMult)
          : Math.round(scaledPilotStats[k] + extraEnemyLevels * (finalIsBoss ? 1.0 : 1.5));
        scaledPilotStats[k] = Math.min(finalIsBoss ? 320 : 250, baseVal);
      }
    }
  }

  // 依關卡進度動態調漲敵軍擊破資金（確保最終第 25 話 10 機大出擊前可改滿約 6～7 台主力機體！）
  const rawBounty = overrides.bounty !== undefined ? overrides.bounty : (tpl.bounty || 0);
  let finalBounty = rawBounty;
  if (finalFaction === "enemy" && rawBounty > 0) {
    const stageRef = activeStageId || eff.level || 1;
    let goldMult = 1.25;
    if (stageRef >= 21) goldMult = 2.25;
    else if (stageRef >= 15) goldMult = 1.95;
    else if (stageRef >= 11) goldMult = 1.65;
    else if (stageRef >= 7) goldMult = 1.45;
    finalBounty = Math.round((rawBounty * goldMult) / 100) * 100;
  }

  const finalShortTag = overrides.shortTag || (finalBossTier === "main" ? "王" : finalBossTier === "sub" ? "副" : tpl.shortTag);
  const unlockedWeapons = finalFaction === "player"
    ? window.SFTW.getUnlockedWeaponsForTemplate(tpl, activeStageId)
    : window.SFTW.sortWeaponsByPower(tpl.weapons);

  const initSp = finalFaction === "player" ? eff.maxSp : 0;
  const twinSpMap = tpl.transformPair ? { [tpl.templateId]: initSp } : null;

  const inst = {
    id: instanceId,
    templateId: tpl.templateId,
    codexId: overrides.codexId || tpl.codexId || tpl.templateId,
    spriteId: overrides.spriteId || tpl.spriteId,
    roleType: tpl.roleType || "balanced",
    canRepair: !!tpl.canRepair,
    transformPair: tpl.transformPair || null,
    twinSpMap,
    faction: finalFaction,
    isBoss: finalIsBoss,
    bossTier: finalBossTier,
    holdPosition: !!overrides.holdPosition,
    level: overrides.level || eff.level,
    exp: eff.exp,
    kills: finalFaction === "player" ? (eff.kills || 0) : 0,
    isAce: finalFaction === "player" ? !!eff.isAce : false,
    mechName: overrides.mechName || tpl.mechName,
    pilotName: customName || tpl.pilotName,
    pilotBio: tpl.pilotBio || "",
    shortTag: finalShortTag,
    role: overrides.role || tpl.role,
    x,
    y,
    hp: overrides.maxHp || eff.maxHp,
    maxHp: overrides.maxHp || eff.maxHp,
    sp: initSp,
    maxSp: initSp,
    move: overrides.move || eff.move,
    armor: overrides.armor || eff.armor,
    mechAccuracy: overrides.mechAccuracy || eff.mechAccuracy,
    mobility: overrides.mobility || eff.mobility,
    fullBonusId: eff.fullBonusId || null,
    fullBonusCrit: eff.critBonusPct || 0,
    isMasterSmith: !!eff.isMasterSmith,
    masterSmithWeaponBonus: eff.masterSmithWeaponBonus || 0,
    specialDamageReductionPct: overrides.specialDamageReductionPct !== undefined ? overrides.specialDamageReductionPct : (tpl.specialDamageReductionPct || 0),
    wakeUpTurn: overrides.wakeUpTurn || 0,
    requirePersuadeCount: overrides.requirePersuadeCount || 0,
    persuadedByIds: Array.isArray(overrides.persuadedByIds) ? overrides.persuadedByIds.slice() : [],
    halfHpTriggerRatio: overrides.halfHpTriggerRatio || 0,
    halfHpTriggered: !!overrides.halfHpTriggered,
    requireFinisherTemplateId: overrides.requireFinisherTemplateId || null,
    equippedParts: finalFaction === "player" ? (eff.equippedParts || [null, null]).slice() : [],
    partsEffects: finalFaction === "player" ? (eff.partsEffects || {}) : {},
    personalSkill: finalFaction === "player" ? (eff.personalSkill || (window.SFTW.getPersonalSkill ? window.SFTW.getPersonalSkill(tpl.templateId) : null)) : null,
    commonSkills: finalFaction === "player" ? (eff.commonSkills || []).slice() : [],
    tempArmorBuffPct: 0,
    tempEvadeBonus: 0,
    tempDmgTakenPct: 0,
    lionRoarShieldPct: 0,
    usedSupportDefendThisTurn: false,
    usedHitAndAwayThisTurn: false,
    hitAndAwayPending: false,
    hitAndAwayMoveCap: 0,
    usedFirstKillSpThisStage: false,
    usedExtraActionThisTurn: false,
    movedLastTurn: false,
    dropPartId: finalFaction === "enemy"
      ? (overrides.dropPartId || (window.SFTW.getPartDropForUnit ? window.SFTW.getPartDropForUnit(activeStageId, instanceId) : null))
      : null,
    pilotStats: scaledPilotStats,
    repairCost: tpl.repairCost || 0,
    bounty: finalBounty,
    retreatHpRatio: overrides.retreatHpRatio || 0,
    upgrades: eff.upgrades,
    spirits: finalFaction === "player"
      ? (window.SFTW.getUnlockedSpiritsForLevel
          ? window.SFTW.getUnlockedSpiritsForLevel(tpl, overrides.level || eff.level)
          : tpl.spirits.slice())
      : [],
    allSpirits: finalFaction === "player" ? tpl.spirits.slice() : [],
    spiritQuotes: tpl.spiritQuotes || {},
    weapons: unlockedWeapons.map(w => ({
      ...w,
      basePower: Math.round(w.power * enemyWMult),
      power: Math.round(w.power * enemyWMult) + wBonus,
      // 50 格全改 BONUS「攻擊距離 +1」：原本射程上限為 1 格的武器（純近戰 1-1）不可增加射程！
      maxRange: (rangeBonus > 0 && w.maxRange > 1) ? (w.maxRange + rangeBonus) : w.maxRange
    })),
    defeatQuote: overrides.defeatQuote || tpl.defeatQuote,
    hasMoved: false,
    movedThisTurn: false,
    hasActed: false,
    buffs: {},
    statDebuff: null,
    statBuff: null
  };

  if (overrides.initialDebuff) {
    window.SFTW.applyStatDebuff(inst, overrides.initialDebuff);
  }
  if (overrides.initialBuff) {
    window.SFTW.applyStatBuff(inst, overrides.initialBuff);
  }

  // 全 1～25 話敵軍平滑等級曲線（第 26 話真結局保留 Lv.34～38，試煉塔保留 Lv.30+ 破限成長！）
  if (finalFaction === "enemy" && !overrides.towerPilotStats && activeStageId && activeStageId >= 1 && activeStageId <= 25) {
    const st = Math.min(25, Math.max(1, activeStageId));
    const gruntCurve = [0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 13, 14, 15, 16, 18, 19, 20, 21, 22, 24, 25, 26, 27, 28, 30];
    const bossCurve  = [0, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 14, 15, 16, 17, 19, 20, 21, 22, 23, 25, 26, 27, 29, 30, 32];
    const isFinalP2 = st === 25 && finalIsBoss && !!inst.statBuff;
    if (isFinalP2) {
      inst.level = 35;
    } else if (finalIsBoss) {
      inst.level = bossCurve[st];
    } else {
      inst.level = gruntCurve[st];
    }
  }

  // 後期關卡（第 15～25 話）敵軍命中／火力／爆擊技量／閃避／血量與裝甲平衡校準（第 26 話真結局與試煉塔保留原設數值不壓縮！）
  if (finalFaction === "enemy" && !overrides.towerPilotStats && activeStageId && activeStageId >= 15 && activeStageId <= 25) {
    const st = Math.min(25, activeStageId);
    const hasBuff = !!inst.statBuff;
    const isFinalP2 = st === 25 && finalIsBoss && hasBuff;

    // 1. 技量與迴避上限校準（對應 Lv.30 滿等我方，維持對最終 BOSS 命中率 65%～85% 與合理爆擊對抗）
    const maxSkill = isFinalP2 ? 270 : (finalIsBoss ? Math.min(260, 200 + (st - 15) * 6) : Math.min(225, 165 + (st - 15) * 6));
    const maxEva   = isFinalP2 ? 255 : (finalIsBoss ? Math.min(248, 190 + (st - 15) * 5.8) : Math.min(225, 170 + (st - 15) * 5.5));
    const maxMob   = isFinalP2 ? 136 : (finalIsBoss ? Math.min(132, 110 + (st - 15) * 2.2) : Math.min(130, 108 + (st - 15) * 2.2));
    inst.pilotStats.skill = Math.min(inst.pilotStats.skill, Math.round(maxSkill));
    inst.pilotStats.evasion = Math.min(inst.pilotStats.evasion, Math.round(maxEva));
    inst.mobility = Math.min(inst.mobility, Math.round(maxMob));

    // 2. 漸進式命中曲線補齊（St.15~18 溫和起步保護未改強制角，St.19~25 加速拉升防止滿改＋零件機 10% 裸閃無雙，逼出【集中／必閃】）
    if (!isFinalP2) {
      const tProg = (st - 15) / 10; // 0.0 (St.15) → 1.0 (St.25)
      const curve = tProg * tProg * 0.55 + tProg * 0.45; // 緩起陡升平滑曲線
      const minMechAcc = finalIsBoss
        ? Math.round(96 + curve * 42)     // BOSS：St.15=96 → St.18=103 → St.20=111 → St.23=126 → St.25 P1=138
        : Math.round(82 + curve * 34);    // 小怪：St.15=82 → St.18=88  → St.20=94  → St.23=106 → St.25=116
      const minPilotAcc = finalIsBoss
        ? Math.round(196 + curve * 102)   // BOSS：St.15=196 → St.20=233 → St.23=269 → St.25 P1=298
        : Math.round(166 + curve * 78);   // 小怪：St.15=166 → St.20=194 → St.23=222 → St.25=244
      inst.mechAccuracy = Math.max(inst.mechAccuracy, minMechAcc);
      inst.pilotStats.accuracy = Math.max(inst.pilotStats.accuracy, minPilotAcc);
    }

    // 3. 第 15～25 話三段式敵軍血量與裝甲強化（15～18 話溫和過渡、19～20 話中階考驗、21～25 話終章強力抗壓）
    let hpScale = 1.0;
    let armorScale = 1.0;
    if (st >= 21) {
      hpScale = finalIsBoss ? (st === 25 ? 1.38 : 1.32) : 1.18;
      armorScale = 1.10;
    } else if (st >= 19) {
      hpScale = finalIsBoss ? 1.18 : 1.12;
      armorScale = finalIsBoss ? 1.08 : 1.06;
    } else {
      hpScale = finalIsBoss ? 1.10 : 1.06;
      armorScale = finalIsBoss ? 1.05 : 1.03;
    }
    if (hpScale !== 1.0) {
      const nextHp = Math.round((inst.maxHp * hpScale) / 100) * 100;
      inst.maxHp = nextHp;
      inst.hp = nextHp;
    }
    if (armorScale !== 1.0) {
      inst.armor = Math.round(inst.armor * armorScale);
    }

    // 4. 分層漸進提升敵軍傷害（St.15~18 僅 +4%~+8% 避免秒殺低改強制角，St.19~25 逐步拉滿至小怪 +18% / BOSS +12%，外婆 P2 維持 5,350 上限防惡性秒殺）
    const tDmg = (st - 15) / 10;
    const dmgBoost = isFinalP2
      ? 1.0
      : (finalIsBoss ? (1.04 + tDmg * 0.08) : (1.04 + tDmg * 0.14));
    if (dmgBoost !== 1.0) {
      for (const w of inst.weapons) {
        w.power = Math.round(w.power * dmgBoost);
        w.basePower = w.power;
      }
    }

    let maxRawAttack;
    if (isFinalP2) {
      maxRawAttack = 5350; // 外婆 Phase 2：維持裸接約 4,800～5,050 傷紅線（極痛但不秒殺，逼開必閃／鐵壁）
    } else if (finalIsBoss) {
      const baseCap = st === 25 ? 4200 : Math.round(2950 + (st - 15) * 140);
      maxRawAttack = Math.round(baseCap * (1.03 + tDmg * 0.10)); // St.15=+3% → St.20=+8% → St.25 P1=+13%(4746)
    } else {
      const baseCap = Math.round(1960 + (st - 15) * 90);
      maxRawAttack = Math.round(baseCap * (1.03 + tDmg * 0.15)) + (hasBuff ? 240 : 0); // St.15=+3%(2019) → St.20=+10.5%(2663) → St.25=+18%(3375)
    }

    // 找出該敵機目前最高原始攻擊力，若超過上限則等比例校準全武裝威力
    let curPeakRaw = 0;
    for (const w of inst.weapons) {
      const offStat = w.type === "ranged" ? inst.pilotStats.shooting : inst.pilotStats.melee;
      const raw = w.power * (offStat / 100);
      if (raw > curPeakRaw) curPeakRaw = raw;
    }
    if (curPeakRaw > maxRawAttack && curPeakRaw > 0) {
      const ratio = maxRawAttack / curPeakRaw;
      for (const w of inst.weapons) {
        w.power = Math.max(100, Math.round(w.power * ratio));
        w.basePower = w.power;
      }
    }
  }

  return inst;
};

/**
 * 🗼 將試煉塔累積之肉鴿 BUFF 精確套用至單一我方單位（以 _towerBase 基準重算，絕不重複疊加或漂移！）
 */
window.SFTW.applyTowerBuffsToUnit = function applyTowerBuffsToUnit(unit, buffsMap, grantSpDelta = false) {
  if (!unit || unit.faction !== "player" || !window.SFTW.Tower) return;
  if (!unit._towerBase) {
    unit._towerBase = {
      move: unit.move,
      maxSp: unit.maxSp,
      pilotStats: { ...unit.pilotStats },
      weapons: (unit.weapons || []).map(w => ({ power: w.power, maxRange: w.maxRange }))
    };
  }
  const prevMaxSp = unit.maxSp;
  const agg = window.SFTW.Tower.aggregateBuffs(buffsMap || {});
  const base = unit._towerBase;
  unit.move = base.move + agg.moveBonus;
  unit.maxSp = base.maxSp + agg.maxSpBonus;
  if (grantSpDelta && unit.maxSp > prevMaxSp && unit.hp > 0) {
    unit.sp = Math.min(unit.maxSp, unit.sp + (unit.maxSp - prevMaxSp));
  }
  unit.pilotStats = {
    melee: base.pilotStats.melee + agg.atkStatBonus,
    shooting: base.pilotStats.shooting + agg.atkStatBonus,
    accuracy: base.pilotStats.accuracy + agg.hitEvaBonus,
    evasion: base.pilotStats.evasion + agg.hitEvaBonus,
    defense: base.pilotStats.defense + agg.defStatBonus,
    skill: base.pilotStats.skill
  };
  if (Array.isArray(unit.weapons) && Array.isArray(base.weapons)) {
    for (let i = 0; i < unit.weapons.length && i < base.weapons.length; i++) {
      unit.weapons[i].power = base.weapons[i].power + agg.weaponPowerBonus;
      unit.weapons[i].maxRange = base.weapons[i].maxRange + agg.rangeBonus;
    }
  }
};
