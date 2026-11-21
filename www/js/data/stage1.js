/**
 * 第一話關卡設定與搞笑劇本資料
 * 地圖代碼：P=平地, R=泥土小路, F=森林(防禦/迴避+10%), X=巨石(不可通行), H=外婆的小木屋(地標)
 */
window.SFTW = window.SFTW || {};

window.SFTW.Terrains = {
  P: { id: "plain",    icon: "🌿", name: "草地",     moveCost: 1,  defBonus: 0,  evaBonus: 0,  passable: true,  desc: "開闊平坦的草地，無特殊加成。" },
  R: { id: "road",     icon: "🛤️", name: "森林小路", moveCost: 1,  defBonus: 0,  evaBonus: 0,  passable: true,  desc: "適合高速推進的道路地形。" },
  F: { id: "forest",   icon: "🌲", name: "黑森林",   moveCost: 2,  defBonus: 15, evaBonus: 12, passable: true,  desc: "茂密樹林可有效掩護機體，但移動需消耗 2 格。" },
  B: { id: "fortress", icon: "🧱", name: "磚造堡壘", moveCost: 1,  defBonus: 25, evaBonus: 10, passable: true,  desc: "三弟親手砌成的鋼筋磚造防禦陣地，提供極高防禦加成！" },
  X: { id: "rock",     icon: "🪨", name: "巨岩障礙", moveCost: 99, defBonus: 0,  evaBonus: 0,  passable: false, desc: "無法通行的巨大障礙物。" },
  H: { id: "house",    icon: "🏠", name: "外婆的家", moveCost: 1,  defBonus: 20, evaBonus: 15, passable: true,  desc: "外婆溫暖的小木屋據點，可進入停駐並提供防禦與迴避加成！" }
};

window.SFTW.Stage1 = {
  id: 1,
  title: "第 1 話：森林裡的紅衣死神，外賣絕不遲到！",
  shortTitle: "第 1 話：森林裡的紅衣死神",
  objectiveText: "勝利條件：全滅敵軍（敗北：小紅帽被擊墜）",
  skipSortiePicker: true,
  width: 15,
  height: 15,
  // 15 × 15 大型戰術棋盤
  map: [
    ["F","F","F","P","P","P","P","F","F","P","P","P","P","F","F"],
    ["F","F","P","P","F","P","P","P","P","P","R","R","R","H","F"],
    ["F","P","P","P","P","P","F","P","P","P","R","P","P","P","F"],
    ["P","P","F","P","P","X","P","P","F","P","R","P","F","P","P"],
    ["P","P","P","P","P","P","P","P","P","R","R","P","P","P","P"],
    ["P","F","P","P","F","P","P","X","P","R","P","P","F","P","P"],
    ["P","P","P","P","P","P","R","R","R","R","P","P","P","P","F"],
    ["P","P","F","P","P","P","R","P","P","P","P","F","P","P","F"],
    ["P","P","P","P","X","P","R","P","F","P","P","P","P","P","P"],
    ["P","F","P","P","P","R","R","P","P","P","X","P","F","P","P"],
    ["P","P","P","F","P","R","P","P","P","P","P","P","P","P","P"],
    ["P","P","R","R","R","R","P","F","P","P","P","F","P","P","F"],
    ["P","P","R","P","P","P","P","P","P","F","P","P","P","F","F"],
    ["F","P","R","P","F","P","P","P","P","P","P","P","F","F","F"],
    ["F","F","P","P","P","F","P","P","P","P","F","F","F","F","F"]
  ],

  initialUnits: [
    { id: "u_redhood",   templateId: "redhood",    x: 2,  y: 12 },
    { id: "u_wolf_a",    templateId: "wolf_grunt", x: 7,  y: 10, customName: "餓狼雜兵 A" },
    { id: "u_wolf_b",    templateId: "wolf_grunt", x: 9,  y: 7,  customName: "餓狼雜兵 B" },
    { id: "u_wolf_c",    templateId: "wolf_grunt", x: 10, y: 10, customName: "餓狼雜兵 C" },
    { id: "u_wolf_boss", templateId: "wolf_boss",  x: 11, y: 3 }
  ],

  // 第 2 回合我方階段開始增援
  reinforcements: [
    {
      id: "s1_reinf_pinocchio",
      trigger: "playerPhaseStart",
      turn: 2,
      unit: { id: "u_pinocchio", templateId: "pinocchio", x: 1, y: 13 },
      dialogue: [
        {
          speaker: "皮諾丘",
          side: "left",
          sprite: "pinocchio",
          text: "住手！大野狼！你這種欺負弱小的行為，我『全大陸最誠實的男人・皮諾丘』絕對不能坐視不管！"
        },
        {
          speaker: "旁白",
          side: "none",
          text: "（卡擦——！誠實木偶號的機甲鼻子突然往前伸長了兩公尺）"
        },
        {
          speaker: "小紅帽",
          side: "left",
          sprite: "redhood",
          text: "……等等，你剛講完鼻子就變長了耶？"
        },
        {
          speaker: "皮諾丘",
          side: "left",
          sprite: "pinocchio",
          text: "咳！這是最新型『伸縮式電磁穿刺鼻』！絕對不是因為我為了躲債才跑進森林的！（卡擦——又變長了）"
        },
        {
          speaker: "大野狼・沃爾夫",
          side: "right",
          sprite: "wolf_boss",
          text: "哪來的長鼻怪咖，順便一起拆了當柴燒！"
        },
        {
          speaker: "系統提示",
          side: "none",
          text: "我方增援【皮諾丘／誠實木偶號】加入戰線！除了【加速】【必中】外，移動到受傷隊友相鄰 1 格還能使用【🔧 修理隊友】回血喔！"
        }
      ]
    }
  ],

  // 死對頭／特定角色首次交戰專屬對話（每組於本關卡觸發一次）
  battleDialogues: [
    {
      id: "s1_red_vs_wolf",
      label: "小紅帽 vs 大野狼・沃爾夫",
      unitA: "redhood",
      unitB: "wolf_boss",
      dialogue: [
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "哼，終於面對面了嗎，紅斗篷！別以為開著古董機就能保住那鍋頂級糖分燃料！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "大野狼，照原本童話劇本你不是應該假扮外婆躺床上嗎？怎麼直接開機甲來搶外賣啊！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "假扮外婆太花時間還會被獵人開膛！用重工業正面碾壓才是新時代反派的浪漫！"
        },
        {
          speaker: "小紅帽",
          faction: "player",
          side: "left",
          sprite: "redhood",
          text: "浪漫個頭啦！外婆說紅豆湯冷掉就不發這個月零用錢，今天我一定要把你當柴劈！"
        }
      ]
    },
    {
      id: "s1_pinocchio_vs_wolf",
      label: "皮諾丘 vs 大野狼・沃爾夫",
      unitA: "pinocchio",
      unitB: "wolf_boss",
      dialogue: [
        {
          speaker: "皮諾丘",
          faction: "player",
          side: "left",
          sprite: "pinocchio",
          text: "大野狼，面對我這台全大陸最強機甲，我發誓我完全沒有在發抖喔！"
        },
        {
          speaker: "大野狼・沃爾夫",
          faction: "enemy",
          side: "right",
          sprite: "wolf_boss",
          text: "……你的鼻子剛剛又伸長一公尺，都快戳進我駕駛艙的雨刷了啊喂！"
        }
      ]
    }
  ],

  // 序章戰前對話（外婆家廚房起承轉合 → 黑森林小徑遇敵）
  prologueDialogue: [
    {
      scene: "📍 童話機工曆 3026 年・週六早晨｜小紅帽家的廚房",
      clearPortraits: true,
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "這原本是一片和平的童話大陸——直到天上落下《現代重工業手冊》，反派們集體覺醒造機甲，正式成立「黑童話帝國」。"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "媽～我剛叫外送想把這鍋『特濃紅豆湯』送去給外婆，結果外送平台說黑森林列為戰區，運費要收八千塊還沒人接單啦！"
    },
    {
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "（媽媽嘆了口氣，把一把寫著『RED-01』的生鏽機甲鑰匙丟進小紅帽手裡：『去穀倉把你外婆年輕時送貨開的那台開出去吧，記得保溫。』）"
    },
    {
      scene: "📍 十分鐘後｜黑森林外圍小徑",
      clearPortraits: true,
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "沒想到外婆年輕時竟然是開機甲送外賣的……話說這台『紅帽一號機』跑起來還挺順的嘛！咦？雷達怎麼突然狂響？"
    },
    {
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "桀桀桀！總算等到你了！小丫頭，我收到情報說你籃子裡裝著一鍋『超高熱量紅豆湯』！"
    },
    {
      speaker: "餓狼雜兵 A",
      faction: "enemy",
      side: "right",
      sprite: "wolf_grunt",
      text: "老大，這年頭不照童話劇本直接吃小紅帽了嗎？"
    },
    {
      speaker: "大野狼・沃爾夫",
      faction: "enemy",
      side: "right",
      sprite: "wolf_boss",
      text: "吃個頭啦！現在是重工業時代！把那鍋高糖紅豆湯倒進我的『餓狼改』反應爐，出力直接翻三倍！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "……我看了一下導航，再被你們擋路三分鐘，紅豆湯就要涼了。紅豆湯涼掉外婆會扣我零用錢——扣我零用錢的人，一律就地拆機！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "《紅帽一號機 RED-01》啟動！點擊小紅帽即可【移動】、【精神力】、【查看】；敵人進入武器射程即出現【攻擊】選項！"
    }
  ],

  // BOSS 擊墜當下立即觸發的對話
  unitDefeatDialogues: {
    wolf_boss: [
      {
        speaker: "大野狼・沃爾夫",
        faction: "enemy",
        side: "right",
        sprite: "wolf_boss",
        text: "可惡……區區一個外賣小妹，裝甲怎麼這麼硬……！你給我記住，我們黑童話帝國可不只這點本事！"
      },
      {
        speaker: "旁白",
        faction: "neutral",
        side: "none",
        text: "（大野狼的機甲冒出滾滾黑煙，彈射出逃生艙往東邊工地方向飛走了！）"
      }
    ]
  },

  // 過關劇情（與皮諾丘閒聊 → 順利送湯進外婆地下格納庫 → 接到三隻小豬危機情報，自然銜接整備階段與第 2 話！）
  victoryDialogue: [
    {
      scene: "📍 黑森林小徑（戰鬥結束後）",
      clearPortraits: true,
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "呼——測了一下保溫瓶溫度還有 88 度，零用錢保住了！對了，剛剛謝啦皮諾丘，你怎麼剛好開著機甲路過森林？"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "哈哈，其實我是為了守護格林大陸的愛與和平才特地前來巡邏的——（卡擦！鼻子又伸長半公尺）……好啦我承認，我是怕債主上門才溜出來順便找打工的。"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "誠實一點不是很好嗎！既然你在找打工，那乾脆跟我們一起組隊賺擊墜獎金吧，我外婆家地下室還有整套機甲維修格納庫可以借用喔！"
    },
    {
      scene: "📍 稍後｜外婆家地下機甲格納庫",
      clearPortraits: true,
      speaker: "旁白",
      faction: "neutral",
      side: "none",
      text: "兩人將紅豆湯平安送達後，正準備在格納庫整修機體，無線電突然截獲大野狼逃生艙的加密通話……"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "欸小紅帽你快聽！大野狼剛跟銀行借錢改裝了超大鼓風機，說要殺去『三隻小豬』的建築工地拆房子出氣耶！"
    },
    {
      speaker: "小紅帽",
      faction: "player",
      side: "left",
      sprite: "redhood",
      text: "什麼？！豬大哥的草屋機跟豬二哥的木屋機根本還沒買保險啊，豬三弟一個人扛得住嗎？！"
    },
    {
      speaker: "皮諾丘",
      faction: "player",
      side: "left",
      sprite: "pinocchio",
      text: "事不宜遲！我們先利用剛賺到的獎金在格納庫**改造強化機體與武器**，整備完立刻出發去支援豬三弟！"
    },
    {
      speaker: "系統提示",
      faction: "neutral",
      side: "none",
      text: "STAGE 1 CLEAR！進入整備階段強化機體後，即可出擊第 2 話《違章建築保衛戰》！"
    }
  ]
};
