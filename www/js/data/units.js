/**
 * 機體與駕駛員模組資料（含圖鑑完整介紹故事、勢力專屬雜兵、小BOSS／大BOSS分級）
 */
window.SFTW = window.SFTW || {};

window.SFTW.getWeaponIcon = function getWeaponIcon(weapon) {
  return weapon && weapon.type === "ranged" ? "🔫" : "🗡️";
};

window.SFTW.getWeaponTypeLabel = function getWeaponTypeLabel(weapon) {
  return weapon && weapon.type === "ranged" ? "遠程" : "近戰";
};

/**
 * 圖鑑收錄清單（共 13 筆：6 名我方／可加入角色 + 7 名各勢力敵軍與大小 BOSS）
 */
window.SFTW.CodexIds = [
  "redhood",
  "redhood_shuttle",
  "redhood_mk2",
  "pinocchio",
  "brickpig",
  "cinderella",
  "strawpig",
  "sleepingbeauty",
  "snowwhite",
  "alice",
  "wolf_grunt",
  "wolf_demolisher",
  "wolf_boss",
  "clock_knight",
  "stepmother_boss",
  "pillow_golem",
  "witch_subboss",
  "apple_drone",
  "evilqueen"
];

window.SFTW.UnitTemplates = {
  redhood: {
    templateId: "redhood",
    codexId: "redhood",
    spriteId: "redhood",
    faction: "player",
    factionLabel: "格林童話義勇隊",
    level: 1,
    mechName: "紅帽一號機 RED-01",
    pilotName: "小紅帽",
    pilotBio: "為了保住零用錢與紅豆湯溫度而開上祖傳機甲的熱血外送少女。",
    mechLore: "外婆年輕時用來在黑森林飆車送貨的傳說級泛用機甲。紅斗篷採用抗光束塗層，左手餐籃內藏高濃度糖分粒子反應爐，既能保溫紅豆湯也能瞬間轉換成光束砲！",
    pilotLore: "原本只是普通外送少女，因外送平台戰區運費漲太兇而被迫考取祖傳機甲駕照。只要涉及『扣零用錢』或『紅豆湯涼掉』就會爆發出超越王牌機師的驚人戰鬥力。",
    shortTag: "紅",
    role: "均衡型主角機（外婆祖傳送貨兵器）",
    maxHp: 1200,
    maxSp: 60,
    move: 4,
    armor: 90,
    mechAccuracy: 80,
    mobility: 70,
    repairCost: 1500,
    bounty: 0,
    pilotStats: { melee: 135, shooting: 125, evasion: 120, accuracy: 130, defense: 130, skill: 135 },
    growth: { melee: 5, shooting: 4, evasion: 3, accuracy: 4, defense: 4, skill: 4 },
    spirits: ["hotblood", "guts"],
    spiritQuotes: {
      hotblood: "為了這個月的零用錢，我燃起來啦——！",
      guts: "紅豆湯還沒涼，這種程度我撐得住！"
    },
    weapons: [
      { id: "heat_axe", type: "melee", name: "伐木熱能斧", minRange: 1, maxRange: 1, power: 380, hitBonus: 12, critBonus: 15, quote: "這招是跟獵人叔叔學的——吃我一斧啦！" },
      { id: "basket_beam", type: "ranged", name: "餐籃光束砲", minRange: 2, maxRange: 3, power: 340, hitBonus: 8, critBonus: 8, quote: "小心燙口！高熱量紅豆粒子砲，發射！" }
    ],
    defeatQuote: "嗚啊……紅豆湯灑出來了……外婆對不起……"
  },

  // 一號機大破後，小紅帽於第 6～7 話臨時改搭的高速緊急指揮艇（體力與裝甲偏弱、但運動性高、移動超快！）
  redhood_shuttle: {
    templateId: "redhood",
    codexId: "redhood_shuttle",
    spriteId: "redhood_shuttle",
    noMechUpgradeScaling: true,
    faction: "player",
    factionLabel: "格林童話義勇隊（緊急替代機）",
    level: 1,
    mechName: "紅帽緊急指揮艇 RED-CMD",
    pilotName: "小紅帽",
    pilotBio: "一號機大破後改搭緊急指揮艇隨隊出擊！雖缺乏裝甲與重武裝，仍以高速機動與雷達指揮引導夥伴突圍。",
    mechLore: "外婆格納庫備用的輕量化高速偵察指揮艇。幾乎沒有厚重裝甲、耐久與火力都偏弱，但搭載雙聯推進器與輕量雷達碟，擁有全隊最快的 6 格移動力與極高運動性，專門用來高速閃避並切入關鍵據點！",
    pilotLore: "即使失去了慣用的紅帽一號機，小紅帽也沒有躲在後方袖手旁觀，而是駕著脆皮的緊急指揮艇穿梭戰場，只為了親手衝進外婆家開出二號機！",
    shortTag: "艇",
    role: "臨時指揮替代艇（低血低防・超高移動 6 格＆高運動性）",
    maxHp: 620,
    maxSp: 60,
    move: 6,
    armor: 45,
    mechAccuracy: 68,
    mobility: 92,
    repairCost: 600,
    bounty: 0,
    pilotStats: { melee: 135, shooting: 125, evasion: 120, accuracy: 130, defense: 130, skill: 135 },
    growth: { melee: 5, shooting: 4, evasion: 3, accuracy: 4, defense: 4, skill: 4 },
    // 精神力跟著駕駛員小紅帽本人走，不因換乘指揮艇改變！
    spirits: ["hotblood", "guts"],
    spiritQuotes: {
      hotblood: "就算只是指揮艇，為了救外婆我的鬥志一樣燃起來啦——！",
      guts: "指揮艇再薄也絕不能在拿到二號機前倒下！"
    },
    weapons: [
      {
        id: "cmd_signal_laser",
        type: "ranged",
        name: "緊急信號牽制雷射",
        minRange: 1,
        maxRange: 2,
        power: 195,
        hitBonus: 6,
        critBonus: 5,
        quote: "指揮艇的防衛雷射威力不大，但牽制你們夠用了！"
      },
      {
        id: "cmd_evasive_ram",
        type: "melee",
        name: "高速擦身衝撞",
        minRange: 1,
        maxRange: 1,
        power: 170,
        hitBonus: 5,
        critBonus: 5,
        quote: "借過借過——別擋住我衝去開二號機的路！"
      }
    ],
    defeatQuote: "嗚啊！指揮艇裝甲撐不住了……大家快幫我掩護……！"
  },

  redhood_mk2: {
    templateId: "redhood",
    codexId: "redhood_mk2",
    spriteId: "redhood_mk2",
    faction: "player",
    factionLabel: "格林童話義勇隊（後繼王牌機）",
    level: 1,
    mechName: "紅帽二號機 RED-02・赤紅獵手",
    pilotName: "小紅帽",
    pilotBio: "歷經一號機大破與外婆被綁架的挫折後覺醒的王牌少女，駕駛外婆秘密開發的傳說後繼機重返戰場！",
    mechLore: "外婆預料到黑童話帝國將投入禁斷黑核科技，暗中在秘密紅豆工坊開發完成的決戰型後繼機！全面繼承一號機改造資料，基礎性能、裝甲、運動性與移動力皆大幅飛躍，配備赤紅光翼推進披風與外婆祕傳『紅蓮爆炎斬』！",
    pilotLore: "小紅帽在經歷外婆家保衛戰的慘痛敗北與休養後徹底成長，眼神不再只有零用錢，而是為了奪回外婆與童話和平而燃燒的鋼鐵鬥志！",
    shortTag: "紅Ⅱ",
    role: "全能高階後繼機（全面繼承一號機改造！）",
    maxHp: 1650,
    maxSp: 60,
    move: 5,
    armor: 130,
    mechAccuracy: 92,
    mobility: 88,
    repairCost: 2200,
    bounty: 0,
    pilotStats: { melee: 135, shooting: 125, evasion: 120, accuracy: 130, defense: 130, skill: 135 },
    growth: { melee: 5, shooting: 4, evasion: 3, accuracy: 4, defense: 4, skill: 4 },
    spirits: ["hotblood", "guts"],
    spiritQuotes: {
      hotblood: "一號機的份跟外婆的份，全部用二號機雙倍奉還——！",
      guts: "這台二號機是外婆留給我的希望，絕對不會再倒下了！"
    },
    weapons: [
      {
        id: "crimson_twin_axe",
        type: "melee",
        name: "緋紅裂空雙熱能斧",
        minRange: 1,
        maxRange: 1,
        power: 510,
        hitBonus: 16,
        critBonus: 22,
        quote: "二號機出力全開——吃我這記緋紅裂空雙熱能斧！"
      },
      {
        id: "ultimate_bean_cannon",
        type: "ranged",
        name: "究極紅豆高能加農砲",
        minRange: 1,
        maxRange: 3,
        power: 475,
        hitBonus: 14,
        critBonus: 15,
        quote: "外婆祕傳高壓粒子爐解放！究極紅豆高能加農砲，發射！"
      },
      {
        id: "crimson_blaze_slash",
        type: "melee",
        name: "紅蓮爆炎斬（外婆祕傳）",
        minRange: 1,
        maxRange: 2,
        power: 580,
        hitBonus: 15,
        critBonus: 28,
        quote: "赤紅光翼全開！見識外婆留下來的最終奧義——紅蓮爆炎斬！！"
      }
    ],
    defeatQuote: "可惡……二號機還沒救回外婆前，我絕不能在這裡倒下……！"
  },

  pinocchio: {
    templateId: "pinocchio",
    codexId: "pinocchio",
    spriteId: "pinocchio",
    faction: "player",
    factionLabel: "格林童話義勇隊",
    level: 1,
    mechName: "誠實木偶號",
    pilotName: "皮諾丘",
    pilotBio: "自稱全大陸最誠實的王牌駕駛員，機甲鼻子常因嘴砲而突破物理極限。",
    mechLore: "以高級千年橡木合金打造的輕量高機動支援機。搭載獨特的『謊言感應伸縮電磁鼻』，駕駛員越愛吹牛，射程與貫穿力就越可怕，連敵方裝甲都測不出它的極限長度。",
    pilotLore: "老木匠傑佩托打造的人氣機師。嘴上總把愛與和平掛嘴邊，其實最初是因為欠了點修車費溜進森林找打工，意外成為小紅帽最嘴砲卻最可靠的開團好搭檔。",
    shortTag: "木",
    role: "高機動嘴砲支援機（擅長遠程與爆擊）",
    maxHp: 980,
    maxSp: 60,
    move: 4,
    armor: 75,
    mechAccuracy: 78,
    mobility: 82,
    repairCost: 1000,
    bounty: 0,
    pilotStats: { melee: 118, shooting: 134, evasion: 138, accuracy: 128, defense: 112, skill: 148 },
    growth: { melee: 3, shooting: 5, evasion: 5, accuracy: 4, defense: 2, skill: 5 },
    spirits: ["surehit", "accel"],
    spiritQuotes: {
      surehit: "我發誓我這輩子從來沒打歪過！（卡擦——鼻子變長）",
      accel: "債主追來了……不對，是為了正義全速前進！"
    },
    weapons: [
      { id: "wood_headbutt", type: "melee", name: "實木鐵頭功", minRange: 1, maxRange: 1, power: 320, hitBonus: 15, critBonus: 10, quote: "純正橡木打造，撞下去超痛的喔！" },
      { id: "lie_nose", type: "ranged", name: "說謊伸長鼻", minRange: 1, maxRange: 2, power: 350, hitBonus: 5, critBonus: 20, quote: "我發誓我絕對不會打你！（電磁鼻遠程突刺）" }
    ],
    defeatQuote: "啊！我變成免洗筷了——先撤退！"
  },

  brickpig: {
    templateId: "brickpig",
    codexId: "brickpig",
    spriteId: "brickpig",
    faction: "player",
    factionLabel: "格林童話義勇隊",
    level: 2,
    mechName: "鋼筋水泥魔神・磚屋王",
    pilotName: "豬三弟・布里克",
    pilotBio: "三隻小豬裡唯一考過建築師執照的靠譜老三，堅信鋼筋水泥就是男人的浪漫！",
    mechLore: "完全無視輕量化概念、直接用 C40 預拌混凝土與耐震紅磚裝甲堆砌而成的超級系重裝魔神。就算挨了十七級颱風吹氣砲也紋絲不動，是小隊最穩固的前線盾牌。",
    pilotLore: "每天忙著幫不靠譜的大哥與二哥收拾爛攤子。雖然常被吐槽工地還沒補完使用執照，但論施工品質與保護隊友的決心，全格林大陸無人能出其右。",
    shortTag: "磚",
    role: "超級系重裝坦克機（超高 HP 與防禦裝甲）",
    maxHp: 1750,
    maxSp: 65,
    move: 3,
    armor: 145,
    mechAccuracy: 74,
    mobility: 52,
    repairCost: 1800,
    bounty: 0,
    pilotStats: { melee: 148, shooting: 120, evasion: 95, accuracy: 122, defense: 155, skill: 125 },
    growth: { melee: 6, shooting: 3, evasion: 2, accuracy: 3, defense: 6, skill: 3 },
    spirits: ["ironwall", "hotblood"],
    spiritQuotes: {
      ironwall: "抗震九級、耐風十八級！我的合法磚屋絕對不會倒！",
      hotblood: "敢砸我大哥二哥的房貸，吃我一記鋼筋鐵拳！"
    },
    weapons: [
      { id: "rebar_punch", type: "melee", name: "鋼筋水泥鐵拳", minRange: 1, maxRange: 1, power: 440, hitBonus: 8, critBonus: 12, quote: "領教看看 C40 預拌混凝土的重量吧——鋼筋鐵拳！" },
      { id: "cement_cannon", type: "ranged", name: "高壓水泥攪拌砲", minRange: 1, maxRange: 3, power: 350, hitBonus: 6, critBonus: 6, quote: "請你免費升級成水泥雕像吧！發射！" }
    ],
    defeatQuote: "可惡……建照還沒過期就先報廢了……先撤退！"
  },

  cinderella: {
    templateId: "cinderella",
    codexId: "cinderella",
    spriteId: "cinderella",
    faction: "player",
    factionLabel: "格林童話義勇隊",
    level: 3,
    mechName: "南瓜變形機 PUMPKIN-MK2",
    pilotName: "灰姑娘・辛德瑞拉",
    pilotBio: "開著午夜十二點會強制斷電的限量南瓜變形機，為了趕在沒電前打完收工而拼命加速！",
    mechLore: "由神仙教母魔改而成的超高機動變形機，裝有玻璃鞋強化光束足與高速推進翼。原本有午夜十二點強制斷電的致命缺陷，加入外婆格納庫接上行動電源後徹底解放實力！",
    pilotLore: "長期受邪惡繼母壓榨加班與拖欠電費，忍無可忍後開著南瓜機衝出皇宮。動作俐落優雅，最痛恨別人催繳帳單或把她當免費女僕使喚。",
    shortTag: "灰",
    role: "超高機動真實系（高運動性＋高迴避）",
    maxHp: 1120,
    maxSp: 70,
    move: 5,
    armor: 78,
    mechAccuracy: 86,
    mobility: 94,
    repairCost: 1400,
    bounty: 0,
    pilotStats: { melee: 132, shooting: 140, evasion: 152, accuracy: 144, defense: 115, skill: 146 },
    growth: { melee: 4, shooting: 5, evasion: 6, accuracy: 5, defense: 2, skill: 5 },
    spirits: ["flash", "accel"],
    spiritQuotes: {
      flash: "還沒到十二點，這種攻擊才打不到我的玻璃鞋塗層呢！",
      accel: "電量充足！全速衝刺速戰速決！"
    },
    weapons: [
      { id: "glass_kick", type: "melee", name: "玻璃鞋光束飛踢", minRange: 1, maxRange: 1, power: 390, hitBonus: 15, critBonus: 18, quote: "這雙高跟鞋可是強化合金做的——吃我一記光束踢！" },
      { id: "pumpkin_plasma", type: "ranged", name: "南瓜電漿光束砲", minRange: 2, maxRange: 3, power: 365, hitBonus: 12, critBonus: 12, quote: "把滿滿的魔力電漿通通轟出去啦！" }
    ],
    defeatQuote: "呀啊——電池剩 1% 強制休眠了！先緊急脫離！"
  },

  strawpig: {
    templateId: "strawpig",
    codexId: "strawpig",
    spriteId: "strawpig",
    faction: "player",
    factionLabel: "格林童話義勇隊（原債奴）",
    level: 3,
    mechName: "稻草重裝改 STRAW-MK2",
    pilotName: "豬大哥・斯特羅",
    pilotBio: "草屋被吹爆後誤簽黑童話帝國 999% 利率貸款的豬大哥，嘴上愛逞強其實最聽三弟的話。",
    mechLore: "把被吹爆的草屋殘骸結合帝國高壓推進背包改造而成的輕量高速機。雖然外殼看起來像壓縮稻草，實際上是耐高溫金黃鈦纖維，機動性意外地高！",
    pilotLore: "三隻小豬的老大，熱愛貪小便宜與輕量化節能設計，結果一看到『首月零利率免保人』就簽下賣身契。被三弟用公股銀行轉貸救回後，發誓再也不亂簽傳單。",
    shortTag: "兄",
    role: "高機動游擊機（說得加入後成為可靠戰力）",
    maxHp: 1260,
    maxSp: 65,
    move: 5,
    armor: 84,
    mechAccuracy: 82,
    mobility: 84,
    repairCost: 1100,
    bounty: 2200,
    pilotStats: { melee: 136, shooting: 128, evasion: 136, accuracy: 130, defense: 122, skill: 132 },
    growth: { melee: 5, shooting: 4, evasion: 5, accuracy: 4, defense: 3, skill: 4 },
    spirits: ["accel", "guts"],
    spiritQuotes: {
      accel: "跑得夠快，催債單就追不上我！",
      guts: "這次我絕對不會讓草屋再被吹飛啦！"
    },
    weapons: [
      { id: "straw_spear", type: "melee", name: "稻草叉熱能長槍", minRange: 1, maxRange: 1, power: 375, hitBonus: 12, critBonus: 14, quote: "別小看稻草合金！戳下去一樣會冒火花喔！" },
      { id: "bale_rifle", type: "ranged", name: "高壓打包釘槍", minRange: 1, maxRange: 3, power: 345, hitBonus: 10, critBonus: 10, quote: "看我把你們通通打包裝箱！" }
    ],
    defeatQuote: "痛痛痛！三弟你這鋼筋鐵拳也太狠了吧，我先閃了！"
  },

  sleepingbeauty: {
    templateId: "sleepingbeauty",
    codexId: "sleepingbeauty",
    spriteId: "sleepingbeauty",
    faction: "player",
    factionLabel: "格林童話義勇隊（原睡眠要塞）",
    level: 4,
    mechName: "極致賴床號 BED-FORTRESS",
    pilotName: "睡美人・奧蘿拉",
    pilotBio: "被黑魔女用頂級記憶床墊與 18 度冷氣收買而死活不起床的皇室公主，起床氣火力極為恐怖！",
    mechLore: "將整個皇家雙人床改裝成移動式砲擊要塞的奇葩神機！肩載雙聯裝『貪睡鬧鐘音波砲』與高密度記憶床墊裝甲，既能扛砲火又能遠距離把敵機轟到想睡覺。",
    pilotLore: "自稱『只要床夠軟就能睡一百年』的極致賴床愛好者。得知黑童話帝國竟然偷在她的床墊底下裝發電機抽走瞌睡能量後，憤怒清醒加入義勇隊討回公道。",
    shortTag: "睡",
    role: "重裝遠程砲擊要塞（高射擊＋高耐久）",
    maxHp: 1620,
    maxSp: 75,
    move: 4,
    armor: 128,
    mechAccuracy: 84,
    mobility: 62,
    repairCost: 1700,
    bounty: 7500,
    pilotStats: { melee: 118, shooting: 156, evasion: 112, accuracy: 148, defense: 144, skill: 140 },
    growth: { melee: 2, shooting: 6, evasion: 3, accuracy: 5, defense: 5, skill: 4 },
    spirits: ["surehit", "guts", "accel"],
    spiritQuotes: {
      surehit: "吵醒我睡覺的人，我閉著眼睛都能打中喔……！",
      guts: "再讓我瞇五秒……好，電力回來了！",
      accel: "床底萬向輪全速滑行！搶回電費絕不遲到！"
    },
    weapons: [
      { id: "blanket_slam", type: "melee", name: "棉被泰山壓頂", minRange: 1, maxRange: 1, power: 370, hitBonus: 10, critBonus: 10, quote: "不要吵……全部給我一起乖乖蓋被子！" },
      { id: "alarm_cannon", type: "ranged", name: "雙聯裝貪睡鬧鐘砲", minRange: 1, maxRange: 3, power: 430, hitBonus: 12, critBonus: 16, quote: "叮鈴鈴鈴——！讓你們體驗最恐怖的起床氣波動砲！" }
    ],
    defeatQuote: "嗚嗚……我的頂級記憶床墊破洞了，先回去補眠……"
  },

  snowwhite: {
    templateId: "snowwhite",
    codexId: "snowwhite",
    spriteId: "snowwhite",
    faction: "player",
    factionLabel: "七矮人重工礦業（盟友）",
    level: 6,
    mechName: "魔鏡白雪號 SNOW-MIRROR",
    pilotName: "白雪公主・史諾",
    pilotBio: "與七位矮人工程師共同經營合法礦場的精明公主，擅長用高反射水晶光鏡把毒蘋果彈回敵人臉上！",
    mechLore: "七矮人重工以高純度礦晶打造的高精度光束機甲。左臂搭載『稜鏡折射盾』，右臂『冰晶反射雷射槍』射程極遠且命中極高，是中遠距離壓制戰線的優雅狙擊王牌。",
    pilotLore: "受夠了壞皇后三番兩次派無人機來礦坑傾倒黑心毒蘋果，乾脆跟七個矮人合夥打造護礦機甲。聽說黑童話帝國正在四處作亂，果斷帶著礦業資源與紅帽一行人結盟！",
    shortTag: "雪",
    role: "中遠程高命中狙擊支援機（射擊＆防禦優秀）",
    maxHp: 1480,
    maxSp: 75,
    move: 5,
    armor: 112,
    mechAccuracy: 94,
    mobility: 78,
    repairCost: 1600,
    bounty: 0,
    pilotStats: { melee: 115, shooting: 162, evasion: 132, accuracy: 164, defense: 138, skill: 152 },
    growth: { melee: 2, shooting: 6, evasion: 4, accuracy: 6, defense: 4, skill: 5 },
    spirits: ["surehit", "ironwall", "guts"],
    spiritQuotes: {
      surehit: "魔鏡雷達鎖定完畢，這一發絕對正中紅心！",
      ironwall: "七矮人特調水晶稜鏡護盾，全面展開！",
      guts: "礦場還沒收工，這點擦傷不算什麼！"
    },
    weapons: [
      { id: "mirror_shield_bash", type: "melee", name: "水晶稜鏡衝擊盾", minRange: 1, maxRange: 1, power: 410, hitBonus: 14, critBonus: 14, quote: "近距離也別小看七矮人打造的純晶重盾！" },
      { id: "prism_beam_rifle", type: "ranged", name: "魔鏡折射高能光束槍", minRange: 2, maxRange: 4, power: 455, hitBonus: 18, critBonus: 20, quote: "告訴我誰是最準的狙擊手？水晶光束，發射！" }
    ],
    defeatQuote: "呀啊！鏡面塗層刮花了……矮人們會唸我一整個星期啦……"
  },

  alice: {
    templateId: "alice",
    codexId: "alice",
    spriteId: "alice",
    faction: "player",
    factionLabel: "奇境量子茶會（盟友）",
    level: 7,
    mechName: "懷錶量子機 CHRONO-RABBIT",
    pilotName: "愛麗絲・汪德蘭",
    pilotBio: "誤闖量子兔子洞後學會操控時間加速的元氣少女，最討厭別人害她趕不上三點鐘下午茶！",
    mechLore: "背後裝配巨型金色懷錶推進環的超高機動量子機甲。擁有全隊頂尖的運動性、移動力與高爆擊秒針光束劍，擅長深入敵陣斬首並閃避所有反擊。",
    pilotLore: "原本只是追著偷走她下午茶餅乾的機械白兔，卻意外查到黑童話帝國正在奇境偷抽時間能量。為了奪回安穩的下午茶時光，決定加入童話聯軍一路打到帝國核心！",
    shortTag: "愛",
    role: "超高機動近中距離爆擊王牌（移動 5 格＋高迴避）",
    maxHp: 1360,
    maxSp: 80,
    move: 5,
    armor: 94,
    mechAccuracy: 90,
    mobility: 96,
    repairCost: 1650,
    bounty: 0,
    pilotStats: { melee: 158, shooting: 142, evasion: 166, accuracy: 152, defense: 118, skill: 168 },
    growth: { melee: 5, shooting: 4, evasion: 6, accuracy: 5, defense: 3, skill: 6 },
    spirits: ["accel", "flash", "hotblood"],
    spiritQuotes: {
      accel: "糟糕要遲到了！懷錶加速齒輪全開！",
      flash: "時間跳躍零點五秒——你的攻擊打在殘影上囉！",
      hotblood: "敢打翻我的紅茶跟點心，就準備吃我這記全力秒針斬！"
    },
    weapons: [
      { id: "second_hand_saber", type: "melee", name: "量子秒針光束劍", minRange: 1, maxRange: 1, power: 475, hitBonus: 16, critBonus: 26, quote: "滴答、滴答——時間到囉，量子秒針斬！" },
      { id: "teacup_pulse_cannon", type: "ranged", name: "超時空茶杯脈衝砲", minRange: 1, maxRange: 3, power: 430, hitBonus: 14, critBonus: 18, quote: "請享用滾燙的伯爵紅茶粒子砲！" }
    ],
    defeatQuote: "嗚哇！懷錶指針卡住了……下午茶要趕不上了啦……"
  },

  // ==================== 敵方勢力：大野狼軍團 ====================
  wolf_grunt: {
    templateId: "wolf_grunt",
    codexId: "wolf_grunt",
    spriteId: "wolf_grunt",
    faction: "enemy",
    factionLabel: "黑童話帝國・大野狼軍團",
    level: 1,
    mechName: "量產型・鋼牙狼機",
    pilotName: "餓狼雜兵",
    pilotBio: "為了年底獎金與加薪而被派來搶紅豆湯的黑童話帝國基層員工。",
    mechLore: "黑童話帝國最先投入量產的近戰雜魚機，造價便宜好維修，單眼攝影機具備夜間林間熱感應能力。缺點是沒配遠程武器，很容易被放風箏。",
    pilotLore: "大野狼沃爾夫麾下的打工狼群，平常最關心的是加班費有沒有照勞基法算、以及搶到紅豆湯後老大到底分不分他們喝一口。",
    shortTag: "狼",
    role: "大野狼軍團・近戰量產機",
    maxHp: 560,
    maxSp: 0,
    move: 3,
    armor: 55,
    mechAccuracy: 65,
    mobility: 55,
    repairCost: 0,
    bounty: 1200,
    pilotStats: { melee: 105, shooting: 100, evasion: 100, accuracy: 108, defense: 102, skill: 100 },
    spirits: [],
    weapons: [
      { id: "wolf_claw", type: "melee", name: "鋼鐵狼爪", minRange: 1, maxRange: 1, power: 310, hitBonus: 5, critBonus: 5, quote: "老大說搶到紅豆湯就幫我們加薪！上啊！" }
    ],
    defeatQuote: "嗚哇！這年頭連送外賣的都開重裝機甲嗎——！"
  },

  wolf_demolisher: {
    templateId: "wolf_demolisher",
    codexId: "wolf_demolisher",
    spriteId: "wolf_grunt",
    faction: "enemy",
    factionLabel: "黑童話帝國・大野狼軍團",
    level: 2,
    mechName: "拆屋型・餓狼砲擊機",
    pilotName: "餓狼工程兵",
    pilotBio: "領雙倍加班費來拆三隻小豬房子的黑童話帝國重砲雜兵。",
    mechLore: "在鋼牙狼機肩上硬加裝工業鼓風機迫擊砲的拆屋衍生型，專門負責在遠距離把茅草屋跟木頭屋轟飛。",
    pilotLore: "擁有拆遷證照的野狼工程隊成員，座右銘是『只要吹得夠大力，沒有拆不掉的違建』——直到遇上磚屋王才踢到鐵板。",
    shortTag: "砲",
    role: "大野狼軍團・遠程砲擊量產機",
    maxHp: 740,
    maxSp: 0,
    move: 3,
    armor: 70,
    mechAccuracy: 68,
    mobility: 52,
    repairCost: 0,
    bounty: 1600,
    pilotStats: { melee: 105, shooting: 122, evasion: 98, accuracy: 114, defense: 112, skill: 106 },
    spirits: [],
    weapons: [
      { id: "wolf_claw_2", type: "melee", name: "拆屋鐵鎚", minRange: 1, maxRange: 1, power: 300, hitBonus: 5, critBonus: 5, quote: "給我拆！通通都是違章建築！" },
      { id: "air_mortar", type: "ranged", name: "高壓吹風迫擊砲", minRange: 2, maxRange: 3, power: 330, hitBonus: 6, critBonus: 8, quote: "呼——吹飛你的屋頂啦！" }
    ],
    defeatQuote: "早知道今天就請特休了啦——！"
  },

  wolf_boss: {
    templateId: "wolf_boss",
    codexId: "wolf_boss",
    spriteId: "wolf_boss",
    faction: "enemy",
    factionLabel: "黑童話帝國・大野狼軍團",
    isBoss: true,
    bossTier: "main",
    level: 3,
    mechName: "特製・餓狼改",
    pilotName: "大野狼・沃爾夫",
    pilotBio: "黑童話帝國先鋒隊長，堅信重工業與高糖燃料才是改寫童話的唯一真理。",
    mechLore: "大野狼專用紫金指揮官機，頭頂金色指揮官角與雙聯裝風壓砲十分拉風。據說機體改裝費全是分期三十六期貸款來的，每次被打爆都讓他心痛到不行。",
    pilotLore: "立志拒絕再當童話輸家的熱血反派先鋒。雖然氣場十足又很會放狠話，卻接連敗在紅豆湯小妹與合法磚屋手下，堪稱帝國最悲情勞模幹部。",
    shortTag: "王",
    role: "大野狼軍團・指揮官 BOSS 機",
    maxHp: 1120,
    maxSp: 0,
    move: 3,
    armor: 85,
    mechAccuracy: 74,
    mobility: 68,
    repairCost: 0,
    bounty: 3500,
    pilotStats: { melee: 132, shooting: 124, evasion: 112, accuracy: 125, defense: 128, skill: 122 },
    spirits: [],
    weapons: [
      { id: "heavy_fang", type: "melee", name: "重裝狼牙咬", minRange: 1, maxRange: 1, power: 350, hitBonus: 10, critBonus: 12, quote: "桀桀桀！把你連機甲帶籃子一起啃碎！" },
      { id: "gale_cannon", type: "ranged", name: "暴風吹氣砲", minRange: 1, maxRange: 2, power: 320, hitBonus: 6, critBonus: 8, quote: "吹呀吹呀～連三隻小豬的房子都撐不住這招！" }
    ],
    defeatQuote: "可惡……區區外賣小妹，裝甲怎麼這麼硬……！"
  },

  wolf_boss_s2: {
    templateId: "wolf_boss_s2",
    codexId: "wolf_boss",
    spriteId: "wolf_boss",
    faction: "enemy",
    factionLabel: "黑童話帝國・大野狼軍團",
    isBoss: true,
    bossTier: "main",
    level: 4,
    mechName: "餓狼改・拆屋強化型",
    pilotName: "大野狼・沃爾夫",
    pilotBio: "剛被小紅帽修理完，立刻借高利貸加裝超大型鼓風機來報復三隻小豬！",
    mechLore: "加裝了貸款買來的十七級颱風鼓風機，火力與裝甲大幅提升。",
    pilotLore: "為了挽回面子孤注一擲衝向三隻小豬工地，卻沒想到老三的磚屋王硬得離譜。",
    shortTag: "王",
    role: "第 2 話強化型隊長 BOSS 機",
    maxHp: 1680,
    maxSp: 0,
    move: 3,
    armor: 105,
    mechAccuracy: 78,
    mobility: 72,
    repairCost: 0,
    bounty: 4800,
    pilotStats: { melee: 145, shooting: 140, evasion: 118, accuracy: 132, defense: 138, skill: 130 },
    spirits: [],
    weapons: [
      { id: "mega_fang", type: "melee", name: "超合金狼牙粉碎擊", minRange: 1, maxRange: 1, power: 390, hitBonus: 10, critBonus: 14, quote: "鋼筋水泥又怎樣！我連磚頭一起咬碎！" },
      { id: "typhoon_cannon", type: "ranged", name: "十七級颱風吹氣砲", minRange: 1, maxRange: 3, power: 355, hitBonus: 8, critBonus: 10, quote: "見識看看我貸款改裝的工業級鼓風機吧！" }
    ],
    defeatQuote: "不可能……我分期付款才繳第一期啊……！撤退！！"
  },

  // ==================== 敵方勢力：邪惡繼母財務查封隊 ====================
  clock_knight: {
    templateId: "clock_knight",
    codexId: "clock_knight",
    spriteId: "clock_knight",
    faction: "enemy",
    factionLabel: "黑童話帝國・繼母查封隊",
    level: 3,
    mechName: "午夜發條騎士 CLOCK-GUARD",
    pilotName: "查封發條兵",
    pilotBio: "邪惡繼母專屬的機械催債衛兵，身上指針一到十二點就會發出刺耳催繳鈴聲。",
    mechLore: "由邪惡繼母斥資打造的宮廷發條衛兵機，胸口嵌有大型午夜時鐘裝甲，兼備鐘擺巨劍與催繳單連發槍，攻守比一般餓狼雜兵紮實得多。",
    pilotLore: "絕對服從繼母命令的無情發條兵團，口頭禪是『查封時間到！』，連半夜十二點都要準時上門貼封條。",
    shortTag: "鐘",
    role: "繼母查封隊・近遠兼備精英雜兵",
    maxHp: 880,
    maxSp: 0,
    move: 3,
    armor: 86,
    mechAccuracy: 74,
    mobility: 62,
    repairCost: 0,
    bounty: 1850,
    pilotStats: { melee: 124, shooting: 126, evasion: 110, accuracy: 124, defense: 122, skill: 115 },
    spirits: [],
    weapons: [
      { id: "pendulum_sword", type: "melee", name: "鐘擺斬擊巨劍", minRange: 1, maxRange: 1, power: 335, hitBonus: 8, critBonus: 8, quote: "午夜鐘響！強制扣押執行！" },
      { id: "bill_gun", type: "ranged", name: "催繳單光束連發槍", minRange: 2, maxRange: 3, power: 315, hitBonus: 8, critBonus: 6, quote: "逾期未繳！接受財務處分吧！" }
    ],
    defeatQuote: "嘀嗒……發條斷裂，暫停查封作業……！"
  },

  stepmother_boss: {
    templateId: "stepmother_boss",
    codexId: "stepmother_boss",
    spriteId: "stepmother_boss",
    faction: "enemy",
    factionLabel: "黑童話帝國・繼母查封隊",
    isBoss: true,
    bossTier: "main",
    level: 5,
    mechName: "魔鏡催債號 MIRROR-DEBT",
    pilotName: "邪惡繼母・特蕾梅",
    pilotBio: "黑童話帝國財務總管，專靠高利貸與強制查封把童話主角逼上絕路。",
    mechLore: "鑲滿反射魔鏡與黃金雕花的高貴旗艦機，雙肩鏡面能匯聚超高能極光砲，據說連帝國高層的軍費預算都歸她管。",
    pilotLore: "冷酷高傲的金融反派，最擅長在合約最底行用 0.5 號字體寫上『日息 999%』。把灰姑娘的南瓜機視為私產，連路過借錢的豬大哥都順手坑了一把。",
    shortTag: "母",
    role: "繼母查封隊・大 BOSS 旗艦機",
    maxHp: 1980,
    maxSp: 0,
    move: 3,
    armor: 118,
    mechAccuracy: 82,
    mobility: 76,
    repairCost: 0,
    bounty: 6200,
    pilotStats: { melee: 142, shooting: 158, evasion: 128, accuracy: 146, defense: 145, skill: 142 },
    spirits: [],
    weapons: [
      { id: "debt_scepter", type: "melee", name: "查封雷射權杖", minRange: 1, maxRange: 1, power: 385, hitBonus: 12, critBonus: 14, quote: "敢反抗債權人？讓我親自給你貼上查封條！" },
      { id: "mirror_aurora", type: "ranged", name: "魔鏡反射極光砲", minRange: 1, maxRange: 3, power: 395, hitBonus: 10, critBonus: 16, quote: "魔鏡啊魔鏡，把他們連本帶利一起蒸發吧！" }
    ],
    defeatQuote: "荒唐……我的貴賓催債機竟然被一群童話屁孩打壞了……！"
  },

  // ==================== 敵方勢力：強制睡眠領域（第 4 話） ====================
  pillow_golem: {
    templateId: "pillow_golem",
    codexId: "pillow_golem",
    spriteId: "pillow_golem",
    faction: "enemy",
    factionLabel: "黑童話帝國・強制睡眠領域",
    level: 4,
    mechName: "羽絨催眠機 PILLOW-BOT",
    pilotName: "夢魘枕頭兵",
    pilotBio: "戴著眼罩半夢半醒駕駛機甲的夢境守衛，邊打哈欠邊把路人轟去睡午覺。",
    mechLore: "外層塞滿超高彈性減震羽絨的軟Ｑ機甲，意外地耐打！能揮舞巨型抱枕拳套或發射讓人眼皮狂重的催眠羽絨彈。",
    pilotLore: "黑魔女從睡眠領域召喚出的夢遊守衛隊，執勤時有九成時間其實處於自動駕駛狀態，只要響起鬧鐘就會瞬間驚醒暴走。",
    shortTag: "枕",
    role: "睡眠領域・高血量夢境守衛機",
    maxHp: 1050,
    maxSp: 0,
    move: 3,
    armor: 92,
    mechAccuracy: 74,
    mobility: 60,
    repairCost: 0,
    bounty: 2100,
    pilotStats: { melee: 132, shooting: 128, evasion: 108, accuracy: 126, defense: 132, skill: 118 },
    spirits: [],
    weapons: [
      { id: "pillow_smash", type: "melee", name: "超重量抱枕重擊", minRange: 1, maxRange: 1, power: 350, hitBonus: 8, critBonus: 8, quote: "哈啊……別吵大家睡覺，吃我一記大枕頭……" },
      { id: "feather_sleep", type: "ranged", name: "催眠羽絨擴散砲", minRange: 2, maxRange: 3, power: 330, hitBonus: 8, critBonus: 6, quote: "數一隻羊、兩隻羊……乖乖閉上眼睛吧……" }
    ],
    defeatQuote: "啊……枕頭破了，滿天都是羽毛……晚安……"
  },

  witch_subboss: {
    templateId: "witch_subboss",
    codexId: "witch_subboss",
    spriteId: "witch_subboss",
    faction: "enemy",
    factionLabel: "黑童話帝國・強制睡眠領域",
    isBoss: true,
    bossTier: "sub",
    level: 5,
    mechName: "荊棘紡錘機 THORN-WITCH",
    pilotName: "黑魔女・梅菲絲",
    pilotBio: "負責看守睡眠城堡的帝國幹部，偷偷在睡美人床墊底下裝發電機抽瞌睡電力的幕後黑手！",
    mechLore: "以翡翠魔導荊棘與巨大紡錘長槍構成的銳利指揮官機，能高速切入並以荊棘雷射牽制敵軍，是守衛睡美人要塞的前線小 BOSS。",
    pilotLore: "因為當初沒收到睡美人滿月酒的邀請函而記仇至今，乾脆加入黑童話帝國，順便利用睡美人的超強睡眠力替帝國免費發電，一舉兩得。",
    shortTag: "副",
    role: "睡眠領域・前線小 BOSS 機",
    maxHp: 1620,
    maxSp: 0,
    move: 4,
    armor: 108,
    mechAccuracy: 84,
    mobility: 82,
    repairCost: 0,
    bounty: 4500,
    pilotStats: { melee: 150, shooting: 146, evasion: 136, accuracy: 144, defense: 134, skill: 144 },
    spirits: [],
    weapons: [
      { id: "spindle_lance", type: "melee", name: "詛咒紡錘穿刺槍", minRange: 1, maxRange: 1, power: 405, hitBonus: 12, critBonus: 18, quote: "被這根紡錘刺到，就乖乖睡上一百年吧！" },
      { id: "thorn_beam", type: "ranged", name: "翡翠荊棘魔導砲", minRange: 1, maxRange: 3, power: 375, hitBonus: 10, critBonus: 12, quote: "別想打擾我的夢境發電計畫，全部給我退下！" }
    ],
    defeatQuote: "哼……竟然敢弄壞我的紡錘機！奧蘿拉，有人吵你睡覺啦——！"
  },

  // ==================== 敵方勢力：壞皇后毒蘋果軍團（第 8～9 話核心） ====================
  apple_drone: {
    templateId: "apple_drone",
    codexId: "apple_drone",
    spriteId: "apple_drone",
    faction: "enemy",
    factionLabel: "黑童話帝國・壞皇后生技部",
    level: 7,
    mechName: "毒蘋果自走機 APPLE-BOT",
    pilotName: "毒蘋果 AI 兵",
    pilotBio: "壞皇后大量生產的自動巡邏毒果無人機，外表鮮紅可愛，靠近就會噴出酸蝕果汁雷射。",
    mechLore: "將過期毒蘋果結合低成本球型裝甲量產的浮游砲擊無人機。機動靈活且配有中程毒霧雷射，是封鎖七矮人礦坑與奇境茶會的主力雜兵。",
    pilotLore: "內建簡易行銷語音模組，每次發射飛彈前都會自動播放『買一顆送一顆，咬一口就睡著喔』的洗腦廣告。",
    shortTag: "果",
    role: "壞皇后專屬浮游射擊雜兵（中程干擾型）",
    maxHp: 1320,
    maxSp: 0,
    move: 4,
    armor: 88,
    mechAccuracy: 80,
    mobility: 74,
    repairCost: 0,
    bounty: 2400,
    pilotStats: { melee: 116, shooting: 146, evasion: 130, accuracy: 138, defense: 118, skill: 128 },
    spirits: [],
    weapons: [
      { id: "apple_ram", type: "melee", name: "鐵皮毒果撞擊", minRange: 1, maxRange: 1, power: 335, hitBonus: 8, critBonus: 6, quote: "嗶嗶——強制試吃免費毒蘋果！" },
      { id: "toxic_juice_beam", type: "ranged", name: "酸蝕果汁擴散雷射", minRange: 1, maxRange: 3, power: 390, hitBonus: 10, critBonus: 10, quote: "滴滴答答！高濃縮過期蘋果酸雷射發射！" }
    ],
    defeatQuote: "嗶——果核過熱……蘋果派烤焦了……！"
  },

  evilqueen: {
    templateId: "evilqueen",
    codexId: "evilqueen",
    spriteId: "evilqueen",
    faction: "enemy",
    factionLabel: "黑童話帝國・魔鏡審美委員會",
    isBoss: true,
    bossTier: "main",
    level: 9,
    mechName: "毒蘋果女皇號 POISON-QUEEN",
    pilotName: "壞皇后・米勒",
    pilotBio: "黑童話帝國四大天王之一！因嫉妒魔鏡說白雪公主比較受歡迎，率軍強佔七矮人礦場並壟斷水晶鏡原料。",
    mechLore: "胸口嵌有高能『劇毒蘋果核反應爐』與背後巨型暗黑魔鏡光環的帝國幹部重裝機甲。擅長超遠距離魔鏡光束齊射與毒果導彈覆蓋轟炸！",
    pilotLore: "每天早上都要問一次魔鏡自己是不是全大陸顏值第一。加入黑童話帝國的唯一條件就是『帝國保證幫她把白雪公主的礦場買下來改成私人化妝室』。",
    shortTag: "后",
    role: "帝國四天王級大 BOSS（遠程高火力壓制）",
    maxHp: 3200,
    maxSp: 0,
    move: 4,
    armor: 148,
    mechAccuracy: 94,
    mobility: 76,
    repairCost: 0,
    bounty: 11000,
    pilotStats: { melee: 138, shooting: 176, evasion: 144, accuracy: 168, defense: 158, skill: 164 },
    spirits: [],
    weapons: [
      { id: "queen_mirror_slash", type: "melee", name: "碎鏡荊棘鞭擊", minRange: 1, maxRange: 1, power: 465, hitBonus: 14, critBonus: 18, quote: "竟敢把我的鏡面裝甲弄髒，不可原諒！" },
      { id: "poison_apple_salvo", type: "ranged", name: "劇毒蘋果連發導彈", minRange: 1, maxRange: 4, power: 495, hitBonus: 14, critBonus: 20, quote: "魔鏡啊魔鏡，把眼前這群討厭的傢伙通通炸飛吧！" }
    ],
    defeatQuote: "不可能！！魔鏡明明說過這台女皇號是最無敵的……我先撤回帝國要塞補妝！"
  }
};

/**
 * 取得角色目前啟用的機體模板（小紅帽換乘二號機 RED-02 後自動切換基礎數值與新武裝，並完整繼承改造與駕駛員屬性！）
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
 * 依模板建立戰場上的機體實例（自動套用整備改造、武器改造、駕駛員成長與後繼機繼承）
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
        pilotStats: { ...tpl.pilotStats },
        upgrades: { hp: 0, armor: 0, accuracy: 0, mobility: 0, weapon: 0 }
      };

  const wBonus = eff.weaponBonus || 0;
  const rangeBonus = eff.weaponRangeBonus || 0;
  const finalBossTier = overrides.bossTier !== undefined ? overrides.bossTier : (tpl.bossTier || null);
  const finalIsBoss = overrides.isBoss !== undefined ? !!overrides.isBoss : (!!tpl.isBoss || !!finalBossTier);
  const finalShortTag = overrides.shortTag || (finalBossTier === "main" ? "王" : finalBossTier === "sub" ? "副" : tpl.shortTag);

  return {
    id: instanceId,
    templateId: tpl.templateId,
    codexId: tpl.codexId || tpl.templateId,
    spriteId: tpl.spriteId,
    faction: finalFaction,
    isBoss: finalIsBoss,
    bossTier: finalBossTier,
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
      // 25 格全改 BONUS「攻擊距離 +1」：原本射程上限為 1 格的武器（純近戰 1-1）不可增加射程！
      maxRange: (rangeBonus > 0 && w.maxRange > 1) ? (w.maxRange + rangeBonus) : w.maxRange
    })),
    defeatQuote: overrides.defeatQuote || tpl.defeatQuote,
    hasMoved: false,
    hasActed: false,
    buffs: {}
  };
};
