/**
 * 第二十三話（最終章 III）：《帝國王座廳！宿命的黑核狼皇》
 * - 最終五連戰第三關！我方自選 10 台出擊！
 * - 敵軍 16 台（初始 11＋增援 5，含大野狼 2 階段超載變身＋4 台黑核狼皇親衛！）。
 * - 擊敗大野狼後，揭曉爆笑大真相：外婆被抓進總部第一天就把帝國高層踢去洗碗、還徵用黑核爐改建紅豆湯廚房！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage23 = {
  id: 23,
  maxDeploy: 10,
  forcedUnits: ["redhood"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [
    {x:7,y:12},{x:6,y:12},{x:8,y:12},{x:5,y:12},{x:9,y:12},
    {x:7,y:13},{x:6,y:13},{x:8,y:13},{x:5,y:13},{x:9,y:13}
  ],
  title: "第 23 話：帝國王座廳！宿命的黑核狼皇",
  shortTitle: "第 23 話：王座廳・黑核狼皇",
  objectiveText: "勝利條件：擊敗大野狼・沃爾夫（2 階段黑核狼皇）與 16 機狼群親衛隊（敗北：小紅帽被擊墜或全滅）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite", "alice", "mermaid", "hansel"],
  map: [
    ["X","X","B","P","P","R","R","B","R","R","P","P","B","X","X"],
    ["X","P","R","R","R","R","P","R","P","R","R","R","R","P","X"],
    ["P","P","R","P","P","P","P","R","P","P","P","P","R","P","P"],
    ["P","B","R","P","X","B","R","R","R","B","X","P","R","B","P"],
    ["P","P","R","P","P","P","R","P","R","P","P","P","R","P","P"],
    ["P","P","R","R","R","R","R","B","R","R","R","R","R","P","P"],
    ["P","B","P","P","R","P","P","R","P","P","R","P","P","B","P"],
    ["P","P","P","P","R","P","B","R","B","P","R","P","P","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["P","B","R","P","P","P","P","R","P","P","P","P","R","B","P"],
    ["P","P","R","P","B","P","P","R","P","P","B","P","R","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["X","P","P","B","P","P","P","P","P","P","P","B","P","P","X"]
  ],

  initialUnits: [
    { id: "u23_redhood",        templateId: "redhood",        x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u23_brickpig",       templateId: "brickpig",       x: 6, y: 12 },
    { id: "u23_hansel",         templateId: "hansel",         x: 8, y: 12 },
    { id: "u23_mermaid",        templateId: "mermaid",        x: 5, y: 12 },
    { id: "u23_pinocchio",      templateId: "pinocchio",      x: 9, y: 12 },
    { id: "u23_alice",          templateId: "alice",          x: 7, y: 13 },
    { id: "u23_snowwhite",      templateId: "snowwhite",      x: 6, y: 13 },
    { id: "u23_lion",           templateId: "lion",           x: 8, y: 13 },
    { id: "u23_cinderella",     templateId: "cinderella",     x: 5, y: 13 },
    { id: "u23_sleepingbeauty", templateId: "sleepingbeauty", x: 9, y: 13 },
    // 敵軍初始 11 台（含大野狼 Phase 1）
    { id: "u23_e1",  templateId: "wolf_demolisher", x: 3,  y: 7, customName: "狼皇重砲衛隊 A", overrides: { level: 20, maxHp: 17000, armor: 246, mobility: 108, weaponPowerMult: 1.62, pilotStatMult: 1.58 } },
    { id: "u23_e2",  templateId: "wolf_demolisher", x: 11, y: 7, customName: "狼皇重砲衛隊 B", overrides: { level: 20, maxHp: 17000, armor: 246, mobility: 108, weaponPowerMult: 1.62, pilotStatMult: 1.58 } },
    { id: "u23_e3",  templateId: "wolf_grunt",      x: 5,  y: 6, customName: "黑核狂狼先鋒 A", overrides: { level: 20, maxHp: 16000,  armor: 236, mobility: 114, weaponPowerMult: 1.62, pilotStatMult: 1.58 } },
    { id: "u23_e4",  templateId: "wolf_grunt",      x: 9,  y: 6, customName: "黑核狂狼先鋒 B", overrides: { level: 20, maxHp: 16000,  armor: 236, mobility: 114, weaponPowerMult: 1.62, pilotStatMult: 1.58 } },
    { id: "u23_e5",  templateId: "pillow_golem",    x: 6,  y: 4, customName: "王座黑核重盾 A", overrides: { level: 20, maxHp: 19900, armor: 264, mobility: 98,  weaponPowerMult: 1.62, pilotStatMult: 1.58 } },
    { id: "u23_e6",  templateId: "pillow_golem",    x: 8,  y: 4, customName: "王座黑核重盾 B", overrides: { level: 20, maxHp: 19900, armor: 264, mobility: 98,  weaponPowerMult: 1.62, pilotStatMult: 1.58 } },
    { id: "u23_e7",  templateId: "clock_knight",    x: 2,  y: 4, customName: "王座近衛騎士 A", overrides: { level: 20, maxHp: 16900, armor: 244, mobility: 116, weaponPowerMult: 1.62, pilotStatMult: 1.58 } },
    { id: "u23_e8",  templateId: "clock_knight",    x: 12, y: 4, customName: "王座近衛騎士 B", overrides: { level: 20, maxHp: 16900, armor: 244, mobility: 116, weaponPowerMult: 1.62, pilotStatMult: 1.58 } },
    { id: "u23_e9",  templateId: "wolf_demolisher", x: 5,  y: 2, customName: "狼皇直屬砲兵 C", overrides: { level: 20, maxHp: 17600, armor: 248, mobility: 108, weaponPowerMult: 1.62, pilotStatMult: 1.58 } },
    { id: "u23_e10", templateId: "wolf_demolisher", x: 9,  y: 2, customName: "狼皇直屬砲兵 D", overrides: { level: 20, maxHp: 17600, armor: 248, mobility: 108, weaponPowerMult: 1.62, pilotStatMult: 1.58 } },
    {
      id: "u23_boss_wolf_p1",
      templateId: "wolf_boss_s2",
      x: 7,
      y: 1,
      customName: "大野狼・沃爾夫（黑核狼皇 Phase 1）",
      overrides: { isBoss: true, bossTier: "main", level: 20, maxHp: 45500, armor: 262, mobility: 110, bounty: 22000, weaponPowerMult: 1.55, pilotStatMult: 1.55 }
    }
  ],

  // 擊敗大野狼 Phase 1 後：立刻於原地超載變身【黑核狼皇・極限超載 Phase 2】＋身旁增援 4 台精銳狼衛（共 5 台增援！）
  reinforcements: [
    {
      id: "s23_wolf_phase2",
      trigger: "onUnitDefeated",
      targetUnitId: "u23_boss_wolf_p1",
      faction: "enemy",
      units: [
        {
          id: "u23_boss_wolf_p2",
          templateId: "wolf_boss_s2",
          x: 7,
          y: 1,
          spawnAtDeadUnit: true,
          customName: "大野狼・沃爾夫（極限黑核狼皇 Phase 2）",
          overrides: {
            isBoss: true,
            bossTier: "main",
            level: 21,
            maxHp: 45500,
            armor: 254,
            mobility: 112,
            bounty: 36000,
            weaponPowerMult: 1.50,
            pilotStatMult: 1.50,
            initialBuff: { id: "wolf_omega", icon: "🐺", label: "黑核極限超載（全能力 +25%）", multiplier: 1.25 }
          }
        },
        { id: "u23_r1", templateId: "wolf_demolisher", x: 6, y: 1, nearDeadUnit: true, customName: "超載狼皇親衛 A", overrides: { level: 20, maxHp: 17300, armor: 248, weaponPowerMult: 1.62, pilotStatMult: 1.58, initialBuff: { id: "wolf_aura", icon: "⚡", label: "狼皇咆哮（全能力 +20%）", multiplier: 1.2 } } },
        { id: "u23_r2", templateId: "wolf_demolisher", x: 8, y: 1, nearDeadUnit: true, customName: "超載狼皇親衛 B", overrides: { level: 20, maxHp: 17300, armor: 248, weaponPowerMult: 1.62, pilotStatMult: 1.58, initialBuff: { id: "wolf_aura", icon: "⚡", label: "狼皇咆哮（全能力 +20%）", multiplier: 1.2 } } },
        { id: "u23_r3", templateId: "wolf_grunt",      x: 7, y: 2, nearDeadUnit: true, customName: "超載狼皇突擊 C", overrides: { level: 20, maxHp: 16300, armor: 240, weaponPowerMult: 1.62, pilotStatMult: 1.58, initialBuff: { id: "wolf_aura", icon: "⚡", label: "狼皇咆哮（全能力 +20%）", multiplier: 1.2 } } },
        { id: "u23_r4", templateId: "wolf_grunt",      x: 7, y: 0, nearDeadUnit: true, customName: "超載狼皇突擊 D", overrides: { level: 20, maxHp: 16300, armor: 240, weaponPowerMult: 1.62, pilotStatMult: 1.58, initialBuff: { id: "wolf_aura", icon: "⚡", label: "狼皇咆哮（全能力 +20%）", multiplier: 1.2 } } }
      ],
      dialogue: [
        {
          scene: "⚡ 警告！！大野狼・沃爾夫解除安全鎖，啟動【極限黑核狼皇 Phase 2】！！",
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "咳哈哈哈哈——還沒完呢小紅帽！！從森林外賣那次開始我被你揍飛了無數次、分期付款都快繳不出來了——這一次我賭上身為宿敵的全部尊嚴，黑核爐極限超載！！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "大野狼……沒想到你一路撐到了王座廳！好，我就用這台紅帽二號機跟你堂堂正正分出最後勝負！！"
        },
        {
          speaker: "系統提示",
          faction: "neutral",
          side: "none",
          text: "🚨 大野狼進入第 2 階段【極限黑核狼皇（全屬性 +25%）】，並率領強化親衛狼突擊登場！全力迎擊！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u23_boss_wolf_p2: [
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "呼……呼……輸得心服口服啊小紅帽。你比當初在森林裡遇見時強了不知幾十倍……還交到了這麼多值得信賴的夥伴。"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s23_red_vs_wolf",
      label: "小紅帽 vs 大野狼（宿命最終對決！）",
      unitA: "redhood",
      unitB: "wolf_boss_s2",
      dialogue: [
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "沃爾夫，我們從第一話森林送外賣一路打到帝國王座廳——今天就為這場宿敵對決畫下句點吧！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "正合我意！別留手啊小紅帽，讓我見識你跟夥伴們的全部力量！！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 黑童話帝國・王座大廳",
      clearPortraits: true,
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "你終於走到這裡了啊，小紅帽！三幹部都敗了，整個王座廳就剩我這個從頭被你打到尾的倒楣隊長……但今天，我絕不會再逃跑！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "大野狼！快告訴我外婆被關在哪裡！"
    },
    {
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "想知道真相，就先堂堂正正打贏我這台【黑核狼皇】再說！全狼族親衛隊，賭上最後尊嚴全軍衝鋒！！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🔥 最終章五連戰第 3 戰！迎戰宿敵【大野狼・沃爾夫】與黑核親衛軍團，敵方深處隱約傳來異常高能反應，請妥善保留精神力應對突發狀況！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 帝國王座廳（宿敵大野狼徹底敗北後）",
      clearPortraits: true,
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "大野狼，勝負已分！快說，帝國皇帝把外婆關在王座廳後面的哪一間牢房裡？！"
    },
    {
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "（鼻青臉腫地苦笑嘆氣）關在牢房裡……？拜託，真正該被救的是我們帝國員工好不好！！"
    },
    {
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "你外婆被帶進總部第一天，就徒手把守衛全放倒、把高層踢去洗碗，還把整座帝國黑核反應爐改裝成【百年紅豆湯超級壓力鍋】啊！害得後面真正的統治主腦【暗影格林 AI】氣到直接暴走準備炸掉整座基地！！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "啥？！外婆把反派總部變成紅豆湯中央廚房，把帝國主腦氣到當機暴走啦！？"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "……這聽起來的確百分之百是外婆會幹出來的事！不過暴走的帝國主腦要是引爆黑核就糟了——大家快衝進核心大廳阻止【終焉黑暗要塞】！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 23 CLEAR！驚天真相揭曉！整備後進軍第 24 話《黑核暴走！終焉黑暗要塞》！"
    }
  ]
};

window.SFTW.Stages[23] = window.SFTW.Stage23;
