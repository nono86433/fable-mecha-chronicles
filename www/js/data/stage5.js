/**
 * 第五話：《覺醒的百獸咆哮！黃磚大道總攻防》（綠野仙蹤篇 III — 膽小獅主線）
 * - 強制出擊：小紅帽、稻草人、錫鐵人、膽小獅（勇氣獅王機 LION-BRAVE）
 * - 劇情：膽小獅原本嚇到不敢上前線，眼見稻草人與錫鐵人被雙 BOSS 包夾，終於突破恐懼覺醒「勇氣」大爆發！
 * - 綠野仙蹤三人組（智慧・感情・勇氣）正式大合流，並開啟完整多人「出擊機體選單」策略樂趣！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage5 = {
  id: 5,
  title: "第 5 話：覺醒的百獸咆哮！黃磚大道總攻防",
  shortTitle: "第 5 話：黃磚大道・獅王之勇",
  objectiveText: "勝利條件：保護膽小獅覺醒勇氣，擊潰黃磚大道帝國聯軍（敗北：小紅帽或膽小獅被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  maxDeploy: 4,
  forcedUnits: ["redhood", "scarecrow", "tinman"],
  stageGuestUnits: ["lion"],
  unlockOnStart: ["brickpig", "scarecrow", "tinman"],
  allySpawnSlots: [
    { x: 2, y: 12 }, { x: 4, y: 11 }, { x: 3, y: 11 }, { x: 3, y: 12 }, { x: 1, y: 12 }, { x: 2, y: 13 }
  ],
  map: [
    ["F","F","P","P","P","P","R","R","R","P","P","P","F","F","F"],
    ["F","P","P","B","P","P","R","P","R","P","B","P","P","F","F"],
    ["P","P","P","P","P","R","R","P","R","R","P","P","P","P","F"],
    ["P","B","P","P","R","R","P","B","P","R","R","P","P","B","P"],
    ["P","P","P","R","R","P","P","P","P","P","R","R","P","P","P"],
    ["P","F","R","R","P","P","X","P","X","P","P","R","R","F","P"],
    ["P","P","R","P","P","B","P","R","P","B","P","P","R","P","P"],
    ["P","P","R","P","P","P","R","R","R","P","P","P","R","P","P"],
    ["P","P","R","R","P","P","R","P","R","P","P","R","R","P","P"],
    ["P","F","P","R","R","R","R","P","R","R","R","R","P","F","P"],
    ["P","P","P","P","P","P","R","P","R","P","P","P","P","P","P"],
    ["P","P","R","R","R","R","R","P","R","R","P","B","P","F","F"],
    ["F","P","R","P","P","P","P","P","P","P","P","P","F","F","F"],
    ["F","P","P","P","F","P","P","P","P","F","P","F","F","F","F"],
    ["F","F","P","P","P","P","F","P","P","P","F","F","F","F","F"]
  ],

  initialUnits: [
    { id: "u5_redhood",   templateId: "redhood",   x: 2, y: 12 },
    { id: "u5_lion",      templateId: "lion",      x: 4, y: 11 },
    { id: "u5_tinman",    templateId: "tinman",    x: 3, y: 11 },
    { id: "u5_scarecrow", templateId: "scarecrow", x: 3, y: 12 },
    { id: "u5_pinocchio", templateId: "pinocchio", x: 1, y: 12 },
    { id: "u5_brickpig",  templateId: "brickpig",  x: 2, y: 13 },
    // 敵軍 8 台（含小王黑魔女＋大王大野狼，氣勢十足的奧茲篇大高潮！）
    { id: "u5_w1", templateId: "wolf_grunt",      x: 5,  y: 8,  customName: "黃磚伏擊狼兵 A", overrides: { level: 5, maxHp: 3800 } },
    { id: "u5_w2", templateId: "wolf_demolisher", x: 9,  y: 8,  customName: "黃磚重砲狼 B", overrides: { level: 5, maxHp: 4300 } },
    { id: "u5_c1", templateId: "clock_knight",    x: 6,  y: 6,  customName: "帝國先鋒發條兵 A", overrides: { level: 5, maxHp: 4000 } },
    { id: "u5_c2", templateId: "clock_knight",    x: 8,  y: 6,  customName: "帝國先鋒發條兵 B", overrides: { level: 5, maxHp: 4000 } },
    { id: "u5_p1", templateId: "pillow_golem",    x: 4,  y: 4,  customName: "鐵壁阻擊枕頭兵 A", overrides: { level: 5, maxHp: 4800 } },
    { id: "u5_p2", templateId: "pillow_golem",    x: 10, y: 4,  customName: "鐵壁阻擊枕頭兵 B", overrides: { level: 5, maxHp: 4800 } },
    {
      id: "u5_subboss_witch",
      templateId: "witch_subboss",
      x: 5,
      y: 2,
      customName: "黑魔女・梅菲絲（奧茲包圍副官）",
      overrides: {
        isBoss: true,
        bossTier: "sub",
        level: 5,
        maxHp: 8600,
        armor: 132,
        bounty: 7200,
        role: "第 5 話小王・奧茲聯軍副指揮"
      }
    },
    {
      id: "u5_mainboss_wolf",
      templateId: "wolf_boss_s2",
      x: 9,
      y: 2,
      customName: "大野狼・沃爾夫（黃磚總攻型）",
      overrides: {
        isBoss: true,
        bossTier: "main",
        level: 6,
        maxHp: 10600,
        armor: 144,
        bounty: 8800,
        role: "第 5 話大王・黃磚大道指揮官"
      }
    }
  ],

  // 第 2 回合敵方階段即增援 3 台，避免清太快跳過增援！
  reinforcements: [
    {
      id: "s5_oz_reinf_t2",
      trigger: "enemyPhaseStart",
      turn: 2,
      faction: "enemy",
      units: [
        { id: "u5_r1", templateId: "wolf_demolisher", x: 0,  y: 5, customName: "側翼包抄砲狼 A", overrides: { level: 5, maxHp: 4300 } },
        { id: "u5_r2", templateId: "clock_knight",    x: 14, y: 5, customName: "側翼包抄發條兵 B", overrides: { level: 5, maxHp: 4000 } },
        { id: "u5_r3", templateId: "wolf_grunt",      x: 7,  y: 0, customName: "北門衝鋒狼兵 C", overrides: { level: 5, maxHp: 3800 } }
      ],
      dialogue: [
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "東西兩翼伏兵全數現身！我看那隻只會發抖的膽小獅子現在要逃去哪裡！"
        },
        {
          speaker: "膽小獅・里昂",
          faction: "player",
          side: "left",
          sprite: "lion",
          text: "（握緊雙拳，黃金獅鬃猛然燃起金色光焰！）……夠了！！稻草人找回了智慧、錫鐵人找回了心，我絕不能再躲在朋友身後發抖！聽見百獸之王覺醒的咆哮了嗎——！！"
        },
        {
          speaker: "稻草人・史凱爾",
          faction: "player",
          side: "left",
          sprite: "scarecrow",
          text: "太棒了里昂！真正的勇氣根本不是徽章，而是為了守護夥伴站出來的那一刻！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u5_subboss_witch: [
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "什麼？！那隻膽小獅一覺醒勇氣，火力怎麼變得這麼可怕？！先撤退重整陣線！"
      }
    ],
    u5_mainboss_wolf: [
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "嗚啊啊！這群奧茲三人組加小紅帽根本是怪物小隊吧！快撤回總部請邪惡繼母跟帝國高層支援——對了，總部剛剛怎麼傳來一股超濃的紅豆湯香味？"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（大野狼一臉困惑地拉起煙幕撤離黃磚大道！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s5_lion_vs_wolf",
      label: "膽小獅 vs 大野狼（百獸之王覺醒！）",
      unitA: "lion",
      unitB: "wolf_boss_s2",
      dialogue: [
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "哈哈哈，森林裡居然連獅子都怕我這隻大野狼！快乖乖把機甲鑰匙交出來！"
        },
        {
          speaker: "膽小獅・里昂",
          faction: "player",
          side: "left",
          sprite: "lion",
          text: "以前是我太怯懦了……但為了保護這群相信我的夥伴，今天我就讓你知道誰才是真正的百獸之王！烈焰獅爪，上啊！！"
        }
      ]
    },
    {
      id: "s5_oz_trio_vs_witch",
      label: "錫鐵人 vs 黑魔女",
      unitA: "tinman",
      unitB: "witch_subboss",
      dialogue: [
        {
          speaker: "錫鐵人・汀曼",
          faction: "player",
          side: "left",
          sprite: "tinman",
          text: "黑魔女，你拆散我們奧茲三人組的這筆帳，今天用我的紅心巨斧一次算清楚！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "哼，區區一塊會走路的鐵板也敢對我大呼小叫！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 翡翠城外・黃磚大道中央廣場（奧茲遠征線 III）",
      clearPortraits: true,
      speaker: "膽小獅・里昂",
      faction: "player",
      side: "left",
      sprite: "lion",
      text: "嗚嗚……稻草人、錫鐵人，對不起……我的勇氣徽章被大野狼搶走了，腳一直發抖完全踩不下油門……"
    },
    {
      speaker: "錫鐵人・汀曼",
      faction: "player",
      side: "left",
      sprite: "tinman",
      text: "里昂，抬起頭來！就算沒有什麼徽章，你還是一個人撐到我們趕來救援了！這難道不是勇氣嗎？"
    },
    {
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "哼哼，這次我跟黑魔女聯手佈下黃磚大道包圍陣，連同紅帽一行人一起收拾掉！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "里昂先生別怕，我們所有人都在你身邊！一起把黃磚大道上的壞蛋通通打飛！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "綠野仙蹤最終章開戰！本關【稻草人・錫鐵人・膽小獅】共同強制出擊，全力擊破雙 BOSS！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 黃磚大道（綠野仙蹤三人組完全覺醒！）",
      clearPortraits: true,
      speaker: "膽小獅・里昂",
      faction: "player",
      side: "left",
      sprite: "lion",
      text: "哈哈哈！我終於明白了——智慧、感情、勇氣其實一直都在我們心裡！現在我再也不怕黑童話帝國的任何敵人了！"
    },
    {
      speaker: "稻草人・史凱爾",
      faction: "player",
      side: "left",
      sprite: "scarecrow",
      text: "根據我剛計算完的情報，黑童話帝國正在全大陸擴張。小紅帽，我們奧茲三人組決定正式加入格林童話義勇隊，跟你一起解放整個童話大陸！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "哇喔，我們現在足足有六台機甲了耶！以後出擊前可以依照關卡特性挑選要派誰上場囉！對了，剛剛皇宮鐘樓廣場傳來緊急求救訊號——"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "求救訊息寫著『灰姑娘的南瓜機午夜就要斷電，邪惡繼母帶著奇怪的【豬大哥】來查封』！什麼？！我大哥怎麼跑去幫繼母打工了？！快回格納庫整備，立刻趕去皇宮鐘樓！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 5 CLEAR！【膽小獅（勇氣獅王機）】加入！綠野仙蹤三人組集結完成，後續關卡可自由於出擊前編組挑選機體！"
    }
  ]
};

window.SFTW.Stages[5] = window.SFTW.Stage5;
