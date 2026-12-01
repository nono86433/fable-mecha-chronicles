/**
 * 原創 SVG 童話機甲立繪／棋盤圖示（全離線向量，打包 APK 無需外部圖庫）
 */
window.SFTW = window.SFTW || {};

window.SFTW.Sprites = {
  redhood: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- 紅斗篷推進披風 -->
      <path d="M18 38 L50 18 L82 38 L90 88 L50 78 L10 88 Z" fill="#991b1b" stroke="#fecaca" stroke-width="2.5"/>
      <!-- 機體裝甲軀幹 -->
      <rect x="30" y="46" width="40" height="32" rx="6" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.5"/>
      <rect x="38" y="52" width="24" height="12" rx="3" fill="#ef4444"/>
      <circle cx="50" cy="58" r="4" fill="#fde047"/>
      <!-- 紅帽機甲頭盔 -->
      <path d="M26 42 Q50 8 74 42 Z" fill="#dc2626" stroke="#fee2e2" stroke-width="2.5"/>
      <rect x="34" y="34" width="32" height="16" rx="5" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <!-- 裝甲護目鏡 -->
      <rect x="38" y="38" width="24" height="7" rx="2" fill="#0f172a"/>
      <rect x="41" y="40" width="7" height="3" fill="#38bdf8"/>
      <rect x="52" y="40" width="7" height="3" fill="#38bdf8"/>
      <!-- 伐木熱能斧 -->
      <line x1="80" y1="30" x2="80" y2="82" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <path d="M80 28 L95 34 L92 48 L80 44 Z" fill="#fb923c" stroke="#fef08a" stroke-width="2"/>
      <!-- 餐籃光束砲 -->
      <rect x="10" y="54" width="18" height="15" rx="3" fill="#d97706" stroke="#fde68a" stroke-width="2"/>
      <circle cx="19" cy="61" r="3" fill="#38bdf8"/>
    </svg>
  `,

  pinocchio: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- 機甲木紋身體 -->
      <rect x="28" y="46" width="44" height="36" rx="7" fill="#b45309" stroke="#fde68a" stroke-width="2.5"/>
      <rect x="36" y="54" width="28" height="18" rx="4" fill="#2563eb" stroke="#93c5fd" stroke-width="2"/>
      <circle cx="50" cy="63" r="4.5" fill="#fde047"/>
      <!-- 頭部 -->
      <rect x="30" y="24" width="36" height="24" rx="6" fill="#d97706" stroke="#fef3c7" stroke-width="2"/>
      <!-- 綠羽毛小帽 -->
      <path d="M24 26 L48 10 L70 26 Z" fill="#16a34a" stroke="#bbf7d0" stroke-width="2"/>
      <path d="M56 14 Q68 4 72 16" fill="none" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/>
      <!-- 雙眼 -->
      <rect x="36" y="31" width="8" height="6" rx="2" fill="#0f172a"/>
      <rect x="52" y="31" width="8" height="6" rx="2" fill="#0f172a"/>
      <circle cx="40" cy="34" r="2" fill="#38bdf8"/>
      <circle cx="56" cy="34" r="2" fill="#38bdf8"/>
      <!-- 發光伸縮電磁長鼻！ -->
      <rect x="54" y="38" width="40" height="7" rx="3.5" fill="#fbbf24" stroke="#fef08a" stroke-width="2"/>
      <circle cx="92" cy="41.5" r="3.5" fill="#38bdf8"/>
    </svg>
  `,

  wolf_grunt: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- 狼耳裝甲 -->
      <polygon points="24,34 30,10 42,28" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
      <polygon points="76,34 70,10 58,28" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
      <!-- 量產機身體 -->
      <rect x="26" y="48" width="48" height="34" rx="8" fill="#4b5563" stroke="#94a3b8" stroke-width="2.5"/>
      <rect x="36" y="56" width="28" height="14" rx="3" fill="#334155"/>
      <!-- 單眼裝甲狼頭 -->
      <rect x="28" y="24" width="44" height="28" rx="10" fill="#64748b" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="33" y="33" width="34" height="10" rx="4" fill="#0f172a"/>
      <!-- 經典單眼紅光 -->
      <circle cx="50" cy="38" r="4.5" fill="#f43f5e"/>
      <circle cx="50" cy="38" r="2" fill="#ffe4e6"/>
      <!-- 尖牙護口 -->
      <path d="M36 47 L42 43 L48 47 L54 43 L60 47" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    </svg>
  `,

  wolf_boss: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- 指揮官尖角與巨大狼耳 -->
      <polygon points="18,34 26,6 42,26" fill="#581c87" stroke="#facc15" stroke-width="2.5"/>
      <polygon points="82,34 74,6 58,26" fill="#581c87" stroke="#facc15" stroke-width="2.5"/>
      <polygon points="50,6 44,24 56,24" fill="#facc15"/>
      <!-- 重裝肩甲 -->
      <path d="M10 52 L28 44 L28 74 L12 70 Z" fill="#7e22ce" stroke="#facc15" stroke-width="2"/>
      <path d="M90 52 L72 44 L72 74 L88 70 Z" fill="#7e22ce" stroke="#facc15" stroke-width="2"/>
      <!-- 軀幹 -->
      <rect x="26" y="48" width="48" height="36" rx="7" fill="#3b0764" stroke="#c084fc" stroke-width="2.5"/>
      <circle cx="50" cy="64" r="7" fill="#f43f5e" stroke="#fde047" stroke-width="2"/>
      <!-- 頭盔 -->
      <rect x="26" y="22" width="48" height="28" rx="9" fill="#6b21a8" stroke="#facc15" stroke-width="2.5"/>
      <rect x="31" y="31" width="38" height="11" rx="4" fill="#090d16"/>
      <!-- 霸氣發光獨眼 -->
      <circle cx="50" cy="36.5" r="5.5" fill="#fb7185"/>
      <circle cx="50" cy="36.5" r="2.5" fill="#fff"/>
      <!-- 獠牙 -->
      <polygon points="35,48 39,42 43,48" fill="#f8fafc"/>
      <polygon points="57,48 61,42 65,48" fill="#f8fafc"/>
    </svg>
  `
};

window.SFTW.PilotSprites = {
  redhood: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- 背景駕駛艙光暈 -->
      <rect x="4" y="4" width="92" height="92" rx="14" fill="#1e293b" stroke="#f87171" stroke-width="2.5"/>
      <!-- 紅色兜帽外輪廓 -->
      <path d="M16 94 Q16 20 50 12 Q84 20 84 94 Z" fill="#dc2626" stroke="#fecaca" stroke-width="2"/>
      <!-- 棕色頭髮 -->
      <path d="M26 52 Q26 24 50 24 Q74 24 74 52 L74 72 L26 72 Z" fill="#5c3317"/>
      <!-- 臉部 -->
      <ellipse cx="50" cy="54" rx="20" ry="21" fill="#fde6c4"/>
      <!-- 瀏海 -->
      <path d="M30 46 Q38 30 50 36 Q62 30 70 46 Q62 38 50 42 Q38 38 30 46 Z" fill="#5c3317"/>
      <!-- 元氣大眼 -->
      <ellipse cx="42" cy="54" rx="3.4" ry="4.2" fill="#1e293b"/>
      <ellipse cx="58" cy="54" rx="3.4" ry="4.2" fill="#1e293b"/>
      <circle cx="43.2" cy="52.5" r="1.3" fill="#fff"/>
      <circle cx="59.2" cy="52.5" r="1.3" fill="#fff"/>
      <!-- 腮紅與自信笑容 -->
      <ellipse cx="35.5" cy="59" rx="3.2" ry="1.8" fill="#fb7185" opacity="0.55"/>
      <ellipse cx="64.5" cy="59" rx="3.2" ry="1.8" fill="#fb7185" opacity="0.55"/>
      <path d="M44 63 Q50 69 56 63" fill="none" stroke="#991b1b" stroke-width="2.2" stroke-linecap="round"/>
      <!-- 紅斗篷領結 -->
      <path d="M26 78 Q50 86 74 78 L80 94 L20 94 Z" fill="#b91c1c"/>
      <circle cx="50" cy="82" r="4.5" fill="#fde047"/>
      <!-- 機師耳麥 -->
      <path d="M30 56 Q34 65 44 66" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="45" cy="66" r="2" fill="#38bdf8"/>
    </svg>
  `,

  pinocchio: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="92" height="92" rx="14" fill="#1e293b" stroke="#fbbf24" stroke-width="2.5"/>
      <!-- 綠小帽與紅羽毛 -->
      <path d="M22 36 L50 10 L78 36 Z" fill="#16a34a" stroke="#bbf7d0" stroke-width="2"/>
      <path d="M62 18 Q78 8 82 24" fill="none" stroke="#f43f5e" stroke-width="4.5" stroke-linecap="round"/>
      <!-- 黑色俏皮短髮 -->
      <path d="M27 48 Q28 30 50 30 Q72 30 73 48 Z" fill="#1f2937"/>
      <!-- 木偶少年臉 -->
      <ellipse cx="48" cy="54" rx="19" ry="20" fill="#f7d5a8" stroke="#b45309" stroke-width="1.5"/>
      <!-- 關節木偶下巴線 -->
      <line x1="40" y1="67" x2="40" y2="73" stroke="#92400e" stroke-width="1.2"/>
      <line x1="56" y1="67" x2="56" y2="73" stroke="#92400e" stroke-width="1.2"/>
      <!-- 得意眼睛 -->
      <circle cx="41" cy="51" r="3.2" fill="#0f172a"/>
      <circle cx="56" cy="51" r="3.2" fill="#0f172a"/>
      <circle cx="42" cy="50" r="1.1" fill="#fff"/>
      <circle cx="57" cy="50" r="1.1" fill="#fff"/>
      <!-- 招牌伸長鼻子！ -->
      <rect x="48" y="54" width="38" height="5.5" rx="2.7" fill="#f59e0b" stroke="#92400e" stroke-width="1.5"/>
      <!-- 嘴砲微笑 -->
      <path d="M41 64 Q48 69 55 64" fill="none" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/>
      <!-- 藍吊帶駕駛服＋大領結 -->
      <path d="M24 76 L72 76 L78 94 L18 94 Z" fill="#2563eb"/>
      <polygon points="48,78 38,73 38,83" fill="#ef4444"/>
      <polygon points="48,78 58,73 58,83" fill="#ef4444"/>
      <circle cx="48" cy="78" r="3" fill="#fde047"/>
    </svg>
  `,

  wolf_grunt: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="92" height="92" rx="14" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5"/>
      <!-- 狼耳 -->
      <polygon points="24,42 30,14 44,34" fill="#64748b" stroke="#cbd5e1" stroke-width="2"/>
      <polygon points="76,42 70,14 56,34" fill="#64748b" stroke="#cbd5e1" stroke-width="2"/>
      <!-- 狼臉 -->
      <ellipse cx="50" cy="56" rx="22" ry="22" fill="#64748b"/>
      <ellipse cx="50" cy="64" rx="14" ry="11" fill="#cbd5e1"/>
      <!-- 打工雜兵護目鏡 -->
      <rect x="30" y="44" width="40" height="12" rx="5" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
      <rect x="34" y="47" width="13" height="6" rx="2" fill="#f43f5e"/>
      <rect x="53" y="47" width="13" height="6" rx="2" fill="#f43f5e"/>
      <!-- 狼鼻與咧嘴 -->
      <polygon points="46,60 54,60 50,65" fill="#0f172a"/>
      <path d="M40 69 L45 66 L50 69 L55 66 L60 69" fill="none" stroke="#0f172a" stroke-width="2"/>
      <!-- 帝國雜兵制服 -->
      <path d="M22 78 L78 78 L84 94 L16 94 Z" fill="#334155"/>
    </svg>
  `,

  wolf_boss: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="92" height="92" rx="14" fill="#1e1033" stroke="#facc15" stroke-width="2.5"/>
      <!-- 霸氣大狼耳 -->
      <polygon points="20,42 26,10 43,32" fill="#4c1d95" stroke="#facc15" stroke-width="2"/>
      <polygon points="80,42 74,10 57,32" fill="#4c1d95" stroke="#facc15" stroke-width="2"/>
      <!-- 將軍軍帽帽徽 -->
      <path d="M28 32 Q50 18 72 32 L68 38 L32 38 Z" fill="#3b0764" stroke="#facc15" stroke-width="2"/>
      <circle cx="50" cy="29" r="4" fill="#facc15"/>
      <!-- 狼隊長臉 -->
      <ellipse cx="50" cy="56" rx="22" ry="22" fill="#475569"/>
      <ellipse cx="50" cy="64" rx="15" ry="11" fill="#e2e8f0"/>
      <!-- 左眼眼罩＋右眼銳利紅瞳 -->
      <line x1="28" y1="45" x2="72" y2="51" stroke="#0f172a" stroke-width="3"/>
      <ellipse cx="41" cy="49" rx="7" ry="5.5" fill="#0f172a" stroke="#facc15" stroke-width="1.5"/>
      <circle cx="59" cy="49" r="3.5" fill="#f43f5e"/>
      <circle cx="60" cy="48" r="1.2" fill="#fff"/>
      <!-- 囂張尖牙 -->
      <polygon points="46,59 54,59 50,64" fill="#0f172a"/>
      <path d="M38 69 Q50 74 62 69" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polygon points="41,69 44,74 47,70" fill="#fff"/>
      <polygon points="53,70 56,74 59,69" fill="#fff"/>
      <!-- 紫色將軍披風 -->
      <path d="M18 78 L82 78 L88 94 L12 94 Z" fill="#6b21a8" stroke="#facc15" stroke-width="1.5"/>
    </svg>
  `
};

window.SFTW.MechImagePaths = {
  redhood: "assets/mechs/redhood_mech.jpg",
  redhood_shuttle: "assets/mechs/redhood_shuttle_mech.jpg",
  redhood_mk2: "assets/mechs/redhood_mk2_mech.jpg",
  pinocchio: "assets/mechs/pinocchio_mech.jpg",
  brickpig: "assets/mechs/brickpig_mech.jpg",
  cinderella: "assets/mechs/cinderella_mech.jpg",
  strawpig: "assets/mechs/strawpig_mech.jpg",
  strawpig_enemy: "assets/mechs/strawpig_enemy_mech.jpg",
  sleepingbeauty: "assets/mechs/sleepingbeauty_mech.jpg",
  sleepingbeauty_sleepwalk: "assets/mechs/sleepingbeauty_sleepwalk_mech.jpg",
  sleepingbeauty_boss: "assets/mechs/sleepingbeauty_boss_mech.jpg",
  wolf_grunt: "assets/mechs/wolf_grunt_mech.jpg",
  wolf_demolisher: "assets/mechs/wolf_demolisher_mech.jpg",
  wolf_boss: "assets/mechs/wolf_boss_mech.jpg",
  clock_knight: "assets/mechs/clock_knight_mech.jpg",
  stepmother_boss: "assets/mechs/stepmother_boss_mech.jpg",
  pillow_golem: "assets/mechs/pillow_golem_mech.jpg",
  witch_subboss: "assets/mechs/witch_subboss_mech.jpg",
  snowwhite: "assets/mechs/snowwhite_mech.jpg",
  evilqueen: "assets/mechs/evilqueen_mech.jpg",
  apple_drone: "assets/mechs/apple_drone_mech.jpg",
  alice: "assets/mechs/alice_mech.jpg",
  scarecrow: "assets/mechs/scarecrow_mech.jpg",
  tinman: "assets/mechs/tinman_mech.jpg",
  lion_coward: "assets/mechs/lion_coward_mech.jpg",
  lion: "assets/mechs/lion_mech.jpg",
  woodpig: "assets/mechs/woodpig_mech.jpg",
  mermaid: "assets/mechs/mermaid_mech.jpg",
  hansel: "assets/mechs/hansel_mech.jpg",
  gretel: "assets/mechs/gretel_mech.jpg",
  seawitch_boss: "assets/mechs/seawitch_boss_mech.jpg",
  cloud_giant: "assets/mechs/cloud_giant_mech.jpg",
  candy_witch: "assets/mechs/candy_witch_mech.jpg",
  bluebeard_boss: "assets/mechs/bluebeard_boss_mech.jpg",
  icequeen_boss: "assets/mechs/icequeen_boss_mech.jpg",
  dragon_boss: "assets/mechs/dragon_boss_mech.jpg",
  headless_boss: "assets/mechs/headless_boss_mech.jpg",
  hook_boss: "assets/mechs/hook_boss_mech.jpg",
  dark_fortress_boss: "assets/mechs/dark_fortress_boss_mech.jpg",
  grandma_boss: "assets/mechs/grandma_boss_mech.jpg",
  grandma_ally: "assets/mechs/grandma_boss_mech.jpg",
  matchgirl_p1: "assets/mechs/matchgirl_p1_mech.jpg",
  matchgirl_p2: "assets/mechs/matchgirl_p2_mech.jpg"
};

window.SFTW.PilotImagePaths = {
  redhood: "assets/pilots/redhood_pilot.jpg",
  redhood_shuttle: "assets/pilots/redhood_pilot.jpg",
  redhood_mk2: "assets/pilots/redhood_pilot.jpg",
  pinocchio: "assets/pilots/pinocchio_pilot.jpg",
  brickpig: "assets/pilots/brickpig_pilot.jpg",
  cinderella: "assets/pilots/cinderella_pilot.jpg",
  strawpig: "assets/pilots/strawpig_pilot.jpg",
  strawpig_enemy: "assets/pilots/strawpig_enemy_pilot.jpg",
  sleepingbeauty: "assets/pilots/sleepingbeauty_pilot.jpg",
  sleepingbeauty_sleepwalk: "assets/pilots/sleepingbeauty_sleepwalk_pilot.jpg",
  sleepingbeauty_boss: "assets/pilots/sleepingbeauty_boss_pilot.jpg",
  wolf_grunt: "assets/pilots/wolf_grunt_pilot.jpg",
  wolf_demolisher: "assets/pilots/wolf_demolisher_pilot.jpg",
  wolf_boss: "assets/pilots/wolf_boss_pilot.jpg",
  clock_knight: "assets/pilots/clock_knight_pilot.jpg",
  stepmother_boss: "assets/pilots/stepmother_boss_pilot.jpg",
  pillow_golem: "assets/pilots/pillow_golem_pilot.jpg",
  witch_subboss: "assets/pilots/witch_subboss_pilot.jpg",
  snowwhite: "assets/pilots/snowwhite_pilot.jpg",
  evilqueen: "assets/pilots/evilqueen_pilot.jpg",
  apple_drone: "assets/pilots/apple_drone_pilot.jpg",
  alice: "assets/pilots/alice_pilot.jpg",
  scarecrow: "assets/pilots/scarecrow_pilot.jpg",
  tinman: "assets/pilots/tinman_pilot.jpg",
  lion_coward: "assets/pilots/lion_coward_pilot.jpg",
  lion: "assets/pilots/lion_pilot.jpg",
  woodpig: "assets/pilots/woodpig_pilot.jpg",
  mermaid: "assets/pilots/mermaid_pilot.jpg",
  hansel: "assets/pilots/hansel_pilot.jpg",
  gretel: "assets/pilots/gretel_pilot.jpg",
  seawitch_boss: "assets/pilots/seawitch_boss_pilot.jpg",
  cloud_giant: "assets/pilots/cloud_giant_pilot.jpg",
  candy_witch: "assets/pilots/candy_witch_pilot.jpg",
  bluebeard_boss: "assets/pilots/bluebeard_boss_pilot.jpg",
  icequeen_boss: "assets/pilots/icequeen_boss_pilot.jpg",
  dragon_boss: "assets/pilots/dragon_boss_pilot.jpg",
  headless_boss: "assets/pilots/headless_boss_pilot.jpg",
  hook_boss: "assets/pilots/hook_boss_pilot.jpg",
  dark_fortress_boss: "assets/pilots/dark_fortress_boss_pilot.jpg",
  grandma_boss: "assets/pilots/grandma_boss_pilot.jpg",
  grandma_ally: "assets/pilots/grandma_boss_pilot.jpg",
  matchgirl_p1: "assets/pilots/matchgirl_p1_pilot.jpg",
  matchgirl_p2: "assets/pilots/matchgirl_p2_pilot.jpg"
};

window.SFTW.getMechImagePath = function getMechImagePath(spriteId) {
  return window.SFTW.MechImagePaths[spriteId] || window.SFTW.MechImagePaths.wolf_grunt;
};

window.SFTW.getPilotImagePath = function getPilotImagePath(spriteId) {
  return window.SFTW.PilotImagePaths[spriteId] || window.SFTW.PilotImagePaths.wolf_grunt;
};

/**
 * 渲染寫實可愛日系風格的機體立繪（離線本地 JPG，可直接打包進 APK）
 */
window.SFTW.getSpriteSvg = function getSpriteSvg(spriteId) {
  const path = window.SFTW.getMechImagePath(spriteId);
  return `<img class="art-img mech-art" src="${path}" alt="${spriteId}" draggable="false" />`;
};

/**
 * 渲染寫實可愛日系風格的駕駛員立繪（離線本地 JPG，可直接打包進 APK）
 */
window.SFTW.getPilotSvg = function getPilotSvg(spriteId) {
  const path = window.SFTW.getPilotImagePath(spriteId);
  return `<img class="art-img pilot-art" src="${path}" alt="${spriteId}" draggable="false" />`;
};
