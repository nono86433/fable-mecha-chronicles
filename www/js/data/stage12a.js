/**
 * 第十二話 A（A 路線・森林＆雪山篇 II）：《三隻小豬的終極清算！房貸催繳反擊戰》
 * - 無新角色加入！強制出擊：【豬大哥・斯特羅】【豬二哥・伍迪】【豬三弟・布里克】（＋小紅帽）！
 * - 劇情主軸：三隻小豬團圓完結篇！聯手殺進帝國催債金庫，打爆邪惡繼母與查封軍團，當場燒毀大哥的高利貸借據正本！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage12A = {
  id: "12A",
  stageNum: 12,
  route: "A",
  title: "第 12 話 A：三隻小豬的終極清算",
  shortTitle: "第 12 話 A：三隻小豬完結篇",
  objectiveText: "勝利條件：三隻小豬聯手擊潰邪惡繼母與催債軍團，奪回借據正本（敗北：小紅帽或三隻小豬任一人被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  maxDeploy: 6,
  forcedUnits: ["redhood", "brickpig", "strawpig", "woodpig"],
  stageGuestUnits: [],
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "strawpig", "sleepingbeauty", "woodpig"],
  allySpawnSlots: [
    { x: 7, y: 12 }, { x: 6, y: 12 }, { x: 8, y: 12 }, { x: 7, y: 11 }, { x: 5, y: 12 }, { x: 9, y: 12 }
  ],
  unitOverrides: {
    redhood: { forceTemplateKey: "redhood_mk2" }
  },
  map: [
    ["X","P","P","B","P","P","R","H","R","P","P","B","P","P","X"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["P","B","R","P","P","P","B","R","B","P","P","P","R","B","P"],
    ["P","P","R","P","X","P","P","R","P","P","X","P","R","P","P"],
    ["P","P","R","R","R","P","P","R","P","P","R","R","R","P","P"],
    ["P","F","P","P","R","R","R","R","R","R","R","P","P","F","P"],
    ["P","P","B","P","R","P","P","B","P","P","R","P","B","P","P"],
    ["P","P","P","P","R","P","X","P","X","P","R","P","P","P","P"],
    ["P","F","R","R","R","R","P","R","P","R","R","R","R","F","P"],
    ["P","P","R","P","P","R","R","R","R","R","P","P","R","P","P"],
    ["P","P","R","P","B","P","P","R","P","P","B","P","R","P","P"],
    ["F","P","R","R","R","R","R","R","R","R","R","R","R","P","F"],
    ["F","P","P","P","P","P","P","P","P","P","P","P","P","P","F"],
    ["F","F","P","P","F","P","P","P","P","P","F","P","P","F","F"],
    ["F","F","F","P","P","P","P","P","P","P","P","P","F","F","F"]
  ],

  initialUnits: [
    { id: "u12a_redhood",  templateId: "redhood",  x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u12a_brickpig", templateId: "brickpig", x: 7, y: 11 },
    { id: "u12a_strawpig", templateId: "strawpig", x: 6, y: 12 },
    { id: "u12a_woodpig",  templateId: "woodpig",  x: 8, y: 12 },
    { id: "u12a_c1", templateId: "clock_knight",    x: 4,  y: 6, customName: "法務查封騎士 A", overrides: { level: 9, maxHp: 5600, armor: 138 } },
    { id: "u12a_c2", templateId: "clock_knight",    x: 10, y: 6, customName: "法務查封騎士 B", overrides: { level: 9, maxHp: 5600, armor: 138 } },
    { id: "u12a_w1", templateId: "wolf_demolisher", x: 5,  y: 5, customName: "拆屋催繳砲狼 A", overrides: { level: 9, maxHp: 5900, armor: 140 } },
    { id: "u12a_w2", templateId: "wolf_demolisher", x: 9,  y: 5, customName: "拆屋催繳砲狼 B", overrides: { level: 9, maxHp: 5900, armor: 140 } },
    { id: "u12a_p1", templateId: "pillow_golem",    x: 6,  y: 3, customName: "金庫守衛重盾 A", overrides: { level: 9, maxHp: 6700, armor: 154 } },
    { id: "u12a_p2", templateId: "pillow_golem",    x: 8,  y: 3, customName: "金庫守衛重盾 B", overrides: { level: 9, maxHp: 6700, armor: 154 } },
    { id: "u12a_w3", templateId: "wolf_grunt",      x: 7,  y: 4, customName: "帳房護衛狼兵",   overrides: { level: 9, maxHp: 5300, armor: 134 } },
    {
      id: "u12a_boss_step",
      templateId: "stepmother_boss",
      x: 7,
      y: 1,
      customName: "邪惡繼母・特蕾梅（高利貸總管）",
      overrides: { isBoss: true, bossTier: "main", level: 10, maxHp: 17500, armor: 170, bounty: 13500 }
    }
  ],

  reinforcements: [
    {
      id: "s12a_reinf_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u12a_sub_wolf", templateId: "wolf_boss_s2", x: 1,  y: 2, customName: "大野狼・沃爾夫（強制執行官）", overrides: { isBoss: true, bossTier: "sub", level: 10, maxHp: 14300, armor: 162, bounty: 10500 } },
        { id: "u12a_r1",       templateId: "clock_knight", x: 13, y: 2, customName: "急行查封發條兵 A", overrides: { level: 9, maxHp: 5800 } },
        { id: "u12a_r2",       templateId: "wolf_demolisher", x: 13, y: 4, customName: "急行拆屋砲狼 B", overrides: { level: 9, maxHp: 6000 } }
      ],
      dialogue: [
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "三隻小豬居然敢直接攻打帝國催債金庫？！別想銷毀借據，我帶著強制執行隊來查封你們三台機甲啦！"
        },
        {
          speaker: "豬大哥・斯特羅",
          faction: "player",
          side: "left",
          sprite: "strawpig",
          text: "哼，以前我總是逃避又愛亂借錢，但現在有二哥跟三弟在我身邊——今天我要親手討回我們的尊嚴！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u12a_sub_wolf: [
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "痛痛痛！！草屋閃避、木屋撞角、磚屋鐵拳三連招也太犯規了吧！！這筆債我不催了，溜啦——！"
      }
    ],
    u12a_boss_step: [
      {
        speaker: "邪惡繼母・特蕾梅",
        faction: "enemy",
        side: "right",
        sprite: "stepmother_boss",
        text: "不、不可能！！金庫大門居然被磚屋王跟原木要塞聯手撞爛了？！我的高利貸借據正本——呀啊，別當場燒掉啊！！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（隨著繼母狼狽撤退，豬大哥舉起那張害兄弟失散的黑心高利貸借據，在三兄弟的歡呼聲中親手將它化為灰燼！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s12a_straw_vs_step",
      label: "豬大哥 vs 邪惡繼母（親手斬斷黑心高利貸！）",
      unitA: "strawpig",
      unitB: "stepmother_boss",
      dialogue: [
        {
          speaker: "豬大哥・斯特羅",
          faction: "player",
          side: "left",
          sprite: "strawpig",
          text: "特蕾梅！當初趁我草屋被吹垮時騙我簽 900% 複利借據，讓我連累了兩個弟弟——這筆帳今天徹底做個了斷！"
        },
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "笑話，白紙黑字簽了名就得還一輩子！給我乖乖交出機甲抵債！"
        }
      ]
    },
    {
      id: "s12a_wood_vs_step",
      label: "豬二哥 vs 邪惡繼母（三兄弟同心宣言！）",
      unitA: "woodpig",
      unitB: "stepmother_boss",
      dialogue: [
        {
          speaker: "豬二哥・伍迪",
          faction: "player",
          side: "left",
          sprite: "woodpig",
          text: "大哥的債就是我們三兄弟的事！這根千年紅檜撞角，就幫你把整棟催債金庫拆了重蓋！"
        },
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "粗魯的木工豬！誰准你撞壞我的大理石門面！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 A 路線・帝國林地催債總部金庫前",
      clearPortraits: true,
      speaker: "邪惡繼母・特蕾梅",
      faction: "enemy",
      side: "right",
      sprite: "stepmother_boss",
      text: "真是群不知死活的小豬，竟然主動送上門來討借據？也省得我派查封隊去找你們——全軍列陣，把三兄弟的機甲當場拍賣抵債！"
    },
    {
      speaker: "豬大哥・斯特羅",
      faction: "player",
      side: "left",
      sprite: "strawpig",
      text: "二哥、三弟，對不起以前總是讓你們替我收拾爛攤子……今天這一戰，換我衝在最前面把那張黑心合約拿回來！"
    },
    {
      speaker: "豬二哥・伍迪",
      faction: "player",
      side: "left",
      sprite: "woodpig",
      text: "說什麼傻話啊大哥！兄弟之間不談虧欠，今天我們三台建築機甲並肩上陣！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "沒錯！草屋、木屋、磚屋三兄弟齊心，今天就要把債務跟惡勢力一起徹底清算！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🅰️ A 路線第 12 話開戰！【三隻小豬（大哥・二哥・三弟）】全員強制出擊，聯手擊潰邪惡繼母完結債務心結！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 催債金庫廢墟（借據燒毀・三兄弟心結圓滿完結！）",
      clearPortraits: true,
      speaker: "豬大哥・斯特羅",
      faction: "player",
      side: "left",
      sprite: "strawpig",
      text: "呼……那張壓在我心頭好久的黑心借據，終於徹底化成灰了！以後我絕對不再偷工減料也不會亂借錢了！"
    },
    {
      speaker: "豬二哥・伍迪",
      faction: "player",
      side: "left",
      sprite: "woodpig",
      text: "等打倒黑童話帝國、救出小紅帽外婆後，我們三兄弟一起合開一間【童話大陸第一抗震建築公司】吧！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "一言為定！大哥負責業務跑腿、二哥設計紅檜內裝、我負責鋼筋主體——我們三兄弟再也不會分開了！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "太好了，三隻小豬的故事圓滿落幕啦！咦——雷達剛剛收到北方【七矮人水晶礦坑】傳來的緊急求救訊號，白雪公主好像正遭到壞皇后大軍圍攻！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 12A CLEAR！三隻小豬債務篇圓滿完結！整備後火速馳援北方礦坑，進入第 13 話 A《白雪與七矮人的水晶礦坑（上篇）》！"
    }
  ]
};

window.SFTW.Stages["12A"] = window.SFTW.Stage12A;
window.SFTW.Stages[12] = window.SFTW.Stage12A;
