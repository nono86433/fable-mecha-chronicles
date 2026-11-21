/**
 * 第十一話 A（A 路線・森林＆雪山篇 I）：《失蹤的木工大師！千年原木要塞》
 * - A 路線起點！找到失蹤的【豬二哥・伍迪（千年原木重裝機 TIMBER-REX）】，過關後豬二哥正式入隊！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage11A = {
  id: "11A",
  stageNum: 11,
  route: "A",
  title: "第 11 話 A：失蹤的木工大師！千年原木要塞",
  shortTitle: "第 11 話 A：千年原木要塞（豬二哥）",
  objectiveText: "勝利條件：掩護豬二哥擊退帝國伐木軍團（敗北：小紅帽或豬二哥被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  maxDeploy: 6,
  forcedUnits: ["redhood", "brickpig"],
  stageGuestUnits: ["woodpig"],
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "strawpig", "sleepingbeauty"],
  allySpawnSlots: [
    { x: 7, y: 7 }, { x: 2, y: 12 }, { x: 3, y: 11 }, { x: 4, y: 11 }, { x: 1, y: 12 }, { x: 2, y: 13 }, { x: 4, y: 12 }
  ],
  unitOverrides: {
    redhood: { forceTemplateKey: "redhood_mk2" }
  },
  map: [
    ["F","F","F","P","P","R","R","R","P","P","F","F","F","F","F"],
    ["F","F","P","P","F","R","P","R","P","F","P","P","F","F","F"],
    ["F","P","P","B","P","R","P","R","P","B","P","P","P","F","F"],
    ["P","P","F","P","R","R","P","R","R","P","P","F","P","P","F"],
    ["P","P","P","R","R","P","X","P","R","R","P","P","P","P","P"],
    ["P","F","R","R","P","P","B","B","P","R","R","F","P","P","P"],
    ["P","P","R","P","P","B","P","P","B","P","R","P","P","F","P"],
    ["P","P","R","P","F","P","P","B","P","P","R","P","P","P","P"],
    ["P","P","R","R","P","P","R","R","R","P","R","R","P","P","P"],
    ["P","F","P","R","R","R","R","P","R","R","R","P","F","P","P"],
    ["P","P","P","P","P","R","P","X","P","R","P","P","P","P","F"],
    ["P","P","R","R","R","R","P","F","P","R","R","P","P","F","F"],
    ["F","P","R","P","P","P","P","P","P","P","P","P","F","F","F"],
    ["F","P","P","P","F","P","P","P","P","F","P","F","F","F","F"],
    ["F","F","P","P","P","P","F","P","P","P","F","F","F","F","F"]
  ],

  initialUnits: [
    { id: "u11a_woodpig",  templateId: "woodpig",  x: 7, y: 7  },
    { id: "u11a_redhood",  templateId: "redhood",  x: 2, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u11a_brickpig", templateId: "brickpig", x: 3, y: 11 },
    { id: "u11a_strawpig", templateId: "strawpig", x: 4, y: 11 },
    { id: "u11a_w1", templateId: "wolf_demolisher", x: 4,  y: 5,  customName: "帝國伐木砲狼 A", overrides: { level: 8, maxHp: 4600 } },
    { id: "u11a_w2", templateId: "wolf_demolisher", x: 10, y: 5,  customName: "帝國伐木砲狼 B", overrides: { level: 8, maxHp: 4600 } },
    { id: "u11a_w3", templateId: "wolf_demolisher", x: 11, y: 8,  customName: "帝國伐木砲狼 C", overrides: { level: 8, maxHp: 4600 } },
    { id: "u11a_c1", templateId: "clock_knight",    x: 6,  y: 3,  customName: "木材查封發條兵 A", overrides: { level: 8, maxHp: 4400 } },
    { id: "u11a_c2", templateId: "clock_knight",    x: 8,  y: 3,  customName: "木材查封發條兵 B", overrides: { level: 8, maxHp: 4400 } },
    { id: "u11a_p1", templateId: "pillow_golem",    x: 3,  y: 7,  customName: "開道防禦枕頭兵 A", overrides: { level: 8, maxHp: 5200 } },
    { id: "u11a_p2", templateId: "pillow_golem",    x: 11, y: 6,  customName: "開道防禦枕頭兵 B", overrides: { level: 8, maxHp: 5200 } },
    {
      id: "u11a_subboss_wolf",
      templateId: "wolf_boss_s2",
      x: 5,
      y: 1,
      customName: "大野狼・沃爾夫（伐木復仇型）",
      overrides: { isBoss: true, bossTier: "sub", level: 9, maxHp: 11200, armor: 148, bounty: 9000 }
    },
    {
      id: "u11a_mainboss_step",
      templateId: "stepmother_boss",
      x: 9,
      y: 1,
      customName: "邪惡繼母・特蕾梅（林地收購官）",
      overrides: { isBoss: true, bossTier: "main", level: 9, maxHp: 13200, armor: 152, bounty: 11500 }
    }
  ],

  reinforcements: [
    {
      id: "s11a_reinf_t2",
      trigger: "enemyPhaseStart",
      turn: 2,
      faction: "enemy",
      units: [
        { id: "u11a_r1", templateId: "wolf_demolisher", x: 0,  y: 4, customName: "深山包圍砲狼 A", overrides: { level: 8, maxHp: 4600 } },
        { id: "u11a_r2", templateId: "clock_knight",    x: 14, y: 4, customName: "深山包圍發條兵 B", overrides: { level: 8, maxHp: 4400 } },
        { id: "u11a_r3", templateId: "wolf_grunt",      x: 7,  y: 0, customName: "伐木先鋒狼兵 C", overrides: { level: 8, maxHp: 4000 } }
      ],
      dialogue: [
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "哼，這片千年紅檜林地可是帝國指定要拿來徵收抵債的——增援部隊從東西兩側包圍，把那群小豬一網打盡！"
        },
        {
          speaker: "豬二哥・伍迪",
          faction: "player",
          side: "left",
          sprite: "woodpig",
          text: "別想動我的紅檜工坊！大哥、三弟，讓這群外行人見識一下三隻小豬的建築魂！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u11a_subboss_wolf: [
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "什麼鬼啊！！我以前的十七級颱風砲一口氣就能吹飛木屋，怎麼撞上這台千年紅檜機反而震掉我兩顆門牙？！先撤去地產拍賣場重整！"
      }
    ],
    u11a_mainboss_step: [
      {
        speaker: "邪惡繼母・特蕾梅",
        faction: "enemy",
        side: "right",
        sprite: "stepmother_boss",
        text: "可惡……三隻小豬居然湊齊了！不過別高興太早，豬大哥當初簽下的【三兄弟連帶房貸借據】正本還在帝國催債總部金庫裡呢，有種就追過來拿啊！"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s11a_woodpig_vs_wolf",
      label: "豬二哥 vs 大野狼（千年紅檜雪恥！）",
      unitA: "woodpig",
      unitB: "wolf_boss_s2",
      dialogue: [
        {
          speaker: "豬二哥・伍迪",
          faction: "player",
          side: "left",
          sprite: "woodpig",
          text: "大野狼！還記得你之前把我的木屋吹成牙籤嗎？我在深山苦修耐震木結構學，現在這台『千年原木重裝機』連颱風眼都吹不動！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "胡說！木頭就是木頭，再粗還不是一樣會被吹上天——欸等等，你手上那根紅檜撞角也太粗了吧？！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 A 路線・紅檜深山｜失蹤二哥的祕密木工要塞",
      clearPortraits: true,
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "大家快看前面那台會走路的巨大紅檜原木屋！那個招牌榫卯工藝，絕對是我們失蹤已久的二哥『伍迪』！！"
    },
    {
      speaker: "豬二哥・伍迪",
      faction: "player",
      side: "left",
      sprite: "woodpig",
      text: "大哥？！三弟？！你們竟然一路找到紅檜深山來了！自從木屋被大野狼吹爆後，我閉關苦修現代抗震木工，總算造出這台『千年原木重裝機 TIMBER-REX』！"
    },
    {
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "哼，居然在這裡撞見最後一隻小豬！繼母大人，把這片紅檜林跟這群傢伙一起包起來！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "A 路線第一戰——先把帝國伐木隊趕出深山，讓三隻小豬徹底重逢！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🅰️ A 路線第 11 話開戰！【豬二哥・伍迪（千年原木重裝機）】現場參戰，過關後正式入隊！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 紅檜深山工坊（三隻小豬重逢！）",
      clearPortraits: true,
      speaker: "豬二哥・伍迪",
      faction: "player",
      side: "left",
      sprite: "woodpig",
      text: "哈哈哈！三兄弟聯手把大野狼揍飛的感覺太痛快啦！以後我跟千年原木機就正式加入聯軍！"
    },
    {
      speaker: "豬大哥・斯特羅",
      faction: "player",
      side: "left",
      sprite: "strawpig",
      text: "可是二哥、三弟……剛才繼母說我以前被騙簽的【連帶高利貸借據正本】還在山下的帝國催債金庫裡，不把那張黑心合約燒掉，帝國還是會天天來查封我們的房子啊！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "大哥別擔心！我們三兄弟都湊齊了，下一關就由我們三隻小豬打頭陣，直接衝進帝國催債總部把那張高利貸借據徹底撕成碎片！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 11A CLEAR！【豬二哥・伍迪】正式加入格納庫！整備後出擊第 12 話 A《三隻小豬的終極清算》（三隻小豬強制出擊）！"
    }
  ]
};

window.SFTW.Stages["11A"] = window.SFTW.Stage11A;
window.SFTW.Stages[11] = window.SFTW.Stage11A;
