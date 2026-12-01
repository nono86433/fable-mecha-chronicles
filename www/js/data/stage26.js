/**
 * 第二十六話（二周目真結局最終話）：《寒冬中不滅的微光！最後一根火柴》
 * - 解鎖條件：第二周目以上（強制完成雙分支後）通關第 25 話開啟，外婆【紅豆湯武神】Lv.30 滿改入隊並肩作戰！
 * - 17×17 極寒雪夜幻火大戰場，我方最高 12 機出擊（小紅帽、外婆強制保護不可擊墜）。
 * - 開場：賣火柴的小女孩（成熟爆走態 P1，下回合 T2 開始主動行動）＋ 第一批 3 位強化 BOSS；
 *   後續每 3 回合（T4 / T7 / T10，或前批護衛 BOSS 清光即提前觸發）各召喚 3～4 位強化 BOSS，全遊戲 13 位敵方 BOSS 一位不漏全員登場，且每位皆附原故事主角專屬對話！
 * - 當 P1 被擊破：原地轉變為 P2（清純小女孩型態），全體我方 HP/SP 100% 回復；進入「孤獨心防結界」（需任意 4 名不同我方角色執行【💬 說得】，全員 16 人皆有專屬安慰台詞！）解除後才可攻擊！
 * - 當 P2 血量降至 ≤ 50%：強制鎖血於 50% 觸發「好想奶奶……」催淚對話，勝利條件變更為「由【外婆】給予最後的溫柔擊破」（非外婆攻擊最低只降至 1 HP 絕不誤殺！）→ 外婆以同樣是奶奶的心情勸導，小女孩釋懷安心成佛迎向真結局！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage26 = {
  id: 26,
  isTrueEndingStage: true,
  maxDeploy: 12,
  forcedUnits: ["redhood", "grandma_ally", "cinderella", "snowwhite", "sleepingbeauty"],
  protectedUnits: ["redhood", "grandma_ally"],
  minAliveBeforePersuade: 4,
  stageGuestUnits: [],
  unitOverrides: {
    redhood: { forceTemplateKey: "redhood_mk2" }
  },
  allySpawnSlots: [
    {x:8,y:14},{x:7,y:14},{x:9,y:14},{x:6,y:14},{x:10,y:14},{x:5,y:14},
    {x:8,y:15},{x:7,y:15},{x:9,y:15},{x:6,y:15},{x:10,y:15},{x:11,y:14}
  ],
  title: "第 26 話（真結局最終話）：寒冬中不滅的微光！最後一根火柴",
  shortTitle: "第 26 話：真結局・賣火柴的小女孩",
  objectiveText: "勝利條件：突破歷代強化 BOSS 幻影軍團，擊敗【賣火柴的小女孩】（敗北：小紅帽或外婆被擊墜，或完成 4 人說得前我方存活少於 4 架）",
  allowRedhoodDefeat: false,
  width: 17,
  height: 17,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty", "woodpig", "snowwhite", "alice", "mermaid", "hansel", "grandma_ally"],
  map: [
    ["P","P","B","P","P","R","R","P","H","P","R","R","P","P","B","P","P"],
    ["P","P","P","B","P","R","P","P","R","P","P","R","P","B","P","P","P"],
    ["B","P","P","P","R","R","P","B","R","B","P","R","R","P","P","P","B"],
    ["P","P","F","P","R","P","P","P","R","P","P","P","R","P","F","P","P"],
    ["P","B","P","R","R","P","B","P","R","P","B","P","R","R","P","B","P"],
    ["P","P","R","R","P","P","P","R","R","R","P","P","P","R","R","P","P"],
    ["P","P","R","P","P","B","P","R","B","R","P","B","P","P","R","P","P"],
    ["P","F","R","P","B","P","P","R","P","R","P","P","B","P","R","F","P"],
    ["P","P","R","R","R","R","R","R","B","R","R","R","R","R","R","P","P"],
    ["P","F","R","P","B","P","P","R","P","R","P","P","B","P","R","F","P"],
    ["P","P","R","P","P","B","P","R","P","R","P","B","P","P","R","P","P"],
    ["P","P","R","R","P","P","P","R","R","R","P","P","P","R","R","P","P"],
    ["P","B","P","R","R","P","B","P","R","P","B","P","R","R","P","B","P"],
    ["P","P","P","P","R","P","P","P","R","P","P","P","R","P","P","P","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["P","P","P","P","P","P","P","P","P","P","P","P","P","P","P","P","P"],
    ["P","P","B","P","P","P","P","P","P","P","P","P","P","P","B","P","P"]
  ],

  // 初始敵軍：賣火柴的小女孩 P1（成熟爆走態，下回合 T2 開始行動！）＋ 第 1 波 3 位強化 BOSS（大野狼、邪惡繼母、黑魔女）
  initialUnits: [
    { id: "u26_redhood",        templateId: "redhood",        x: 8,  y: 14, overrides: { forceTemplateKey: "redhood_mk2" } },
    { id: "u26_grandma",        templateId: "grandma_ally",   x: 7,  y: 14 },
    { id: "u26_brickpig",       templateId: "brickpig",       x: 9,  y: 14 },
    { id: "u26_cinderella",     templateId: "cinderella",     x: 6,  y: 14 },
    { id: "u26_sleepingbeauty", templateId: "sleepingbeauty", x: 10, y: 14 },
    { id: "u26_snowwhite",      templateId: "snowwhite",      x: 5,  y: 14 },
    { id: "u26_pinocchio",      templateId: "pinocchio",      x: 8,  y: 15 },
    { id: "u26_mermaid",        templateId: "mermaid",        x: 7,  y: 15 },
    { id: "u26_alice",          templateId: "alice",          x: 9,  y: 15 },
    { id: "u26_hansel",         templateId: "hansel",         x: 6,  y: 15 },
    { id: "u26_lion",           templateId: "lion",           x: 10, y: 15 },
    { id: "u26_tinman",         templateId: "tinman",         x: 11, y: 14 },

    // 核心 BOSS Phase 1（成熟爆走態）：第 1 回合靜觀其變，第 2 回合（wakeUpTurn: 2）正式開始主動行動！
    {
      id: "u26_boss_matchgirl_p1",
      templateId: "matchgirl_p1",
      x: 8,
      y: 2,
      customName: "賣火柴的小女孩（成熟爆走態・Phase 1）",
      overrides: {
        isBoss: true,
        bossTier: "main",
        level: 36,
        maxHp: 130000,
        armor: 325,
        mechAccuracy: 136,
        mobility: 122,
        weaponPowerMult: 0.90,
        pilotStatMult: 0.94,
        bounty: 120000,
        wakeUpTurn: 2,
        specialDamageReductionPct: 0.12
      }
    },
    // 第 1 波（初始 3 位強化 BOSS：大野狼、邪惡繼母、黑魔女）
    {
      id: "u26_boss_wolf",
      templateId: "wolf_boss",
      x: 8,
      y: 7,
      customName: "大野狼・沃爾夫（幻火終極狼皇）",
      overrides: {
        isBoss: true, bossTier: "sub", level: 34, maxHp: 60000, armor: 305, mechAccuracy: 126, mobility: 114,
        weaponPowerMult: 1.48, pilotStatMult: 1.40, bounty: 32000,
        initialBuff: { id: "match_flame_w1", icon: "🕯️", label: "幻火強化（15改特化）", multiplier: 1.05 }
      }
    },
    {
      id: "u26_boss_stepmother",
      templateId: "stepmother_boss",
      x: 4,
      y: 8,
      customName: "邪惡繼母・特蕾梅（幻火清算女爵）",
      overrides: {
        isBoss: true, bossTier: "sub", level: 34, maxHp: 60000, armor: 300, mechAccuracy: 126, mobility: 114,
        weaponPowerMult: 1.24, pilotStatMult: 1.22, bounty: 30000,
        initialBuff: { id: "match_flame_w1", icon: "🕯️", label: "幻火強化（15改特化）", multiplier: 1.05 }
      }
    },
    {
      id: "u26_boss_witch",
      templateId: "witch_subboss",
      x: 12,
      y: 8,
      customName: "黑魔女・梅菲絲（幻火夢魘魔導）",
      overrides: {
        isBoss: true, bossTier: "sub", level: 34, maxHp: 60000, armor: 302, mechAccuracy: 128, mobility: 116,
        weaponPowerMult: 1.30, pilotStatMult: 1.28, bounty: 30000,
        initialBuff: { id: "match_flame_w1", icon: "🕯️", label: "幻火強化（15改特化）", multiplier: 1.05 }
      }
    }
  ],

  // 賣火柴的小女孩開戰獨白旁白 ＋ 第 1 波 3 位 BOSS 與原故事主角專屬對話！
  prologueDialogue: [
    {
      scene: "❄️ 終焉雪夜・寒冬火柴幻境（真結局最終話）",
      clearPortraits: true,
      speaker: "賣火柴的小女孩（旁白）",
      faction: "enemy",
      side: "right",
      sprite: "matchgirl_p2",
      text: "「……大除夕的夜晚，大雪下得像要把整個世界埋葬一樣。沒有人願意停下來買我的一根火柴……街角窗戶裡飄著烤鵝跟紅豆湯的香氣，可我連一雙鞋子都沒有。」"
    },
    {
      speaker: "賣火柴的小女孩（旁白）",
      faction: "enemy",
      side: "right",
      sprite: "matchgirl_p2",
      text: "「我讀過你們每一個人的故事——小紅帽有最疼她的外婆，灰姑娘穿上了水晶鞋，白雪公主和睡美人都有人拯救……每個人都能長大、每個人最後都過著幸福快樂的日子。」"
    },
    {
      speaker: "賣火柴的小女孩（成熟爆走態）",
      faction: "enemy",
      side: "right",
      sprite: "matchgirl_p1",
      text: "「憑什麼只有我的故事，結局是凍死在冰冷的牆角？！如果童話本身就是不公平的——那我就擦亮這盒幻境火柴，把你們最痛恨的惡夢全都燒得比現實更龐大，連同你們的幸福一起焚成灰燼！！」"
    },
    {
      scene: "🔥 幻火具現！第一波宿敵軍團降臨雪夜戰場！！",
      speaker: "大野狼・沃爾夫（幻火終極狼皇）",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "桀桀桀！！在火柴的烈焰裡，老子獲得了超越黑核的極限出力！小紅帽，這次連妳外婆一起，休想再從我嘴裡逃掉！！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood_mk2",
      text: "大野狼的幻影……！就算被幻火強化了十倍，我和外婆並肩作戰的紅蓮之火也絕不會輸給虛假的怨念！"
    },
    {
      speaker: "邪惡繼母・特蕾梅（幻火清算女爵）",
      faction: "enemy",
      side: "right",
      sprite: "stepmother_boss",
      text: "呵呵呵，辛德瑞拉！午夜鐘聲已經停在永恆的寒冬裡了，妳那身華麗的南瓜裝甲，就由我親手撕碎吧！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "繼母……！我早就不是任妳擺布的灰姑娘了，就算在永冬裡，我的舞步也一樣能照亮全場！"
    },
    {
      speaker: "黑魔女・梅菲絲（幻火夢魘魔導）",
      faction: "enemy",
      side: "right",
      sprite: "witch_subboss",
      text: "奧蘿拉，還有格林義勇隊——沉睡在這場永不甦醒的寒冬惡夢裡，才是你們真正的歸宿！"
    },
    {
      speaker: "睡美人・奧蘿拉",
      faction: "player",
      side: "left",
      sprite: "sleepingbeauty",
      text: "呼啊……打擾別人睡覺就算了，連這麼冷的惡夢也要強塞給別人，真是最差勁的起床氣製造機呢……我可是徹底清醒了哦！"
    },
    {
      speaker: "外婆・格林老奶奶",
      faction: "player",
      side: "left",
      sprite: "grandma_ally",
      text: "孩子們穩住陣腳！那位披著烈焰披風的女孩下個回合才會親自出擊——我們一邊突破歷代強敵的幻影，一邊把我們的真心傳達給她！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🕯️【第 26 話真結局決戰開打！】賣火柴的小女孩（Phase 1）將於【第 2 回合】起主動行動；後續每 3 回合於我方階段開始（或清光前波護衛 BOSS 時於下次我方階段提前）陸續召喚全童話歷代強化 BOSS！請保護小紅帽與外婆！"
    }
  ],

  // 每 3 回合於我方階段開始（T4 / T7 / T10，或前波護衛清光時於下次我方階段提前登場，絕不偷襲！）召喚其餘 10 位強化 BOSS ＋ P1 擊破原地轉化 P2！
  reinforcements: [
    // 第 2 波（第 4 回合我方階段開始，或護衛清空提前觸發）：壞皇后、深海海巫、雲端巨人
    {
      id: "s26_wave2_bosses",
      trigger: "playerPhaseStart",
      turn: 4,
      triggerOnNoEscorts: true,
      faction: "enemy",
      units: [
        {
          id: "u26_boss_evilqueen", templateId: "evilqueen", x: 3, y: 5,
          customName: "壞皇后・米勒（幻火魔鏡女帝）",
          overrides: {
            isBoss: true, bossTier: "sub", level: 35, maxHp: 62000, armor: 310, mechAccuracy: 128, mobility: 116,
            weaponPowerMult: 1.12, pilotStatMult: 1.12, bounty: 32000,
            initialBuff: { id: "match_flame_w2", icon: "🕯️", label: "幻火強化（15改特化）", multiplier: 1.05 }
          }
        },
        {
          id: "u26_boss_seawitch", templateId: "seawitch_boss", x: 13, y: 5,
          customName: "深海海巫・莫拉（幻火深淵女巫）",
          overrides: {
            isBoss: true, bossTier: "sub", level: 35, maxHp: 62000, armor: 308, mechAccuracy: 128, mobility: 116,
            weaponPowerMult: 1.06, pilotStatMult: 1.08, bounty: 32000,
            initialBuff: { id: "match_flame_w2", icon: "🕯️", label: "幻火強化（15改特化）", multiplier: 1.05 }
          }
        },
        {
          id: "u26_boss_giant", templateId: "cloud_giant", x: 8, y: 5,
          customName: "雲端巨人・泰坦（幻火雷霆魔神）",
          overrides: {
            isBoss: true, bossTier: "sub", level: 35, maxHp: 64000, armor: 320, mechAccuracy: 126, mobility: 110,
            weaponPowerMult: 1.02, pilotStatMult: 1.04, bounty: 34000,
            initialBuff: { id: "match_flame_w2", icon: "🕯️", label: "幻火強化（15改特化）", multiplier: 1.05 }
          }
        }
      ],
      dialogue: [
        {
          scene: "🔥 幻火第二波湧現！魔鏡、深淵與雷霆巨人齊聚雪夜！！",
          speaker: "壞皇后・米勒（幻火魔鏡女帝）",
          faction: "enemy",
          side: "right",
          sprite: "evilqueen",
          text: "魔鏡啊魔鏡，在這個被幻火染紅的夜晚裡，白雪公主的笑容很快就會被永遠凍結！"
        },
        {
          speaker: "白雪公主・史諾",
          faction: "player",
          side: "left",
          sprite: "snowwhite",
          text: "繼母皇后！真正的美麗才不是靠嫉妒與幻覺維持的——極光魔鏡，照破這片冰冷的虛影吧！"
        },
        {
          speaker: "深海海巫・莫拉（幻火深淵女巫）",
          faction: "enemy",
          side: "right",
          sprite: "seawitch_boss",
          text: "咯咯咯，人魚小公主！妳以為逃出深海就不用付出代價了嗎？連你的歌聲也一起沉入寒冰吧！"
        },
        {
          speaker: "人魚公主・艾莉兒",
          faction: "player",
          side: "left",
          sprite: "mermaid",
          text: "莫拉！我的歌聲是要帶給大家溫暖與希望的——絕不會讓妳再用契約恐嚇任何人！"
        },
        {
          speaker: "雲端巨人・泰坦（幻火雷霆魔神）",
          faction: "enemy",
          side: "right",
          sprite: "cloud_giant",
          text: "轟隆隆隆！！區區地上螞蟻竟敢對抗幻火之主——全數踩扁！！"
        },
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "管你是雲端巨人還是雷霆魔神，只要擋在我磚屋王的鋼筋盾牌前面，照樣把你頂回去！！"
        }
      ]
    },

    // 第 3 波（第 7 回合我方階段開始，或護衛清空提前觸發）：糖果女巫、藍鬍子、冰雪女王
    {
      id: "s26_wave3_bosses",
      trigger: "playerPhaseStart",
      turn: 7,
      triggerOnNoEscorts: true,
      faction: "enemy",
      units: [
        {
          id: "u26_boss_candy", templateId: "candy_witch", x: 2, y: 6,
          customName: "糖果女巫・焦糖魔女（幻火煉獄烘焙師）",
          overrides: {
            isBoss: true, bossTier: "sub", level: 36, maxHp: 65000, armor: 314, mechAccuracy: 130, mobility: 118,
            weaponPowerMult: 1.00, pilotStatMult: 1.02, bounty: 34000,
            initialBuff: { id: "match_flame_w3", icon: "🕯️", label: "幻火強化（15改特化）", multiplier: 1.05 }
          }
        },
        {
          id: "u26_boss_bluebeard", templateId: "bluebeard_boss", x: 14, y: 6,
          customName: "藍鬍子・布魯比爾德（幻火禁庫劍聖）",
          overrides: {
            isBoss: true, bossTier: "sub", level: 36, maxHp: 66000, armor: 318, mechAccuracy: 130, mobility: 118,
            weaponPowerMult: 0.96, pilotStatMult: 1.00, bounty: 34000,
            initialBuff: { id: "match_flame_w3", icon: "🕯️", label: "幻火強化（15改特化）", multiplier: 1.05 }
          }
        },
        {
          id: "u26_boss_icequeen", templateId: "icequeen_boss", x: 8, y: 4,
          customName: "冰雪女王・弗蘿絲特（幻火極寒女皇）",
          overrides: {
            isBoss: true, bossTier: "sub", level: 36, maxHp: 66000, armor: 316, mechAccuracy: 132, mobility: 122,
            weaponPowerMult: 0.94, pilotStatMult: 0.98, bounty: 36000,
            initialBuff: { id: "match_flame_w3", icon: "🕯️", label: "幻火強化（15改特化）", multiplier: 1.05 }
          }
        }
      ],
      dialogue: [
        {
          scene: "🔥 幻火第三波湧現！焦糖煉獄、禁庫劍聖與冰雪女王降臨！！",
          speaker: "糖果女巫・焦糖魔女（幻火煉獄烘焙師）",
          faction: "enemy",
          side: "right",
          sprite: "candy_witch",
          text: "嘻嘻嘻，漢賽爾、葛蕾特！這座雪夜幻境裡的火焰正好拿來當烤箱，這次把你們兄妹倆烤得香噴噴的！"
        },
        {
          speaker: "哥哥・漢賽爾",
          faction: "player",
          side: "left",
          sprite: "hansel",
          text: "休想再碰我妹妹一根汗毛！葛蕾特，雙核同步全開，把這老太婆的假烤箱砸爛！"
        },
        {
          speaker: "藍鬍子・布魯比爾德（幻火禁庫劍聖）",
          faction: "enemy",
          side: "right",
          sprite: "bluebeard_boss",
          text: "哼，敢闖進我禁庫的鐵皮人與草包！在幻火重鑄的血紅秘劍面前懺悔吧！"
        },
        {
          speaker: "錫鐵人・汀曼",
          faction: "player",
          side: "left",
          sprite: "tinman",
          text: "冰冷的收藏品永遠比不上一顆溫暖跳動的心——我這顆紅心絕不會畏懼你的秘劍！"
        },
        {
          speaker: "冰雪女王・弗蘿絲特（幻火極寒女皇）",
          faction: "enemy",
          side: "right",
          sprite: "icequeen_boss",
          text: "多麼諷刺……寒冰與火柴的絕望竟然如此契合。所有童話，都該與她一同沉淪於永冬！"
        },
        {
          speaker: "愛麗絲・汪德蘭",
          faction: "player",
          side: "left",
          sprite: "alice",
          text: "才不是那樣！哪怕是再冷的冬天，只要大家願意伸出手，時間的齒輪就一定能轉向春天！"
        }
      ]
    },

    // 第 4 波（第 10 回合我方階段開始，或護衛清空提前觸發）：黃金護城龍、無頭騎士、虎克船長、暗影格林 AI（全 13 BOSS 齊聚！）
    {
      id: "s26_wave4_bosses",
      trigger: "playerPhaseStart",
      turn: 10,
      triggerOnNoEscorts: true,
      faction: "enemy",
      units: [
        {
          id: "u26_boss_dragon", templateId: "dragon_boss", x: 3, y: 3,
          customName: "帝國黃金護城龍（幻火真龍霸主）",
          overrides: {
            isBoss: true, bossTier: "sub", level: 37, maxHp: 70000, armor: 326, mechAccuracy: 132, mobility: 118,
            weaponPowerMult: 0.90, pilotStatMult: 0.94, bounty: 38000,
            initialBuff: { id: "match_flame_w4", icon: "🕯️", label: "終極幻火強化（15改特化）", multiplier: 1.05 }
          }
        },
        {
          id: "u26_boss_headless", templateId: "headless_boss", x: 13, y: 3,
          customName: "無頭騎士・杜拉漢（幻火冥界魔將）",
          overrides: {
            isBoss: true, bossTier: "sub", level: 37, maxHp: 68000, armor: 322, mechAccuracy: 134, mobility: 122,
            weaponPowerMult: 0.88, pilotStatMult: 0.92, bounty: 38000,
            initialBuff: { id: "match_flame_w4", icon: "🕯️", label: "終極幻火強化（15改特化）", multiplier: 1.05 }
          }
        },
        {
          id: "u26_boss_hook", templateId: "hook_boss", x: 6, y: 4,
          customName: "虎克船長・鐵鉤（幻火幽靈提督）",
          overrides: {
            isBoss: true, bossTier: "sub", level: 37, maxHp: 68000, armor: 320, mechAccuracy: 132, mobility: 120,
            weaponPowerMult: 0.86, pilotStatMult: 0.92, bounty: 38000,
            initialBuff: { id: "match_flame_w4", icon: "🕯️", label: "終極幻火強化（15改特化）", multiplier: 1.05 }
          }
        },
        {
          id: "u26_boss_fortress", templateId: "dark_fortress_boss", x: 10, y: 4,
          customName: "暗影格林 AI（幻火終焉要塞）",
          overrides: {
            isBoss: true, bossTier: "main", level: 37, maxHp: 76000, armor: 332, mechAccuracy: 134, mobility: 114,
            weaponPowerMult: 0.78, pilotStatMult: 0.84, bounty: 45000,
            initialBuff: { id: "match_flame_w4", icon: "🕯️", label: "終極幻火強化（15改特化）", multiplier: 1.05 }
          }
        }
      ],
      dialogue: [
        {
          scene: "🔥 終極幻火第四波！真龍、無頭騎士、虎克船長與暗影要塞全數重臨！！",
          speaker: "帝國黃金護城龍（幻火真龍霸主）",
          faction: "enemy",
          side: "right",
          sprite: "dragon_boss",
          text: "吼啊啊啊！！膽小的獅子，見識融合幻火之力的真龍咆哮吧！"
        },
        {
          speaker: "膽小獅・里昂（覺醒）",
          faction: "player",
          side: "left",
          sprite: "lion",
          text: "我早就不是膽小鬼了！為了保護大家與那個哭泣的孩子，百獸霸王全力迎戰！！"
        },
        {
          speaker: "無頭騎士・杜拉漢（幻火冥界魔將）",
          faction: "enemy",
          side: "right",
          sprite: "headless_boss",
          text: "冥火重燃……懷錶少女與紅帽，能撐過我們最後的試煉再說吧！"
        },
        {
          speaker: "虎克船長・鐵鉤（幻火幽靈提督）",
          faction: "enemy",
          side: "right",
          sprite: "hook_boss",
          text: "嘎哈哈！長鼻子木偶跟小人魚，老子這回把幽靈艦隊的火藥全裝滿啦，通通給我下海餵鱷魚！"
        },
        {
          speaker: "皮諾丘",
          faction: "player",
          side: "left",
          sprite: "pinocchio",
          text: "這艘破船怎麼又飄出來了！大家撐住，我的修理工具跟長鼻砲隨時待命！"
        },
        {
          speaker: "暗影格林 AI（幻火終焉要塞）",
          faction: "enemy",
          side: "right",
          sprite: "dark_fortress_boss",
          text: "『警報——接入寒冬幻火核心。歷代強敵全數重構完畢，執行童話世界最終抹消程序！』"
        },
        {
          speaker: "外婆・格林老奶奶",
          faction: "player",
          side: "left",
          sprite: "grandma_ally",
          text: "全部 13 位強敵都到齊啦！孩子們別怕，把我們一路練出來的 15 改神匠本事與羈絆全使出來，突破幻影直面那位小女孩吧！！"
        }
      ]
    },

    // 核心事件：擊破 P1（成熟爆走態）→ 原地覺醒為 P2（清純小女孩真身），我方全體回滿 HP/SP，啟動【4 次說得破盾】！
    {
      id: "s26_matchgirl_phase2",
      trigger: "onUnitDefeated",
      targetUnitId: "u26_boss_matchgirl_p1",
      faction: "enemy",
      healAllAlliesFull: true,
      units: [
        {
          id: "u26_boss_matchgirl_p2",
          templateId: "matchgirl_p2",
          x: 8,
          y: 2,
          spawnAtDeadUnit: true,
          customName: "賣火柴的小女孩（清純真身・孤獨心防）",
          overrides: {
            isBoss: true,
            bossTier: "main",
            level: 38,
            maxHp: 145000,
            armor: 310,
            mechAccuracy: 138,
            mobility: 124,
            weaponPowerMult: 0.90,
            pilotStatMult: 0.94,
            bounty: 150000,
            specialDamageReductionPct: 0.10,
            requirePersuadeCount: 4,
            halfHpTriggerRatio: 0.5,
            requireFinisherTemplateId: "grandma_ally"
          }
        }
      ],
      dialogue: [
        {
          scene: "💔 緋紅女帝裝甲徹底崩解——光芒散去後，雪夜中露出了嬌小的真實身影……",
          clearPortraits: true,
          speaker: "旁白",
          faction: "neutral",
          side: "none",
          text: "（鏘啷——！！巨大的火焰王冠與成熟女帝的重裝甲應聲碎裂，飄散成漫天微弱的火星。從純白輕裝機艙中映出的，竟只是一個年僅十歲左右、滿臉淚痕的小女孩……）"
        },
        {
          speaker: "賣火柴的小女孩（真身）",
          faction: "enemy",
          side: "right",
          sprite: "matchgirl_p2",
          text: "嗚……好痛……好冷……我只是想長大一次看看而已……為什麼就連這身『大人的鎧甲』也一下子就碎掉了……"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood_mk2",
          text: "妳、妳原本只是這麼小的孩子……？！剛才那個成熟女帝的樣子，全都是妳用火柴勉強撐出來的幻覺嗎……"
        },
        {
          speaker: "賣火柴的小女孩（真身）",
          faction: "enemy",
          side: "right",
          sprite: "matchgirl_p2",
          text: "（含著眼淚哭喊）不然我還能怎麼辦！！為什麼大家都可以是完美的結局……白雪公主有七矮人，灰姑娘有玻璃鞋，小紅帽有最溫柔的外婆……為什麼只有我的結局這麼悲慘，一個人光著腳凍死在雪地裡，沒有任何人回頭看我一眼！！"
        },
        {
          speaker: "賣火柴的小女孩（真身）",
          faction: "enemy",
          side: "right",
          sprite: "matchgirl_p2",
          text: "不要過來！！你們都是幸福故事裡的主角，根本不可能懂我的痛苦！！我用最後一根火柴把心關起來了——誰也別想再靠近我！！"
        },
        {
          speaker: "外婆・格林老奶奶",
          faction: "player",
          side: "left",
          sprite: "grandma_ally",
          text: "孩子們，現在硬打只會被她的『孤獨心防結界』彈開！這孩子現在最需要的不是砲火，而是有人真正走到她身邊聽她說話——大家快靠近她，用【💬 說得】把你們各自的心意傳達給她吧！"
        },
        {
          speaker: "系統提示",
          faction: "neutral",
          side: "none",
          text: "🕯️【孤獨心防結界啟動！】賣火柴的小女孩（真身）目前免疫所有攻擊傷害！請操作【任意 4 位不同的我方角色】移動至相鄰 1 格執行【💬 說得】（0 / 4），瓦解心防後才可進行攻擊！（全軍 HP／SP 已回復 100%！）"
        }
      ]
    }
  ],

  // 方案 A：全員 16 名我方角色（15 原主角＋外婆）皆擁有專屬安慰台詞，任意 4 位靠近執行【💬 說得】即可解除心防結界！
  multiPersuadeTargetId: "u26_boss_matchgirl_p2",
  multiPersuadeRequired: 4,
  multiPersuadeLines: {
    redhood: [
      { speaker: "小紅帽", faction: "player", side: "left", sprite: "redhood_mk2", text: "對不起，我們太晚才發現妳在雪地裡哭泣了……但是從現在開始，妳不再是一個人！我的紅斗篷很大很暖，以後每逢冬天我都分妳一半，我們一起喝外婆的紅豆湯好不好？" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "分我一半斗篷……？真的有人……願意跟什麼都沒有的我分享溫暖嗎……" }
    ],
    grandma_ally: [
      { speaker: "外婆・格林老奶奶", faction: "player", side: "left", sprite: "grandma_ally", text: "傻孩子，手都凍紅了還硬撐著開這麼重的機甲呀。外婆看妳這模樣心都要碎了——別再逞強裝大人了，想哭就盡情哭出來吧。" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "嗚……妳說話的聲音……跟以前牽著我手的奶奶好像……" }
    ],
    cinderella: [
      { speaker: "灰姑娘・辛德瑞拉", faction: "player", side: "left", sprite: "cinderella", text: "在遇見大家之前，我也曾一個人縮在冰冷的爐灰裡哭泣，以為奇蹟永遠不會降臨在我身上。所以我懂妳的委屈——但現在，我們願意成為屬於妳的奇蹟！" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "灰姑娘姊姊……原來妳以前也一樣孤單過嗎……" }
    ],
    snowwhite: [
      { speaker: "白雪公主・史諾", faction: "player", side: "left", sprite: "snowwhite", text: "我曾被最親近的人趕進冰冷的黑森林裡逃命，也曾覺得世界充滿惡意。但只要有人願意握住彼此的手，寒冬終究會過去的——請讓我握住妳冰冷的手吧！" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "好溫暖的手……跟雪地裡完全不一樣……" }
    ],
    sleepingbeauty: [
      { speaker: "睡美人・奧蘿拉", faction: "player", side: "left", sprite: "sleepingbeauty", text: "孤單了一百年睡在無人造訪的高塔裡，我也好怕醒來時什麼都不剩。妳一定熬得比我更辛苦吧……累了的話，靠在我最軟的枕頭上好好休息一下好嗎？" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "軟綿綿的枕頭……我從來沒睡過這麼暖的床……" }
    ],
    pinocchio: [
      { speaker: "皮諾丘", faction: "player", side: "left", sprite: "pinocchio", text: "我以前只是塊被人嘲笑的木頭，老愛吹牛裝大膽。但我現在發誓——就算妳的火柴全濕了、一根都賣不出去，我也願意當妳最真心的朋友！（你看，我鼻子一公分都沒變長！）" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "噗哧……真的沒有變長呢……謝謝你，木偶哥哥。" }
    ],
    brickpig: [
      { speaker: "豬三弟・布里克", faction: "player", side: "left", sprite: "brickpig", text: "大雪夜裡沒地方避寒最難受了！我這雙蓋磚屋的手，馬上就能幫妳蓋一座最堅固、爐火永遠燒得旺旺的小暖屋，再也不讓寒風吹到妳！" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "有爐火的磚頭房子……不再只有幻覺裡的壁爐了嗎……" }
    ],
    strawpig: [
      { speaker: "豬大哥・斯特羅", faction: "player", side: "left", sprite: "strawpig", text: "我以前也很倒楣，房子被吹爆還欠了一屁股債，總覺得自己是最慘的配角。可你看，後來我還是被夥伴拉了一把——妳也一定能被我們拉出雪地的！" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "……原來就算是最倒楣的故事，也能重新開始嗎……" }
    ],
    woodpig: [
      { speaker: "豬二哥・伍迪", faction: "player", side: "left", sprite: "woodpig", text: "我身上帶著全黑森林最耐燒的千年暖木！不用再為了取暖浪費妳珍貴的火柴了，二哥幫妳升起一整夜不會熄滅的營火！" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "一整夜不會熄滅的營火……聽起來好棒……" }
    ],
    alice: [
      { speaker: "愛麗絲・汪德蘭", faction: "player", side: "left", sprite: "alice", text: "童話書的結局才不是寫死就不能改的！如果原本那頁太悲傷，就由我們所有人一起拿起懷錶，把妳這一段孤獨的雪夜徹底改寫成溫暖的茶會吧！" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "……我的結局，真的也可以被改寫嗎……" }
    ],
    mermaid: [
      { speaker: "人魚公主・艾莉兒", faction: "player", side: "left", sprite: "mermaid", text: "我其實最懂妳的心情了……原本我的童話結局也是化為冰冷的海上泡沫。可是遇見大家後，我發現只要有人願意傾聽，悲傷也能變成溫柔的歌聲。別害怕，我陪妳一起唱吧。" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "人魚姊姊……妳原本也是悲傷的結局嗎……那妳一定真的懂我……" }
    ],
    hansel: [
      { speaker: "哥哥・漢賽爾", faction: "player", side: "left", sprite: "hansel", text: "我和妹妹也曾被丟進冰冷飢餓的森林裡，餓到連走路的力氣都沒有。所以我絕不會對挨餓受凍的孩子袖手旁觀——來，這些熱騰騰的薑餅全分給妳吃！" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "好香的薑餅……原來不是幻覺，是真的可以吃進肚子裡的溫暖……" }
    ],
    gretel: [
      { speaker: "妹妹・葛蕾特", faction: "player", side: "left", sprite: "gretel", text: "哥哥說得沒錯！以後換我們兄妹倆當妳的靠山，把全世界最甜的糖霜跟熱可可通通送給妳，再也不讓妳在街角發抖了！" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "有哥哥姊姊罩著的感覺……心口好像沒那麼痛了……" }
    ],
    lion: [
      { speaker: "膽小獅・里昂（覺醒）", faction: "player", side: "left", sprite: "lion", text: "以前我連面對影子都會發抖，卻在夥伴身上學會了真正的勇氣。現在我想把這身毛茸茸又暖呼呼的鬃毛借給妳靠著——在這裡，沒有人會再趕妳走了！" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "大獅子的鬃毛……看起來比爐火還要暖和呢……" }
    ],
    scarecrow: [
      { speaker: "稻草人・史凱爾", faction: "player", side: "left", sprite: "scarecrow", text: "雖然我常自嘲腦袋裡全是稻草，但有一件事我算得比誰都清楚：妳的火柴才不是無用的東西，它點亮了我們所有童話夥伴想守護妳的心意！" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "……我的火柴，原來也能照亮別人的心嗎……" }
    ],
    tinman: [
      { speaker: "錫鐵人・汀曼", faction: "player", side: "left", sprite: "tinman", text: "過去我沒有心，不懂什麼叫眼淚；如今有了這顆紅心，聽見妳哭泣比挨十發重砲還要痛。請收起冰冷的結界吧，我們真心想好好擁抱妳！" },
      { speaker: "賣火柴的小女孩（真身）", faction: "enemy", side: "right", sprite: "matchgirl_p2", text: "連鋼鐵做的胸膛……都為了我這麼溫暖嗎……" }
    ]
  },

  // 第 4 位說得達成、解除心防結界時播放！
  persuadeCompleteDialogue: [
    {
      scene: "✨ 孤獨心防結界瓦解！！四份真摯的溫暖融化了漫天冰霜！！",
      speaker: "賣火柴的小女孩（真身）",
      faction: "enemy",
      side: "right",
      sprite: "matchgirl_p2",
      text: "嗚……大家的聲音都好溫柔……冰冷的結界好像碎掉了……可是、可是最後這根火柴裡的執念還在暴走，我停不下來……請大家幫幫我，把這股失控的幻火打散吧！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood_mk2",
      text: "心防解開了！！大家全力出手，幫她把失控的幻火徹底驅散吧！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "✨【說得 4 / 4 完成！】孤獨心防結界已徹底解除，現在可以對【賣火柴的小女孩（真身）】造成傷害！"
    }
  ],

  // P2 血量降至 ≤ 50% 時強制鎖血觸發：「好想奶奶……」＋ 勝利條件變更為「由外婆進行最後的溫柔擊破」！
  halfHpDialogue: [
    {
      scene: "🕯️ 幻火漸熄……雪夜中響起了女孩最深處的微弱哭聲……",
      clearPortraits: true,
      speaker: "賣火柴的小女孩（真身）",
      faction: "enemy",
      side: "right",
      sprite: "matchgirl_p2",
      text: "……嗚嗚……我其實……從一開始就不是真的討厭大家的童話……我只是在火柴熄滅前，看著天空劃過的流星，想起唯一疼愛我的那個人……"
    },
    {
      speaker: "賣火柴的小女孩（真身）",
      faction: "enemy",
      side: "right",
      sprite: "matchgirl_p2",
      text: "……我真的……好想奶奶……好想再被奶奶溫暖的手摸摸頭，跟我說『天冷了，回家喝碗熱湯吧』……"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood_mk2",
      text: "（眼眶泛紅）……外婆，接下來……請交給妳吧。這最後的一步，只有同樣身為奶奶的外婆，才能給她最安心的溫柔！"
    },
    {
      speaker: "外婆・格林老奶奶",
      faction: "player",
      side: "left",
      sprite: "grandma_ally",
      text: "（紅豆湯武神緩緩收起殺氣，爐心綻放出如壁爐般暖融融的金光）……好，乖孫女。孩子們幫外婆把剩下的幻火削弱就好，這最後一下，讓外婆親自去把這孩子抱進懷裡吧。"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🕯️【勝利條件變更！】請由【外婆・格林老奶奶】對【賣火柴的小女孩（真身）】執行最後的溫柔擊破！（提示：其他角色攻擊最低只會將其降至 1 HP，絕不會誤殺！）"
    }
  ],

  // 由外婆完成最終溫柔擊破後播放的真結局長篇感動演出！
  victoryDialogue: [
    {
      scene: "🌅 最後一根火柴綻放最溫柔的金光——雪停了，朝陽照亮整片童話大陸",
      clearPortraits: true,
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "（外婆的百年大鍋皇並未落下沉重的刀鋒，而是以溫暖的黃金雙臂輕輕環抱住純白纖細的寒夜微光機。滾燙甘甜的紅豆湯香氣驅散了最後一絲寒冬冰霜……）"
    },
    {
      speaker: "外婆・格林老奶奶",
      faction: "player",
      side: "left",
      sprite: "grandma_ally",
      text: "好了，乖孩子，不冷囉。外婆也是個整天掛念孫女的老奶奶——所以我最清楚，妳的奶奶在天上一定也一直心疼著在雪地裡受苦的妳。"
    },
    {
      speaker: "外婆・格林老奶奶",
      faction: "player",
      side: "left",
      sprite: "grandma_ally",
      text: "奶奶們最捨不得看見孩子孤單逞強了。妳不需要勉強自己裝成大人、也不需要用怨恨去取暖……來，喝完這碗永遠不會冷掉的紅豆湯，帶著大家的祝福，安心回到奶奶身邊吧。"
    },
    {
      speaker: "賣火柴的小女孩（真身）",
      faction: "player",
      side: "right",
      sprite: "matchgirl_p2",
      text: "（淚水滑落，終於綻放出如朝陽般純真燦爛的微笑）……嗯……真的好暖和、好甜喔……這不是火柴燃盡前的幻覺，是我真的被大家好好擁抱了呢……"
    },
    {
      speaker: "賣火柴的小女孩（真身）",
      faction: "player",
      side: "right",
      sprite: "matchgirl_p2",
      text: "謝謝妳，紅帽妹妹……謝謝所有願意停下來聽我說話的童話夥伴……還有，謝謝妳，溫柔的格林奶奶。我看見我的奶奶在金光裡朝我招手了——這一次，我也擁有最幸福的結局了。再見囉，大家……"
    },
    {
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "（最後一根火柴化作漫天溫柔的金色星塵，隨晨曦緩緩升上無雲的藍天。暴雪徹底消散，整座童話大陸被一陣帶著淡淡紅豆湯甜香的暖風溫柔包覆……）"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood_mk2",
      text: "（擦了擦眼淚，仰望著放晴的天空微笑）……再見了，賣火柴的小女孩。我們大家永遠不會忘記妳，也不會忘記妳點亮的那道微光。"
    },
    {
      speaker: "外婆・格林老奶奶",
      faction: "player",
      side: "left",
      sprite: "grandma_ally",
      text: "好啦孩子們，收工回家囉！外婆這台【百年大鍋皇】以後也歸入格林義勇隊的正式編制——從下一輪（第三周目）第 8 話起，外婆都會親自陪大家並肩作戰到底！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🕯️ TRUE ENDING CLEAR!! 恭喜通關《童話機兵戰記》二周目真結局《第 26 話》！已解鎖隱藏成就【🕯️ 寒冬中不滅的微光】，並永久解鎖【外婆・格林老奶奶】於第 3 周目起第 8 話固定加入隊伍永久參戰！"
    }
  ]
};

window.SFTW.Stages[26] = window.SFTW.Stage26;
