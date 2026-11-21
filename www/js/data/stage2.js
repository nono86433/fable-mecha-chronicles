/**
 * 第二話關卡設定與搞笑劇本：《違章建築保衛戰！鋼筋水泥魔神出擊！》
 */
window.SFTW = window.SFTW || {};

window.SFTW.Stage2 = {
  id: 2,
  title: "第 2 話：違章建築保衛戰！鋼筋水泥魔神出擊！",
  shortTitle: "第 2 話：違章建築保衛戰",
  objectiveText: "勝利條件：全滅敵軍（敗北：小紅帽或豬三弟被擊墜）",
  width: 15,
  height: 15,
  unlockOnStart: ["brickpig"],
  // 15 × 15 工地地形（含 B=磚造堡壘）
  map: [
    ["F","F","P","P","P","P","R","R","P","P","P","F","F","F","F"],
    ["F","P","P","F","P","P","R","P","P","P","P","P","P","F","F"],
    ["P","P","P","P","P","P","R","P","F","P","P","P","P","P","F"],
    ["P","P","R","R","R","R","R","X","P","P","B","P","P","P","P"],
    ["P","P","R","P","P","F","P","P","P","R","R","B","P","P","P"],
    ["P","P","R","P","P","P","P","P","R","R","P","P","P","F","P"],
    ["P","F","R","P","X","P","P","P","R","B","B","P","P","P","P"],
    ["P","P","R","P","P","P","P","R","R","B","P","R","R","P","P"],
    ["P","P","R","R","R","R","R","R","P","B","P","P","R","P","P"],
    ["P","P","P","P","F","P","P","P","P","P","P","P","R","P","F"],
    ["P","F","P","P","P","P","X","P","P","F","P","B","P","P","F"],
    ["P","P","R","R","R","P","P","P","P","P","P","P","P","F","F"],
    ["F","P","R","P","P","P","F","P","P","P","P","P","F","F","F"],
    ["F","P","P","P","F","P","P","P","P","F","P","P","P","F","F"],
    ["F","F","P","P","P","P","P","F","P","P","P","F","F","F","F"]
  ],

  initialUnits: [
    { id: "u2_redhood",   templateId: "redhood",         x: 2,  y: 12 },
    { id: "u2_pinocchio", templateId: "pinocchio",       x: 1,  y: 13 },
    { id: "u2_brickpig",  templateId: "brickpig",        x: 9,  y: 7  },
    { id: "u2_wolf_1",    templateId: "wolf_grunt",      x: 6,  y: 9,  customName: "餓狼拆屋兵 A" },
    { id: "u2_wolf_2",    templateId: "wolf_grunt",      x: 8,  y: 11, customName: "餓狼拆屋兵 B" },
    { id: "u2_demo_1",    templateId: "wolf_demolisher", x: 10, y: 4,  customName: "餓狼工程砲兵" },
    { id: "u2_boss",      templateId: "wolf_boss_s2",    x: 12, y: 2  }
  ],

  // 第 3 回合【敵方階段開始】增援！（符合機戰敵軍增援時機規範）
  reinforcements: [
    {
      id: "s2_reinf_enemy_t3",
      trigger: "enemyPhaseStart",
      turn: 3,
      faction: "enemy",
      units: [
        { id: "u2_reinf_1", templateId: "wolf_grunt",      x: 6, y: 0, customName: "加班餓狼兵 A" },
        { id: "u2_reinf_2", templateId: "wolf_demolisher", x: 7, y: 0, customName: "加班砲擊狼 B" }
      ],
      dialogue: [
        {
          speaker: "加班餓狼兵 A",
          faction: "enemy",
          side: "right",
          sprite: "wolf_grunt",
          text: "老大！聽說今天拆違建加班費雙倍，我們趁敵軍回合從北邊工地衝進來支援啦！"
        },
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "哼，多叫幾隻來也沒用！我這台磚屋王的裝甲可是經過國家級結構技師認證的！"
        },
        {
          speaker: "皮諾丘",
          faction: "player",
          side: "left",
          sprite: "pinocchio",
          text: "（小聲）可是你剛剛不是才說這棟還沒拿到使用執照……（卡擦！鼻子突然縮回去了）"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "連皮諾丘講完都沒變長，代表是真的違建啊！算了，先把這群野狼打飛再補申請！"
        }
      ]
    }
  ],

  // 死對頭首次交戰專屬對話
  battleDialogues: [
    {
      id: "s2_brick_vs_wolf",
      label: "豬三弟 vs 大野狼・沃爾夫",
      unitA: "brickpig",
      unitB: "wolf_boss_s2",
      dialogue: [
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "大野狼！你把我大哥的草屋跟二哥的木屋吹成一堆廢料就算了，竟敢還想拆我辛辛苦苦蓋的鋼筋磚屋！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "哼！那兩棟本來就是偷工減料的豆腐渣工程！看我這台分期三十六期買來的『十七級颱風吹氣砲』連你一起吹上天！"
        },
        {
          speaker: "豬三弟・布里克",
          faction: "player",
          side: "left",
          sprite: "brickpig",
          text: "少囉嗦！今天我就讓你用臉親自檢驗一下什麼叫國家標準耐震水泥！"
        }
      ]
    },
    {
      id: "s2_red_vs_wolf",
      label: "小紅帽 vs 大野狼・沃爾夫",
      unitA: "redhood",
      unitB: "wolf_boss_s2",
      dialogue: [
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "又是你這送外賣的丫頭！剛拆完我的狼機，現在連我拆違建也要來管嗎？！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "沒辦法嘛，你欠修理的速度實在太快了，順路再幫你做一次免費報廢處理！"
        }
      ]
    }
  ],

  // 戰前劇情（已修正輩分稱呼：豬大哥稱老二為「二弟」、大野狼稱「你二弟」）
  prologueDialogue: [
    {
      scene: "📍 十分鐘前｜三隻小豬聯合建築工地",
      clearPortraits: true,
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "就在小紅帽與皮諾丘還在格納庫整備時，滿肚子怨氣的大野狼已經率先殺到了三隻小豬的工地……"
    },
    {
      speaker: "豬大哥・斯特羅",
      faction: "player",
      side: "left",
      sprite: "strawpig",
      text: "大野狼別囂張！我這台『草屋機』採用超輕量化天然稻草裝甲，節能減碳又省油，二弟你也出來撐場面啊！"
    },
    {
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "哈哈哈哈！省油？那順便連你二弟那台木頭合板機一起省了吧！『十七級颱風吹氣砲』——吹呀！！"
    },
    {
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "（轟隆隆隆——！！一陣狂風掃過，草屋機與木屋機瞬間變成漫天飛舞的稻草與木屑！）"
    },
    {
      speaker: "豬大哥・斯特羅",
      faction: "player",
      side: "left",
      sprite: "strawpig",
      text: "嗚哇哇！我連頭期款都還沒繳清啊！三弟先靠你撐著，我先帶二弟去外面『借錢重建』——！（轉頭拔腿就跑）"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "喂大哥等等！千萬別亂簽路邊那些『零利率免保人』的貸款傳單啊——唉，一溜煙就跑不見人影了……"
    },
    {
      scene: "📍 現在｜三隻小豬工地・磚造堡壘防線",
      clearPortraits: true,
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "算了！想拆倒我這台合法耐震的『鋼筋水泥魔神・磚屋王』，沒那麼容易！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "豬三弟！我們照無線電情報趕來支援你了！……咦？現場怎麼只剩滿地稻草跟木板？"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "哇，豬大哥跟豬二哥的房子已經光速變成裝潢廢棄物了耶！不過三弟你旁邊那幾塊【磚造堡壘】看起來超硬的！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "謝啦各位！站上【磚造堡壘】防禦直接 +25%、迴避 +10%，搭配我的精神力【鐵壁】，一起把大野狼轟出去吧！"
    },
    {
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "又是紅斗篷跟長鼻子！全軍進攻，今天一定要把這個工地連磚頭一起夷為平地！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "【豬三弟／磚屋王】加入我方戰線！善用磚造堡壘地形與【鐵壁】精神力迎戰強敵！"
    }
  ],

  // BOSS 擊墜當下立即觸發的對話！
  unitDefeatDialogues: {
    wolf_boss_s2: [
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "不可能……我分期付款才繳第一期，鼓風機又報廢了！！你們給我等著！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（大野狼再次彈射逃生艙，一路冒著紫煙飛向皇宮方向！）"
      }
    ]
  },

  // 第 2 話過關劇情：豬三弟為了主動打擊黑童話帝國並找回大哥，正式接受邀請加入（不再是談福利套路）
  victoryDialogue: [
    {
      scene: "📍 三隻小豬建築工地（戰鬥結束後）",
      clearPortraits: true,
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "呼——總算把磚屋守住了！這次真的多虧你們趕來支援，不然光靠我一個人在這邊硬扛，工地早晚還是會被拆光。"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "大野狼臨走前那個語氣，黑童話帝國絕對不會善罷甘休。光是被動守在家門口，他們只會一直派更強的機甲過來喔。"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "你說得對……而且我最放不下心的，是剛才慌慌張張跑去外面『借錢重建』的大哥。他那種看到路邊貸款傳單就會腦衝簽名的個性，八成會落到黑童話帝國手裡！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "我們本來就打算順著線索去查黑童話帝國的陰謀，既然目標完全一樣，不如一起行動吧？"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "沒錯！豬三弟，要不要加入我們一起對抗黑童話帝國？主動出擊打垮他們，既能保住你的工地，也能把你大哥從陷阱裡揪回來！"
    },
    {
      speaker: "豬三弟・布里克",
      faction: "player",
      side: "left",
      sprite: "brickpig",
      text: "……說得好！與其傻傻等他們下次開更大的拆屋機上門，不如我主動把這群黑心反派通通敲扁！算我一份，鋼筋水泥魔神・磚屋王正式加入小隊！"
    },
    {
      scene: "📍 格納庫緊急通訊響起！",
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "說曹操曹操到！無線電剛接到『灰姑娘』發來的十萬火急求救訊號，而且她傳來的現場雷達畫面裡……竟然出現一台黃色稻草機甲耶！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "求救訊息寫著：『南瓜機午夜十二點就要斷電了，邪惡繼母帶著討債部隊跟奇怪的豬大哥來查封，救命！』——快回格納庫整備，立刻趕去皇宮廣場！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 2 CLEAR！【豬三弟・布里克／磚屋王】正式加入整備格納庫，整備完即可出擊第 3 話！"
    }
  ]
};

window.SFTW.Stages = {
  1: window.SFTW.Stage1,
  2: window.SFTW.Stage2
};
