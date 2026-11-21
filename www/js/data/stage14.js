/**
 * 第十四話：《糖霜海峽的深海護盾》
 * - 突破帝國第一道能量護盾！新夥伴【人魚公主・艾莉兒（潮汐聲納機 SIREN-WAVE）】現場參戰（隊伍第二位戰場修理王牌！）。
 * - 敵軍 12 台（初始 9＋增援 3），由深海海巫・莫拉＋副官邪惡繼母聯手鎮守海峽！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage14 = {
  id: 14,
  maxDeploy: 6,
  forcedUnits: ["redhood"],
  stageGuestUnits: ["mermaid"],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:2,y:12},{x:3,y:12},{x:4,y:12},{x:2,y:11},{x:3,y:11},{x:4,y:11},{x:5,y:12}],
  title: "第 14 話：糖霜海峽的深海護盾",
  shortTitle: "第 14 話：糖霜海峽的深海護盾",
  objectiveText: "勝利條件：保護人魚公主並擊潰深海海巫・莫拉與海峽封鎖艦隊（敗北：小紅帽或人魚公主被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite", "alice"],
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
    { id: "u14_mermaid",    templateId: "mermaid",    x: 7, y: 9 },
    { id: "u14_redhood",    templateId: "redhood",    x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u14_pinocchio",  templateId: "pinocchio",  x: 6, y: 12 },
    { id: "u14_brickpig",   templateId: "brickpig",   x: 8, y: 12 },
    { id: "u14_alice",      templateId: "alice",      x: 5, y: 12 },
    { id: "u14_snowwhite",  templateId: "snowwhite",  x: 9, y: 12 },
    { id: "u14_cinderella", templateId: "cinderella", x: 7, y: 13 },
    // 敵軍初始 9 台（含深海海巫 BOSS）
    { id: "u14_e1", templateId: "wolf_demolisher", x: 4,  y: 6, customName: "海峽砲擊狼 A", overrides: { level: 10, maxHp: 5200, armor: 134, weaponPowerMult: 1.12, pilotStatMult: 1.12 } },
    { id: "u14_e2", templateId: "wolf_demolisher", x: 10, y: 6, customName: "海峽砲擊狼 B", overrides: { level: 10, maxHp: 5200, armor: 134, weaponPowerMult: 1.12, pilotStatMult: 1.12 } },
    { id: "u14_e3", templateId: "clock_knight",    x: 5,  y: 5, customName: "海峽封鎖發條兵 A", overrides: { level: 10, maxHp: 5000, armor: 136, weaponPowerMult: 1.12, pilotStatMult: 1.12 } },
    { id: "u14_e4", templateId: "clock_knight",    x: 9,  y: 5, customName: "海峽封鎖發條兵 B", overrides: { level: 10, maxHp: 5000, armor: 136, weaponPowerMult: 1.12, pilotStatMult: 1.12 } },
    { id: "u14_e5", templateId: "apple_drone",     x: 6,  y: 4, customName: "護盾偵察蘋果機 A", overrides: { level: 10, maxHp: 4900, armor: 128, weaponPowerMult: 1.12, pilotStatMult: 1.12 } },
    { id: "u14_e6", templateId: "apple_drone",     x: 8,  y: 4, customName: "護盾偵察蘋果機 B", overrides: { level: 10, maxHp: 4900, armor: 128, weaponPowerMult: 1.12, pilotStatMult: 1.12 } },
    { id: "u14_e7", templateId: "pillow_golem",    x: 5,  y: 2, customName: "冷卻塔重盾兵 A", overrides: { level: 10, maxHp: 5800, armor: 148, weaponPowerMult: 1.12, pilotStatMult: 1.12 } },
    { id: "u14_e8", templateId: "pillow_golem",    x: 9,  y: 2, customName: "冷卻塔重盾兵 B", overrides: { level: 10, maxHp: 5800, armor: 148, weaponPowerMult: 1.12, pilotStatMult: 1.12 } },
    {
      id: "u14_boss_seawitch",
      templateId: "seawitch_boss",
      x: 7,
      y: 1,
      customName: "深海海巫・莫拉",
      overrides: { isBoss: true, bossTier: "main", level: 11, maxHp: 18500, armor: 178, bounty: 16500 }
    }
  ],

  reinforcements: [
    {
      id: "s14_reinf_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u14_sub_step", templateId: "stepmother_boss", x: 13, y: 4, customName: "邪惡繼母・特蕾梅（催債督戰）", overrides: { isBoss: true, bossTier: "sub", level: 11, maxHp: 13800, armor: 164, bounty: 9800, weaponPowerMult: 1.15, pilotStatMult: 1.15 } },
        { id: "u14_r1", templateId: "clock_knight",    x: 13, y: 5, customName: "催債親衛發條兵 A", overrides: { level: 10, maxHp: 5200, armor: 138, weaponPowerMult: 1.12, pilotStatMult: 1.12 } },
        { id: "u14_r2", templateId: "wolf_demolisher", x: 1,  y: 4, customName: "海峽伏擊砲狼 C", overrides: { level: 10, maxHp: 5400, armor: 138, weaponPowerMult: 1.12, pilotStatMult: 1.12 } }
      ],
      dialogue: [
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "莫拉！區區一條美人魚怎麼到現在還沒簽下嗓音抵債合約？帝國財務部親自帶催債隊過來支援了！"
        },
        {
          speaker: "人魚公主・艾莉兒",
          faction: "player",
          side: "left",
          sprite: "mermaid",
          text: "又來一個放高利貸的！大家小心兩側增援，受損的機體靠過來我隨時幫你們用潮汐聲納修理！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u14_sub_step: [
      {
        speaker: "邪惡繼母・特蕾梅",
        faction: "enemy",
        side: "right",
        sprite: "stepmother_boss",
        text: "可惡！！怎麼這群童話主角越來越難纏……莫拉，這座海峽護盾交給你撐著，我先撤回皇城內門！"
      }
    ],
    u14_boss_seawitch: [
      {
        speaker: "深海海巫・莫拉",
        faction: "enemy",
        side: "right",
        sprite: "seawitch_boss",
        text: "不可能！！我的八腕紫電觸手竟然被聲納共鳴震斷了……帝國第一道深海護盾撐不住了，快撤退！！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（隨著海巫機甲敗退，籠罩海峽的湛藍深海護盾應聲崩解，直通高空雲端天柱的航道豁然敞開！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s14_mermaid_vs_seawitch",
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
    },
    {
      id: "s14_pinocchio_vs_seawitch",
      label: "皮諾丘 vs 深海海巫（修理專家互挺！）",
      unitA: "pinocchio",
      unitB: "seawitch_boss",
      dialogue: [
        {
          speaker: "皮諾丘",
          faction: "player",
          side: "left",
          sprite: "pinocchio",
          text: "哇，竟然敢逼人魚公主簽賣身契，連我這個前欠債專家都看不下去啦！"
        },
        {
          speaker: "深海海巫・莫拉",
          faction: "enemy",
          side: "right",
          sprite: "seawitch_boss",
          text: "哪來的吵鬧木頭偶？看我把你泡進深海長滿藤壺！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 東南海域・糖霜海峽（帝國第一道深海冷卻護盾）",
      clearPortraits: true,
      speaker: "深海海巫・莫拉",
      faction: "enemy",
      side: "right",
      sprite: "seawitch_boss",
      text: "呵呵呵，沒有我的深海護盾冷卻系統，帝國總部可會過熱呢！小人魚，別再做無謂的抵抗了，乖乖把你的聲納核心交出來！"
    },
    {
      speaker: "人魚公主・艾莉兒",
      faction: "player",
      side: "left",
      sprite: "mermaid",
      text: "絕不交給你們！你們把海峽弄得滿是黑油、還想拿我的歌聲幫黑童話帝國供電，我絕對會守住這裡！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "前面那就是帝國的第一道能量護盾！還有人魚公主的機甲正被海巫部隊包圍——各位，立刻展開救援！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "太好了！掃描顯示人魚公主那台【潮汐聲納機】跟我一樣配有戰場修理裝置，這下我終於不用一個人忙著滿場補血啦！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "第 14 話開戰！新夥伴【人魚公主・艾莉兒（潮汐聲納機）】具備【🔧 修理隊友】與 2–4 格音波砲，保護她並擊潰深海海巫！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 糖霜海峽（第一道深海護盾瓦解後）",
      clearPortraits: true,
      speaker: "人魚公主・艾莉兒",
      faction: "player",
      side: "left",
      sprite: "mermaid",
      text: "太感謝大家了！不僅把海峽護盾徹底粉碎，還把那張可怕的嗓音抵債合約燒成灰了！請讓我跟大家一起出擊，成為你們的後勤與音波支援吧！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "歡迎入隊！以後雙修理機輪流補血，前排坦克根本打不死啦！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "第一道護盾突破了！雷達顯示下一道高空護盾就架在北方的『雷雲天柱』上，全軍整裝，準備迎擊雲端上的強敵！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 14 CLEAR！【人魚公主・艾莉兒（潮汐聲納機）】正式加入格納庫！第 15 話起敵軍戰力將大幅提升，請務必於整備室強化機甲後出擊！"
    }
  ]
};

window.SFTW.Stages[14] = window.SFTW.Stage14;
