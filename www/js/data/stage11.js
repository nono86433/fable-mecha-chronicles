/**
 * 第十一話：《失蹤的木工大師！千年原木要塞》（三隻小豬二哥回歸主線！）
 * - 強制出擊：小紅帽、豬三弟、豬大哥、豬二哥・伍迪（千年原木重裝機 TIMBER-REX）
 * - 劇情：終於在紅檜深山找到木屋被吹爆後失蹤的豬二哥！二哥潛心研究現代木構抗震力學，打造出「千年原木重裝機」，
 *   三隻小豬兄弟正式在戰場上大團圓，聯手擊潰大野狼與邪惡繼母的帝國伐木隊！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage11 = {
  id: 11,
  title: "第 11 話：失蹤的木工大師！千年原木要塞",
  shortTitle: "第 11 話：三隻小豬團圓・豬二哥回歸",
  objectiveText: "勝利條件：掩護豬二哥擊退帝國伐木軍團（敗北：小紅帽或三隻小豬任一人被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  maxDeploy: 6,
  forcedUnits: ["redhood", "brickpig", "strawpig"],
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
    // 豬二哥坐鎮中央紅檜堡壘 (7,7)，小紅帽與大哥三弟等聯軍自左下殺入會師！
    { id: "u11_woodpig",  templateId: "woodpig",  x: 7, y: 7  },
    { id: "u11_redhood",  templateId: "redhood",  x: 2, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u11_brickpig", templateId: "brickpig", x: 3, y: 11 },
    { id: "u11_strawpig", templateId: "strawpig", x: 4, y: 11 },
    // 帝國伐木強襲軍團（9 台敵軍＋雙幹部大野狼與邪惡繼母！）
    { id: "u11_w1", templateId: "wolf_demolisher", x: 4,  y: 5,  customName: "帝國伐木砲狼 A", overrides: { level: 8, maxHp: 4600 } },
    { id: "u11_w2", templateId: "wolf_demolisher", x: 10, y: 5,  customName: "帝國伐木砲狼 B", overrides: { level: 8, maxHp: 4600 } },
    { id: "u11_w3", templateId: "wolf_demolisher", x: 11, y: 8,  customName: "帝國伐木砲狼 C", overrides: { level: 8, maxHp: 4600 } },
    { id: "u11_c1", templateId: "clock_knight",    x: 6,  y: 3,  customName: "木材查封發條兵 A", overrides: { level: 8, maxHp: 4400 } },
    { id: "u11_c2", templateId: "clock_knight",    x: 8,  y: 3,  customName: "木材查封發條兵 B", overrides: { level: 8, maxHp: 4400 } },
    { id: "u11_p1", templateId: "pillow_golem",    x: 3,  y: 7,  customName: "開道防禦枕頭兵 A", overrides: { level: 8, maxHp: 5200 } },
    { id: "u11_p2", templateId: "pillow_golem",    x: 11, y: 6,  customName: "開道防禦枕頭兵 B", overrides: { level: 8, maxHp: 5200 } },
    {
      id: "u11_subboss_wolf",
      templateId: "wolf_boss_s2",
      x: 5,
      y: 1,
      customName: "大野狼・沃爾夫（伐木復仇型）",
      overrides: {
        isBoss: true,
        bossTier: "sub",
        level: 9,
        maxHp: 11200,
        armor: 148,
        bounty: 9000,
        role: "第 11 話小王・紅檜伐木先鋒"
      }
    },
    {
      id: "u11_mainboss_step",
      templateId: "stepmother_boss",
      x: 9,
      y: 1,
      customName: "邪惡繼母・特蕾梅（林地收購官）",
      overrides: {
        isBoss: true,
        bossTier: "main",
        level: 9,
        maxHp: 13200,
        armor: 152,
        bounty: 11500,
        role: "第 11 話大王・神木林地強徵指揮"
      }
    }
  ],

  reinforcements: [
    {
      id: "s11_reinf_t2",
      trigger: "enemyPhaseStart",
      turn: 2,
      faction: "enemy",
      units: [
        { id: "u11_r1", templateId: "wolf_demolisher", x: 0,  y: 4, customName: "深山包圍砲狼 A", overrides: { level: 8, maxHp: 4600 } },
        { id: "u11_r2", templateId: "clock_knight",    x: 14, y: 4, customName: "深山包圍發條兵 B", overrides: { level: 8, maxHp: 4400 } },
        { id: "u11_r3", templateId: "wolf_grunt",      x: 7,  y: 0, customName: "伐木先鋒狼兵 C", overrides: { level: 8, maxHp: 4000 } }
      ],
      dialogue: [
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "哼，這片千年紅檜林地可是帝國總部指定要拿來燒柴火的——增援部隊從東西兩側包圍，把那三隻小豬一網打盡！"
        },
        {
          speaker: "豬二哥・伍迪",
          faction: "player",
          side: "left",
          sprite: "woodpig",
          text: "拿千年紅檜去燒柴火？！開什麼玩笑！大哥、三弟，讓這群外行人見識一下我們三隻小豬合體的建築魂！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u11_subboss_wolf: [
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "什麼鬼啊！！我以前的十七級颱風砲一口氣就能吹飛木屋，怎麼現在撞上豬二哥這台千年紅檜機反而把我牙齒震掉兩顆？！先溜回總部啦！"
      }
    ],
    u11_mainboss_step: [
      {
        speaker: "邪惡繼母・特蕾梅",
        faction: "enemy",
        side: "right",
        sprite: "stepmother_boss",
        text: "可惡……三隻小豬居然真的湊齊了！而且總部那位被我們請去作客的老奶奶，昨天居然嫌帝國廚房柴火太潮濕才叫我們來砍紅檜……我到底是在幫誰打工啊？！撤退！！"
      },
      {
        speaker: "小紅帽",
        faction: "player",
        side: "left",
        sprite: "redhood",
        text: "……等等，剛才繼母說什麼？外婆嫌帝國廚房柴火太潮濕，所以才叫他們來砍紅檜？！外婆在帝國總部到底過著什麼生活啊？！"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s11_woodpig_vs_wolf",
      label: "豬二哥 vs 大野狼（千年紅檜雪恥！）",
      unitA: "woodpig",
      unitB: "wolf_boss_s2",
      dialogue: [
        {
          speaker: "豬二哥・伍迪",
          faction: "player",
          side: "left",
          sprite: "woodpig",
          text: "大野狼！還記得你之前把我的木屋吹成牙籤嗎？我在深山拜師苦讀耐震木結構學，現在這台『千年原木重裝機』連颱風眼都吹不動！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "胡說！木頭就是木頭，再粗還不是一樣會被我的吹氣砲吹上天——欸等等，你手上那根紅檜撞角也太粗了吧？！"
        }
      ]
    },
    {
      id: "s11_three_pigs_vs_step",
      label: "豬三弟 vs 邪惡繼母",
      unitA: "brickpig",
      unitB: "stepmother_boss",
      dialogue: [
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "大哥救回來了，二哥也重逢了！繼母，現在我們三兄弟齊心，誰也別想再動我們任何一棟房子！"
        },
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "哼，三棟違章建築湊在一起還是違章建築！給我通通拆除！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 紅檜深山・失蹤二哥的祕密木工要塞",
      clearPortraits: true,
      speaker: "豬大哥・斯特羅",
      faction: "player",
      side: "left",
      sprite: "strawpig",
      text: "三弟快看前面那台會走路的巨大紅檜原木屋！那個招牌榫卯工藝，絕對是我們失蹤已久的二哥『伍迪』！！"
    },
    {
      speaker: "豬二哥・伍迪",
      faction: "player",
      side: "left",
      sprite: "woodpig",
      text: "大哥？！三弟？！你們竟然一路找到紅檜深山來了！自從木屋被大野狼吹爆後，我閉關苦修現代抗震木工，總算造出這台『千年原木重裝機 TIMBER-REX』！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "太帥了吧二哥！居然把整棟紅檜原木屋改造成攻城機甲，還裝了圓鋸盾跟紅檜撞角！"
    },
    {
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "哼，居然在這裡被我們撞見最後一隻小豬！繼母大人，趁他們還沒會合，把這片紅檜林跟這群傢伙一起包起來！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "別想欺負三隻小豬！大家掩護三兄弟會師，把這群帝國伐木隊轟出深山！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "第 11 話開戰！【豬二哥・伍迪（千年原木重裝機）】坦型重裝登場，三隻小豬兄弟正式大團圓！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 紅檜深山工坊（三隻小豬世紀大團圓！）",
      clearPortraits: true,
      speaker: "豬二哥・伍迪",
      faction: "player",
      side: "left",
      sprite: "woodpig",
      text: "哈哈哈！三兄弟一起把大野狼揍飛的感覺太爽啦！大哥、三弟，以後不管前面是黑童話帝國還是什麼總帥，我跟千年原木機都跟你們一起衝！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "草屋敏捷游擊、木屋攻城重盾、磚屋鋼筋鐵壁——我們『三隻小豬建築聯盟』終於完全體復活啦！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "對了小紅帽，剛才繼母撤退前講的話好在意喔……為什麼帝國幹部要特地跑來砍頂級紅檜，只為了讓被綁架的外婆『在總部廚房熬紅豆湯』啊？"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "……外婆該不會連反派總部都順便收編來當試吃員了吧？不管了，剛收到北方【七矮人水晶礦坑】白雪公主的求救訊號，先去支援她再說！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 11 CLEAR！【豬二哥・伍迪（千年原木重裝機）】正式加入格納庫！整備後選擇出擊編組，前往第 12 話馳援白雪公主！"
    }
  ]
};

window.SFTW.Stages[11] = window.SFTW.Stage11;
