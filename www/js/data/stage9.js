/**
 * 第九話：《突破！黑森林封鎖線》
 * - 一號機大破後，小紅帽改搭高機動脆皮替代機【紅帽緊急指揮艇 RED-CMD】（HP/裝甲偏弱，但運動性高、移動 6 格超快）隨隊突圍！
 * - 夥伴們掩護小紅帽突破黑魔女追擊隊的封鎖線，得知反派搜查外婆家時無意間發現了《奶奶紅豆湯實驗室》的位置、正趕去強搶百年紅豆湯秘方！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage9 = {
  id: 9,
  maxDeploy: 5,
  forcedUnits: ["redhood", "brickpig"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { id: "u6_redhood_shuttle", forceTemplateKey: "redhood_shuttle" } },
  allySpawnSlots: [{x:1,y:12},{x:3,y:11},{x:2,y:11},{x:3,y:12},{x:2,y:12},{x:1,y:13}],
  title: "第 9 話：突破！黑森林封鎖線",
  shortTitle: "第 9 話：突破！黑森林封鎖線",
  objectiveText: "勝利條件：全滅封鎖部隊（護送小紅帽指揮艇安全突圍，敗北：小紅帽被擊墜或全滅）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty"],
  map: [
    ["F","F","F","P","P","P","R","R","P","P","P","P","F","F","F"],
    ["F","F","P","P","B","P","R","P","P","P","B","P","P","F","F"],
    ["F","P","P","P","P","R","R","P","X","R","R","P","P","P","F"],
    ["P","P","P","R","R","R","P","P","P","R","F","P","P","P","P"],
    ["P","P","R","R","F","P","P","R","R","R","P","B","P","P","P"],
    ["P","P","R","P","P","B","R","R","P","P","P","P","P","F","P"],
    ["P","F","R","P","P","P","R","P","P","X","P","P","P","P","P"],
    ["P","P","R","R","R","R","R","P","F","P","P","R","R","P","P"],
    ["P","P","P","P","P","R","P","P","P","P","B","R","P","P","P"],
    ["P","F","P","B","P","R","P","P","P","P","P","R","P","P","F"],
    ["P","P","P","P","R","R","P","F","P","X","P","P","P","F","F"],
    ["P","P","R","R","R","P","P","P","P","P","P","B","P","F","F"],
    ["F","P","R","P","P","P","F","P","P","P","P","P","F","F","F"],
    ["F","P","P","P","F","P","P","P","P","F","P","P","F","F","F"],
    ["F","F","P","P","P","P","F","P","P","P","F","F","F","F","F"]
  ],

  // 本關小紅帽改搭【紅帽緊急指揮艇 RED-CMD】上陣！高移動高運動性但非常脆皮，需妥善走位與隊友掩護！
  initialUnits: [
    { id: "u6_redhood_shuttle", templateId: "redhood",        x: 1,  y: 12, overrides: { forceTemplateKey: "redhood_shuttle" } },
    { id: "u6_brickpig",        templateId: "brickpig",       x: 3,  y: 11 },
    { id: "u6_pinocchio",       templateId: "pinocchio",      x: 2,  y: 11 },
    { id: "u6_cinderella",      templateId: "cinderella",     x: 3,  y: 12 },
    { id: "u6_sleepingbeauty",  templateId: "sleepingbeauty", x: 2,  y: 12 },
    { id: "u6_strawpig",        templateId: "strawpig",       x: 1,  y: 13, requireUnlocked: "strawpig" },
    // 黑魔女追擊封鎖隊
    { id: "u6_clock_1",  templateId: "clock_knight", x: 7,  y: 10, customName: "追擊發條騎士 A", overrides: { level: 7, maxHp: 4800 } },
    { id: "u6_wolf_1",   templateId: "wolf_demolisher", x: 6, y: 7, customName: "峽谷伏擊砲狼 A", overrides: { level: 7, maxHp: 5200 } },
    { id: "u6_wolf_2",   templateId: "wolf_grunt",   x: 10, y: 10, customName: "峽谷追擊狼兵 B", overrides: { level: 7, maxHp: 4500 } },
    { id: "u6_clock_2",  templateId: "clock_knight", x: 8,  y: 6,  customName: "追擊發條騎士 B", overrides: { level: 7, maxHp: 5300 } },
    { id: "u6_pillow_1", templateId: "pillow_golem", x: 10, y: 8,  customName: "封鎖枕頭守衛 A", overrides: { level: 7, maxHp: 5300 } },
    { id: "u6_pillow_2", templateId: "pillow_golem", x: 10, y: 4,  customName: "封鎖枕頭守衛 B", overrides: { level: 7, maxHp: 5300 } },
    // 本關 BOSS：黑魔女・梅菲絲（追擊指揮官 Lv.7）
    {
      id: "u6_boss_witch",
      templateId: "witch_subboss",
      x: 12,
      y: 2,
      customName: "黑魔女・梅菲絲（追擊隊）",
      overrides: {
        isBoss: true,
        bossTier: "main",
        level: 7,
        maxHp: 11700,
        armor: 148,
        bounty: 6800,
        role: "第 9 話追擊總指揮 BOSS"
      }
    }
  ],

  // 第 3 回合敵方階段開始增援（且當回合即可行動！）
  reinforcements: [
    {
      id: "s6_reinf_enemy_t3",
      trigger: "enemyPhaseStart",
      turn: 2,
      faction: "enemy",
      units: [
        { id: "u6_reinf_1", templateId: "wolf_demolisher", x: 14, y: 8, customName: "攔截餓狼砲兵 A", overrides: { level: 7, maxHp: 5300 } },
        { id: "u6_reinf_2", templateId: "clock_knight",    x: 14, y: 5, customName: "攔截發條騎士 B", overrides: { level: 7, maxHp: 5300 } }
      ],
      dialogue: [
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "哼，別想靠那台玩具指揮艇溜過去！攔截部隊已經從側翼繞過來堵死峽谷出口了！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "指揮艇的高速雷達抓到右側增援了！大家別被包抄，我靠高移動速度拉開距離支援，掩護就靠各位了！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u6_boss_witch: [
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "什麼？！少了紅帽一號機，你們居然還能突破我的荊棘封鎖網？！……哼，隨你們吧！剛剛搜查外婆家時，我們無意間翻出了【奶奶紅豆湯實驗室】的位置——聽說那份能讓機甲暴走的百年紅豆湯秘方就藏在那裡！我馬上先去圍住實驗室，等沃爾夫帶人來把秘方跟鍋爐整套搶回帝國！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（黑魔女化作翠綠閃光撤離，火速飛往藏著紅豆湯秘方——與紅帽二號機的《奶奶紅豆湯實驗室》！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s6_red_shuttle_vs_witch",
      label: "小紅帽（指揮艇） vs 黑魔女",
      unitA: "redhood",
      unitB: "witch_subboss",
      dialogue: [
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "哈哈哈，沒了一號機就只敢開一台薄得像紙的指揮艇出來嗎？我一根紡錘就能把你戳破！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "先打得中我再說吧！這台指揮艇別的不行，飆車閃子彈可比你的掃把還靈活！"
        }
      ]
    },
    {
      id: "s6_sleep_vs_witch",
      label: "睡美人 vs 黑魔女（親自討電費！）",
      unitA: "sleepingbeauty",
      unitB: "witch_subboss",
      dialogue: [
        {
          speaker: "睡美人・奧蘿拉",
          faction: "player",
          side: "left",
          sprite: "sleepingbeauty",
          text: "黑魔女！終於讓我逮到你了！偷接我床墊底下的電表還幫著抓走小紅帽外婆，今天不把你打成熊貓眼我絕不回頭睡覺！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "吵死了！不過是一台移動雙人床，看我的詛咒紡錘把你的彈簧床墊拆得稀巴爛！"
        }
      ]
    },
    {
      id: "s6_brick_vs_witch",
      label: "豬三弟 vs 黑魔女（坦克護送宣言）",
      unitA: "brickpig",
      unitB: "witch_subboss",
      dialogue: [
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "少了紅帽一號機，你們竟然敢派一台建築工地機甲當領隊？真是笑死人了！"
        },
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "少看扁人了！在小紅帽順利換乘二號機之前，最前排由我磚屋王一肩扛起，絕不讓你們傷到指揮艇一根寒毛！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 黑森林西側峽谷｜前往奶奶紅豆湯實驗室途中",
      clearPortraits: true,
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "從外婆家緊急撤退後，小紅帽換乘了格納庫備用的輕型【紅帽緊急指揮艇 RED-CMD】，與夥伴們一同朝外婆紙條指示的《奶奶紅豆湯實驗室》疾馳……"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "這台備用指揮艇操作起來好輕快！雖然裝甲薄得像紙糊的、武器也只有牽制雷射，但雙引擎推進速度跟閃避性能超級靈活！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "小紅帽千萬別拿指揮艇硬扛砲火啊！前面由我磚屋王扛著，你善用高移動力跟運動性在後方支援、真被打到就開【毅力】穩住就對了！"
    },
    {
      speaker: "黑魔女・梅菲絲",
      faction: "enemy",
      side: "right",
      sprite: "witch_subboss",
      text: "呵呵呵，果然被我攔在峽谷口了！沒了紅帽一號機，竟然只剩一台毫無裝甲的偵察指揮艇？封鎖部隊全軍列陣，先把那台指揮艇擊落！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "哇，黑魔女居然親自帶隊堵路！放心吧小紅帽，我發誓今天我一發都不會打歪（卡擦——鼻子微伸）……咳，大家掩護指揮艇殺出去！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "一定要平安突破封鎖線，趕去取回紅帽二號機！各位，全機突圍開始！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "本關小紅帽駕駛【紅帽緊急指揮艇 RED-CMD】出戰！HP 與裝甲較低、但移動 6 格且運動性高達 106，善用高速走位與隊友掩護突破封鎖線！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 峽谷出口（突破黑魔女封鎖線後）",
      clearPortraits: true,
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "哈啊……總算把封鎖線撕開了！但剛剛黑魔女撤退時說什麼……他們搜查外婆家時無意間發現了《奶奶紅豆湯實驗室》的位置？！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "幸好他們似乎只知道那裡藏著百年紅豆湯秘方，根本不知道二號機也在實驗室底下！黑魔女為了完好搶走秘方，已經先帶隊去圍住實驗室，等大野狼調搬運隊過去抄家了！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "太好了，他們還沒發現二號機！但也絕不能讓那群壞蛋搶走外婆的紅豆湯秘方，更不能讓他們在實驗室裡亂翻！趁大野狼還沒趕到前，大家快幫我殺出一條路——我立刻開指揮艇衝進實驗室把二號機開出來！"
    },
    {
      speaker: "睡美人・奧蘿拉",
      faction: "player",
      side: "left",
      sprite: "sleepingbeauty",
      text: "沒問題！指揮艇速度最快，我們負責打通包圍網，你直接衝進實驗室把二號機搶先啟動，順便保住外婆的紅豆湯！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 9 CLEAR！眾人火速趕往《奶奶紅豆湯實驗室》！整備後迎接第 10 話《赤紅的繼承者》！"
    }
  ]
};

window.SFTW.Stages[9] = window.SFTW.Stage9;
