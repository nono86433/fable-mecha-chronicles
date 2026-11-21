/**
 * 第十三話 B（B 路線・深海＆奇境篇 III）：《奇境的量子茶會》
 * - B 路線愛麗絲篇上篇！【愛麗絲・汪德蘭（懷錶量子機 CHRONO-RABBIT）】現場參戰，過關後正式入隊！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage13B = {
  id: "13B",
  stageNum: 13,
  route: "B",
  maxDeploy: 6,
  forcedUnits: ["redhood"],
  stageGuestUnits: ["alice"],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:7,y:7},{x:7,y:12},{x:6,y:12},{x:7,y:11},{x:8,y:12},{x:5,y:11},{x:9,y:11}],
  title: "第 13 話 B：奇境的量子茶會",
  shortTitle: "第 13 話 B：奇境量子茶會（愛麗絲）",
  objectiveText: "勝利條件：保護愛麗絲並擊退壞皇后與黑魔女先遣聯軍（敗北：小紅帽或愛麗絲被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "mermaid"],
  map: [
    ["F","F","P","P","R","R","P","B","P","R","R","P","P","F","F"],
    ["F","P","P","P","R","P","P","P","P","P","R","P","P","P","F"],
    ["P","P","B","R","R","P","X","P","X","P","R","R","B","P","P"],
    ["P","P","P","R","P","P","P","R","P","P","P","R","P","P","P"],
    ["P","R","R","R","P","B","R","R","R","B","P","R","R","R","P"],
    ["P","R","P","P","P","P","R","P","R","P","P","P","P","R","P"],
    ["P","R","P","X","P","P","R","P","R","P","P","X","P","R","P"],
    ["P","R","R","R","R","R","R","B","R","R","R","R","R","R","P"],
    ["P","F","P","P","P","R","P","P","P","R","P","P","P","F","P"],
    ["P","P","P","B","P","R","P","X","P","R","P","B","P","P","P"],
    ["P","P","R","R","R","R","P","P","P","R","R","R","R","P","P"],
    ["P","F","R","P","P","P","P","R","P","P","P","P","R","F","P"],
    ["F","P","R","P","B","P","R","R","R","P","B","P","R","P","F"],
    ["F","F","P","P","P","P","P","R","P","P","P","P","P","F","F"],
    ["F","F","F","P","P","F","P","P","P","F","P","P","F","F","F"]
  ],

  initialUnits: [
    { id: "u13b_alice",   templateId: "alice",   x: 7, y: 7  },
    { id: "u13b_redhood", templateId: "redhood", x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u13b_mermaid", templateId: "mermaid", x: 6, y: 12 },
    { id: "u13b_pinocchio", templateId: "pinocchio", x: 8, y: 12 },
    { id: "u13b_apple_1",  templateId: "apple_drone",     x: 4,  y: 5, customName: "毒蘋果先鋒機 A", overrides: { level: 9, maxHp: 4600 } },
    { id: "u13b_apple_3",  templateId: "wolf_demolisher", x: 7,  y: 4, customName: "茶會強襲砲狼 A", overrides: { level: 9, maxHp: 5000 } },
    { id: "u13b_apple_4",  templateId: "pillow_golem",    x: 7,  y: 2, customName: "魔鏡近衛枕頭兵 B", overrides: { level: 9, maxHp: 5600 } },
    { id: "u13b_apple_2",  templateId: "apple_drone",     x: 10, y: 5, customName: "毒蘋果先鋒機 B", overrides: { level: 9, maxHp: 4600 } },
    { id: "u13b_pillow_1", templateId: "pillow_golem",    x: 3,  y: 8, customName: "奇境催眠枕頭兵 A", overrides: { level: 9, maxHp: 4800 } },
    { id: "u13b_clock_1",  templateId: "clock_knight",    x: 11, y: 8, customName: "奇境封鎖發條兵 B", overrides: { level: 9, maxHp: 4800 } },
    {
      id: "u13b_subboss_witch",
      templateId: "witch_subboss",
      x: 4,
      y: 2,
      customName: "黑魔女・梅菲絲（時間干擾）",
      overrides: { isBoss: true, bossTier: "sub", level: 9, maxHp: 11200, armor: 150, bounty: 8000 }
    },
    {
      id: "u13b_mainboss_queen",
      templateId: "evilqueen",
      x: 10,
      y: 2,
      customName: "壞皇后・米勒（強化魔鏡型）",
      overrides: { isBoss: true, bossTier: "main", level: 10, maxHp: 15500, armor: 168, bounty: 12500 }
    }
  ],

  reinforcements: [
    {
      id: "s13b_reinf_t2",
      trigger: "enemyPhaseStart",
      turn: 2,
      faction: "enemy",
      units: [
        { id: "u13b_r1", templateId: "apple_drone",     x: 7,  y: 0, customName: "增援毒蘋果機", overrides: { level: 9, maxHp: 4700 } },
        { id: "u13b_r2", templateId: "wolf_demolisher", x: 14, y: 4, customName: "帝國重砲支援狼", overrides: { level: 9, maxHp: 5000 } }
      ],
      dialogue: [
        {
          speaker: "壞皇后・米勒",
          faction: "enemy",
          side: "right",
          sprite: "evilqueen",
          text: "支援部隊終於到了！趁那台懷錶機還沒把時間加速全開，從北側與東側一起夾擊！"
        },
        {
          speaker: "愛麗絲・汪德蘭",
          faction: "player",
          side: "left",
          sprite: "alice",
          text: "哼，叫多少人來都抓不到我啦！懷錶加速齒輪全開，大家跟著我的節奏反擊！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u13b_subboss_witch: [
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "嘖……懷錶的時間加速竟然這麼難纏！皇后，我們退進『懷錶迷宮深處』強行啟動時間逆轉裝置！"
      }
    ],
    u13b_mainboss_queen: [
      {
        speaker: "壞皇后・米勒",
        faction: "enemy",
        side: "right",
        sprite: "evilqueen",
        text: "氣死我了！！茶會廣場竟然被她們搶回去了……不過懷錶迷宮的備用時間核已經在我手裡了，有種追進迷宮深處來啊！！"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s13b_alice_vs_queen",
      label: "愛麗絲 vs 壞皇后（下午茶保衛戰！）",
      unitA: "alice",
      unitB: "evilqueen",
      dialogue: [
        {
          speaker: "愛麗絲・汪德蘭",
          faction: "player",
          side: "left",
          sprite: "alice",
          text: "喂！就是你派毒蘋果無人機掀翻我的三點鐘下午茶桌嗎？！我的伯爵紅茶跟司康全灑在地上了！"
        },
        {
          speaker: "壞皇后・米勒",
          faction: "enemy",
          side: "right",
          sprite: "evilqueen",
          text: "誰管你的下午茶！把奇境的量子懷錶核心交出來，不然連你的茶壺一起炸成碎片！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 B 路線・西境奇境量子茶會廣場（愛麗絲篇・上）",
      clearPortraits: true,
      speaker: "愛麗絲・汪德蘭",
      faction: "player",
      side: "left",
      sprite: "alice",
      text: "可惡！差五分鐘就三點鐘下午茶時間了，這群黑童話帝國的傢伙居然跑來奇境搶時間核心，害我茶桌整個翻掉！"
    },
    {
      speaker: "壞皇后・米勒",
      faction: "enemy",
      side: "right",
      sprite: "evilqueen",
      text: "梅菲絲，只要搶下奇境的量子懷錶核心，帝國總部外圍的時間護盾就萬無一失了！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "前面那台裝著大懷錶的藍色機甲正在被壞皇后跟黑魔女圍攻！大家立刻展開陣形掩護她！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🅱️ B 路線第 13 話開戰！【愛麗絲（懷錶量子機）】超高機動現場參戰，過關後正式加入格納庫！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 奇境茶會廣場（擊退敵軍先鋒後）",
      clearPortraits: true,
      speaker: "愛麗絲・汪德蘭",
      faction: "player",
      side: "left",
      sprite: "alice",
      text: "謝啦小紅帽跟各位！我正式加入你們——但剛才黑魔女跟壞皇后逃進了【懷錶迷宮深處】，要是讓她們把時間核心倒轉，全奇境都會永遠卡在兩點五十九分、永遠喝不到三點鐘下午茶的！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "絕不能讓她們亂動時間核心！全軍立刻追進懷錶迷宮，徹底幫愛麗絲解決奇境危機！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 13B CLEAR！【愛麗絲（懷錶量子機）】正式加入格納庫！整備後出擊第 14 話 B《瘋狂茶會終章！失控的懷錶迷宮》！"
    }
  ]
};

window.SFTW.Stages["13B"] = window.SFTW.Stage13B;
