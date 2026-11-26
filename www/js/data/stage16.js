/**
 * 第十六話：《糖果屋的甜蜜陷阱》
 * - 全新核心機制登場！【糖果屋兄妹（哥哥漢賽爾・重裝薑餅坦克 ⇄ 妹妹葛蕾特・高速糖霜敏捷機）】現場參戰！
 * - 戰場上可隨時點選【🔄 變形】切換兄妹雙形態：HP 按比例保留絕不回血、兄妹各自擁有獨立 SP 池，且整備室改造 100% 同步！
 * - 敵軍 13 台（初始 10＋增援 3，含糖果女巫 BOSS＋大野狼復仇增援）。
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage16 = {
  id: 16,
  maxDeploy: 6,
  forcedUnits: ["redhood"],
  stageGuestUnits: ["hansel"],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:6,y:12},{x:8,y:12},{x:5,y:13},{x:9,y:13},{x:7,y:13},{x:6,y:13},{x:8,y:13}],
  title: "第 16 話：糖果屋的甜蜜陷阱",
  shortTitle: "第 16 話：糖果屋的甜蜜陷阱",
  objectiveText: "勝利條件：掩護糖果屋兄妹（雙核變形機）並擊潰糖果女巫與大野狼聯軍（敗北：小紅帽或糖果屋兄妹被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite", "alice", "mermaid"],
  map: [
    ["F","F","P","P","B","P","P","H","P","P","B","P","P","F","F"],
    ["F","P","P","R","R","R","R","R","R","R","R","R","P","P","F"],
    ["P","P","P","R","P","P","B","P","B","P","P","R","P","P","P"],
    ["P","F","P","R","P","X","P","R","P","X","P","R","P","F","P"],
    ["P","P","P","R","P","P","P","R","P","P","P","R","P","P","P"],
    ["P","P","B","R","R","R","R","R","R","R","R","R","B","P","P"],
    ["P","F","P","P","P","R","P","B","P","R","P","P","P","F","P"],
    ["P","P","P","X","P","R","P","P","P","R","P","X","P","P","P"],
    ["P","P","P","P","P","R","R","R","R","R","P","P","P","P","P"],
    ["P","F","B","P","R","R","P","P","P","R","R","P","B","F","P"],
    ["P","P","P","P","R","P","P","B","P","P","R","P","P","P","P"],
    ["P","P","P","R","R","P","P","P","P","P","R","R","P","P","P"],
    ["F","P","P","R","P","P","P","R","P","P","P","R","P","P","F"],
    ["F","F","P","P","P","P","P","R","P","P","P","P","P","F","F"],
    ["F","F","F","P","P","F","P","P","P","F","P","P","F","F","F"]
  ],

  initialUnits: [
    // 糖果屋兄妹開局以哥哥重裝坦型突破工廠外牆，主角群自南方全力接應！
    { id: "u16_hansel",    templateId: "hansel",    x: 7, y: 8 },
    { id: "u16_redhood",   templateId: "redhood",   x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u16_mermaid",   templateId: "mermaid",   x: 6, y: 12 },
    { id: "u16_brickpig",  templateId: "brickpig",  x: 8, y: 12 },
    { id: "u16_alice",     templateId: "alice",     x: 5, y: 13 },
    { id: "u16_snowwhite", templateId: "snowwhite", x: 9, y: 13 },
    { id: "u16_pinocchio", templateId: "pinocchio", x: 7, y: 13 },
    // 敵軍初始 10 台（含糖果女巫 BOSS）
    { id: "u16_e1", templateId: "wolf_demolisher", x: 4,  y: 7, customName: "糖漿工廠砲狼 A", overrides: { level: 13, maxHp: 11100, armor: 192, mobility: 90, weaponPowerMult: 1.28, pilotStatMult: 1.26 } },
    { id: "u16_e2", templateId: "wolf_demolisher", x: 10, y: 7, customName: "糖漿工廠砲狼 B", overrides: { level: 13, maxHp: 11100, armor: 192, mobility: 90, weaponPowerMult: 1.28, pilotStatMult: 1.26 } },
    { id: "u16_e3", templateId: "clock_knight",    x: 5,  y: 5, customName: "烤箱守衛騎士 A", overrides: { level: 13, maxHp: 10800, armor: 190, mobility: 94, weaponPowerMult: 1.28, pilotStatMult: 1.26 } },
    { id: "u16_e4", templateId: "clock_knight",    x: 9,  y: 5, customName: "烤箱守衛騎士 B", overrides: { level: 13, maxHp: 10800, armor: 190, mobility: 94, weaponPowerMult: 1.28, pilotStatMult: 1.26 } },
    { id: "u16_e5", templateId: "apple_drone",     x: 3,  y: 5, customName: "焦糖毒蘋果機 A", overrides: { level: 13, maxHp: 10100, armor: 182, mobility: 102, weaponPowerMult: 1.28, pilotStatMult: 1.26 } },
    { id: "u16_e6", templateId: "apple_drone",     x: 11, y: 5, customName: "焦糖毒蘋果機 B", overrides: { level: 13, maxHp: 10100, armor: 182, mobility: 102, weaponPowerMult: 1.28, pilotStatMult: 1.26 } },
    { id: "u16_e7", templateId: "pillow_golem",    x: 6,  y: 3, customName: "棉花糖重盾兵 A", overrides: { level: 13, maxHp: 12200, armor: 208, mobility: 82, weaponPowerMult: 1.28, pilotStatMult: 1.26 } },
    { id: "u16_e8", templateId: "pillow_golem",    x: 8,  y: 3, customName: "棉花糖重盾兵 B", overrides: { level: 13, maxHp: 12200, armor: 208, mobility: 82, weaponPowerMult: 1.28, pilotStatMult: 1.26 } },
    { id: "u16_e9", templateId: "wolf_grunt",      x: 7,  y: 4, customName: "試吃監工狼兵", overrides: { level: 13, maxHp: 10100, armor: 184, mobility: 94, weaponPowerMult: 1.28, pilotStatMult: 1.26 } },
    {
      id: "u16_boss_candy",
      templateId: "candy_witch",
      x: 7,
      y: 1,
      customName: "糖果女巫・焦糖魔女",
      overrides: { isBoss: true, bossTier: "main", level: 13, maxHp: 39000, armor: 232, bounty: 21500, weaponPowerMult: 1.12, pilotStatMult: 1.12 }
    }
  ],

  reinforcements: [
    {
      id: "s16_reinf_wolf",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u16_sub_wolf", templateId: "wolf_boss_s2", x: 13, y: 3, customName: "大野狼・沃爾夫（盜版試產督導）", overrides: { isBoss: true, bossTier: "sub", level: 13, maxHp: 29000, armor: 216, mobility: 98, bounty: 13500, weaponPowerMult: 1.28, pilotStatMult: 1.28 } },
        { id: "u16_r1", templateId: "wolf_demolisher", x: 13, y: 4, customName: "野狼護衛砲兵 A", overrides: { level: 13, maxHp: 11100, armor: 194, weaponPowerMult: 1.28, pilotStatMult: 1.26 } },
        { id: "u16_r2", templateId: "clock_knight",    x: 1,  y: 3, customName: "工廠支援騎士 B", overrides: { level: 13, maxHp: 11100, armor: 192, weaponPowerMult: 1.28, pilotStatMult: 1.26 } }
      ],
      dialogue: [
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "小紅帽！！上次在紅豆湯實驗室害我空手而歸，我好不容易才跟糖果女巫調出九成像的化學代糖版紅豆湯，別想砸了我的產線！！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "拿工業果糖冒充外婆手藝還敢理直氣壯？！今天連你的盜版工廠一起轟飛！！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u16_sub_wolf: [
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "嗚哇啊——我的山寨紅豆湯副業也破產了！！你們給我等著，我在帝國王座廳絕對會以完全體討回公道！！"
      }
    ],
    u16_boss_candy: [
      {
        speaker: "糖果女巫・焦糖魔女",
        faction: "enemy",
        side: "right",
        sprite: "candy_witch",
        text: "不、不可能！！那對被我關進薑餅屋的小鬼，怎麼會開出可以一秒變形坦克跟高速機的怪物機甲啊——！！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（焦糖熔爐轟然爆裂，帝國第三道甜度干擾護盾連同盜版糖漿工廠一併化為漫天爆米花煙火！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s16_hansel_vs_candy",
      label: "哥哥漢賽爾 vs 糖果女巫（薑餅重錘報仇！）",
      unitA: "hansel",
      unitB: "candy_witch",
      dialogue: [
        {
          speaker: "哥哥・漢賽爾",
          faction: "player",
          side: "left",
          sprite: "hansel",
          text: "糖果女巫！整天想騙我妹妹進烤箱，這次就讓你嚐嚐十噸重裝薑餅戰錘的滋味！"
        },
        {
          speaker: "糖果女巫・焦糖魔女",
          faction: "enemy",
          side: "right",
          sprite: "candy_witch",
          text: "區區兩塊逃跑的餅乾還敢頂嘴，我把你們烤到焦黑！"
        }
      ]
    },
    {
      id: "s16_gretel_vs_candy",
      label: "妹妹葛蕾特 vs 糖果女巫（高速變形突襲！）",
      unitA: "gretel",
      unitB: "candy_witch",
      dialogue: [
        {
          speaker: "妹妹・葛蕾特",
          faction: "player",
          side: "left",
          sprite: "gretel",
          text: "嘻嘻，變形成高速糖霜機就抓不到我囉！薄荷雙刃把你的烤箱切碎！"
        },
        {
          speaker: "糖果女巫・焦糖魔女",
          faction: "enemy",
          side: "right",
          sprite: "candy_witch",
          text: "好快！！剛才明明還是台重得要死的餅乾坦克，怎麼一眨眼變這麼滑溜？！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 焦糖密林・盜版紅豆湯糖果工廠（第三道護盾）",
      clearPortraits: true,
      speaker: "哥哥・漢賽爾",
      faction: "player",
      side: "left",
      sprite: "hansel",
      text: "葛蕾特抓穩了！我們總算開著偷偷改裝好的雙核變形機撞破工廠大門了——前面由哥哥的【重裝薑餅坦克】扛住砲火！"
    },
    {
      speaker: "妹妹・葛蕾特",
      faction: "player",
      side: "left",
      sprite: "gretel",
      text: "隨時可以喊【🔄 變形】切換成我的【高速糖霜敏捷機】突擊喔！而且哥哥跟我的精神力分開計算，雙倍精神力直接把女巫打傻！"
    },
    {
      speaker: "糖果女巫・焦糖魔女",
      faction: "enemy",
      side: "right",
      sprite: "candy_witch",
      text: "抓回來！！那對兄妹居然偷走工廠建材拼出一台變形機甲！全體封鎖部隊圍上去，別讓他們跟格林義勇隊會合！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "聞到那股刺鼻的化學代糖味就一肚子火！！漢賽爾、葛蕾特，我們來支援你們了！一起把盜版工廠跟第三道護盾夷為平地！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🔥 新機制教學：點選【哥哥・漢賽爾】即可在行動指令中使用【🔄 變形】自由切換為【妹妹・葛蕾特（高速敏捷形態）】！變形依目前 HP 比例換算且不消耗行動回合，兄妹各自擁有獨立 SP！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 糖果屋工廠遺跡（盜版紅豆湯產線徹底炸毀後）",
      clearPortraits: true,
      speaker: "哥哥・漢賽爾",
      faction: "player",
      side: "left",
      sprite: "hansel",
      text: "太痛快啦！謝謝小紅帽跟各位前來救場！以後我們兄妹就帶著這台雙核變形機加入聯軍，扛線跟突襲全包在我們身上！"
    },
    {
      speaker: "妹妹・葛蕾特",
      faction: "player",
      side: "left",
      sprite: "gretel",
      text: "這台雙核機甲可以把哥哥的重裝形態跟我的高速形態隨時互換喔！因為我們共用同一組核心骨架，只要整備師幫其中一邊升級裝甲或動力，另一邊也會同步變強，超划算的！平時集合報到就先交給哥哥代表啦！"
    },
    {
      speaker: "稻草人・史凱爾",
      faction: "player",
      side: "left",
      sprite: "scarecrow",
      text: "順帶一提，我剛從工廠終端機駭出四份絕密座標——在正式殺入帝國最終五重防線前，帝國把許多傳說級的【覺醒武裝藍圖】分別藏在四座強敵鎮守的禁地裡！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "帝國最終防線的敵軍肯定越來越強——我們先去逐一攻破這四座禁地、讓夥伴們覺醒終極武裝，再一口氣總攻帝國核心把外婆接回家！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 16 CLEAR！【糖果屋兄妹（重裝薑餅機 ⇄ 高速糖霜機）】正式登錄格納庫！接下來進入第 17～20 話《傳說武裝覺醒篇》！"
    }
  ]
};

window.SFTW.Stages[16] = window.SFTW.Stage16;
