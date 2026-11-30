/**
 * 第三話：《午夜十二點斷電危機！說得欠債的豬大哥！》
 * - 新我方：灰姑娘・辛德瑞拉（南瓜變形機 PUMPKIN-MK2）
 * - 經典機戰【💬 說得】系統：豬大哥因草屋被吹爆誤簽高利貸被迫站在敵陣，讓「豬三弟」靠近相鄰 1 格執行【說得】即可讓他反水加入我方！
 * - 敵方增援時機：第 3 回合【敵方階段開始】＋ 踏入皇宮鐘樓防線【區域觸發】！
 * - BOSS 擊墜當下立即觸發對話！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage6 = {
  id: 6,
  maxDeploy: 5,
  forcedUnits: ["redhood", "brickpig"],
  stageGuestUnits: ["cinderella"],
  allySpawnSlots: [{x:2,y:12},{x:3,y:11},{x:4,y:10},{x:1,y:13},{x:2,y:11},{x:3,y:12}],
  title: "第 6 話：午夜十二點斷電危機！說得欠債的豬大哥！",
  shortTitle: "第 6 話：午夜斷電與說得豬大哥",
  objectiveText: "勝利條件：說得豬大哥並全滅其餘敵軍（敗北：小紅帽被擊墜、我方全滅，或誤將敵對豬大哥擊墜）",
  forbidDefeatEnemyIds: ["u3_strawpig"],
  forbidDefeatMessage: {
    title: "💥 作戰失敗：誤擊豬大哥・斯特羅！",
    desc: "敵對狀態的豬大哥遭到擊墜導致說得作戰失敗，請重新挑戰並讓【豬三弟・布里克】靠近執行【💬 說得】！"
  },
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion"],
  map: [
    ["F","F","P","P","R","R","R","R","R","R","B","P","P","F","F"],
    ["F","P","P","B","R","P","P","P","P","R","P","P","P","P","F"],
    ["P","P","R","R","R","P","X","P","P","R","B","P","P","P","P"],
    ["P","P","R","P","P","P","P","P","R","R","R","R","P","P","P"],
    ["P","P","R","P","B","P","P","R","R","P","P","R","P","F","P"],
    ["P","F","R","P","P","P","R","R","P","P","X","R","P","P","P"],
    ["P","P","R","R","R","R","R","P","P","B","P","R","P","P","P"],
    ["P","P","P","P","P","R","P","P","P","P","P","R","R","R","P"],
    ["P","F","P","B","P","R","P","F","P","P","P","P","P","P","P"],
    ["P","P","P","P","R","R","P","P","P","B","P","P","F","P","P"],
    ["P","P","R","R","R","P","P","X","P","P","P","P","P","P","F"],
    ["P","P","R","P","P","P","F","P","P","P","B","P","P","F","F"],
    ["F","P","R","P","P","P","P","P","P","F","P","P","F","F","F"],
    ["F","P","P","P","F","P","P","P","P","P","P","F","F","F","F"],
    ["F","F","P","P","P","P","F","P","P","P","F","F","F","F","F"]
  ],

  initialUnits: [
    { id: "u3_redhood",    templateId: "redhood",         x: 2,  y: 12 },
    { id: "u3_pinocchio",  templateId: "pinocchio",       x: 1,  y: 13 },
    { id: "u3_brickpig",   templateId: "brickpig",        x: 3,  y: 11 },
    { id: "u3_cinderella", templateId: "cinderella",      x: 4,  y: 10 },
    // 豬大哥初始以「敵軍」登場，可被豬三弟相鄰【說得】轉為友軍！
    {
      id: "u3_strawpig",
      templateId: "strawpig",
      x: 7,
      y: 7,
      customName: "豬大哥・斯特羅（債奴）",
      overrides: {
        faction: "enemy",
        codexId: "strawpig_enemy",
        spriteId: "strawpig_enemy",
        mechName: "稻草重裝改・債奴查封型",
        level: 3,
        bounty: 2400, maxHp: 4500
      }
    },
    { id: "u3_clock_1",    templateId: "clock_knight",    x: 9,  y: 9,  customName: "查封發條兵 A", overrides: { level: 5, maxHp: 4600 } },
    { id: "u3_clock_4",    templateId: "wolf_demolisher", x: 8,  y: 5,  customName: "查封重砲狼", overrides: { level: 5, maxHp: 4900 } },
    { id: "u3_clock_5",    templateId: "pillow_golem",    x: 11, y: 4,  customName: "查封重裝枕頭兵", overrides: { level: 5, maxHp: 5500 } },
    { id: "u3_clock_2",    templateId: "clock_knight",    x: 11, y: 5,  customName: "查封發條兵 B", overrides: { level: 5, maxHp: 4600 } },
    { id: "u3_clock_3",    templateId: "clock_knight",    x: 11, y: 8,  customName: "查封發條兵 C", overrides: { level: 5, maxHp: 4600 } },
    { id: "u3_boss",       templateId: "stepmother_boss", x: 12, y: 2, overrides: { level: 6, maxHp: 12900, armor: 152 } }
  ],

  // 經典機戰【💬 說得】事件設定
  persuasions: [
    {
      id: "s3_persuade_strawpig",
      speakerTemplateId: "brickpig",
      targetUnitId: "u3_strawpig",
      unlockTemplateId: "strawpig",
      newPilotName: "豬大哥・斯特羅",
      dialogue: [
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "大哥！快停手！你怎麼會幫邪惡繼母打工，連合約利率都沒看清楚就簽名嗎？！"
        },
        {
          speaker: "豬大哥・斯特羅",
          faction: "enemy",
          side: "right",
          sprite: "strawpig_enemy",
          text: "三弟我也不想啊！昨天草屋被大野狼吹爆，繼母說『首月零利率免保人』，誰知道第二個月日息 999% 啦！"
        },
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "真是敗給你了……我剛用工地營收幫你把債轉去格林公股銀行低利分期了，快關掉敵我識別過來幫忙！"
        },
        {
          speaker: "豬大哥・斯特羅",
          faction: "player",
          side: "left",
          sprite: "strawpig",
          text: "真的嗎？！三弟你簡直是我的再生父母！老子不幹帝國打工仔啦，繼母你那張高利貸合約自己留著燒吧！"
        },
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "可惡的債務人竟然當場毀約倒戈！討債部隊，把他們兄弟倆一起查封！"
        },
        {
          speaker: "系統提示",
          faction: "neutral",
          side: "none",
          text: "💬 說得成功！【豬大哥・斯特羅（稻草重裝改）】由敵軍轉為我方友軍，並正式加入格納庫陣容！"
        }
      ]
    }
  ],

  // 敵軍增援：嚴格遵守「敵方階段開始」或「進入特定區域」觸發！
  reinforcements: [
    {
      id: "s3_reinf_enemy_t3",
      trigger: "enemyPhaseStart",
      turn: 2,
      faction: "enemy",
      units: [
        { id: "u3_reinf_1", templateId: "clock_knight", x: 14, y: 7, customName: "午夜發條兵 A", overrides: { level: 5, maxHp: 4600 } },
        { id: "u3_reinf_2", templateId: "clock_knight", x: 14, y: 9, customName: "午夜發條兵 B", overrides: { level: 5, maxHp: 4800 } }
      ],
      dialogue: [
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "哼哼，時間快逼近午夜十二點了！午夜發條查封隊，立刻進場接管那台南瓜變形機！"
        },
        {
          speaker: "灰姑娘・辛德瑞拉",
          faction: "player",
          side: "left",
          sprite: "cinderella",
          text: "糟了，繼母的發條騎士團從側面包抄增援了！大家快幫我撐住，只要電量還夠，我就能靠高速推進閃開他們的攻擊！"
        }
      ]
    },
    {
      id: "s3_reinf_zone",
      trigger: "onEnterArea",
      area: { minX: 9, maxX: 14, minY: 0, maxY: 4 },
      requireAliveTemplateId: "stepmother_boss",
      faction: "enemy",
      units: [
        { id: "u3_guard_1", templateId: "clock_knight", x: 14, y: 2, customName: "繼母親衛發條騎士", overrides: { level: 5, maxHp: 4800 } }
      ],
      dialogue: [
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "竟然逼近我的鐘樓防線！親衛發條騎士，出來擋住這群野蠻人！"
        }
      ]
    }
  ],

  // 特定機體擊墜當下立即觸發對話（非關卡結束才播！）
  unitDefeatDialogues: {
    stepmother_boss: [
      {
        speaker: "邪惡繼母・特蕾梅",
        faction: "enemy",
        side: "right",
        sprite: "stepmother_boss",
        text: "荒唐……我的貴賓魔鏡催債號竟然被一群童話屁孩打壞了！這筆維修費我一定會連本帶利向你們索賠！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（魔鏡催債號冒出濃煙，繼母氣急敗壞地啟動緊急傳送撤離了戰場！）"
      }
    ],
    u3_strawpig: [
      {
        speaker: "豬大哥・斯特羅",
        faction: "enemy",
        side: "right",
        sprite: "strawpig_enemy",
        text: "痛痛痛！！機甲要炸了啦——！三弟你怎麼真的狠心把親大哥打爆了，這下債沒還成我還要多賠一台機甲啊——！！"
      },
      {
        speaker: "豬三弟・布里克",
        faction: "player",
        side: "left",
        sprite: "brickpig",
        text: "糟了！！沒控制好力道真的把大哥打爆了！不行，這仗不能就這樣算了，我們必須重整作戰把大哥平安救回來！！"
      }
    ]
  },

  // 死對頭首次交戰專屬對話（角色對話保持沉浸不出戲，不提系統指令詞）
  battleDialogues: [
    {
      id: "s3_cindy_vs_stepmother",
      label: "灰姑娘 vs 邪惡繼母・特蕾梅",
      unitA: "cinderella",
      unitB: "stepmother_boss",
      dialogue: [
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "呵呵呵，辛德瑞拉，距離午夜十二點只剩幾分鐘，等你的南瓜機自動斷電，我就能免費收編這台限量機體了！"
        },
        {
          speaker: "灰姑娘・辛德瑞拉",
          faction: "player",
          side: "left",
          sprite: "cinderella",
          text: "少做夢了繼母！那條『十二點強制斷電』分明是你在我充電樁動的手腳吧！"
        },
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "誰叫你沒付清皇宮舞會的加班電費呢？乖乖接受魔鏡極光砲的強制查封吧！"
        },
        {
          speaker: "灰姑娘・辛德瑞拉",
          faction: "player",
          side: "left",
          sprite: "cinderella",
          text: "在電池歸零之前，我會先用玻璃鞋光束踢把你的魔鏡踢成萬花筒！"
        }
      ]
    },
    {
      id: "s3_brick_vs_straw_enemy",
      label: "豬三弟 vs 敵對豬大哥（交鋒）",
      unitA: "brickpig",
      unitB: "strawpig",
      requireUnitBFaction: "enemy",
      dialogue: [
        {
          speaker: "豬大哥・斯特羅",
          faction: "enemy",
          side: "right",
          sprite: "strawpig_enemy",
          text: "等、等等三弟！幹嘛真的動手啦，我是被那張吸血合約逼的，我們是親兄弟有話好好談嘛！"
        },
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "誰叫你嘴上喊救命、手裡稻草叉還往我裝甲上戳！先別亂動，等我靠近你再好好把你罵醒！"
        }
      ]
    },
    {
      id: "s3_straw_ally_vs_stepmother",
      label: "回歸我方的豬大哥 vs 邪惡繼母",
      unitA: "strawpig",
      unitB: "stepmother_boss",
      requireUnitAFaction: "player",
      dialogue: [
        {
          speaker: "豬大哥・斯特羅",
          faction: "player",
          side: "left",
          sprite: "strawpig",
          text: "邪惡繼母！我三弟已經幫我辦好公股銀行低利轉貸了，你那張 999% 吸血合約今天正式作廢！"
        },
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "區區一隻欠債的稻草豬也敢對債主大小聲！看我連你的違約金一起討回來！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 午夜 11:45｜皇宮鐘樓廣場",
      clearPortraits: true,
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "午夜鐘聲步步逼近。皇宮廣場上，灰姑娘的『南瓜變形機』正閃爍著刺眼的低電量紅燈……"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "糟了糟了，電量只剩 15%，午夜十二點就要強制斷電關機了！繼母你別再追著我貼查封條啦！"
    },
    {
      speaker: "邪惡繼母・特蕾梅",
      faction: "enemy",
      side: "right",
      sprite: "stepmother_boss",
      text: "呵呵呵，辛德瑞拉，這台南瓜機的魔力充電費你已經拖欠三期了！而且我今天還剛簽下一位新的免費打工仔幫忙喔——"
    },
    {
      speaker: "豬大哥・斯特羅",
      faction: "enemy",
      side: "right",
      sprite: "strawpig_enemy",
      text: "（欲哭無淚）那個……灰姑娘小姐不好意思，我真的只是不小心簽錯『日息 999%』重建貸款才來兼差討債的……"
    },
    {
      scene: "📍 皇宮西側大道（小紅帽小隊火速趕到！）",
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "灰姑娘撐住，我們接到求救訊號趕來支援了！……等等，豬三弟，你快看繼母旁邊那台黃色機甲！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "大、大哥？！我就知道你亂簽高利貸傳單了！怎麼連機甲都被改塗裝抓去當討債打手啊！"
    },
    {
      speaker: "豬大哥・斯特羅",
      faction: "enemy",
      side: "right",
      sprite: "strawpig_enemy",
      text: "三弟救命啊！！她說只要不把你們打跑，明天利息就要再翻倍啦！！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "大家千萬手下留情，絕對不能把大哥的機甲打爆！他只是被高利貸逼急了——掩護我靠近他，我來親自把大哥喊醒！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "【💬 說得任務】讓【豬三弟・布里克】移動至【豬大哥】相鄰 1 格內執行【💬 說得】讓他歸隊！⚠️ 注意：不可在說得前擊墜豬大哥，否則作戰失敗！"
    }
  ],

  // 第 6 話過關劇情：灰姑娘原本就決心反抗黑童話帝國壓榨，與小紅帽一拍即合受邀入隊！
  victoryDialogue: [
    {
      scene: "📍 午夜 11:59｜皇宮鐘樓廣場（戰鬥結束後）",
      clearPortraits: true,
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "呼……距離午夜十二點只剩三十秒，總算把繼母跟發條騎士團全部打跑了！謝謝你們特地趕來，不然今晚南瓜機真的要被查封了。"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "其實這幾個月我一直在暗中調查繼母背後的那個『黑童話帝國』。他們不只壓榨我，還到處用高利貸跟武力欺負整個童話大陸的居民，我早就想徹底反抗他們了！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "原來你跟我們想的一樣！剛才連我外婆的紅豆湯跟豬三弟的工地都差點被他們搞砸——既然我們目標都是把黑童話帝國掀掉，灰姑娘，要不要正式加入我們一起作戰？"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "沒錯！你的南瓜機機動性這麼強，有你幫我們切後排，邪惡繼母下次再來就別想跑掉了！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "這正是我求之不得的！順便幫我把外婆那顆行動電源借接一下，我灰姑娘與南瓜變形機，從今天起就與各位並肩作戰到底！"
    },
    {
      scene: "📍 灰姑娘攔截到帝國加密頻道！",
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "對了，我之前追蹤繼母資金流向時發現——她把大筆經費都撥去北邊森林的『強制睡眠領域』，似乎是『黑魔女』跟『睡美人』那邊正在進行某種發電計畫！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "強制睡眠領域？聽起來超可疑的，我們先回格納庫整頓裝備，馬上出發去北邊查個水落石出！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 6 CLEAR！【灰姑娘／南瓜變形機】與成功勸回的【豬大哥／稻草重裝改】正式加入整備格納庫！整備後即可出擊第 7 話！"
    }
  ]
};

window.SFTW.Stages = window.SFTW.Stages || {};
window.SFTW.Stages[6] = window.SFTW.Stage6;
