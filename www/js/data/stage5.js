/**
 * 第五話：《覺醒的百獸咆哮！黃磚大道總攻防》（綠野仙蹤篇 III — 膽小獅主線）
 * - 強制出擊：小紅帽、稻草人、錫鐵人、膽小獅（勇氣獅王機 LION-BRAVE）
 * - 劇情：膽小獅原本嚇到不敢上前線，眼見稻草人與錫鐵人被雙 BOSS 包夾，終於突破恐懼覺醒「勇氣」大爆發！
 * - 綠野仙蹤三人組（智慧・感情・勇氣）正式大合流，並開啟完整多人「出擊機體選單」策略樂趣！
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage5 = {
  id: 5,
  title: "第 5 話：覺醒的百獸咆哮！黃磚大道總攻防",
  shortTitle: "第 5 話：黃磚大道・獅王之勇",
  objectiveText: "勝利條件：先擊破中場副指揮【黑魔女】奪回勇氣胸章，再擊潰覺醒總攻的大野狼與敵軍（敗北：小紅帽或膽小獅被擊墜）",
  allowRedhoodDefeat: false,
  width: 15,
  height: 15,
  maxDeploy: 4,
  forcedUnits: ["redhood", "scarecrow", "tinman"],
  stageGuestUnits: ["lion"],
  unlockOnStart: ["brickpig", "scarecrow", "tinman"],
  allySpawnSlots: [
    { x: 6, y: 10 }, { x: 7, y: 10 }, { x: 5, y: 10 }, { x: 8, y: 10 }, { x: 6, y: 11 }, { x: 7, y: 11 }
  ],
  map: [
    ["F","F","P","P","P","P","R","R","R","P","P","P","F","F","F"],
    ["F","P","P","B","P","P","R","P","R","P","B","P","P","F","F"],
    ["P","P","P","P","P","R","R","P","R","R","P","P","P","P","F"],
    ["P","B","P","P","R","R","P","B","P","R","R","P","P","B","P"],
    ["P","P","P","R","R","P","P","P","P","P","R","R","P","P","P"],
    ["P","F","R","R","P","P","X","P","X","P","P","R","R","F","P"],
    ["P","P","R","P","P","B","P","R","P","B","P","P","R","P","P"],
    ["P","P","R","P","P","P","R","R","R","P","P","P","R","P","P"],
    ["P","P","R","R","P","P","R","P","R","P","P","R","R","P","P"],
    ["P","F","P","R","R","R","R","P","R","R","R","R","P","F","P"],
    ["P","P","P","P","P","P","R","P","R","P","P","P","P","P","P"],
    ["P","P","R","R","R","R","R","P","R","R","P","B","P","F","F"],
    ["F","P","R","P","P","P","P","P","P","P","P","P","F","F","F"],
    ["F","P","P","P","F","P","P","P","P","F","P","F","F","F","F"],
    ["F","F","P","P","P","P","F","P","P","P","F","F","F","F","F"]
  ],

  initialUnits: [
    // 我方主力往前推進至中下防線 (y=10~11)，方便更快壓上擊破中場副指揮；膽小獅位於後方安全區 (3,13) 且無法移動
    { id: "u5_redhood",   templateId: "redhood",   x: 6, y: 10 },
    {
      id: "u5_lion",
      templateId: "lion",
      x: 3,
      y: 13,
      customName: "膽小獅・里昂（怯懦期）",
      overrides: {
        spriteId: "lion_coward",
        codexId: "lion_coward",
        mechName: "勇氣獅王機（熄火怯懦態）",
        initialDebuff: {
          id: "coward_no_badge",
          icon: "😨",
          label: "失去勇氣（無法移動・全能力 -50%）",
          multiplier: 0.5,
          immobilize: true,
          restoreSpriteId: "lion",
          restoreMechName: "勇氣獅王機 LION-BRAVE",
          restorePilotName: "膽小獅・里昂（覺醒）",
          desc: "勇氣胸章在副指揮【黑魔女】手上！奪回胸章前無法移動且全數值減半（可發動精神力【💨 必閃】【💚 毅力】自保）；擊破副指揮即可切換回勇氣覺醒立繪並回滿 HP！"
        }
      }
    },
    { id: "u5_tinman",    templateId: "tinman",    x: 7, y: 10 },
    { id: "u5_scarecrow", templateId: "scarecrow", x: 5, y: 10 },
    { id: "u5_pinocchio", templateId: "pinocchio", x: 6, y: 11 },
    { id: "u5_brickpig",  templateId: "brickpig",  x: 8, y: 10 },
    // 前線與中場先鋒敵軍（護衛中場副指揮黑魔女）
    { id: "u5_w1", templateId: "wolf_grunt",      x: 5,  y: 8,  customName: "黃磚伏擊狼兵 A", overrides: { level: 5, maxHp: 4400 } },
    { id: "u5_w2", templateId: "wolf_demolisher", x: 9,  y: 8,  customName: "黃磚重砲狼 B", overrides: { level: 5, maxHp: 4900 } },
    { id: "u5_c1", templateId: "clock_knight",    x: 5,  y: 6,  customName: "副官護衛發條兵 A", overrides: { level: 5, maxHp: 4600 } },
    { id: "u5_c2", templateId: "clock_knight",    x: 9,  y: 6,  customName: "副官護衛發條兵 B", overrides: { level: 5, maxHp: 4600 } },
    { id: "u5_p1", templateId: "pillow_golem",    x: 4,  y: 4,  customName: "鐵壁阻擊枕頭兵 A", overrides: { level: 5, maxHp: 5500 } },
    { id: "u5_p2", templateId: "pillow_golem",    x: 10, y: 4,  customName: "鐵壁阻擊枕頭兵 B", overrides: { level: 5, maxHp: 5500 } },
    // 副指揮（黑魔女・梅菲絲）：持有【勇氣胸章】，配置於地圖中段 (7, 6) 方便玩家優先集火突破！
    {
      id: "u5_subboss_witch",
      templateId: "witch_subboss",
      x: 7,
      y: 6,
      customName: "黑魔女・梅菲絲（持有勇氣胸章）",
      overrides: {
        isBoss: true,
        bossTier: "sub",
        level: 5,
        maxHp: 9400,
        armor: 138,
        bounty: 7200,
        role: "第 5 話副指揮・持有膽小獅的【勇氣胸章】"
      }
    },
    // 大 BOSS 大野狼 ＋ 身邊 2 隻狼形親衛機：在副指揮黑魔女被擊破前原地待命（holdPosition: true），增援後一起出動！
    {
      id: "u5_guard_wolf1",
      templateId: "wolf_demolisher",
      x: 6,
      y: 1,
      customName: "沃爾夫親衛砲狼 A",
      overrides: { level: 5, maxHp: 5200, holdPosition: true, role: "大野狼親衛隊（副官擊破前待命）" }
    },
    {
      id: "u5_mainboss_wolf",
      templateId: "wolf_boss_s2",
      x: 7,
      y: 1,
      customName: "大野狼・沃爾夫（黃磚總攻型）",
      overrides: {
        isBoss: true,
        bossTier: "main",
        level: 6,
        maxHp: 12200,
        armor: 152,
        bounty: 8800,
        holdPosition: true,
        role: "第 5 話大王・後方坐鎮指揮官（副官擊破後出擊）"
      }
    },
    {
      id: "u5_guard_wolf2",
      templateId: "wolf_grunt",
      x: 8,
      y: 1,
      customName: "沃爾夫親衛突擊狼 B",
      overrides: { level: 5, maxHp: 4600, holdPosition: true, role: "大野狼親衛隊（副官擊破前待命）" }
    }
  ],

  // 擊破副指揮黑魔女瞬間：歸還勇氣胸章→獅子解除紅字減半 DEBUFF 並直接回滿 HP！同時敵軍增援登場＋大野狼與 2 隻親衛狼解除待命全面總攻！
  reinforcements: [
    {
      id: "s5_witch_defeated_awakening",
      trigger: "onUnitDefeated",
      targetUnitId: "u5_subboss_witch",
      faction: "enemy",
      clearDebuffTemplateId: "lion",
      fullHealOnClearDebuff: true,
      releaseAllHoldEnemies: true,
      units: [
        { id: "u5_r1", templateId: "wolf_demolisher", x: 0,  y: 5, customName: "側翼包抄砲狼 A", overrides: { level: 5, maxHp: 4900 } },
        { id: "u5_r2", templateId: "clock_knight",    x: 14, y: 5, customName: "側翼包抄發條兵 B", overrides: { level: 5, maxHp: 4600 } },
        { id: "u5_r3", templateId: "wolf_grunt",      x: 7,  y: 0, customName: "北門衝鋒狼兵 C", overrides: { level: 5, maxHp: 4400 } }
      ],
      dialogue: [
        {
          speaker: "膽小獅・里昂",
          faction: "player",
          side: "left",
          sprite: "lion",
          text: "渾身上下都燃起來了！！小紅帽、稻草人、錫鐵人，接下來換我衝在最前面！！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "切，梅菲絲居然這麼快就失手把胸章掉回去了！沒辦法——兩翼伏兵立刻現身，親衛狼隊跟我親自上陣，把這群傢伙連同那隻獅子一起碾碎！"
        },
        {
          speaker: "稻草人・史凱爾",
          faction: "player",
          side: "left",
          sprite: "scarecrow",
          text: "敵方兩翼增援出現，後方待命的大野狼跟兩台親衛狼也一起壓過來了！里昂，現在就讓他們見識百獸之王真正的咆哮吧！"
        }
      ]
    }
  ],

  unitDefeatDialogues: {
    u5_subboss_witch: [
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "什麼？！這群傢伙竟然直接衝進中場把我打爆了……可惡，懷裡搶來的『勇氣胸章』被震飛出去了！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（閃耀金光的【勇氣胸章】從黑魔女機艙彈飛而出，劃過弧線精準嵌入膽小獅機甲的胸口！）"
      },
      {
        speaker: "膽小獅・里昂",
        faction: "player",
        side: "left",
        sprite: "lion",
        text: "（胸口胸章迸發璀璨金光，發抖的雙手瞬間緊握操縱桿！）這股滾燙的感覺回來了……我現在又充滿了勇氣！黑童話帝國軍團，見識百獸之王真正的實力吧！！"
      },
      {
        speaker: "黑魔女・梅菲絲",
        faction: "enemy",
        side: "right",
        sprite: "witch_subboss",
        text: "哼……少得意忘形了！我一倒下，大野狼跟增援部隊就會立刻傾巢而出，我看你們撐不撐得住！（化作翠綠閃光撤離）"
      }
    ],
    u5_mainboss_wolf: [
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "嗚啊啊！這群奧茲三人組加小紅帽根本是怪物小隊吧！快撤回總部請邪惡繼母跟帝國高層支援——對了，總部剛剛怎麼傳來一股超濃的紅豆湯香味？"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（大野狼一臉困惑地拉起煙幕撤離黃磚大道！）"
      }
    ]
  },

  battleDialogues: [
    {
      id: "s5_lion_vs_wolf",
      label: "膽小獅 vs 大野狼（百獸之王覺醒！）",
      unitA: "lion",
      unitB: "wolf_boss_s2",
      dialogue: [
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "哈哈哈，森林裡居然連獅子都怕我這隻大野狼！快乖乖把機甲鑰匙交出來！"
        },
        {
          speaker: "膽小獅・里昂",
          faction: "player",
          side: "left",
          sprite: "lion",
          text: "以前是我太怯懦了……但為了保護這群相信我的夥伴，今天我就讓你知道誰才是真正的百獸之王！烈焰獅爪，上啊！！"
        }
      ]
    },
    {
      id: "s5_oz_trio_vs_witch",
      label: "錫鐵人 vs 黑魔女",
      unitA: "tinman",
      unitB: "witch_subboss",
      dialogue: [
        {
          speaker: "錫鐵人・汀曼",
          faction: "player",
          side: "left",
          sprite: "tinman",
          text: "黑魔女，你拆散我們奧茲三人組的這筆帳，今天用我的紅心巨斧一次算清楚！"
        },
        {
          speaker: "黑魔女・梅菲絲",
          faction: "enemy",
          side: "right",
          sprite: "witch_subboss",
          text: "哼，區區一塊會走路的鐵板也敢對我大呼小叫！"
        }
      ]
    }
  ],

  prologueDialogue: [
    {
      scene: "📍 翡翠城外・黃磚大道中央廣場（奧茲遠征線 III）",
      clearPortraits: true,
      speaker: "膽小獅・里昂",
      faction: "player",
      side: "left",
      sprite: "lion_coward",
      text: "嗚嗚……稻草人、錫鐵人，對不起……我的【勇氣胸章】被副指揮黑魔女搶走了，我現在嚇到雙腳發軟，根本一步都動彈不得……"
    },
    {
      speaker: "黑魔女・梅菲絲",
      faction: "enemy",
      side: "right",
      sprite: "witch_subboss",
      text: "呵呵呵，大野狼指揮官就在後方帶著親衛狼隊坐鎮！這枚『勇氣胸章』就在我身上，有本事就衝進中場來搶啊！"
    },
    {
      speaker: "稻草人・史凱爾",
      faction: "player",
      side: "left",
      sprite: "scarecrow",
      text: "分析完畢！大野狼跟身邊兩台親衛狼在後方按兵不動，顯然打算先看黑魔女收拾我們——小紅帽，里昂現在嚇得動不了，我們趁現在集中火力先擊破中場的黑魔女，把勇氣胸章搶回來！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "好！里昂先生先在後方穩住，我們馬上衝上去幫你把勇氣胸章奪回來！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "綠野仙蹤最終章開戰！在擊破中場副指揮【黑魔女】奪回勇氣胸章前，【膽小獅】無法移動且處於紅字減半狀態（可善用精神力【💨 必閃】【💚 毅力】自保）！"
    }
  ],

  victoryDialogue: [
    {
      scene: "📍 黃磚大道（綠野仙蹤三人組完全覺醒！）",
      clearPortraits: true,
      speaker: "膽小獅・里昂",
      faction: "player",
      side: "left",
      sprite: "lion",
      text: "哈哈哈！謝謝你們幫我奪回勇氣胸章！現在我再也不會對黑童話帝國腿軟了！"
    },
    {
      speaker: "稻草人・史凱爾",
      faction: "player",
      side: "left",
      sprite: "scarecrow",
      text: "根據剛剛截獲的情報，黑童話帝國正在全大陸四處掠奪其他村莊，看來這場仗才剛開始而已……"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "史凱爾、汀曼、里昂——一路上跟你們並肩作戰真的超有默契！接下來對抗黑童話帝國還需要更多可靠的夥伴，你們願不願意正式加入我們的小隊，一起守護大家的童話大陸呢？"
    },
    {
      speaker: "錫鐵人・汀曼",
      faction: "player",
      side: "left",
      sprite: "tinman",
      text: "（露出溫暖微笑）這正是我們心裡想說的話。跟小紅帽和大家並肩作戰，是最正確的選擇！"
    },
    {
      speaker: "稻草人・史凱爾",
      faction: "player",
      side: "left",
      sprite: "scarecrow",
      text: "既然小紅帽正式邀請，我們奧茲三人組當然全力相挺！今後就一起把黑童話帝國徹底趕出大陸吧！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "太好了，這下我們的陣容越來越豪華啦！對了，剛剛通訊器收到皇宮鐘樓廣場發來的緊急求救訊號——"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "求救訊息寫著『灰姑娘的南瓜機午夜就要斷電，邪惡繼母帶著奇怪的【豬大哥】來查封』！什麼？！我大哥怎麼跑去幫繼母打工了？！快回格納庫整備，立刻趕去皇宮鐘樓！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 5 CLEAR！【膽小獅（勇氣獅王機）】加入！綠野仙蹤三人組正式合流，後續關卡可自由於出擊前編組挑選機體！"
    }
  ]
};

window.SFTW.Stages[5] = window.SFTW.Stage5;
