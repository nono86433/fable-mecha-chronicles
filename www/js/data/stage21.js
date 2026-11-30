/**
 * 第二十一話（最終章 I）：《外海門！虎克船長的海賊艦隊》
 * - 最終五連戰第一關！我方自選 10 台出擊！
 * - 敵軍 16 台（初始 11＋增援 5），由【虎克船長・鐵鉤（海賊旗艦機 HOOK-GALLEON）】領軍死守外海門！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage21 = {
  id: 21,
  maxDeploy: 10,
  forcedUnits: ["redhood"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [
    {x:7,y:12},{x:6,y:12},{x:8,y:12},{x:5,y:12},{x:9,y:12},
    {x:7,y:13},{x:6,y:13},{x:8,y:13},{x:5,y:13},{x:9,y:13}
  ],
  title: "第 21 話：外海門！虎克船長的海賊艦隊",
  shortTitle: "第 21 話：外海門・虎克船長",
  objectiveText: "勝利條件：擊潰虎克船長與 16 機海賊艦隊，強行登陸帝國外海門（敗北：小紅帽被擊墜或全滅）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite", "alice", "mermaid", "hansel"],
  map: [
    ["P","P","B","P","P","R","R","B","R","R","P","P","B","P","P"],
    ["P","P","P","P","R","R","P","R","P","R","R","P","P","P","P"],
    ["P","B","P","R","R","P","P","R","P","P","R","R","P","B","P"],
    ["P","P","P","R","P","X","B","R","B","X","P","R","P","P","P"],
    ["P","P","R","R","P","P","P","R","P","P","P","R","R","P","P"],
    ["P","P","R","P","P","R","R","R","R","R","P","P","R","P","P"],
    ["P","B","R","P","B","R","P","B","P","R","B","P","R","B","P"],
    ["P","P","R","R","R","R","P","P","P","R","R","R","R","P","P"],
    ["P","P","P","P","R","P","P","R","P","P","R","P","P","P","P"],
    ["P","F","P","B","R","P","B","R","B","P","R","B","P","F","P"],
    ["P","P","P","P","R","R","R","R","R","R","R","P","P","P","P"],
    ["P","P","P","P","P","P","P","R","P","P","P","P","P","P","P"],
    ["P","F","P","P","P","P","P","P","P","P","P","P","P","F","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["F","P","P","F","P","P","P","P","P","P","P","F","P","P","F"]
  ],

  initialUnits: [
    { id: "u21_redhood",        templateId: "redhood",        x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u21_mermaid",        templateId: "mermaid",        x: 6, y: 12 },
    { id: "u21_hansel",         templateId: "hansel",         x: 8, y: 12 },
    { id: "u21_alice",          templateId: "alice",          x: 5, y: 12 },
    { id: "u21_snowwhite",      templateId: "snowwhite",      x: 9, y: 12 },
    { id: "u21_brickpig",       templateId: "brickpig",       x: 7, y: 13 },
    { id: "u21_pinocchio",      templateId: "pinocchio",      x: 6, y: 13 },
    { id: "u21_lion",           templateId: "lion",           x: 8, y: 13 },
    { id: "u21_cinderella",     templateId: "cinderella",     x: 5, y: 13 },
    { id: "u21_sleepingbeauty", templateId: "sleepingbeauty", x: 9, y: 13 },
    // 敵軍初始 11 台（含虎克船長 BOSS）
    { id: "u21_e1",  templateId: "wolf_demolisher", x: 3,  y: 7, customName: "海賊艦砲狼 A",   overrides: { level: 18, maxHp: 15300,  armor: 232, mobility: 102, weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
    { id: "u21_e2",  templateId: "wolf_demolisher", x: 11, y: 7, customName: "海賊艦砲狼 B",   overrides: { level: 18, maxHp: 15300,  armor: 232, mobility: 102, weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
    { id: "u21_e3",  templateId: "clock_knight",    x: 5,  y: 6, customName: "甲板突擊騎士 A", overrides: { level: 18, maxHp: 15000,  armor: 228, mobility: 110, weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
    { id: "u21_e4",  templateId: "clock_knight",    x: 9,  y: 6, customName: "甲板突擊騎士 B", overrides: { level: 18, maxHp: 15000,  armor: 228, mobility: 110, weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
    { id: "u21_e5",  templateId: "pillow_golem",    x: 7,  y: 5, customName: "舷側重裝護盾兵", overrides: { level: 18, maxHp: 17900, armor: 252, mobility: 92,  weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
    { id: "u21_e6",  templateId: "apple_drone",     x: 2,  y: 4, customName: "艦載截擊機 A",   overrides: { level: 18, maxHp: 14300,  armor: 216, mobility: 122, weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
    { id: "u21_e7",  templateId: "apple_drone",     x: 12, y: 4, customName: "艦載截擊機 B",   overrides: { level: 18, maxHp: 14300,  armor: 216, mobility: 122, weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
    { id: "u21_e8",  templateId: "wolf_demolisher", x: 4,  y: 3, customName: "旗艦砲手狼 C",   overrides: { level: 18, maxHp: 15600,  armor: 234, mobility: 102, weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
    { id: "u21_e9",  templateId: "wolf_demolisher", x: 10, y: 3, customName: "旗艦砲手狼 D",   overrides: { level: 18, maxHp: 15600,  armor: 234, mobility: 102, weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
    { id: "u21_e10", templateId: "pillow_golem",    x: 7,  y: 2, customName: "船長親衛重盾兵", overrides: { level: 18, maxHp: 18200, armor: 254, mobility: 94,  weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
    {
      id: "u21_boss_hook",
      templateId: "hook_boss",
      x: 7,
      y: 0,
      customName: "虎克船長・鐵鉤（外海艦隊大將）",
      overrides: { isBoss: true, bossTier: "main", level: 18, maxHp: 61800, armor: 268, mobility: 110, bounty: 38000, weaponPowerMult: 1.22, pilotStatMult: 1.22 }
    }
  ],

  reinforcements: [
    {
      id: "s21_reinf_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u21_r1", templateId: "wolf_demolisher", x: 0,  y: 5, customName: "海賊增援艦砲 A", overrides: { level: 18, maxHp: 15600,  armor: 234, weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
        { id: "u21_r2", templateId: "wolf_demolisher", x: 14, y: 5, customName: "海賊增援艦砲 B", overrides: { level: 18, maxHp: 15600,  armor: 234, weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
        { id: "u21_r3", templateId: "clock_knight",    x: 0,  y: 2, customName: "突擊海賊騎士 A", overrides: { level: 18, maxHp: 15300,  armor: 230, weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
        { id: "u21_r4", templateId: "clock_knight",    x: 14, y: 2, customName: "突擊海賊騎士 B", overrides: { level: 18, maxHp: 15300,  armor: 230, weaponPowerMult: 1.52, pilotStatMult: 1.50 } },
        { id: "u21_r5", templateId: "apple_drone",     x: 7,  y: 1, customName: "旗艦護衛截擊機", overrides: { level: 18, maxHp: 14700,  armor: 220, mobility: 122, weaponPowerMult: 1.52, pilotStatMult: 1.50 } }
      ],
      dialogue: [
        {
          speaker: "虎克船長・鐵鉤",
          faction: "enemy",
          side: "right",
          sprite: "hook_boss",
          text: "哈哈哈哈！第二海賊艦隊從左右包抄完畢！十台聯軍機甲又怎樣，全部轟進海裡當魚飼料吧！！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "十機編隊就是為了這種大場面準備的！左右分進合擊，別讓虎克船長的艦隊形成交叉火力！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u21_boss_hook: [
      {
        speaker: "虎克船長・鐵鉤",
        faction: "enemy",
        side: "right",
        sprite: "hook_boss",
        text: "可惡！！我堂堂外海艦隊大將，怎麼被那群童話主角跟那個一直滴答滴答響的懷錶丫頭打到棄船啦——！！全軍撤退！"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s21_alice_vs_hook",
      label: "愛麗絲 vs 虎克船長（懷錶滴答聲天敵！）",
      unitA: "alice",
      unitB: "hook_boss",
      dialogue: [
        {
          speaker: "愛麗絲・汪德蘭",
          faction: "player",
          side: "left",
          sprite: "alice",
          text: "滴答、滴答、滴答～咦？船長你聽到我背後的大懷錶聲怎麼臉色發白在發抖啊？"
        },
        {
          speaker: "虎克船長・鐵鉤",
          faction: "enemy",
          side: "right",
          sprite: "hook_boss",
          text: "閉嘴閉嘴閉嘴！！別拿會滴答響的時鐘靠近我！！快把她給我轟飛！！"
        }
      ]
    },
    {
      id: "s21_mermaid_vs_hook",
      label: "人魚公主 vs 虎克船長（還我乾淨大海！）",
      unitA: "mermaid",
      unitB: "hook_boss",
      dialogue: [
        {
          speaker: "人魚公主・艾莉兒",
          faction: "player",
          side: "left",
          sprite: "mermaid",
          text: "虎克船長，你們海賊艦隊到處排廢油把外海弄得烏煙瘴氣，今天一定要把你徹底趕出這片海域！"
        },
        {
          speaker: "虎克船長・鐵鉤",
          faction: "enemy",
          side: "right",
          sprite: "hook_boss",
          text: "少囉嗦！海盜就是要燒重油放黑煙才夠派頭！吃我舷側齊射砲！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 黑童話帝國・外海門防線（最終章五連戰開幕！）",
      clearPortraits: true,
      speaker: "虎克船長・鐵鉤",
      faction: "enemy",
      side: "right",
      sprite: "hook_boss",
      text: "喔呵呵！竟然連無頭騎士都倒在你們手下？不過想登陸黑童話帝國本島，得先問過老子虎克船長跟我的無敵海賊艦隊！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "終於殺到黑童話帝國總部外海了！十台童話機兵全軍列陣——突破虎克船長的海賊防線，向皇城內門挺進！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🔥 最終章五連戰第 1 戰！本關起開放【10 機精銳出擊】，迎戰虎克海賊艦隊的重重火力，請善用覺醒新武裝與雙修理機穩步推進！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 帝國外海門棧橋（強行登陸成功！）",
      clearPortraits: true,
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "外海門搶灘成功！前面高聳的暗黑城牆就是【帝國皇城內門】——雷達一口氣掃到三股熟悉的超強魔力反應！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "邪惡繼母、壞皇后、還有黑魔女……帝國三大女幹部全部集結在皇城內門準備背水一戰了！"
    },
    {
      speaker: "睡美人・奧蘿拉",
      faction: "player",
      side: "left",
      sprite: "sleepingbeauty",
      text: "正好省得我們一個一個找！下一戰一次把所有舊帳通通算清！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 21 CLEAR！成功登陸帝國本島！整備後出擊第 22 話《皇城內門！帝國三幹部總決戰》！"
    }
  ]
};

window.SFTW.Stages[21] = window.SFTW.Stage21;
