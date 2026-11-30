/**
 * 第二十二話（最終章 II）：《皇城內門！帝國三幹部總決戰》
 * - 最終五連戰第二關！我方自選 10 台出擊！
 * - 敵軍 17 台（初始 12＋增援 5），【邪惡繼母＋壞皇后＋黑魔女】三大女幹部聯手死守皇城內門！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage22 = {
  id: 22,
  maxDeploy: 10,
  forcedUnits: ["redhood"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [
    {x:7,y:12},{x:6,y:12},{x:8,y:12},{x:5,y:12},{x:9,y:12},
    {x:7,y:13},{x:6,y:13},{x:8,y:13},{x:5,y:13},{x:9,y:13}
  ],
  title: "第 22 話：皇城內門！帝國三幹部總決戰",
  shortTitle: "第 22 話：皇城內門・三幹部",
  objectiveText: "勝利條件：擊潰邪惡繼母、壞皇后、黑魔女三大幹部與 17 機內門守軍（敗北：小紅帽被擊墜或全滅）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite", "alice", "mermaid", "hansel"],
  map: [
    ["X","P","B","P","P","R","R","B","R","R","P","P","B","P","X"],
    ["P","P","R","R","R","R","P","R","P","R","R","R","R","P","P"],
    ["P","B","R","P","P","P","P","R","P","P","P","P","R","B","P"],
    ["P","P","R","P","X","B","R","R","R","B","X","P","R","P","P"],
    ["P","P","R","P","P","P","R","P","R","P","P","P","R","P","P"],
    ["P","P","R","R","R","R","R","B","R","R","R","R","R","P","P"],
    ["P","B","P","P","R","P","P","R","P","P","R","P","P","B","P"],
    ["P","P","P","X","R","P","B","R","B","P","R","X","P","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["P","F","R","P","P","P","P","R","P","P","P","P","R","F","P"],
    ["P","P","R","P","B","P","P","R","P","P","B","P","R","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["X","P","P","F","P","P","P","P","P","P","P","F","P","P","X"]
  ],

  initialUnits: [
    { id: "u22_redhood",        templateId: "redhood",        x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u22_cinderella",     templateId: "cinderella",     x: 6, y: 12 },
    { id: "u22_snowwhite",      templateId: "snowwhite",      x: 8, y: 12 },
    { id: "u22_sleepingbeauty", templateId: "sleepingbeauty", x: 5, y: 12 },
    { id: "u22_alice",          templateId: "alice",          x: 9, y: 12 },
    { id: "u22_mermaid",        templateId: "mermaid",        x: 7, y: 13 },
    { id: "u22_pinocchio",      templateId: "pinocchio",      x: 6, y: 13 },
    { id: "u22_hansel",         templateId: "hansel",         x: 8, y: 13 },
    { id: "u22_brickpig",       templateId: "brickpig",       x: 5, y: 13 },
    { id: "u22_lion",           templateId: "lion",           x: 9, y: 13 },
    // 敵軍初始 12 台（含三大女幹部最終型！）
    { id: "u22_e1", templateId: "clock_knight",    x: 4,  y: 7, customName: "內門親衛發條兵 A", overrides: { level: 19, maxHp: 16000,  armor: 238, mobility: 112, weaponPowerMult: 1.56, pilotStatMult: 1.54 } },
    { id: "u22_e2", templateId: "clock_knight",    x: 10, y: 7, customName: "內門親衛發條兵 B", overrides: { level: 19, maxHp: 16000,  armor: 238, mobility: 112, weaponPowerMult: 1.56, pilotStatMult: 1.54 } },
    { id: "u22_e3", templateId: "wolf_demolisher", x: 2,  y: 6, customName: "皇城砲台狼 A",     overrides: { level: 19, maxHp: 16300, armor: 240, mobility: 104, weaponPowerMult: 1.56, pilotStatMult: 1.54 } },
    { id: "u22_e4", templateId: "wolf_demolisher", x: 12, y: 6, customName: "皇城砲台狼 B",     overrides: { level: 19, maxHp: 16300, armor: 240, mobility: 104, weaponPowerMult: 1.56, pilotStatMult: 1.54 } },
    { id: "u22_e5", templateId: "pillow_golem",    x: 6,  y: 5, customName: "夢魘禁衛重盾 A",   overrides: { level: 19, maxHp: 18900, armor: 258, mobility: 96,  weaponPowerMult: 1.56, pilotStatMult: 1.54 } },
    { id: "u22_e6", templateId: "pillow_golem",    x: 8,  y: 5, customName: "夢魘禁衛重盾 B",   overrides: { level: 19, maxHp: 18900, armor: 258, mobility: 96,  weaponPowerMult: 1.56, pilotStatMult: 1.54 } },
    { id: "u22_e7", templateId: "apple_drone",     x: 3,  y: 3, customName: "魔鏡親衛蘋果機 A", overrides: { level: 19, maxHp: 15300,  armor: 224, mobility: 124, weaponPowerMult: 1.56, pilotStatMult: 1.54 } },
    { id: "u22_e8", templateId: "apple_drone",     x: 11, y: 3, customName: "魔鏡親衛蘋果機 B", overrides: { level: 19, maxHp: 15300,  armor: 224, mobility: 124, weaponPowerMult: 1.56, pilotStatMult: 1.54 } },
    { id: "u22_e9", templateId: "clock_knight",    x: 7,  y: 3, customName: "皇城中央禁衛長",   overrides: { level: 19, maxHp: 16900, armor: 242, mobility: 114, weaponPowerMult: 1.56, pilotStatMult: 1.54 } },
    {
      id: "u22_boss_step",
      templateId: "stepmother_boss",
      x: 2,
      y: 1,
      customName: "邪惡繼母・特蕾梅（最終清算型）",
      overrides: { isBoss: true, bossTier: "main", level: 19, maxHp: 41500, armor: 252, mobility: 104, bounty: 22000, weaponPowerMult: 1.55, pilotStatMult: 1.52 }
    },
    {
      id: "u22_boss_queen",
      templateId: "evilqueen",
      x: 7,
      y: 1,
      customName: "壞皇后・米勒（真・魔鏡女皇）",
      overrides: { isBoss: true, bossTier: "main", level: 19, maxHp: 48000, armor: 262, mobility: 110, bounty: 28000, weaponPowerMult: 1.55, pilotStatMult: 1.52 }
    },
    {
      id: "u22_boss_witch",
      templateId: "witch_subboss",
      x: 12,
      y: 1,
      customName: "黑魔女・梅菲絲（終焉荊棘型）",
      overrides: { isBoss: true, bossTier: "main", level: 19, maxHp: 43000, armor: 254, mobility: 112, bounty: 24000, weaponPowerMult: 1.55, pilotStatMult: 1.52 }
    }
  ],

  reinforcements: [
    {
      id: "s22_reinf_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u22_r1", templateId: "clock_knight",    x: 0,  y: 5, customName: "內門增援騎士 A", overrides: { level: 19, maxHp: 16300, armor: 238, weaponPowerMult: 1.56, pilotStatMult: 1.54 } },
        { id: "u22_r2", templateId: "clock_knight",    x: 14, y: 5, customName: "內門增援騎士 B", overrides: { level: 19, maxHp: 16300, armor: 238, weaponPowerMult: 1.56, pilotStatMult: 1.54 } },
        { id: "u22_r3", templateId: "apple_drone",     x: 0,  y: 2, customName: "毒蘋果精銳機 C", overrides: { level: 19, maxHp: 15600,  armor: 226, mobility: 124, weaponPowerMult: 1.56, pilotStatMult: 1.54 } },
        { id: "u22_r4", templateId: "apple_drone",     x: 14, y: 2, customName: "毒蘋果精銳機 D", overrides: { level: 19, maxHp: 15600,  armor: 226, mobility: 124, weaponPowerMult: 1.56, pilotStatMult: 1.54 } },
        { id: "u22_r5", templateId: "wolf_demolisher", x: 7,  y: 0, customName: "皇城砲擊衛隊長", overrides: { level: 19, maxHp: 17600, armor: 244, weaponPowerMult: 1.56, pilotStatMult: 1.54 } }
      ],
      dialogue: [
        {
          speaker: "壞皇后・米勒",
          faction: "enemy",
          side: "right",
          sprite: "evilqueen",
          text: "特蕾梅、梅菲絲，別再搶鏡了！內門最後一批親衛隊全軍出動，絕不能讓他們踏進王座廳一步！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "哼，還不是你平常把軍費全拿去買鏡面拋光蠟！管他的，通通給我上！！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u22_boss_step: [
      {
        speaker: "邪惡繼母・特蕾梅",
        faction: "enemy",
        side: "right",
        sprite: "stepmother_boss",
        text: "不可能！！我的終極催債號竟被辛德瑞拉一腳踢成廢鐵……壞皇后你自己撐著吧，老娘先撤了！"
      }
    ],
    u22_boss_witch: [
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "可惡……連終焉荊棘全開都擋不住這群童話怪物嗎？！撤退、全線撤退！"
      }
    ],
    u22_boss_queen: [
      {
        speaker: "壞皇后・米勒",
        faction: "enemy",
        side: "right",
        sprite: "evilqueen",
        text: "呀啊啊——我的真・魔鏡女皇號！！你們兩個別丟下我先跑啊！！等著吧，前面王座廳裡還有大野狼跟那個恐怖老奶奶在等你們呢！！"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s22_cindy_vs_step",
      label: "灰姑娘 vs 邪惡繼母（午夜總清算！）",
      unitA: "cinderella",
      unitB: "stepmother_boss",
      dialogue: [
        {
          speaker: "灰姑娘・辛德瑞拉",
          faction: "player",
          side: "left",
          sprite: "cinderella",
          text: "繼母，從今以後再也沒有午夜門禁跟無薪加班了——這記高跟光束斬送給你當離職通知書！"
        },
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "反了反了！居然敢對長輩發射光束，給我乖乖回去掃地！！"
        }
      ]
    },
    {
      id: "s22_snow_vs_queen",
      label: "白雪公主 vs 壞皇后（魔鏡終極決戰！）",
      unitA: "snowwhite",
      unitB: "evilqueen",
      dialogue: [
        {
          speaker: "白雪公主・史諾",
          faction: "player",
          side: "left",
          sprite: "snowwhite",
          text: "壞皇后，靠嫉妒跟毒蘋果堆出來的力量到此為止了！見識極光菱鏡的真正光芒！"
        },
        {
          speaker: "壞皇后・米勒",
          faction: "enemy",
          side: "right",
          sprite: "evilqueen",
          text: "閉嘴！！全童話大陸最強最美的一定是我壞皇后！！"
        }
      ]
    },
    {
      id: "s22_sleep_vs_witch",
      label: "睡美人 vs 黑魔女（電費連本帶利！）",
      unitA: "sleepingbeauty",
      unitB: "witch_subboss",
      dialogue: [
        {
          speaker: "睡美人・奧蘿拉",
          faction: "player",
          side: "left",
          sprite: "sleepingbeauty",
          text: "黑魔女，偷接電表加催眠洗腦的帳今天徹底結清——吃我十億噸枕頭星爆！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "不要拿那張飛天床墊砸過來啊啊啊！！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 黑童話帝國・皇城內門廣場",
      clearPortraits: true,
      speaker: "壞皇后・米勒",
      faction: "enemy",
      side: "right",
      sprite: "evilqueen",
      text: "終於來了嗎，格林義勇隊！這次我們帝國三大女幹部聯手坐鎮皇城內門，絕不會再讓你們前進半步！"
    },
    {
      speaker: "邪惡繼母・特蕾梅",
      faction: "enemy",
      side: "right",
      sprite: "stepmother_boss",
      text: "哼，別以為打贏海賊船長就很了不起，皇城內門的親衛軍全是最高規格的強化機甲！"
    },
    {
      speaker: "黑魔女・梅菲絲",
      faction: "enemy",
      side: "right",
      sprite: "witch_subboss",
      text: "為了保住我們的年終獎金——不，為了帝國榮耀，全軍展開終焉荊棘陣！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "三名宿敵一次排開，正好一戰解決！十機聯軍全體出擊，把皇城內門徹底轟開！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🔥 最終章五連戰第 2 戰！帝國三大女幹部同時鎮守皇城內門，請善用地形與精神力集中火力各個擊破！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 皇城內門大廳（三幹部潰敗後）",
      clearPortraits: true,
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "呼……邪惡繼母、壞皇后、黑魔女總算全被打跑了！內門能量鎖也全部解除了！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "前面那扇巨大的狼首黑鐵門就是【帝國王座廳】了……我感應到一股從最初那座森林開始就超熟悉的壓迫感。"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "是大野狼・沃爾夫！那傢伙肯定在王座廳裡等著跟我們做最後了斷呢！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 22 CLEAR！皇城內門洞開！整備後殺入第 23 話《帝國王座廳！宿命的黑核狼皇》！"
    }
  ]
};

window.SFTW.Stages[22] = window.SFTW.Stage22;
