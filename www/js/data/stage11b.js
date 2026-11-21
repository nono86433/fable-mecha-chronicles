/**
 * 第十一話 B（B 路線・深海＆奇境篇 I）：《糖霜海峽的深海護盾》
 * - B 路線起點！【人魚公主・艾莉兒（潮汐聲納機 SIREN-WAVE）】現場參戰，過關後正式入隊！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage11B = {
  id: "11B",
  stageNum: 11,
  route: "B",
  maxDeploy: 6,
  forcedUnits: ["redhood"],
  stageGuestUnits: ["mermaid"],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:7,y:9},{x:7,y:12},{x:6,y:12},{x:8,y:12},{x:5,y:12},{x:9,y:12},{x:7,y:13}],
  title: "第 11 話 B：糖霜海峽的深海護盾",
  shortTitle: "第 11 話 B：深海護盾（人魚公主）",
  objectiveText: "勝利條件：保護人魚公主並擊退深海海巫先遣艦隊（敗北：小紅帽或人魚公主被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty"],
  map: [
    ["P","P","P","R","R","P","P","B","P","P","R","R","P","P","P"],
    ["P","F","P","P","R","P","P","P","P","P","R","P","P","F","P"],
    ["P","P","P","P","R","R","B","R","B","R","R","P","P","P","P"],
    ["P","P","X","P","P","R","P","R","P","R","P","P","X","P","P"],
    ["P","P","P","P","P","R","P","R","P","R","P","P","P","P","P"],
    ["P","F","P","B","R","R","R","R","R","R","R","B","P","F","P"],
    ["P","P","P","P","R","P","P","P","P","P","R","P","P","P","P"],
    ["P","P","X","P","R","P","B","P","B","P","R","P","X","P","P"],
    ["P","P","P","P","R","P","P","P","P","P","R","P","P","P","P"],
    ["P","F","P","R","R","R","P","R","P","R","R","R","P","F","P"],
    ["P","P","P","R","P","P","P","R","P","P","P","R","P","P","P"],
    ["P","P","P","R","P","B","P","R","P","B","P","R","P","P","P"],
    ["F","P","P","R","R","R","R","R","R","R","R","R","P","P","F"],
    ["F","F","P","P","P","P","P","P","P","P","P","P","P","F","F"],
    ["F","F","F","P","P","P","F","P","F","P","P","P","F","F","F"]
  ],

  initialUnits: [
    { id: "u11b_mermaid",   templateId: "mermaid",   x: 7, y: 9 },
    { id: "u11b_redhood",   templateId: "redhood",   x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u11b_pinocchio", templateId: "pinocchio", x: 6, y: 12 },
    { id: "u11b_brickpig",  templateId: "brickpig",  x: 8, y: 12 },
    { id: "u11b_e1", templateId: "wolf_demolisher", x: 4,  y: 6, customName: "海峽砲擊狼 A", overrides: { level: 8, maxHp: 4600 } },
    { id: "u11b_e2", templateId: "wolf_demolisher", x: 10, y: 6, customName: "海峽砲擊狼 B", overrides: { level: 8, maxHp: 4600 } },
    { id: "u11b_e3", templateId: "clock_knight",    x: 5,  y: 5, customName: "海峽封鎖發條兵 A", overrides: { level: 8, maxHp: 4500 } },
    { id: "u11b_e4", templateId: "clock_knight",    x: 9,  y: 5, customName: "海峽封鎖發條兵 B", overrides: { level: 8, maxHp: 4500 } },
    { id: "u11b_e5", templateId: "apple_drone",     x: 6,  y: 4, customName: "護盾偵察機 A", overrides: { level: 8, maxHp: 4400 } },
    { id: "u11b_e6", templateId: "apple_drone",     x: 8,  y: 4, customName: "護盾偵察機 B", overrides: { level: 8, maxHp: 4400 } },
    { id: "u11b_e7", templateId: "pillow_golem",    x: 5,  y: 2, customName: "冷卻塔重盾兵 A", overrides: { level: 8, maxHp: 5200 } },
    { id: "u11b_e8", templateId: "pillow_golem",    x: 9,  y: 2, customName: "冷卻塔重盾兵 B", overrides: { level: 8, maxHp: 5200 } },
    {
      id: "u11b_boss_seawitch",
      templateId: "seawitch_boss",
      x: 7,
      y: 1,
      customName: "深海海巫・莫拉（海峽封鎖）",
      overrides: { isBoss: true, bossTier: "main", level: 9, maxHp: 13800, armor: 158, bounty: 12000 }
    }
  ],

  reinforcements: [
    {
      id: "s11b_reinf_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u11b_r1", templateId: "clock_knight",    x: 13, y: 4, customName: "催債親衛發條兵 A", overrides: { level: 8, maxHp: 4600 } },
        { id: "u11b_r2", templateId: "wolf_demolisher", x: 1,  y: 4, customName: "海峽伏擊砲狼 C", overrides: { level: 8, maxHp: 4800 } }
      ],
      dialogue: [
        {
          speaker: "深海海巫・莫拉",
          faction: "enemy",
          side: "right",
          sprite: "seawitch_boss",
          text: "小人魚居然找來外援了？側翼伏兵立刻出來夾擊，今天非要讓她簽下嗓音抵債合約不可！"
        },
        {
          speaker: "人魚公主・艾莉兒",
          faction: "player",
          side: "left",
          sprite: "mermaid",
          text: "大家小心兩側增援！受傷的夥伴靠近我，我隨時可以用潮汐聲納幫忙修理喔！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u11b_boss_seawitch: [
      {
        speaker: "深海海巫・莫拉",
        faction: "enemy",
        side: "right",
        sprite: "seawitch_boss",
        text: "可惡！！外海哨站居然失守了……哼，真正的海底汙染核心跟冷卻護盾塔還在深淵海溝裡，有種就跟我追進深海來啊！！"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s11b_mermaid_vs_seawitch",
      label: "人魚公主 vs 深海海巫（拒簽賣身契！）",
      unitA: "mermaid",
      unitB: "seawitch_boss",
      dialogue: [
        {
          speaker: "深海海巫・莫拉",
          faction: "enemy",
          side: "right",
          sprite: "seawitch_boss",
          text: "艾莉兒，乖乖把你的高頻嗓音抵給帝國當護盾共鳴器，我還能賞你一副二手機械雙腿喔！"
        },
        {
          speaker: "人魚公主・艾莉兒",
          faction: "player",
          side: "left",
          sprite: "mermaid",
          text: "才不要你的黑心條約！我的歌聲是用來守護夥伴跟大海的，接下這發豎琴聲納砲吧！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 B 路線・東南糖霜海峽（人魚公主篇・上）",
      clearPortraits: true,
      speaker: "深海海巫・莫拉",
      faction: "enemy",
      side: "right",
      sprite: "seawitch_boss",
      text: "呵呵呵，小人魚，別再撐了！快把你的聲納核心跟嗓音交出來，這片海峽早就是帝國的冷卻水池了！"
    },
    {
      speaker: "人魚公主・艾莉兒",
      faction: "player",
      side: "left",
      sprite: "mermaid",
      text: "絕不屈服！我一定會守住這片湛藍的海峽！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "B 路線第一戰！人魚公主我們來救你了！皮諾丘，她那台機體看起來也配有修理裝置喔！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "太棒了！終於有第二位修理同行啦，以後我們一起把隊友修到滿血！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🅱️ B 路線第 11 話開戰！【人魚公主・艾莉兒（潮汐聲納機）】具備戰場【🔧 修理】與 2–4 格音波砲，過關後正式入隊！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 糖霜海峽前哨（外圍海巫艦隊擊退後）",
      clearPortraits: true,
      speaker: "人魚公主・艾莉兒",
      faction: "player",
      side: "left",
      sprite: "mermaid",
      text: "非常感謝小紅帽和各位！我正式加入格林聯軍——但海巫剛才逃進深淵海溝，還想強行啟動海底廢油冷卻核心，如果不趁現在把核心拆掉，整片海峽都會變黑的！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "交給我跟艾莉兒吧！我們兩個修理專家聯手下海拆塔兼補血，保證把海巫的老巢掀翻！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 11B CLEAR！【人魚公主・艾莉兒】正式加入格納庫！整備後進入第 12 話 B《深淵迴響！人魚與木偶的修理協奏曲》（人魚公主＆皮諾丘強制出擊）！"
    }
  ]
};

window.SFTW.Stages["11B"] = window.SFTW.Stage11B;
