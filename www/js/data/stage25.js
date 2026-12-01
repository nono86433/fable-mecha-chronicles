/**
 * 第二十五話（最終話）：《百年火候的考驗！終極紅豆湯武神》
 * - 全 25 話最高潮最終話！我方自選 10 台全明星出擊！
 * - 敵軍總數精準 20 台：初始 12 台（含外婆 Phase 1）＋ 增援 8 台（含外婆掀開鍋蓋進入 Phase 2 變身＋7 台特級備料親衛機！）。
 * - Phase 2 觸發時同步觸發全體童話夥伴熱血聲援演出，我方全機 HP/SP 回復 100% 迎接最終總攻！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage25 = {
  id: 25,
  maxDeploy: 10,
  forcedUnits: ["redhood"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [
    {x:7,y:12},{x:6,y:12},{x:8,y:12},{x:5,y:12},{x:9,y:12},
    {x:7,y:13},{x:6,y:13},{x:8,y:13},{x:5,y:13},{x:9,y:13}
  ],
  title: "第 25 話（最終話）：百年火候的考驗！終極紅豆湯武神",
  shortTitle: "第 25 話：終極紅豆湯武神",
  objectiveText: "勝利條件：通過外婆的最終畢業考，擊敗【紅豆湯武神・百年大鍋皇（2 階段）】與 20 機廚房大軍！（敗北：小紅帽被擊墜或全滅）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite", "alice", "mermaid", "hansel"],
  map: [
    ["P","P","B","P","R","R","P","H","P","R","R","P","B","P","P"],
    ["P","P","R","R","R","P","P","R","P","P","R","R","R","P","P"],
    ["P","B","R","P","P","P","B","R","B","P","P","P","R","B","P"],
    ["P","P","R","P","B","P","P","R","P","P","B","P","R","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["P","B","P","P","R","P","P","B","P","P","R","P","P","B","P"],
    ["P","P","P","P","R","P","B","P","B","P","R","P","P","P","P"],
    ["P","P","R","R","R","R","P","B","P","R","R","R","R","P","P"],
    ["P","B","R","P","P","R","R","R","R","R","P","P","R","B","P"],
    ["P","P","R","P","B","P","P","R","P","P","B","P","R","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["P","P","P","P","P","P","P","R","P","P","P","P","P","P","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["P","P","P","B","P","P","P","P","P","P","P","B","P","P","P"]
  ],

  initialUnits: [
    { id: "u25_redhood",        templateId: "redhood",        x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u25_brickpig",       templateId: "brickpig",       x: 6, y: 12 },
    { id: "u25_hansel",         templateId: "hansel",         x: 8, y: 12 },
    { id: "u25_mermaid",        templateId: "mermaid",        x: 5, y: 12 },
    { id: "u25_pinocchio",      templateId: "pinocchio",      x: 9, y: 12 },
    { id: "u25_alice",          templateId: "alice",          x: 7, y: 13 },
    { id: "u25_snowwhite",      templateId: "snowwhite",      x: 6, y: 13 },
    { id: "u25_lion",           templateId: "lion",           x: 8, y: 13 },
    { id: "u25_cinderella",     templateId: "cinderella",     x: 5, y: 13 },
    { id: "u25_sleepingbeauty", templateId: "sleepingbeauty", x: 9, y: 13 },
    // 敵軍初始 12 台（11 台外婆收編改裝的圍裙廚房機 ＋ 外婆 Phase 1！）
    { id: "u25_e1",  templateId: "wolf_demolisher", x: 3,  y: 7, customName: "圍裙切紅豆砲狼 A", overrides: { level: 22, maxHp: 15300, armor: 244, mobility: 114, weaponPowerMult: 1.72, pilotStatMult: 1.68 } },
    { id: "u25_e2",  templateId: "wolf_demolisher", x: 11, y: 7, customName: "圍裙切紅豆砲狼 B", overrides: { level: 22, maxHp: 15300, armor: 244, mobility: 114, weaponPowerMult: 1.72, pilotStatMult: 1.68 } },
    { id: "u25_e3",  templateId: "clock_knight",    x: 5,  y: 6, customName: "定時顧火發條兵 A", overrides: { level: 22, maxHp: 15000, armor: 240, mobility: 120, weaponPowerMult: 1.72, pilotStatMult: 1.68 } },
    { id: "u25_e4",  templateId: "clock_knight",    x: 9,  y: 6, customName: "定時顧火發條兵 B", overrides: { level: 22, maxHp: 15000, armor: 240, mobility: 120, weaponPowerMult: 1.72, pilotStatMult: 1.68 } },
    { id: "u25_e5",  templateId: "pillow_golem",    x: 7,  y: 5, customName: "保溫鍋蓋重盾兵 A", overrides: { level: 22, maxHp: 17900, armor: 260, mobility: 102, weaponPowerMult: 1.72, pilotStatMult: 1.68 } },
    { id: "u25_e6",  templateId: "apple_drone",     x: 2,  y: 4, customName: "配料投送無人機 A", overrides: { level: 22, maxHp: 14300, armor: 224, mobility: 130, weaponPowerMult: 1.72, pilotStatMult: 1.68 } },
    { id: "u25_e7",  templateId: "apple_drone",     x: 12, y: 4, customName: "配料投送無人機 B", overrides: { level: 22, maxHp: 14300, armor: 224, mobility: 130, weaponPowerMult: 1.72, pilotStatMult: 1.68 } },
    { id: "u25_e8",  templateId: "pillow_golem",    x: 5,  y: 3, customName: "保溫鍋蓋重盾兵 B", overrides: { level: 22, maxHp: 17900, armor: 260, mobility: 102, weaponPowerMult: 1.72, pilotStatMult: 1.68 } },
    { id: "u25_e9",  templateId: "pillow_golem",    x: 9,  y: 3, customName: "保溫鍋蓋重盾兵 C", overrides: { level: 22, maxHp: 17900, armor: 260, mobility: 102, weaponPowerMult: 1.72, pilotStatMult: 1.68 } },
    { id: "u25_e10", templateId: "wolf_demolisher", x: 4,  y: 2, customName: "廚房總管砲狼 C",   overrides: { level: 22, maxHp: 15900, armor: 246, mobility: 114, weaponPowerMult: 1.72, pilotStatMult: 1.68 } },
    { id: "u25_e11", templateId: "wolf_demolisher", x: 10, y: 2, customName: "廚房總管砲狼 D",   overrides: { level: 22, maxHp: 15900, armor: 246, mobility: 114, weaponPowerMult: 1.72, pilotStatMult: 1.68 } },
    {
      id: "u25_boss_grandma_p1",
      templateId: "grandma_boss",
      x: 7,
      y: 1,
      customName: "神秘老奶奶・外婆（溫火慢燉 Phase 1）",
      overrides: { isBoss: true, bossTier: "main", level: 22, maxHp: 49400, armor: 266, mobility: 118, bounty: 50000, weaponPowerMult: 1.20, pilotStatMult: 1.20 }
    }
  ],

  // 增援共 8 台（外婆 Phase 2 真・武神變身 ＋ 7 台特級備料親衛機 = 初始 12 + 增援 8 = 精準 20 人含奶奶！）
  reinforcements: [
    {
      id: "s25_grandma_phase2",
      trigger: "onUnitDefeated",
      targetUnitId: "u25_boss_grandma_p1",
      faction: "enemy",
      healAllAlliesFull: true,
      units: [
        {
          id: "u25_boss_grandma_p2",
          templateId: "grandma_boss",
          x: 7,
          y: 1,
          spawnAtDeadUnit: true,
          customName: "神秘老奶奶・外婆（大火收汁・武神全開 Phase 2）",
          overrides: {
            isBoss: true,
            bossTier: "main",
            level: 25,
            maxHp: 54600,
            armor: 260,
            mobility: 120,
            bounty: 99999,
            weaponPowerMult: 1.24,
            pilotStatMult: 1.22,
            initialBuff: { id: "grandma_maxfire", icon: "🔥", label: "大火收汁・武神全開（全能力 +25%）", multiplier: 1.25 }
          }
        },
        { id: "u25_r1", templateId: "wolf_demolisher", x: 5,  y: 1, nearDeadUnit: true, customName: "特級備料砲狼 A", overrides: { level: 22, maxHp: 15600, armor: 246, weaponPowerMult: 1.72, pilotStatMult: 1.68, initialBuff: { id: "soup_aroma", icon: "🥣", label: "百年紅豆湯加護（全能力 +20%）", multiplier: 1.2 } } },
        { id: "u25_r2", templateId: "wolf_demolisher", x: 9,  y: 1, nearDeadUnit: true, customName: "特級備料砲狼 B", overrides: { level: 22, maxHp: 15600, armor: 246, weaponPowerMult: 1.72, pilotStatMult: 1.68, initialBuff: { id: "soup_aroma", icon: "🥣", label: "百年紅豆湯加護（全能力 +20%）", multiplier: 1.2 } } },
        { id: "u25_r3", templateId: "clock_knight",    x: 6,  y: 2, nearDeadUnit: true, customName: "特級試湯騎士 A", overrides: { level: 22, maxHp: 15300, armor: 242, weaponPowerMult: 1.72, pilotStatMult: 1.68, initialBuff: { id: "soup_aroma", icon: "🥣", label: "百年紅豆湯加護（全能力 +20%）", multiplier: 1.2 } } },
        { id: "u25_r4", templateId: "clock_knight",    x: 8,  y: 2, nearDeadUnit: true, customName: "特級試湯騎士 B", overrides: { level: 22, maxHp: 15300, armor: 242, weaponPowerMult: 1.72, pilotStatMult: 1.68, initialBuff: { id: "soup_aroma", icon: "🥣", label: "百年紅豆湯加護（全能力 +20%）", multiplier: 1.2 } } },
        { id: "u25_r5", templateId: "pillow_golem",    x: 7,  y: 3, nearDeadUnit: true, customName: "黃金大鍋重盾 A", overrides: { level: 22, maxHp: 18200, armor: 262, weaponPowerMult: 1.72, pilotStatMult: 1.68, initialBuff: { id: "soup_aroma", icon: "🥣", label: "百年紅豆湯加護（全能力 +20%）", multiplier: 1.2 } } },
        { id: "u25_r6", templateId: "apple_drone",     x: 4,  y: 1, nearDeadUnit: true, customName: "金湯勺無人機 A", overrides: { level: 22, maxHp: 14600, armor: 226, mobility: 132, weaponPowerMult: 1.72, pilotStatMult: 1.68, initialBuff: { id: "soup_aroma", icon: "🥣", label: "百年紅豆湯加護（全能力 +20%）", multiplier: 1.2 } } },
        { id: "u25_r7", templateId: "apple_drone",     x: 10, y: 1, nearDeadUnit: true, customName: "金湯勺無人機 B", overrides: { level: 22, maxHp: 14600, armor: 226, mobility: 132, weaponPowerMult: 1.72, pilotStatMult: 1.68, initialBuff: { id: "soup_aroma", icon: "🥣", label: "百年紅豆湯加護（全能力 +20%）", multiplier: 1.2 } } }
      ],
      dialogue: [
        {
          scene: "🔥 最終覺醒！！外婆掀開黃金百年大鍋蓋——【大火收汁・武神全開 Phase 2】！！",
          speaker: "神秘老奶奶（外婆）",
          faction: "enemy",
          side: "right",
          sprite: "grandma_boss",
          text: "哈哈哈哈！！溫火慢燉結束啦！沒想到你們把外婆逼到這一步——接下來要開啟【大火收汁・武神全開】，順便叫廚房特級備料隊通通出來迎戰囉！"
        },
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "這股熱氣跟壓迫力簡直比剛剛的黑暗要塞還恐怖啊！！但我們一路走到這裡，絕不會倒在最後一關！"
        },
        {
          speaker: "白雪公主・史諾",
          faction: "player",
          side: "left",
          sprite: "snowwhite",
          text: "大家，把所有夥伴的羈絆與力量全部匯聚到小紅帽身上吧——我們全身的能源與鬥志全都湧上來了！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "外婆！我已經不再是那個只會送外賣的小女孩了——看我和全童話大陸夥伴一起，堂堂正正通過你的最終畢業考！！"
        },
        {
          speaker: "系統提示",
          faction: "neutral",
          side: "none",
          text: "✨ 羈絆全開！我方全機 HP 與 SP 回復 100%！擊敗【外婆 Phase 2（大火收汁・全屬性 +25%）】與特級備料禁衛隊，迎來最終大結局！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u25_boss_grandma_p2: [
      {
        speaker: "神秘老奶奶（外婆）",
        faction: "enemy",
        side: "right",
        sprite: "grandma_boss",
        text: "哈哈哈哈！！太棒啦，這份火候、勇氣跟夥伴間的默契——外婆給你們滿分一百分！！"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s25_red_vs_grandma",
      label: "小紅帽 vs 外婆（跨越百年的傳承對決！）",
      unitA: "redhood",
      unitB: "grandma_boss",
      dialogue: [
        {
          speaker: "神秘老奶奶（外婆）",
          faction: "enemy",
          side: "right",
          sprite: "grandma_boss",
          text: "來吧乖孫女！二號機開起來順不順手？讓我親眼看看你能不能接下這招百年湯勺斬！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "超順手的啦外婆！但我可不會因為你是我外婆就放水喔——紅帽二號機，全力出擊！！"
        }
      ]
    },
    {
      id: "s25_hansel_vs_grandma",
      label: "糖果屋兄妹 vs 外婆（甜點與紅豆湯宗師交鋒！）",
      unitA: "hansel",
      unitB: "grandma_boss",
      dialogue: [
        {
          speaker: "哥哥・漢賽爾",
          faction: "player",
          side: "left",
          sprite: "hansel",
          text: "哇，這就是傳說中打趴整個帝國的紅豆湯宗師外婆嗎！我們兄妹的薑餅重甲也不會輸的！"
        },
        {
          speaker: "神秘老奶奶（外婆）",
          faction: "enemy",
          side: "right",
          sprite: "grandma_boss",
          text: "呵呵呵，薑餅配紅豆湯最對味啦！待會打完記得來外婆店裡喝兩碗喔！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 帝國最終核心・百年紅豆湯黃金大殿（最終第 25 話！）",
      clearPortraits: true,
      speaker: "神秘老奶奶（外婆）",
      faction: "enemy",
      side: "right",
      sprite: "grandma_boss",
      text: "呵呵呵，別露出這麼驚訝的表情嘛乖孫女！外婆年輕時可是童話大陸初代王牌機師，順便靠這身手藝熬出了百年紅豆湯。"
    },
    {
      speaker: "神秘老奶奶（外婆）",
      faction: "enemy",
      side: "right",
      sprite: "grandma_boss",
      text: "這次順水推舟被這群壞蛋請來總部，一方面把他們的基地整頓乾淨，另一方面也是想親眼看看——我的乖孫女能不能靠自己的雙手走過低谷、集結整個童話大陸的夥伴！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "原來如此……外婆從頭到尾都在等我們一路打到這裡來！"
    },
    {
      speaker: "神秘老奶奶（外婆）",
      faction: "enemy",
      side: "right",
      sprite: "grandma_boss",
      text: "沒錯！現在就是最後一道【畢業考】——帶著你身後這十台最強的童話機兵，用全力打贏外婆這台【紅豆湯武神・百年大鍋皇】！贏了外婆，我就乖乖跟你回家，把百年紅豆湯秘方正式傳給你！"
    },
    {
      speaker: "愛麗絲・汪德蘭",
      faction: "player",
      side: "left",
      sprite: "alice",
      text: "難怪壞皇后的魔鏡照出最終大頭目是位繫圍裙的老奶奶……這場最終決戰太燃啦！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "各位夥伴，最後一戰了！賭上我們一路以來的全部羈絆，接下外婆的百年火候考驗吧！！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🏆 最終話開戰！我方 10 機全明星陣容集結，正面迎戰外婆【紅豆湯武神・百年大鍋皇】與皇室廚房禁衛軍！全力奪下破關大結局！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 百年紅豆湯總店開幕慶功宴（全 25 話 True Ending！）",
      clearPortraits: true,
      speaker: "神秘老奶奶（外婆）",
      faction: "player",
      side: "left",
      sprite: "grandma_boss",
      text: "恭喜滿分通過畢業考啦，乖孫女！這本《百年紅豆湯極密配方》加上童話大陸的和平，外婆就放心交給你跟夥伴們守護囉！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "耶！！太好了外婆！對了，大野狼跟壞皇后他們最後怎麼處置了？"
    },
    {
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "（套著紅白圍裙端著托盤滿頭大汗）客官您的十碗百年紅豆湯來囉——嗚嗚嗚，外婆判我們全體反派在紅豆湯總店強制打工十年抵修理費啊！！"
    },
    {
      speaker: "壞皇后・米勒",
      faction: "enemy",
      side: "right",
      sprite: "evilqueen",
      text: "（戴著橡膠手套洗碗）魔鏡啊魔鏡，為什麼我洗完這三百個碗手還是這麼滑嫩……黑魔女你別偷懶快來擦桌子！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "哈哈哈哈！這簡直是最完美的童話大結局啦！我發誓這碗紅豆湯絕對是全宇宙最好喝的！（鼻子完全沒變長！）"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "感謝一路並肩作戰的每一位夥伴——也謝謝這段從森林一路打到帝國核心、熱血又爆笑的奇蹟旅程！大家一起乾碗吧！！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🏆 CONGRATULATIONS!! 《童話機兵戰記》第一周目全 25 話破關達成！回到標題畫面即可開啟「🔄 下一輪（二周目繼承）」，保留工廠進度、繼承 20% 總 PP 與自選 2 個強化零件，並開放【15 改神匠上限】、強制踏上另一條分支路線，迎向隱藏第 26 話真結局！"
    }
  ],

  // 三周目以上（我方已擁有外婆機）：開場改為遭遇「寒冬幻火複製人外婆」，避免同時出現兩位真外婆互打！
  thirdRunClonePrologue: [
    {
      scene: "📍 皇城紅豆湯御殿（三周目・幻火複製體阻截戰！）",
      clearPortraits: true,
      speaker: "外婆・格林老奶奶",
      faction: "player",
      side: "left",
      sprite: "grandma_ally",
      text: "哎呀呀！大家快看王座前面那台機體——居然用寒冬幻火把外婆的【百年大鍋皇】原封不動複製出一具仿造人偶擋在這裡啊！"
    },
    {
      speaker: "神秘老奶奶（幻火複製體）",
      faction: "enemy",
      side: "right",
      sprite: "grandma_boss",
      text: "『……滋滋……執念重現完畢……檢測到正牌武神機體，啟動百年火候模擬殲滅程序……』"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood_mk2",
      text: "居然連外婆都能複製出來！哼，我們身邊站著的才是貨真價實的外婆——大家一起把這具假冒的複製人外婆打爆，再去見賣火柴的小女孩！"
    }
  ],

  // 二周目以上專屬戰後劇情：揭曉賣火柴的小女孩以火柴幻覺讓第一輪外婆成為 BOSS 合理化，外婆 Lv.30 滿改入隊開啟真結局第 26 話！
  ngPlusVictoryDialogue: [
    {
      scene: "🕯️ 決戰落幕之際——皇城上空驟然飄起刺骨暴雪與詭異火光！！",
      clearPortraits: true,
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "（咔擦——！！一聲無比響亮的火柴擦燃聲迴盪天際！金紅紅豆湯的熱氣瞬間凝結成漫天冰霜，四周的皇城建築竟如紙片般剝落，化作一片零下雪夜！）"
    },
    {
      speaker: "外婆・格林老奶奶",
      faction: "player",
      side: "left",
      sprite: "grandma_ally",
      text: "唔……！！剛才那股讓人頭腦發熱、執意要跟孫女對決的衝動……果然不是錯覺！孩子們小心，操控這一切『寒冬幻覺』的幕後真兇終於現身了！！"
    },
    {
      speaker: "賣火柴的小女孩（成熟爆走態）",
      faction: "enemy",
      side: "right",
      sprite: "matchgirl_p1",
      text: "呵呵呵……不愧是傳說中的老奶奶，竟然這麼快就掙脫了我的『幻境火柴』啊。沒錯——無論是之前讓大野狼與帝國徹底瘋狂的黑核怨念，還是第一輪讓妳執意成為最終 BOSS 與親孫女兵戎相見的『畢業考幻覺』，全都是我擦亮火柴編織出來的！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood_mk2",
      text: "妳是誰？！為什麼要暗中操縱外婆跟整個童話大陸？！我們根本不認識妳啊！"
    },
    {
      speaker: "賣火柴的小女孩（成熟爆走態）",
      faction: "enemy",
      side: "right",
      sprite: "matchgirl_p1",
      text: "『不認識』……？呵、說得真輕鬆啊，擁有紅斗篷、可靠夥伴、還有慈祥外婆的幸運兒們！你們每一篇童話最後都是『從此過著幸福快樂的日子』……那我呢？！憑什麼只有我在大雪夜裡活活凍死、連長大的機會都沒有？！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "難道妳是……那個在大雪夜裡賣火柴的小女孩……？！"
    },
    {
      speaker: "賣火柴的小女孩（成熟爆走態）",
      faction: "enemy",
      side: "right",
      sprite: "matchgirl_p1",
      text: "沒錯！我用怨恨與幻火重塑了自己夢寐以求的大人姿態！既然童話世界對我如此殘酷，那我就把你們一路打倒的所有強敵全部以幻火大幅強化復活——來吧，踏進我的極寒幻境，讓我親手焚盡你們虛偽的幸福結局！！"
    },
    {
      speaker: "外婆・格林老奶奶",
      faction: "player",
      side: "left",
      sprite: "grandma_ally",
      text: "（望著消失在暴雪中的背影，神色威嚴卻滿懷心疼）……原來如此。那孩子不是純粹的惡人，她只是在太冷的夜裡孤單了太久……乖孫女，外婆這台【紅豆湯武神・百年大鍋皇】現在已調校至 Lv.30 全滿改狀態！這次外婆正式加入隊伍，陪你們一起把那孩子冰封的心給暖回來吧！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood_mk2",
      text: "嗯！！有外婆親自並肩作戰，再加上童話大陸全部的夥伴——我們一定會打贏這場真結局最終戰，絕不讓任何一個童話只剩下寒冷與悲傷！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🔥【真結局第 26 話解鎖！】外婆・格林老奶奶（紅豆湯武神・百年大鍋皇）已以【Lv.30・直接滿改】正式加入隊伍！整備室可進行 15 改與最終配裝，立即挑戰第 26 話真結局！"
    }
  ]
};

window.SFTW.Stages[25] = window.SFTW.Stage25;
