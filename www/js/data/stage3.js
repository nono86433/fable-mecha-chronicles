/**
 * 第三話：《失落的智慧晶片！奧茲農場突襲戰》（綠野仙蹤篇 I — 稻草人主線）
 * - 強制出擊：小紅帽、稻草人（智腦稻草機 SCARECROW-AI）
 * - 劇情：稻草人被黑童話帝國搶走「智慧大腦晶片」，與夥伴聯手奪回晶片、正式開竅覺醒戰術狙擊火力！
 * - 難度設計（4,000 HP 基準）：6 台敵方先鋒＋第 2 回合敵方階段即增援 3 台，避免清太快跳過增援！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage3 = {
  id: 3,
  title: "第 3 話：失落的智慧晶片！奧茲農場突襲戰",
  shortTitle: "第 3 話：奧茲農場・稻草人之智",
  objectiveText: "勝利條件：擊退搶奪晶片的帝國部隊並擊墜黑魔女分隊（敗北：小紅帽或稻草人被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  maxDeploy: 3,
  forcedUnits: ["redhood"],
  stageGuestUnits: ["scarecrow"],
  unlockOnStart: ["brickpig"],
  allySpawnSlots: [
    { x: 2, y: 12 }, { x: 4, y: 11 }, { x: 1, y: 12 }, { x: 3, y: 12 }, { x: 2, y: 13 }, { x: 4, y: 12 }
  ],
  map: [
    ["F","F","P","P","P","R","R","P","P","P","P","F","F","F","F"],
    ["F","P","P","F","P","R","P","P","B","P","P","P","P","F","F"],
    ["P","P","R","R","R","R","P","P","P","P","X","P","P","P","F"],
    ["P","P","R","P","P","P","P","F","P","R","R","R","P","P","P"],
    ["P","F","R","P","B","P","P","P","R","R","P","R","P","P","P"],
    ["P","P","R","P","P","P","R","R","R","P","P","R","P","F","P"],
    ["P","P","R","R","R","R","R","P","P","B","P","R","P","P","P"],
    ["P","P","P","P","X","R","P","P","F","P","P","R","R","P","P"],
    ["P","F","P","B","P","R","P","P","P","P","P","P","R","P","P"],
    ["P","P","P","P","R","R","P","P","X","P","B","P","R","P","F"],
    ["P","P","R","R","R","P","P","F","P","P","P","P","P","F","F"],
    ["P","P","R","P","P","P","P","P","P","P","P","P","F","F","F"],
    ["F","P","R","P","P","P","F","P","P","P","P","F","F","F","F"],
    ["F","P","P","P","F","P","P","P","P","F","P","F","F","F","F"],
    ["F","F","P","P","P","P","F","P","P","P","F","F","F","F","F"]
  ],

  initialUnits: [
    { id: "u3_redhood",   templateId: "redhood",   x: 2, y: 12 },
    { id: "u3_scarecrow", templateId: "scarecrow", x: 4, y: 11 },
    { id: "u3_pinocchio", templateId: "pinocchio", x: 1, y: 12 },
    { id: "u3_brickpig",  templateId: "brickpig",  x: 3, y: 12 },
    // 敵軍 6 台：狼兵＋工程砲兵＋小王黑魔女前哨（4000 基準平衡配置）
    { id: "u3_w1", templateId: "wolf_grunt",      x: 6,  y: 9,  customName: "晶片搶奪狼兵 A", overrides: { level: 3, maxHp: 3400 } },
    { id: "u3_w2", templateId: "wolf_grunt",      x: 8,  y: 10, customName: "晶片搶奪狼兵 B", overrides: { level: 3, maxHp: 3400 } },
    { id: "u3_w3", templateId: "wolf_demolisher", x: 7,  y: 6,  customName: "奧茲農田砲擊狼 A", overrides: { level: 3, maxHp: 4000 } },
    { id: "u3_w4", templateId: "wolf_demolisher", x: 10, y: 7,  customName: "奧茲農田砲擊狼 B", overrides: { level: 3, maxHp: 4000 } },
    { id: "u3_c1", templateId: "clock_knight",    x: 9,  y: 4,  customName: "帝國押運發條兵", overrides: { level: 4, maxHp: 3800 } },
    {
      id: "u3_subboss_witch",
      templateId: "witch_subboss",
      x: 11,
      y: 2,
      customName: "黑魔女・梅菲絲（晶片奪取隊長）",
      overrides: {
        isBoss: true,
        bossTier: "sub",
        level: 4,
        maxHp: 7800,
        armor: 128,
        bounty: 6400,
        role: "第 3 話小王・智慧晶片掠奪指揮"
      }
    }
  ],

  // 提早至第 2 回合敵方階段開始即增援，確保玩家一定會遇到增援波次！
  reinforcements: [
    {
      id: "s3_oz_reinf_t2",
      trigger: "enemyPhaseStart",
      turn: 2,
      faction: "enemy",
      units: [
        { id: "u3_r1", templateId: "wolf_grunt",      x: 13, y: 5, customName: "增援狼兵 A", overrides: { level: 3, maxHp: 3400 } },
        { id: "u3_r2", templateId: "wolf_demolisher", x: 13, y: 8, customName: "增援砲擊狼 B", overrides: { level: 3, maxHp: 4000 } },
        { id: "u3_r3", templateId: "clock_knight",    x: 6,  y: 0, customName: "增援發條兵 C", overrides: { level: 4, maxHp: 3800 } }
      ],
      dialogue: [
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "哼，不過是一台沒腦子的稻草人機甲，竟敢找幫手來搶回『智慧晶片』？增援部隊從兩翼夾擊，別讓他們靠近！"
        },
        {
          speaker: "稻草人・史凱爾",
          faction: "player",
          side: "left",
          sprite: "scarecrow",
          text: "哇啊啊！北邊跟東邊又冒出好多壞人！一、二、五……呃，到底是三台還是三十台啊？沒有大腦晶片我連數數都數不清楚啦，小紅帽快幫我想辦法！！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "冷靜點稻草人，只有三台增援而已！大家注意北側跟東側兩翼，先穩住陣型攔下他們，再一口氣打倒黑魔女把他的大腦晶片搶回來！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u3_subboss_witch: [
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "可惡！智慧晶片竟然自動飛回那台稻草人頭上了？！……哼，沒關係，錫鐵人的『感情核心爐』還鎖在我們翡翠鍛造廠裡，有本事就追過來吧！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（黑魔女化作翠綠閃光撤離，一枚閃爍藍光的『智慧大腦晶片』精準嵌入智腦稻草機額頭！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s3_scarecrow_vs_witch",
      label: "稻草人 vs 黑魔女（奪回智慧大腦！）",
      unitA: "scarecrow",
      unitB: "witch_subboss",
      dialogue: [
        {
          speaker: "稻草人・史凱爾",
          faction: "player",
          side: "left",
          sprite: "scarecrow",
          text: "黑魔女！把我原本的『智慧大腦晶片』還來！沒有它我連 1+1 都要拿稻草出來數啊！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "笑死人了，這麼高階的演算晶片裝在稻草人身上根本是暴殄天物，乖乖讓給黑童話帝國研究吧！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 黃磚大道北口・奧茲麥田農場",
      clearPortraits: true,
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "小紅帽，剛才打聽到我大哥跟二哥都往西邊跑了，但前面這片黃金麥田正傳來爆炸聲！好像有人被黑童話帝國圍攻！"
    },
    {
      speaker: "稻草人・史凱爾",
      faction: "player",
      side: "left",
      sprite: "scarecrow",
      text: "救、救命啊！那個戴黑角頭盔的魔女把我們奧茲三人組的寶物全都搶走了——我的『智慧大腦晶片』、錫鐵人的『感情核心』，還有獅子的『勇氣徽章』！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "別怕！我這台誠實木偶號剛裝好老木匠特調的【🔧 戰場修理組】！只要站到受傷隊友旁邊就能修好裝甲，儘管往前衝吧！"
    },
    {
      speaker: "黑魔女・梅菲絲",
      faction: "enemy",
      side: "right",
      sprite: "witch_subboss",
      text: "哎呀，這不是壞了沃爾夫好事的紅斗篷外送小妹嗎？正好連這台沒腦袋的稻草人一起收拾掉！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "又是黑童話帝國到處搶人東西！稻草人先生，我們幫你把『智慧大腦晶片』搶回來，再去救你的兩位同伴！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "綠野仙蹤篇 I 開戰！本關【稻草人】強制出擊（敏捷高命中狙擊機）；【皮諾丘】靠近受傷隊友相鄰 1 格可使用【🔧 修理隊友】！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 奧茲麥田農場（奪回智慧大腦晶片後）",
      clearPortraits: true,
      speaker: "稻草人・史凱爾",
      faction: "player",
      side: "left",
      sprite: "scarecrow",
      text: "（雙眼亮起璀璨藍光）太棒了！！智慧晶片重新連線完成！我現在一秒就能算出敵軍三十種包圍路線，腦袋從來沒這麼清醒過！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "哇，連說話語氣都瞬間變聰明了！剛剛黑魔女撤退時說，你另一位同伴【錫鐵人】的感情核心被鎖在東邊的『翡翠鍛造廠』！"
    },
    {
      speaker: "稻草人・史凱爾",
      faction: "player",
      side: "left",
      sprite: "scarecrow",
      text: "沒錯！錫鐵人沒有『感情核心爐』就連機油都會凍住動彈不得。小紅帽，可以讓我跟你們一起行動嗎？我想跟大家一起殺進翡翠鍛造廠幫錫鐵人找回他的心！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "當然歡迎！有史凱爾這麼可靠的軍師一起同行，我們一定能順利救出錫鐵人，出發吧！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 3 CLEAR！【稻草人・史凱爾（智腦稻草機）】正式入隊！整備後可選擇出擊編組，前往第 4 話幫錫鐵人奪回感情之心！"
    }
  ]
};

window.SFTW.Stages[3] = window.SFTW.Stage3;
