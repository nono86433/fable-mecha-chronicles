/**
 * 第十五話：《衝上雲端！雷雲巨人的高空護盾》
 * - 無新角色加入！保留雲端巨人＋黑魔女的高強度對決，第 15 話起敵軍整體血量、裝甲與火力顯著提升！
 * - 戰後鋪陳第 16 話《糖果屋的甜蜜陷阱》（截獲大野狼與糖果女巫勾結打造盜版紅豆湯工廠的情報！）。
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage15 = {
  id: 15,
  maxDeploy: 6,
  forcedUnits: ["redhood"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:7,y:13},{x:6,y:13},{x:8,y:13},{x:5,y:12},{x:9,y:12},{x:7,y:12}],
  title: "第 15 話：雷雲巨人的高空護盾",
  shortTitle: "第 15 話：雷雲巨人的高空護盾",
  objectiveText: "勝利條件：擊潰洗腦中的雲端巨人・泰坦與黑魔女守軍，解除高空護盾（敗北：小紅帽被擊墜或全滅）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite", "alice", "mermaid"],
  map: [
    ["X","X","P","P","B","P","P","B","P","P","B","P","P","X","X"],
    ["X","P","P","P","R","R","R","R","R","R","R","P","P","P","X"],
    ["P","P","F","P","R","P","P","P","P","P","R","P","F","P","P"],
    ["P","P","P","R","R","P","B","R","B","P","R","R","P","P","P"],
    ["P","F","P","R","P","P","P","R","P","P","P","R","P","F","P"],
    ["P","P","P","R","P","X","P","R","P","X","P","R","P","P","P"],
    ["P","P","B","R","R","R","R","R","R","R","R","R","B","P","P"],
    ["P","P","P","P","P","R","P","B","P","R","P","P","P","P","P"],
    ["P","F","P","P","P","R","P","P","P","R","P","P","P","F","P"],
    ["P","P","P","B","R","R","P","R","P","R","R","B","P","P","P"],
    ["P","P","P","P","R","P","P","R","P","P","R","P","P","P","P"],
    ["P","F","P","P","R","R","R","R","R","R","R","P","P","F","P"],
    ["P","P","P","P","P","P","P","R","P","P","P","P","P","P","P"],
    ["X","P","P","P","P","P","P","P","P","P","P","P","P","P","X"],
    ["X","X","P","P","F","P","P","P","P","P","F","P","P","X","X"]
  ],

  initialUnits: [
    { id: "u15_redhood",   templateId: "redhood",   x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u15_mermaid",   templateId: "mermaid",   x: 6, y: 13 },
    { id: "u15_brickpig",  templateId: "brickpig",  x: 8, y: 13 },
    { id: "u15_alice",     templateId: "alice",     x: 5, y: 12 },
    { id: "u15_snowwhite", templateId: "snowwhite", x: 9, y: 12 },
    { id: "u15_lion",      templateId: "lion",      x: 7, y: 13 },
    // 敵軍初始 9 台（第 15 話起全面強化強度！）
    { id: "u15_e1", templateId: "wolf_demolisher", x: 4,  y: 7, customName: "雲端重砲精銳狼 A", overrides: { level: 12, maxHp: 10400, armor: 188, mobility: 88, weaponPowerMult: 1.24, pilotStatMult: 1.24 } },
    { id: "u15_e2", templateId: "wolf_demolisher", x: 10, y: 7, customName: "雲端重砲精銳狼 B", overrides: { level: 12, maxHp: 10400, armor: 188, mobility: 88, weaponPowerMult: 1.24, pilotStatMult: 1.24 } },
    { id: "u15_e3", templateId: "clock_knight",    x: 6,  y: 6, customName: "雷暴親衛發條兵 A", overrides: { level: 12, maxHp: 10100, armor: 184, mobility: 92, weaponPowerMult: 1.24, pilotStatMult: 1.24 } },
    { id: "u15_e4", templateId: "clock_knight",    x: 8,  y: 6, customName: "雷暴親衛發條兵 B", overrides: { level: 12, maxHp: 10100, armor: 184, mobility: 92, weaponPowerMult: 1.24, pilotStatMult: 1.24 } },
    { id: "u15_e5", templateId: "apple_drone",     x: 3,  y: 4, customName: "高空截擊蘋果機 A", overrides: { level: 12, maxHp: 9500, armor: 176, mobility: 100, weaponPowerMult: 1.24, pilotStatMult: 1.24 } },
    { id: "u15_e6", templateId: "apple_drone",     x: 11, y: 4, customName: "高空截擊蘋果機 B", overrides: { level: 12, maxHp: 9500, armor: 176, mobility: 100, weaponPowerMult: 1.24, pilotStatMult: 1.24 } },
    { id: "u15_e7", templateId: "pillow_golem",    x: 7,  y: 4, customName: "天幕重裝護盾兵", overrides: { level: 12, maxHp: 11700, armor: 202, mobility: 80, weaponPowerMult: 1.24, pilotStatMult: 1.24 } },
    {
      id: "u15_sub_witch",
      templateId: "witch_subboss",
      x: 4,
      y: 2,
      customName: "黑魔女・梅菲絲（洗腦操控）",
      overrides: { isBoss: true, bossTier: "sub", level: 12, maxHp: 25200, armor: 206, mobility: 96, bounty: 11000, weaponPowerMult: 1.24, pilotStatMult: 1.24 }
    },
    {
      id: "u15_boss_giant",
      templateId: "cloud_giant",
      x: 9,
      y: 2,
      customName: "雲端巨人・泰坦（洗腦態）",
      overrides: { isBoss: true, bossTier: "main", level: 12, maxHp: 36500, armor: 244, bounty: 19500, weaponPowerMult: 1.12, pilotStatMult: 1.12 }
    }
  ],

  reinforcements: [
    {
      id: "s15_reinf_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u15_r1", templateId: "wolf_demolisher", x: 1,  y: 6, customName: "雲端突襲砲狼 C", overrides: { level: 12, maxHp: 10400, armor: 188, weaponPowerMult: 1.24, pilotStatMult: 1.24 } },
        { id: "u15_r2", templateId: "clock_knight",    x: 13, y: 6, customName: "雲端突襲騎士 C", overrides: { level: 12, maxHp: 10400, armor: 186, weaponPowerMult: 1.24, pilotStatMult: 1.24 } },
        { id: "u15_r3", templateId: "pillow_golem",    x: 7,  y: 0, customName: "天幕精銳守衛 C", overrides: { level: 12, maxHp: 11700, armor: 202, weaponPowerMult: 1.24, pilotStatMult: 1.24 } }
      ],
      dialogue: [
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "哼，別以為強化了幾台破銅爛鐵就能輕鬆突破高空防線！帝國精銳部隊已經全面換裝新裝甲，從左右兩翼給我壓制下去！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "敵人的裝甲跟火力明顯變強了一個檔次！大家別掉以輕心，善用地形跟雙修理機穩住陣腳！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u15_sub_witch: [
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "可惡！！洗腦發射器竟然被打爆了……哼，就算高空護盾被破，前面『糖果屋森林』的第三道護盾跟糖果女巫也在等著把你們烤熟呢！"
      }
    ],
    u15_boss_giant: [
      {
        speaker: "雲端巨人・泰坦",
        faction: "enemy",
        side: "right",
        sprite: "cloud_giant",
        text: "唔喔……頭好痛……那個洗腦頭環終於被打碎了！謝啦小傢伙們，這座高空護盾發電機我自己幫你們拆掉！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（恢復清醒的雲端巨人一棒砸碎帝國高空護盾核心，並把滿載金幣的補給箱交給了童話聯軍！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s15_brick_vs_giant",
      label: "豬三弟 vs 雲端巨人（重量級重裝對決！）",
      unitA: "brickpig",
      unitB: "cloud_giant",
      dialogue: [
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "哇靠，這傢伙比我磚屋王還大隻兩倍！不過論抗震係數，我鋼筋水泥魔神可不會輸！"
        },
        {
          speaker: "雲端巨人・泰坦",
          faction: "enemy",
          side: "right",
          sprite: "cloud_giant",
          text: "吼喔喔——！雷霆天柱，砸碎違章建築！！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 高空雲端天柱・帝國第二道天幕護盾",
      clearPortraits: true,
      speaker: "黑魔女・梅菲絲",
      faction: "enemy",
      side: "right",
      sprite: "witch_subboss",
      text: "呵呵呵，能突破深海海峽算你們有點本事！但從這裡開始，帝國軍全面啟用強化型黑核裝甲——加上我用魔力洗腦的【雲端巨人・泰坦】，今天就是你們的終點！"
    },
    {
      speaker: "雲端巨人・泰坦",
      faction: "enemy",
      side: "right",
      sprite: "cloud_giant",
      text: "（雙眼閃著洗腦紅光）費——菲——佛——凡！！擅闖雲端護盾者，全部接受雷暴制裁！！"
    },
    {
      speaker: "稻草人・史凱爾",
      faction: "player",
      side: "left",
      sprite: "scarecrow",
      text: "警報！這座高空基地的敵軍裝甲與武器出力比前面強了一大截，而且雲端巨人的雷暴砲射程高達 4 格！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "正好拿這仗來測試我們聯軍的真正默契！打碎巨人頭上的洗腦裝置，把第二道護盾一舉拆掉！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "⚠️ 難度升級警告：第 15 話起敵軍全面強化！善用【熱血】【鐵壁】【必閃】與雙修理機（皮諾丘／人魚公主）穩步推進！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 雲端城堡（高空天幕護盾解除後）",
      clearPortraits: true,
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "呼……好險，強化後的帝國軍跟雲端巨人真的很硬！還好把巨人頭上的洗腦裝置打壞了。"
    },
    {
      speaker: "人魚公主・艾莉兒",
      faction: "player",
      side: "left",
      sprite: "mermaid",
      text: "等等大家快看——我的聲納雷達從雲端往下掃描時，在前方密林發現了一座散發異常甜膩熱能的巨大糖果工廠！"
    },
    {
      speaker: "白雪公主・史諾",
      faction: "player",
      side: "left",
      sprite: "snowwhite",
      text: "攔截到的帝國加密貨單顯示……上次沒搶到外婆秘方的大野狼，竟然跟『糖果女巫』聯手蓋了盜版紅豆湯糖漿工廠，還把一對擅長改造機甲的【糖果屋兄妹】抓進去當苦力！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "什、什麼？！敢用化學代糖山寨外婆的百年紅豆湯，還抓走無辜兄妹？！大家全速下降，下一站直衝糖果屋工廠救人砸場！！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 15 CLEAR！第二道護盾突破，並掌握前方糖果屋工廠與被囚兄妹的情報！整備後出擊第 16 話！"
    }
  ]
};

window.SFTW.Stages[15] = window.SFTW.Stage15;
