/**
 * 第七話：《赤紅的繼承者》
 * - 劇情設定：大野狼與黑魔女搶先發現藏放【紅帽二號機】的外婆祕密小屋，帝國高層下令「不得摧毀、必須完整擄走」！
 * - 開場敵軍（黑魔女＋帝國奪取守備隊）團團圍在外婆家 (9, 2) 周圍戒備，大野狼暫時去調遣搬運主力尚未登場。
 * - 核心玩法：我方從左側殺出重圍，讓小紅帽駕駛高機動的【紅帽緊急指揮艇 RED-CMD】衝上外婆家格 (9, 2)！
 * - 抵達外婆家瞬間：小紅帽現場啟動並換乘【紅帽二號機 RED-02・赤紅獵手】（100% 繼承一號機改造＋小紅帽屬性），
 *   隨即大野狼（黑核完全體）帶著搬運強襲手下緊急增援登場——因大野狼早知道有二號機，氣急敗壞痛罵被小紅帽搶先一步開走！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage10 = {
  id: 10,
  maxDeploy: 6,
  forcedUnits: ["redhood"],
  unitOverrides: { redhood: { id: "u7_redhood_shuttle", forceTemplateKey: "redhood_shuttle" } },
  allySpawnSlots: [{x:1,y:12},{x:3,y:11},{x:2,y:11},{x:3,y:12},{x:2,y:12},{x:1,y:13}],
  title: "第 10 話：赤紅的繼承者",
  shortTitle: "第 10 話：赤紅的繼承者",
  objectiveText: "勝利條件：護送小紅帽指揮艇進入外婆家 (13,3) 開出【二號機】，並擊潰敵軍！（敗北：小紅帽被擊墜或全滅）",
  allowRedhoodDefeat: false,
  requireEventBeforeVictory: "s7_board_redhood_mk2",
  objectiveTile: {
    x: 12,
    y: 2,
    label: "外婆家・二號機",
    hideAfterEventId: "s7_board_redhood_mk2"
  },
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty"],
  map: [
    ["F","F","F","P","P","P","P","P","R","R","P","P","P","F","F"],
    ["F","F","P","P","B","P","P","R","R","P","P","P","P","P","F"],
    ["F","P","P","P","P","P","R","R","P","X","P","R","H","P","F"],
    ["P","P","P","R","R","R","R","P","P","P","P","R","P","P","P"],
    ["P","P","R","R","F","P","P","P","B","P","R","R","P","P","P"],
    ["P","F","R","P","P","P","R","R","R","R","R","P","P","F","P"],
    ["P","P","R","P","B","P","R","P","P","X","P","P","P","P","P"],
    ["P","P","R","R","R","R","R","P","F","P","P","B","R","P","P"],
    ["P","P","P","P","P","R","P","P","P","P","P","P","R","P","P"],
    ["P","F","P","B","P","R","P","P","X","P","P","R","R","P","F"],
    ["P","P","P","P","R","R","P","F","P","P","P","R","P","F","F"],
    ["P","P","R","R","R","P","P","P","P","B","P","P","P","F","F"],
    ["F","P","R","P","P","P","F","P","P","P","P","P","F","F","F"],
    ["F","P","P","P","F","P","P","P","P","F","P","P","F","F","F"],
    ["F","F","P","P","P","P","F","P","P","P","F","F","F","F","F"]
  ],

  // 開場配置：小紅帽開【紅帽緊急指揮艇】與夥伴從左下殺入；黑魔女與帝國奪取守備隊圍在右上外婆家 (12,2) 周圍！
  initialUnits: [
    { id: "u7_redhood_shuttle", templateId: "redhood",        x: 1,  y: 12, overrides: { forceTemplateKey: "redhood_shuttle" } },
    { id: "u7_brickpig",        templateId: "brickpig",       x: 3,  y: 11 },
    { id: "u7_pinocchio",       templateId: "pinocchio",      x: 2,  y: 11 },
    { id: "u7_cinderella",      templateId: "cinderella",     x: 3,  y: 12 },
    { id: "u7_sleepingbeauty",  templateId: "sleepingbeauty", x: 2,  y: 12 },
    { id: "u7_strawpig",        templateId: "strawpig",       x: 1,  y: 13, requireUnlocked: "strawpig" },
    // 敵方：圍在外婆家 (12,2) 周圍準備完整擄走二號機的帝國守備隊（大野狼尚未進場！）
    { id: "u7_wolf_1",   templateId: "wolf_demolisher", x: 9,  y: 3, customName: "奪取部隊砲擊狼 A", overrides: { level: 7, maxHp: 4500 } },
    { id: "u7_guard_x",  templateId: "clock_knight",    x: 8,  y: 6, customName: "外圍警戒發條兵", overrides: { level: 7, maxHp: 4200 } },
    { id: "u7_guard_y",  templateId: "pillow_golem",    x: 11, y: 7, customName: "外圍防禦枕頭兵", overrides: { level: 7, maxHp: 5000 } },
    { id: "u7_wolf_2",   templateId: "wolf_demolisher", x: 10, y: 5, customName: "奪取部隊砲擊狼 B", overrides: { level: 7, maxHp: 4500 } },
    { id: "u7_clock_1",  templateId: "clock_knight",    x: 11, y: 3, customName: "外婆家封鎖發條兵 A", overrides: { level: 7, maxHp: 4500 } },
    { id: "u7_pillow_1", templateId: "pillow_golem",    x: 13, y: 4, customName: "外婆家封鎖枕頭兵 B", overrides: { level: 7, maxHp: 4500 } },
    // 小 BOSS：黑魔女・梅菲絲（現場監督守備指揮 Lv.7）
    {
      id: "u7_subboss_witch",
      templateId: "witch_subboss",
      x: 11,
      y: 1,
      customName: "黑魔女・梅菲絲（守備監督）",
      overrides: {
        isBoss: true,
        bossTier: "sub",
        level: 7,
        maxHp: 9600,
        armor: 156,
        bounty: 6000,
        role: "第 10 話小 BOSS・二號機奪取現場指揮"
      }
    }
  ],

  // 核心事件：小紅帽駕駛指揮艇移動到外婆家 (12,2) → 當場換乘開出【紅帽二號機 RED-02】→ 隨即大野狼率領搬運強襲部隊增援登場！
  reinforcements: [
    {
      id: "s7_board_redhood_mk2",
      trigger: "onEnterArea",
      requireUnitId: "u7_redhood_shuttle",
      area: { minX: 12, maxX: 12, minY: 2, maxY: 2 },
      activateRedhoodMk2: true,
      transformUnitId: "u7_redhood_shuttle",
      transformedUnitId: "u7_redhood_mk2",
      dialogue: [
        {
          scene: "📍 外婆祕密小屋地下格納庫・緊急啟動！",
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "衝進外婆家了！地下閘門密碼輸入完成——快開門，紅帽二號機！！"
        },
        {
          speaker: "旁白",
          faction: "neutral",
          side: "none",
          text: "（轟隆隆隆——！！外婆家地板轟然滑開，熾熱的赤紅粒子光柱衝破屋頂，搭載紅蓮光翼的全新機甲一躍升空！）"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "久等了各位！外婆留下來的傳說後繼機——『紅帽二號機 RED-02・赤紅獵手』，一號機改造資料全部繼承完畢，糖分反應爐出力 200%！！"
        },
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "太神啦！！這對赤紅雙斧跟光翼披風也太帥了吧！小紅帽，歡迎回到最前線！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "糟、糟糕！！居然讓那丫頭開著指揮艇鑽過封鎖線，搶先把二號機啟動出來了！！沃爾夫，別管拖吊車了，快帶主力進來把她壓制住！"
        }
      ],
      // 開出二號機對話完畢後，大野狼立刻率領手下強襲增援登場！
      enemyReinforcements: [
        {
          id: "u7_mainboss_wolf",
          templateId: "wolf_boss_s2",
          x: 14,
          y: 5,
          customName: "大野狼・沃爾夫（黑核完全體）",
          overrides: {
            isBoss: true,
            bossTier: "main",
            level: 8,
            maxHp: 13200,
            armor: 140,
            bounty: 9500,
            role: "第 10 話大 BOSS・二號機奪取總指揮"
          }
        },
        { id: "u7_reinf_e1", templateId: "wolf_demolisher", x: 14, y: 8, customName: "黑核搬運強襲狼 A", overrides: { level: 8, maxHp: 4700 } },
        { id: "u7_reinf_e2", templateId: "clock_knight",    x: 12, y: 9, customName: "帝國親衛發條兵 B", overrides: { level: 8, maxHp: 4700 } },
        { id: "u7_reinf_e3", templateId: "wolf_grunt",      x: 14, y: 2, customName: "黑核先鋒狼兵 C", overrides: { level: 7, maxHp: 4500 } }
      ],
      enemyDialogue: [
        {
          scene: "🚨 敵軍增援！大野狼・沃爾夫率領黑核強襲隊趕到！",
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "可惡！！我才剛去調重型搬運車過來，你們居然搶先一步衝進外婆家把【二號機】開出來了？！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "帝國高層原本還千叮嚀萬交代要我把這台二號機完好無缺擄回去研究……嘖，既然已經被你啟動了，那就只好用我的黑核完全體把你連人帶機打停再拖回去交差！！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "大野狼，你終於現身了！還想打外婆二號機的主意？上回偷襲一號機跟抓走外婆的帳，現在就用這台【紅帽二號機】連本帶利一起算清！"
        },
        {
          speaker: "系統提示",
          faction: "neutral",
          side: "none",
          text: "🔥 小紅帽成功換乘【紅帽二號機 RED-02】（100% 繼承一號機全部改造與駕駛員屬性，且本回合可立刻行動）！擊潰增援登場的大野狼與全數敵軍吧！"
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
        text: "難以置信……連外婆家的包圍陣線都被你們正面擊穿了！看來只能先退回黑童話帝國總部啟動最終防衛陣了！"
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
        text: "嗚啊啊啊——原本是來把二號機搬回家的，結果我的黑核完全體反被一斧劈成兩半！！那個送外賣的外婆到底是什麼怪物工程師啊！！逃生艙彈射回總部——！"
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
          text: "大野狼！還記得你之前在外婆家門口偷襲一號機的那一砲嗎？今天換我開著二號機正面把你的黑核劈碎！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "咕唔……早知道就不聽上面說什麼要完整回收，直接遠遠炸了算了！別小看黑核完全體，我照樣能把二號機打趴！"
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
          text: "大野狼，想把外婆的二號機整台擄走？先過我南瓜變形機這一關！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "閃來閃去的南瓜車真煩人！都已經被搶先開走了還擋什麼路，給我吹飛吧！"
        }
      ]
    },
    {
      // 修正：無論玩家是否已先開出二號機，這段宿敵對話在劇情時間軸上皆 100% 合理！
      id: "s7_sleep_vs_witch_s7",
      label: "睡美人 vs 黑魔女（外婆家攻防戰）",
      unitA: "sleepingbeauty",
      unitB: "witch_subboss",
      dialogue: [
        {
          speaker: "睡美人・奧蘿拉",
          faction: "player",
          side: "left",
          sprite: "sleepingbeauty",
          text: "黑魔女！偷接我床墊電表就算了，現在還敢帶隊圍在外婆家門前想強搶小紅帽的二號機？全部給我躺平睡午覺去吧！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "真是一群陰魂不散的童話主角……絕不能讓你們碰那台二號機一根手指，給我守住外婆家！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 外婆祕密小屋周圍（帝國守備隊已團團戒備！）",
      clearPortraits: true,
      speaker: "黑魔女・梅菲絲",
      faction: "enemy",
      side: "right",
      sprite: "witch_subboss",
      text: "確認過地下格納庫的紅豆能量反應了，那台傳說中的【紅帽二號機】確實就藏在這棟小屋底下！記住帝國高層的命令——絕對不准開砲摧毀屋子，我們要把二號機完好無缺擄回總部！"
    },
    {
      speaker: "奪取部隊砲擊狼 A",
      faction: "enemy",
      side: "right",
      sprite: "wolf_grunt",
      text: "了解！大野狼隊長已經去後方調重型拖吊車跟主力部隊了，我們就在外婆家周圍架起封鎖線，不准任何敵人靠近屋子半步！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "太好了，還來得及！敵人正圍在外婆家四周等大野狼把二號機拖走，大野狼的主力還沒趕到！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "機會只有現在！大家幫我在外婆家周圍殺出一條血路，我立刻駕著高速【紅帽緊急指揮艇】衝進外婆家，搶在大野狼回來前把二號機開出來！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "交給我們開路吧！記住指揮艇裝甲很薄，善用高移動速度跟運動性閃避，一有空隙就直接衝進發光的【外婆家】格子！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "作戰目標：突破外婆家周圍敵軍，讓小紅帽的【紅帽緊急指揮艇】移動至閃耀金框的【外婆家 (13,3)】格即可啟動【紅帽二號機 RED-02】！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 外婆祕密小屋前（大破大野狼黑核完全體後）",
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
      text: "剛才大野狼本來還想開拖吊車來搶二號機，結果反被紅蓮爆炎斬劈到只剩逃生艙！這下我們終於有正面對抗帝國主力的底氣了！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "不過別太早放鬆……剛剛我攔截到帝國加密通訊，黑童話帝國總部外圍被四道能量護盾層層封死，外婆被關在最深處的最終要塞裡，靠我們現在的人數還攻不進去。"
    },
    {
      speaker: "睡美人・奧蘿拉",
      faction: "player",
      side: "left",
      sprite: "sleepingbeauty",
      text: "看來這是一場漫長的童話大陸解放戰呢！而且剛剛攔截到帝國伐木隊正向『紅檜深山』推進——雷達竟然掃到一台巨大的移動原木要塞，布里克，那該不會是你失蹤已久的【豬二哥・伍迪】吧？！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "好！那我們就一邊解放各地的童話夥伴、集結最強聯軍，一邊逐一拔除帝國據點，最後一口氣殺進帝國核心把外婆接回家！下一站——紅檜深山，把豬二哥接回來讓三兄弟大團圓！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 10 CLEAR！【紅帽二號機 RED-02】已永久登錄格納庫！大陸解放篇正式展開（全長 20 話戰役），整備後選擇出擊編組，前往第 11 話尋找失蹤的豬二哥！"
    }
  ]
};

window.SFTW.Stages[10] = window.SFTW.Stage10;
