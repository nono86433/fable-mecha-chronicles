/**
 * 🗺️ 經典機戰 HD 重製風格・戰場地磚向量藝術與六大關卡生態主題模組
 * ------------------------------------------------------------
 * - 100% 離線內建 SVG Data URI，無需任何外部圖片檔案，桌機 4K 與手機 Retina 皆極致銳利
 * - 致敬經典《超級機器人大戰》戰術地圖美學：層次翠綠原野、立體濃綠大樹、暖金沙道、
 *   立體暖棕山巒、深湛藍斜紋海波、銀白鋼鐵要塞與童話紅瓦外婆家！
 * - 依 29 關劇情自動切換 6 大主題生態（forest / ocean / ice / castle / dark / grandma）
 */
window.SFTW = window.SFTW || {};

(function initTerrainArtModule() {
  const STAGE_BIOME_MAP = {
    // 🌲 經典翠綠森林原野
    "1": "forest", "2": "forest", "3": "forest", "5": "forest",
    "8": "forest", "9": "forest", "10": "forest", "11": "forest", "11A": "forest",
    "13": "forest", "13B": "forest", "16": "forest",
    // 🌊 糖霜海峽／虎克海賊艦隊（深藍海波＋金沙灘＋銀白海上基地）
    "11B": "ocean", "12B": "ocean", "14": "ocean", "21": "ocean",
    // ❄️ 冰雪女王魔宮（極寒雪原＋立體冰晶山峰）
    "18": "ice",
    // 🏰 鍛造廠／水晶礦坑／皇城／雲端天柱
    "4": "castle", "6": "castle", "7": "castle", "12": "castle", "12A": "castle",
    "13A": "castle", "14A": "castle", "14B": "castle", "15": "castle",
    "17": "castle", "19": "castle", "22": "castle",
    // 🌑 無頭騎士／黑核狼皇王座／終焉黑暗要塞
    "20": "dark", "23": "dark", "24": "dark",
    // 🥣 最終話・外婆紅豆湯聖殿
    "25": "grandma",
    // 🕯️ 第 26 話真結局・極寒雪夜幻火 ＆ 🗼 外婆的試煉塔
    "26": "matchnight",
    "TOWER": "matchnight"
  };

  window.SFTW.BIOME_META = {
    forest:     { id: "forest",     label: "🌲 翠綠童話原野", accent: "#4ade80" },
    ocean:      { id: "ocean",      label: "🌊 糖霜深藍海域", accent: "#38bdf8" },
    ice:        { id: "ice",        label: "❄️ 極寒水晶雪原", accent: "#7dd3fc" },
    castle:     { id: "castle",     label: "🏰 鋼鐵皇城要塞", accent: "#fbbf24" },
    dark:       { id: "dark",       label: "🌑 黑核終焉魔域", accent: "#c084fc" },
    grandma:    { id: "grandma",    label: "🥣 百年紅豆湯聖殿", accent: "#f59e0b" },
    matchnight: { id: "matchnight", label: "🕯️ 極寒雪夜幻火", accent: "#fb923c" }
  };

  window.SFTW.getStageBiome = function getStageBiome(stageId) {
    if (String(stageId || "").toLowerCase() === "tower") return "matchnight";
    const norm = String(window.SFTW.normalizeStageId ? window.SFTW.normalizeStageId(stageId) : (stageId || 1)).toUpperCase();
    return STAGE_BIOME_MAP[norm] || "forest";
  };

  function toSvgUri(inner, viewBox = "0 0 64 64") {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" shape-rendering="geometricPrecision">${inner}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  // ==================== 通用精緻地磚向量繪製器 ====================

  // 1. 草地／平原（支援 A/B 交錯微差紋理，消除重複呆板感）
  function svgPlainGrass(alt) {
    return toSvgUri(`
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${alt ? "#348c3c" : "#3a9642"}"/>
          <stop offset="100%" stop-color="${alt ? "#226b2a" : "#277430"}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#g)"/>
      <rect x="0.5" y="0.5" width="63" height="63" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
      <path d="M0 63.5 H64 M63.5 0 V64" stroke="rgba(0,0,0,0.22)" stroke-width="1"/>
      <g fill="#56b85a" opacity="0.55">
        <path d="${alt ? "M12 20 l2 -5 l2 5 M16 20 l1 -4 l2 4" : "M16 15 l2 -5 l2 5 M14 15 l-1 -3 l2 3"}"/>
        <path d="${alt ? "M44 46 l2 -5 l2 5 M48 46 l1 -4 l2 4" : "M46 42 l2 -5 l2 5 M50 42 l1 -3 l2 3"}"/>
        <path d="${alt ? "M22 48 l1.5 -4 l1.5 4" : "M38 18 l1.5 -4 l1.5 4"}"/>
      </g>
      <g fill="#16491c" opacity="0.45">
        <circle cx="${alt ? 18 : 24}" cy="${alt ? 34 : 30}" r="1.4"/>
        <circle cx="${alt ? 48 : 42}" cy="${alt ? 22 : 52}" r="1.3"/>
        <circle cx="${alt ? 32 : 12}" cy="${alt ? 14 : 46}" r="1.2"/>
      </g>
      ${alt ? `<circle cx="50" cy="14" r="1.5" fill="#fef08a" opacity="0.65"/>` : `<circle cx="14" cy="50" r="1.4" fill="#bbf7d0" opacity="0.55"/>`}
    `);
  }

  // 2. 暖金沙石大道（致敬參考圖暖沙路徑＋鋪石質感）
  function svgWarmRoad(alt) {
    return toSvgUri(`
      <defs>
        <linearGradient id="r" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${alt ? "#efc78b" : "#f4cf95"}"/>
          <stop offset="55%" stop-color="${alt ? "#d9a662" : "#dfa964"}"/>
          <stop offset="100%" stop-color="${alt ? "#b88240" : "#bf8945"}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#r)"/>
      <path d="M-8 24 L24 -8 M-8 48 L48 -8 M8 72 L72 8 M32 72 L72 32" stroke="rgba(255,248,220,0.34)" stroke-width="5"/>
      <path d="M-8 34 L34 -8 M-4 60 L60 -4 M20 72 L72 20" stroke="rgba(146,84,26,0.18)" stroke-width="2.5"/>
      <g fill="#8c5422" opacity="0.34">
        <rect x="11" y="13" width="5" height="3" rx="1"/>
        <rect x="42" y="21" width="6" height="3" rx="1"/>
        <rect x="22" y="46" width="5" height="3" rx="1"/>
        <rect x="48" y="50" width="4" height="2.5" rx="1"/>
      </g>
      <rect x="1" y="1" width="62" height="62" fill="none" stroke="rgba(255,250,235,0.22)" stroke-width="1"/>
    `);
  }

  // 3. 經典立體茂密樹林（HD 重製參考圖的飽滿大樹＋樹蔭層次）
  function svgForestTrees(alt) {
    return toSvgUri(`
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1f632b"/>
          <stop offset="100%" stop-color="#113d1a"/>
        </linearGradient>
        <radialGradient id="canopy1" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#7ae868"/>
          <stop offset="48%" stop-color="#2fa83e"/>
          <stop offset="100%" stop-color="#115220"/>
        </radialGradient>
        <radialGradient id="canopy2" cx="35%" cy="28%" r="70%">
          <stop offset="0%" stop-color="#8ff278"/>
          <stop offset="50%" stop-color="#38b847"/>
          <stop offset="100%" stop-color="#145c24"/>
        </radialGradient>
      </defs>
      <rect width="64" height="64" fill="url(#bg)"/>
      <!-- 樹底陰影 -->
      <ellipse cx="22" cy="50" rx="14" ry="6" fill="#07220d" opacity="0.7"/>
      <ellipse cx="44" cy="52" rx="14" ry="6" fill="#07220d" opacity="0.7"/>
      <!-- 樹幹 -->
      <rect x="18" y="34" width="6" height="16" rx="2" fill="#5c3419"/>
      <rect x="41" y="36" width="6" height="16" rx="2" fill="#4f2c15"/>
      <!-- 後方樹冠 -->
      <circle cx="${alt ? 34 : 30}" cy="18" r="14" fill="url(#canopy1)" stroke="#0b3614" stroke-width="1.5"/>
      <!-- 左前與右前立體大樹冠 -->
      <circle cx="20" cy="29" r="15" fill="url(#canopy2)" stroke="#0b3614" stroke-width="1.6"/>
      <circle cx="44" cy="31" r="14.5" fill="url(#canopy1)" stroke="#0b3614" stroke-width="1.6"/>
      <!-- 陽光高光葉簇 -->
      <ellipse cx="16" cy="23" rx="6" ry="3.5" fill="#bef264" opacity="0.55"/>
      <ellipse cx="40" cy="25" rx="5.5" ry="3.2" fill="#bbf7d0" opacity="0.5"/>
      <ellipse cx="${alt ? 31 : 27}" cy="13" rx="5" ry="2.8" fill="#d9f99d" opacity="0.5"/>
    `);
  }

  // 4. 經典機戰立體暖棕山巒（直接致敬參考圖最具代表性的暖橘棕立體山峰！）
  function svgMountain(palette) {
    const p = palette || { bg: "#1c4d24", hi: "#ffb36b", mid: "#d96b30", shade: "#7c2810", deep: "#3b1006", ridge: "#ffe1b0" };
    return toSvgUri(`
      <defs>
        <linearGradient id="ml" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${p.hi}"/>
          <stop offset="65%" stop-color="${p.mid}"/>
          <stop offset="100%" stop-color="${p.shade}"/>
        </linearGradient>
        <linearGradient id="mr" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${p.shade}"/>
          <stop offset="100%" stop-color="${p.deep}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="${p.bg}"/>
      <!-- 山底陰影 -->
      <ellipse cx="34" cy="57" rx="28" ry="6" fill="rgba(0,0,0,0.52)"/>
      <!-- 完整立體山峰（左受光面＋右背光岩壁） -->
      <path d="M4 56 Q14 26 28 10 Q32 6 36 10 Q50 26 60 56 Z" fill="url(#ml)" stroke="${p.deep}" stroke-width="1.8"/>
      <path d="M32 7 Q41 24 44 38 L52 56 L60 56 Q50 26 36 10 Z" fill="url(#mr)"/>
      <path d="M32 7 Q35 23 30 36 Q37 42 40 56 L53 56 Q44 37 42 28 Z" fill="${p.shade}" opacity="0.82"/>
      <!-- 稜線高光與岩石紋理 -->
      <path d="M30 11 Q21 25 14 43" fill="none" stroke="${p.ridge}" stroke-width="2.5" stroke-linecap="round" opacity="0.72"/>
      <path d="M23 32 L18 46 M38 28 L46 44 M29 41 L26 51" fill="none" stroke="${p.deep}" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/>
    `);
  }

  // 5. 銀白鋼鐵／紅磚複合堡壘基地（升級自參考圖的裝甲基地格！）
  function svgFortress(palette) {
    const p = palette || { base: "#334155", plate1: "#cbd5e1", plate2: "#64748b", trim: "#f59e0b", core: "#38bdf8", dark: "#1e293b" };
    return toSvgUri(`
      <defs>
        <linearGradient id="fp" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${p.plate1}"/>
          <stop offset="100%" stop-color="${p.plate2}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="${p.base}"/>
      <!-- 四角裝甲城垛 -->
      <rect x="4" y="4" width="56" height="56" rx="5" fill="url(#fp)" stroke="${p.dark}" stroke-width="2"/>
      <rect x="9" y="9" width="46" height="46" rx="3" fill="${p.dark}" opacity="0.82"/>
      <!-- 內部基地裝甲格與 H 停機坪感 -->
      <rect x="13" y="13" width="38" height="38" rx="2" fill="${p.plate2}" opacity="0.55" stroke="${p.trim}" stroke-width="1.5"/>
      <circle cx="32" cy="32" r="11" fill="none" stroke="${p.trim}" stroke-width="2" stroke-dasharray="6 3"/>
      <circle cx="32" cy="32" r="5" fill="${p.core}" opacity="0.85"/>
      <circle cx="32" cy="32" r="2.2" fill="#ffffff"/>
      <!-- 四角鉚釘 -->
      <g fill="${p.dark}">
        <circle cx="8" cy="8" r="1.8"/><circle cx="56" cy="8" r="1.8"/>
        <circle cx="8" cy="56" r="1.8"/><circle cx="56" cy="56" r="1.8"/>
      </g>
    `);
  }

  // 6. 童話紅瓦外婆木屋據點（精緻可愛的童話基地！）
  function svgGrandmaHouse(golden) {
    return toSvgUri(`
      <defs>
        <linearGradient id="hb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${golden ? "#92400e" : "#2f7537"}"/>
          <stop offset="100%" stop-color="${golden ? "#451a03" : "#1a4d22"}"/>
        </linearGradient>
        <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${golden ? "#fbbf24" : "#ef4444"}"/>
          <stop offset="100%" stop-color="${golden ? "#b45309" : "#991b1b"}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#hb)"/>
      <ellipse cx="32" cy="54" rx="24" ry="6" fill="rgba(0,0,0,0.45)"/>
      <!-- 冒煙煙囪 -->
      <rect x="43" y="10" width="7" height="14" fill="#78716c" stroke="#292524" stroke-width="1.2"/>
      <circle cx="48" cy="7" r="3" fill="#fef3c7" opacity="0.78"/>
      <circle cx="52" cy="4" r="2" fill="#ffffff" opacity="0.6"/>
      <!-- 木屋主體 -->
      <rect x="14" y="29" width="36" height="24" rx="2" fill="#fef3c7" stroke="#78350f" stroke-width="1.8"/>
      <!-- 紅瓦屋頂 -->
      <polygon points="8,31 32,11 56,31" fill="url(#roof)" stroke="#450a0a" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="16" y1="25" x2="48" y2="25" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
      <!-- 暖光木門與窗戶 -->
      <rect x="27" y="38" width="10" height="15" rx="2" fill="#92400e" stroke="#451a0a" stroke-width="1.2"/>
      <rect x="18" y="36" width="6" height="7" rx="1" fill="#fde047" stroke="#92400e" stroke-width="1.2"/>
      <rect x="40" y="36" width="6" height="7" rx="1" fill="#fde047" stroke="#92400e" stroke-width="1.2"/>
    `);
  }

  // 7. 經典機戰深湛藍斜紋海波（直接致敬參考圖左下角海洋波紋！）
  function svgOceanWave(alt) {
    return toSvgUri(`
      <defs>
        <linearGradient id="ow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${alt ? "#0b46a8" : "#0e50bd"}"/>
          <stop offset="100%" stop-color="${alt ? "#072b73" : "#093385"}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#ow)"/>
      <path d="M-8 18 L18 -8 M-8 38 L38 -8 M-8 58 L58 -8 M6 72 L72 6 M26 72 L72 26 M46 72 L72 46"
        stroke="#38bdf8" stroke-width="4" opacity="0.48"/>
      <path d="M-4 14 L14 -4 M-4 34 L34 -4 M-4 54 L54 -4 M10 68 L68 10 M30 68 L68 30"
        stroke="#e0f2fe" stroke-width="1.8" stroke-dasharray="${alt ? "8 6" : "10 5"}" opacity="0.72"/>
      <rect x="0.5" y="0.5" width="63" height="63" fill="none" stroke="rgba(186,230,253,0.12)" stroke-width="1"/>
    `);
  }

  // 8. 冰雪魔宮冰原地板
  function svgIcePlain(alt) {
    return toSvgUri(`
      <defs>
        <linearGradient id="ip" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${alt ? "#bfe7ff" : "#cfefff"}"/>
          <stop offset="100%" stop-color="${alt ? "#7cc4f0" : "#8dd0f7"}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#ip)"/>
      <polygon points="0,0 38,0 16,32 0,24" fill="rgba(255,255,255,0.28)"/>
      <path d="M12 46 L28 34 L46 42 M38 14 L52 24" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="1.5"/>
      <circle cx="${alt ? 48 : 18}" cy="${alt ? 16 : 50}" r="2" fill="#ffffff" opacity="0.8"/>
      <rect x="0.5" y="0.5" width="63" height="63" fill="none" stroke="rgba(14,116,144,0.22)" stroke-width="1"/>
    `);
  }

  // 9. 皇城／鍛造廠石砌廣場與大道
  function svgCastleFloor(alt) {
    return toSvgUri(`
      <defs>
        <linearGradient id="cf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${alt ? "#3d4c66" : "#43536e"}"/>
          <stop offset="100%" stop-color="${alt ? "#273347" : "#2c394f"}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#cf)"/>
      <path d="M0 32 H64 M32 0 V32 M16 32 V64 M48 32 V64" stroke="rgba(15,23,42,0.45)" stroke-width="1.5"/>
      <path d="M1 1 H63 M1 33 H63" stroke="rgba(203,213,225,0.14)" stroke-width="1"/>
      <rect x="2" y="2" width="60" height="60" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="1"/>
    `);
  }

  function svgCastleRoad(alt) {
    return toSvgUri(`
      <defs>
        <linearGradient id="cr" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${alt ? "#6d5f4b" : "#786852"}"/>
          <stop offset="100%" stop-color="${alt ? "#4a3f31" : "#544838"}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#cr)"/>
      <rect x="5" y="5" width="54" height="54" rx="2" fill="none" stroke="#eab308" stroke-width="1.2" opacity="0.45"/>
      <path d="M10 32 H54 M32 10 V54" stroke="rgba(253,224,71,0.2)" stroke-width="1.4"/>
    `);
  }

  // 10. 黑核終焉魔域地板與紅能導線道路
  function svgDarkFloor(alt) {
    return toSvgUri(`
      <defs>
        <linearGradient id="df" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${alt ? "#2a1d3d" : "#302145"}"/>
          <stop offset="100%" stop-color="${alt ? "#160e24" : "#1b112c"}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#df)"/>
      <polygon points="32,6 56,20 56,44 32,58 8,44 8,20" fill="none" stroke="rgba(168,85,247,0.22)" stroke-width="1.3"/>
      <circle cx="32" cy="32" r="2.2" fill="rgba(192,132,252,0.35)"/>
    `);
  }

  function svgDarkRoad(alt) {
    return toSvgUri(`
      <rect width="64" height="64" fill="${alt ? "#341526" : "#3c182c"}"/>
      <path d="M0 16 H64 M0 48 H64" stroke="rgba(244,63,94,0.45)" stroke-width="2"/>
      <path d="M16 0 V64 M48 0 V64" stroke="rgba(244,63,94,0.18)" stroke-width="1.2"/>
      <rect x="22" y="22" width="20" height="20" rx="3" fill="rgba(244,63,94,0.16)" stroke="rgba(251,113,133,0.45)" stroke-width="1.2"/>
    `);
  }

  // 11. 最終話・外婆紅豆湯聖殿御殿地板與金紅王道
  function svgGrandmaFloor(alt) {
    return toSvgUri(`
      <defs>
        <linearGradient id="gf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${alt ? "#593420" : "#633b25"}"/>
          <stop offset="100%" stop-color="${alt ? "#3b2012" : "#442616"}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#gf)"/>
      <path d="M0 16 H64 M0 32 H64 M0 48 H64" stroke="rgba(253,224,71,0.12)" stroke-width="1"/>
      <rect x="4" y="4" width="56" height="56" fill="none" stroke="rgba(251,191,36,0.18)" stroke-width="1"/>
    `);
  }

  function svgGrandmaRoad(alt) {
    return toSvgUri(`
      <rect width="64" height="64" fill="${alt ? "#8c1d28" : "#991b27"}"/>
      <rect x="4" y="4" width="56" height="56" fill="none" stroke="#facc15" stroke-width="2" opacity="0.65"/>
      <path d="M16 32 L32 16 L48 32 L32 48 Z" fill="rgba(250,204,21,0.18)" stroke="rgba(253,224,71,0.5)" stroke-width="1.2"/>
    `);
  }

  function svgMatchNightFloor(alt) {
    return toSvgUri(`
      <defs>
        <linearGradient id="mnf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${alt ? "#162447" : "#1b2c54"}"/>
          <stop offset="100%" stop-color="${alt ? "#0b132b" : "#0f172a"}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#mnf)"/>
      <rect x="0.5" y="0.5" width="63" height="63" fill="none" stroke="rgba(147,197,253,0.16)" stroke-width="1"/>
      <circle cx="${alt ? 16 : 46}" cy="${alt ? 18 : 22}" r="1.4" fill="#e0f2fe" opacity="0.7"/>
      <circle cx="${alt ? 48 : 20}" cy="${alt ? 48 : 44}" r="1.2" fill="#fde68a" opacity="0.6"/>
      <circle cx="${alt ? 34 : 30}" cy="${alt ? 12 : 52}" r="1" fill="#fb923c" opacity="0.55"/>
    `);
  }

  function svgMatchNightRoad(alt) {
    return toSvgUri(`
      <defs>
        <linearGradient id="mnr" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${alt ? "#592b24" : "#663228"}"/>
          <stop offset="100%" stop-color="${alt ? "#30161c" : "#3a1b22"}"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#mnr)"/>
      <rect x="3" y="3" width="58" height="58" fill="none" stroke="rgba(251,146,60,0.45)" stroke-width="1.4"/>
      <path d="M18 32 L32 18 L46 32 L32 46 Z" fill="rgba(253,224,71,0.14)" stroke="rgba(251,146,60,0.45)" stroke-width="1.2"/>
    `);
  }

  function buildBiomeRules() {
    const tiles = {
      forest: {
        plain:    [svgPlainGrass(false), svgPlainGrass(true)],
        road:     [svgWarmRoad(false), svgWarmRoad(true)],
        forest:   [svgForestTrees(false), svgForestTrees(true)],
        rock:     [svgMountain(), svgMountain()],
        fortress: [svgFortress({ base: "#2f5e36", plate1: "#e2e8f0", plate2: "#94a3b8", trim: "#f59e0b", core: "#38bdf8", dark: "#1e293b" })],
        house:    [svgGrandmaHouse(false)]
      },
      ocean: {
        plain:    [svgOceanWave(false), svgOceanWave(true)],
        road:     [svgWarmRoad(false), svgWarmRoad(true)],
        forest:   [svgForestTrees(false), svgForestTrees(true)],
        rock:     [svgMountain({ bg: "#0a3b8f", hi: "#94a3b8", mid: "#475569", shade: "#334155", deep: "#0f172a", ridge: "#e0f2fe" })],
        fortress: [svgFortress({ base: "#0c4a9e", plate1: "#e2e8f0", plate2: "#94a3b8", trim: "#38bdf8", core: "#22d3ee", dark: "#0f172a" })],
        house:    [svgGrandmaHouse(false)]
      },
      ice: {
        plain:    [svgIcePlain(false), svgIcePlain(true)],
        road:     [svgCastleRoad(false), svgCastleRoad(true)],
        forest:   [svgForestTrees(false), svgForestTrees(true)],
        rock:     [svgMountain({ bg: "#9ed7f8", hi: "#ffffff", mid: "#38bdf8", shade: "#0284c7", deep: "#0c4a6e", ridge: "#f0f9ff" })],
        fortress: [svgFortress({ base: "#7dd3fc", plate1: "#e0f2fe", plate2: "#38bdf8", trim: "#ffffff", core: "#0284c7", dark: "#0c4a6e" })],
        house:    [svgGrandmaHouse(false)]
      },
      castle: {
        plain:    [svgCastleFloor(false), svgCastleFloor(true)],
        road:     [svgCastleRoad(false), svgCastleRoad(true)],
        forest:   [svgForestTrees(false), svgForestTrees(true)],
        rock:     [svgMountain({ bg: "#2b374d", hi: "#cbd5e1", mid: "#64748b", shade: "#334155", deep: "#0f172a", ridge: "#f8fafc" })],
        fortress: [svgFortress({ base: "#273347", plate1: "#e2e8f0", plate2: "#94a3b8", trim: "#facc15", core: "#fb923c", dark: "#0f172a" })],
        house:    [svgGrandmaHouse(false)]
      },
      dark: {
        plain:    [svgDarkFloor(false), svgDarkFloor(true)],
        road:     [svgDarkRoad(false), svgDarkRoad(true)],
        forest:   [svgForestTrees(false), svgForestTrees(true)],
        rock:     [svgMountain({ bg: "#1a102b", hi: "#c084fc", mid: "#6b21a8", shade: "#3b0764", deep: "#12041f", ridge: "#f43f5e" })],
        fortress: [svgFortress({ base: "#1b112c", plate1: "#4c1d95", plate2: "#2e1065", trim: "#f43f5e", core: "#e879f9", dark: "#090412" })],
        house:    [svgGrandmaHouse(true)]
      },
      grandma: {
        plain:    [svgGrandmaFloor(false), svgGrandmaFloor(true)],
        road:     [svgGrandmaRoad(false), svgGrandmaRoad(true)],
        forest:   [svgForestTrees(false), svgForestTrees(true)],
        rock:     [svgMountain({ bg: "#3b2012", hi: "#fde047", mid: "#d97706", shade: "#92400e", deep: "#451a03", ridge: "#fef9c3" })],
        fortress: [svgFortress({ base: "#451a03", plate1: "#fde68a", plate2: "#d97706", trim: "#fef08a", core: "#ef4444", dark: "#451a03" })],
        house:    [svgGrandmaHouse(true)]
      },
      matchnight: {
        plain:    [svgMatchNightFloor(false), svgMatchNightFloor(true)],
        road:     [svgMatchNightRoad(false), svgMatchNightRoad(true)],
        forest:   [svgForestTrees(false), svgForestTrees(true)],
        rock:     [svgMountain({ bg: "#0f172a", hi: "#e0f2fe", mid: "#38bdf8", shade: "#1e3a8a", deep: "#090d1f", ridge: "#fde68a" })],
        fortress: [svgFortress({ base: "#172554", plate1: "#fde68a", plate2: "#fb923c", trim: "#f8fafc", core: "#f97316", dark: "#0f172a" })],
        house:    [svgGrandmaHouse(true)]
      }
    };

    const lines = [];
    for (const [biome, tMap] of Object.entries(tiles)) {
      for (const [terrainId, uris] of Object.entries(tMap)) {
        lines.push(`#grid-board[data-biome="${biome}"] .tile.terrain-${terrainId} { background-image: ${uris[0]}; background-size: 100% 100%; }`);
        if (uris[1] && uris[1] !== uris[0]) {
          lines.push(`#grid-board[data-biome="${biome}"] .tile.terrain-${terrainId}.tile-alt { background-image: ${uris[1]}; }`);
        }
      }
    }
    return lines.join("\n");
  }

  window.SFTW.injectTerrainArtStyles = function injectTerrainArtStyles() {
    if (typeof document === "undefined") return;
    if (document.getElementById("sftw-terrain-art-style")) return;
    const style = document.createElement("style");
    style.id = "sftw-terrain-art-style";
    style.textContent = buildBiomeRules();
    document.head.appendChild(style);
  };
})();
