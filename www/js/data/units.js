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
 * 計算修理機體的單次修理回血量（1 等 500 HP，每升 1 等 +180 HP！）
 */
window.SFTW.getRepairAmount = function getRepairAmount(unit) {
  const lv = (unit && unit.level) || 1;
  return 500 + (lv - 1) * 180;
};

/**
 * 圖鑑收錄清單（共 27 筆：15 名我方機體含膽小獅雙形態＋12 名敵方雜兵與大小 BOSS 含睡美人夢遊／暴走雙階段！）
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
  "evilqueen"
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
    spirits: ["hotblood", "guts"],
    spiritQuotes: {
      hotblood: "為了這個月的零用錢跟外婆的紅豆湯，我燃起來啦——！",
      guts: "紅豆湯還沒涼，這種程度我撐得住！"
    },
    weapons: [
      { id: "heat_axe", type: "melee", name: "伐木熱能斧", minRange: 1, maxRange: 1, power: 1180, hitBonus: 12, critBonus: 15, quote: "這招是跟獵人叔叔學的——吃我一斧啦！" },
      { id: "basket_beam", type: "ranged", name: "餐籃光束砲", minRange: 2, maxRange: 3, power: 1060, hitBonus: 8, critBonus: 8, quote: "小心燙口！高熱量紅豆粒子砲，發射！" }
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
    spirits: ["hotblood", "guts"],
    spiritQuotes: {
      hotblood: "就算只是指揮艇，為了救外婆我的鬥志一樣燃起來啦——！",
      guts: "指揮艇再薄也絕不能在拿到二號機前倒下！"
    },
    weapons: [
      { id: "cmd_signal_laser", type: "ranged", name: "緊急信號牽制雷射", minRange: 1, maxRange: 2, power: 640, hitBonus: 6, critBonus: 5, quote: "指揮艇的防衛雷射威力不大，但牽制你們夠用了！" },
      { id: "cmd_evasive_ram", type: "melee", name: "高速擦身衝撞", minRange: 1, maxRange: 1, power: 560, hitBonus: 5, critBonus: 5, quote: "借過借過——別擋住我衝去開二號機的路！" }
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
    mechLore: "外婆預料到黑童話帝國將投入禁斷黑核科技，暗中在秘密紅豆工坊開發完成的決戰型後繼機！100% 繼承一號機全部改造與全改 BONUS，基礎性能與武裝全面飛躍！",
    pilotLore: "小紅帽一路凝聚起童話大陸各路夥伴，已逐漸具備外婆夢寐以求的「紅豆湯帝國繼承人」器量！",
    shortTag: "紅Ⅱ",
    role: "⚔️ 高階全面王牌機（全面繼承一號機改造＆高火力）",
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
    spirits: ["hotblood", "guts"],
    spiritQuotes: {
      hotblood: "一號機的份跟外婆的份，全部用二號機雙倍奉還——！",
      guts: "這台二號機是外婆留給我的希望，絕對不會再倒下了！"
    },
    weapons: [
      { id: "crimson_twin_axe", type: "melee", name: "緋紅裂空雙熱能斧", minRange: 1, maxRange: 1, power: 1420, hitBonus: 16, critBonus: 22, quote: "二號機出力全開——吃我這記緋紅裂空雙熱能斧！" },
      { id: "ultimate_bean_cannon", type: "ranged", name: "究極紅豆高能加農砲", minRange: 1, maxRange: 3, power: 1320, hitBonus: 14, critBonus: 15, quote: "外婆祕傳高壓粒子爐解放！究極紅豆高能加農砲，發射！" },
      { id: "crimson_blaze_slash", type: "melee", name: "紅蓮爆炎斬（外婆祕傳）", minRange: 1, maxRange: 2, power: 1580, hitBonus: 15, critBonus: 28, quote: "赤紅光翼全開！見識外婆留下來的最終奧義——紅蓮爆炎斬！！" }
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
    spirits: ["accel", "surehit"],
    spiritQuotes: {
      accel: "老木匠特調潤滑油！全速衝過去幫隊友修理啦！",
      surehit: "我發誓這發絕對百發百中！（鼻子微震）"
    },
    weapons: [
      { id: "nose_pierce", type: "melee", name: "說謊伸長鼻", minRange: 1, maxRange: 2, power: 1020, hitBonus: 14, critBonus: 20, quote: "我完全沒有說謊喔——（卡擦！鼻子暴衝五公尺！）" },
      { id: "wood_cannon", type: "ranged", name: "木工釘槍連射", minRange: 1, maxRange: 3, power: 980, hitBonus: 10, critBonus: 12, quote: "免費幫你的機甲多釘幾根防震木釘！" }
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
    spirits: ["ironwall", "guts"],
    spiritQuotes: {
      ironwall: "雙層鋼筋防震裝甲展開！這種攻擊連牆皮都刮不掉！",
      guts: "這點裂縫灌點水泥就補回來了，再來！"
    },
    weapons: [
      { id: "brick_knuckle", type: "melee", name: "鋼筋水泥鐵拳", minRange: 1, maxRange: 1, power: 1180, hitBonus: 10, critBonus: 14, quote: "吃我這記經過結構技師認證的鋼筋水泥鐵拳！" },
      { id: "cement_cannon", type: "ranged", name: "高壓水泥攪拌砲", minRange: 1, maxRange: 2, power: 1080, hitBonus: 6, critBonus: 8, quote: "幫你的機甲免費做一組防風灌漿加固！" }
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
    spirits: ["surehit", "flash", "accel"],
    spiritQuotes: {
      surehit: "智慧晶片演算完畢！命中機率 100.00%！",
      flash: "根據風向與彈道預測，往左跨一步就能完美避開！",
      accel: "最佳行軍路線計算完成，全速切入戰術點！"
    },
    weapons: [
      { id: "straw_staff_hit", type: "melee", name: "邏輯電擊權杖", minRange: 1, maxRange: 1, power: 1040, hitBonus: 16, critBonus: 14, quote: "讓我用高壓邏輯電流幫你醒醒腦！" },
      { id: "wisdom_beam", type: "ranged", name: "智慧演算光束狙擊", minRange: 2, maxRange: 4, power: 1220, hitBonus: 18, critBonus: 18, quote: "敵機破綻分析完成——精準狙擊發射！" }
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
    spirits: ["ironwall", "guts", "hotblood"],
    spiritQuotes: {
      ironwall: "這副鋼鐵之軀就是為了守護夥伴的心而存在的！",
      guts: "我的心還在熾熱跳動，這點傷算不了什麼！",
      hotblood: "感受一下這顆滾燙感情爐的全出力吧——！"
    },
    weapons: [
      { id: "tin_giant_axe", type: "melee", name: "紅心重鋼巨斧", minRange: 1, maxRange: 1, power: 1240, hitBonus: 10, critBonus: 16, quote: "上好潤滑油，帶著熾熱之心斬裂敵陣！" },
      { id: "heart_steam_blast", type: "ranged", name: "炙熱蒸汽波動砲", minRange: 1, maxRange: 2, power: 1100, hitBonus: 8, critBonus: 10, quote: "胸口紅心爐高壓釋放！蒸汽波動砲！" }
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
    spirits: ["hotblood", "guts", "flash"],
    spiritQuotes: {},
    weapons: [
      { id: "lion_flame_claw", type: "melee", name: "黃金烈焰獅爪裂斬（弱化）", minRange: 1, maxRange: 1, power: 670, hitBonus: 14, critBonus: 22, quote: "嗚哇、別過來啊……！" },
      { id: "roar_shockwave", type: "ranged", name: "百獸咆哮衝擊波（弱化）", minRange: 1, maxRange: 3, power: 590, hitBonus: 12, critBonus: 14, quote: "拜託不要靠近我……！" }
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
    spirits: ["hotblood", "guts", "flash"],
    spiritQuotes: {
      hotblood: "我再也不會逃跑了！覺醒吧，百獸之王的勇氣！！",
      guts: "身為百獸之王，區區砲火怎麼可能讓我低頭！",
      flash: "百獸的直覺全開！這一擊絕對碰不到我！！"
    },
    weapons: [
      { id: "lion_flame_claw", type: "melee", name: "黃金烈焰獅爪裂斬", minRange: 1, maxRange: 1, power: 1340, hitBonus: 14, critBonus: 22, quote: "聽見我的咆哮了嗎？！勇氣烈焰獅爪——！" },
      { id: "roar_shockwave", type: "ranged", name: "百獸咆哮衝擊波", minRange: 1, maxRange: 3, power: 1180, hitBonus: 12, critBonus: 14, quote: "獅王胸口共鳴砲！把膽怯與敵軍一起震飛！" }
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
    level: 5,
    mechName: "南瓜變形機 PUMPKIN-MK2",
    pilotName: "灰姑娘・辛德瑞拉",
    pilotBio: "神仙教母秘密贊助的超高機動光學機甲駕駛員，在午夜十二點斷電前是最致命的戰場舞者！",
    mechLore: "由高級皇家南瓜馬車變形而成的超輕量化敏捷機體。血量與裝甲偏薄，但擁有驚人的 98 運動性與精準玻璃光束武裝，擅長靈活閃避並高爆擊反殺！",
    pilotLore: "長期受邪惡繼母壓榨的家務少女，決定連同神仙教母改造的南瓜機一起對抗黑童話帝國，徹底解放受苦的童話居民。",
    shortTag: "灰",
    role: "💨 敏捷型高速閃避機（低血低防・超高運動性與命中）",
    maxHp: 3300,
    maxSp: 75,
    move: 5,
    armor: 86,
    mechAccuracy: 92,
    mobility: 98,
    repairCost: 1350,
    bounty: 0,
    pilotStats: { melee: 132, shooting: 148, evasion: 156, accuracy: 150, defense: 110, skill: 152 },
    growth: { melee: 4, shooting: 5, evasion: 6, accuracy: 5, defense: 2, skill: 5 },
    spirits: ["flash", "accel", "hotblood"],
    spiritQuotes: {
      flash: "像在皇家舞會上旋轉一樣——你碰不到我的裙擺喔！",
      accel: "午夜鐘聲響起前，全速衝刺！",
      hotblood: "受夠洗碗跟加班了，這一擊代表所有打工人！"
    },
    weapons: [
      { id: "glass_kick", type: "melee", name: "玻璃高跟光束飛踢", minRange: 1, maxRange: 1, power: 1140, hitBonus: 16, critBonus: 20, quote: "這雙強化玻璃舞鞋可是 300 噸鈦晶打造的喔！" },
      { id: "pumpkin_beam", type: "ranged", name: "南瓜馬車光束砲", minRange: 1, maxRange: 3, power: 1200, hitBonus: 14, critBonus: 16, quote: "午夜十二點前電力全開！南瓜能量光束砲！" }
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
    level: 5,
    mechName: "稻草重裝改 STRAW-MK2",
    pilotName: "豬大哥・斯特羅",
    pilotBio: "草屋被吹爆後誤簽帝國黑心合約的豬大哥，被三弟說得救回後成為輕量高速游擊手。",
    mechLore: "以耐高溫金黃鈦纖維編織成的超輕量高速游擊機。裝甲雖薄，但命中與迴避極為靈活，專攻側翼騷擾與高機動包抄！",
    pilotLore: "三隻小豬老大，被三弟救出債務深淵後痛定思痛，與三弟約定一定要一起找回失蹤的豬二哥伍迪。",
    shortTag: "兄",
    role: "💨 敏捷型游擊先鋒（低血低防・高移動高運動性）",
    maxHp: 3400,
    maxSp: 68,
    move: 5,
    armor: 88,
    mechAccuracy: 90,
    mobility: 96,
    repairCost: 1150,
    bounty: 2400,
    pilotStats: { melee: 138, shooting: 134, evasion: 150, accuracy: 144, defense: 112, skill: 140 },
    growth: { melee: 5, shooting: 4, evasion: 5, accuracy: 5, defense: 2, skill: 4 },
    spirits: ["accel", "guts", "flash"],
    spiritQuotes: {
      accel: "跑得夠快，帝國合約就追不上我！",
      guts: "這次我絕對不會讓草屋再被吹飛啦！",
      flash: "超輕量化稻草閃避步！打不中我吧！"
    },
    weapons: [
      { id: "straw_spear", type: "melee", name: "稻草叉熱能長槍", minRange: 1, maxRange: 1, power: 1150, hitBonus: 14, critBonus: 16, quote: "別小看稻草合金！戳下去一樣會冒火花喔！" },
      { id: "bale_rifle", type: "ranged", name: "高壓打包釘槍", minRange: 1, maxRange: 3, power: 1100, hitBonus: 12, critBonus: 12, quote: "看我把你們通通打包裝箱！" }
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
    level: 6,
    mechName: "極致賴床號 BED-FORTRESS",
    pilotName: "睡美人・奧蘿拉",
    pilotBio: "被黑魔女偷接電表而徹底清醒的皇室公主，開著厚重移動雙人床砲擊要塞討回公道！",
    mechLore: "高密度記憶床墊裝甲與雙聯裝貪睡鬧鐘砲構成的重裝砲擊坦型要塞！耐久與裝甲極厚，但迴避偏低，善用【加速】與【必中】能穩定轟穿敵軍主力。",
    pilotLore: "得知黑童話帝國偷抽她床墊底下的瞌睡能量後憤怒入隊，起床氣火力讓反派聞風喪膽。",
    shortTag: "睡",
    role: "🛡️ 坦型重裝砲擊要塞（高 HP 高裝甲＋遠程重砲）",
    maxHp: 5100,
    maxSp: 75,
    move: 4,
    armor: 160,
    mechAccuracy: 78,
    mobility: 58,
    repairCost: 1750,
    bounty: 9500,
    pilotStats: { melee: 120, shooting: 158, evasion: 106, accuracy: 146, defense: 152, skill: 140 },
    growth: { melee: 2, shooting: 6, evasion: 2, accuracy: 5, defense: 5, skill: 4 },
    spirits: ["surehit", "guts", "accel"],
    spiritQuotes: {
      surehit: "吵醒我睡覺的人，我閉著眼睛都能打中喔……！",
      guts: "再讓我瞇五秒……好，電力回來了！",
      accel: "床底萬向輪全速滑行！搶回電費絕不遲到！"
    },
    weapons: [
      { id: "blanket_slam", type: "melee", name: "棉被泰山壓頂", minRange: 1, maxRange: 1, power: 1120, hitBonus: 10, critBonus: 10, quote: "不要吵……全部給我一起乖乖蓋被子！" },
      { id: "alarm_cannon", type: "ranged", name: "雙聯裝貪睡鬧鐘砲", minRange: 2, maxRange: 4, power: 1260, hitBonus: 12, critBonus: 16, quote: "叮鈴鈴鈴——！讓你們體驗最恐怖的起床氣波動砲！" }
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
    level: 8,
    mechName: "千年原木重裝機 TIMBER-REX",
    pilotName: "豬二哥・伍迪",
    pilotBio: "木屋被大野狼吹爆後失蹤多時，原來是跑去深山拜師精研抗震木構與森林機械的熱血木工大師！",
    mechLore: "以千年紅檜原木配鋼鐵箍環打造的移動木構要塞！右臂搭載整根『攻城紅檜撞角』，左臂配備『高速圓鋸再生木盾』，抗打擊力與近中距離威力極為恐怖！",
    pilotLore: "三隻小豬的二哥，立誓要證明「只要木工結構做得夠硬，連十七級颱風都吹不倒」！重逢大哥與三弟後，三隻小豬鋼鐵兄弟連正式合體！",
    shortTag: "木",
    role: "🛡️ 坦型木構攻城要塞（高 HP 高裝甲・雙重攻城火力）",
    maxHp: 5200,
    maxSp: 75,
    move: 4,
    armor: 162,
    mechAccuracy: 76,
    mobility: 60,
    repairCost: 1850,
    bounty: 0,
    pilotStats: { melee: 156, shooting: 142, evasion: 108, accuracy: 124, defense: 158, skill: 136 },
    growth: { melee: 5, shooting: 4, evasion: 2, accuracy: 4, defense: 6, skill: 4 },
    spirits: ["ironwall", "guts", "hotblood"],
    spiritQuotes: {
      ironwall: "百年紅檜榫卯防震結構！大野狼再吹十年也別想吹動！",
      guts: "森林的木氣正在修復裝甲，看我原地重振旗鼓！",
      hotblood: "這根千年紅檜凝聚了我們三兄弟的怒火——給我飛出去吧！"
    },
    weapons: [
      { id: "timber_ram", type: "melee", name: "攻城千年紅檜撞角", minRange: 1, maxRange: 1, power: 1300, hitBonus: 12, critBonus: 18, quote: "深山修行奧義——千年紅檜攻城撞擊！！" },
      { id: "pinecone_saw", type: "ranged", name: "連鎖松果圓鋸砲", minRange: 1, maxRange: 3, power: 1180, hitBonus: 10, critBonus: 14, quote: "吃我這組全自動旋轉圓鋸加爆裂松果！" }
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
    level: 8,
    mechName: "魔鏡白雪號 SNOW-MIRROR",
    pilotName: "白雪公主・史諾",
    pilotBio: "與七位矮人工程師經營合法水晶礦場的精明公主，以遠程高命中光束狙擊壓制全場！",
    mechLore: "七矮人重工以高純度礦晶打造的高階全面型狙擊機甲。血量與裝甲均衡穩健，2–4 格超長射程光束槍更是全軍頂尖的遠程殺手！",
    pilotLore: "受夠了壞皇后三番兩次來礦坑傾倒毒蘋果，果斷帶著七矮人水晶科技與紅帽聯軍並肩作戰！",
    shortTag: "雪",
    role: "⚔️ 全面型長程狙擊機（均衡中上・2–4 格高命中光束）",
    maxHp: 4100,
    maxSp: 78,
    move: 5,
    armor: 120,
    mechAccuracy: 94,
    mobility: 80,
    repairCost: 1650,
    bounty: 0,
    pilotStats: { melee: 118, shooting: 164, evasion: 134, accuracy: 166, defense: 140, skill: 154 },
    growth: { melee: 2, shooting: 6, evasion: 4, accuracy: 6, defense: 4, skill: 5 },
    spirits: ["surehit", "ironwall", "guts"],
    spiritQuotes: {
      surehit: "魔鏡雷達鎖定完畢，這一發絕對正中紅心！",
      ironwall: "七矮人特調水晶稜鏡護盾，全面展開！",
      guts: "礦場還沒收工，這點擦傷不算什麼！"
    },
    weapons: [
      { id: "mirror_shield_bash", type: "melee", name: "水晶稜鏡衝擊盾", minRange: 1, maxRange: 1, power: 1160, hitBonus: 14, critBonus: 14, quote: "近距離也別小看七矮人打造的純晶重盾！" },
      { id: "prism_beam_rifle", type: "ranged", name: "魔鏡折射高能光束槍", minRange: 2, maxRange: 4, power: 1300, hitBonus: 18, critBonus: 20, quote: "告訴我誰是最準的狙擊手？水晶光束，發射！" }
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
    level: 9,
    mechName: "懷錶量子機 CHRONO-RABBIT",
    pilotName: "愛麗絲・汪德蘭",
    pilotBio: "誤闖量子兔子洞後學會時間加速的元氣少女，最討厭別人害她趕不上三點鐘下午茶！",
    mechLore: "背後裝配巨型金色懷錶推進環的極限敏捷王牌！血量與裝甲偏薄，但擁有全軍最高 106 運動性與超高爆擊秒針光束劍！",
    pilotLore: "為了奪回安穩的三點鐘下午茶並揪出偷抽時間能量的黑童話帝國，正式加入聯軍一路打向帝國核心！",
    shortTag: "愛",
    role: "💨 敏捷型極限閃避王牌（低血低防・全軍最高運動性與爆擊）",
    maxHp: 3400,
    maxSp: 82,
    move: 5,
    armor: 88,
    mechAccuracy: 94,
    mobility: 106,
    repairCost: 1700,
    bounty: 0,
    pilotStats: { melee: 160, shooting: 144, evasion: 168, accuracy: 156, defense: 116, skill: 170 },
    growth: { melee: 5, shooting: 4, evasion: 6, accuracy: 5, defense: 3, skill: 6 },
    spirits: ["accel", "flash", "hotblood"],
    spiritQuotes: {
      accel: "糟糕要遲到了！懷錶加速齒輪全開！",
      flash: "時間跳躍零點五秒——你的攻擊打在殘影上囉！",
      hotblood: "敢打翻我的紅茶跟點心，就準備吃我這記全力秒針斬！"
    },
    weapons: [
      { id: "second_hand_saber", type: "melee", name: "量子秒針光束劍", minRange: 1, maxRange: 1, power: 1340, hitBonus: 16, critBonus: 26, quote: "滴答、滴答——時間到囉，量子秒針斬！" },
      { id: "teacup_pulse_cannon", type: "ranged", name: "超時空茶杯脈衝砲", minRange: 1, maxRange: 3, power: 1220, hitBonus: 14, critBonus: 18, quote: "請享用滾燙的伯爵紅茶粒子砲！" }
    ],
    defeatQuote: "嗚哇！懷錶指針卡住了……下午茶要趕不上了啦……"
  },

  // ==================== 敵方勢力（4,000 HP 基準＋小王／大王高血量！） ====================
  strawpig_enemy: {
    templateId: "strawpig_enemy",
    codexId: "strawpig_enemy",
    spriteId: "strawpig",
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
    spriteId: "wolf_grunt",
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
 * 依模板建立戰場上的機體實例（自動套用 10 改、全改 BONUS、角色定位、輔助修理、守備待命、初始 DEBUFF／BUFF）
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
        mechAccuracy: tpl.mechAccuracy,
        mobility: tpl.mobility,
        move: tpl.move,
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

  const wBonus = eff.weaponBonus || 0;
  const rangeBonus = eff.weaponRangeBonus || 0;
  const finalBossTier = overrides.bossTier !== undefined ? overrides.bossTier : (tpl.bossTier || null);
  const finalIsBoss = overrides.isBoss !== undefined ? !!overrides.isBoss : (!!tpl.isBoss || !!finalBossTier);
  const finalShortTag = overrides.shortTag || (finalBossTier === "main" ? "王" : finalBossTier === "sub" ? "副" : tpl.shortTag);

  const inst = {
    id: instanceId,
    templateId: tpl.templateId,
    codexId: overrides.codexId || tpl.codexId || tpl.templateId,
    spriteId: overrides.spriteId || tpl.spriteId,
    roleType: tpl.roleType || "balanced",
    canRepair: !!tpl.canRepair,
    faction: finalFaction,
    isBoss: finalIsBoss,
    bossTier: finalBossTier,
    holdPosition: !!overrides.holdPosition,
    level: overrides.level || eff.level,
    exp: eff.exp,
    mechName: overrides.mechName || tpl.mechName,
    pilotName: customName || tpl.pilotName,
    pilotBio: tpl.pilotBio || "",
    shortTag: finalShortTag,
    role: overrides.role || tpl.role,
    x,
    y,
    hp: overrides.maxHp || eff.maxHp,
    maxHp: overrides.maxHp || eff.maxHp,
    sp: finalFaction === "player" ? eff.maxSp : 0,
    maxSp: finalFaction === "player" ? eff.maxSp : 0,
    move: eff.move,
    armor: overrides.armor || eff.armor,
    mechAccuracy: eff.mechAccuracy,
    mobility: eff.mobility,
    fullBonusId: eff.fullBonusId || null,
    fullBonusCrit: eff.critBonusPct || 0,
    pilotStats: { ...eff.pilotStats },
    repairCost: tpl.repairCost || 0,
    bounty: overrides.bounty !== undefined ? overrides.bounty : (tpl.bounty || 0),
    retreatHpRatio: overrides.retreatHpRatio || 0,
    upgrades: eff.upgrades,
    spirits: finalFaction === "player" ? tpl.spirits.slice() : [],
    spiritQuotes: tpl.spiritQuotes || {},
    weapons: tpl.weapons.map(w => ({
      ...w,
      basePower: w.power,
      power: w.power + wBonus,
      // 50 格全改 BONUS「攻擊距離 +1」：原本射程上限為 1 格的武器（純近戰 1-1）不可增加射程！
      maxRange: (rangeBonus > 0 && w.maxRange > 1) ? (w.maxRange + rangeBonus) : w.maxRange
    })),
    defeatQuote: overrides.defeatQuote || tpl.defeatQuote,
    hasMoved: false,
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
  return inst;
};
