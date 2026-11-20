# 超級童話大戰（Super Fairy-Tale Wars）網頁雛形

以《超級機器人大戰》回合制棋盤戰術玩法結合搞笑童話題材的原創同人遊戲雛形。

## 目前如何試玩

- **最簡單方式**：直接用 Chrome / Edge 瀏覽器雙擊打開 `www/index.html` 即可開始遊玩！
- **或用本地伺服器開啟**：在專案目錄執行 `npx serve www` 或 `python -m http.server 8080 -d www`，瀏覽 `http://localhost:8080`。

## 已實作的核心功能（第一關雛形）

1. **序章與關卡劇本**：包含開場搞笑序章、第 2 回合皮諾丘增援事件、戰鬥台詞與過關劇情（附跳過按鈕）。
2. **玩家操作介面**：
   - **移動**：點擊機體 → 移動 → 藍色高亮可抵達格（支援地形消耗與返回原位）。
   - **動態攻擊選項**：僅當敵機進入武器射程範圍內時，才會出現紅色的「攻擊」選項。
   - **精神力**：小紅帽（熱血、毅力）、皮諾丘（必中、加速），附帶特寫台詞提示。
   - **查看**：點擊我方或敵方機體皆可查看完整能力、武裝射程、精神力與地形加成。
3. **敵方 AI 與反擊系統**：敵機移動並主動攻擊時，我方可選擇「反擊 / 防禦 / 迴避」。

## 專案架構（已預留未來打包成 Android APK 空間）

本專案採用 **Capacitor 標準目錄結構**，所有遊戲資源皆為離線自包含（無外部 CDN 依賴、原創 SVG 向量機甲圖示與 Web Audio 合成音效），未來完成所有關卡與模組後即可直接封裝為 Android APK：

```text
├── capacitor.config.json   # 已預留給 Capacitor 的 Android 封裝設定（webDir: "www"）
└── www/                    # 網頁本體（打包 APK 時會直接整包封裝進 Android WebView）
    ├── index.html          # 已加入行動裝置 viewport-fit=cover / 觸控防縮放設定
    ├── manifest.json       # 全螢幕橫向顯示設定
    ├── css/style.css       # 支援手機窄螢幕響應式與安全區域 safe-area-inset
    └── js/
        ├── config.js       # 預留 StorageAdapter（存檔）與 AudioAdapter（音效）原生適配接口
        ├── data/           # 【後續擴充區】精神力、機體屬性、關卡劇本資料
        ├── engine/         # 棋盤運算、戰鬥公式、敵方 AI、主遊戲流程
        └── ui/             # 機甲 SVG 圖示與畫面渲染器
```

## 未來打包成 Android APK 的指令步驟（預留）

當關卡與模組都製作完成後，只要安裝 Node.js 與 Android Studio，在專案根目錄依序執行：

```bash
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npx cap sync android
npx cap open android
```

在 Android Studio 中點擊 **Build → Build Bundle(s) / APK(s) → Build APK(s)** 即可產出 `.apk` 安裝檔。
