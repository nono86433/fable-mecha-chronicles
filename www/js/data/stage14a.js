/**
 * 第十四話 A（A 路線・森林＆雪山篇 IV 完結＆合流！）：《魔鏡女皇的最終反撲（白雪篇・下）》
 * - 白雪公主強制參戰，徹底解決白雪公主與壞皇后礦坑大戰，過關後【白雪公主】正式加入格納庫！
 * - 過關劇情：與走 B 路線（深海海峽＆奇境茶會）的夥伴【人魚公主・艾莉兒】與【愛麗絲】盛大會師合流，
 *   雙方分享 A 線（三隻小豬還債＋白雪礦坑）與 B 線（深海護盾＋奇境茶會）的經歷，並於第 15 話回到主線！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage14A = {
  id: "14A",
  stageNum: 14,
  route: "A",
  maxDeploy: 5,
  forcedUnits: ["redhood"],
  stageGuestUnits: ["snowwhite"],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:7,y:8},{x:7,y:12},{x:6,y:12},{x:8,y:12},{x:5,y:12},{x:9,y:12},{x:7,y:13}],
  title: "第 14 話 A：魔鏡女皇的最終反撲（白雪篇・下）",
  shortTitle: "第 14 話 A：魔鏡女皇反撲（合流）",
  objectiveText: "勝利條件：保護白雪公主並徹底擊潰壞皇后與黑魔女礦脈奪取聯軍（敗北：小紅帽或白雪公主被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "strawpig", "sleepingbeauty", "woodpig"],
  map: [
    ["X","P","P","B","P","R","R","B","R","R","P","B","P","P","X"],
    ["P","P","P","R","R","R","P","R","P","R","R","R","P","P","P"],
    ["P","B","R","R","P","P","P","R","P","P","P","R","R","B","P"],
    ["P","P","R","P","X","B","R","R","R","B","X","P","R","P","P"],
    ["P","P","R","P","P","P","R","P","R","P","P","P","R","P","P"],
    ["P","P","R","R","R","R","R","B","R","R","R","R","R","P","P"],
    ["P","B","P","P","R","P","P","R","P","P","R","P","P","B","P"],
    ["P","P","P","P","R","P","B","R","B","P","R","P","P","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["P","F","R","P","P","P","P","R","P","P","P","P","R","F","P"],
    ["P","P","R","P","B","P","P","R","P","P","B","P","R","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["F","P","P","P","P","P","P","P","P","P","P","P","P","P","F"],
    ["F","F","P","P","P","P","P","P","P","P","P","P","P","F","F"],
    ["F","F","F","P","P","F","P","P","P","F","P","P","F","F","F"]
  ],

  initialUnits: [
    { id: "u14a_snowwhite", templateId: "snowwhite", x: 7, y: 8 },
    { id: "u14a_redhood",   templateId: "redhood",   x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u14a_brickpig",  templateId: "brickpig",  x: 6, y: 12 },
    { id: "u14a_woodpig",   templateId: "woodpig",   x: 8, y: 12 },
    { id: "u14a_e1", templateId: "apple_drone",     x: 4,  y: 6, customName: "礦脈強襲毒蘋果 A", overrides: { level: 10, maxHp: 5800, armor: 140 } },
    { id: "u14a_e2", templateId: "apple_drone",     x: 10, y: 6, customName: "礦脈強襲毒蘋果 B", overrides: { level: 10, maxHp: 5800, armor: 140 } },
    { id: "u14a_e3", templateId: "wolf_demolisher", x: 5,  y: 5, customName: "晶石掠奪砲狼 A",   overrides: { level: 10, maxHp: 6200, armor: 146 } },
    { id: "u14a_e4", templateId: "wolf_demolisher", x: 9,  y: 5, customName: "晶石掠奪砲狼 B",   overrides: { level: 10, maxHp: 6200, armor: 146 } },
    { id: "u14a_e5", templateId: "pillow_golem",    x: 6,  y: 3, customName: "魔鏡近衛重盾 A",   overrides: { level: 10, maxHp: 6900, armor: 158 } },
    { id: "u14a_e6", templateId: "pillow_golem",    x: 8,  y: 3, customName: "魔鏡近衛重盾 B",   overrides: { level: 10, maxHp: 6900, armor: 158 } },
    { id: "u14a_e7", templateId: "clock_knight",    x: 7,  y: 4, customName: "坑道封鎖發條兵",   overrides: { level: 10, maxHp: 6000, armor: 144 } },
    {
      id: "u14a_sub_witch",
      templateId: "witch_subboss",
      x: 4,
      y: 1,
      customName: "黑魔女・梅菲絲（晶石提取指揮）",
      overrides: { isBoss: true, bossTier: "sub", level: 10, maxHp: 14000, armor: 160, bounty: 8800 }
    },
    {
      id: "u14a_boss_queen",
      templateId: "evilqueen",
      x: 10,
      y: 1,
      customName: "壞皇后・米勒（強化魔鏡女皇）",
      overrides: { isBoss: true, bossTier: "main", level: 11, maxHp: 20500, armor: 182, bounty: 15500 }
    }
  ],

  reinforcements: [
    {
      id: "s14a_reinf_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u14a_r1", templateId: "apple_drone",     x: 1,  y: 4, customName: "精銳毒蘋果無人機 C", overrides: { level: 10, maxHp: 5900 } },
        { id: "u14a_r2", templateId: "apple_drone",     x: 13, y: 4, customName: "精銳毒蘋果無人機 D", overrides: { level: 10, maxHp: 5900 } },
        { id: "u14a_r3", templateId: "wolf_demolisher", x: 7,  y: 0, customName: "帝國重裝支援砲狼",   overrides: { level: 10, maxHp: 6400 } }
      ],
      dialogue: [
        {
          speaker: "壞皇后・米勒",
          faction: "enemy",
          side: "right",
          sprite: "evilqueen",
          text: "支援部隊到了！趁白雪還在保護七矮人礦脈，從兩側一起把他們壓扁！"
        },
        {
          speaker: "白雪公主・史諾",
          faction: "player",
          side: "left",
          sprite: "snowwhite",
          text: "小紅帽，這次我絕不退讓！讓我親手結束壞皇后對水晶礦脈的糾纏！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u14a_sub_witch: [
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "嘖……連水晶礦脈都要失守了！皇后，我先撤回高空雷雲天柱準備第二防線！"
      }
    ],
    u14a_boss_queen: [
      {
        speaker: "壞皇后・米勒",
        faction: "enemy",
        side: "right",
        sprite: "evilqueen",
        text: "氣死我了！！魔鏡居然又碎了一次……等著吧！我問魔鏡『帝國最終要塞裡誰最強』時，鏡子竟照出一位繫著圍裙熬紅豆湯的神秘老奶奶——不管怎樣，帝國核心絕對有你們過不去的終極大頭目！！"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s14a_snow_vs_queen_final",
      label: "白雪公主 vs 壞皇后（水晶礦坑完結戰！）",
      unitA: "snowwhite",
      unitB: "evilqueen",
      dialogue: [
        {
          speaker: "白雪公主・史諾",
          faction: "player",
          side: "left",
          sprite: "snowwhite",
          text: "皇后陛下，這座礦坑跟七矮人們絕不是你的私產！今天就在這裡把魔鏡的惡夢徹底畫下句點！"
        },
        {
          speaker: "壞皇后・米勒",
          faction: "enemy",
          side: "right",
          sprite: "evilqueen",
          text: "少教訓本皇后！強化魔鏡女皇號全彈發射，給我化成水晶碎屑吧！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 A 路線・七矮人主水晶礦脈核心（白雪篇・下）",
      clearPortraits: true,
      speaker: "壞皇后・米勒",
      faction: "enemy",
      side: "right",
      sprite: "evilqueen",
      text: "呵呵呵，動作還真慢啊白雪！我已經叫黑魔女架好晶石抽離陣了——只要把這批核心魔鏡晶石裝上女皇號，全大陸就再也沒有對手能贏過我！"
    },
    {
      speaker: "白雪公主・史諾",
      faction: "player",
      side: "left",
      sprite: "snowwhite",
      text: "絕不讓你得逞！七矮人們世代守護的水晶礦脈，就由我與格林義勇隊一起守到最後！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "只要在這裡徹底擊潰壞皇后與黑魔女，白雪公主的後顧之憂就全部解除了！全軍突擊！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🅰️ A 路線最終戰（第 14 話 A）！擊敗壞皇后與黑魔女後，【白雪公主】正式入隊並將與 B 路線夥伴大會師！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 翡翠平原前線基地（A／B 雙路線盛大會師合流！）",
      clearPortraits: true,
      speaker: "白雪公主・史諾",
      faction: "player",
      side: "left",
      sprite: "snowwhite",
      text: "呼……核心晶石全部平安保住，七矮人們也恢復正常開採了！從今天起，我【白雪公主・史諾】與魔鏡白雪號正式加入格林聯軍，跟大家並肩作戰到底！"
    },
    {
      speaker: "稻草人・史凱爾",
      faction: "player",
      side: "right",
      sprite: "scarecrow",
      text: "小紅帽、大家！我們奧茲三人組從東南邊趕回來會師啦——還順手帶了兩位超強的新夥伴喔！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "稻草人、錫鐵人、里昂！你們都平安無事太好了！欸——你們身後這兩位氣質超特別的新夥伴是誰呀？南邊那邊後來發生什麼事了？"
    },
    {
      speaker: "膽小獅・里昂",
      faction: "player",
      side: "right",
      sprite: "lion",
      text: "哈哈，聽我慢慢說！我們分兵殺去東南糖霜海峽時，正巧撞見『深海海巫』拿著嗓音賣身契逼人魚公主簽約，我們三兄弟二話不說直接幫她把海底護盾跟海巫艦隊砸個稀巴爛！"
    },
    {
      speaker: "人魚公主・艾莉兒",
      faction: "player",
      side: "right",
      sprite: "mermaid",
      text: "初次見面，我是【人魚公主・艾莉兒】！多虧奧茲三人組仗義相助才解開海峽封鎖。皮諾丘，聽說你也是隊上的王牌修理師，今後就由我們組成雙人修理搭檔吧！"
    },
    {
      speaker: "錫鐵人・汀曼",
      faction: "player",
      side: "right",
      sprite: "tinman",
      text: "之後我們又追蹤壞皇后的餘黨衝進西境奇境茶會，跟這位機動力快到雷達抓不到的【愛麗絲】聯手，從懷錶迷宮裡搶回了時間核心！"
    },
    {
      speaker: "愛麗絲・汪德蘭",
      faction: "player",
      side: "right",
      sprite: "alice",
      text: "嗨嗨！我是【愛麗絲・汪德蘭】，總算保住了我的三點鐘下午茶！對了小紅帽，我看豬三弟旁邊多了位拿大斧頭的二哥，還有白雪公主也在，你們北邊這四戰一定也超精采吧？"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "對啊！我們在紅檜深山找回失蹤的豬二哥、陪三隻小豬把高利貸借據燒成灰，又幫白雪守住了七矮人水晶礦坑！兩支分隊全員會師——下一站全軍合一，直衝高空【雷雲巨人天柱】！！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 14A CLEAR！A／B 雙路線正式合流！奧茲三人組歸隊，【白雪公主】正式入隊，B 線新夥伴【人魚公主】【愛麗絲】同步登錄格納庫！整備後進入主線第 15 話！"
    }
  ]
};

window.SFTW.Stages["14A"] = window.SFTW.Stage14A;
window.SFTW.Stages[14] = window.SFTW.Stage14A;
