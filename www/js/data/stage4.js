/**
 * 第四話：《生鏽的鋼鐵之心！翡翠鍛造廠奪還戰》（綠野仙蹤篇 II — 錫鐵人主線）
 * - 強制出擊：小紅帽、稻草人、錫鐵人（重裝鋼心機 TIN-HEART）
 * - 劇情：殺入帝國翡翠鍛造廠，奪回被搶走的「感情核心爐」，讓錫鐵人重獲炙熱之心成為超硬坦型守護神！
 * - 難度設計：7 台敵軍＋第 2 回合敵方階段增援 3 台，大野狼領軍把守鍛造廠！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage4 = {
  id: 4,
  title: "第 4 話：生鏽的鋼鐵之心！翡翠鍛造廠奪還戰",
  shortTitle: "第 4 話：翡翠鍛造廠・錫鐵人之心",
  objectiveText: "勝利條件：擊潰鍛造廠敵軍並打倒大野狼奪回感情核心（敗北：小紅帽或錫鐵人被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  maxDeploy: 4,
  forcedUnits: ["redhood", "scarecrow"],
  stageGuestUnits: ["tinman"],
  unlockOnStart: ["brickpig", "scarecrow"],
  allySpawnSlots: [
    { x: 2, y: 12 }, { x: 4, y: 11 }, { x: 3, y: 11 }, { x: 1, y: 12 }, { x: 2, y: 13 }, { x: 4, y: 12 }
  ],
  map: [
    ["F","F","P","P","B","R","R","R","B","P","P","P","F","F","F"],
    ["F","P","P","P","P","R","P","R","P","P","B","P","P","F","F"],
    ["P","P","B","P","P","R","P","R","P","X","P","P","P","P","F"],
    ["P","P","P","R","R","R","B","R","R","R","P","P","B","P","P"],
    ["P","F","P","R","P","P","P","P","P","R","P","P","P","P","P"],
    ["P","P","R","R","P","X","P","B","P","R","R","R","P","F","P"],
    ["P","P","R","P","P","P","P","P","P","P","P","R","P","P","P"],
    ["P","B","R","P","P","R","R","R","R","P","P","R","P","P","P"],
    ["P","P","R","R","R","R","P","P","R","P","B","R","P","P","F"],
    ["P","F","P","P","P","R","P","X","R","R","R","R","P","F","F"],
    ["P","P","P","B","P","R","P","P","P","P","P","P","P","F","F"],
    ["P","P","R","R","R","R","P","F","P","B","P","P","F","F","F"],
    ["F","P","R","P","P","P","P","P","P","P","P","F","F","F","F"],
    ["F","P","P","P","F","P","P","P","P","F","P","F","F","F","F"],
    ["F","F","P","P","P","P","F","P","P","P","F","F","F","F","F"]
  ],

  initialUnits: [
    { id: "u4_redhood",   templateId: "redhood",   x: 2, y: 12 },
    { id: "u4_tinman",    templateId: "tinman",    x: 4, y: 11 },
    { id: "u4_scarecrow", templateId: "scarecrow", x: 3, y: 11 },
    { id: "u4_pinocchio", templateId: "pinocchio", x: 1, y: 12 },
    { id: "u4_brickpig",  templateId: "brickpig",  x: 2, y: 13 },
    // 敵軍 7 台（多元配置＋大野狼領銜守廠）
    { id: "u4_w1", templateId: "wolf_grunt",      x: 6,  y: 9,  customName: "鍛造廠警衛狼 A", overrides: { level: 4, maxHp: 4100 } },
    { id: "u4_w2", templateId: "wolf_demolisher", x: 9,  y: 9,  customName: "鍛造廠重砲狼 B", overrides: { level: 4, maxHp: 4800 } },
    { id: "u4_c1", templateId: "clock_knight",    x: 7,  y: 6,  customName: "熔爐發條守衛 A", overrides: { level: 4, maxHp: 4500 } },
    { id: "u4_c2", templateId: "clock_knight",    x: 11, y: 7,  customName: "熔爐發條守衛 B", overrides: { level: 4, maxHp: 4500 } },
    { id: "u4_p1", templateId: "pillow_golem",    x: 8,  y: 4,  customName: "帝國防爆枕頭兵", overrides: { level: 4, maxHp: 5300 } },
    { id: "u4_w3", templateId: "wolf_demolisher", x: 11, y: 4,  customName: "鍛造廠重砲狼 C", overrides: { level: 4, maxHp: 4800 } },
    {
      id: "u4_boss_wolf",
      templateId: "wolf_boss_s2",
      x: 7,
      y: 1,
      customName: "大野狼・沃爾夫（鍛造廠監工）",
      overrides: {
        isBoss: true,
        bossTier: "main",
        level: 5,
        maxHp: 11000,
        armor: 148,
        bounty: 7600,
        role: "第 4 話大王・感情核心保管監工"
      }
    }
  ],

  reinforcements: [
    {
      id: "s4_oz_reinf_t2",
      trigger: "enemyPhaseStart",
      turn: 2,
      faction: "enemy",
      units: [
        { id: "u4_r1", templateId: "wolf_demolisher", x: 13, y: 4, customName: "熔爐增援砲狼 A", overrides: { level: 4, maxHp: 4800 } },
        { id: "u4_r2", templateId: "clock_knight",    x: 13, y: 6, customName: "熔爐增援發條兵 B", overrides: { level: 4, maxHp: 4500 } },
        { id: "u4_r3", templateId: "wolf_grunt",      x: 4,  y: 0, customName: "熔爐增援狼兵 C", overrides: { level: 4, maxHp: 4100 } }
      ],
      dialogue: [
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "桀桀桀！這顆發熱的『感情核心爐』正好拿來當高爐燃料！增援全部給我圍上來，把這台生鏽鐵皮罐拆去煉鋼！"
        },
        {
          speaker: "錫鐵人・汀曼",
          faction: "player",
          side: "left",
          sprite: "tinman",
          text: "（機械音微震）……感情模組離線中，邏輯運算無法理解為什麼胸口會發緊……但我絕不能讓你們傷害小紅帽和史凱爾。重裝鋼甲展開，砲火由我來扛。"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u4_boss_wolf: [
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "嗚啊！！這台生鏽鐵皮人的重裝鋼甲怎麼硬得跟磚屋王一樣誇張，連我這砲都轟不穿？！糟了，機艙被震開、感情核心爐飛出去了——先撤去黃磚大道跟黑魔女會合！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（炙熱發光的『感情紅心核心爐』從大野狼機艙飛出，精準落回錫鐵人胸口，發出溫暖而震撼的脈動！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s4_tinman_vs_wolf",
      label: "錫鐵人 vs 大野狼（奪回感情之心！）",
      unitA: "tinman",
      unitB: "wolf_boss_s2",
      dialogue: [
        {
          speaker: "錫鐵人・汀曼",
          faction: "player",
          side: "left",
          sprite: "tinman",
          text: "大野狼，快把我的『感情核心爐』還給我！沒有心，我就沒辦法真切感受夥伴們的溫暖啊！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "囉嗦！鐵疙瘩要什麼感情，拿來幫我煮紅豆湯還比較實際——呃，我是說拿來熔煉黑核裝甲啦！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 翡翠鍛造廠外圍（奧茲遠征線 II）",
      clearPortraits: true,
      speaker: "錫鐵人・汀曼",
      faction: "player",
      side: "left",
      sprite: "tinman",
      text: "（關節發出嘎吱聲）謝謝你們幫我噴上潤滑油……大野狼把我的『感情核心爐』搶進鍛造廠裡面了。如果沒有那顆心，我覺得自己只是冰冷的鐵殼……"
    },
    {
      speaker: "稻草人・史凱爾",
      faction: "player",
      side: "left",
      sprite: "scarecrow",
      text: "別說傻話了汀曼！你剛剛在廠外還拼命替我擋下流彈，這份溫柔本身就是最棒的心！我們這就幫你把核心爐奪回來！"
    },
    {
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "哼，才剛把這批貨清點好，小紅帽你怎麼又追上來了！全體警衛出動，守住翡翠鍛造廠！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "錫鐵人先生跟豬三弟在前排頂住，皮諾丘隨時準備【🔧 修理】，我們一口氣打進鍛造廠！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "綠野仙蹤篇 II 開戰！本關【錫鐵人】強制出擊（超厚坦型前排，HP 高達 5,600、裝甲 182）！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 翡翠鍛造廠中央（奪回感情核心爐後）",
      clearPortraits: true,
      speaker: "錫鐵人・汀曼",
      faction: "player",
      side: "left",
      sprite: "tinman",
      text: "（胸口紅心爐散發溫暖金紅光芒，眼角閃過一滴機油淚光）好溫暖……我真的聽見自己的心跳聲了！謝謝你們，小紅帽、稻草人、還有各位！"
    },
    {
      speaker: "稻草人・史凱爾",
      faction: "player",
      side: "left",
      sprite: "scarecrow",
      text: "智慧回來了，心也回來了——現在只剩下我們最後一位夥伴『膽小獅・里昂』！大野狼剛剛逃往黃磚大道，獅子應該正被黑魔女與野狼聯軍困在那裡！"
    },
    {
      speaker: "錫鐵人・汀曼",
      faction: "player",
      side: "left",
      sprite: "tinman",
      text: "我絕不丟下任何一位朋友！小紅帽，請讓我陪你們一起衝去黃磚大道，幫里昂奪回他的『勇氣胸章』！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "歡迎同行，汀曼先生！有你這麼穩重又溫柔的前排守護大家，里昂一定很快就能得救！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 4 CLEAR！【錫鐵人・汀曼（重裝鋼心機）】正式加入格納庫！整備後前往第 5 話《黃磚大道・獅王之勇》！"
    }
  ]
};

window.SFTW.Stages[4] = window.SFTW.Stage4;
