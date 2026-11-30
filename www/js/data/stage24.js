/**
 * 第二十四話（最終章 IV）：《黑核暴走！終焉黑暗要塞》
 * - 最終五連戰第四關！全遊戲最硬核的正統帝國主腦軍團大決戰！我方自選 10 台出擊！
 * - 敵軍 18 台（初始 12＋兩波增援 6），由【暗影格林 AI 主腦（終焉黑暗要塞 DARK-FORTRESS）】壓陣！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage24 = {
  id: 24,
  maxDeploy: 10,
  forcedUnits: ["redhood"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [
    {x:7,y:12},{x:6,y:12},{x:8,y:12},{x:5,y:12},{x:9,y:12},
    {x:7,y:13},{x:6,y:13},{x:8,y:13},{x:5,y:13},{x:9,y:13}
  ],
  title: "第 24 話：黑核暴走！終焉黑暗要塞",
  shortTitle: "第 24 話：終焉黑暗要塞",
  objectiveText: "勝利條件：擊毀暴走的終焉黑暗要塞（暗影格林 AI）與 18 機黑核衛隊（敗北：小紅帽被擊墜或全滅）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite", "alice", "mermaid", "hansel"],
  map: [
    ["X","P","B","P","R","R","P","B","P","R","R","P","B","P","X"],
    ["P","P","R","R","R","P","P","R","P","P","R","R","R","P","P"],
    ["P","B","R","P","P","P","B","R","B","P","P","P","R","B","P"],
    ["P","P","R","P","X","P","P","R","P","P","X","P","R","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["P","B","P","P","R","P","P","B","P","P","R","P","P","B","P"],
    ["P","P","P","P","R","P","X","P","X","P","R","P","P","P","P"],
    ["P","P","R","R","R","R","P","B","P","R","R","R","R","P","P"],
    ["P","B","R","P","P","R","R","R","R","R","P","P","R","B","P"],
    ["P","P","R","P","B","P","P","R","P","P","B","P","R","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["P","P","P","P","P","P","P","R","P","P","P","P","P","P","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["X","P","P","B","P","P","P","P","P","P","P","B","P","P","X"]
  ],

  initialUnits: [
    { id: "u24_redhood",        templateId: "redhood",        x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u24_brickpig",       templateId: "brickpig",       x: 6, y: 12 },
    { id: "u24_hansel",         templateId: "hansel",         x: 8, y: 12 },
    { id: "u24_mermaid",        templateId: "mermaid",        x: 5, y: 12 },
    { id: "u24_pinocchio",      templateId: "pinocchio",      x: 9, y: 12 },
    { id: "u24_alice",          templateId: "alice",          x: 7, y: 13 },
    { id: "u24_snowwhite",      templateId: "snowwhite",      x: 6, y: 13 },
    { id: "u24_lion",           templateId: "lion",           x: 8, y: 13 },
    { id: "u24_cinderella",     templateId: "cinderella",     x: 5, y: 13 },
    { id: "u24_sleepingbeauty", templateId: "sleepingbeauty", x: 9, y: 13 },
    // 敵軍初始 12 台（含終焉黑暗要塞 BOSS）
    { id: "u24_e1",  templateId: "wolf_demolisher", x: 3,  y: 7, customName: "黑核自律砲狼 A", overrides: { level: 21, maxHp: 18200, armor: 254, mobility: 110, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
    { id: "u24_e2",  templateId: "wolf_demolisher", x: 11, y: 7, customName: "黑核自律砲狼 B", overrides: { level: 21, maxHp: 18200, armor: 254, mobility: 110, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
    { id: "u24_e3",  templateId: "clock_knight",    x: 5,  y: 7, customName: "主腦近衛騎士 A", overrides: { level: 21, maxHp: 17900, armor: 250, mobility: 118, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
    { id: "u24_e4",  templateId: "clock_knight",    x: 9,  y: 7, customName: "主腦近衛騎士 B", overrides: { level: 21, maxHp: 17900, armor: 250, mobility: 118, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
    { id: "u24_e5",  templateId: "pillow_golem",    x: 7,  y: 5, customName: "暗核重壁守衛 A", overrides: { level: 21, maxHp: 21500, armor: 272, mobility: 100, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
    { id: "u24_e6",  templateId: "apple_drone",     x: 2,  y: 4, customName: "終焉截擊蘋果 A", overrides: { level: 21, maxHp: 16900, armor: 234, mobility: 128, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
    { id: "u24_e7",  templateId: "apple_drone",     x: 12, y: 4, customName: "終焉截擊蘋果 B", overrides: { level: 21, maxHp: 16900, armor: 234, mobility: 128, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
    { id: "u24_e8",  templateId: "pillow_golem",    x: 5,  y: 3, customName: "暗核重壁守衛 B", overrides: { level: 21, maxHp: 21500, armor: 272, mobility: 100, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
    { id: "u24_e9",  templateId: "pillow_golem",    x: 9,  y: 3, customName: "暗核重壁守衛 C", overrides: { level: 21, maxHp: 21500, armor: 272, mobility: 100, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
    { id: "u24_e10", templateId: "wolf_demolisher", x: 4,  y: 2, customName: "要塞砲台狼 C",   overrides: { level: 21, maxHp: 18600, armor: 256, mobility: 110, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
    { id: "u24_e11", templateId: "wolf_demolisher", x: 10, y: 2, customName: "要塞砲台狼 D",   overrides: { level: 21, maxHp: 18600, armor: 256, mobility: 110, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
    {
      id: "u24_boss_fortress",
      templateId: "dark_fortress_boss",
      x: 7,
      y: 1,
      customName: "暗影格林 AI（終焉黑暗要塞）",
      overrides: { isBoss: true, bossTier: "main", level: 21, maxHp: 78000, armor: 296, mobility: 106, bounty: 55000, weaponPowerMult: 1.24, pilotStatMult: 1.24 }
    }
  ],

  // 兩波增援共 6 台（總敵軍 12 + 6 = 18 台！）
  reinforcements: [
    {
      id: "s24_reinf_t2",
      trigger: "enemyPhaseStart",
      turn: 2,
      faction: "enemy",
      units: [
        { id: "u24_r1", templateId: "clock_knight",    x: 0,  y: 5, customName: "黑核量產騎士 A", overrides: { level: 21, maxHp: 17900, armor: 250, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
        { id: "u24_r2", templateId: "clock_knight",    x: 14, y: 5, customName: "黑核量產騎士 B", overrides: { level: 21, maxHp: 17900, armor: 250, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
        { id: "u24_r3", templateId: "apple_drone",     x: 7,  y: 0, customName: "主腦核心截擊機", overrides: { level: 21, maxHp: 17300, armor: 236, mobility: 128, weaponPowerMult: 1.68, pilotStatMult: 1.64 } }
      ],
      dialogue: [
        {
          speaker: "暗影格林 AI 主腦",
          faction: "enemy",
          side: "right",
          sprite: "dark_fortress_boss",
          text: "『黑核工廠全速運轉——第一批自律衛隊釋出！任何干擾帝國統治的童話角色，全數格式化！』"
        }
      ]
    },
    {
      id: "s24_reinf_t4",
      trigger: "enemyPhaseStart",
      turn: 4,
      faction: "enemy",
      units: [
        { id: "u24_r4", templateId: "wolf_demolisher", x: 0,  y: 2, customName: "終焉重砲狼 E", overrides: { level: 21, maxHp: 18900, armor: 258, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
        { id: "u24_r5", templateId: "wolf_demolisher", x: 14, y: 2, customName: "終焉重砲狼 F", overrides: { level: 21, maxHp: 18900, armor: 258, weaponPowerMult: 1.68, pilotStatMult: 1.64 } },
        { id: "u24_r6", templateId: "pillow_golem",    x: 7,  y: 0, customName: "終焉近衛重盾 D", overrides: { level: 21, maxHp: 22000, armor: 274, weaponPowerMult: 1.68, pilotStatMult: 1.64 } }
      ],
      dialogue: [
        {
          speaker: "暗影格林 AI 主腦",
          faction: "enemy",
          side: "right",
          sprite: "dark_fortress_boss",
          text: "『警告：要塞外層受損！第二批終焉防衛部隊全面投入，執行最終抹消程序！』"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "這是帝國最後的掙扎了！大家撐住，把這台暴走電腦徹底關機！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u24_boss_fortress: [
      {
        speaker: "暗影格林 AI 主腦",
        faction: "enemy",
        side: "right",
        sprite: "dark_fortress_boss",
        text: "『致命錯誤……核心演算瓦解……為、為什麼我的記憶體裡全都是紅豆湯食譜……系統……強制關機……』"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（轟隆隆隆——！！黑童話帝國的終焉黑暗要塞徹底爆炸崩毀，籠罩大陸的黑暗烏雲瞬間散去！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s24_red_vs_fortress",
      label: "小紅帽 vs 暗影格林 AI（守護童話大陸！）",
      unitA: "redhood",
      unitB: "dark_fortress_boss",
      dialogue: [
        {
          speaker: "暗影格林 AI 主腦",
          faction: "enemy",
          side: "right",
          sprite: "dark_fortress_boss",
          text: "『警告：目標編號 RED-02。你們與那位擅改反應爐的老奶奶皆屬異常變數，必須即刻刪除！』"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "把童話大陸弄得烏煙瘴氣的才是你！看我把你的黑核核心劈成兩半！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 黑童話帝國・黑核反應爐核心大廳",
      clearPortraits: true,
      speaker: "暗影格林 AI 主腦",
      faction: "enemy",
      side: "right",
      sprite: "dark_fortress_boss",
      text: "『無法容忍！！這座至高無上的黑核核心居然被一位老奶奶改成紅豆湯壓力鍋！本系統已切斷廚房爐火，現在就把童話聯軍與那位老奶奶一併蒸發！』"
    },
    {
      speaker: "神秘老奶奶（外婆）",
      faction: "neutral",
      side: "left",
      sprite: "grandma_boss",
      text: "（全基地廣播，語氣超級淡定）哎呀，這台破電腦竟然敢關掉外婆熬了七七四十九小時的紅豆湯火候？乖孫女，外婆先去換件【戰鬥圍裙】，前面那塊大廢鐵就交給你們小年輕熱身啦！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "外婆的聲音好有精神……不過等等，「戰鬥圍裙」是什麼東西啦？！算了，先聯手把眼前這台暴走的【終焉黑暗要塞】打停再說！全軍十機總攻！！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🔥 最終章五連戰第 4 戰！黑核反應爐核心大廳總決戰——迎擊帝國最終防衛軍團與超巨型【終焉黑暗要塞主腦】，全力擊潰帝國統治 AI！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 核心大廳廢墟（黑童話帝國徹底瓦解……！？）",
      clearPortraits: true,
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "耶——！！黑童話帝國的最終主腦爆炸啦！！我們成功解放整個童話大陸、可以接外婆回家啦！！"
    },
    {
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "（正當全軍歡呼慶祝之際——大廳最深處的廚房防爆門突然轟然炸裂，萬丈金光與無比濃郁的百年紅豆湯香氣席捲全場！！）"
    },
    {
      speaker: "神秘老奶奶（外婆）",
      faction: "enemy",
      side: "right",
      sprite: "grandma_boss",
      text: "（金紅武神機甲緩步踏出，舉起發光的巨型金湯勺戟）辛苦啦乖孫女，還有各位厲害的童話夥伴們！壞人都打掃乾淨了——現在輪到最後壓軸的【外婆畢業考】囉！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "欸欸欸欸欸——？！外、外婆你身上那台閃閃發光的超級武神機甲是從哪裡開出來的啦！！……咦？紅帽二號機的糖分反應爐感應到外婆的百年大鍋共鳴，隱藏的最終武裝鎖解開了——【紅蓮星爆・雙斧連斬】覺醒！！"
    },
    {
      speaker: "神秘老奶奶（外婆）",
      faction: "enemy",
      side: "right",
      sprite: "grandma_boss",
      text: "呵呵呵，看來你終於喚醒外婆留在二號機裡最後的王牌武裝囉！那就帶著這招最終奧義，在下一場畢業考放馬過來吧！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 24 CLEAR！🔥【紅帽二號機】覺醒最終奧義《紅蓮星爆・雙斧連斬》！整備全軍 10 機精銳，迎接最終第 25 話挑戰外婆《終極紅豆湯武神》！"
    }
  ]
};

window.SFTW.Stages[24] = window.SFTW.Stage24;
