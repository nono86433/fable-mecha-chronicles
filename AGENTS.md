# 《童話機兵戰記》專案開發與同步規範

1. **語言（必要規則）**：
   - 一律使用**繁體中文**回覆。
   - 所有介面進度顯示——包含**即時進度狀態列（`update_focus`）**、**步驟進度清單（`update_steps`）**與**指令任務摘要（`toolSummary`）**——也一律使用**繁體中文**撰寫，讓開發者能即時清楚掌握目前執行進度。
2. **自動上傳 GitHub（必要規則）**：
   - 只要本專案中有**任何檔案新增、修改或刪除**，在完成修改與基本驗證後，務必自動執行 `git add`、`git commit`（寫清楚本次變更摘要）並執行 `git push origin master` 同步上傳至 GitHub 私人倉庫（`https://github.com/nono86433/fable-mecha-chronicles`）。
   - 若推送時遠端有另一台電腦（家裡／公司）的更新，先以 `git pull --rebase` 合併確認無衝突後再 `git push`。
   - 臨時測試腳本不要放進 `www/`，也不要提交 `.gitignore` 排除的打包產物。
3. **既有約定（測試工具集中開關）**：
   - 所有測試用工具已統一集中於 `www/js/data/testTools.js`（`window.SFTW.TestToolsConfig`），目前包含全部 6 項：
     1. 開始畫面「測試跳關面板」（`titleDebugPanel`）
     2. 戰場左側「本關劇本檢視」（`stageScriptViewer`）
     3. 戰場右側「宿敵劇情提示」（`rivalHintFloat`）
     4. 整備室「+50,000 G（測試）」（`intermissionGoldBtn`）與「+2,000 PP（測試）」（`intermissionPpBtn`）
     5. 整備室駕駛員「擊破數／ACE 調整工具」（`pilotKillTools`）
     6. 敵我圖鑑測試全開（`unlockAllCodex`）
   - 開發測試期間先保留開啟；待最後一次正式合版時，只要將 `www/js/data/testTools.js` 中的 `ENABLE_ALL` 改為 `false` 即可一鍵統一隱藏並停用全部測試工具。
4. **版本號與更新紀錄同步規範**：
   - 每次提升大版號或小版號時，務必同步更新 `www/js/config.js`（`VERSION`）與 `www/index.html` 顯示版號，於根目錄 [版本更新紀錄.html](版本更新紀錄.html) 頂部追記本次版本更新內容，並建立對應 Git Tag 一併推送（`git push origin master --tags`），以利隨時查詢歷程與安全還原。
