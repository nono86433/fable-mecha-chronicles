/**
 * 第六話：《傷兵撤退戰！沒有紅帽的突圍，奔赴祕密工坊！》
 * - 本關【小紅帽因負傷＆一號機大破無法出戰】，但全程於通訊頻道參與劇情與指揮！
 * - 夥伴們獨當一面突破黑魔女與繼母追擊隊的封鎖線，護送小紅帽前往外婆藏放【紅帽二號機】的廢棄磨坊工坊！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage6 = {
  id: 6,
  title: "第 6 話：突破！黑森林封鎖線",
  shortTitle: "第 6 話：突破！黑森林封鎖線",
  objectiveText: "勝利條件：全滅封鎖部隊（本關小紅帽負傷無法出戰，敗北：我方全滅）",
  allowRedhoodDefeat: true,
  width: 10,
  height: 8,
  unlockOnStart: ["brickpig", "cinderella", "sleepingbeauty"],
  map: [
    ["F", "F", "P", "P", "R", "R", "P", "P", "F", "F"],
    ["F", "P", "B", "P", "R", "P", "P", "B", "P", "F"],
    ["P", "P", "P", "R", "R", "X", "R", "R", "P", "P"],
    ["P", "R", "R", "R", "P", "P", "R", "F", "P", "P"],
    ["P", "R", "F", "P", "P", "R", "R", "P", "B", "P"],
    ["P", "R", "P", "B", "R", "R", "P", "P", "P", "P"],
    ["F", "P", "P", "P", "X", "P", "F", "P", "P", "F"],
    ["F", "F", "P", "P", "P", "P", "P", "P", "F", "F"]
  ],

  // 本關刻意不派小紅帽出戰！由夥伴們獨當一面護送她突破帝國封鎖！
  initialUnits: [
    { id: "u6_brickpig",       templateId: "brickpig",       x: 2, y: 5 },
    { id: "u6_pinocchio",      templateId: "pinocchio",      x: 1, y: 5 },
    { id: "u6_cinderella",     templateId: "cinderella",     x: 2, y: 4 },
    { id: "u6_sleepingbeauty", templateId: "sleepingbeauty", x: 1, y: 4 },
    { id: "u6_strawpig",       templateId: "strawpig",       x: 1, y: 6, requireUnlocked: "strawpig" },
    // 黑魔女與繼母追擊封鎖隊（多元敵方兵種）
    { id: "u6_clock_1",  templateId: "clock_knight", x: 5, y: 5, customName: "追擊發條騎士 A", overrides: { level: 6 } },
    { id: "u6_clock_2",  templateId: "clock_knight", x: 5, y: 3, customName: "追擊發條騎士 B", overrides: { level: 6 } },
    { id: "u6_pillow_1", templateId: "pillow_golem", x: 7, y: 4, customName: "封鎖枕頭守衛 A", overrides: { level: 6 } },
    { id: "u6_pillow_2", templateId: "pillow_golem", x: 6, y: 2, customName: "封鎖枕頭守衛 B", overrides: { level: 6 } },
    // 本關小 BOSS：黑魔女・梅菲絲（追擊指揮官 Lv.7）
    {
      id: "u6_boss_witch",
      templateId: "witch_subboss",
      x: 8,
      y: 2,
      customName: "黑魔女・梅菲絲（追擊隊）",
      overrides: {
        isBoss: true,
        bossTier: "main",
        level: 7,
        maxHp: 2200,
        armor: 124,
        bounty: 6800,
        role: "第 6 話追擊總指揮 BOSS"
      }
    }
  ],

  // 第 3 回合敵方階段開始增援（且當回合即可行動！）
  reinforcements: [
    {
      id: "s6_reinf_enemy_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u6_reinf_1", templateId: "wolf_demolisher", x: 9, y: 5, customName: "攔截餓狼砲兵 A", overrides: { level: 6 } },
        { id: "u6_reinf_2", templateId: "clock_knight",    x: 9, y: 3, customName: "攔截發條騎士 B", overrides: { level: 6 } }
      ],
      dialogue: [
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "哼，別想逃去西邊磨坊！帝國攔截部隊已經從側翼繞過來堵死退路了！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "（無線電通訊）大家小心右側高地！雖然我現在沒機甲能上前線，但我正盯著雷達幫你們報敵人動向，別被包抄了！"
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
        text: "什麼？！少了紅帽一號機，你們這群傢伙居然還能突破我的荊棘封鎖網？！……哼，沒關係，沃爾夫已經帶著黑核強襲隊先一步趕去磨坊了，你們去了也是自投羅網！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（黑魔女化作翠綠閃光撤離，往西邊廢棄磨坊方向飛去！）"
      }
    ]
  },

  battleDialogues: [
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
          text: "少看扁人了！在小紅帽拿到新機甲回來前，這支隊伍的最前排由我磚屋王一肩扛起！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 黑森林西側峽谷｜前往祕密紅豆工坊途中",
      clearPortraits: true,
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "從外婆家緊急撤退後，眾人護送著負傷的小紅帽，依照紙條座標趕往西邊廢棄磨坊底下的『外婆祕密工坊』……"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "（坐在運輸車內透過無線電通訊）嗚……真不甘心，大家都在外面拚命，我卻因為一號機報廢加上手臂包紮，只能躲在後方拿對講機……"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "別自責啦！前面幾場都是你帶頭衝，現在輪到我這台鋼筋水泥魔神幫你擋子彈了！你專心養傷準備接手二號機就好！"
    },
    {
      speaker: "黑魔女・梅菲絲",
      faction: "enemy",
      side: "right",
      sprite: "witch_subboss",
      text: "呵呵呵，果然被我猜中逃跑路線了！失去主力機的小隊就像沒牙的老虎——封鎖部隊全軍列陣，把他們連同那台傷兵運輸車一起解決掉！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "哇，黑魔女居然親自帶隊堵路！放心吧小紅帽，我發誓今天我一發都不會打歪（卡擦——鼻子微伸）……咳，總之大家一起開出一條血路吧！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "我們一定要把小紅帽平安送到祕密工坊！各位，全機突圍開始！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "本關【小紅帽無法出戰】，請由其餘夥伴合力突破黑魔女的追擊封鎖線！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 西邊廢棄磨坊外圍（突破封鎖線後）",
      clearPortraits: true,
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "哈啊……總算把黑魔女逼退了！大家快看前面那座偽裝成廢棄磨坊的建築——這就是外婆紙條上寫的『祕密紅豆工坊』！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "（從運輸車跳下來，手臂繃帶已重新綁緊）太好了，大家真的幫我撐過來了！我馬上進去把外婆藏起來的【紅帽二號機 RED-02】啟動出來！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "等等！雷達偵測到一股強烈黑核反應正在高速接近——剛才黑魔女說大野狼已經搶先一步追蹤到磨坊，他們想在二號機啟動前連工坊一起炸毀！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "二號機的反應爐預熱還需要一點時間！各位，請再幫我守住工坊大門一回合——等二號機覺醒，我就立刻衝出去把大野狼那筆帳連本帶利討回來！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 6 CLEAR！眾人成功抵達外婆祕密工坊！整備後迎接第 7 話《赤紅覺醒！紅帽二號機 RED-02 降臨！》！"
    }
  ]
};

window.SFTW.Stages[6] = window.SFTW.Stage6;
