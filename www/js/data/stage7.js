/**
 * 第七話：《赤紅覺醒！傳說後繼機 RED-02 降臨！》
 * - 第 1 回合：夥伴們死守外婆祕密工坊外圍，替小紅帽爭取二號機啟動時間！
 * - 第 2 回合我方階段開始：【紅帽二號機 RED-02・赤紅獵手】震撼覺醒增援！
 *   → 100% 繼承一號機的所有改造等級、同駕駛員小紅帽等級與六維屬性不變、機體基礎性能與武裝全面大躍進！
 * - 雙 BOSS 復仇戰：小 BOSS 黑魔女・梅菲絲 ＋ 大 BOSS 大野狼・沃爾夫（黑核超載型）！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage7 = {
  id: 7,
  title: "第 7 話：赤紅的繼承者",
  shortTitle: "第 7 話：赤紅的繼承者",
  objectiveText: "勝利條件：死守工坊並以覺醒的【紅帽二號機】擊潰黑核大野狼與敵軍！",
  allowRedhoodDefeat: false, // 二號機登場前無紅帽不判輸，登場後小紅帽被擊墜才敗北
  width: 10,
  height: 8,
  unlockOnStart: ["brickpig", "cinderella", "sleepingbeauty"],
  map: [
    ["F", "B", "P", "P", "P", "R", "R", "P", "F", "F"],
    ["H", "R", "R", "B", "P", "R", "P", "P", "P", "F"],
    ["P", "P", "R", "P", "P", "R", "X", "P", "B", "P"],
    ["P", "B", "R", "R", "R", "R", "P", "P", "R", "P"],
    ["P", "P", "P", "F", "P", "R", "R", "R", "R", "P"],
    ["F", "P", "B", "P", "P", "X", "P", "F", "R", "P"],
    ["F", "P", "P", "P", "F", "P", "P", "P", "R", "F"],
    ["F", "F", "P", "P", "P", "P", "F", "P", "F", "F"]
  ],

  // 第 1 回合小紅帽在工坊 (0,1) 內進行最終啟動，第 2 回合開著 RED-02 破門而出！
  initialUnits: [
    { id: "u7_brickpig",       templateId: "brickpig",       x: 3, y: 2 },
    { id: "u7_pinocchio",      templateId: "pinocchio",      x: 2, y: 3 },
    { id: "u7_cinderella",     templateId: "cinderella",     x: 3, y: 4 },
    { id: "u7_sleepingbeauty", templateId: "sleepingbeauty", x: 2, y: 1 },
    { id: "u7_strawpig",       templateId: "strawpig",       x: 2, y: 5, requireUnlocked: "strawpig" },
    // 敵方工坊強襲部隊
    { id: "u7_wolf_1",   templateId: "wolf_demolisher", x: 6, y: 4, customName: "黑核突擊狼 A", overrides: { level: 6 } },
    { id: "u7_wolf_2",   templateId: "wolf_demolisher", x: 6, y: 1, customName: "黑核突擊狼 B", overrides: { level: 6 } },
    { id: "u7_pillow_1", templateId: "pillow_golem",    x: 7, y: 5, customName: "護衛枕頭兵 A", overrides: { level: 6 } },
    { id: "u7_clock_1",  templateId: "clock_knight",    x: 7, y: 3, customName: "帝國發條騎士", overrides: { level: 6 } },
    // 小 BOSS：黑魔女・梅菲絲（Lv.7）
    {
      id: "u7_subboss_witch",
      templateId: "witch_subboss",
      x: 8,
      y: 4,
      customName: "黑魔女・梅菲絲（支援型）",
      overrides: {
        isBoss: true,
        bossTier: "sub",
        level: 7,
        maxHp: 2250,
        armor: 126,
        bounty: 6000,
        role: "第 7 話小 BOSS・工坊包圍副指揮"
      }
    },
    // 大 BOSS：大野狼・沃爾夫（黑核超載完全體 Lv.8）
    {
      id: "u7_mainboss_wolf",
      templateId: "wolf_boss_s2",
      x: 8,
      y: 2,
      customName: "大野狼・沃爾夫（黑核完全體）",
      overrides: {
        isBoss: true,
        bossTier: "main",
        level: 8,
        maxHp: 2900,
        armor: 140,
        bounty: 9500,
        role: "第 7 話大 BOSS・一號機仇敵"
      }
    }
  ],

  // 第 2 回合我方階段開始：【紅帽二號機 RED-02・赤紅獵手】震撼覺醒增援！
  reinforcements: [
    {
      id: "s7_reinf_redhood_mk2",
      trigger: "playerPhaseStart",
      turn: 2,
      activateRedhoodMk2: true,
      unit: { id: "u7_redhood_mk2", templateId: "redhood", x: 1, y: 1 },
      dialogue: [
        {
          scene: "📍 祕密紅豆工坊地下閘門・全面開啟！",
          speaker: "旁白",
          faction: "neutral",
          side: "none",
          text: "（轟隆隆隆——！！工坊大門爆發出熾熱的赤紅粒子光柱，一對燃燒般的紅蓮光翼衝破濃煙直上雲霄！）"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "久等了各位！外婆留下來的傳說後繼機——『紅帽二號機 RED-02・赤紅獵手』，糖分反應爐出力 200%，啟動完畢！"
        },
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "喔喔喔！這裝甲光澤、這對赤紅雙斧跟光翼披風也太帥了吧！！小紅帽，歡迎回到最前線！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "什、什麼鬼東西？！你的一號機明明已經被我的黑核砲打成廢鐵了，怎麼冒出一台更可怕的紅色怪物啊？！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "大野狼，一號機的所有改造數據都完整移植進二號機裡了——上回偷襲我跟抓走外婆的帳，現在就用外婆祕傳【紅蓮爆炎斬】一次算清！"
        },
        {
          speaker: "系統提示",
          faction: "neutral",
          side: "none",
          text: "🔥【紅帽二號機 RED-02】正式換乘加入！完整繼承一號機全部改造階段與小紅帽六維屬性，基礎性能與全新三種武裝全面大幅提升！"
        }
      ]
    },
    {
      id: "s7_reinf_enemy_t4",
      trigger: "enemyPhaseStart",
      turn: 4,
      faction: "enemy",
      units: [
        { id: "u7_reinf_e1", templateId: "wolf_demolisher", x: 9, y: 3, customName: "帝國救援砲兵 A", overrides: { level: 7 } },
        { id: "u7_reinf_e2", templateId: "clock_knight",    x: 9, y: 6, customName: "帝國救援發條兵 B", overrides: { level: 7 } }
      ],
      dialogue: [
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "這台二號機火力太扯了！快把備援部隊全部叫進來撐住陣線！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u7_subboss_witch: [
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "難以置信……連黑核強襲隊都擋不住那台赤紅二號機！看來只能退回黑童話帝國總部啟動最終防衛陣了！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（黑魔女見勢不妙，連忙張開傳送陣逃往帝國總部！）"
      }
    ],
    u7_mainboss_wolf: [
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "嗚啊啊啊——我的黑核完全體居然被一斧劈成兩半！！那個送外賣的外婆到底是什麼怪物工程師啊！！救命啊先逃回總部——！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（大野狼的黑核機甲徹底解體冒煙，彈射逃生艙一路旋轉著朝黑童話帝國總部飛去！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s7_red2_vs_wolf",
      label: "紅帽二號機・小紅帽 vs 黑核大野狼（雪恥對決！）",
      unitA: "redhood",
      unitB: "wolf_boss_s2",
      dialogue: [
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "大野狼！還記得兩話前你在外婆家門口偷襲一號機的那一砲嗎？今天換我用二號機正面把你的黑核劈碎！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "咕唔……別小看帝國賜予我的黑核完全體！既然能打爆你一號機一次，我就能再打爆你二號機第二次！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "少說大話！這台機體裝滿了外婆的心血跟大家的怒火——接招吧！"
        }
      ]
    },
    {
      id: "s7_cindy_vs_wolf",
      label: "灰姑娘 vs 黑核大野狼",
      unitA: "cinderella",
      unitB: "wolf_boss_s2",
      dialogue: [
        {
          speaker: "灰姑娘・辛德瑞拉",
          faction: "player",
          side: "left",
          sprite: "cinderella",
          text: "趁小紅帽還沒上線就想炸毀工坊？先過我南瓜變形機這一關！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "閃來閃去的南瓜車真煩人！看我用颱風砲把你連鞋帶一起吹飛！"
        }
      ]
    },
    {
      id: "s7_sleep_vs_witch_s7",
      label: "睡美人 vs 黑魔女（再算電費帳）",
      unitA: "sleepingbeauty",
      unitB: "witch_subboss",
      dialogue: [
        {
          speaker: "睡美人・奧蘿拉",
          faction: "player",
          side: "left",
          sprite: "sleepingbeauty",
          text: "黑魔女，這次我們有二號機助陣，你別想再躲在夢境迷霧後面偷電了！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "真是一群陰魂不散的童話主角……全員集火把這座工坊夷為平地！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 西邊廢棄磨坊｜外婆祕密紅豆工坊外圍",
      clearPortraits: true,
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "哈哈哈哈！終於找到你們躲藏的破磨坊了！聽說裡面藏著紅帽的後繼機？趁它還沒開機，直接把整座工坊連人帶機一起轟掉！"
    },
    {
      speaker: "黑魔女・梅菲絲",
      faction: "enemy",
      side: "right",
      sprite: "witch_subboss",
      text: "沃爾夫，這次別再失手了，帝國高層已經幫你把黑核冷卻系統改裝成完全體，務必在這裡徹底消滅義勇隊！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "（工坊地下無線電）各位撐住！二號機的數據繼承已經跑完 85%，一號機原本的改造參數也全部同步完成——再給我一回合就能破門出擊！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "收到！一回合對我們來說小菜一碟！磚屋王全面展開鐵壁防線，絕不讓這群野狼靠近工坊半步！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "撐過第 1 回合！第 2 回合我方階段開始時，小紅帽將駕駛全新【紅帽二號機 RED-02】覺醒登場！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 外婆祕密紅豆工坊前（大破黑核軍團後）",
      clearPortraits: true,
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "呼……這就是外婆留給我的『紅帽二號機』嗎……手感跟一號機一樣順手，但威力跟速度根本是另一個次元！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "剛才大野狼看到紅蓮爆炎斬的臉色簡直比我欠債時還慘白欸！這下我們終於有正面硬撼黑童話帝國總部的王牌火力了！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "而且大野狼跟黑魔女全都逃回帝國總部了，外婆也還在等我們去接她——再加上外婆偷抄的大門密碼，總反攻的條件全湊齊了！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "嗯！接下來不管帝國總部裡面藏著什麼終極大頭目，我都會開著紅帽二號機一路劈進去，把外婆平平安安帶回家！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 7 CLEAR！【紅帽二號機 RED-02】已永久登錄格納庫與敵我圖鑑，完整繼承所有改造與駕駛員屬性！整備後準備邁向黑童話帝國總部決戰！"
    }
  ]
};

window.SFTW.Stages[7] = window.SFTW.Stage7;
