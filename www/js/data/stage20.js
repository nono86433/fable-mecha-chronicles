/**
 * 第二十話：《決戰前夜！無頭騎士的終極試煉》
 * - 第 20 話起進入終盤高難度區間（敵軍全數大幅強化，對應玩家高改機體！）
 * - BOSS：【無頭騎士・杜拉漢（冥火戰馬機）】｜敵軍 15 台（初始 11＋增援 4）｜我方出擊 8 台！
 * - 過關獎勵：【愛麗絲】習得《量子時停・懷錶終焉斬》、【睡美人】習得《深層夢境・超重力枕頭星爆》，並正式開啟第 21～25 話【10 機最終五連戰】！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage20 = {
  id: 20,
  maxDeploy: 8,
  forcedUnits: ["redhood", "alice", "hansel"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:7,y:13},{x:6,y:13},{x:8,y:13},{x:5,y:13},{x:9,y:13},{x:6,y:12},{x:8,y:12},{x:7,y:12}],
  title: "第 20 話：無頭騎士的終極試煉",
  shortTitle: "第 20 話：無頭騎士的終極試煉",
  objectiveText: "勝利條件：擊敗無頭騎士・杜拉漢與冥火騎士團，開啟最終五連戰之門（敗北：小紅帽被擊墜或全滅）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite", "alice", "mermaid", "hansel"],
  map: [
    ["X","P","P","B","P","P","R","B","R","P","P","B","P","P","X"],
    ["P","P","F","R","R","R","R","R","R","R","R","R","F","P","P"],
    ["P","P","P","R","P","P","B","R","B","P","P","R","P","P","P"],
    ["P","B","P","R","P","X","P","R","P","X","P","R","P","B","P"],
    ["P","P","R","R","P","P","P","R","P","P","P","R","R","P","P"],
    ["P","F","R","P","P","B","R","R","R","B","P","P","R","F","P"],
    ["P","P","R","P","P","P","R","P","R","P","P","P","R","P","P"],
    ["P","B","R","R","R","R","R","B","R","R","R","R","R","B","P"],
    ["P","P","P","P","R","P","P","R","P","P","R","P","P","P","P"],
    ["P","F","P","P","R","P","B","R","B","P","R","P","P","F","P"],
    ["P","P","P","R","R","P","P","R","P","P","R","R","P","P","P"],
    ["P","P","P","R","P","P","P","R","P","P","P","R","P","P","P"],
    ["P","F","P","R","R","R","R","R","R","R","R","R","P","F","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["X","P","P","F","P","P","P","P","P","P","P","F","P","P","X"]
  ],

  initialUnits: [
    { id: "u20_redhood",        templateId: "redhood",        x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u20_alice",          templateId: "alice",          x: 6, y: 12 },
    { id: "u20_sleepingbeauty", templateId: "sleepingbeauty", x: 8, y: 12 },
    { id: "u20_mermaid",        templateId: "mermaid",        x: 6, y: 13 },
    { id: "u20_pinocchio",      templateId: "pinocchio",      x: 8, y: 13 },
    { id: "u20_hansel",         templateId: "hansel",         x: 7, y: 13 },
    { id: "u20_brickpig",       templateId: "brickpig",       x: 5, y: 13 },
    { id: "u20_snowwhite",      templateId: "snowwhite",      x: 9, y: 13 },
    // 敵軍初始 11 台（第 20 話起進入終盤高難度強化！）
    { id: "u20_e1",  templateId: "clock_knight",    x: 4,  y: 7, customName: "冥火先鋒騎士 A", overrides: { level: 17, maxHp: 14300, armor: 222, mobility: 108, weaponPowerMult: 1.46, pilotStatMult: 1.44 } },
    { id: "u20_e2",  templateId: "clock_knight",    x: 10, y: 7, customName: "冥火先鋒騎士 B", overrides: { level: 17, maxHp: 14300, armor: 222, mobility: 108, weaponPowerMult: 1.46, pilotStatMult: 1.44 } },
    { id: "u20_e3",  templateId: "wolf_demolisher", x: 2,  y: 6, customName: "冥火重砲狼 A",   overrides: { level: 17, maxHp: 14700, armor: 226, mobility: 100, weaponPowerMult: 1.46, pilotStatMult: 1.44 } },
    { id: "u20_e4",  templateId: "wolf_demolisher", x: 12, y: 6, customName: "冥火重砲狼 B",   overrides: { level: 17, maxHp: 14700, armor: 226, mobility: 100, weaponPowerMult: 1.46, pilotStatMult: 1.44 } },
    { id: "u20_e5",  templateId: "pillow_golem",    x: 6,  y: 5, customName: "黑曜石重盾兵 A", overrides: { level: 17, maxHp: 16600, armor: 244, mobility: 92, weaponPowerMult: 1.46, pilotStatMult: 1.44 } },
    { id: "u20_e6",  templateId: "pillow_golem",    x: 8,  y: 5, customName: "黑曜石重盾兵 B", overrides: { level: 17, maxHp: 16600, armor: 244, mobility: 92, weaponPowerMult: 1.46, pilotStatMult: 1.44 } },
    { id: "u20_e7",  templateId: "apple_drone",     x: 3,  y: 3, customName: "冥火偵察無人機 A", overrides: { level: 17, maxHp: 13700, armor: 210, mobility: 120, weaponPowerMult: 1.46, pilotStatMult: 1.44 } },
    { id: "u20_e8",  templateId: "apple_drone",     x: 11, y: 3, customName: "冥火偵察無人機 B", overrides: { level: 17, maxHp: 13700, armor: 210, mobility: 120, weaponPowerMult: 1.46, pilotStatMult: 1.44 } },
    { id: "u20_e9",  templateId: "clock_knight",    x: 6,  y: 2, customName: "騎士團親衛 A",   overrides: { level: 17, maxHp: 15000, armor: 228, mobility: 110, weaponPowerMult: 1.46, pilotStatMult: 1.44 } },
    { id: "u20_e10", templateId: "clock_knight",    x: 8,  y: 2, customName: "騎士團親衛 B",   overrides: { level: 17, maxHp: 15000, armor: 228, mobility: 110, weaponPowerMult: 1.46, pilotStatMult: 1.44 } },
    {
      id: "u20_boss_headless",
      templateId: "headless_boss",
      x: 7,
      y: 1,
      customName: "無頭騎士・杜拉漢",
      overrides: { isBoss: true, bossTier: "main", level: 17, maxHp: 56000, armor: 258, mobility: 116, bounty: 35000, weaponPowerMult: 1.18, pilotStatMult: 1.18 }
    }
  ],

  reinforcements: [
    {
      id: "s20_reinf_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u20_r1", templateId: "clock_knight",    x: 1,  y: 4, customName: "冥火增援騎兵 A", overrides: { level: 17, maxHp: 14700, armor: 226, weaponPowerMult: 1.46, pilotStatMult: 1.44 } },
        { id: "u20_r2", templateId: "clock_knight",    x: 13, y: 4, customName: "冥火增援騎兵 B", overrides: { level: 17, maxHp: 14700, armor: 226, weaponPowerMult: 1.46, pilotStatMult: 1.44 } },
        { id: "u20_r3", templateId: "wolf_demolisher", x: 1,  y: 1, customName: "冥火重砲援軍 C", overrides: { level: 17, maxHp: 15000, armor: 228, weaponPowerMult: 1.46, pilotStatMult: 1.44 } },
        { id: "u20_r4", templateId: "wolf_demolisher", x: 13, y: 1, customName: "冥火重砲援軍 D", overrides: { level: 17, maxHp: 15000, armor: 228, weaponPowerMult: 1.46, pilotStatMult: 1.44 } }
      ],
      dialogue: [
        {
          speaker: "無頭騎士・杜拉漢",
          faction: "enemy",
          side: "right",
          sprite: "headless_boss",
          text: "好身手！看來光靠前鋒還不夠考驗你們——冥火鐵騎第二梯隊，包抄出擊！"
        },
        {
          speaker: "愛麗絲・汪德蘭",
          faction: "player",
          side: "left",
          sprite: "alice",
          text: "哇，這傢伙速度跟我差不多快欸！大家集中精神，通過這場試煉就直衝帝國最後五關了！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u20_boss_headless: [
      {
        speaker: "無頭騎士・杜拉漢",
        faction: "enemy",
        side: "right",
        sprite: "headless_boss",
        text: "痛快……這就是童話聯軍的全力嗎！我認可你們的實力——前方【帝國外海門】與最終五重防線的大門，就為你們敞開吧！"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s20_alice_vs_headless",
      label: "愛麗絲 vs 無頭騎士（極速王牌決鬥！）",
      unitA: "alice",
      unitB: "headless_boss",
      dialogue: [
        {
          speaker: "愛麗絲・汪德蘭",
          faction: "player",
          side: "left",
          sprite: "alice",
          text: "沒有頭也能開機甲飆這麼快喔？不過比起我的量子懷錶加速，你還慢了半拍！"
        },
        {
          speaker: "無頭騎士・杜拉漢",
          faction: "enemy",
          side: "right",
          sprite: "headless_boss",
          text: "哼，好個狂妄的懷錶少女！接下我這記冥火突擊騎槍試試！"
        }
      ]
    },
    {
      id: "s20_sleep_vs_headless",
      label: "睡美人 vs 無頭騎士（別打擾我補眠！）",
      unitA: "sleepingbeauty",
      unitB: "headless_boss",
      dialogue: [
        {
          speaker: "睡美人・奧蘿拉",
          faction: "player",
          side: "left",
          sprite: "sleepingbeauty",
          text: "半夜不睡覺在那邊點紫色鬼火飆車，有沒有公德心啊？！吃我鬧鐘砲！"
        },
        {
          speaker: "無頭騎士・杜拉漢",
          faction: "enemy",
          side: "right",
          sprite: "headless_boss",
          text: "竟然開著一張雙人床衝上最終戰線……這支聯軍到底是什麼怪胎組合！？"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 帝國邊境關口・冥火決戰廣場",
      clearPortraits: true,
      speaker: "無頭騎士・杜拉漢",
      faction: "enemy",
      side: "right",
      sprite: "headless_boss",
      text: "止步，格林童話聯軍。穿過這道關口，便是黑童話帝國最強的【最終五重防線】——若連我無頭騎士團都贏不了，趁早打道回府吧！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "這一路走來我們克服了那麼多難關，怎麼可能退縮！夥伴們，本關可出擊 8 台精銳，全力突破這場決戰前夜的最終試煉！"
    },
    {
      speaker: "愛麗絲・汪德蘭",
      faction: "player",
      side: "left",
      sprite: "alice",
      text: "對方全軍都換上了終盤超強化裝甲，我的懷錶雷達都快爆表啦——不過這樣打起來才過癮！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "⚠️ 終盤高難度開啟：第 20 話起敵軍全面進入終盤強化規格！擊敗【無頭騎士】通關後，愛麗絲與糖果屋兄妹將覺醒究極必殺，並解鎖最終五連戰【10 機出擊】！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 帝國最終五重防線外門（試煉通過！）",
      clearPortraits: true,
      speaker: "愛麗絲・汪德蘭",
      faction: "player",
      side: "left",
      sprite: "alice",
      text: "剛剛跟無頭騎士高速交鋒的時候，我的懷錶齒輪突然突破極限——新必殺技【量子時停・懷錶終焉斬】覺醒完成！"
    },
    {
      speaker: "哥哥・漢賽爾",
      faction: "player",
      side: "left",
      sprite: "hansel",
      text: "我們兄妹的雙核反應爐也同步突破上限了！重裝形態新必殺【焦糖重裝・薑餅城牆爆裂擊】啟動！"
    },
    {
      speaker: "妹妹・葛蕾特",
      faction: "player",
      side: "left",
      sprite: "gretel",
      text: "我的高速糖霜形態也學會【極速糖霜・千刃薄荷風暴】啦！最終五連戰就看我們兄妹大顯身手吧！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "大家的新武裝都越來越猛了！前面就是黑童話帝國最後的五重防線——外海門、皇城內門、王座廳、黑暗要塞，還有外婆所在的最終核心！接下來全軍傾巢而出，一口氣殺進去！！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 20 CLEAR！愛麗絲與糖果屋兄妹雙形態覺醒究極武裝！自第 21 話起進入【最終章五連戰（第 21～25 話）】，每關開放自選 10 台精銳同時出擊！"
    }
  ]
};

window.SFTW.Stages[20] = window.SFTW.Stage20;
