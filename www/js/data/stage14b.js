/**
 * 第十四話 B（B 路線・深海＆奇境篇 IV 完結＆合流！）：《瘋狂茶會終章！失控的懷錶迷宮》
 * - 愛麗絲強制出擊！徹底解決奇境時間核心危機並擊退黑魔女＆壞皇后聯軍！
 * - 過關劇情：與走 A 路線（三隻小豬＆白雪礦坑）的夥伴【豬二哥・伍迪】與【白雪公主・史諾】盛大會師合流，
 *   雙方以 B 線視角暢談這四關的經歷，同步登錄豬二哥與白雪公主入庫，並於第 15 話回到主線！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage14B = {
  id: "14B",
  stageNum: 14,
  route: "B",
  maxDeploy: 6,
  forcedUnits: ["redhood", "alice"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { forceTemplateKey: "redhood_mk2" } },
  allySpawnSlots: [{x:7,y:12},{x:6,y:12},{x:8,y:12},{x:5,y:12},{x:9,y:12},{x:7,y:13}],
  title: "第 14 話 B：瘋狂茶會終章！懷錶迷宮",
  shortTitle: "第 14 話 B：懷錶迷宮終章（合流）",
  objectiveText: "勝利條件：愛麗絲與聯軍奪回奇境時間核心並擊潰壞皇后與黑魔女（敗北：小紅帽或愛麗絲被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "mermaid", "alice"],
  map: [
    ["X","P","P","B","P","R","R","B","R","R","P","B","P","P","X"],
    ["P","P","R","R","R","R","P","R","P","R","R","R","R","P","P"],
    ["P","B","R","P","P","P","P","R","P","P","P","P","R","B","P"],
    ["P","P","R","P","X","B","R","R","R","B","X","P","R","P","P"],
    ["P","P","R","P","P","P","R","P","R","P","P","P","R","P","P"],
    ["P","P","R","R","R","R","R","B","R","R","R","R","R","P","P"],
    ["P","B","P","P","R","P","P","R","P","P","R","P","P","B","P"],
    ["P","P","P","X","R","P","B","R","B","P","R","X","P","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["P","F","R","P","P","P","P","R","P","P","P","P","R","F","P"],
    ["P","P","R","P","B","P","P","R","P","P","B","P","R","P","P"],
    ["P","P","R","R","R","R","R","R","R","R","R","R","R","P","P"],
    ["F","P","P","P","P","P","P","P","P","P","P","P","P","P","F"],
    ["F","F","P","P","P","P","P","P","P","P","P","P","P","F","F"],
    ["F","F","F","P","P","F","P","P","P","F","P","P","F","F","F"]
  ],

  initialUnits: [
    { id: "u14b_redhood",   templateId: "redhood",   x: 7, y: 12, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u14b_alice",     templateId: "alice",     x: 6, y: 12 },
    { id: "u14b_mermaid",   templateId: "mermaid",   x: 8, y: 12 },
    { id: "u14b_pinocchio", templateId: "pinocchio", x: 5, y: 12 },
    { id: "u14b_e1", templateId: "clock_knight",    x: 4,  y: 6, customName: "時序異常發條兵 A", overrides: { level: 10, maxHp: 5200, armor: 136 } },
    { id: "u14b_e2", templateId: "clock_knight",    x: 10, y: 6, customName: "時序異常發條兵 B", overrides: { level: 10, maxHp: 5200, armor: 136 } },
    { id: "u14b_e3", templateId: "apple_drone",     x: 5,  y: 5, customName: "迷宮毒蘋果機 A",   overrides: { level: 10, maxHp: 5000, armor: 132 } },
    { id: "u14b_e4", templateId: "apple_drone",     x: 9,  y: 5, customName: "迷宮毒蘋果機 B",   overrides: { level: 10, maxHp: 5000, armor: 132 } },
    { id: "u14b_e5", templateId: "pillow_golem",    x: 6,  y: 3, customName: "時間結界重盾兵 A", overrides: { level: 10, maxHp: 6000, armor: 150 } },
    { id: "u14b_e6", templateId: "pillow_golem",    x: 8,  y: 3, customName: "時間結界重盾兵 B", overrides: { level: 10, maxHp: 6000, armor: 150 } },
    { id: "u14b_e7", templateId: "wolf_demolisher", x: 7,  y: 4, customName: "茶會砲擊狼隊長",   overrides: { level: 10, maxHp: 5500, armor: 140 } },
    {
      id: "u14b_sub_witch",
      templateId: "witch_subboss",
      x: 4,
      y: 1,
      customName: "黑魔女・梅菲絲（時間逆轉陣）",
      overrides: { isBoss: true, bossTier: "sub", level: 10, maxHp: 12400, armor: 154, bounty: 9000 }
    },
    {
      id: "u14b_boss_queen",
      templateId: "evilqueen",
      x: 10,
      y: 1,
      customName: "壞皇后・米勒（懷錶增幅型）",
      overrides: { isBoss: true, bossTier: "main", level: 11, maxHp: 17800, armor: 174, bounty: 15500 }
    }
  ],

  reinforcements: [
    {
      id: "s14b_reinf_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u14b_r1", templateId: "clock_knight",    x: 1,  y: 4, customName: "時間裂隙騎士 A", overrides: { level: 10, maxHp: 5200 } },
        { id: "u14b_r2", templateId: "clock_knight",    x: 13, y: 4, customName: "時間裂隙騎士 B", overrides: { level: 10, maxHp: 5200 } },
        { id: "u14b_r3", templateId: "wolf_demolisher", x: 7,  y: 0, customName: "裂隙重砲支援狼", overrides: { level: 10, maxHp: 5600 } }
      ],
      dialogue: [
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "時間裂隙已經打開了！把剛才被擊退的發條騎士團從過去拉回來夾擊她們！"
        },
        {
          speaker: "愛麗絲・汪德蘭",
          faction: "player",
          side: "left",
          sprite: "alice",
          text: "拿我的懷錶時間核心作弊叫援軍太犯規了啦！大家撐住，打爆她們就把時鐘調回三點鐘！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u14b_sub_witch: [
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "可惡……時間逆轉陣竟然被懷錶劍硬生生劈開了！撤回高空雷雲天柱！"
      }
    ],
    u14b_boss_queen: [
      {
        speaker: "壞皇后・米勒",
        faction: "enemy",
        side: "right",
        sprite: "evilqueen",
        text: "氣死我了！！時間核心沒搶到還被那丫頭砍歪了皇冠……哼，反正我問魔鏡『帝國最終要塞裡誰最強』的時候，鏡子竟然照出一位繫著圍裙熬紅豆湯的神秘老奶奶——不管怎樣，最終要塞裡絕對有你們過不去的終極大頭目！！"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s14b_alice_vs_witch",
      label: "愛麗絲 vs 黑魔女（把三點鐘還給我！）",
      unitA: "alice",
      unitB: "witch_subboss",
      dialogue: [
        {
          speaker: "愛麗絲・汪德蘭",
          faction: "player",
          side: "left",
          sprite: "alice",
          text: "黑魔女！把我卡在兩點五十九分的懷錶修好，不然我就拿秒針光束劍把你的紡錘切成牙籤！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "吵死人的小丫頭！今天就讓你永遠滯留在時間裂縫裡喝不到茶！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 B 路線・奇境懷錶迷宮最深處（愛麗絲篇・下）",
      clearPortraits: true,
      speaker: "壞皇后・米勒",
      faction: "enemy",
      side: "right",
      sprite: "evilqueen",
      text: "呵呵呵，竟然追進懷錶迷宮深處來了？太遲了，黑魔女已經把奇境時間核心接上我的女皇號，整個迷宮的時間都由本皇后掌控！"
    },
    {
      speaker: "愛麗絲・汪德蘭",
      faction: "player",
      side: "left",
      sprite: "alice",
      text: "休想！！奇境的時間只屬於三點鐘下午茶跟自由的童話夥伴！小紅帽，幫我一起把時間核心搶回來！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "交給我們吧！解決這場奇境最終戰，就能跟北邊路線的夥伴們會師合流了！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🅱️ B 路線最終戰（第 14 話 B）！【愛麗絲】強制出擊，徹底奪回奇境時間核心後將與 A 路線夥伴大會師！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 翡翠平原前線基地（B／A 雙路線盛大會師合流！）",
      clearPortraits: true,
      speaker: "愛麗絲・汪德蘭",
      faction: "player",
      side: "left",
      sprite: "alice",
      text: "耶——！！三點鐘的鐘聲終於響起來了！壞皇后跟黑魔女也徹底被我們趕出奇境啦！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "right",
      sprite: "brickpig",
      text: "小紅帽、皮諾丘、奧茲三人組！我們北邊森林雪山分隊也準時趕到會師點囉——快看我們帶了誰回來！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "豬三弟、豬大哥、灰姑娘！太好了大家都平安無事——咦？旁邊那台威風凜凜的原木巨機，還有那位閃耀著鏡面光芒的公主是？你們北邊這一路發生什麼事啦？"
    },
    {
      speaker: "豬二哥・伍迪",
      faction: "player",
      side: "right",
      sprite: "woodpig",
      text: "哈哈，初次見面小紅帽！我就是三弟一直掛念的【豬二哥・伍迪】！三弟跟大哥一路殺進紅檜深山找到我，我們三兄弟當場世紀大團圓！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "right",
      sprite: "cinderella",
      text: "不只這樣喔！我們還順勢直搗邪惡繼母的催債金庫，把豬大哥那張吸血高利貸借據當場燒成灰，接著又火速馳援北方七矮人水晶礦坑，幫白雪公主打退強拆礦脈的帝國大軍！"
    },
    {
      speaker: "白雪公主・史諾",
      faction: "player",
      side: "right",
      sprite: "snowwhite",
      text: "初次見面，我是七矮人水晶礦業的【白雪公主・史諾】！多虧三隻小豬與灰姑娘守住礦脈。我看你們身邊也多了人魚公主跟愛麗絲兩位新夥伴，南邊這幾仗一定也非常精采吧？"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "超刺激的！我們在糖霜海峽救下人魚公主、跟皮諾丘組成雙修理搭檔拆掉海底護盾，又幫愛麗絲從壞皇后手裡搶回量子懷錶時間核心！現在兩支分隊全員集結——下一站全軍合一，直衝高空【雷雲巨人天柱】！！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 14B CLEAR！A／B 雙路線正式合流！三隻小豬分隊＆灰姑娘歸隊，A 線新夥伴【豬二哥】【白雪公主】同步登錄格納庫！整備後進入主線第 15 話！"
    }
  ]
};

window.SFTW.Stages["14B"] = window.SFTW.Stage14B;
