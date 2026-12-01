/**
 * 第五話：《沃爾夫的陰謀》
 * - 標題與開場完全不劇透！開場由邪惡繼母與聯軍前哨佔領外婆家門口（大野狼尚未出場，避免提早被擊墜造成邏輯衝突）。
 * - 第 2 回合敵方階段開始：大野狼・沃爾夫以伏兵增援突襲登場，發動禁斷黑核砲【劇情殺】大破紅帽一號機、小紅帽負傷撤離！
 * - 剩餘夥伴替小紅帽報仇：當大野狼血量低於 50% 時觸發【半血撤退】逃回總部（若能用熱血一擊秒殺則可奪取全額獎金！）。
 * - 清光其餘敵軍後，黑魔女率領帝國大軍包圍外婆家 → 我方被迫撤退，同時從外婆紙條得知【紅帽二號機】秘密工坊！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage8 = {
  id: 8,
  maxDeploy: 5,
  forcedUnits: ["redhood", "brickpig"],
  stageGuestUnits: [],
  unitOverrides: { redhood: { id: "u5_redhood", forceTemplateKey: "redhood" } },
  allySpawnSlots: [{x:2,y:11},{x:3,y:11},{x:1,y:12},{x:3,y:12},{x:1,y:11},{x:2,y:13}],
  title: "第 8 話：沃爾夫的陰謀",
  shortTitle: "第 8 話：沃爾夫的陰謀",
  objectiveText: "勝利條件：擊退敵軍奪回外婆家（敗北：我方全滅）",
  allowRedhoodDefeat: true,
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig", "scarecrow", "tinman", "lion", "cinderella", "sleepingbeauty"],
  map: [
    ["F","F","F","P","P","P","P","P","R","R","P","P","P","F","F"],
    ["F","F","P","P","F","P","P","B","R","P","P","R","R","H","F"],
    ["F","P","P","P","P","P","F","P","R","P","X","R","B","P","F"],
    ["P","P","F","P","P","P","P","P","R","R","R","R","P","P","P"],
    ["P","P","P","P","X","P","P","R","R","P","P","P","F","P","P"],
    ["P","F","P","P","P","P","R","R","P","P","B","P","P","P","P"],
    ["P","P","P","F","P","R","R","P","P","P","P","P","F","P","P"],
    ["P","P","P","P","R","R","P","P","X","P","P","R","R","P","P"],
    ["P","F","P","P","R","P","P","B","P","P","P","R","P","P","F"],
    ["P","P","P","R","R","P","P","P","P","F","P","R","P","P","F"],
    ["P","P","R","R","P","P","F","P","P","P","P","P","P","F","F"],
    ["P","P","R","P","P","P","P","P","P","B","P","P","P","F","F"],
    ["F","P","R","P","F","P","P","P","P","P","P","P","F","F","F"],
    ["F","P","P","P","P","P","F","P","P","P","P","F","F","F","F"],
    ["F","F","P","P","P","P","P","F","P","P","F","F","F","F","F"]
  ],

  // 開場刻意不配置大野狼！由邪惡繼母與聯軍前哨迎戰，大野狼於第 2 回合敵方階段以伏兵劇情殺進場！
  initialUnits: [
    { id: "u5_redhood",        templateId: "redhood",        x: 2,  y: 11, overrides: { forceTemplateKey: "redhood" } },
    { id: "u5_pinocchio",      templateId: "pinocchio",      x: 1,  y: 12 },
    { id: "u5_brickpig",       templateId: "brickpig",       x: 3,  y: 11 },
    { id: "u5_cinderella",     templateId: "cinderella",     x: 3,  y: 12 },
    { id: "u5_sleepingbeauty", templateId: "sleepingbeauty", x: 1,  y: 11 },
    { id: "u5_strawpig",       templateId: "strawpig",       x: 2,  y: 13, requireUnlocked: "strawpig" },
    // 聯軍手下（大野狼先遣工程兵＋邪惡繼母發條親衛）
    { id: "u5_wolf_1",  templateId: "wolf_demolisher", x: 7,  y: 10, customName: "野狼突擊砲兵 A", overrides: { level: 6, maxHp: 4400 } },
    { id: "u5_wolf_3",  templateId: "wolf_grunt",      x: 9,  y: 10, customName: "帝國突擊狼兵 C", overrides: { level: 6, maxHp: 3800 } },
    { id: "u5_pillow_1", templateId: "pillow_golem",   x: 9,  y: 7,  customName: "聯軍重盾枕頭兵", overrides: { level: 6, maxHp: 4900 } },
    { id: "u5_wolf_2",  templateId: "wolf_demolisher", x: 7,  y: 6,  customName: "野狼突擊砲兵 B", overrides: { level: 6, maxHp: 4300 } },
    { id: "u5_clock_1", templateId: "clock_knight",    x: 10, y: 5,  customName: "繼母發條親衛 A", overrides: { level: 6, maxHp: 4300 } },
    { id: "u5_clock_2", templateId: "clock_knight",    x: 11, y: 8,  customName: "繼母發條親衛 B", overrides: { level: 6, maxHp: 4300 } },
    // 大 BOSS：邪惡繼母・特蕾梅（Lv.7）
    {
      id: "u5_mainboss_step",
      templateId: "stepmother_boss",
      x: 12,
      y: 2,
      customName: "邪惡繼母・特蕾梅（全力型）",
      overrides: {
        isBoss: true,
        bossTier: "main",
        level: 7,
        maxHp: 12200,
        armor: 148,
        bounty: 8200,
        role: "第 8 話大 BOSS・外婆家包圍指揮官"
      }
    }
  ],

  // 第 2 回合敵方階段開始：大野狼以伏兵增援現身偷襲 → 劇情殺大破紅帽一號機！
  scriptedEvents: [
    {
      id: "s5_event_wolf_ambush",
      label: "💥 伏兵突襲：大野狼增援登場大破一號機",
      trigger: "enemyPhaseStart",
      turn: 2,
      action: "ambushAndScriptedDefeat",
      targetUnitId: "u5_redhood",
      setRedhoodInjured: true,
      spawnUnits: [
        {
          id: "u5_subboss_wolf",
          templateId: "wolf_boss_s2",
          x: 8,
          y: 7,
          customName: "大野狼・沃爾夫（黑核型）",
          overrides: {
            isBoss: true,
            bossTier: "sub",
            level: 6,
            maxHp: 9800,
            armor: 140,
            bounty: 5500,
            retreatHpRatio: 0.5, // HP 低於 50% 即觸發半血撤退逃回總部！
            role: "第 8 話小 BOSS・伏兵黑核機（HP 50% 以下撤退）"
          }
        }
      ],
      dialogueBefore: [
        {
          scene: "📍 森林死角突然傳出黑核引擎轟鳴！",
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "呵呵呵，終於把那台紅斗篷引進包圍圈中心了呢。沃爾夫，該輪到你登場收網了！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "桀桀桀！久等啦小紅帽！我一直躲在樹林死角等你露出破綻——收下帝國高層賜予我的禁斷武裝『黑核狼牙破甲砲』吧！！"
        },
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "糟了！是從側翼死角偷襲的黑紫色光束！小紅帽快退到我磚屋王盾牌後面——！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "來不及閃開了……！！紅帽一號機，裝甲出力全開——！"
        },
        {
          speaker: "旁白",
          faction: "neutral",
          side: "none",
          text: "（轟隆隆隆——！！漆黑高能光束瞬間貫穿紅斗篷塗層，紅帽一號機 RED-01 反應爐劇烈爆炸、機體徹底大破！）"
        }
      ],
      dialogueAfter: [
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "嗚啊……咳咳……一號機徹底動不了了……手臂也扭傷了……對不起大家……"
        },
        {
          speaker: "灰姑娘・辛德瑞拉",
          faction: "player",
          side: "left",
          sprite: "cinderella",
          text: "小紅帽別逞強！我立刻用救援艙把你送回後方包紮，這裡交給我們！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "嘖，黑核模組開一砲就過熱冒煙了……算了，反正最礙眼的紅帽一號機已經報廢！剩下的傢伙通通一起收拾掉！"
        },
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "可惡的卑鄙野狼，居然躲在暗處玩偷襲！！各位，接下來由我磚屋王死守前排，我們一起把大野狼揍扁替小紅帽報仇！"
        },
        {
          speaker: "系統提示",
          faction: "neutral",
          side: "none",
          text: "【劇情事件】大野狼伏兵登場並大破紅帽一號機（不計修理費）！請操作剩餘夥伴為小紅帽報仇！（提示：大野狼 HP 低於 50% 將會撤退）"
        }
      ]
    }
  ],

  // 第 4 回合敵方階段開始：黑魔女派夢魘枕頭兵包抄（當回合立刻行動）
  reinforcements: [
    {
      id: "s5_reinf_enemy_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u5_reinf_p1", templateId: "pillow_golem", x: 6, y: 0, customName: "黑魔女支援枕頭兵 A", overrides: { level: 6, maxHp: 4300 } },
        { id: "u5_reinf_p2", templateId: "pillow_golem", x: 8, y: 0, customName: "黑魔女支援枕頭兵 B", overrides: { level: 6, maxHp: 4300 } }
      ],
      dialogue: [
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "（無線電通訊）特蕾梅、沃爾夫，我已經把那位老奶奶安全押送去帝國總部了！這兩台枕頭兵留給你們拖住這群小鬼，主力部隊馬上就到！"
        },
        {
          speaker: "皮諾丘",
          faction: "player",
          side: "left",
          sprite: "pinocchio",
          text: "糟糕，北邊樹林又衝出敵軍增援了！趁帝國大部隊合圍前，大家快把眼前這些傢伙解決掉！"
        }
      ]
    }
  ],

  // 大野狼血量低於 50% 觸發的半血撤退對話！
  unitRetreatDialogues: {
    u5_subboss_wolf: [
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "咕唔……這群傢伙為了替紅帽報仇，火力怎麼突然這麼猛？！黑核模組還在過熱冷卻，再硬拚機甲又要修到破產了……"
      },
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "反正一號機已經被我打爆，目的達成了！特蕾梅，剩下交給你殿後，我先撤回帝國總部領功啦！桀桀桀！"
      },
      {
        speaker: "豬三弟・布里克",
        faction: "player",
        side: "left",
        sprite: "brickpig",
        text: "可惡，被那傢伙趁亂溜走了！大家別鬆懈，把邪惡繼母跟剩下的敵軍全清光！"
      }
    ]
  },

  // 單位直接被擊墜當下觸發的對話（若玩家高火力一擊直接秒殺大野狼也會播專屬驚訝對話！）
  unitDefeatDialogues: {
    u5_subboss_wolf: [
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "什、什麼？！還沒來得及撤退就被你們一鼓作氣打爆了？！這群傢伙替小紅帽報仇的氣勢也太嚇人了吧——逃生艙彈射！！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（大野狼狼狽彈射逃生艙，一路冒煙逃回帝國總部！）"
      }
    ],
    u5_mainboss_step: [
      {
        speaker: "邪惡繼母・特蕾梅",
        faction: "enemy",
        side: "right",
        sprite: "stepmother_boss",
        text: "哼，別以為贏了這一小仗就能高興！看看你們四周的雷達吧，黑魔女的帝國主力大軍已經把整座黑森林團團包圍了！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（魔鏡催債號拉開煙幕，緊急撤退回黑童話帝國深處！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s5_brick_vs_wolf_revenge",
      label: "豬三弟 vs 伏兵大野狼（替小紅帽報仇！）",
      unitA: "brickpig",
      unitB: "wolf_boss_s2",
      dialogue: [
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "大野狼！敢從死角偷襲小紅帽，這筆帳今天由我這台鋼筋水泥魔神親自向你討回來！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "嘖！怎麼每次都是這台硬梆梆的磚屋王衝在最前面啊！別想擋住我的黑核機！"
        }
      ]
    },
    {
      id: "s5_pinocchio_vs_wolf_revenge",
      label: "皮諾丘 vs 伏兵大野狼",
      unitA: "pinocchio",
      unitB: "wolf_boss_s2",
      dialogue: [
        {
          speaker: "皮諾丘",
          faction: "player",
          side: "left",
          sprite: "pinocchio",
          text: "大野狼，剛才那招偷襲我發誓我一點都沒生氣——才怪！！這次我鼻子沒變長，我是真的氣到要戳穿你的駕駛艙！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "連木偶都氣到說真話了嗎？！少拿你那根電磁長鼻往我臉上戳！"
        }
      ]
    },
    {
      id: "s5_cindy_vs_stepmother_rematch",
      label: "灰姑娘 vs 邪惡繼母（宿敵再戰）",
      unitA: "cinderella",
      unitB: "stepmother_boss",
      dialogue: [
        {
          speaker: "邪惡繼母・特蕾梅",
          faction: "enemy",
          side: "right",
          sprite: "stepmother_boss",
          text: "辛德瑞拉，竟敢帶著外人回來壞我好事？今天連這座地下格納庫我也一併查封！"
        },
        {
          speaker: "灰姑娘・辛德瑞拉",
          faction: "player",
          side: "left",
          sprite: "cinderella",
          text: "現在我已經有夥伴跟滿滿電力了！繼母，休想再欺負小紅帽跟外婆！"
        }
      ]
    },
    {
      id: "s5_sleep_vs_pillow",
      label: "睡美人 vs 夢魘枕頭兵",
      unitA: "sleepingbeauty",
      unitB: "pillow_golem",
      dialogue: [
        {
          speaker: "睡美人・奧蘿拉",
          faction: "player",
          side: "left",
          sprite: "sleepingbeauty",
          text: "黑魔女竟然連我城堡裡的枕頭守衛都派來欺負小紅帽的外婆，全部給我通通回去重洗枕頭套！"
        },
        {
          speaker: "黑魔女支援枕頭兵 A",
          faction: "enemy",
          side: "right",
          sprite: "pillow_golem",
          text: "嗚啊……公主清醒過來的氣勢好可怕……但我們領的是黑魔女的加班費啊……"
        }
      ]
    }
  ],

  // 第 8 話開場劇情（大野狼尚未露面，埋下伏兵陰謀！）
  prologueDialogue: [
    {
      scene: "📍 黑森林・外婆家門口（十萬火急折返！）",
      clearPortraits: true,
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "外婆！我們回來了——可惡，院子裡全都是繼母的發條騎士跟野狼工程兵！"
    },
    {
      speaker: "邪惡繼母・特蕾梅",
      faction: "enemy",
      side: "right",
      sprite: "stepmother_boss",
      text: "哎呀呀，比預料中還早趕回來呢。不過很可惜，你們外婆剛剛已經被黑魔女小姐『禮貌地』請去黑童話帝國總部作客囉！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "可惡，邪惡繼母你把外婆藏去哪了？！奇怪……明明到處都是野狼砲兵，大野狼怎麼不見人影？"
    },
    {
      speaker: "邪惡繼母・特蕾梅",
      faction: "enemy",
      side: "right",
      sprite: "stepmother_boss",
      text: "呵呵，誰知道呢？說不定他正在某個你看不見的地方，準備一份大驚喜給你喔……全軍列陣，給我攔住他們！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "好卑鄙，打不過就綁架長輩！小紅帽別慌，最前面由我磚屋王來扛著！所有砲火衝我這副鋼筋裝甲來，大家跟我一起突破進去！"
    },
    {
      speaker: "睡美人・奧蘿拉",
      faction: "player",
      side: "left",
      sprite: "sleepingbeauty",
      text: "黑魔女竟然又跑去當主謀了……剛好把新仇舊恨一次算清，雙聯裝鬧鐘砲預備！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "第 8 話《沃爾夫的陰謀》開戰！突破繼母的聯軍防線，小心四周森林的異常動靜！"
    }
  ],

  // 第 8 話過關反轉演出：先找到外婆紙條 → 棋盤四周真實圍出一整圈帝國增援大軍 → 再播放被包圍撤退與二號機揭曉對話！
  victoryCutscene: {
    beforeEncircle: [
      {
        scene: "📍 外婆家小木屋（暫時擊退先遣聯軍後）",
        clearPortraits: true,
        speaker: "皮諾丘",
        faction: "player",
        side: "left",
        sprite: "pinocchio",
        text: "呼……總算把眼前這批敵軍清光了！欸大家快看，外婆家餐桌的紅豆罐底下壓著一張急忙塞進去的紙條！"
      }
    ],
    // 順時針繞著 15×15 棋盤最外圍一整圈出現的 24 台帝國包圍大軍（真實渲染在盤面上！）
    encircleUnits: [
      // 上緣（北側封鎖線，黑魔女坐鎮中央）
      { id: "u5_enc_01", templateId: "witch_subboss",   x: 7,  y: 0,  customName: "黑魔女・梅菲絲（主力指揮）", overrides: { isBoss: true, bossTier: "main", level: 7 } },
      { id: "u5_enc_02", templateId: "pillow_golem",    x: 9,  y: 0,  customName: "帝國包圍枕頭兵" },
      { id: "u5_enc_03", templateId: "clock_knight",    x: 11, y: 0,  customName: "帝國親衛發條兵" },
      { id: "u5_enc_04", templateId: "wolf_demolisher", x: 13, y: 0,  customName: "帝國重裝砲擊狼" },
      { id: "u5_enc_05", templateId: "wolf_grunt",      x: 14, y: 0,  customName: "帝國量產狼部隊" },
      // 右緣（東側封鎖線）
      { id: "u5_enc_06", templateId: "clock_knight",    x: 14, y: 2,  customName: "帝國親衛發條兵" },
      { id: "u5_enc_07", templateId: "pillow_golem",    x: 14, y: 5,  customName: "帝國包圍枕頭兵" },
      { id: "u5_enc_08", templateId: "wolf_demolisher", x: 14, y: 8,  customName: "帝國重裝砲擊狼" },
      { id: "u5_enc_09", templateId: "wolf_grunt",      x: 14, y: 11, customName: "帝國量產狼部隊" },
      { id: "u5_enc_10", templateId: "clock_knight",    x: 14, y: 14, customName: "帝國親衛發條兵" },
      // 下緣（南側封鎖線）
      { id: "u5_enc_11", templateId: "pillow_golem",    x: 12, y: 14, customName: "帝國包圍枕頭兵" },
      { id: "u5_enc_12", templateId: "wolf_demolisher", x: 10, y: 14, customName: "帝國重裝砲擊狼" },
      { id: "u5_enc_13", templateId: "wolf_grunt",      x: 8,  y: 14, customName: "帝國量產狼部隊" },
      { id: "u5_enc_14", templateId: "clock_knight",    x: 6,  y: 14, customName: "帝國親衛發條兵" },
      { id: "u5_enc_15", templateId: "pillow_golem",    x: 4,  y: 14, customName: "帝國包圍枕頭兵" },
      { id: "u5_enc_16", templateId: "wolf_demolisher", x: 2,  y: 14, customName: "帝國重裝砲擊狼" },
      { id: "u5_enc_17", templateId: "wolf_grunt",      x: 0,  y: 14, customName: "帝國量產狼部隊" },
      // 左緣（西側封鎖線，徹底合圍！）
      { id: "u5_enc_18", templateId: "clock_knight",    x: 0,  y: 11, customName: "帝國親衛發條兵" },
      { id: "u5_enc_19", templateId: "pillow_golem",    x: 0,  y: 8,  customName: "帝國包圍枕頭兵" },
      { id: "u5_enc_20", templateId: "wolf_demolisher", x: 0,  y: 5,  customName: "帝國重裝砲擊狼" },
      { id: "u5_enc_21", templateId: "wolf_grunt",      x: 0,  y: 2,  customName: "帝國量產狼部隊" },
      { id: "u5_enc_22", templateId: "clock_knight",    x: 0,  y: 0,  customName: "帝國親衛發條兵" },
      { id: "u5_enc_23", templateId: "wolf_demolisher", x: 2,  y: 0,  customName: "帝國重裝砲擊狼" },
      { id: "u5_enc_24", templateId: "pillow_golem",    x: 5,  y: 0,  customName: "帝國包圍枕頭兵" }
    ]
  },

  // 帝國大軍包圍完成後接續播放的對話（此時後方棋盤四周已密密麻麻圍滿敵軍！）
  victoryDialogue: [
    {
      scene: "🚨 緊急警報！黑童話帝國主力大軍合圍外婆家！",
      clearPortraits: true,
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "（嗶——嗶——嗶——！！四周雷達瞬間被密密麻麻的紅點填滿，黑童話帝國主力大軍從黑森林四面八方湧出，將整個外婆家團團包圍！）"
    },
    {
      speaker: "黑魔女・梅菲絲",
      faction: "enemy",
      side: "right",
      sprite: "witch_subboss",
      text: "（高空廣播）呵呵呵，以為打退先遣隊就贏了嗎？外婆已經在我們手裡，帝國主力大軍已經把四周團團圍死——今天就是格林義勇隊的末日！"
    },
    {
      speaker: "灰姑娘・辛德瑞拉",
      faction: "player",
      side: "left",
      sprite: "cinderella",
      text: "糟了！敵人數量是我們的十倍以上，而且小紅帽還受著傷、一號機也徹底報廢了……硬拚下去我們會全軍覆沒！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "（忍著手臂劇痛，冷靜下令）……可惡，這是我們第一次徹底吃鱉！大家別硬撐，收好外婆的紙條，立刻從地下格納庫的緊急逃生隧道全員撤退！"
    },
    {
      scene: "📍 地下緊急撤退隧道（驚險脫離包圍網後）",
      clearPortraits: true,
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "呼、呼……總算甩開帝國主力了，但外婆家跟地下格納庫都暫時淪陷了啊……小紅帽，你的傷還好嗎？"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "只是皮外傷跟扭傷，休息幾天就能開機甲……但紅帽一號機已經徹底燒毀，連反應爐都碎了……咦？外婆塞在紅豆罐底下的進貨單背面，居然有她的親筆留言！"
    },
    {
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "（沾著紅豆湯漬的紙條背面寫著：『乖孫女，外婆被那群沒禮貌的傢伙請去作客了，別慌！去西邊老磨坊底下的《奶奶紅豆湯實驗室》，把 2 號紅豆壓力鍋推開——裡面藏著外婆留下的秘密武器，也許能幫上妳的忙！』）"
    },
    {
      speaker: "睡美人・奧蘿拉",
      faction: "player",
      side: "left",
      sprite: "sleepingbeauty",
      text: "紅豆湯實驗室的壓力鍋底下藏著秘密武器……外婆平常到底都在那裡研究什麼啊？！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "一定是外婆前陣子偷偷在測試的新機體——【紅帽二號機】！一號機雖然大破了，但我還可以駕駛格納庫備用的【紅帽緊急指揮艇】跟大家一起行動，接下來突圍去實驗室就拜託各位掩護我了！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 8 CLEAR！【紅帽一號機 RED-01】已大破，小紅帽暫時改搭高機動的【紅帽緊急指揮艇 RED-CMD】！整備後進入第 9 話！"
    }
  ],

  // 二周目以上專屬戰後劇情（小紅帽仍被大破，但外婆揭示黑核背後另有「寒冬幻火真兇」的伏筆；三周目起外婆更親自駕駛武神機固定於本關永久加入！）
  ngPlusVictoryDialogue: [
    {
      scene: "🚨 緊急警報！黑童話帝國主力大軍合圍外婆家！（二周目真結局分支伏筆）",
      clearPortraits: true,
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "（嗶——嗶——嗶——！！黑童話帝國主力從四周合圍，但就在濃煙散去之際，眾人赫然察覺空氣中飄落著詭異的雪花與淡淡的硫磺火柴氣味……）"
    },
    {
      speaker: "神秘老奶奶（外婆）",
      faction: "player",
      side: "left",
      sprite: "grandma_ally",
      text: "（加密無線電切入！）乖孫女、還有孩子們，聽好了！別硬拚，立刻從地下隧道撤退！外婆沒事，但這回的事情沒那麼單純！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "外婆？！妳不是被黑魔女抓走了嗎？怎麼會——而且剛才大野狼開砲那一瞬間，我好像看見了火柴燃燒的幻影……！"
    },
    {
      speaker: "神秘老奶奶（外婆）",
      faction: "player",
      side: "left",
      sprite: "grandma_ally",
      text: "沒錯！大野狼跟帝國高層的狂暴背後，藏著一股讓人沉溺於執念與幻覺的『寒冬幻火』！外婆正在循著那股火柴餘燼的氣息，親自去揪出幕後真兇！"
    },
    {
      speaker: "神秘老奶奶（外婆）",
      faction: "player",
      side: "left",
      sprite: "grandma_ally",
      text: "一號機壞了別難過，去老磨坊底下的《奶奶紅豆湯實驗室》開出【紅帽二號機】！接下來分兵時記得走上次沒去過的另一條路線，把童話大陸所有角落的真相都拼起來！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "原來如此……這場戰爭背後還有真正的黑手在操縱幻覺！走吧小紅帽，我們先撤退，去開出二號機把幕後真兇找出來！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "🕯️【二周目真結局伏筆啟動】外婆揭示了『寒冬幻火真兇』的線索！小紅帽暫時改搭【紅帽緊急指揮艇 RED-CMD】，整備後進入第 9 話！"
    }
  ],

  // 三周目以上（已通關真結局）專屬：外婆固定於本關現身掩護並永久加入格納庫！
  thirdRunGrandmaDialogue: [
    {
      scene: "🥣 三周目傳說回歸！外婆親駕【紅豆湯武神・百年大鍋皇】強勢現身！！",
      clearPortraits: true,
      speaker: "外婆・格林老奶奶",
      faction: "player",
      side: "left",
      sprite: "grandma_ally",
      text: "哈哈哈哈！乖孫女，外婆這次可不躲在暗處寫紙條啦！這場撤退戰就由外婆的【百年大鍋皇】親自替你們殿後開路——從今天起，外婆直接歸隊跟大家並肩打到最後！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "太好啦外婆！！有妳這台傳說武神在，就算再面對幻覺真兇我們也絕不會輸！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "👑【三周目專屬加入】外婆・格林老奶奶（紅豆湯武神・百年大鍋皇）已正式永久加入格納庫，後續關卡可自由編隊出擊！"
    }
  ]
};

window.SFTW.Stages[8] = window.SFTW.Stage8;
