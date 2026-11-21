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
    // 大 BOSS：睡美人・奧蘿拉（Lv.6，敵方強制睡眠暴走要塞形態，擁有專屬敵方 BOSS 立繪與圖鑑條目！）
    {
      id: "u4_mainboss",
      templateId: "sleepingbeauty_boss",
      x: 12,
      y: 2,
      customName: "睡美人・奧蘿拉（強制睡眠暴走）",
      overrides: {
        faction: "enemy",
        isBoss: true,
        bossTier: "main",
        level: 6,
        maxHp: 11600,
        armor: 158,
        bounty: 7500,
        role: "第 7 話大 BOSS・強制睡眠暴走要塞"
      }
    }
  ],

  // 增援：1. 擊破小 BOSS 黑魔女立即觸發（onUnitDefeated）；2. 第 4 回合敵方階段開始（enemyPhaseStart）
  reinforcements: [
    {
      id: "s4_reinf_on_subboss",
      trigger: "onUnitDefeated",
      targetTemplateId: "witch_subboss",
      faction: "enemy",
      units: [
        { id: "u4_reinf_p1", templateId: "pillow_golem", x: 13, y: 4, customName: "起床氣枕頭兵 A", overrides: { level: 6, maxHp: 4800 } },
        { id: "u4_reinf_p2", templateId: "pillow_golem", x: 11, y: 0, customName: "起床氣枕頭兵 B", overrides: { level: 6, maxHp: 4800 } }
      ],
      dialogue: [
        {
          speaker: "睡美人・奧蘿拉",
          faction: "enemy",
          side: "right",
          sprite: "sleepingbeauty_boss",
          text: "唔嗯……外面的爆炸聲好吵喔……黑魔女你怎麼被打飛了啦！枕頭守衛隊，快出來幫我把窗簾拉上！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "不好！打倒小 BOSS 黑魔女把大 BOSS 睡美人的起床氣吵醒，她叫出枕頭兵增援了！"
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

  // 雙 BOSS 擊墜當下立即觸發對話！
  unitDefeatDialogues: {
    witch_subboss: [
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "可惡……我的荊棘紡錘機居然撐不住！算了，反正奧蘿拉的極致賴床號已經啟動，這下你們自己去承受她的起床氣吧！"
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
        text: "（叮鈴鈴鈴鈴——！！極致賴床號的雙門鬧鐘被震得齊聲狂響，頂級記憶床墊護盾徹底失效！）"
      },
      {
        speaker: "睡美人・奧蘿拉",
        faction: "enemy",
        side: "right",
        sprite: "sleepingbeauty",
        text: "嗚哇——太吵了啦！！我起來了、我起來了就是嘛！別再搖我的床架了！！"
      }
    ]
  },

  // 宿敵首次交戰對話
  battleDialogues: [
    {
      id: "s4_red_vs_sleep",
      label: "小紅帽 vs 睡美人・奧蘿拉（大BOSS）",
      unitA: "redhood",
      unitB: "sleepingbeauty_boss",
      dialogue: [
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "睡美人！都已經下午三點了，你開著強制睡眠領域讓整座小鎮都在打瞌睡，快點起床啦！"
        },
        {
          speaker: "睡美人・奧蘿拉",
          faction: "enemy",
          side: "right",
          sprite: "sleepingbeauty_boss",
          text: "唔……再讓我睡五分鐘嘛……冷氣 18 度配頂級記憶床墊根本出不去，吵我的人一律吃棉被砲！"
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
          text: "繼母才剛逼我午夜十二點斷電，你們又逼大家下午強制睡覺——黑童話帝國根本是作息糾察隊吧？！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "哼，你懂什麼？只要全大陸都陷入深層睡眠，帝國就能白嫖源源不絕的夢境電力！乖乖被紡錘刺中吧！"
        }
      ]
    },
    {
      id: "s4_brick_vs_sleep",
      label: "豬三弟 vs 睡美人・奧蘿拉（大BOSS）",
      unitA: "brickpig",
      unitB: "sleepingbeauty_boss",
      dialogue: [
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "慢著！你這台雙人床要塞的床架居然用的是 H 型鋼結構？！這抗震係數簡直是建築奇蹟啊！"
        },
        {
          speaker: "睡美人・奧蘿拉",
          faction: "enemy",
          side: "right",
          sprite: "sleepingbeauty_boss",
          text: "嘿嘿……被內行人誇獎了呢……不過就算你誇我的床架，我也絕對不會起床的喔！"
        }
      ]
    }
  ],

  // 第 7 話開場劇情（接續第 3 話尾聲 → 揭曉黑魔女與睡美人雙 BOSS 登場！）
  prologueDialogue: [
    {
      scene: "📍 北境荊棘城堡外圍｜強制睡眠領域",
      clearPortraits: true,
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "小紅帽一行人追著帝國訊號來到北境城堡，空氣中竟飄滿了令人眼皮直往下掉的淡淡薰衣草霧氣……"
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
      text: "呵呵呵，歡迎光臨『強制睡眠領域』！為了給黑童話帝國發電，就請你們乖乖加入奧蘿拉的百年午休行列吧！"
    },
    {
      speaker: "睡美人・奧蘿拉",
      faction: "enemy",
      side: "right",
      sprite: "sleepingbeauty_boss",
      text: "唔嗯……梅菲絲，外面怎麼這麼吵呀……說好只要我繼續躺在頂級記憶床墊上，就不會有人來叫我起床的嘛……"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "天哪，前面是小 BOSS【黑魔女】，後方那台超巨大的移動雙人床要塞就是大 BOSS【睡美人】本人嗎？！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "大家打起精神！先把顧門的黑魔女解決，再去把睡美人的鬧鐘砲徹底敲響、把她叫醒吧！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "本關為雙 BOSS 戰！先突破前線【副・黑魔女（小BOSS）】與夢魘枕頭兵，再聯手迎戰後方【王・睡美人（大BOSS）】！"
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
