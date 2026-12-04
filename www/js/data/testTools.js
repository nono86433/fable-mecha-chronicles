/**
 * 🧪 測試用工具集中開關模組（Test Tools Master Switch）
 * ------------------------------------------------------------
 * 正式合版上線時，只要將下方 `ENABLE_ALL` 改為 `false`，
 * 即可一次隱藏並停用專案中全部 6 項測試用工具！
 * 開發測試期間亦可針對單一項目調整 true / false。
 */
window.SFTW = window.SFTW || {};

window.SFTW.TestToolsConfig = {
  // ★ 總開關：正式合版時改為 false，一次隱藏以下全部測試工具！
  ENABLE_ALL: false,

  // 1. 開始畫面右側「🧪 測試跳關面板（測試）」
  titleDebugPanel: true,

  // 2. 戰場左側「📜 本關劇本檢視（測試）」
  stageScriptViewer: true,

  // 3. 戰場右側「🧪 宿敵劇情提示（測試）」
  rivalHintFloat: true,

  // 4. 整備室「🧪 +50,000 G（測試）」與「🧪 +2,000 PP（測試）」按鈕
  intermissionGoldBtn: true,
  intermissionPpBtn: true,

  // 5. 整備室駕駛員一覽「🧪 擊破數／ACE 王牌調整工具」
  pilotKillTools: true,

  // 6. 敵我圖鑑測試全開（原 TEST_UNLOCK_ALL_CODEX）
  unlockAllCodex: true
};

/**
 * 查詢指定測試工具目前是否啟用
 */
window.SFTW.isTestToolEnabled = function isTestToolEnabled(toolKey) {
  const cfg = window.SFTW.TestToolsConfig;
  if (!cfg || !cfg.ENABLE_ALL) return false;
  if (!toolKey) return true;
  return !!cfg[toolKey];
};

// 向下相容舊常數名稱 `window.SFTW.TEST_UNLOCK_ALL_CODEX`（動態讀取集中開關）
Object.defineProperty(window.SFTW, "TEST_UNLOCK_ALL_CODEX", {
  configurable: true,
  enumerable: true,
  get() {
    return window.SFTW.isTestToolEnabled("unlockAllCodex");
  },
  set(val) {
    if (window.SFTW.TestToolsConfig) {
      window.SFTW.TestToolsConfig.unlockAllCodex = !!val;
    }
  }
});

/**
 * 依集中開關即時套用所有靜態 DOM 測試面板／按鈕的顯示與隱藏狀態
 */
window.SFTW.applyTestToolsVisibility = function applyTestToolsVisibility() {
  if (typeof document === "undefined") return;
  const bindMap = [
    { id: "title-debug-float", key: "titleDebugPanel" },
    { id: "script-viewer-float", key: "stageScriptViewer" },
    { id: "rival-hint-float", key: "rivalHintFloat" },
    { id: "btn-intermission-add-gold", key: "intermissionGoldBtn" },
    { id: "btn-intermission-add-pp", key: "intermissionPpBtn" }
  ];
  for (const item of bindMap) {
    const el = document.getElementById(item.id);
    if (!el) continue;
    const show = window.SFTW.isTestToolEnabled(item.key);
    el.classList.toggle("hidden", !show);
    el.style.display = show ? "" : "none";
  }
};

/**
 * 開發者快捷指令：在瀏覽器 Console 呼叫 `SFTW.setAllTestTools(false)`
 * 即可即時預覽正式版關閉全部測試工具後的畫面！
 */
window.SFTW.setAllTestTools = function setAllTestTools(enabled) {
  if (!window.SFTW.TestToolsConfig) return false;
  window.SFTW.TestToolsConfig.ENABLE_ALL = !!enabled;
  window.SFTW.applyTestToolsVisibility();
  if (window.SFTW.Game && window.SFTW.Game.intermissionState) {
    const overlay = document.getElementById("intermission-overlay");
    if (overlay && !overlay.classList.contains("hidden")) {
      window.SFTW.Game.renderIntermissionView();
    }
  }
  return window.SFTW.TestToolsConfig.ENABLE_ALL;
};
