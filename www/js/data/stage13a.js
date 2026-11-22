/**
 * 第十三話 A（A 路線・森林＆雪山篇 III）：《白雪與七矮人的水晶礦坑（上篇）》
 * - 白雪公主上下篇之上篇！【白雪公主・史諾】強制現場參戰（過關後暫不入庫，留待第 14 話 A 下篇正式入隊！）。
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage13A = {
  id: "13A",
  stageNum: 13,
  route: "A",
  maxDeploy: 5,
  forcedUnits: ["redhood"],
  stageGuestUnits: ["snowwhite"],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:7,y:7},{x:7,y:12},{x:6,y:11},{x:8,y:11},{x:5,y:12},{x:9,y:12},{x:7,y:13}],
  title: "第 13 話 A：白雪與七矮人的水晶礦坑（上篇）",
  shortTitle: "第 13 話 A：水晶礦坑（上篇）",
  objectiveText: "勝利條件：保護白雪公主並擊退壞皇后先遣毒蘋果大軍（敗北：小紅帽或白雪公主被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "strawpig", "sleepingbeauty", "woodpig"],
  map: [
    ["F","F","P","P","P","B","R","R","R","B","P","P","P","F","F"],
    ["F","P","P","X","P","P","R","P","R","P","P","X","P","P","F"],
    ["P","P","P","P","P","R","R","P","R","R","P","P","P","P","P"],
    ["P","B","P","P","R","R","P","B","P","R","R","P","P","B","P"],
    ["P","P","P","R","R","P","P","P","P","P","R","R","P","P","P"],
    ["P","P","R","R","P","P","X","P","X","P","P","R","R","P","P"],
    ["P","F","R","P","P","B","P","P","P","B","P","P","R","F","P"],
    ["P","P","R","P","P","P","P","R","P","P","P","P","R","P","P"],
    ["P","P","R","R","P","P","R","R","R","P","P","R","R","P","P"],
    ["P","F","P","R","R","R","R","P","R","R","R","R","P","F","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["P","B","P","F","P","B","P","R","P","B","P","F","P","B","P"],
    ["F","P","P","P","P","P","R","R","R","P","P","P","P","P","F"],
    ["F","F","P","P","P","P","P","R","P","P","P","P","P","F","F"],
    ["F","F","F","P","P","F","P","P","P","F","P","P","F","F","F"]
  ],

  initialUnits: [
    { id: "u13a_snowwhite",  templateId: "snowwhite", x: 7, y: 7  },
    { id: "u13a_redhood",    templateId: "redhood",   x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u13a_brickpig",   templateId: "brickpig",  x: 6, y: 11 },
    { id: "u13a_woodpig",    templateId: "woodpig",   x: 8, y: 11 },
    { id: "u13a_apple_1", templateId: "apple_drone",     x: 5,  y: 4, customName: "毒蘋果無人機 A", overrides: { level: 9, maxHp: 4600 } },
    { id: "u13a_apple_5", templateId: "pillow_golem",    x: 4,  y: 8, customName: "礦場重甲枕頭兵 A", overrides: { level: 9, maxHp: 5600 } },
    { id: "u13a_apple_6", templateId: "wolf_demolisher", x: 10, y: 8, customName: "礦場攻堅砲狼 B", overrides: { level: 9, maxHp: 5100 } },
    { id: "u13a_apple_2", templateId: "apple_drone",     x: 9,  y: 4, customName: "毒蘋果無人機 B", overrides: { level: 9, maxHp: 4600 } },
    { id: "u13a_apple_3", templateId: "apple_drone",     x: 3,  y: 6, customName: "毒蘋果無人機 C", overrides: { level: 9, maxHp: 4600 } },
    { id: "u13a_apple_4", templateId: "apple_drone",     x: 11, y: 6, customName: "毒蘋果無人機 D", overrides: { level: 9, maxHp: 4600 } },
    { id: "u13a_clock_1", templateId: "clock_knight",    x: 7,  y: 3, customName: "皇后護衛發條兵", overrides: { level: 9, maxHp: 4800 } },
    {
      id: "u13a_boss_queen",
      templateId: "evilqueen",
      x: 7,
      y: 1,
      customName: "壞皇后・米勒（前線試探型）",
      overrides: { isBoss: true, bossTier: "main", level: 10, maxHp: 14800, armor: 162, bounty: 11500 }
    }
  ],

  reinforcements: [
    {
      id: "s13a_reinf_t2",
      trigger: "enemyPhaseStart",
      turn: 2,
      faction: "enemy",
      units: [
        { id: "u13a_r1", templateId: "apple_drone", x: 0,  y: 3, customName: "增援毒蘋果機 A", overrides: { level: 9, maxHp: 4700 } },
        { id: "u13a_r2", templateId: "apple_drone", x: 14, y: 3, customName: "增援毒蘋果機 B", overrides: { level: 9, maxHp: 4700 } }
      ],
      dialogue: [
        {
          speaker: "壞皇后・米勒",
          faction: "enemy",
          side: "right",
          sprite: "evilqueen",
          text: "哼！你們竟然敢刮花我完美的魔鏡塗裝？備用毒蘋果無人機隊，從礦坑兩翼包抄上去！"
        },
        {
          speaker: "白雪公主・史諾",
          faction: "player",
          side: "left",
          sprite: "snowwhite",
          text: "兩側高地出現新的無人機反應！我的『魔鏡折射光束槍』射程很長，會在中距離幫大家點射！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u13a_boss_queen: [
      {
        speaker: "壞皇后・米勒",
        faction: "enemy",
        side: "right",
        sprite: "evilqueen",
        text: "可惡！！別以為這樣就能守住礦坑——我已經派特種部隊繞進礦脈深處搶七矮人的【核心魔鏡晶石】了！有本事就追進深層水晶坑來啊！！"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s13a_snow_vs_queen",
      label: "白雪公主 vs 壞皇后（礦坑宿敵對決！）",
      unitA: "snowwhite",
      unitB: "evilqueen",
      dialogue: [
        {
          speaker: "壞皇后・米勒",
          faction: "enemy",
          side: "right",
          sprite: "evilqueen",
          text: "白雪！每次問魔鏡全大陸誰最受歡迎，螢幕都跳出你跟七矮人礦業的年度財報！今天我就要連礦坑帶機甲一起沒收！"
        },
        {
          speaker: "白雪公主・史諾",
          faction: "player",
          side: "left",
          sprite: "snowwhite",
          text: "皇后陛下，亂丟過期毒蘋果已經嚴重違反礦區環評法，請吃我一記水晶稜鏡光束！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 A 路線・北方七矮人水晶礦坑外圍（白雪篇・上）",
      clearPortraits: true,
      speaker: "白雪公主・史諾",
      faction: "player",
      side: "left",
      sprite: "snowwhite",
      text: "七位矮人工程師快進防空坑道避難！壞皇后的毒蘋果無人機大軍又來強拆礦脈了，由我開著『魔鏡白雪號』擋在前面！"
    },
    {
      speaker: "壞皇后・米勒",
      faction: "enemy",
      side: "right",
      sprite: "evilqueen",
      text: "呵呵呵，白雪，只要把高純度水晶礦脈搶到手，帝國核心的最終護盾就能完工了！毒蘋果軍團全軍壓上！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "白雪公主，我們剛幫三隻小豬解決欠債就火速趕來了！紅帽二號機與格林義勇隊立刻投入支援！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🅰️ A 路線第 13 話開戰！【白雪公主（魔鏡白雪號）】強制協同作戰（上下篇完結後於第 14 話 A 正式加入格納庫）！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 水晶礦坑入口（外圍毒蘋果部隊擊退後）",
      clearPortraits: true,
      speaker: "白雪公主・史諾",
      faction: "player",
      side: "left",
      sprite: "snowwhite",
      text: "不好！剛才壞皇后居然是佯攻，她帶人衝進最深處的【七矮人水晶主礦脈】了——如果不把核心魔鏡晶石奪回來，七位矮人跟整座雪山都會被毒蘋果反應爐汙染！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "沒問題，我們陪你一路殺進主礦脈，徹底粉碎壞皇后的陰謀！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 13A CLEAR！外圍防線守住了，緊接著深入水晶主礦脈迎戰第 14 話 A《魔鏡女皇的最終反撲（白雪篇・下）》！"
    }
  ]
};

window.SFTW.Stages["13A"] = window.SFTW.Stage13A;
window.SFTW.Stages[13] = window.SFTW.Stage13A;
