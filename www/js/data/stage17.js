/**
 * 第十七話：《暗影鐘塔！藍鬍子的武裝禁庫》
 * - 第 17～20 話《武裝覺醒試煉篇》第一戰！無新夥伴加入，挑戰全新故事頭目【藍鬍子・布魯比爾德】！
 * - 過關獎勵：【紅帽二號機】習得《紅蓮星爆・雙斧連斬》、【磚屋王】習得《超鋼筋・城堡重砲》！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage17 = {
  id: 17,
  maxDeploy: 7,
  forcedUnits: ["redhood", "brickpig", "sleepingbeauty"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:7,y:13},{x:6,y:13},{x:8,y:13},{x:5,y:12},{x:9,y:12},{x:6,y:12},{x:8,y:12}],
  title: "第 17 話：藍鬍子的武裝禁庫",
  shortTitle: "第 17 話：藍鬍子的武裝禁庫",
  objectiveText: "勝利條件：擊破藍鬍子與禁庫守衛隊，奪取傳說武裝藍圖（敗北：小紅帽被擊墜或全滅）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite", "alice", "mermaid", "hansel"],
  map: [
    ["X","P","P","B","P","P","R","B","R","P","P","B","P","P","X"],
    ["P","P","P","R","R","R","R","R","R","R","R","R","P","P","P"],
    ["P","B","P","R","P","P","P","R","P","P","P","R","P","B","P"],
    ["P","P","P","R","P","X","P","R","P","X","P","R","P","P","P"],
    ["P","P","R","R","R","P","B","R","B","P","R","R","R","P","P"],
    ["P","F","R","P","P","P","P","R","P","P","P","P","R","F","P"],
    ["P","P","R","P","X","P","R","R","R","P","X","P","R","P","P"],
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
    { id: "u17_redhood",        templateId: "redhood",        x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u17_brickpig",       templateId: "brickpig",       x: 6, y: 12 },
    { id: "u17_sleepingbeauty", templateId: "sleepingbeauty", x: 8, y: 12 },
    { id: "u17_mermaid",   templateId: "mermaid",   x: 6, y: 13 },
    { id: "u17_pinocchio", templateId: "pinocchio", x: 8, y: 13 },
    { id: "u17_alice",     templateId: "alice",     x: 5, y: 12 },
    { id: "u17_snowwhite", templateId: "snowwhite", x: 9, y: 12 },
    // 敵軍初始 10 台（含藍鬍子 BOSS）
    { id: "u17_e1", templateId: "clock_knight",    x: 5,  y: 7, customName: "禁庫金衛發條兵 A", overrides: { level: 14, maxHp: 11700, armor: 200, mobility: 96, weaponPowerMult: 1.32, pilotStatMult: 1.30 } },
    { id: "u17_e2", templateId: "clock_knight",    x: 9,  y: 7, customName: "禁庫金衛發條兵 B", overrides: { level: 14, maxHp: 11700, armor: 200, mobility: 96, weaponPowerMult: 1.32, pilotStatMult: 1.30 } },
    { id: "u17_e3", templateId: "wolf_demolisher", x: 3,  y: 6, customName: "密室重砲精銳狼 A", overrides: { level: 14, maxHp: 12100, armor: 202, mobility: 92, weaponPowerMult: 1.32, pilotStatMult: 1.30 } },
    { id: "u17_e4", templateId: "wolf_demolisher", x: 11, y: 6, customName: "密室重砲精銳狼 B", overrides: { level: 14, maxHp: 12100, armor: 202, mobility: 92, weaponPowerMult: 1.32, pilotStatMult: 1.30 } },
    { id: "u17_e5", templateId: "pillow_golem",    x: 6,  y: 4, customName: "暗黑密室重盾兵 A", overrides: { level: 14, maxHp: 13400, armor: 216, mobility: 84, weaponPowerMult: 1.32, pilotStatMult: 1.30 } },
    { id: "u17_e6", templateId: "pillow_golem",    x: 8,  y: 4, customName: "暗黑密室重盾兵 B", overrides: { level: 14, maxHp: 13400, armor: 216, mobility: 84, weaponPowerMult: 1.32, pilotStatMult: 1.30 } },
    { id: "u17_e7", templateId: "apple_drone",     x: 4,  y: 3, customName: "禁庫警戒無人機 A", overrides: { level: 14, maxHp: 11100, armor: 188, mobility: 106, weaponPowerMult: 1.32, pilotStatMult: 1.30 } },
    { id: "u17_e8", templateId: "apple_drone",     x: 10, y: 3, customName: "禁庫警戒無人機 B", overrides: { level: 14, maxHp: 11100, armor: 188, mobility: 106, weaponPowerMult: 1.32, pilotStatMult: 1.30 } },
    { id: "u17_e9", templateId: "wolf_demolisher", x: 7,  y: 3, customName: "禁庫中央砲塔狼", overrides: { level: 14, maxHp: 12700, armor: 208, mobility: 92, weaponPowerMult: 1.32, pilotStatMult: 1.30 } },
    {
      id: "u17_boss_bluebeard",
      templateId: "bluebeard_boss",
      x: 7,
      y: 1,
      customName: "藍鬍子・布魯比爾德",
      overrides: { isBoss: true, bossTier: "main", level: 14, maxHp: 43000, armor: 248, bounty: 24000, weaponPowerMult: 1.15, pilotStatMult: 1.15 }
    }
  ],

  reinforcements: [
    {
      id: "s17_reinf_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u17_r1", templateId: "clock_knight",    x: 1,  y: 4, customName: "禁庫增援騎士 A", overrides: { level: 14, maxHp: 12100, armor: 202, weaponPowerMult: 1.32, pilotStatMult: 1.30 } },
        { id: "u17_r2", templateId: "clock_knight",    x: 13, y: 4, customName: "禁庫增援騎士 B", overrides: { level: 14, maxHp: 12100, armor: 202, weaponPowerMult: 1.32, pilotStatMult: 1.30 } },
        { id: "u17_r3", templateId: "wolf_demolisher", x: 7,  y: 0, customName: "密室特裝砲狼 C", overrides: { level: 14, maxHp: 12700, armor: 208, weaponPowerMult: 1.32, pilotStatMult: 1.30 } }
      ],
      dialogue: [
        {
          speaker: "藍鬍子・布魯比爾德",
          faction: "enemy",
          side: "right",
          sprite: "bluebeard_boss",
          text: "哼，敢擅闖我的最後一間武裝密室？把秘藏警備隊全部喚醒，連同你們的機甲一起收進我的收藏櫃裡吧！"
        },
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "這老兄的收藏癖也太危險了吧！大家撐住，打倒他就把裡面強化零件通通搬光！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u17_boss_bluebeard: [
      {
        speaker: "藍鬍子・布魯比爾德",
        faction: "enemy",
        side: "right",
        sprite: "bluebeard_boss",
        text: "荒唐！！我耗盡心血打造的黑金密室要塞竟被你們正面轟開……可惡，我先撤退，那扇密室大門後面藏著的可是極度危險的試作武裝啊！"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s17_red_vs_bluebeard",
      label: "小紅帽 vs 藍鬍子（武裝禁庫決戰！）",
      unitA: "redhood",
      unitB: "bluebeard_boss",
      dialogue: [
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "藍鬍子！把童話大陸被沒收的機甲強化藍圖全部交出來！"
        },
        {
          speaker: "藍鬍子・布魯比爾德",
          faction: "enemy",
          side: "right",
          sprite: "bluebeard_boss",
          text: "想要我的秘藏兵器？那就先擋下這把黃金密室之鑰斬艦劍再說！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 暗影鐘塔・藍鬍子的武裝禁庫",
      clearPortraits: true,
      speaker: "藍鬍子・布魯比爾德",
      faction: "enemy",
      side: "right",
      sprite: "bluebeard_boss",
      text: "歡迎光臨我的暗黑武裝密室。聽說格林義勇隊想來奪取帝國查封的『傳說武裝藍圖』？很遺憾，還沒人能活著走出這間密室！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "為了打贏接下來的最終決戰，我們一定要把密室裡的強化武裝核心拿回來！大家一起上！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "聽說裡面藏著一套超猛的重砲藍圖跟超重力記憶棉模組——我磚屋王跟睡美人先頂在前面開門啦！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "第 17 話開戰！擊破【藍鬍子・布魯比爾德】通關後，睡美人與豬三弟將立刻覺醒全新強力武裝！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 藍鬍子武裝密室核心（解鎖傳說武裝藍圖！）",
      clearPortraits: true,
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "挖到寶啦！！密室最深處藏著【超重力枕頭星爆爐】跟【超鋼筋城堡重砲組件】！我當場幫睡美人跟三弟裝上去啦！"
    },
    {
      speaker: "睡美人・奧蘿拉",
      faction: "player",
      side: "left",
      sprite: "sleepingbeauty",
      text: "喔喔，這顆重力記憶棉核心好舒服又好暴力！新必殺【深層夢境・超重力枕頭星爆】就緒，現在就算躺超遠也能轟得到敵人喔！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "哈哈哈哈！我磚屋王終於也有超遠程的【超鋼筋・城堡重砲】啦！接下來無論來什麼強敵都不怕！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 17 CLEAR！新武裝永久解鎖：【極致賴床號】習得《深層夢境・超重力枕頭星爆》、【磚屋王】習得《超鋼筋・城堡重砲》！下一站前往第 18 話《極寒魔宮》！"
    }
  ]
};

window.SFTW.Stages[17] = window.SFTW.Stage17;
