/**
 * 第八話：《魔鏡的審美審判！七矮人水晶礦坑保衛戰》
 * - 20 話長篇戰役「大陸解放篇」首戰！15×15 大型戰場！
 * - 新童話夥伴：白雪公主・史諾（魔鏡白雪號 SNOW-MIRROR）——與七矮人守護水晶礦場，因共同對抗帝國理念正式加盟！
 * - 新敵軍勢力：帝國四天王之一【壞皇后・米勒（毒蘋果女皇號）】＋【毒蘋果自走機 APPLE-BOT】！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage12 = {
  id: 12,
  maxDeploy: 6,
  forcedUnits: ["redhood"],
  stageGuestUnits: ["snowwhite"],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:7,y:7},{x:7,y:12},{x:6,y:11},{x:8,y:11},{x:5,y:12},{x:9,y:12},{x:7,y:13}],
  title: "第 12 話：白雪與七矮人的水晶礦坑",
  shortTitle: "第 12 話：白雪與七矮人的水晶礦坑",
  objectiveText: "勝利條件：擊退壞皇后與毒蘋果軍團，守住礦坑（敗北：小紅帽或白雪公主被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig"],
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
    // 白雪公主於礦坑中線死守，紅帽二號機與夥伴從南方馳援！
    { id: "u8_snowwhite",      templateId: "snowwhite",      x: 7,  y: 7  },
    { id: "u8_redhood",        templateId: "redhood",        x: 7,  y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u8_brickpig",       templateId: "brickpig",       x: 6,  y: 11 },
    { id: "u8_pinocchio",      templateId: "pinocchio",      x: 8,  y: 11 },
    { id: "u8_cinderella",     templateId: "cinderella",     x: 5,  y: 12 },
    { id: "u8_sleepingbeauty", templateId: "sleepingbeauty", x: 9,  y: 12 },
    { id: "u8_strawpig",       templateId: "strawpig",       x: 7,  y: 13, requireUnlocked: "strawpig" },
    // 壞皇后與毒蘋果無人機大隊
    { id: "u8_apple_1", templateId: "apple_drone", x: 5,  y: 4, customName: "毒蘋果無人機 A", overrides: { level: 8, maxHp: 4200 } },
    { id: "u8_apple_5", templateId: "pillow_golem", x: 4,  y: 8, customName: "礦場重甲枕頭兵 A", overrides: { level: 8, maxHp: 5300 } },
    { id: "u8_apple_6", templateId: "wolf_demolisher", x: 10, y: 8, customName: "礦場攻堅砲狼 B", overrides: { level: 8, maxHp: 4800 } },
    { id: "u8_apple_2", templateId: "apple_drone", x: 9,  y: 4, customName: "毒蘋果無人機 B", overrides: { level: 8, maxHp: 4300 } },
    { id: "u8_apple_3", templateId: "apple_drone", x: 3,  y: 6, customName: "毒蘋果無人機 C", overrides: { level: 8, maxHp: 4300 } },
    { id: "u8_apple_4", templateId: "apple_drone", x: 11, y: 6, customName: "毒蘋果無人機 D", overrides: { level: 8, maxHp: 4300 } },
    { id: "u8_clock_1", templateId: "clock_knight", x: 7, y: 3, customName: "皇后護衛發條兵", overrides: { level: 8, maxHp: 4300 } },
    // 大 BOSS：壞皇后・米勒（四天王級 Lv.9）
    {
      id: "u8_boss_queen",
      templateId: "evilqueen",
      x: 7,
      y: 1,
      customName: "壞皇后・米勒（魔鏡女皇）",
      overrides: {
        isBoss: true,
        bossTier: "main",
        level: 9,
        maxHp: 14200,
        armor: 162,
        bounty: 11000
      }
    }
  ],

  reinforcements: [
    {
      id: "s8_reinf_enemy_t4",
      trigger: "enemyPhaseStart",
      turn: 2,
      faction: "enemy",
      units: [
        { id: "u8_reinf_a1", templateId: "apple_drone", x: 0,  y: 3, customName: "增援毒蘋果機 A", overrides: { level: 9, maxHp: 4500 } },
        { id: "u8_reinf_a2", templateId: "apple_drone", x: 14, y: 3, customName: "增援毒蘋果機 B", overrides: { level: 9, maxHp: 4500 } }
      ],
      dialogue: [
        {
          speaker: "壞皇后・米勒",
          faction: "enemy",
          side: "right",
          sprite: "evilqueen",
          text: "哼！你們竟然敢刮花我完美的魔鏡塗裝？備用毒蘋果無人機隊，從礦坑兩翼給我包抄上去！"
        },
        {
          speaker: "白雪公主・史諾",
          faction: "player",
          side: "left",
          sprite: "snowwhite",
          text: "兩側高地出現新的無人機反應！大家別慌，我的『魔鏡折射光束槍』射程很長，會在中距離幫各位精準點射！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u8_boss_queen: [
      {
        speaker: "壞皇后・米勒",
        faction: "enemy",
        side: "right",
        sprite: "evilqueen",
        text: "不可能！！魔鏡明明保證我今天戰力顏值雙料第一的……可惡，這台赤紅二號機跟那台水晶鏡機聯手怎麼這麼棘手！我先退往奇境前哨站重整旗鼓！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（毒蘋果女皇號拋出紫色煙幕彈，狼狽撤離七矮人水晶礦場！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s8_snow_vs_queen",
      label: "白雪公主 vs 壞皇后（魔鏡宿敵對決！）",
      unitA: "snowwhite",
      unitB: "evilqueen",
      dialogue: [
        {
          speaker: "壞皇后・米勒",
          faction: "enemy",
          side: "right",
          sprite: "evilqueen",
          text: "白雪！每次問魔鏡全大陸誰最受歡迎，螢幕都給我跳出你跟七矮人礦業的年度財報！今天我就要連礦坑帶機甲一起沒收！"
        },
        {
          speaker: "白雪公主・史諾",
          faction: "player",
          side: "left",
          sprite: "snowwhite",
          text: "皇后陛下，礦場是七位矮人合法採礦、按時繳稅經營的！亂丟過期毒蘋果已經違反環評法，請吃我一記水晶稜鏡光束！"
        }
      ]
    },
    {
      id: "s8_red2_vs_queen",
      label: "小紅帽（二號機） vs 壞皇后",
      unitA: "redhood",
      unitB: "evilqueen",
      dialogue: [
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "你就是黑童話帝國的四天王之一嗎？快老實交代外婆被你們關在哪裡！"
        },
        {
          speaker: "壞皇后・米勒",
          faction: "enemy",
          side: "right",
          sprite: "evilqueen",
          text: "區區送紅豆湯的小丫頭也敢直視本皇后的魔鏡？想進帝國核心救人，先過我毒蘋果導彈這一關！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 北方・七矮人水晶礦業基地",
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
      text: "呵呵呵，白雪，只要把你的高純度水晶礦脈全部搶過來，帝國核心的最終護盾就能完工了！毒蘋果軍團，全軍壓上！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "白雪公主，我們收到求救訊號趕來支援了！紅帽二號機與格林童話義勇隊，立刻投入戰線！"
    },
    {
      speaker: "白雪公主・史諾",
      faction: "player",
      side: "left",
      sprite: "snowwhite",
      text: "太感謝你們了！我們一起把壞皇后的毒蘋果軍團趕出礦區！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "第 12 話開戰！新夥伴【白雪公主・史諾（魔鏡白雪號）】具備 2–4 格遠程高命中狙擊火力，合力擊潰壞皇后！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 七矮人水晶礦場（擊退壞皇后軍團後）",
      clearPortraits: true,
      speaker: "白雪公主・史諾",
      faction: "player",
      side: "left",
      sprite: "snowwhite",
      text: "呼……礦場總算保住了！七矮人們也傳來消息，這批水晶本來是帝國拿來強化最終要塞護盾的關鍵材料。"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "原來帝國四天王一直在各地強搶資源……白雪公主，既然我們共同的敵人都是黑童話帝國，要不要跟我們一起並肩作戰，徹底瓦解他們的四道護盾？"
    },
    {
      speaker: "白雪公主・史諾",
      faction: "player",
      side: "left",
      sprite: "snowwhite",
      text: "正合我意！就算只是為了不讓壞皇后三天兩頭跑來礦坑倒毒蘋果，我也必須親自把黑童話帝國連根拔起。請讓我與魔鏡白雪號正式加入聯軍！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "太棒了，我們隊伍越來越有正規軍的氣勢了！欸，壞皇后剛剛撤退的方向，是西邊的『奇境量子茶會』區域喔！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 12 CLEAR！【白雪公主・史諾（魔鏡白雪號）】正式加入格納庫！整備後追蹤壞皇后前往第 13 話《奇境的量子茶會》！"
    }
  ]
};

window.SFTW.Stages[12] = window.SFTW.Stage12;
