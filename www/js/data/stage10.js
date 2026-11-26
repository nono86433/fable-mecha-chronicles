/**
 * 第十話：《赤紅的繼承者》
 * - 劇情設定：反派搜查外婆家時無意間得知《奶奶紅豆湯實驗室》的位置，以為那裡只藏著百年紅豆湯秘方，下令「不得炸毀建築、完整搶回秘方」！
 * - 開場敵軍（黑魔女＋帝國秘方掠奪隊）團團圍在紅豆湯實驗室 (12, 2) 周圍戒備，大野狼暫時去調遣搬運車與開鎖部隊尚未登場。
 * - 核心玩法：我方從左下殺出重圍，讓小紅帽駕駛高機動的【紅帽緊急指揮艇 RED-CMD】衝上紅豆湯實驗室格 (12, 2)！
 * - 抵達實驗室瞬間：小紅帽推開 2 號壓力鍋啟動並換乘【紅帽二號機 RED-02・赤紅獵手】，
 *   隨即大野狼（黑核完全體）帶著秘方搬運隊趕到現場——原本以為只是來搶紅豆湯秘方，結果眼睜睜看著超級機甲從實驗室衝出來當場傻眼！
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
  objectiveText: "勝利條件：護送小紅帽指揮艇進入紅豆湯實驗室 (13,3) 開出【二號機】，並擊潰敵軍！（敗北：小紅帽被擊墜或全滅）",
  allowRedhoodDefeat: false,
  requireEventBeforeVictory: "s7_board_redhood_mk2",
  objectiveTile: {
    x: 12,
    y: 2,
    label: "紅豆湯實驗室",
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

  // 開場配置：小紅帽開【紅帽緊急指揮艇】與夥伴從左下殺入；黑魔女與帝國秘方掠奪隊圍在右上紅豆湯實驗室 (12,2) 周圍！
  initialUnits: [
    { id: "u7_redhood_shuttle", templateId: "redhood",        x: 1,  y: 12, overrides: { forceTemplateKey: "redhood_shuttle" } },
    { id: "u7_brickpig",        templateId: "brickpig",       x: 3,  y: 11 },
    { id: "u7_pinocchio",       templateId: "pinocchio",      x: 2,  y: 11 },
    { id: "u7_cinderella",      templateId: "cinderella",     x: 3,  y: 12 },
    { id: "u7_sleepingbeauty",  templateId: "sleepingbeauty", x: 2,  y: 12 },
    { id: "u7_strawpig",        templateId: "strawpig",       x: 1,  y: 13, requireUnlocked: "strawpig" },
    // 敵方：圍在紅豆湯實驗室 (12,2) 周圍準備搶走百年紅豆湯秘方的帝國守備隊（大野狼尚未進場！）
    { id: "u7_wolf_1",   templateId: "wolf_demolisher", x: 9,  y: 3, customName: "秘方掠奪砲擊狼 A", overrides: { level: 7, maxHp: 5200 } },
    { id: "u7_guard_x",  templateId: "clock_knight",    x: 8,  y: 6, customName: "外圍警戒發條兵", overrides: { level: 7, maxHp: 4800 } },
    { id: "u7_guard_y",  templateId: "pillow_golem",    x: 11, y: 7, customName: "外圍防禦枕頭兵", overrides: { level: 7, maxHp: 5800 } },
    { id: "u7_wolf_2",   templateId: "wolf_demolisher", x: 10, y: 5, customName: "秘方掠奪砲擊狼 B", overrides: { level: 7, maxHp: 5200 } },
    { id: "u7_clock_1",  templateId: "clock_knight",    x: 11, y: 3, customName: "實驗室封鎖發條兵 A", overrides: { level: 7, maxHp: 5200 } },
    { id: "u7_pillow_1", templateId: "pillow_golem",    x: 13, y: 4, customName: "實驗室封鎖枕頭兵 B", overrides: { level: 7, maxHp: 5200 } },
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
        maxHp: 11000,
        armor: 164,
        bounty: 6000,
        role: "第 10 話小 BOSS・紅豆湯實驗室封鎖指揮"
      }
    }
  ],

  // 核心事件：小紅帽駕駛指揮艇移動到紅豆湯實驗室 (12,2) → 當場換乘開出【紅帽二號機 RED-02】→ 隨即大野狼率領秘方搬運強襲部隊增援登場！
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
          scene: "📍 奶奶紅豆湯實驗室・地下密室緊急啟動！",
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "衝進實驗室了！2 號紅豆壓力鍋推開——地下隱藏閘門開啟！快出來吧，外婆留給我的秘密武器！！"
        },
        {
          speaker: "旁白",
          faction: "neutral",
          side: "none",
          text: "（轟隆隆隆——！！紅豆湯實驗室的地板轟然滑開，熾熱的赤紅粒子光柱伴隨濃郁的紅豆香氣衝破屋頂，搭載紅蓮光翼的全新機甲一躍升空！）"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "久等了各位！外婆秘密打造的最新後繼機——『紅帽二號機 RED-02・赤紅獵手』啟動！糖分反應爐出力 200%，這下換我們反擊了！！"
        },
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "太神啦！！紅豆湯實驗室底下竟然真的藏著這麼帥的雙斧光翼機甲！小紅帽，歡迎回到最前線！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "什、什麼東西從紅豆湯實驗室裡飛出來了？！這不是存放百年紅豆湯秘方的廚房嗎，怎麼會藏著一台比一號機還兇的怪物機甲？！沃爾夫，別管秘方搬運車了，快帶主力來支援！！"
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
            maxHp: 15200,
            armor: 148,
            bounty: 9500,
            role: "第 10 話大 BOSS・秘方掠奪總指揮"
          }
        },
        { id: "u7_reinf_e1", templateId: "wolf_demolisher", x: 14, y: 8, customName: "黑核秘方搬運狼 A", overrides: { level: 8, maxHp: 5400 } },
        { id: "u7_reinf_e2", templateId: "clock_knight",    x: 12, y: 9, customName: "帝國親衛發條兵 B", overrides: { level: 8, maxHp: 5400 } },
        { id: "u7_reinf_e3", templateId: "wolf_grunt",      x: 14, y: 2, customName: "黑核先鋒狼兵 C", overrides: { level: 7, maxHp: 5200 } }
      ],
      enemyDialogue: [
        {
          scene: "🚨 敵軍增援！大野狼・沃爾夫率領黑核強襲隊趕到！",
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "哈哈哈，我把保溫搬運車跟開鎖工具都帶來了，百年紅豆湯秘方是我的……等等！？那是什麼玩意兒？！實驗室屋頂怎麼破了個大洞，還冒出一台散發紅光的【紅帽二號機】？！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "可惡，我們明明是來搶紅豆湯秘方的，那個外婆居然把超級兵器藏在紅豆鍋底下陰人！！管你是二號機還是紅豆湯，看我的黑核完全體把你連機帶秘方一起奪走！！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "大野狼，你終於現身了！想搶外婆的紅豆湯秘方門都沒有——上回偷襲一號機跟抓走外婆的帳，現在就用這台【紅帽二號機】連本帶利一起算清！"
        },
        {
          speaker: "系統提示",
          faction: "neutral",
          side: "none",
          text: "🔥 小紅帽成功換乘【紅帽二號機 RED-02】（本回合可立刻行動）！擊潰增援登場的大野狼與全數敵軍吧！"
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
        text: "難以置信……紅豆湯秘方沒搶到，連實驗室的包圍陣線都被你們正面擊穿了！看來只能先退回黑童話帝國總部啟動最終防衛陣了！"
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
        text: "嗚啊啊啊——原本只是來搶紅豆湯秘方的，結果我的黑核完全體反被二號機一斧劈成兩半！！哪有人在紅豆湯實驗室底下藏這種怪物機甲的啊！！逃生艙彈射回總部——！"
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
          text: "咕唔……早知道那裡面藏的不是紅豆湯秘方而是二號機，我剛才就先遠遠把實驗室炸飛了！別小看黑核完全體，我照樣能把你打趴！"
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
          text: "大野狼，還想趁火打劫搶外婆的紅豆湯秘方？先過我南瓜變形機這一關！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "閃來閃去的南瓜車真煩人！秘方沒搶到還多出一台怪物機甲，通通給我吹飛吧！"
        }
      ]
    },
    {
      // 修正：無論玩家是否已先開出二號機，這段宿敵對話在劇情時間軸上皆 100% 合理！
      id: "s7_sleep_vs_witch_s7",
      label: "睡美人 vs 黑魔女（實驗室攻防戰）",
      unitA: "sleepingbeauty",
      unitB: "witch_subboss",
      dialogue: [
        {
          speaker: "睡美人・奧蘿拉",
          faction: "player",
          side: "left",
          sprite: "sleepingbeauty",
          text: "黑魔女！偷接我床墊電表就算了，現在還敢帶隊圍在實驗室門前想偷外婆的紅豆湯秘方？全部給我躺平睡午覺去吧！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "真是一群陰魂不散的童話主角……那份百年紅豆湯秘方我們帝國勢在必得，給我守住實驗室！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 奶奶紅豆湯實驗室周圍（帝國秘方掠奪隊已團團包圍！）",
      clearPortraits: true,
      speaker: "黑魔女・梅菲絲",
      faction: "enemy",
      side: "right",
      sprite: "witch_subboss",
      text: "就是這裡了——【奶奶紅豆湯實驗室】！只要搶到外婆那份能讓糖分反應爐超載的百年紅豆湯秘方，帝國軍的戰力就能瞬間翻倍！聽好了，絕對不准開砲炸毀實驗室，以免燒掉秘方食譜！"
    },
    {
      speaker: "秘方掠奪砲擊狼 A",
      faction: "enemy",
      side: "right",
      sprite: "wolf_grunt",
      text: "了解！大野狼隊長已經去後方調保溫搬運車跟開鎖部隊了，我們就在實驗室外頭架起封鎖線，絕不讓任何人靠近秘方半步！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "太好了，還來得及！聽他們的對話，果然只盯著紅豆湯秘方，完全不知道實驗室底下藏著二號機，而且大野狼的主力也還沒趕到！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "機會只有現在！大家幫我在實驗室周圍殺出一條路，我立刻駕著高速【紅帽緊急指揮艇】衝進實驗室，把外婆藏在 2 號壓力鍋底下的二號機開出來！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "交給我們開路吧！記住指揮艇裝甲很薄，善用高移動速度跟運動性閃避，一有空隙就直接衝進發光的【紅豆湯實驗室】格子！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "作戰目標：突破周圍敵軍，讓小紅帽的【紅帽緊急指揮艇】移動至閃耀金框的【紅豆湯實驗室 (13,3)】格即可啟動【紅帽二號機 RED-02】！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 奶奶紅豆湯實驗室前（大破大野狼黑核完全體後）",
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
      text: "剛才大野狼還興沖沖開搬運車來搶紅豆湯秘方，結果反被紅蓮爆炎斬劈到只剩逃生艙！外婆的秘方守住了，我們也終於有正面對抗帝國主力的底氣了！"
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
      text: "看來這是一場漫長的童話大陸解放戰呢！而且剛才雷達同時收到兩組緊急求救——北邊【紅檜深山＆水晶礦坑】傳來失蹤豬二哥與白雪公主的訊號；南邊【糖霜海峽＆奇境茶會】則是人魚公主跟愛麗絲被帝國包圍了！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "兩邊都有等著我們救援的童話夥伴！我們兵分兩路同步展開解放作戰，約定突破防線後再會師合流——大家，我們主力這次要先往哪一邊出發？北方【森林＆雪山】，還是東南【深海＆奇境】？"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 10 CLEAR！【紅帽二號機 RED-02】已永久登錄格納庫！即將進入【A／B 分支路線選擇】，決定第 11～14 話的前進路線！"
    }
  ]
};

window.SFTW.Stages[10] = window.SFTW.Stage10;
