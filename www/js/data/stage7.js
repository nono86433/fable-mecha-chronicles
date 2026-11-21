/**
 * 第四話：《不要叫我起床！強制睡眠領域攻防戰！》
 * - 複數 BOSS 關卡範例：小 BOSS「黑魔女・梅菲絲（荊棘紡錘機）」＋ 大 BOSS「睡美人・奧蘿拉（極致賴床號）」！
 * - 專屬夢境手下：「羽絨催眠機／夢魘枕頭兵（pillow_golem）」！
 * - 擊破小 BOSS 黑魔女立刻觸發「擊墜對話」＋「onUnitDefeated 增援（睡美人起床氣召喚枕頭兵）」！
 * - 過關後包含完整「邀請睡美人入隊」劇情，解鎖睡美人加入整備格納庫！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage7 = {
  id: 7,
  maxDeploy: 5,
  forcedUnits: ["redhood"],
  stageGuestUnits: [],
  allySpawnSlots: [{x:2,y:12},{x:1,y:13},{x:3,y:11},{x:3,y:12},{x:1,y:11},{x:2,y:11}],
  title: "第 7 話：不要叫我起床！強制睡眠領域攻防戰！",
  shortTitle: "第 7 話：不要叫我起床！雙BOSS攻防戰",
  objectiveText: "勝利條件：擊破黑魔女（小BOSS）與睡美人（大BOSS）並全滅敵軍",
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella"],
  map: [
    ["F","F","F","P","P","R","R","P","P","B","P","P","P","F","F"],
    ["F","F","P","P","F","R","P","P","P","P","P","B","P","P","F"],
    ["F","P","P","R","R","R","P","X","P","P","P","P","P","P","P"],
    ["P","P","R","R","F","P","P","P","B","R","R","R","P","P","P"],
    ["P","P","R","P","P","P","R","R","R","R","P","R","P","F","P"],
    ["P","F","R","R","R","R","R","P","F","P","P","R","P","P","P"],
    ["P","P","P","P","P","R","P","P","P","P","B","R","P","P","F"],
    ["P","P","X","P","P","R","P","F","P","P","P","P","P","P","F"],
    ["P","P","P","P","R","R","P","P","P","X","P","P","F","P","P"],
    ["P","F","P","R","R","P","P","B","P","P","P","P","P","P","P"],
    ["P","P","R","R","P","P","F","P","P","P","P","B","P","P","F"],
    ["P","P","R","P","P","P","P","P","P","F","P","P","P","F","F"],
    ["F","P","R","P","F","P","P","P","P","P","P","P","F","F","F"],
    ["F","P","P","P","P","P","F","P","P","P","P","F","F","F","F"],
    ["F","F","P","P","P","F","P","P","P","F","F","F","F","F","F"]
  ],

  initialUnits: [
    { id: "u4_redhood",    templateId: "redhood",    x: 2, y: 12 },
    { id: "u4_pinocchio",  templateId: "pinocchio",  x: 1, y: 13 },
    { id: "u4_brickpig",   templateId: "brickpig",   x: 3, y: 11 },
    { id: "u4_cinderella", templateId: "cinderella", x: 3, y: 12 },
    { id: "u4_strawpig",   templateId: "strawpig",   x: 1, y: 11, requireUnlocked: "strawpig" },
    // 睡眠領域專屬小怪：夢魘枕頭兵
    { id: "u4_pillow_1",   templateId: "pillow_golem",  x: 7,  y: 9, customName: "夢魘枕頭兵 A", overrides: { level: 6, maxHp: 4800 } },
    { id: "u4_pillow_4",   templateId: "clock_knight",  x: 6,  y: 7, customName: "夢境巡邏發條兵 A", overrides: { level: 6, maxHp: 4100 } },
    { id: "u4_pillow_5",   templateId: "wolf_demolisher", x: 11, y: 7, customName: "夢境重砲支援狼", overrides: { level: 6, maxHp: 4400 } },
    { id: "u4_pillow_2",   templateId: "pillow_golem",  x: 8,  y: 6, customName: "夢魘枕頭兵 B", overrides: { level: 6, maxHp: 4800 } },
    { id: "u4_pillow_3",   templateId: "pillow_golem",  x: 10, y: 9, customName: "夢魘枕頭兵 C", overrides: { level: 6, maxHp: 4800 } },
    // 小 BOSS：黑魔女・梅菲絲（Lv.5）
    { id: "u4_subboss",    templateId: "witch_subboss", x: 9,  y: 5, overrides: { level: 6, maxHp: 8800, armor: 134 } },
    // 大 BOSS（第一階段）：睡美人・奧蘿拉（被黑魔女催眠洗腦夢遊中！擊破後因極度起床氣現場暴走變身第二階段＋全體 +20% BUFF！）
    {
      id: "u4_mainboss",
      templateId: "sleepingbeauty_sleepwalk",
      x: 12,
      y: 2,
      customName: "睡美人・奧蘿拉（洗腦夢遊中）",
      overrides: {
        faction: "enemy",
        isBoss: true,
        bossTier: "main",
        level: 6,
        maxHp: 7600,
        armor: 146,
        bounty: 4200,
        role: "第 7 話大 BOSS（Phase 1・洗腦夢遊形態）"
      }
    }
  ],

  // 增援與兩階段變身：
  // 1. 擊破 Phase 1 洗腦夢遊睡美人 → 原地暴走變身 Phase 2【夢魘暴走要塞】並於身旁召喚 2 台枕頭護衛，三機全數套用全屬性 +20% 暴走 BUFF！
  // 2. 第 2 回合敵方階段開始：午休枕頭兵 1 台增援
  reinforcements: [
    {
      id: "s7_sleep_phase2_rage",
      trigger: "onUnitDefeated",
      targetUnitId: "u4_mainboss",
      faction: "enemy",
      spawnNearDeadUnit: true,
      units: [
        {
          id: "u4_mainboss_rage",
          templateId: "sleepingbeauty_boss",
          x: 12,
          y: 2,
          spawnAtDeadUnit: true,
          customName: "睡美人・奧蘿拉（起床氣暴走）",
          overrides: {
            faction: "enemy",
            isBoss: true,
            bossTier: "main",
            level: 7,
            bounty: 7800,
            role: "第 7 話大 BOSS（Phase 2・起床氣暴走＋全能力 +20%）",
            initialBuff: {
              id: "sleep_rage_20",
              icon: "💢",
              label: "起床氣暴走（全能力 +20%）",
              multiplier: 1.2,
              desc: "百年份起床氣全面失控！HP、裝甲、命中、運動性、武裝威力與六維全數提升 +20%！"
            }
          }
        },
        {
          id: "u4_rage_p1",
          templateId: "pillow_golem",
          x: 11,
          y: 2,
          nearDeadUnit: true,
          customName: "暴走近衛枕頭兵 A",
          overrides: {
            level: 6,
            maxHp: 4800,
            initialBuff: {
              id: "sleep_rage_20",
              icon: "💢",
              label: "起床氣共鳴（全能力 +20%）",
              multiplier: 1.2,
              desc: "受暴走睡美人領域共振強化！HP、裝甲、命中、運動性、武裝威力與六維全數提升 +20%！"
            }
          }
        },
        {
          id: "u4_rage_p2",
          templateId: "pillow_golem",
          x: 12,
          y: 3,
          nearDeadUnit: true,
          customName: "暴走近衛枕頭兵 B",
          overrides: {
            level: 6,
            maxHp: 4800,
            initialBuff: {
              id: "sleep_rage_20",
              icon: "💢",
              label: "起床氣共鳴（全能力 +20%）",
              multiplier: 1.2,
              desc: "受暴走睡美人領域共振強化！HP、裝甲、命中、運動性、武裝威力與六維全數提升 +20%！"
            }
          }
        }
      ],
      dialogue: [
        {
          speaker: "睡美人・奧蘿拉",
          faction: "enemy",
          side: "right",
          sprite: "sleepingbeauty_boss",
          text: "（暗紫荊棘與高壓雷電瞬間包覆整座床架要塞！）這座城堡裡敢吵我睡覺的傢伙——一個都別想活著離開！！近衛隊全體出力解放，給我轟碎他們！！"
        },
        {
          speaker: "稻草人・史凱爾",
          faction: "player",
          side: "left",
          sprite: "scarecrow",
          text: "警報！！她的機體竟然進入第二階段暴走了——連身邊突然冒出來的兩台枕頭護衛也一起遭到狂暴增幅，小心她 2–4 格的超遠暗紫重砲！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "唔哇，起床氣竟然比黑魔女的催眠還恐怖十倍！！大家穩住陣型，一口氣把暴走的極致賴床號徹底打停吧！"
        }
      ]
    },
    {
      id: "s4_reinf_enemy_t4",
      trigger: "enemyPhaseStart",
      turn: 2,
      faction: "enemy",
      units: [
        { id: "u4_reinf_p3", templateId: "pillow_golem", x: 14, y: 8, customName: "午休枕頭兵", overrides: { level: 6, maxHp: 4800 } }
      ],
      dialogue: [
        {
          speaker: "午休枕頭兵",
          faction: "enemy",
          side: "right",
          sprite: "pillow_golem",
          text: "哈啊……輪到我值班把這群不睡午覺的人蓋被子了嗎……"
        }
      ]
    }
  ],

  // 雙 BOSS 與兩階段變身擊墜對話！
  unitDefeatDialogues: {
    witch_subboss: [
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "可惡……我的荊棘紡錘機居然撐不住！哼，反正奧蘿拉的催眠控制環還沒解除，要是你們硬把她轟醒，就等著承受她百年份的起床氣吧！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（黑魔女化作一團翡翠煙霧，狼狽地逃離了睡眠城堡前線！）"
      }
    ],
    u4_mainboss: [
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（轟隆！！夢遊巡航控制環應聲碎裂，黑魔女的催眠迷霧瞬間消散——然而雙人床駕駛艙裡卻猛然爆發出令人窒息的暗紫殺氣！！）"
      },
      {
        speaker: "睡美人・奧蘿拉",
        faction: "enemy",
        side: "right",
        sprite: "sleepingbeauty_boss",
        text: "……吵死了。到底有完沒完……？！黑魔女那點催眠根本算什麼，你們居然敢在我睡得最沉的時候轟爆我的床架？！"
      },
      {
        speaker: "睡美人・奧蘿拉",
        faction: "enemy",
        side: "right",
        sprite: "sleepingbeauty_boss",
        text: "不可原諒！！百年份的起床氣現在全部還給你們——極致賴床號，【夢魘暴走要塞】全解放！！枕頭近衛隊，立刻到我身邊集結！！"
      }
    ],
    u4_mainboss_rage: [
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（叮鈴鈴鈴鈴——！！暗紫荊棘暴走能量徹底耗盡崩解，雙門鬧鐘震天狂響，極致賴床號終於停止失控！）"
      },
      {
        speaker: "睡美人・奧蘿拉",
        faction: "player",
        side: "right",
        sprite: "sleepingbeauty",
        text: "哈啊……哈啊……剛才我好像氣到徹底失控了……頭好暈，這下真的完全醒過來了……"
      }
    ]
  },

  // 宿敵首次交戰對話（區分 Phase 1 洗腦夢遊 vs Phase 2 起床氣暴走！）
  battleDialogues: [
    {
      id: "s4_red_vs_sleepwalk",
      label: "小紅帽 vs 睡美人（Phase 1 洗腦夢遊）",
      unitA: "redhood",
      unitB: "sleepingbeauty_sleepwalk",
      dialogue: [
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "睡美人！都已經下午三點了，你開著強制睡眠領域讓整座小鎮都在打瞌睡，快點清醒過來啦！"
        },
        {
          speaker: "睡美人・奧蘿拉",
          faction: "enemy",
          side: "right",
          sprite: "sleepingbeauty_sleepwalk",
          text: "呼……唔嗯……梅菲絲說不能讓外人靠近床墊……夢遊防禦模式……啟動……"
        }
      ]
    },
    {
      id: "s4_red_vs_sleep_rage",
      label: "小紅帽 vs 暴走睡美人（Phase 2 起床氣大爆發！）",
      unitA: "redhood",
      unitB: "sleepingbeauty_boss",
      dialogue: [
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "奧蘿拉小姐冷靜一點啊！我們是來幫你解除黑魔女催眠的，不是故意吵你睡覺的啦！"
        },
        {
          speaker: "睡美人・奧蘿拉",
          faction: "enemy",
          side: "right",
          sprite: "sleepingbeauty_boss",
          text: "少廢話！！不管是黑魔女還是你們，吵醒本公主睡覺就是死罪！！給我吃下全出力暗紫暴走重砲！！"
        }
      ]
    },
    {
      id: "s4_cindy_vs_witch",
      label: "灰姑娘 vs 黑魔女・梅菲絲（小BOSS）",
      unitA: "cinderella",
      unitB: "witch_subboss",
      dialogue: [
        {
          speaker: "灰姑娘・辛德瑞拉",
          faction: "player",
          side: "left",
          sprite: "cinderella",
          text: "繼母才剛逼我午夜十二點斷電，你們又洗腦別人下午強制睡覺——黑童話帝國根本是作息糾察隊吧？！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "哼，你懂什麼？只要把奧蘿拉鎖在夢遊催眠裡，整個領域就能替帝國源源不絕產出夢境電力！乖乖被紡錘刺中吧！"
        }
      ]
    },
    {
      id: "s4_brick_vs_sleep_rage",
      label: "豬三弟 vs 暴走睡美人（Phase 2）",
      unitA: "brickpig",
      unitB: "sleepingbeauty_boss",
      dialogue: [
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "慢著！你暴走後這台雙人床要塞的 H 型鋼床架居然連紫電都扛得住？！這抗震係數簡直是建築奇蹟啊！"
        },
        {
          speaker: "睡美人・奧蘿拉",
          faction: "enemy",
          side: "right",
          sprite: "sleepingbeauty_boss",
          text: "吵死了！誰管你什麼建築結構——敢打擾我補眠，我就連你那台水泥方塊一起轟成碎石！！"
        }
      ]
    }
  ],

  // 第 7 話開場劇情（揭曉黑魔女洗腦夢遊中的睡美人！）
  prologueDialogue: [
    {
      scene: "📍 北境荊棘城堡外圍｜強制睡眠領域",
      clearPortraits: true,
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "小紅帽一行人追著帝國訊號來到北境城堡，空氣中竟飄滿了令人眼皮直往下掉的紫翠催眠霧氣……"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "哈啊……奇怪，我明明是木頭做的一點都不會想睡……（卡擦！鼻子伸長）好吧我現在超想直接躺草地睡午覺的！"
    },
    {
      speaker: "黑魔女・梅菲絲",
      faction: "enemy",
      side: "right",
      sprite: "witch_subboss",
      text: "呵呵呵，歡迎光臨『強制睡眠領域』！我早就對奧蘿拉施下深層洗腦催眠，讓她在夢遊中替帝國源源不絕發電——你們也一起躺下吧！"
    },
    {
      speaker: "睡美人・奧蘿拉",
      faction: "enemy",
      side: "right",
      sprite: "sleepingbeauty_sleepwalk",
      text: "呼……唔嗯……梅菲絲說外面的聲音好吵……自動巡航……把入侵者……通通趕走……"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "天哪，後方那台雙人床要塞裡的睡美人竟然閉著眼睛在夢遊作戰？！她完全被黑魔女洗腦控制了！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "大家打起精神！先把顧門的黑魔女解決，再把睡美人機體上的洗腦控制環打破、把她叫醒吧！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "本關為雙 BOSS ＋ 兩階段變身戰！注意砲擊敵軍與睡美人皆具備【2–4 格】遠程砲擊能力，擊破夢遊形態後將引爆第二階段暴走！"
    }
  ],

  // 第 7 話過關劇情：睡美人發現被偷抽電力氣炸主動要討公道受邀入隊 → 劇情急轉直下回扣小紅帽主線「外婆被綁架了？！」
  victoryDialogue: [
    {
      scene: "📍 荊棘城堡庭院（鬧鐘停止後）",
      clearPortraits: true,
      speaker: "睡美人・奧蘿拉",
      faction: "player",
      side: "left",
      sprite: "sleepingbeauty",
      text: "揉揉眼睛……呼，被你們這麼一轟我終於徹底清醒了。等等，剛才黑魔女逃跑時是不是說了什麼『夢境發電計畫』？"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "我剛檢查了一下你床墊底下的線路——黑魔女根本偷偷接了高壓電纜，把你的瞌睡能量全抽去給黑童話帝國當免費電力啊！"
    },
    {
      speaker: "睡美人・奧蘿拉",
      faction: "player",
      side: "left",
      sprite: "sleepingbeauty",
      text: "什麼？！難怪我睡了一百年還覺得越睡越累！！敢騙我躺床墊還偷接電表，黑魔女這個仇我一定要親自討回來！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "看你起床氣這麼有幹勁——奧蘿拉，我們正要追查逃跑的黑魔女跟黑童話帝國，要不要一起加入小隊，親自把那筆電費討回來？"
    },
    {
      speaker: "睡美人・奧蘿拉",
      faction: "player",
      side: "left",
      sprite: "sleepingbeauty",
      text: "正合我意！這口氣不討回來我根本睡不著覺，我跟『極致賴床號』現在就跟你們出發！"
    },
    {
      scene: "📍 突發緊急警報！小紅帽的通訊器突然響起！",
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "（嗶——嗶——嗶——！小紅帽的加密頻道突然彈出外婆家地下格納庫的防盜警報！）"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "咦？！是外婆家的防盜系統？！……什麼？！監視器畫面裡……大野狼、邪惡繼母，還有剛逃走的黑魔女竟然聯手包圍了外婆家，把外婆抓走了？！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "糟糕！他們一定是趁我們跑來北境森林，反過來偷襲我們大本營！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "這群傢伙竟然敢動我外婆！！大家立刻全速折返黑森林——整備完馬上殺回外婆家救人！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 7 CLEAR！【睡美人・奧蘿拉／極致賴床號】正式加入小隊！劇情急轉直下——整備後火速回防第 8 話《緊急回防！外婆被綁架了？！》！"
    }
  ]
};

window.SFTW.Stages = window.SFTW.Stages || {};
window.SFTW.Stages[7] = window.SFTW.Stage7;
