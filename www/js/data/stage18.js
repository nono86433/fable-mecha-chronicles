/**
 * 第十八話：《冰封魔宮！冰雪女王的絕對零度》
 * - 第 17～20 話《武裝覺醒試煉篇》第二戰！無新夥伴加入，迎戰高機動極寒 BOSS【冰雪女王・弗蘿絲特】！
 * - 過關獎勵：【魔鏡白雪號】習得《極光菱鏡・七彩齊射》、【南瓜變形機】習得《午夜星塵・高跟光束斬》！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage18 = {
  id: 18,
  maxDeploy: 7,
  forcedUnits: ["redhood", "snowwhite", "cinderella"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:7,y:13},{x:6,y:13},{x:8,y:13},{x:5,y:12},{x:9,y:12},{x:6,y:12},{x:8,y:12}],
  title: "第 18 話：冰雪女王的絕對零度",
  shortTitle: "第 18 話：冰雪女王的絕對零度",
  objectiveText: "勝利條件：擊破冰雪女王・弗蘿絲特與極寒守軍，奪回極光菱鏡核心（敗北：小紅帽被擊墜或全滅）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite", "alice", "mermaid", "hansel"],
  map: [
    ["X","P","P","P","B","P","P","B","P","P","B","P","P","P","X"],
    ["P","P","F","P","P","R","R","R","R","R","P","P","F","P","P"],
    ["P","P","P","P","R","R","P","R","P","R","R","P","P","P","P"],
    ["P","B","P","R","R","P","P","R","P","P","R","R","P","B","P"],
    ["P","P","P","R","P","X","B","R","B","X","P","R","P","P","P"],
    ["P","P","R","R","P","P","P","R","P","P","P","R","R","P","P"],
    ["P","F","R","P","P","B","R","R","R","B","P","P","R","F","P"],
    ["P","P","R","P","X","P","R","P","R","P","X","P","R","P","P"],
    ["P","P","R","R","P","P","R","R","R","P","P","R","R","P","P"],
    ["P","B","P","R","R","P","P","R","P","P","R","R","P","B","P"],
    ["P","P","P","P","R","R","P","R","P","R","R","P","P","P","P"],
    ["P","F","P","P","P","R","R","R","R","R","P","P","P","F","P"],
    ["P","P","P","P","P","P","P","R","P","P","P","P","P","P","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["X","P","P","F","P","P","P","P","P","P","P","F","P","P","X"]
  ],

  initialUnits: [
    { id: "u18_redhood",    templateId: "redhood",    x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u18_snowwhite",  templateId: "snowwhite",  x: 6, y: 12 },
    { id: "u18_cinderella", templateId: "cinderella", x: 8, y: 12 },
    { id: "u18_mermaid",    templateId: "mermaid",    x: 6, y: 13 },
    { id: "u18_hansel",     templateId: "hansel",     x: 8, y: 13 },
    { id: "u18_alice",      templateId: "alice",      x: 5, y: 12 },
    { id: "u18_brickpig",   templateId: "brickpig",   x: 9, y: 12 },
    // 敵軍初始 10 台（含冰雪女王 BOSS）
    { id: "u18_e1", templateId: "apple_drone",     x: 3,  y: 7, customName: "極寒霜晶無人機 A", overrides: { level: 15, maxHp: 11700, armor: 194, mobility: 112, weaponPowerMult: 1.36, pilotStatMult: 1.34 } },
    { id: "u18_e2", templateId: "apple_drone",     x: 11, y: 7, customName: "極寒霜晶無人機 B", overrides: { level: 15, maxHp: 11700, armor: 194, mobility: 112, weaponPowerMult: 1.36, pilotStatMult: 1.34 } },
    { id: "u18_e3", templateId: "clock_knight",    x: 6,  y: 6, customName: "冰霜禁衛騎士 A", overrides: { level: 15, maxHp: 12400, armor: 206, mobility: 100, weaponPowerMult: 1.36, pilotStatMult: 1.34 } },
    { id: "u18_e4", templateId: "clock_knight",    x: 8,  y: 6, customName: "冰霜禁衛騎士 B", overrides: { level: 15, maxHp: 12400, armor: 206, mobility: 100, weaponPowerMult: 1.36, pilotStatMult: 1.34 } },
    { id: "u18_e5", templateId: "wolf_demolisher", x: 3,  y: 4, customName: "雪原重裝砲狼 A", overrides: { level: 15, maxHp: 12700, armor: 210, mobility: 94, weaponPowerMult: 1.36, pilotStatMult: 1.34 } },
    { id: "u18_e6", templateId: "wolf_demolisher", x: 11, y: 4, customName: "雪原重裝砲狼 B", overrides: { level: 15, maxHp: 12700, armor: 210, mobility: 94, weaponPowerMult: 1.36, pilotStatMult: 1.34 } },
    { id: "u18_e7", templateId: "pillow_golem",    x: 6,  y: 3, customName: "萬年冰牆重盾兵 A", overrides: { level: 15, maxHp: 14300, armor: 224, mobility: 86, weaponPowerMult: 1.36, pilotStatMult: 1.34 } },
    { id: "u18_e8", templateId: "pillow_golem",    x: 8,  y: 3, customName: "萬年冰牆重盾兵 B", overrides: { level: 15, maxHp: 14300, armor: 224, mobility: 86, weaponPowerMult: 1.36, pilotStatMult: 1.34 } },
    { id: "u18_e9", templateId: "apple_drone",     x: 7,  y: 2, customName: "極光稜鏡無人機 C", overrides: { level: 15, maxHp: 12100, armor: 198, mobility: 112, weaponPowerMult: 1.36, pilotStatMult: 1.34 } },
    {
      id: "u18_boss_icequeen",
      templateId: "icequeen_boss",
      x: 7,
      y: 0,
      customName: "冰雪女王・弗蘿絲特",
      overrides: { isBoss: true, bossTier: "main", level: 15, maxHp: 45500, armor: 234, mobility: 108, bounty: 26500, weaponPowerMult: 1.16, pilotStatMult: 1.16 }
    }
  ],

  reinforcements: [
    {
      id: "s18_reinf_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u18_r1", templateId: "apple_drone",     x: 1,  y: 3, customName: "暴雪截擊機 A", overrides: { level: 15, maxHp: 11700, armor: 196, mobility: 112, weaponPowerMult: 1.36, pilotStatMult: 1.34 } },
        { id: "u18_r2", templateId: "apple_drone",     x: 13, y: 3, customName: "暴雪截擊機 B", overrides: { level: 15, maxHp: 11700, armor: 196, mobility: 112, weaponPowerMult: 1.36, pilotStatMult: 1.34 } },
        { id: "u18_r3", templateId: "clock_knight",    x: 2,  y: 1, customName: "冰雪親衛騎士 C", overrides: { level: 15, maxHp: 12700, armor: 208, weaponPowerMult: 1.36, pilotStatMult: 1.34 } },
        { id: "u18_r4", templateId: "wolf_demolisher", x: 12, y: 1, customName: "冰雪砲擊狼 C", overrides: { level: 15, maxHp: 13000, armor: 212, weaponPowerMult: 1.36, pilotStatMult: 1.34 } }
      ],
      dialogue: [
        {
          speaker: "冰雪女王・弗蘿絲特",
          faction: "enemy",
          side: "right",
          sprite: "icequeen_boss",
          text: "還挺耐熱的嘛……那就召喚暴雪親衛隊把這片海域連同你們的反應爐一併冰封！"
        },
        {
          speaker: "白雪公主・史諾",
          faction: "player",
          side: "left",
          sprite: "snowwhite",
          text: "她的極光冰晶機動性極高，普通瞄準很難抓到！大家務必鎖定好她的軌跡，別被她拉開距離戲耍了！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u18_boss_icequeen: [
      {
        speaker: "冰雪女王・弗蘿絲特",
        faction: "enemy",
        side: "right",
        sprite: "icequeen_boss",
        text: "不可思議……你們的羈絆熱度竟然融穿了絕對零度……好吧，極光稜鏡核心留給你們，我這就回北境封宮休養了。"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s18_snow_vs_icequeen",
      label: "白雪公主 vs 冰雪女王（水晶與極冰之戰！）",
      unitA: "snowwhite",
      unitB: "icequeen_boss",
      dialogue: [
        {
          speaker: "冰雪女王・弗蘿絲特",
          faction: "enemy",
          side: "right",
          sprite: "icequeen_boss",
          text: "區區七矮人挖出來的普通水晶，也敢跟我的萬年極冰比純度？"
        },
        {
          speaker: "白雪公主・史諾",
          faction: "player",
          side: "left",
          sprite: "snowwhite",
          text: "承載著夥伴心意的水晶才是最閃耀的！接下這發魔鏡光束！"
        }
      ]
    },
    {
      id: "s18_cindy_vs_icequeen",
      label: "灰姑娘 vs 冰雪女王（冰上華爾滋！）",
      unitA: "cinderella",
      unitB: "icequeen_boss",
      dialogue: [
        {
          speaker: "灰姑娘・辛德瑞拉",
          faction: "player",
          side: "left",
          sprite: "cinderella",
          text: "這片冰面滑溜溜的，剛好拿來跳一曲午夜華爾滋！"
        },
        {
          speaker: "冰雪女王・弗蘿絲特",
          faction: "enemy",
          side: "right",
          sprite: "icequeen_boss",
          text: "輕浮的舞步，就讓我把你的玻璃鞋凍在原地吧！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 北境・極寒冰封魔宮",
      clearPortraits: true,
      speaker: "冰雪女王・弗蘿絲特",
      faction: "enemy",
      side: "right",
      sprite: "icequeen_boss",
      text: "格林義勇隊？熱血、羈絆、紅豆湯——真是吵鬧又低俗的詞彙。只要踏入我的冰封魔宮，通通都會在絕對零度下歸於寂靜。"
    },
    {
      speaker: "白雪公主・史諾",
      faction: "player",
      side: "left",
      sprite: "snowwhite",
      text: "小紅帽，我感應到魔宮中央那顆【極光稜鏡核心】跟我魔鏡白雪號的水晶完全共振——拿回它就能大幅強化我們的光束武裝！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "連我的玻璃高跟光束系統都在發亮呢！各位，小心敵軍的高運動性機體，全軍突破冰牆！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "第 18 話開戰！擊破高機動 BOSS【冰雪女王・弗蘿絲特】通關後，白雪公主與灰姑娘將覺醒全新終極武裝！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 冰封魔宮中央（極光稜鏡核心同調完成！）",
      clearPortraits: true,
      speaker: "白雪公主・史諾",
      faction: "player",
      side: "left",
      sprite: "snowwhite",
      text: "成功了！極光稜鏡與魔鏡白雪號完美同調——能貫穿整片戰場的超遠距【極光菱鏡・七彩齊射】正式啟用！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "我的南瓜變形機也吸收了極光結晶，學會了一擊必殺的全新奧義【午夜星塵・高跟光束斬】！這下絕對能照亮帝國的黑暗！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "大家越來越強了！下一座試煉據點是帝國國庫守門巨獸——【黃金護城魔龍】，我們繼續前進！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 18 CLEAR！新武裝永久解鎖：【魔鏡白雪號】習得《極光菱鏡・七彩齊射》、【南瓜變形機】習得《午夜星塵・高跟光束斬》！整備後出擊第 19 話！"
    }
  ]
};

window.SFTW.Stages[18] = window.SFTW.Stage18;
