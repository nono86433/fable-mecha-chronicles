/**
 * 第九話：《茶會失控！懷錶兔的量子時間迷宮》
 * - 20 話長篇戰役「大陸解放篇」第二戰！15×15 大型戰場！
 * - 新童話夥伴：愛麗絲・汪德蘭（懷錶量子機 CHRONO-RABBIT）——超高機動爆擊王牌！
 * - 雙幹部聯合作戰：小 BOSS 黑魔女・梅菲絲 ＋ 大 BOSS 壞皇后・米勒 聯手企圖奪取奇境時間核心！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage13 = {
  id: 13,
  maxDeploy: 6,
  forcedUnits: ["redhood"],
  stageGuestUnits: ["alice"],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:7,y:7},{x:7,y:12},{x:6,y:12},{x:7,y:11},{x:8,y:12},{x:5,y:11},{x:9,y:11}],
  title: "第 13 話：奇境的量子茶會",
  shortTitle: "第 13 話：奇境的量子茶會",
  objectiveText: "勝利條件：保護愛麗絲並擊退壞皇后與黑魔女聯軍（敗北：小紅帽或愛麗絲被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite"],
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
    // 愛麗絲位於中央茶會廣場，主角聯軍自南方進場支援！
    { id: "u9_alice",          templateId: "alice",          x: 7,  y: 7  },
    { id: "u9_redhood",        templateId: "redhood",        x: 7,  y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u9_snowwhite",      templateId: "snowwhite",      x: 6,  y: 12 },
    { id: "u9_brickpig",       templateId: "brickpig",       x: 7,  y: 11 },
    { id: "u9_pinocchio",      templateId: "pinocchio",      x: 8,  y: 12 },
    { id: "u9_cinderella",     templateId: "cinderella",     x: 5,  y: 11 },
    { id: "u9_sleepingbeauty", templateId: "sleepingbeauty", x: 9,  y: 11 },
    { id: "u9_strawpig",       templateId: "strawpig",       x: 7,  y: 13, requireUnlocked: "strawpig" },
    // 壞皇后＋黑魔女聯軍（多勢力混合部隊）
    { id: "u9_apple_1",  templateId: "apple_drone",  x: 4,  y: 5, customName: "毒蘋果先鋒機 A", overrides: { level: 9, maxHp: 4400 } },
    { id: "u9_apple_3",  templateId: "wolf_demolisher", x: 7, y: 4, customName: "茶會強襲砲狼 A", overrides: { level: 9, maxHp: 4900 } },
    { id: "u9_apple_4",  templateId: "pillow_golem", x: 7, y: 2, customName: "魔鏡近衛枕頭兵 B", overrides: { level: 9, maxHp: 5500 } },
    { id: "u9_apple_2",  templateId: "apple_drone",  x: 10, y: 5, customName: "毒蘋果先鋒機 B", overrides: { level: 9, maxHp: 4600 } },
    { id: "u9_pillow_1", templateId: "pillow_golem", x: 3,  y: 8, customName: "奇境催眠枕頭兵 A", overrides: { level: 9, maxHp: 4600 } },
    { id: "u9_clock_1",  templateId: "clock_knight", x: 11, y: 8, customName: "奇境封鎖發條兵 B", overrides: { level: 9, maxHp: 4600 } },
    // 小 BOSS：黑魔女・梅菲絲（Lv.8）
    {
      id: "u9_subboss_witch",
      templateId: "witch_subboss",
      x: 4,
      y: 2,
      customName: "黑魔女・梅菲絲（時間干擾）",
      overrides: {
        isBoss: true,
        bossTier: "sub",
        level: 8,
        maxHp: 10400,
        armor: 146,
        bounty: 7200,
        role: "第 13 話小 BOSS・奇境聯軍副指揮"
      }
    },
    // 大 BOSS：壞皇后・米勒（強化魔鏡型 Lv.10）
    {
      id: "u9_mainboss_queen",
      templateId: "evilqueen",
      x: 10,
      y: 2,
      customName: "壞皇后・米勒（強化魔鏡型）",
      overrides: {
        isBoss: true,
        bossTier: "main",
        level: 10,
        maxHp: 15500,
        armor: 168,
        bounty: 12500,
        role: "第 13 話大 BOSS・奇境時間核心掠奪者"
      }
    }
  ],

  reinforcements: [
    {
      id: "s9_reinf_enemy_t4",
      trigger: "enemyPhaseStart",
      turn: 2,
      faction: "enemy",
      units: [
        { id: "u9_reinf_1", templateId: "apple_drone",     x: 7,  y: 0, customName: "增援毒蘋果機", overrides: { level: 9, maxHp: 4600 } },
        { id: "u9_reinf_2", templateId: "wolf_demolisher", x: 14, y: 4, customName: "帝國重砲支援狼", overrides: { level: 9, maxHp: 4600 } }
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
          text: "哼，叫多少人來都抓不到我啦！懷錶加速齒輪全開，大家跟著我的節奏一口氣反擊！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u9_subboss_witch: [
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "嘖……連奇境的時間加速都這麼難纏！皇后，這裡快守不住了，我們先撤回第二道帝國防線！"
      }
    ],
    u9_mainboss_queen: [
      {
        speaker: "壞皇后・米勒",
        faction: "enemy",
        side: "right",
        sprite: "evilqueen",
        text: "氣死我了！！白雪跟紅帽就算了，現在又多一個拿懷錶砍人的小丫頭！你們等著！雖然我問魔鏡『帝國最終要塞裡誰最強』的時候，鏡子竟然照出一位繫著圍裙熬紅豆湯的神秘老奶奶……不管怎樣，最終要塞裡絕對有你們過不去的終極大頭目！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（壞皇后啟動緊急傳送撤離奇境廣場，留下時間核心的加密座標碎片！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s9_alice_vs_queen",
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
    },
    {
      id: "s9_snow_vs_queen_s9",
      label: "白雪公主 vs 壞皇后（再戰魔鏡！）",
      unitA: "snowwhite",
      unitB: "evilqueen",
      dialogue: [
        {
          speaker: "白雪公主・史諾",
          faction: "player",
          side: "left",
          sprite: "snowwhite",
          text: "壞皇后，礦坑還沒修好你又跑到奇境來搗亂，這次絕不會讓你輕鬆逃掉！"
        },
        {
          speaker: "壞皇后・米勒",
          faction: "enemy",
          side: "right",
          sprite: "evilqueen",
          text: "哼，多說無益！這次我的魔鏡女皇號可是緊急強化過火力，接招吧！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 西境・奇境量子茶會廣場",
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
      text: "梅菲絲，只要搶下這座奇境的量子懷錶核心，帝國總部外圍的時間護盾就萬無一失了！"
    },
    {
      speaker: "黑魔女・梅菲絲",
      faction: "enemy",
      side: "right",
      sprite: "witch_subboss",
      text: "小心，紅帽一行人跟白雪公主已經追過來了！全軍展開十字防線，把他們通通留在這座迷宮裡！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "前面那台裝著大懷錶的藍色機甲正在被壞皇后跟黑魔女圍攻！大家立刻展開陣形掩護她！"
    },
    {
      speaker: "愛麗絲・汪德蘭",
      faction: "player",
      side: "left",
      sprite: "alice",
      text: "喔喔！是傳說中把大野狼揍飛的紅帽二號機嗎？太好了，一起把這群打擾下午茶的壞蛋通通切開吧！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "第 13 話開戰！新夥伴【愛麗絲（懷錶量子機）】擁有超高運動性 96 與高爆擊光束劍，聯手擊潰雙幹部！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 奇境量子茶會廣場（擊退帝國雙幹部後）",
      clearPortraits: true,
      speaker: "愛麗絲・汪德蘭",
      faction: "player",
      side: "left",
      sprite: "alice",
      text: "耶！總算把壞皇后跟黑魔女都趕跑了！雖然今天三點鐘下午茶泡湯了，但我決定了——在把黑童話帝國徹底打倒、救出小紅帽外婆之前，我也要跟著你們一起出擊！"
    },
    {
      speaker: "白雪公主・史諾",
      faction: "player",
      side: "left",
      sprite: "snowwhite",
      text: "太可靠了！加上我們剛截獲的座標情報，帝國總部前還有好幾座區域要塞與未知的童話勢力等著我們去解放呢。"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "嗯！夥伴越來越多，力量也越來越強——不管前面還有多少場硬仗，我們一定會一路推進到帝國最終要塞，把外婆平平安安救回來！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 13 CLEAR！【愛麗絲（懷錶量子機）】正式加入格納庫！（全長 20 話長篇戰役目前實裝至第 13 話，後續第 14～20 話帝國四天王與最終要塞決戰持續擴充中！）"
    }
  ]
};

window.SFTW.Stages[13] = window.SFTW.Stage13;
