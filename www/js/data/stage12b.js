/**
 * 第十二話 B（B 路線・深海＆奇境篇 II）：《深淵迴響！人魚與木偶的修理協奏曲》
 * - 無新角色加入！強制出擊：【人魚公主・艾莉兒】【皮諾丘】（＋小紅帽）！
 * - 劇情主軸：徹底解決深海海巫與邪惡繼母的海底汙染核心，雙修理專家展現絕佳默契！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage12B = {
  id: "12B",
  stageNum: 12,
  route: "B",
  maxDeploy: 6,
  forcedUnits: ["redhood", "mermaid", "pinocchio"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:7,y:12},{x:6,y:12},{x:8,y:12},{x:5,y:12},{x:9,y:12},{x:7,y:13}],
  title: "第 12 話 B：深淵迴響！修理協奏曲",
  shortTitle: "第 12 話 B：深淵迴響（人魚＆皮諾丘）",
  objectiveText: "勝利條件：人魚公主與皮諾丘聯手擊潰深海海巫・莫拉與催債艦隊（敗北：小紅帽、人魚公主或皮諾丘被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "mermaid"],
  map: [
    ["X","P","P","B","P","P","R","B","R","P","P","B","P","P","X"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["P","B","R","P","P","P","B","R","B","P","P","P","R","B","P"],
    ["P","P","R","P","X","P","P","R","P","P","X","P","R","P","P"],
    ["P","P","R","R","R","P","P","R","P","P","R","R","R","P","P"],
    ["P","P","P","P","R","R","R","R","R","R","R","P","P","P","P"],
    ["P","B","P","P","R","P","P","B","P","P","R","P","P","B","P"],
    ["P","P","P","X","R","P","P","P","P","P","R","X","P","P","P"],
    ["P","P","R","R","R","R","P","R","P","R","R","R","R","P","P"],
    ["P","F","R","P","P","R","R","R","R","R","P","P","R","F","P"],
    ["P","P","R","P","B","P","P","R","P","P","B","P","R","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["F","P","P","P","P","P","P","P","P","P","P","P","P","P","F"],
    ["F","F","P","P","P","P","P","P","P","P","P","P","P","F","F"],
    ["F","F","F","P","P","F","P","P","P","F","P","P","F","F","F"]
  ],

  initialUnits: [
    { id: "u12b_redhood",   templateId: "redhood",   x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u12b_mermaid",   templateId: "mermaid",   x: 6, y: 12 },
    { id: "u12b_pinocchio", templateId: "pinocchio", x: 8, y: 12 },
    { id: "u12b_e1", templateId: "wolf_demolisher", x: 4,  y: 6, customName: "深淵砲擊狼 A",   overrides: { level: 9, maxHp: 5100, armor: 134 } },
    { id: "u12b_e2", templateId: "wolf_demolisher", x: 10, y: 6, customName: "深淵砲擊狼 B",   overrides: { level: 9, maxHp: 5100, armor: 134 } },
    { id: "u12b_e3", templateId: "clock_knight",    x: 5,  y: 5, customName: "海底護衛騎士 A", overrides: { level: 9, maxHp: 4900, armor: 132 } },
    { id: "u12b_e4", templateId: "clock_knight",    x: 9,  y: 5, customName: "海底護衛騎士 B", overrides: { level: 9, maxHp: 4900, armor: 132 } },
    { id: "u12b_e5", templateId: "pillow_golem",    x: 6,  y: 3, customName: "冷卻核心重盾 A", overrides: { level: 9, maxHp: 5800, armor: 148 } },
    { id: "u12b_e6", templateId: "pillow_golem",    x: 8,  y: 3, customName: "冷卻核心重盾 B", overrides: { level: 9, maxHp: 5800, armor: 148 } },
    { id: "u12b_e7", templateId: "apple_drone",     x: 7,  y: 4, customName: "深海聲納干擾機", overrides: { level: 9, maxHp: 4700, armor: 128 } },
    {
      id: "u12b_boss_seawitch",
      templateId: "seawitch_boss",
      x: 7,
      y: 1,
      customName: "深海海巫・莫拉（全力解放）",
      overrides: { isBoss: true, bossTier: "main", level: 10, maxHp: 16200, armor: 168, bounty: 14500 }
    }
  ],

  reinforcements: [
    {
      id: "s12b_reinf_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u12b_sub_step", templateId: "stepmother_boss", x: 13, y: 3, customName: "邪惡繼母・特蕾梅（合約監督）", overrides: { isBoss: true, bossTier: "sub", level: 10, maxHp: 12600, armor: 156, bounty: 10500 } },
        { id: "u12b_r1",       templateId: "clock_knight",    x: 1,  y: 3, customName: "深海增援騎士 A", overrides: { level: 9, maxHp: 5000 } },
        { id: "u12b_r2",       templateId: "wolf_demolisher", x: 1,  y: 5, customName: "深海增援砲狼 B", overrides: { level: 9, maxHp: 5200 } }
      ],
      dialogue: [
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "莫拉！竟然讓一個木偶跟一條人魚把你逼到海底核心？帝國法務隊來幫你強制執行合約了！"
        },
        {
          speaker: "皮諾丘",
          faction: "player",
          side: "left",
          sprite: "pinocchio",
          text: "艾莉兒，別怕！你負責高音破甲跟補血、我負責木工補焊加長鼻突刺，讓她們見識『雙修理王牌』的厲害！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u12b_sub_step: [
      {
        speaker: "邪惡繼母・特蕾梅",
        faction: "enemy",
        side: "right",
        sprite: "stepmother_boss",
        text: "可惡！！好不容易打殘對面一台機甲，轉眼就被人魚跟木偶輪流修到滿血，這還怎麼打啊？！撤退！！"
      }
    ],
    u12b_boss_seawitch: [
      {
        speaker: "深海海巫・莫拉",
        faction: "enemy",
        side: "right",
        sprite: "seawitch_boss",
        text: "不可能！！我的八腕紫電觸手跟海底冷卻護盾塔全被聲納震碎了……可惡，這片糖霜海峽還給你們就是了！！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（海底汙染核心徹底關閉，糖霜海峽恢復清澈蔚藍，海族們紛紛浮出水面歡呼！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s12b_pinocchio_vs_seawitch",
      label: "皮諾丘 vs 深海海巫（我可懂黑心合約！）",
      unitA: "pinocchio",
      unitB: "seawitch_boss",
      dialogue: [
        {
          speaker: "皮諾丘",
          faction: "player",
          side: "left",
          sprite: "pinocchio",
          text: "我以前差點被騙去當木偶戲苦工，最討厭你這種騙人簽賣身契的反派啦！吃我誠實伸長鼻！"
        },
        {
          speaker: "深海海巫・莫拉",
          faction: "enemy",
          side: "right",
          sprite: "seawitch_boss",
          text: "多管閒事的木頭偶，看我把你的鼻子泡漲發霉！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 B 路線・糖霜海峽深淵海溝（人魚公主篇・下）",
      clearPortraits: true,
      speaker: "深海海巫・莫拉",
      faction: "enemy",
      side: "right",
      sprite: "seawitch_boss",
      text: "歡迎來到深淵核心！只要這座冷卻護盾塔還在運轉，整片海峽的能源都會源源不絕輸進帝國總部——看你們怎麼扛住我的深海砲火！"
    },
    {
      speaker: "人魚公主・艾莉兒",
      faction: "player",
      side: "left",
      sprite: "mermaid",
      text: "皮諾丘，剛才你在戰場上緊急補焊的技術好厲害喔！這場深淵決戰，我們兩個輪流互補掩護好不好？"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "沒問題！我發誓今天絕對不會讓任何一位隊友掉到半血以下！（鼻子完全沒變長！）"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🅱️ B 路線第 12 話開戰！【人魚公主】與【皮諾丘】強制出擊！善用雙修理機超強續航力徹底擊潰深海海巫！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 糖霜海峽深淵（海底護盾徹底瓦解！）",
      clearPortraits: true,
      speaker: "人魚公主・艾莉兒",
      faction: "player",
      side: "left",
      sprite: "mermaid",
      text: "太棒了！糖霜海峽終於恢復清澈，再也沒有廢油跟黑心賣身契了！皮諾丘，跟你並肩支援真的超安心！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "嘿嘿，我們現在可是格林聯軍最強的『雙修理黃金搭檔』啦！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "海峽的危機完美解決！對了，西邊的【奇境量子茶會】剛傳來強烈時間波動——好像是壞皇后跑去奇境搶時間核心了，我們立刻過去支援！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 12B CLEAR！深海海峽篇圓滿完結！整備後火速前往第 13 話 B《奇境的量子茶會》！"
    }
  ]
};

window.SFTW.Stages["12B"] = window.SFTW.Stage12B;
