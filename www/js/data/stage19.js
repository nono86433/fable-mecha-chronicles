/**
 * 第十九話：《翡翠魔道塔！帝國黃金護城龍》
 * - 第 17～20 話《武裝覺醒試煉篇》第三戰！無新夥伴加入，迎戰巨型機械魔龍【帝國黃金護城龍】！
 * - 過關獎勵：【勇氣獅王機】習得《百獸霸王・黃金咆哮砲》、【誠實木偶號】習得《誠實極限・萬米電磁長鼻砲》！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage19 = {
  id: 19,
  maxDeploy: 7,
  forcedUnits: ["redhood", "lion", "pinocchio"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:7,y:13},{x:6,y:13},{x:8,y:13},{x:5,y:12},{x:9,y:12},{x:6,y:12},{x:8,y:12}],
  title: "第 19 話：帝國黃金護城龍",
  shortTitle: "第 19 話：帝國黃金護城龍",
  objectiveText: "勝利條件：擊墜帝國黃金護城龍與國庫衛隊，奪取黃金共鳴核心（敗北：小紅帽被擊墜或全滅）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite", "alice", "mermaid", "hansel"],
  map: [
    ["X","X","P","B","P","P","R","B","R","P","P","B","P","X","X"],
    ["X","P","P","R","R","R","R","R","R","R","R","R","P","P","X"],
    ["P","P","P","R","P","P","P","R","P","P","P","R","P","P","P"],
    ["P","B","P","R","P","B","P","R","P","B","P","R","P","B","P"],
    ["P","P","P","R","P","P","P","R","P","P","P","R","P","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["P","F","R","P","X","P","P","B","P","P","X","P","R","F","P"],
    ["P","P","R","P","P","P","R","R","R","P","P","P","R","P","P"],
    ["P","P","R","R","P","P","R","P","R","P","P","R","R","P","P"],
    ["P","B","P","R","R","R","R","P","R","R","R","R","P","B","P"],
    ["P","P","P","P","R","P","P","R","P","P","R","P","P","P","P"],
    ["P","F","P","P","R","P","B","R","B","P","R","P","P","F","P"],
    ["P","P","P","P","R","R","R","R","R","R","R","P","P","P","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["X","P","P","F","P","P","P","P","P","P","P","F","P","P","X"]
  ],

  initialUnits: [
    { id: "u19_redhood",   templateId: "redhood",   x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u19_lion",      templateId: "lion",      x: 6, y: 12 },
    { id: "u19_pinocchio", templateId: "pinocchio", x: 8, y: 12 },
    { id: "u19_mermaid",   templateId: "mermaid",   x: 6, y: 13 },
    { id: "u19_hansel",    templateId: "hansel",    x: 8, y: 13 },
    { id: "u19_brickpig",  templateId: "brickpig",  x: 5, y: 12 },
    { id: "u19_snowwhite", templateId: "snowwhite", x: 9, y: 12 },
    // 敵軍初始 10 台（含帝國黃金護城龍 BOSS）
    { id: "u19_e1", templateId: "wolf_demolisher", x: 4,  y: 7, customName: "國庫金甲砲狼 A", overrides: { level: 16, maxHp: 13400, armor: 216, mobility: 96, weaponPowerMult: 1.40, pilotStatMult: 1.38 } },
    { id: "u19_e2", templateId: "wolf_demolisher", x: 10, y: 7, customName: "國庫金甲砲狼 B", overrides: { level: 16, maxHp: 13400, armor: 216, mobility: 96, weaponPowerMult: 1.40, pilotStatMult: 1.38 } },
    { id: "u19_e3", templateId: "pillow_golem",    x: 6,  y: 6, customName: "黃金庫房重盾兵 A", overrides: { level: 16, maxHp: 15000, armor: 234, mobility: 88, weaponPowerMult: 1.40, pilotStatMult: 1.38 } },
    { id: "u19_e4", templateId: "pillow_golem",    x: 8,  y: 6, customName: "黃金庫房重盾兵 B", overrides: { level: 16, maxHp: 15000, armor: 234, mobility: 88, weaponPowerMult: 1.40, pilotStatMult: 1.38 } },
    { id: "u19_e5", templateId: "clock_knight",    x: 3,  y: 4, customName: "魔龍護衛騎士 A", overrides: { level: 16, maxHp: 13000, armor: 212, mobility: 102, weaponPowerMult: 1.40, pilotStatMult: 1.38 } },
    { id: "u19_e6", templateId: "clock_knight",    x: 11, y: 4, customName: "魔龍護衛騎士 B", overrides: { level: 16, maxHp: 13000, armor: 212, mobility: 102, weaponPowerMult: 1.40, pilotStatMult: 1.38 } },
    { id: "u19_e7", templateId: "apple_drone",     x: 5,  y: 3, customName: "龍翼偵察蘋果機 A", overrides: { level: 16, maxHp: 12400, armor: 200, mobility: 114, weaponPowerMult: 1.40, pilotStatMult: 1.38 } },
    { id: "u19_e8", templateId: "apple_drone",     x: 9,  y: 3, customName: "龍翼偵察蘋果機 B", overrides: { level: 16, maxHp: 12400, armor: 200, mobility: 114, weaponPowerMult: 1.40, pilotStatMult: 1.38 } },
    { id: "u19_e9", templateId: "wolf_demolisher", x: 7,  y: 3, customName: "國庫重裝狙擊狼", overrides: { level: 16, maxHp: 13700, armor: 218, mobility: 96, weaponPowerMult: 1.40, pilotStatMult: 1.38 } },
    {
      id: "u19_boss_dragon",
      templateId: "dragon_boss",
      x: 7,
      y: 1,
      customName: "帝國黃金護城龍",
      overrides: { isBoss: true, bossTier: "main", level: 16, maxHp: 52000, armor: 260, bounty: 30000, weaponPowerMult: 1.18, pilotStatMult: 1.18 }
    }
  ],

  reinforcements: [
    {
      id: "s19_reinf_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u19_r1", templateId: "wolf_demolisher", x: 1,  y: 5, customName: "增援金甲砲狼 C", overrides: { level: 16, maxHp: 13400, armor: 216, weaponPowerMult: 1.40, pilotStatMult: 1.38 } },
        { id: "u19_r2", templateId: "wolf_demolisher", x: 13, y: 5, customName: "增援金甲砲狼 D", overrides: { level: 16, maxHp: 13400, armor: 216, weaponPowerMult: 1.40, pilotStatMult: 1.38 } },
        { id: "u19_r3", templateId: "clock_knight",    x: 2,  y: 2, customName: "龍衛精銳騎士 C", overrides: { level: 16, maxHp: 13400, armor: 214, weaponPowerMult: 1.40, pilotStatMult: 1.38 } },
        { id: "u19_r4", templateId: "pillow_golem",    x: 12, y: 2, customName: "黃金重盾守衛 C", overrides: { level: 16, maxHp: 15300, armor: 234, weaponPowerMult: 1.40, pilotStatMult: 1.38 } }
      ],
      dialogue: [
        {
          speaker: "黃金魔龍核心 AI",
          faction: "enemy",
          side: "right",
          sprite: "dragon_boss",
          text: "『警報：國庫外牆突破。啟動黃金警備機群，全面清除入侵者！』"
        },
        {
          speaker: "膽小獅・里昂（覺醒）",
          faction: "player",
          side: "left",
          sprite: "lion",
          text: "就算眼前是三十公尺高的機械巨龍，我現在也不會退後半步！百獸之王跟機械巨龍，看誰的咆哮更響亮！！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u19_boss_dragon: [
      {
        speaker: "黃金魔龍核心 AI",
        faction: "enemy",
        side: "right",
        sprite: "dragon_boss",
        text: "『致命錯誤……黃金龍核過載破裂……防禦系統全面停止……』"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（龐大的帝國黃金護城龍轟然跪倒停機，胸口的黃金共鳴爐與超電磁線圈綻放出耀眼光芒！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s19_lion_vs_dragon",
      label: "膽小獅 vs 黃金魔龍（咆哮霸主對決！）",
      unitA: "lion",
      unitB: "dragon_boss",
      dialogue: [
        {
          speaker: "膽小獅・里昂（覺醒）",
          faction: "player",
          side: "left",
          sprite: "lion",
          text: "以前看到你這種巨獸我早就嚇到腿軟了……但現在有大家在背後撐腰，接下我的勇氣獅爪吧！"
        },
        {
          speaker: "黃金魔龍核心 AI",
          faction: "enemy",
          side: "right",
          sprite: "dragon_boss",
          text: "『偵測到高強度勇氣波形——紫金超新星龍息，反擊準備！』"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 翡翠魔道塔・帝國黃金國庫外坪",
      clearPortraits: true,
      speaker: "黃金魔龍核心 AI",
      faction: "enemy",
      side: "right",
      sprite: "dragon_boss",
      text: "『自律防衛機制啟動。入侵者未持有帝國皇室通行權限，立即執行紫金電漿蒸發程序。』"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "哇靠，這頭純金打造的機械巨龍如果拿去當零件拆，應該夠還清整個童話大陸的國債了吧！？"
    },
    {
      speaker: "膽小獅・里昂（覺醒）",
      faction: "player",
      side: "left",
      sprite: "lion",
      text: "它的黃金共鳴爐跟我胸口的咆哮砲規格完全相容！大家一起上，把這條黃金巨龍徹底打趴！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "第 19 話開戰！擊墜超高裝甲 BOSS【帝國黃金護城龍】通關後，膽小獅與皮諾丘將覺醒傳說級新必殺技！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 翡翠魔道塔頂（黃金魔龍核心回收！）",
      clearPortraits: true,
      speaker: "膽小獅・里昂（覺醒）",
      faction: "player",
      side: "left",
      sprite: "lion",
      text: "喔喔喔！！裝上魔龍的黃金共鳴爐後，我的新必殺【百獸霸王・黃金咆哮砲】威力暴漲！連我自己都被這股霸氣震到了！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "我順手把魔龍的超電磁線圈接進鼻子裡了——【誠實極限・萬米電磁長鼻砲】完成！（卡擦！）我發誓這發絕對沒有偷工減料！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "前面只剩下通往帝國總部大門前的最後試煉了！據說帝國最強的騎士團長【無頭騎士・杜拉漢】正等在關口，全軍出發！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 19 CLEAR！新武裝永久解鎖：【勇氣獅王機】習得《百獸霸王・黃金咆哮砲》、【誠實木偶號】習得《誠實極限・萬米電磁長鼻砲》！第 20 話起敵軍將進入終盤高難度！"
    }
  ]
};

window.SFTW.Stages[19] = window.SFTW.Stage19;
