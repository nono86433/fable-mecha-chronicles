/**
 * UI 渲染器：棋盤、地形簡報、敵方移動範圍、分頁查看（機體立繪放大＋駕駛6格精神力）、戰鬥結算視窗與整備階段
 */
window.SFTW = window.SFTW || {};

window.SFTW.Renderer = {
  els: {},
  _inspectCtx: null,
  _settingsTab: "audio",
  _settingsCodexSubTab: "mechs",

  init() {
    this.els = {
      hudStageName: document.getElementById("hud-stage-name"),
      hudTurn: document.getElementById("hud-turn"),
      hudPhase: document.getElementById("hud-phase"),
      hudGold: document.getElementById("hud-gold"),
      hudPp: document.getElementById("hud-pp"),
      hudTowerInfo: document.getElementById("hud-tower-info"),
      btnTowerBuffs: document.getElementById("btn-tower-buffs"),
      hudObjective: document.getElementById("hud-objective"),
      hudObjectiveWin: document.getElementById("hud-objective-win"),
      hudObjectiveLose: document.getElementById("hud-objective-lose"),
      btnEndTurn: document.getElementById("btn-end-turn"),
      btnSound: document.getElementById("btn-sound"),
      board: document.getElementById("grid-board"),
      rivalHintFloat: document.getElementById("rival-hint-float"),
      rivalHintBody: document.getElementById("rival-hint-body"),
      btnToggleRivalHint: document.getElementById("btn-toggle-rival-hint"),
      scriptViewerFloat: document.getElementById("script-viewer-float"),
      scriptViewerBody: document.getElementById("script-viewer-body"),
      btnToggleScriptViewer: document.getElementById("btn-toggle-script-viewer"),
      titleDebugFloat: document.getElementById("title-debug-float"),
      btnToggleTitleDebug: document.getElementById("btn-toggle-title-debug"),
      btnStartGame: document.getElementById("btn-start-game"),
      startGameSub: document.getElementById("start-game-sub"),
      btnContinueGame: document.getElementById("btn-continue-game"),
      continueGameSub: document.getElementById("continue-game-sub"),
      btnStartNgplus: document.getElementById("btn-start-ngplus"),
      ngplusBtnSub: document.getElementById("ngplus-btn-sub"),
      btnOpenTower: document.getElementById("btn-open-tower"),
      towerBtnSub: document.getElementById("tower-btn-sub"),
      startEntryModal: document.getElementById("start-entry-modal"),
      startEntryBody: document.getElementById("start-entry-body"),
      startEntryActions: document.getElementById("start-entry-actions"),
      btnCloseStartEntry: document.getElementById("btn-close-start-entry"),
      ngplusPartsHeadText: document.getElementById("ngplus-parts-head-text"),
      newgameConfirmModal: document.getElementById("newgame-confirm-modal"),
      newgameConfirmBody: document.getElementById("newgame-confirm-body"),
      btnCloseNewgameConfirm: document.getElementById("btn-close-newgame-confirm"),
      btnNewgameCancel: document.getElementById("btn-newgame-cancel"),
      btnNewgameProceed: document.getElementById("btn-newgame-proceed"),
      howtoModal: document.getElementById("howto-modal"),
      settingsModal: document.getElementById("settings-modal"),
      settingsTabs: document.getElementById("settings-tabs"),
      settingsAudioPane: document.getElementById("settings-audio-pane"),
      settingsCodexPane: document.getElementById("settings-codex-pane"),
      settingsBgmTrack: document.getElementById("settings-bgm-track"),
      btnToggleBgm: document.getElementById("btn-toggle-bgm"),
      btnToggleSfx: document.getElementById("btn-toggle-sfx"),
      sliderBgmVol: document.getElementById("slider-bgm-vol"),
      sliderSfxVol: document.getElementById("slider-sfx-vol"),
      valBgmVol: document.getElementById("val-bgm-vol"),
      valSfxVol: document.getElementById("val-sfx-vol"),
      summaryEmpty: document.getElementById("summary-empty"),
      summaryContent: document.getElementById("summary-content"),
      terrainInfoCard: document.getElementById("terrain-info-card"),
      summaryPortrait: document.getElementById("summary-portrait"),
      summaryUnitName: document.getElementById("summary-unit-name"),
      summaryPilotName: document.getElementById("summary-pilot-name"),
      summaryBuffs: document.getElementById("summary-buffs"),
      summaryHpBar: document.getElementById("summary-hp-bar"),
      summaryHpVal: document.getElementById("summary-hp-val"),
      summarySpRow: document.getElementById("summary-sp-row"),
      summarySpBar: document.getElementById("summary-sp-bar"),
      summarySpVal: document.getElementById("summary-sp-val"),
      summaryTerrain: document.getElementById("summary-terrain"),
      commandTitle: document.getElementById("command-title"),
      commandList: document.getElementById("command-list"),
      battleLog: document.getElementById("battle-log"),
      phaseBanner: document.getElementById("phase-banner"),
      phaseBannerSub: document.getElementById("phase-banner-sub"),
      phaseBannerMain: document.getElementById("phase-banner-main"),
      titleOverlay: document.getElementById("title-overlay"),
      titleShowcase: document.getElementById("title-showcase"),
      dialogueOverlay: document.getElementById("dialogue-overlay"),
      dlgSceneTag: document.getElementById("dlg-scene-tag"),
      dlgPortraitLeft: document.getElementById("dlg-portrait-left"),
      dlgPortraitRight: document.getElementById("dlg-portrait-right"),
      dlgSpeaker: document.getElementById("dlg-speaker"),
      dlgText: document.getElementById("dlg-text"),
      inspectModal: document.getElementById("inspect-modal"),
      inspectTitle: document.getElementById("inspect-title"),
      inspectTabs: document.getElementById("inspect-tabs"),
      inspectBody: document.getElementById("inspect-body"),
      artZoomModal: document.getElementById("art-zoom-modal"),
      artZoomTitle: document.getElementById("art-zoom-title"),
      artZoomStage: document.getElementById("art-zoom-stage"),
      forecastModal: document.getElementById("forecast-modal"),
      forecastTitle: document.getElementById("forecast-title"),
      forecastBody: document.getElementById("forecast-body"),
      forecastActions: document.getElementById("forecast-actions"),
      combatOverlay: document.getElementById("combat-overlay"),
      combatWeaponBanner: document.getElementById("combat-weapon-banner"),
      btnCombatSkip: document.getElementById("btn-combat-skip"),
      combatBlackout: document.getElementById("combat-blackout"),
      combatCutinBar: document.getElementById("combat-cutin-bar"),
      combatCutinAvatar: document.getElementById("combat-cutin-avatar"),
      combatCutinPilot: document.getElementById("combat-cutin-pilot"),
      combatCutinCall: document.getElementById("combat-cutin-call"),
      combatFxLayer: document.getElementById("combat-fx-layer"),
      combatLeft: document.getElementById("combat-left"),
      combatRight: document.getElementById("combat-right"),
      combatLeftShadowWrap: document.getElementById("combat-left-shadow-wrap"),
      combatRightShadowWrap: document.getElementById("combat-right-shadow-wrap"),
      combatLeftShield: document.getElementById("combat-left-shield"),
      combatRightShield: document.getElementById("combat-right-shield"),
      combatLeftSprite: document.getElementById("combat-left-sprite"),
      combatRightSprite: document.getElementById("combat-right-sprite"),
      combatLeftName: document.getElementById("combat-left-name"),
      combatRightName: document.getElementById("combat-right-name"),
      combatLeftHp: document.getElementById("combat-left-hp"),
      combatRightHp: document.getElementById("combat-right-hp"),
      combatLeftHpText: document.getElementById("combat-left-hp-text"),
      combatRightHpText: document.getElementById("combat-right-hp-text"),
      combatLeftCrit: document.getElementById("combat-left-crit"),
      combatRightCrit: document.getElementById("combat-right-crit"),
      combatLeftEvade: document.getElementById("combat-left-evade"),
      combatRightEvade: document.getElementById("combat-right-evade"),
      combatLeftGuard: document.getElementById("combat-left-guard"),
      combatRightGuard: document.getElementById("combat-right-guard"),
      combatLeftDmg: document.getElementById("combat-left-dmg"),
      combatRightDmg: document.getElementById("combat-right-dmg"),
      combatQuoteSpeaker: document.getElementById("combat-quote-speaker"),
      combatQuoteText: document.getElementById("combat-quote-text"),
      spiritToast: document.getElementById("spirit-toast"),
      spiritToastPortrait: document.getElementById("spirit-toast-portrait"),
      spiritToastName: document.getElementById("spirit-toast-name"),
      spiritToastQuote: document.getElementById("spirit-toast-quote"),
      rewardModal: document.getElementById("reward-modal"),
      rewardModalTitle: document.getElementById("reward-modal-title"),
      rewardModalBody: document.getElementById("reward-modal-body"),
      btnCloseReward: document.getElementById("btn-close-reward"),
      resultModal: document.getElementById("result-modal"),
      resultBadge: document.getElementById("result-badge"),
      resultTitle: document.getElementById("result-title"),
      resultDesc: document.getElementById("result-desc"),
      resultStats: document.getElementById("result-stats"),
      btnResultIntermission: document.getElementById("btn-result-intermission"),
      intermissionOverlay: document.getElementById("intermission-overlay"),
      intermissionTag: document.getElementById("intermission-tag"),
      intermissionTitle: document.getElementById("intermission-title"),
      intermissionTurnsBox: document.getElementById("intermission-turns-box"),
      intermissionTurnsLabel: document.getElementById("intermission-turns-label"),
      intermissionGoldBox: document.getElementById("intermission-gold-box"),
      intermissionFooter: document.getElementById("intermission-footer"),
      btnIntermissionTowerReset: document.getElementById("btn-intermission-tower-reset"),
      btnIntermissionTowerExit: document.getElementById("btn-intermission-tower-exit"),
      intermissionGold: document.getElementById("intermission-gold"),
      intermissionPp: document.getElementById("intermission-pp"),
      intermissionTurns: document.getElementById("intermission-turns"),
      intermissionContent: document.getElementById("intermission-content"),
      btnIntermissionSortie: document.getElementById("btn-intermission-sortie"),
      intermissionDetailModal: document.getElementById("intermission-detail-modal"),
      intermissionDetailTitle: document.getElementById("intermission-detail-title"),
      intermissionDetailRes: document.getElementById("intermission-detail-res"),
      intermissionDetailCounter: document.getElementById("intermission-detail-counter"),
      intermissionDetailBody: document.getElementById("intermission-detail-body"),
      btnIntermissionDetailPrev: document.getElementById("btn-intermission-detail-prev"),
      btnIntermissionDetailNext: document.getElementById("btn-intermission-detail-next"),
      btnCloseIntermissionDetail: document.getElementById("btn-close-intermission-detail"),
      towerEntryModal: document.getElementById("tower-entry-modal"),
      towerEntryBody: document.getElementById("tower-entry-body"),
      towerEntryActions: document.getElementById("tower-entry-actions"),
      towerBuffModal: document.getElementById("tower-buff-modal"),
      towerBuffModalTitle: document.getElementById("tower-buff-modal-title"),
      towerBuffModalSub: document.getElementById("tower-buff-modal-sub"),
      towerBuffChoices: document.getElementById("tower-buff-choices"),
      towerBuffListModal: document.getElementById("tower-buff-list-modal"),
      towerBuffListTitle: document.getElementById("tower-buff-list-title"),
      towerBuffListBody: document.getElementById("tower-buff-list-body"),
      towerResultModal: document.getElementById("tower-result-modal"),
      towerResultBadge: document.getElementById("tower-result-badge"),
      towerResultTitle: document.getElementById("tower-result-title"),
      towerResultBody: document.getElementById("tower-result-body"),
      towerResultActions: document.getElementById("tower-result-actions"),
      ngplusModal: document.getElementById("ngplus-modal"),
      ngplusModalTitle: document.getElementById("ngplus-modal-title"),
      ngplusSummary: document.getElementById("ngplus-summary"),
      ngplusPartCount: document.getElementById("ngplus-part-count"),
      ngplusPartsGrid: document.getElementById("ngplus-parts-grid"),
      btnCloseNgplus: document.getElementById("btn-close-ngplus"),
      btnNgplusCancel: document.getElementById("btn-ngplus-cancel"),
      btnNgplusConfirm: document.getElementById("btn-ngplus-confirm"),
      fullBonusModal: document.getElementById("full-bonus-modal"),
      fullBonusSubtitle: document.getElementById("full-bonus-subtitle"),
      fullBonusGrid: document.getElementById("full-bonus-grid"),
      commonSkillModal: document.getElementById("common-skill-modal"),
      commonSkillModalTitle: document.getElementById("common-skill-modal-title"),
      commonSkillModalBody: document.getElementById("common-skill-modal-body"),
      btnCloseCommonSkill: document.getElementById("btn-close-common-skill"),
      sortieModal: document.getElementById("sortie-modal"),
      sortieModalTitle: document.getElementById("sortie-modal-title"),
      sortieStageDesc: document.getElementById("sortie-stage-desc"),
      sortieCountPill: document.getElementById("sortie-count-pill"),
      sortieGrid: document.getElementById("sortie-grid"),
      saveToast: document.getElementById("save-toast")
    };

    if (this.els.titleShowcase) {
      this.els.titleShowcase.innerHTML =
        window.SFTW.getSpriteSvg("redhood") +
        window.SFTW.getSpriteSvg("pinocchio") +
        window.SFTW.getSpriteSvg("brickpig") +
        window.SFTW.getSpriteSvg("cinderella") +
        window.SFTW.getSpriteSvg("wolf_boss");
    }

    // 綁定查看分頁切換
    this.els.inspectTabs.querySelectorAll(".inspect-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!this._inspectCtx) return;
        window.SFTW.AudioAdapter.playClick();
        this._inspectCtx.tab = btn.dataset.itab;
        this.renderInspectTab();
      });
    });

    // 綁定立繪放大燈箱關閉
    document.getElementById("btn-close-zoom").addEventListener("click", () => {
      window.SFTW.AudioAdapter.playClick();
      this.closeArtZoom();
    });
    this.els.artZoomModal.addEventListener("click", (e) => {
      if (e.target === this.els.artZoomModal) {
        this.closeArtZoom();
      }
    });

    // 測試用宿敵劇情提示浮動視窗收合切換
    if (this.els.btnToggleRivalHint) {
      this.els.btnToggleRivalHint.addEventListener("click", () => {
        const collapsed = this.els.rivalHintFloat.classList.toggle("collapsed");
        this.els.btnToggleRivalHint.textContent = collapsed ? "＋" : "－";
      });
    }

    // 測試用左側「本關劇本檢視器」收合切換
    if (this.els.btnToggleScriptViewer) {
      this.els.btnToggleScriptViewer.addEventListener("click", () => {
        const collapsed = this.els.scriptViewerFloat.classList.toggle("collapsed");
        this.els.btnToggleScriptViewer.textContent = collapsed ? "＋" : "－";
      });
    }

    // 測試用開始畫面「測試跳關面板」收合切換
    if (this.els.btnToggleTitleDebug && this.els.titleDebugFloat) {
      this.els.btnToggleTitleDebug.addEventListener("click", () => {
        const collapsed = this.els.titleDebugFloat.classList.toggle("collapsed");
        this.els.btnToggleTitleDebug.textContent = collapsed ? "＋" : "－";
      });
    }

    // 注入經典機戰 HD 重製風格・六大生態地磚向量藝術樣式
    if (window.SFTW.injectTerrainArtStyles) {
      window.SFTW.injectTerrainArtStyles();
    }

    // 套用集中測試工具開關（www/js/data/testTools.js）
    if (window.SFTW.applyTestToolsVisibility) {
      window.SFTW.applyTestToolsVisibility();
    }

    // 玩法說明彈窗背景點擊關閉
    if (this.els.howtoModal) {
      this.els.howtoModal.addEventListener("click", (e) => {
        if (e.target === this.els.howtoModal) this.closeHowtoModal();
      });
    }

    // 格納室共用詳情／操作彈窗關閉與上下台切換事件
    if (this.els.intermissionDetailModal) {
      this.els.intermissionDetailModal.addEventListener("click", (e) => {
        if (e.target === this.els.intermissionDetailModal) {
          if (this._intermissionDetailOnClose) this._intermissionDetailOnClose();
          else this.closeIntermissionDetailModal();
        }
      });
    }
    if (this.els.btnCloseIntermissionDetail) {
      this.els.btnCloseIntermissionDetail.addEventListener("click", () => {
        if (this._intermissionDetailOnClose) this._intermissionDetailOnClose();
        else this.closeIntermissionDetailModal();
      });
    }
    if (this.els.btnIntermissionDetailPrev) {
      this.els.btnIntermissionDetailPrev.addEventListener("click", () => {
        if (this._intermissionDetailOnPrev) this._intermissionDetailOnPrev();
      });
    }
    if (this.els.btnIntermissionDetailNext) {
      this.els.btnIntermissionDetailNext.addEventListener("click", () => {
        if (this._intermissionDetailOnNext) this._intermissionDetailOnNext();
      });
    }

    // 開始遊戲入口彈窗背景點擊關閉
    if (this.els.startEntryModal) {
      this.els.startEntryModal.addEventListener("click", (e) => {
        if (e.target === this.els.startEntryModal) this.closeStartEntryModal();
      });
    }

    // 重新開始防呆確認彈窗背景點擊關閉
    if (this.els.newgameConfirmModal) {
      this.els.newgameConfirmModal.addEventListener("click", (e) => {
        if (e.target === this.els.newgameConfirmModal) this.closeNewGameConfirmModal();
      });
    }

    // 設定與圖鑑彈窗背景點擊關閉＋分頁切換
    if (this.els.settingsModal) {
      this.els.settingsModal.addEventListener("click", (e) => {
        if (e.target === this.els.settingsModal) this.closeSettingsModal();
      });
    }
    if (this.els.settingsTabs) {
      this.els.settingsTabs.querySelectorAll(".settings-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          window.SFTW.AudioAdapter.playClick();
          this._settingsTab = btn.dataset.stab || "audio";
          this.renderSettingsModal();
        });
      });
    }
  },

  showSaveToast(message) {
    const el = this.els.saveToast;
    if (!el) return;
    el.textContent = message;
    el.classList.remove("hidden");
    clearTimeout(this._saveToastTimer);
    this._saveToastTimer = setTimeout(() => {
      el.classList.add("hidden");
    }, 2400);
  },

  updateContinueButton() {
    if (!window.SFTW.Campaign) return;
    const Campaign = window.SFTW.Campaign;
    const hasSave = Campaign.hasSavedGame();
    const highestSnap = Campaign.getHighestPlaythroughSnapshot ? Campaign.getHighestPlaythroughSnapshot() : null;

    // 1. 標題主按鈕「🚀 開始遊戲」：保持乾淨單一主入口，副標即時顯示目前進度或最高周目摘要
    if (this.els.btnStartGame) {
      const mainSpan = this.els.btnStartGame.querySelector(".continue-main");
      if (mainSpan) mainSpan.textContent = "🚀 開始遊戲";
      if (this.els.startGameSub) {
        if (hasSave) {
          const info = Campaign.getContinueSummary();
          const pt = Campaign.getPlaythroughCount ? Campaign.getPlaythroughCount() : 1;
          const highNote = highestSnap ? ` ｜ 最高第 ${highestSnap.targetPlaythrough} 周目` : "";
          this.els.startGameSub.textContent = `目前進度：第 ${pt} 周目・${info.stageTitle}${highNote}（點此選擇模式）`;
        } else if (highestSnap) {
          this.els.startGameSub.textContent = `已保留最高第 ${highestSnap.targetPlaythrough} 周目繼承資料（點此選擇開局方式）`;
        } else {
          this.els.startGameSub.textContent = "全新戰役・守住外婆的紅豆湯！";
        }
      }
    }

    // 2. 🗼 外婆的試煉塔按鈕：永遠顯示於標題畫面！二周目正式結束前呈鎖定狀態並清楚提示解鎖條件
    if (this.els.btnOpenTower && window.SFTW.Tower) {
      const unlocked = window.SFTW.Tower.isUnlocked();
      this.els.btnOpenTower.classList.remove("hidden");
      this.els.btnOpenTower.classList.toggle("locked", !unlocked);
      const mainSpan = this.els.btnOpenTower.querySelector(".continue-main");
      if (unlocked) {
        if (mainSpan) mainSpan.textContent = "🗼 外婆的試煉塔";
        if (this.els.towerBtnSub) {
          window.SFTW.Tower.load();
          const sd = window.SFTW.Tower.saveData || {};
          const bestW = sd.bestWave || 0;
          const active = window.SFTW.Tower.getActiveRun();
          if (active) {
            this.els.towerBtnSub.textContent = `▶ 進行中：第 ${active.wave} 波（第 ${active.waveTurn || 1} 回）｜歷史最高：第 ${bestW} 波`;
          } else {
            this.els.towerBtnSub.textContent = `完全體 8 機無限波肉鴿挑戰｜歷史最高紀錄：第 ${bestW} 波`;
          }
        }
      } else {
        if (mainSpan) mainSpan.textContent = "🔒 外婆的試煉塔（未解鎖）";
        if (this.els.towerBtnSub) {
          this.els.towerBtnSub.textContent = "通關第二周目（第 26 話真結局）後解鎖！";
        }
      }
    }
  },

  /**
   * 🚀 開啟「開始遊戲」主線入口彈窗（比照試煉塔模式：繼續遊戲 ／ 最高周目重選零件 ／ 重新開始）
   */
  openStartEntryModal(handlers = {}) {
    if (!this.els.startEntryModal || !this.els.startEntryBody || !this.els.startEntryActions || !window.SFTW.Campaign) return;
    const Campaign = window.SFTW.Campaign;
    const hasSave = Campaign.hasSavedGame();
    const info = hasSave ? Campaign.getContinueSummary() : null;
    const curPt = Campaign.getPlaythroughCount ? Campaign.getPlaythroughCount() : 1;
    const highestSnap = Campaign.getHighestPlaythroughSnapshot ? Campaign.getHighestPlaythroughSnapshot() : null;

    let saveSummaryHtml = "";
    if (hasSave && info) {
      const where = (info.scene === "stage" && info.hasBattleSnapshot)
        ? `第 ${info.battleTurn} 回合戰場存檔（${info.battleSaveReason === "manual" ? "手動" : "自動"}）`
        : (info.scene === "intermission" ? "格納室存檔" : "戰場待命");
      saveSummaryHtml = `
        <div class="tower-entry-summary">
          <div>💾 目前進行中進度：<strong>第 ${curPt} 周目・${info.stageTitle}</strong>（${where}）</div>
          <div>💰 持有資金：<strong>${info.gold.toLocaleString()} G</strong> ｜ 🧪 共享 PP：<strong>${(Campaign.getPP ? Campaign.getPP() : 0).toLocaleString()} PP</strong></div>
        </div>
      `;
    } else {
      saveSummaryHtml = `
        <div class="tower-entry-summary">
          <div>💾 目前尚無進行中的主線存檔，請選擇下方的開局方式！</div>
        </div>
      `;
    }

    const highNoteHtml = highestSnap
      ? `<div class="tower-entry-note">🔄 <strong>最高周目保留機制：</strong>周目按鈕僅保留目前最高紀錄（<strong>第 ${highestSnap.targetPlaythrough} 周目</strong>），點選即可重新挑選要攜帶的 <strong>${highestSnap.carryPartsLimit} 件強化零件</strong>並以繼承資源（${Math.round(highestSnap.carryRate * 100)}%）乾淨開局！</div>`
      : `<div class="tower-entry-note">💡 通關第 1 周目（第 25 話）後即可解鎖【🔄 周目繼承模式】，後續只保留目前最高周目資料並可隨時重選攜帶零件！</div>`;

    this.els.startEntryBody.innerHTML = saveSummaryHtml + highNoteHtml;

    const continueSub = hasSave && info
      ? `接續：第 ${curPt} 周目・${info.stageTitle}（💰 ${info.gold.toLocaleString()} G）`
      : "尚無進行中的存檔紀錄";

    let ptBtnHtml = "";
    if (highestSnap) {
      const fChoices = highestSnap.factoryChoices || { 1: [], 2: [], 3: [], 4: [] };
      const fCnt = [1, 2, 3, 4].reduce((acc, g) => acc + ((fChoices[g] && fChoices[g].length) || 0), 0);
      const pct = Math.round((highestSnap.carryRate || 0.2) * 100);
      ptBtnHtml = `
        <button type="button" class="big-btn ngplus-btn start-entry-btn" id="btn-entry-playthrough">
          <span class="continue-main">🔄 第 ${highestSnap.targetPlaythrough} 周目開局（重選攜帶零件）</span>
          <span class="continue-sub">保留工廠 ${fCnt}/12 項・繼承 ${pct}% 資金(${highestSnap.carryGold.toLocaleString()}G)＆PP(${highestSnap.carryPP.toLocaleString()}PP)・自選 ${highestSnap.carryPartsLimit} 零件！</span>
        </button>
      `;
    } else {
      ptBtnHtml = `
        <button type="button" class="big-btn start-entry-btn locked-btn" id="btn-entry-playthrough" disabled>
          <span class="continue-main">🔒 周目繼承模式（尚未解鎖）</span>
          <span class="continue-sub">通關第 1 周目第 25 話後開放，僅保留目前最高周目資料</span>
        </button>
      `;
    }

    this.els.startEntryActions.innerHTML = `
      <button type="button" class="big-btn continue-btn start-entry-btn" id="btn-entry-continue" ${hasSave ? "" : "disabled"}>
        <span class="continue-main">▶ 繼續遊戲</span>
        <span class="continue-sub">${continueSub}</span>
      </button>
      ${ptBtnHtml}
      <button type="button" class="big-btn secondary start-entry-btn" id="btn-entry-restart">
        <span class="continue-main">🆕 重新開始（全新第 1 周目）</span>
        <span class="continue-sub">從第 1 話全新展開（保留圖鑑、成就與最高周目繼承資料）</span>
      </button>
    `;

    const btnCont = document.getElementById("btn-entry-continue");
    const btnPt = document.getElementById("btn-entry-playthrough");
    const btnRest = document.getElementById("btn-entry-restart");
    if (btnCont && hasSave && handlers.onContinue) btnCont.onclick = handlers.onContinue;
    if (btnPt && highestSnap && handlers.onHighestPlaythrough) btnPt.onclick = () => handlers.onHighestPlaythrough(highestSnap);
    if (btnRest && handlers.onRestart) btnRest.onclick = handlers.onRestart;

    this.els.startEntryModal.classList.remove("hidden");
  },

  closeStartEntryModal() {
    if (this.els.startEntryModal) this.els.startEntryModal.classList.add("hidden");
  },

  openHowtoModal() {
    if (!this.els.howtoModal) return;
    this.els.howtoModal.classList.remove("hidden");
  },

  closeHowtoModal() {
    if (!this.els.howtoModal) return;
    this.els.howtoModal.classList.add("hidden");
  },

  openSettingsModal(initialTab = "audio") {
    if (!this.els.settingsModal) return;
    this._settingsTab = initialTab;
    this.renderSettingsModal();
    this.els.settingsModal.classList.remove("hidden");
  },

  closeSettingsModal() {
    if (!this.els.settingsModal) return;
    this.els.settingsModal.classList.add("hidden");
  },

  syncAudioUI() {
    const A = window.SFTW.AudioAdapter;
    if (!A) return;
    A.loadSettings();

    if (this.els.btnSound) {
      this.els.btnSound.textContent = A.enabled ? "🔊 音效" : "🔇 靜音";
    }
    if (this.els.btnToggleBgm) {
      this.els.btnToggleBgm.textContent = A.bgmEnabled ? "🔊 已開啟" : "🔇 已關閉";
      this.els.btnToggleBgm.classList.toggle("on", A.bgmEnabled);
      this.els.btnToggleBgm.classList.toggle("off", !A.bgmEnabled);
    }
    if (this.els.btnToggleSfx) {
      this.els.btnToggleSfx.textContent = A.sfxEnabled ? "🔊 已開啟" : "🔇 已關閉";
      this.els.btnToggleSfx.classList.toggle("on", A.sfxEnabled);
      this.els.btnToggleSfx.classList.toggle("off", !A.sfxEnabled);
    }
    const bgmPct = Math.round(A.bgmVolume * 100);
    const sfxPct = Math.round(A.sfxVolume * 100);
    if (this.els.sliderBgmVol) this.els.sliderBgmVol.value = String(bgmPct);
    if (this.els.sliderSfxVol) this.els.sliderSfxVol.value = String(sfxPct);
    if (this.els.valBgmVol) this.els.valBgmVol.textContent = `${bgmPct}%`;
    if (this.els.valSfxVol) this.els.valSfxVol.textContent = `${sfxPct}%`;
    if (this.els.settingsBgmTrack) {
      this.els.settingsBgmTrack.textContent = `目前曲目：${A.getTrackLabel()}`;
    }
  },

  renderSettingsModal() {
    const tab = this._settingsTab || "audio";
    if (this.els.settingsTabs) {
      this.els.settingsTabs.querySelectorAll(".settings-tab-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.stab === tab);
      });
    }
    if (this.els.settingsAudioPane) {
      this.els.settingsAudioPane.classList.toggle("hidden", tab !== "audio");
    }
    if (this.els.settingsCodexPane) {
      this.els.settingsCodexPane.classList.toggle("hidden", tab !== "codex");
    }

    if (tab === "audio") {
      this.syncAudioUI();
    } else if (this.els.settingsCodexPane) {
      this.renderCodexInto(this.els.settingsCodexPane, this._settingsCodexSubTab, (nextSub) => {
        window.SFTW.AudioAdapter.playClick();
        this._settingsCodexSubTab = nextSub;
        this.renderSettingsModal();
      });
    }
  },

  /**
   * 渲染左側測試用「本關劇本檢視器」（分類呈現：開場前／增援／說得／宿敵交戰／擊墜／關卡結束後，並支援一鍵試播）
   */
  renderScriptViewer(stage, onPreviewDialogue) {
    if (window.SFTW.isTestToolEnabled && !window.SFTW.isTestToolEnabled("stageScriptViewer")) {
      if (this.els.scriptViewerFloat) {
        this.els.scriptViewerFloat.classList.add("hidden");
        this.els.scriptViewerFloat.style.display = "none";
      }
      return;
    }
    if (!this.els.scriptViewerBody || !stage) return;

    const sections = [];

    if (stage.prologueDialogue && stage.prologueDialogue.length) {
      sections.push({
        title: "🎬 關卡開始前（序章／戰前劇情）",
        lines: stage.prologueDialogue
      });
    }

    for (const ev of stage.scriptedEvents || []) {
      const merged = [...(ev.dialogueBefore || []), ...(ev.dialogueAfter || [])];
      if (!merged.length) continue;
      sections.push({
        title: ev.label || `💥 特殊劇情事件（第 ${ev.turn} 回合）`,
        lines: merged
      });
    }

    for (const r of stage.reinforcements || []) {
      if (!r.dialogue || !r.dialogue.length) continue;
      let when = "增援事件";
      if (r.trigger === "playerPhaseStart") when = `第 ${r.turn} 回合・我方階段開始`;
      else if (r.trigger === "enemyPhaseStart") when = `第 ${r.turn} 回合・敵方階段開始`;
      else if (r.trigger === "onUnitDefeated") when = `擊破特定目標時`;
      else if (r.trigger === "onEnterArea") when = r.transformUnitId ? `指揮艇抵達紅豆湯實驗室換乘二號機` : `踏入特定防線區域時`;
      const combinedReinfLines = Array.isArray(r.enemyDialogue) && r.enemyDialogue.length
        ? [...r.dialogue, ...r.enemyDialogue]
        : r.dialogue;
      sections.push({
        title: `⚡ 關卡中事件（${when}）`,
        lines: combinedReinfLines
      });
    }

    if (stage.thirdRunClonePrologue && stage.thirdRunClonePrologue.length) {
      sections.push({
        title: "🎬 三周目序章（幻火複製體外婆登場）",
        lines: stage.thirdRunClonePrologue
      });
    }

    if (stage.thirdRunGrandmaDialogue && stage.thirdRunGrandmaDialogue.length) {
      sections.push({
        title: "👑 三周目限定（外婆親臨第 8 話永久入隊）",
        lines: stage.thirdRunGrandmaDialogue
      });
    }

    for (const p of stage.persuasions || []) {
      if (!p.dialogue || !p.dialogue.length) continue;
      sections.push({
        title: `💬 說得劇情（${p.newPilotName || p.targetUnitId}）`,
        lines: p.dialogue
      });
    }

    if (stage.multiPersuadeLines && typeof stage.multiPersuadeLines === "object") {
      for (const [uid, lines] of Object.entries(stage.multiPersuadeLines)) {
        if (!Array.isArray(lines) || !lines.length) continue;
        const tpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[uid];
        const name = tpl ? tpl.pilotName : (lines[0].speaker || uid);
        sections.push({
          title: `💬 溫柔說得專屬台詞（${name}）`,
          lines
        });
      }
    }

    if (stage.persuadeCompleteDialogue && stage.persuadeCompleteDialogue.length) {
      sections.push({
        title: "✨ 4 人說得達成（孤獨心防結界瓦解）",
        lines: stage.persuadeCompleteDialogue
      });
    }

    if (stage.halfHpDialogue && stage.halfHpDialogue.length) {
      sections.push({
        title: "🕯️ P2 半血 50% 劇情（好想奶奶……外婆接手收尾）",
        lines: stage.halfHpDialogue
      });
    }

    for (const bd of stage.battleDialogues || []) {
      if (!bd.dialogue || !bd.dialogue.length) continue;
      sections.push({
        title: `⚔️ 宿敵交戰：${bd.label || bd.id}`,
        lines: bd.dialogue
      });
    }

    const retMap = stage.unitRetreatDialogues || {};
    for (const [k, lines] of Object.entries(retMap)) {
      if (!lines || !lines.length) continue;
      const tpl = window.SFTW.UnitTemplates[k];
      const name = tpl ? tpl.pilotName : (lines[0].speaker || k);
      sections.push({
        title: `💨 半血撤退對話（${name}）`,
        lines
      });
    }

    const defMap = stage.unitDefeatDialogues || {};
    for (const [k, lines] of Object.entries(defMap)) {
      if (!lines || !lines.length) continue;
      const tpl = window.SFTW.UnitTemplates[k];
      const name = tpl ? tpl.pilotName : (lines[0].speaker || k);
      sections.push({
        title: `💥 擊墜當下對話（${name}）`,
        lines
      });
    }

    if (stage.victoryDialogue && stage.victoryDialogue.length) {
      const combinedVictory = stage.victoryCutscene && Array.isArray(stage.victoryCutscene.beforeEncircle)
        ? [...stage.victoryCutscene.beforeEncircle, ...stage.victoryDialogue]
        : stage.victoryDialogue;
      sections.push({
        title: stage.victoryCutscene
          ? "🏆 關卡結束後（帝國大軍包圍演出＆撤退劇情）"
          : "🏆 關卡結束後（過關與入隊劇情）",
        lines: combinedVictory
      });
    }

    if (stage.ngPlusVictoryDialogue && stage.ngPlusVictoryDialogue.length) {
      sections.push({
        title: "🕯️ 二周目戰後專屬劇情（真結局伏筆／銜接第 26 話）",
        lines: stage.ngPlusVictoryDialogue
      });
    }

    const html = sections.map((sec, idx) => {
      const linesHtml = sec.lines.map(l => {
        const fac = l.faction || (l.side === "left" ? "player" : l.side === "right" ? "enemy" : "neutral");
        const sceneBar = l.scene ? `<div class="script-scene-divider">${l.scene}</div>` : "";
        return `
          ${sceneBar}
          <div class="script-line-row">
            <span class="script-speaker-tag ${fac}">${l.speaker}</span>${l.text}
          </div>
        `;
      }).join("");

      return `
        <div class="script-sec-card">
          <div class="script-sec-head">
            <span class="script-sec-title">${sec.title}</span>
            <button type="button" class="script-preview-btn" data-secidx="${idx}">▶ 試播</button>
          </div>
          ${linesHtml}
        </div>
      `;
    }).join("");

    this.els.scriptViewerBody.innerHTML = html || `<div class="rival-hint-item">本關尚無劇本內容</div>`;

    this.els.scriptViewerBody.querySelectorAll(".script-preview-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const sec = sections[Number(btn.dataset.secidx)];
        if (sec && onPreviewDialogue) onPreviewDialogue(sec.lines);
      });
    });
  },

  renderRivalHintFloat(state) {
    if (window.SFTW.isTestToolEnabled && !window.SFTW.isTestToolEnabled("rivalHintFloat")) {
      if (this.els.rivalHintFloat) {
        this.els.rivalHintFloat.classList.add("hidden");
        this.els.rivalHintFloat.style.display = "none";
      }
      return;
    }
    if (!this.els.rivalHintBody || !state || !state.stage) return;
    const stage = state.stage;
    const bds = stage.battleDialogues || [];
    const pers = stage.persuasions || [];
    const rows = [];

    if (bds.length > 0) {
      rows.push(`<div class="rival-hint-tag">⚔️ 宿敵首次交戰對話</div>`);
      for (let i = 0; i < bds.length; i++) {
        const bd = bds[i];
        const bid = bd.id || `bd_${i}`;
        const done = state.triggeredBattleDialogues && state.triggeredBattleDialogues.has(bid);
        const label = bd.label || `${bd.unitA} vs ${bd.unitB}`;
        rows.push(`
          <div class="rival-hint-item ${done ? "done" : ""}">
            <span>${done ? "✅" : "⬜"}</span>
            <span>${label}</span>
          </div>
        `);
      }
    }

    if (pers.length > 0) {
      rows.push(`<div class="rival-hint-tag">💬 說得事件</div>`);
      for (const p of pers) {
        const done = state.triggeredPersuasions && state.triggeredPersuasions.has(p.id);
        const spTpl = window.SFTW.UnitTemplates[p.speakerTemplateId];
        const tgTpl = window.SFTW.UnitTemplates[p.unlockTemplateId];
        const spName = spTpl ? spTpl.pilotName.split("・")[0] : p.speakerTemplateId;
        const tgName = tgTpl ? tgTpl.pilotName.split("・")[0] : p.targetUnitId;
        rows.push(`
          <div class="rival-hint-item ${done ? "done" : ""}">
            <span>${done ? "✅" : "⬜"}</span>
            <span>${spName} 靠近 ${tgName}（相鄰 1 格）</span>
          </div>
        `);
      }
    }

    if (rows.length === 0) {
      rows.push(`<div class="rival-hint-item">本關尚無設定特殊宿敵事件</div>`);
    }

    this.els.rivalHintBody.innerHTML = rows.join("");
  },

  formatStageObjectives(stage, state = null) {
    const raw = (stage && stage.objectiveText) ? String(stage.objectiveText) : "全滅敵軍";
    // 清理勝利條件文字（移除前綴與括號內敗北說明）
    let winText = raw
      .replace(/^勝利條件[:：]\s*/, "")
      .replace(/[（(][^）)]*敗北[:：][^）)]*[）)]/g, "")
      .replace(/[（(]敗北[:：][^）)]*[）)]/g, "")
      .trim();
    if (!winText) winText = "全滅敵軍";

    // 依 game.js checkWinLoss 實際規則組合精準的失敗條件，避免玩家誤判！
    const shortNameMap = {
      redhood: "小紅帽",
      grandma_ally: "外婆",
      pinocchio: "皮諾丘",
      brickpig: "豬三弟",
      strawpig: "豬大哥",
      woodpig: "豬二哥",
      scarecrow: "稻草人",
      tinman: "錫鐵人",
      lion: "膽小獅",
      cinderella: "灰姑娘",
      sleepingbeauty: "睡美人",
      snowwhite: "白雪公主",
      mermaid: "人魚公主",
      alice: "愛麗絲",
      hansel: "糖果屋兄妹",
      gretel: "糖果屋兄妹"
    };
    const protectedIds = [];
    if (!stage.allowRedhoodDefeat) protectedIds.push("redhood");
    const protectSource = Array.isArray(stage.protectedUnits)
      ? stage.protectedUnits
      : [].concat(stage.forcedUnits || [], stage.stageGuestUnits || []);
    for (const uid of protectSource) {
      if (uid === "redhood" && stage.allowRedhoodDefeat) continue;
      if (!protectedIds.includes(uid)) protectedIds.push(uid);
    }
    const protectedNames = [];
    for (const uid of protectedIds) {
      const n = shortNameMap[uid] || uid;
      if (!protectedNames.includes(n)) protectedNames.push(n);
    }

    let loseText = "我方全滅";
    if (protectedNames.length === 1) {
      loseText = `${protectedNames[0]}被擊墜或我方全滅`;
    } else if (protectedNames.length >= 2) {
      loseText = `${protectedNames.join("、")}任一被擊墜或我方全滅`;
    }
    if (Array.isArray(stage.forbidDefeatEnemyIds) && stage.forbidDefeatEnemyIds.length > 0) {
      loseText += "，或誤將敵對豬大哥擊墜";
    }
    if (stage.minAliveBeforePersuade > 0) {
      const mTarget = state && state.units && stage.multiPersuadeTargetId
        ? state.units.find(u => u.id === stage.multiPersuadeTargetId)
        : null;
      const reqCnt = stage.multiPersuadeRequired || 4;
      const persuadeDone = !!(mTarget && Array.isArray(mTarget.persuadedByIds) && mTarget.persuadedByIds.length >= reqCnt);
      if (!persuadeDone) {
        loseText += `，或完成 ${reqCnt} 人說得前存活少於 ${stage.minAliveBeforePersuade} 架`;
      }
    }
    return { winText, loseText };
  },

  renderHud(state) {
    this.els.hudStageName.textContent = state.stage.shortTitle;
    this.els.hudTurn.textContent = `TURN ${state.turn}`;
    const objParts = this.formatStageObjectives(state.stage, state);
    if (this.els.hudObjectiveWin && this.els.hudObjectiveLose) {
      this.els.hudObjectiveWin.textContent = state.dynamicObjectiveText
        ? state.dynamicObjectiveText
        : `🏆 勝利條件：${objParts.winText}`;
      this.els.hudObjectiveLose.textContent = `💀 失敗條件：${objParts.loseText}`;
    } else if (this.els.hudObjective) {
      this.els.hudObjective.textContent = state.dynamicObjectiveText || state.stage.objectiveText;
    }
    this.els.hudPhase.textContent = state.phase === "player" ? "我方階段" : "敵方階段";
    this.els.hudPhase.className = `phase-badge ${state.phase}`;
    this.els.btnEndTurn.disabled = state.phase !== "player" || state.busy;

    const isTowerStage = !!(state.stage && state.stage.isTowerStage);
    if (isTowerStage) {
      if (this.els.hudGold) this.els.hudGold.classList.add("hidden");
      if (this.els.hudPp) this.els.hudPp.classList.add("hidden");
      if (this.els.hudTowerInfo) {
        const wave = state.towerWave || 1;
        const wTurn = state.towerWaveTurn || 1;
        const lim = state.stage.towerEnrageLimit || 8;
        this.els.hudTowerInfo.classList.remove("hidden", "warn", "enraged");
        if (wTurn <= lim) {
          const left = lim - wTurn + 1;
          this.els.hudTowerInfo.textContent = `🌊 第 ${wave} 波 ｜ ⏱️ 狂暴倒數 ${left} 回`;
          if (left === 1) this.els.hudTowerInfo.classList.add("warn");
        } else {
          const over = wTurn - lim;
          this.els.hudTowerInfo.textContent = `🌊 第 ${wave} 波 ｜ 💢 超時狂暴 敵攻 +${over * 15}%`;
          this.els.hudTowerInfo.classList.add("enraged");
        }
      }
      if (this.els.btnTowerBuffs) {
        const agg = window.SFTW.Tower ? window.SFTW.Tower.aggregateBuffs(state.towerBuffs || {}) : { totalBuffStacks: 0 };
        this.els.btnTowerBuffs.classList.remove("hidden");
        this.els.btnTowerBuffs.textContent = `🃏 已獲 BUFF (${agg.totalBuffStacks})`;
      }
    } else {
      if (this.els.hudGold) this.els.hudGold.classList.remove("hidden");
      if (this.els.hudPp) this.els.hudPp.classList.remove("hidden");
      if (this.els.hudTowerInfo) this.els.hudTowerInfo.classList.add("hidden");
      if (this.els.btnTowerBuffs) this.els.btnTowerBuffs.classList.add("hidden");
      const baseGold = window.SFTW.Campaign ? window.SFTW.Campaign.getGold() : 0;
      this.els.hudGold.textContent = `💰 ${baseGold.toLocaleString()} G`;
      if (this.els.hudPp) {
        const basePP = (window.SFTW.Campaign && window.SFTW.Campaign.getPP) ? window.SFTW.Campaign.getPP() : 0;
        this.els.hudPp.textContent = `🧪 ${basePP.toLocaleString()} PP`;
      }
    }
  },

  renderBoard(state, onTileClick) {
    const board = this.els.board;
    board.innerHTML = "";
    const { stage, units, selectedUnitId, selectedTile, highlights } = state;

    // 動態支援 15×15 等任意大小棋盤格，並依關卡切換六大經典機戰生態主題！
    const biome = window.SFTW.getStageBiome ? window.SFTW.getStageBiome(stage.id) : "forest";
    board.dataset.biome = biome;
    if (board.parentElement) board.parentElement.dataset.biome = biome;
    board.classList.toggle("board-15", stage.width >= 15 || stage.height >= 15);
    board.style.gridTemplateColumns = `repeat(${stage.width}, var(--tile-size))`;
    board.style.gridTemplateRows = `repeat(${stage.height}, var(--tile-size))`;

    const moveSet = new Set((highlights.move || []).map(t => `${t.x},${t.y}`));
    const enemyMoveSet = new Set((highlights.enemyMove || []).map(t => `${t.x},${t.y}`));
    const attackSet = new Set((highlights.attack || []).map(t => `${t.x},${t.y}`));
    const targetSet = new Set((highlights.targets || []).map(t => `${t.x},${t.y}`));
    const threatSet = new Set((highlights.threat || []).map(t => `${t.x},${t.y}`));
    const repairSet = new Set((highlights.repair || []).map(t => `${t.x},${t.y}`));

    for (let y = 0; y < stage.height; y++) {
      for (let x = 0; x < stage.width; x++) {
        const terrain = window.SFTW.Grid.getTerrain(stage, x, y);
        const tile = document.createElement("div");
        const k = `${x},${y}`;
        const altCls = ((x + y) % 2 === 1) ? " tile-alt" : "";
        tile.className = `tile terrain-${terrain.id}${altCls}`;
        tile.dataset.x = x;
        tile.dataset.y = y;

        const unit = window.SFTW.Grid.getUnitAt(units, x, y);
        if (terrain.id === "house" && !unit) {
          const hTag = document.createElement("span");
          hTag.className = "house-label-tag";
          hTag.textContent = "外婆家";
          tile.appendChild(hTag);
        }
        if (unit && unit.id === selectedUnitId) tile.classList.add("selected");
        if (!unit && selectedTile && selectedTile.x === x && selectedTile.y === y) {
          tile.classList.add("terrain-cursor");
        }
        if (moveSet.has(k)) tile.classList.add("move-range");
        if (enemyMoveSet.has(k)) tile.classList.add("enemy-move-range");
        if (attackSet.has(k)) tile.classList.add("attack-range");
        if (targetSet.has(k)) tile.classList.add("attack-target");
        if (threatSet.has(k)) tile.classList.add("threat-range");
        if (repairSet.has(k)) tile.classList.add("repair-target");

        // 目標格金色光標（例如第 7 話外婆家：引導小紅帽指揮艇移動上去開出二號機！）
        const objTile = stage.objectiveTile;
        const showObjMarker = objTile
          && objTile.x === x
          && objTile.y === y
          && (!objTile.hideAfterEventId || !state.triggeredReinforcements.has(objTile.hideAfterEventId));
        if (showObjMarker) {
          tile.classList.add("objective-tile");
          const marker = document.createElement("div");
          marker.className = "objective-marker-tag";
          marker.textContent = `🎯 ${objTile.label || "目標"}`;
          tile.appendChild(marker);
        }

        if (unit) {
          const allyCls = unit.faction === "player" ? "ally" : "enemy";
          const bossFrameCls = unit.faction === "enemy" && unit.bossTier === "main"
            ? "boss-main-frame"
            : unit.faction === "enemy" && unit.bossTier === "sub"
              ? "boss-sub-frame"
              : "";
          const badgeCls = unit.faction === "enemy" && unit.bossTier === "main"
            ? "boss-main"
            : unit.faction === "enemy" && unit.bossTier === "sub"
              ? "boss-sub"
              : allyCls;

          const token = document.createElement("div");
          const spawnCls = unit.justSpawned ? "spawn-flash" : "";
          token.className = `unit-token ${allyCls}-frame ${bossFrameCls} ${spawnCls} ${unit.hasActed ? "acted" : ""}`;

          const hpPct = Math.max(0, Math.round((unit.hp / unit.maxHp) * 100));
          const buffIcons = [];
          if (unit.statDebuff) buffIcons.push(unit.statDebuff.icon || "😨");
          if (unit.statBuff) buffIcons.push(unit.statBuff.icon || "💢");
          if (unit.holdPosition) buffIcons.push("⏸");
          if (unit.buffs.soul) buffIcons.push("🌟");
          if (unit.buffs.hotblood) buffIcons.push("🔥");
          if (unit.buffs.surehit) buffIcons.push("🎯");
          if (unit.buffs.focus) buffIcons.push("👁️");
          if (unit.buffs.accel) buffIcons.push("⚡");
          if (unit.buffs.snipe) buffIcons.push("🔭");
          if (unit.buffs.ironwall) buffIcons.push("🛡️");
          if (unit.buffs.flash) buffIcons.push("💨");
          if (unit.buffs.luck) buffIcons.push("🍀");

          const dropInfo = (unit.faction === "enemy" && unit.dropPartId && window.SFTW.getPartInfo)
            ? window.SFTW.getPartInfo(unit.dropPartId)
            : null;
          const dropBadgeHtml = dropInfo
            ? `<span class="unit-drop-badge" title="🎁 擊破掉落：${dropInfo.name}（${dropInfo.desc}）">🎁</span>`
            : "";

          token.innerHTML = `
            ${window.SFTW.getSpriteSvg(unit.spriteId)}
            <span class="unit-tag-badge ${badgeCls}">${unit.shortTag}</span>
            ${dropBadgeHtml}
            ${buffIcons.length ? `<span class="unit-buff-dot">${buffIcons.join("")}</span>` : ""}
            <div class="unit-hp-mini">
              <div class="unit-hp-mini-fill ${allyCls}" style="width:${hpPct}%"></div>
            </div>
          `;
          tile.appendChild(token);
        }

        tile.addEventListener("click", () => onTileClick(x, y));
        board.appendChild(tile);
      }
    }
  },

  renderSummary(state) {
    const unit = state.units.find(u => u.id === state.selectedUnitId && u.hp > 0);
    if (unit) {
      this.els.summaryEmpty.classList.add("hidden");
      this.els.terrainInfoCard.classList.add("hidden");
      this.els.summaryContent.classList.remove("hidden");

      this.els.summaryPortrait.innerHTML = window.SFTW.getSpriteSvg(unit.spriteId);
      const roleBadge = window.SFTW.getRoleBadge ? window.SFTW.getRoleBadge(unit.roleType) : "";
      this.els.summaryUnitName.textContent = `${unit.mechName}  ${roleBadge}`;
      const moveVal = window.SFTW.Grid.getEffectiveMove(unit);
      let killSuffix = "";
      if (unit.faction === "player") {
        const Camp = window.SFTW.Campaign;
        const kCnt = (Camp && Camp.getPilotKills) ? Camp.getPilotKills(unit.templateId) : (unit.kills || 0);
        const isAce = !!(Camp && Camp.isPilotAce ? Camp.isPilotAce(unit.templateId) : unit.isAce);
        killSuffix = ` ｜ ${isAce ? "👑" : "💀"} ${kCnt} 殺`;
      }
      this.els.summaryPilotName.textContent = `駕駛：${unit.pilotName} Lv.${unit.level || 1} ｜ 🦶 移動力 ${moveVal} 格${killSuffix}`;

      const pillHtmls = [];
      if (unit.statDebuff) {
        pillHtmls.push(`<span class="buff-pill debuff">${unit.statDebuff.icon || "😨"} ${unit.statDebuff.label}</span>`);
      }
      if (unit.statBuff) {
        pillHtmls.push(`<span class="buff-pill stat-up">${unit.statBuff.icon || "💢"} ${unit.statBuff.label}</span>`);
      }
      if (unit.holdPosition) {
        pillHtmls.push(`<span class="buff-pill hold">⏸ 後方待命（副指揮未擊破）</span>`);
      }
      if (unit.buffs.soul) pillHtmls.push(`<span class="buff-pill">🌟 魂 ×2.2</span>`);
      if (unit.buffs.hotblood) pillHtmls.push(`<span class="buff-pill">🔥 熱血</span>`);
      if (unit.buffs.surehit) pillHtmls.push(`<span class="buff-pill">🎯 必中</span>`);
      if (unit.buffs.focus) pillHtmls.push(`<span class="buff-pill">👁️ 集中 +30%</span>`);
      if (unit.buffs.accel) pillHtmls.push(`<span class="buff-pill">⚡ 加速</span>`);
      if (unit.buffs.snipe) pillHtmls.push(`<span class="buff-pill">🔭 狙擊 +1</span>`);
      if (unit.buffs.ironwall) pillHtmls.push(`<span class="buff-pill">🛡️ 鐵壁</span>`);
      if (unit.buffs.flash) pillHtmls.push(`<span class="buff-pill">💨 必閃</span>`);
      if (unit.buffs.luck) pillHtmls.push(`<span class="buff-pill">🍀 幸運 ×2</span>`);
      this.els.summaryBuffs.innerHTML = pillHtmls.join("");

      const hpPct = Math.round((unit.hp / unit.maxHp) * 100);
      this.els.summaryHpBar.style.width = `${hpPct}%`;
      this.els.summaryHpBar.classList.toggle("low", hpPct <= 35 || !!unit.statDebuff);
      this.els.summaryHpVal.textContent = unit.statDebuff
        ? `${unit.hp}/${unit.maxHp} ▼`
        : (unit.statBuff ? `${unit.hp}/${unit.maxHp} ▲` : `${unit.hp}/${unit.maxHp}`);
      this.els.summaryHpVal.style.color = unit.statDebuff ? "#fb7185" : (unit.statBuff ? "#4ade80" : "");

      if (unit.maxSp > 0) {
        this.els.summarySpRow.classList.remove("hidden");
        const spPct = Math.round((unit.sp / unit.maxSp) * 100);
        this.els.summarySpBar.style.width = `${spPct}%`;
        this.els.summarySpVal.textContent = `${unit.sp}/${unit.maxSp}`;
      } else {
        this.els.summarySpRow.classList.add("hidden");
      }

      const terrain = window.SFTW.Grid.getTerrain(state.stage, unit.x, unit.y);
      const bonusTxt = terrain.defBonus > 0 || terrain.evaBonus > 0
        ? `（防禦+${terrain.defBonus}% / 迴避+${terrain.evaBonus}%）`
        : "（無地形加成）";
      const dropInfo = (unit.faction === "enemy" && unit.dropPartId && window.SFTW.getPartInfo)
        ? window.SFTW.getPartInfo(unit.dropPartId)
        : null;
      const dropLine = dropInfo
        ? `<div class="summary-drop-tag">🎁 擊破掉落：<strong>${dropInfo.icon} ${dropInfo.name}</strong>（${dropInfo.desc}）</div>`
        : "";
      const eqParts = (unit.faction === "player" && Array.isArray(unit.equippedParts))
        ? unit.equippedParts.filter(Boolean).map(pid => window.SFTW.getPartInfo && window.SFTW.getPartInfo(pid)).filter(Boolean)
        : [];
      const eqLine = eqParts.length > 0
        ? `<div class="summary-parts-tag">🧩 裝備零件：${eqParts.map(p => `${p.icon}${p.name}`).join("、")}</div>`
        : "";
      let skillLine = "";
      if (unit.faction === "player" && window.SFTW.getUnitSkillProfile) {
        const prof = window.SFTW.getUnitSkillProfile(unit);
        const pTxt = prof && prof.personal ? `🌟 固有：${prof.personal.icon}${prof.personal.name}` : "";
        const cTxt = (prof && prof.commons && prof.commons.length > 0)
          ? ` ｜ ⭐ 共通(${prof.commons.length}/6)：${prof.commons.map(c => `${c.icon}${c.name}`).join("、")}`
          : "";
        if (pTxt || cTxt) {
          skillLine = `<div class="summary-skills-tag">${pTxt}${cTxt}</div>`;
        }
      }
      this.els.summaryTerrain.innerHTML = `所在地形：${terrain.icon || ""} ${terrain.name}${bonusTxt}${dropLine}${eqLine}${skillLine}`;
      return;
    }

    // 點選地形時顯示詳細地形簡報卡
    if (state.selectedTile) {
      const { x, y } = state.selectedTile;
      const t = window.SFTW.Grid.getTerrain(state.stage, x, y);
      this.els.summaryEmpty.classList.add("hidden");
      this.els.summaryContent.classList.add("hidden");
      this.els.terrainInfoCard.classList.remove("hidden");

      const moveText = t.passable ? `${t.moveCost} 格` : "不可通行";
      this.els.terrainInfoCard.innerHTML = `
        <div class="terrain-card-head">
          <div class="terrain-card-title">${t.icon || "🗺️"} ${t.name}</div>
          <span class="terrain-card-coord">座標 (${x + 1}, ${y + 1})</span>
        </div>
        <div class="terrain-card-stats">
          <div class="stat-box">
            <div class="stat-box-label">移動消耗</div>
            <div class="stat-box-val" style="font-size:14px;color:${t.passable ? "#7dd3fc" : "#fb7185"};">${moveText}</div>
          </div>
          <div class="stat-box">
            <div class="stat-box-label">防禦加成</div>
            <div class="stat-box-val" style="font-size:14px;color:${t.defBonus > 0 ? "#4ade80" : "#94a3b8"};">+${t.defBonus}%</div>
          </div>
          <div class="stat-box">
            <div class="stat-box-label">迴避加成</div>
            <div class="stat-box-val" style="font-size:14px;color:${t.evaBonus > 0 ? "#fde047" : "#94a3b8"};">+${t.evaBonus}%</div>
          </div>
        </div>
        <div class="terrain-card-desc">${t.desc || ""}</div>
      `;
      return;
    }

    this.els.summaryEmpty.classList.remove("hidden");
    this.els.summaryContent.classList.add("hidden");
    this.els.terrainInfoCard.classList.add("hidden");
  },

  renderCommands(title, buttons, extraHeaderHtml = "") {
    this.els.commandTitle.textContent = title;
    const container = this.els.commandList;
    container.innerHTML = "";
    const hasStacked = Array.isArray(buttons) && buttons.some(b => Array.isArray(b.chips) && b.chips.length > 0);
    container.classList.toggle("stacked-mode", hasStacked);

    if (extraHeaderHtml) {
      const info = document.createElement("div");
      info.innerHTML = extraHeaderHtml;
      container.appendChild(info);
    }

    if (!buttons || buttons.length === 0) {
      if (!extraHeaderHtml) {
        container.innerHTML = `<div class="command-hint">請點擊棋盤上的機體以進行操作，或點擊地形查看加成</div>`;
      }
      return;
    }

    for (const b of buttons) {
      const btn = document.createElement("button");
      const isStacked = Array.isArray(b.chips) && b.chips.length > 0;
      btn.className = `cmd-btn ${isStacked ? "stacked" : ""} ${b.cls || ""}`;
      btn.disabled = !!b.disabled;

      if (isStacked) {
        const chipsHtml = b.chips.map(c =>
          `<span class="cmd-chip ${c.cls || ""}">${c.text}</span>`
        ).join("");
        btn.innerHTML = `
          <div class="cmd-btn-top">
            <span>${b.label}</span>
            ${b.sub ? `<span class="cmd-sub">${b.sub}</span>` : ""}
          </div>
          <div class="cmd-btn-chips">${chipsHtml}</div>
        `;
      } else {
        btn.innerHTML = `<span>${b.label}</span>${b.sub ? `<span class="cmd-sub">${b.sub}</span>` : ""}`;
      }

      btn.addEventListener("click", b.onClick);
      container.appendChild(btn);
    }
  },

  addLog(text, important = false) {
    const div = document.createElement("div");
    div.className = `log-entry ${important ? "important" : ""}`;
    div.textContent = text;
    this.els.battleLog.prepend(div);
  },

  clearLog() {
    this.els.battleLog.innerHTML = "";
  },

  showPhaseBanner(turn, phase) {
    return new Promise(resolve => {
      window.SFTW.AudioAdapter.playPhase(phase === "enemy");
      const banner = this.els.phaseBanner;
      banner.className = `phase-banner ${phase}`;
      this.els.phaseBannerSub.textContent = `TURN ${turn}`;
      this.els.phaseBannerMain.textContent = phase === "player" ? "PLAYER PHASE" : "ENEMY PHASE";
      const inner = banner.querySelector(".phase-banner-inner");
      inner.style.animation = "none";
      void inner.offsetWidth;
      inner.style.animation = "";
      setTimeout(() => {
        banner.classList.add("hidden");
        resolve();
      }, 1250);
    });
  },

  showSpiritToast(unit, spirit, quote) {
    this.els.spiritToastPortrait.innerHTML = window.SFTW.getPilotSvg(unit.spriteId);
    this.els.spiritToastName.textContent = `${spirit.icon} ${unit.pilotName} 發動【${spirit.name}】！`;
    this.els.spiritToastQuote.textContent = quote || spirit.desc;
    this.els.spiritToast.classList.remove("hidden");
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this.els.spiritToast.classList.add("hidden");
    }, 2400);
  },

  /**
   * 戰鬥／修理結束後的「金幣／修理／經驗值／升級」確認視窗（由玩家手動點掉）
   */
  showCombatRewardModal({ goldReward, expResult, allyUnit, enemyKilled, repairInfo } = {}) {
    return new Promise(resolve => {
      const blocks = [];

      if (goldReward && (goldReward.bounty > 0 || goldReward.ppGain > 0 || goldReward.droppedPart)) {
        const badgeParts = [];
        if (goldReward.isLuck) badgeParts.push(`<span style="color:#4ade80;">🍀 幸運 +100%</span>`);
        if (goldReward.aceGoldBonusPct > 0) {
          badgeParts.push(`<span style="color:#fbbf24;">👑 ${goldReward.aceGoldName || "ACE"} +${Math.round(goldReward.aceGoldBonusPct * 100)}%</span>`);
        }
        if (goldReward.partGoldBonusPct > 0) {
          badgeParts.push(`<span style="color:#c084fc;">🧩 海盜羅盤 +${Math.round(goldReward.partGoldBonusPct * 100)}%</span>`);
        }
        const bonusBadge = badgeParts.length > 0
          ? ` <span style="font-size:13px;">（${badgeParts.join(" ＋ ")}）</span>`
          : "";
        const ppSubLine = goldReward.ppGain > 0
          ? `<div style="font-size:13px;font-weight:800;color:#d8b4fe;margin-top:4px;">🧪 獲得共享 PP：+${goldReward.ppGain} PP（目前總 PP：${(goldReward.newTotalPP || 0).toLocaleString()}）</div>`
          : "";
        blocks.push(`
          <div class="reward-gold-card">
            <div style="font-size:16px;font-weight:900;color:#fde047;">💰 擊墜獎金！獲得 +${(goldReward.bounty || 0).toLocaleString()} G${bonusBadge}</div>
            <div style="font-size:12px;color:#fef3c7;margin-top:4px;">已即時存入財產，目前持有總資金：<strong>${(goldReward.newTotalGold || 0).toLocaleString()} G</strong></div>
            ${ppSubLine}
          </div>
        `);
        if (goldReward.droppedPart) {
          const dp = goldReward.droppedPart;
          blocks.push(`
            <div class="reward-part-card">
              <div style="font-size:12px;font-weight:800;color:#fde68a;">🎁 擊破戰利品！獲得強化零件（${dp.tierLabel}）</div>
              <div style="font-size:17px;font-weight:900;color:#fff;margin-top:3px;">${dp.icon} ${dp.name}</div>
              <div style="font-size:12px;color:#bae6fd;margin-top:2px;">效果：${dp.desc}（已自動存入整備室背包！）</div>
            </div>
          `);
        }
      }

      if (repairInfo) {
        const ri = repairInfo;
        blocks.push(`
          <div class="reward-gold-card" style="border-color:#4ade80;background:linear-gradient(135deg,rgba(34,197,94,0.18),rgba(14,165,233,0.12));">
            <div style="font-size:12px;color:#86efac;font-weight:800;">🔧 現場應急修理完成</div>
            <div style="font-size:18px;font-weight:900;color:#4ade80;margin-top:3px;">${ri.targetName}（Lv.${ri.targetLevel}）回復 +${ri.actualHeal} HP</div>
            <div style="font-size:12px;color:#cbd5e1;margin-top:2px;">目前 HP：${ri.afterHp} / ${ri.maxHp}（依目標等級差計算支援經驗值）</div>
          </div>
        `);
      }

      if (expResult && allyUnit) {
        const isMaxLv = !!expResult.isMaxLevel || expResult.newLevel >= (window.SFTW.MAX_PILOT_LEVEL || 30);
        const expPct = isMaxLv ? 100 : Math.min(100, Math.round((expResult.currentExp / expResult.expToNext) * 100));
        const reasonTag = repairInfo
          ? `修理 Lv.${repairInfo.targetLevel} 友機支援經驗`
          : (enemyKilled ? "擊破敵機獎賞" : "戰鬥交鋒經驗");
        blocks.push(`
          <div class="reward-exp-card">
            <div class="reward-exp-head">
              <div class="reward-exp-avatar">${window.SFTW.getPilotSvg(allyUnit.spriteId)}</div>
              <div style="flex:1;">
                <div style="font-size:16px;font-weight:900;color:#f8fafc;">${allyUnit.pilotName} <span style="color:#fde047;">Lv.${expResult.newLevel}${isMaxLv ? " MAX" : ""}</span></div>
                <div style="font-size:14px;font-weight:800;color:#38bdf8;margin-top:2px;">${isMaxLv && !expResult.leveledUp ? "🏆 已達最高等級 MAX！" : `⭐ 獲得 +${expResult.expGained} EXP（${reasonTag}）`}</div>
              </div>
            </div>
            <div class="exp-box" style="margin-bottom:0;">
              <div class="exp-head">
                <span class="exp-lv">升級進度</span>
                <span class="exp-nums">${isMaxLv ? "MAX（已達最高等級 Lv.30）" : `EXP ${expResult.currentExp} / ${expResult.expToNext}（距離下次升級還差 ${expResult.expToNext - expResult.currentExp}）`}</span>
              </div>
              <div class="exp-track"><div class="exp-fill" style="width:${expPct}%"></div></div>
            </div>
          </div>
        `);

        if (expResult.leveledUp) {
          const gainsHtml = window.SFTW.PilotStatMeta
            .filter(m => expResult.statGains[m.key] > 0)
            .map(m => `<span class="cmd-chip gold">${m.label} +${expResult.statGains[m.key]}</span>`)
            .join("");
          blocks.push(`
            <div class="reward-lvup-card">
              <div style="font-size:17px;font-weight:900;color:#4ade80;margin-bottom:6px;">🎉 LEVEL UP！Lv.${expResult.oldLevel} → Lv.${expResult.newLevel}！</div>
              <div class="cmd-btn-chips">
                ${gainsHtml}
                <span class="cmd-chip">最大 SP +${(expResult.newLevel - expResult.oldLevel) * 3}</span>
              </div>
            </div>
          `);

          if (expResult.newlyUnlockedSpirits && expResult.newlyUnlockedSpirits.length > 0) {
            for (const item of expResult.newlyUnlockedSpirits) {
              const sp = item.spirit;
              const cost = window.SFTW.getSpiritCost ? window.SFTW.getSpiritCost(sp, allyUnit) : sp.cost;
              blocks.push(`
                <div class="reward-spirit-unlock-card">
                  <div class="reward-spirit-head">
                    <span class="reward-spirit-badge">✨ 習得新精神力！（第 ${item.slotIndex + 1} 格解鎖）</span>
                    <span class="reward-spirit-cost">SP ${cost}</span>
                  </div>
                  <div class="reward-spirit-name">${sp.icon} 【${sp.name}】</div>
                  <div class="reward-spirit-desc">${sp.desc}</div>
                </div>
              `);
            }
          }
        }
      }

      if (blocks.length === 0) {
        resolve();
        return;
      }

      this.els.rewardModalTitle.textContent = repairInfo
        ? (expResult && expResult.leveledUp ? "🎉 修理結算 — 駕駛員升級！" : "🔧 修理結算 — 獲得支援經驗值")
        : (expResult && expResult.leveledUp
          ? "🎉 戰鬥結算 — 駕駛員升級！"
          : goldReward
            ? "💰 戰鬥結算 — 敵機擊墜！"
            : "⭐ 戰鬥結算 — 獲得經驗值");
      this.els.rewardModalBody.innerHTML = blocks.join("");
      this.els.rewardModal.classList.remove("hidden");

      const close = () => {
        window.SFTW.AudioAdapter.playClick();
        this.els.btnCloseReward.removeEventListener("click", close);
        document.removeEventListener("keydown", onKey);
        this.els.rewardModal.classList.add("hidden");
        resolve();
      };

      const onKey = (e) => {
        if (e.code === "Space" || e.code === "Enter") {
          e.preventDefault();
          close();
        }
      };

      this.els.btnCloseReward.addEventListener("click", close);
      document.addEventListener("keydown", onKey);
    });
  },

  buildPilotSixStatsHtml(pilotStats, isDebuffed = false, isBuffed = false) {
    const maxStat = window.SFTW.MAX_PILOT_STAT || 400;
    return `
      <div class="pilot-stats-grid">
        ${window.SFTW.PilotStatMeta.map(m => {
          const val = (pilotStats && pilotStats[m.key]) || 0;
          const pct = Math.min(100, Math.round((val / maxStat) * 100));
          const valCls = isDebuffed ? "pilot-stat-val debuff-val" : (isBuffed ? "pilot-stat-val buff-val" : "pilot-stat-val");
          const barCls = isDebuffed ? "pilot-stat-bar-fill debuff-bar" : (isBuffed ? "pilot-stat-bar-fill buff-bar" : "pilot-stat-bar-fill");
          const itemCls = isDebuffed ? "debuff-item" : (isBuffed ? "buff-item" : "");
          const arrow = isDebuffed ? " ▼" : (isBuffed ? " ▲" : "");
          return `
            <div class="pilot-stat-item ${itemCls}" title="${m.desc}">
              <div class="pilot-stat-top">
                <span class="pilot-stat-name">${m.label}</span>
                <span class="${valCls}">${val}${arrow} <span class="pilot-stat-max">/ ${maxStat}</span></span>
              </div>
              <div class="pilot-stat-bar">
                <div class="${barCls}" style="width:${pct}%"></div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  },

  /**
   * 固定建立 6 格精神力預留欄位（達指定等級解鎖；未達標顯示「🔒 Lv.X 習得」）
   */
  buildSpiritSlotsHtml(spiritIds, isEnemy = false, unitOrId = null, currentLevel = null) {
    const maxSlots = window.SFTW.MAX_SPIRIT_SLOTS || 6;
    const Spirits = window.SFTW.Spirits;
    const learnList = window.SFTW.getSpiritLearnList
      ? window.SFTW.getSpiritLearnList(spiritIds || [])
      : (spiritIds || []).map((id, i) => ({ id, unlockLv: 1, slotIndex: i }));

    if (isEnemy && learnList.length === 0) {
      return `<div class="weapon-item-sub">敵方機體目前未搭載精神指令</div>`;
    }

    const cards = [];
    for (let i = 0; i < maxSlots; i++) {
      const entry = learnList[i];
      const id = entry ? entry.id : null;
      const unlockLv = entry ? entry.unlockLv : ((window.SFTW.SPIRIT_UNLOCK_LEVELS && window.SFTW.SPIRIT_UNLOCK_LEVELS[i]) || 1);
      const isUnlocked = !!(id && Spirits[id] && (currentLevel === null || currentLevel >= unlockLv));

      if (isUnlocked) {
        const sp = Spirits[id];
        const cost = window.SFTW.getSpiritCost ? window.SFTW.getSpiritCost(sp, unitOrId) : sp.cost;
        cards.push(`
          <div class="spirit-slot-card">
            <div class="spirit-item-head">
              <span>${sp.icon} ${sp.name}</span>
              <span style="color:#d8b4fe;">SP ${cost}</span>
            </div>
            <div class="spirit-item-sub">${sp.desc}</div>
          </div>
        `);
      } else if (id && Spirits[id] && currentLevel !== null) {
        cards.push(`
          <div class="spirit-slot-card locked">
            <div class="spirit-item-head">
              <span>🔒 ？？？</span>
              <span style="color:#fcd34d;">Lv.${unlockLv} 習得</span>
            </div>
            <div class="spirit-item-sub">達到 Lv.${unlockLv} 自動解鎖第 ${i + 1} 格</div>
          </div>
        `);
      } else {
        cards.push(`
          <div class="spirit-slot-card locked">
            <div class="spirit-item-head">
              <span>❓ ？？？</span>
              <span>欄位 ${i + 1}</span>
            </div>
            <div class="spirit-item-sub">尚未開啟（預留精神力欄位）</div>
          </div>
        `);
      }
    }
    return `<div class="spirit-slots-grid">${cards.join("")}</div>`;
  },

  openArtZoom(title, imagePath) {
    this.els.artZoomTitle.textContent = `🔍 ${title} — 高清立繪檢視`;
    this.els.artZoomStage.innerHTML = `<img src="${imagePath}" alt="${title}" />`;
    this.els.artZoomModal.classList.remove("hidden");
  },

  closeArtZoom() {
    this.els.artZoomModal.classList.add("hidden");
  },

  /**
   * 分頁式「查看」視窗：機體分頁（可放大帥氣立繪＋性能與武裝） / 駕駛員分頁（六維屬性＋6格精神力）
   */
  openInspectModal(stage, unit, initialTab = "mech") {
    this._inspectCtx = { stage, unit, tab: initialTab };
    this.els.inspectTitle.textContent = `${unit.mechName} ／ ${unit.pilotName}（${unit.faction === "player" ? "我方" : "敵方"}）`;
    this.renderInspectTab();
    this.els.inspectModal.classList.remove("hidden");
  },

  renderInspectTab() {
    if (!this._inspectCtx) return;
    const { stage, unit, tab } = this._inspectCtx;
    const terrain = window.SFTW.Grid.getTerrain(stage, unit.x, unit.y);

    this.els.inspectTabs.querySelectorAll(".inspect-tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.itab === tab);
    });

    if (tab === "mech") {
      const up = unit.upgrades || { hp: 0, armor: 0, accuracy: 0, mobility: 0, weapon: 0 };
      const wBonus = (up.weapon || 0) * (window.SFTW.UpgradeConfig.weaponStep || 50);

      const maxLv = (window.SFTW.Campaign && window.SFTW.Campaign.getMaxUpgradeLevel)
        ? window.SFTW.Campaign.getMaxUpgradeLevel()
        : ((window.SFTW.UpgradeConfig && window.SFTW.UpgradeConfig.maxLevel) || 10);
      const fullBonusObj = unit.fullBonusId ? window.SFTW.getFullBonusInfo(unit.fullBonusId) : null;
      const fullBonusHtml = fullBonusObj
        ? `<div class="full-bonus-badge">🏆 全改 BONUS：${fullBonusObj.icon} ${fullBonusObj.label}（已鎖定）</div>`
        : "";
      const eqPartsInfo = (unit.faction === "player" && Array.isArray(unit.equippedParts))
        ? unit.equippedParts.filter(Boolean).map(pid => window.SFTW.getPartInfo && window.SFTW.getPartInfo(pid)).filter(Boolean)
        : [];
      const equippedPartsHtml = eqPartsInfo.length > 0
        ? `<div class="inspect-parts-box">🧩 裝備零件：${eqPartsInfo.map(p => `<span class="part-mini-pill">${p.icon} ${p.name}（${p.desc}）</span>`).join(" ")}</div>`
        : "";
      const dropPartInfo = (unit.faction === "enemy" && unit.dropPartId && window.SFTW.getPartInfo)
        ? window.SFTW.getPartInfo(unit.dropPartId)
        : null;
      const dropPartHtml = dropPartInfo
        ? `<div class="inspect-drop-banner">🎁 <strong>擊破掉落強化零件（${dropPartInfo.tierLabel}）</strong>：${dropPartInfo.icon} <strong>${dropPartInfo.name}</strong> — ${dropPartInfo.desc}</div>`
        : "";

      const upgradeTagsHtml = unit.faction === "player"
        ? `
          <div class="inspect-upgrade-tags">
            <span class="upgrade-mini-tag">HP ${up.hp}/${maxLv}改</span>
            <span class="upgrade-mini-tag">裝甲 ${up.armor}/${maxLv}改</span>
            <span class="upgrade-mini-tag">命中 ${up.accuracy}/${maxLv}改</span>
            <span class="upgrade-mini-tag">運動性 ${up.mobility}/${maxLv}改</span>
            <span class="upgrade-mini-tag" style="border-color:#fb7185;color:#fecdd3;">武器 ${up.weapon || 0}/${maxLv}改</span>
          </div>
          ${fullBonusHtml}
          ${equippedPartsHtml}
        `
        : dropPartHtml;

      const isDebuffed = !!unit.statDebuff;
      const isBuffed = !!unit.statBuff;
      const buffPct = isBuffed ? (unit.statBuff.pct || 20) : 0;
      const debuffBannerHtml = isDebuffed
        ? `<div class="debuff-status-banner"><strong>${unit.statDebuff.icon || "😨"} DEBUFF：${unit.statDebuff.label}</strong><div>${unit.statDebuff.desc}</div></div>`
        : (isBuffed
          ? `<div class="buff-status-banner"><strong>${unit.statBuff.icon || "💢"} BUFF：${unit.statBuff.label}</strong><div>${unit.statBuff.desc}</div></div>`
          : (unit.holdPosition
            ? `<div class="hold-status-banner">⏸ <strong>後方待命守備中</strong>：在擊破副指揮（黑魔女）前不會主動移動。</div>`
            : ""));

      const sortedUnitWeapons = window.SFTW.sortWeaponsByPower
        ? window.SFTW.sortWeaponsByPower(unit.weapons)
        : unit.weapons;
      const weaponsHtml = sortedUnitWeapons.map(w => {
        const icon = window.SFTW.getWeaponIcon(w);
        const typeLabel = window.SFTW.getWeaponTypeLabel(w);
        const scaleAttr = w.type === "ranged" ? "射擊" : "格鬥";
        const bonusTxt = !isDebuffed && !isBuffed && wBonus > 0 && unit.faction === "player" ? ` <span style="color:#4ade80;">(+${wBonus})</span>` : "";
        const powerHtml = isDebuffed
          ? `<span class="debuff-val">威力 ${w.power} (▼-50%)</span>`
          : (isBuffed
            ? `<span class="buff-val">威力 ${w.power} (▲+${buffPct}%)</span>`
            : `<span>威力 ${w.power}${bonusTxt}</span>`);
        const wItemCls = isDebuffed ? "debuff-item" : (isBuffed ? "buff-item" : "");
        return `
          <div class="weapon-item ${wItemCls}">
            <div class="weapon-item-head">
              <span>${icon} ${w.name} <span style="font-size:11px;color:#93c5fd;">[${typeLabel}/${scaleAttr}]</span></span>
              ${powerHtml}
            </div>
            <div class="weapon-item-sub">射程：${w.minRange}–${w.maxRange} 格 ｜ 命中補正：+${w.hitBonus || 0}% ｜ 爆擊補正：+${w.critBonus || 0}%</div>
          </div>
        `;
      }).join("");

      const moneyStatLabel = unit.faction === "player" ? "修理費" : "擊墜獎金";
      const moneyStatVal = unit.faction === "player"
        ? `${(unit.repairCost || 0).toLocaleString()} G`
        : `${(unit.bounty || 0).toLocaleString()} G`;

      const mechImg = window.SFTW.getMechImagePath(unit.spriteId);
      const statValCls = isDebuffed ? "stat-box-val debuff-val" : (isBuffed ? "stat-box-val buff-val" : "stat-box-val");
      const statBoxCls = isDebuffed ? "debuff-item" : (isBuffed ? "buff-item" : "");
      const statArrow = isDebuffed ? " ▼" : (isBuffed ? " ▲" : "");
      const perfTag = isDebuffed
        ? ` <span class="debuff-val" style="font-size:12px;">（DEBUFF 紅字減半中）</span>`
        : (isBuffed ? ` <span class="buff-val" style="font-size:12px;">（BUFF 全能力 +${buffPct}%）</span>` : "");
      this.els.inspectBody.innerHTML = `
        <div class="inspect-mech-hero" id="inspect-mech-zoom-trigger" title="點擊放大檢視機體立繪">
          <img src="${mechImg}" alt="${unit.mechName}" />
          <span class="zoom-hint-pill">🔍 點擊立繪放大檢視</span>
        </div>
        <div style="margin-bottom:10px;">
          <div style="font-size:18px;font-weight:900;color:#fde047;">${unit.mechName}</div>
          <div style="font-size:12px;color:#cbd5e1;margin-top:2px;">${unit.role}</div>
          <div style="font-size:12px;color:#93c5fd;margin-top:3px;">目前地形：${terrain.icon || ""} ${terrain.name}（防禦+${terrain.defBonus}% / 迴避+${terrain.evaBonus}%）</div>
          ${debuffBannerHtml}
          ${upgradeTagsHtml}
        </div>
        <div class="inspect-section-title">🤖 機體性能${perfTag}</div>
        <div class="stat-grid">
          <div class="stat-box ${statBoxCls}"><div class="stat-box-label">HP</div><div class="${statValCls}">${unit.hp}/${unit.maxHp}${statArrow}</div></div>
          <div class="stat-box ${statBoxCls}"><div class="stat-box-label">裝甲值</div><div class="${statValCls}">${unit.armor}${statArrow}</div></div>
          <div class="stat-box ${statBoxCls}"><div class="stat-box-label">機體命中</div><div class="${statValCls}">${unit.mechAccuracy}${statArrow}</div></div>
          <div class="stat-box ${statBoxCls}"><div class="stat-box-label">運動性</div><div class="${statValCls}" style="${(isDebuffed || isBuffed) ? "" : "color:#7dd3fc;"}">${unit.mobility}${statArrow}</div></div>
          <div class="stat-box ${isDebuffed && unit.statDebuff.immobilize ? "debuff-item" : ""}"><div class="stat-box-label">移動力</div><div class="stat-box-val ${isDebuffed && unit.statDebuff.immobilize ? "debuff-val" : ""}">${window.SFTW.Grid.getEffectiveMove(unit)} 格${isDebuffed && unit.statDebuff.immobilize ? "（無法移動）" : ""}</div></div>
          <div class="stat-box"><div class="stat-box-label">${moneyStatLabel}</div><div class="stat-box-val" style="font-size:13px;color:#4ade80;">${moneyStatVal}</div></div>
        </div>
        <div class="inspect-section-title">搭載武裝（🗡️近戰吃格鬥 ｜ 🔫遠程吃射擊）</div>
        ${weaponsHtml}
      `;

      const trigger = document.getElementById("inspect-mech-zoom-trigger");
      if (trigger) {
        trigger.addEventListener("click", () => {
          window.SFTW.AudioAdapter.playClick();
          this.openArtZoom(unit.mechName, mechImg);
        });
      }
      return;
    }

    // 駕駛員分頁：可放大駕駛員立繪＋六維屬性＋6格精神力預留欄位（敵方不顯示擊破基準 EXP）
    const expPerLv = window.SFTW.EXP_PER_LEVEL || 500;
    const maxPilotLv = window.SFTW.MAX_PILOT_LEVEL || 30;
    const isMaxLv = unit.faction === "player" && (unit.level || 1) >= maxPilotLv;
    const expPct = isMaxLv ? 100 : Math.min(100, Math.round(((unit.exp || 0) / expPerLv) * 100));
    const expBoxHtml = unit.faction === "player"
      ? `
        <div class="exp-box">
          <div class="exp-head">
            <span class="exp-lv">⭐ 駕駛員等級：Lv.${unit.level || 1}${isMaxLv ? " MAX" : ""}</span>
            <span class="exp-nums">${isMaxLv ? "MAX（已達最高等級）" : `EXP ${unit.exp || 0} / ${expPerLv}（升級剩餘 ${expPerLv - (unit.exp || 0)}）`}</span>
          </div>
          <div class="exp-track"><div class="exp-fill" style="width:${expPct}%"></div></div>
        </div>
      `
      : `
        <div class="exp-box">
          <div class="exp-head">
            <span class="exp-lv">敵方駕駛等級：Lv.${unit.level || 1}</span>
          </div>
        </div>
      `;

    const pilotImg = window.SFTW.getPilotImagePath(unit.spriteId);
    const defaultAceReq = window.SFTW.ACE_KILL_THRESHOLD || 50;
    const aceThreshold = (unit.faction === "player" && window.SFTW.Campaign && window.SFTW.Campaign.getPilotAceThreshold)
      ? window.SFTW.Campaign.getPilotAceThreshold(unit.templateId)
      : defaultAceReq;
    const pilotKills = unit.faction === "player"
      ? (window.SFTW.Campaign ? (window.SFTW.Campaign.getPilotProgress(unit.templateId).kills || 0) : (unit.kills || 0))
      : 0;
    const isAcePilot = unit.faction === "player" && pilotKills >= aceThreshold;
    const aceInfo = (unit.faction === "player" && window.SFTW.Campaign)
      ? window.SFTW.Campaign.getPilotAceBonus(unit.templateId)
      : null;
    const killAceBoxHtml = unit.faction === "player"
      ? `
        <div class="ace-kill-box ${isAcePilot ? "ace-active" : ""}">
          <div class="ace-kill-head">
            <span>💀 累計擊破數：<strong>${pilotKills} 台</strong>${aceThreshold < defaultAceReq ? ` <span style="color:#4ade80;">(👑王牌速成)</span>` : ""}</span>
            <span>${isAcePilot ? "👑 ACE 王牌覺醒！" : `距 ${aceThreshold} 擊破王牌還差 ${Math.max(0, aceThreshold - pilotKills)} 台`}</span>
          </div>
          <div class="ace-kill-track"><div class="ace-kill-fill" style="width:${Math.min(100, Math.round((pilotKills / aceThreshold) * 100))}%"></div></div>
          <div class="ace-ability-row">
            <strong>${isAcePilot ? "✨ 已啟用王牌能力：" : `🔒 ${aceThreshold} 擊破王牌能力：`}</strong>${aceInfo ? `${aceInfo.name} — ${aceInfo.desc}` : "能力待補充"}
          </div>
        </div>
      `
      : "";

    // 🌟 我方駕駛員：戰場內檢視「固有專屬特技（天生 1 格）」＋「PP 共通技能（6 格）」
    let pilotSkillsHtml = "";
    if (unit.faction === "player") {
      const personalSkill = window.SFTW.getPersonalSkill ? window.SFTW.getPersonalSkill(unit) : null;
      const pairPersonal = (unit.transformPair && window.SFTW.getPersonalSkill)
        ? window.SFTW.getPersonalSkill(unit.transformPair)
        : null;
      const personalBoxHtml = personalSkill
        ? `
          <div class="pilot-personal-skill-box">
            <div class="pilot-personal-skill-title">🌟 固有專屬特技：<strong>${personalSkill.icon} ${personalSkill.name}</strong></div>
            <div class="pilot-personal-skill-desc">${personalSkill.desc}</div>
            ${pairPersonal ? `<div class="pilot-personal-skill-pair">🔄 搭檔形態固有特技：<strong>${pairPersonal.icon} ${pairPersonal.name}</strong>（${pairPersonal.shortDesc}）</div>` : ""}
          </div>
        `
        : "";
      const commonSlots = (window.SFTW.Campaign && window.SFTW.Campaign.getPilotCommonSkillSlots)
        ? window.SFTW.Campaign.getPilotCommonSkillSlots(unit.templateId)
        : Array.from({ length: 6 }, (_, i) => (Array.isArray(unit.commonSkills) ? (unit.commonSkills[i] || null) : null));
      const equippedCommonCnt = commonSlots.filter(Boolean).length;
      const commonGridHtml = commonSlots.map((sid, idx) => {
        const sk = sid && window.SFTW.getCommonSkill ? window.SFTW.getCommonSkill(sid) : null;
        if (sk) {
          return `
            <div class="inspect-common-skill-card filled" title="${sk.desc}">
              <div class="cs-slot-num">#${idx + 1}</div>
              <div class="cs-slot-name">${sk.icon} ${sk.name}</div>
              <div class="cs-slot-sub">${sk.shortDesc}</div>
            </div>
          `;
        }
        return `
          <div class="inspect-common-skill-card empty">
            <div class="cs-slot-num">#${idx + 1}</div>
            <div class="cs-slot-name">－ 空技能槽</div>
            <div class="cs-slot-sub">可於外婆工廠消耗 PP 習得</div>
          </div>
        `;
      }).join("");
      pilotSkillsHtml = `
        <div class="inspect-skills-section">
          <div class="inspect-section-title">⭐ 特殊技能（固有 1 格 ＋ PP 共通 ${equippedCommonCnt}/6 格）</div>
          ${personalBoxHtml}
          <div class="pilot-common-skills-grid">${commonGridHtml}</div>
        </div>
      `;
    }

    this.els.inspectBody.innerHTML = `
      <div class="inspect-top">
        <div class="inspect-avatar pilot zoomable-thumb" id="inspect-pilot-zoom-trigger" title="點擊放大檢視駕駛員立繪" style="width:112px;height:112px;">
          ${window.SFTW.getPilotSvg(unit.spriteId)}
          <span class="zoom-badge-corner">🔍</span>
        </div>
        <div style="flex:1;min-width:190px;">
          <div style="font-size:19px;font-weight:900;color:#fde047;">${unit.pilotName} <span style="font-size:14px;color:#38bdf8;">Lv.${unit.level || 1}</span> ${isAcePilot ? `<span class="ace-pill">👑 ACE</span>` : ""}</div>
          <div style="font-size:12px;color:#93c5fd;margin-top:2px;">搭乘機體：${unit.mechName}</div>
          <div style="font-size:12px;color:#cbd5e1;margin-top:5px;line-height:1.5;">${unit.pilotBio || unit.role}</div>
          ${unit.maxSp > 0 ? `<div style="font-size:12px;color:#d8b4fe;margin-top:5px;font-weight:800;">✨ SP：${unit.sp} / ${unit.maxSp}</div>` : ""}
          <div style="font-size:11px;color:#fde047;margin-top:4px;">💡 點擊左側駕駛員立繪即可放大檢視</div>
        </div>
      </div>
      ${expBoxHtml}
      ${killAceBoxHtml}
      ${pilotSkillsHtml}
      <div class="inspect-section-title">🧑‍✈️ 駕駛員六維屬性（上限 400）${unit.statDebuff ? " <span class=\"debuff-val\" style=\"font-size:12px;\">（😨 怯懦 -50%）</span>" : (unit.statBuff ? ` <span class="buff-val" style="font-size:12px;">（${unit.statBuff.icon || "💢"} 暴走 +${unit.statBuff.pct || 20}%）</span>` : "")}</div>
      ${this.buildPilotSixStatsHtml(unit.pilotStats, !!unit.statDebuff, !!unit.statBuff)}
      <div class="inspect-section-title">✨ 精神力（共 6 格欄位，未覺醒以「？」顯示）</div>
      ${this.buildSpiritSlotsHtml(unit.allSpirits || unit.spirits, unit.faction === "enemy", unit, unit.faction === "player" ? (unit.level || 1) : null)}
    `;

    const pilotZoomTrigger = document.getElementById("inspect-pilot-zoom-trigger");
    if (pilotZoomTrigger) {
      pilotZoomTrigger.addEventListener("click", () => {
        window.SFTW.AudioAdapter.playClick();
        this.openArtZoom(unit.pilotName, pilotImg);
      });
    }
  },

  closeInspectModal() {
    this.els.inspectModal.classList.add("hidden");
  },

  openForecastModal(title, htmlBody, actionButtons, options = {}) {
    this.els.forecastTitle.textContent = title;
    this.els.forecastBody.innerHTML = htmlBody;
    this.els.forecastActions.innerHTML = "";

    const closeBtn = document.getElementById("btn-close-forecast");
    if (closeBtn) {
      closeBtn.classList.toggle("hidden", !!options.hideClose);
    }

    for (const act of actionButtons) {
      const btn = document.createElement("button");
      btn.className = `big-btn ${act.cls || "secondary"}`;
      btn.textContent = act.label;
      btn.disabled = !!act.disabled;
      btn.addEventListener("click", act.onClick);
      this.els.forecastActions.appendChild(btn);
    }
    this.els.forecastModal.classList.remove("hidden");
  },

  buildForecastUnitCard(unit, roleTag, incomingDamage, attackInfoHtml) {
    const sideCls = unit.faction === "player" ? "ally" : "enemy";
    const curPct = Math.max(0, Math.min(100, Math.round((unit.hp / unit.maxHp) * 100)));
    const afterHp = Math.max(0, unit.hp - (incomingDamage || 0));
    const afterPct = Math.max(0, Math.min(100, Math.round((afterHp / unit.maxHp) * 100)));
    const lethal = incomingDamage > 0 && afterHp === 0;

    const afterBadge = incomingDamage > 0
      ? `<span class="forecast-hp-after ${lethal ? "lethal" : ""}">${lethal ? "→ 0 (擊墜可能!)" : `→ ${afterHp}`}</span>`
      : "";

    return `
      <div class="forecast-side ${sideCls}">
        <div class="forecast-unit-head">
          <div class="forecast-mini-sprite">${window.SFTW.getSpriteSvg(unit.spriteId)}</div>
          <div>
            <div class="forecast-unit-name">${unit.pilotName} <span style="font-size:11px;color:#fde047;">Lv.${unit.level || 1}</span></div>
            <div class="forecast-mech-sub">${unit.mechName}｜${roleTag}</div>
          </div>
        </div>
        <div class="forecast-hp-box">
          <div class="forecast-hp-top">
            <span class="forecast-hp-label">HP</span>
            <span class="forecast-hp-nums">${unit.hp} / ${unit.maxHp}${afterBadge}</span>
          </div>
          <div class="forecast-hp-track">
            <div class="forecast-hp-loss" style="width:${curPct}%"></div>
            <div class="forecast-hp-remain ${sideCls}" style="width:${afterPct}%"></div>
          </div>
        </div>
        <div class="forecast-stat-panel">
          ${attackInfoHtml}
        </div>
      </div>
    `;
  },

  closeForecastModal() {
    this.els.forecastModal.classList.add("hidden");
  },

  /**
   * 根據武器名稱與屬性匹配 12 大打擊特效類型
   */
  getWeaponFxType(weapon) {
    if (!weapon || !weapon.name) return "slash";
    const name = weapon.name;
    const wid = weapon.id || "";

    // 1. 終極星爆雙斬 (超必殺/外婆/狼皇)
    if (name.includes("星爆") || name.includes("雙斧連斬") || wid.includes("starburst")) {
      return "starburst";
    }
    // 2. 爆炎紅蓮衝擊 (紅蓮/爆炎/火候/高熱)
    if (name.includes("紅蓮") || name.includes("爆炎") || name.includes("烈火") || name.includes("焦糖高熱") || name.includes("百年火候")) {
      return "flame";
    }
    // 3. 量子時停碎裂 (時停/懷錶/量子)
    if (name.includes("時停") || name.includes("懷錶") || name.includes("量子") || name.includes("終焉斬")) {
      return "chrono";
    }
    // 4. 音波共振聲納 (人魚/聲納/音波/搖籃曲)
    if (name.includes("聲納") || name.includes("音波") || name.includes("音浪") || name.includes("搖籃曲") || name.includes("海嘯")) {
      return "sonic";
    }
    // 5. 光束貫穿 (光束/雷射/加農砲/粒子砲)
    if (name.includes("光束") || name.includes("雷射") || name.includes("加農") || name.includes("粒子") || name.includes("魔鏡主砲")) {
      return "beam";
    }
    // 6. 導彈齊射 (導彈/飛彈/全彈齊射/蘋果連發)
    if (name.includes("導彈") || name.includes("飛彈") || name.includes("齊射") || name.includes("連發導彈")) {
      return "missile";
    }
    // 7. 重型迫擊火砲 (重砲/迫擊/攪拌砲/城牆爆裂)
    if (name.includes("重砲") || name.includes("迫擊") || name.includes("攪拌砲") || name.includes("爆裂擊")) {
      return "mortar";
    }
    // 8. 連射火花 (機槍/連射/釘槍/散彈)
    if (name.includes("連射") || name.includes("機槍") || name.includes("釘槍") || name.includes("散彈")) {
      return "spark";
    }
    // 9. 突刺鑽頭/長鼻 (穿刺/鑽頭/長鼻/騎槍)
    if (name.includes("穿刺") || name.includes("長鼻") || name.includes("鑽頭") || name.includes("騎槍") || name.includes("突擊")) {
      return "drill";
    }
    // 10. 魔法爆散花瓣 (荊棘/魔法/南瓜/水晶/花瓣)
    if (name.includes("荊棘") || name.includes("魔法") || name.includes("南瓜") || name.includes("花瓣") || name.includes("毒蘋果")) {
      return "magic";
    }
    // 11. 重斬連擊 (重斬/斷空/斬首/鐵拳/戰錘)
    if (name.includes("重斬") || name.includes("斷空") || name.includes("斬首") || name.includes("鐵拳") || name.includes("戰錘") || name.includes("壓殺")) {
      return "cleave";
    }
    // 12. 預設：斬擊光弧 (熱能斧/雙刃/短劍/一般近戰)
    return weapon.type === "ranged" ? "beam" : "slash";
  },

  /**
   * 戰鬥動畫演出：固定【左＝敵方、右＝我方】，加入 Cut-in、12種武器特效、殘影閃避、護盾防禦與跳過按鈕
   */
  playStrikeAnimation(attacker, defender, weapon, result, defBeforeHp) {
    return new Promise(resolve => {
      let isResolved = false;
      const finishAnimation = () => {
        if (isResolved) return;
        isResolved = true;
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
        clearTimeout(timer4);
        clearTimeout(timer5);
        document.removeEventListener("keydown", onKeyDown);
        if (this.els.btnCombatSkip) {
          this.els.btnCombatSkip.onclick = null;
        }
        if (this.els.combatOverlay) {
          this.els.combatOverlay.onclick = null;
          this.els.combatOverlay.classList.add("hidden");
        }
        if (this.els.combatCutinBar) {
          this.els.combatCutinBar.classList.add("hidden");
        }
        if (this.els.combatBlackout) {
          this.els.combatBlackout.classList.add("hidden");
        }
        if (this.els.combatFxLayer) {
          this.els.combatFxLayer.innerHTML = "";
        }
        resolve();
      };

      // 監聽鍵盤 Space / Esc 快捷跳過
      const onKeyDown = (e) => {
        if (e.code === "Space" || e.code === "Escape" || e.key === "Enter") {
          finishAnimation();
        }
      };
      document.addEventListener("keydown", onKeyDown);

      // 點擊跳過按鈕或點擊遮罩空白處跳過
      if (this.els.btnCombatSkip) {
        this.els.btnCombatSkip.onclick = (e) => {
          e.stopPropagation();
          finishAnimation();
        };
      }
      this.els.combatOverlay.onclick = (e) => {
        // 點擊任意空白處即可略過
        finishAnimation();
      };

      this.els.combatOverlay.classList.remove("hidden");
      const hotTag = result.isSoul ? " 🌟魂！" : (result.isHotblood ? " 🔥熱血！" : "");
      const wIcon = window.SFTW.getWeaponIcon(weapon);
      this.els.combatWeaponBanner.textContent = `${wIcon} ${weapon.name}${hotTag}`;

      const attackerIsPlayer = attacker.faction === "player";
      const enemyUnit = attackerIsPlayer ? defender : attacker;
      const allyUnit = attackerIsPlayer ? attacker : defender;

      // 左側永遠敵方，右側永遠我方
      this.els.combatLeftSprite.innerHTML = window.SFTW.getSpriteSvg(enemyUnit.spriteId);
      this.els.combatRightSprite.innerHTML = window.SFTW.getSpriteSvg(allyUnit.spriteId);
      this.els.combatLeftName.innerHTML = `<div class="combat-pilot-line">${enemyUnit.pilotName}</div><div class="combat-mech-line">${enemyUnit.mechName}</div>`;
      this.els.combatRightName.innerHTML = `<div class="combat-pilot-line">${allyUnit.pilotName}</div><div class="combat-mech-line">${allyUnit.mechName}</div>`;

      const enemyBeforeHp = attackerIsPlayer ? defBeforeHp : enemyUnit.hp;
      const allyBeforeHp = attackerIsPlayer ? allyUnit.hp : defBeforeHp;

      const setBar = (barEl, txtEl, hpVal, maxHp) => {
        const pct = Math.max(0, Math.round((hpVal / maxHp) * 100));
        barEl.style.width = `${pct}%`;
        txtEl.textContent = `HP ${hpVal} / ${maxHp}`;
      };

      setBar(this.els.combatLeftHp, this.els.combatLeftHpText, enemyBeforeHp, enemyUnit.maxHp);
      setBar(this.els.combatRightHp, this.els.combatRightHpText, allyBeforeHp, allyUnit.maxHp);

      this.els.combatQuoteSpeaker.textContent = `${attacker.pilotName}：`;
      this.els.combatQuoteText.textContent = `「${weapon.quote}」`;

      // 重置各項特效容器與橫幅
      this.els.combatLeft.classList.remove("lunge-right", "lunge-left", "hit-shake", "evading");
      this.els.combatRight.classList.remove("lunge-right", "lunge-left", "hit-shake", "evading");
      this.els.combatLeftCrit.classList.add("hidden");
      this.els.combatRightCrit.classList.add("hidden");
      this.els.combatLeftEvade.classList.add("hidden");
      this.els.combatRightEvade.classList.add("hidden");
      this.els.combatLeftGuard.classList.add("hidden");
      this.els.combatRightGuard.classList.add("hidden");
      this.els.combatLeftShield.classList.add("hidden");
      this.els.combatRightShield.classList.add("hidden");
      this.els.combatLeftDmg.classList.add("hidden");
      this.els.combatLeftDmg.classList.remove("crit");
      this.els.combatRightDmg.classList.add("hidden");
      this.els.combatRightDmg.classList.remove("crit");
      this.els.combatCutinBar.classList.add("hidden");
      this.els.combatBlackout.classList.add("hidden");
      this.els.combatFxLayer.innerHTML = "";

      const attEl = attackerIsPlayer ? this.els.combatRight : this.els.combatLeft;
      const defEl = attackerIsPlayer ? this.els.combatLeft : this.els.combatRight;
      const defCritEl = attackerIsPlayer ? this.els.combatLeftCrit : this.els.combatRightCrit;
      const defEvadeEl = attackerIsPlayer ? this.els.combatLeftEvade : this.els.combatRightEvade;
      const defGuardEl = attackerIsPlayer ? this.els.combatLeftGuard : this.els.combatRightGuard;
      const defShieldEl = attackerIsPlayer ? this.els.combatLeftShield : this.els.combatRightShield;
      const defDmgEl = attackerIsPlayer ? this.els.combatLeftDmg : this.els.combatRightDmg;
      const defBarEl = attackerIsPlayer ? this.els.combatLeftHp : this.els.combatRightHp;
      const defHpTxtEl = attackerIsPlayer ? this.els.combatLeftHpText : this.els.combatRightHpText;

      const fxType = this.getWeaponFxType(weapon);
      const isFinisher = fxType === "starburst" || result.isSoul || (weapon.power >= 1800);

      // 階段 0: 奧義全螢幕黑幕（如果是大招或魂）
      if (isFinisher && this.els.combatBlackout) {
        this.els.combatBlackout.classList.remove("hidden");
      }

      // 階段 1: 駕駛員 Cut-in 特寫滑入（獨立配置於機體舞台上方，絕不遮擋機體與特效！）
      const shouldCutin = attackerIsPlayer || isFinisher || result.isCrit || result.isHotblood || result.isSoul;
      if (shouldCutin && this.els.combatCutinBar) {
        this.els.combatCutinAvatar.innerHTML = window.SFTW.getPilotSvg(attacker.spriteId);
        this.els.combatCutinPilot.textContent = `${attacker.pilotName} [${weapon.name}]`;
        this.els.combatCutinCall.textContent = `「${weapon.quote || '全力一擊！'}」`;
        this.els.combatCutinBar.classList.remove("hidden");
        // 重新觸發滑入動畫，確保連續攻擊時每次都有順暢進場
        this.els.combatCutinBar.style.animation = "none";
        void this.els.combatCutinBar.offsetWidth;
        this.els.combatCutinBar.style.animation = "";
      }

      let timer1, timer2, timer3, timer4, timer5;

      // 階段 2: 攻擊突進與發動特效
      timer1 = setTimeout(() => {
        if (isResolved) return;
        window.SFTW.AudioAdapter.playAttack();
        attEl.classList.add(attackerIsPlayer ? "lunge-left" : "lunge-right");

        // 渲染對應的武器打擊特效
        this.renderWeaponFx(fxType, attackerIsPlayer, defEl);
      }, 300);

      // 階段 3: 命中判斷 / 迴避殘影 / 防禦護盾 / 傷害跳字
      timer2 = setTimeout(() => {
        if (isResolved) return;
        defDmgEl.classList.remove("hidden");

        if (result.hit) {
          // 判定是否防禦減傷（鐵壁或防禦模式）
          const isGuarded = (defender.buffs && defender.buffs.ironwall) || (defender.actionState === "defend");
          if (isGuarded) {
            defGuardEl.classList.remove("hidden");
            defShieldEl.classList.remove("hidden");
          }

          if (result.isCrit) {
            window.SFTW.AudioAdapter.playCrit();
            defCritEl.classList.remove("hidden");
            defDmgEl.classList.add("crit");
            defDmgEl.textContent = `⚡ -${result.actualDamage}!`;
          } else {
            window.SFTW.AudioAdapter.playHit();
            defDmgEl.textContent = `-${result.actualDamage}!`;
          }

          defEl.classList.add("hit-shake");
          setBar(defBarEl, defHpTxtEl, defender.hp, defender.maxHp);
        } else {
          // 迴避殘影效果
          window.SFTW.AudioAdapter.playMiss();
          defEl.style.setProperty("--evade-dir", attackerIsPlayer ? "-40px" : "40px");
          defEl.classList.add("evading");
          defEvadeEl.classList.remove("hidden");
          defDmgEl.textContent = "MISS!";
        }
      }, 750);

      // 階段 4: 擊墜結算
      if (result.destroyed) {
        timer3 = setTimeout(() => {
          if (isResolved) return;
          window.SFTW.AudioAdapter.playBoom();
          this.els.combatQuoteSpeaker.textContent = `${defender.pilotName}（擊墜！）：`;
          this.els.combatQuoteText.textContent = `「${defender.defeatQuote}」`;
        }, 1300);

        timer4 = setTimeout(() => {
          finishAnimation();
        }, 2600);
      } else {
        timer5 = setTimeout(() => {
          finishAnimation();
        }, 1800);
      }
    });
  },

  /**
   * 在戰鬥特效層產生 12 大打擊動畫 DOM
   */
  renderWeaponFx(type, fromPlayer, targetEl) {
    if (!this.els.combatFxLayer) return;
    const layer = this.els.combatFxLayer;
    layer.innerHTML = "";

    // 目標中心座標（敵方在左~28%、我方在右~72%）
    const targetX = fromPlayer ? "28%" : "72%";
    const targetY = "48%";
    const startX = fromPlayer ? "70%" : "30%";

    switch (type) {
      case "slash": {
        const slash = document.createElement("div");
        slash.className = "fx-slash";
        slash.style.left = targetX;
        slash.style.top = targetY;
        layer.appendChild(slash);
        break;
      }
      case "cleave": {
        const cleave = document.createElement("div");
        cleave.className = "fx-cleave";
        cleave.style.left = targetX;
        cleave.style.top = targetY;
        layer.appendChild(cleave);
        break;
      }
      case "beam": {
        const beam = document.createElement("div");
        beam.className = "fx-beam";
        beam.style.top = "46%";
        if (fromPlayer) {
          beam.style.right = "32%";
        } else {
          beam.style.left = "32%";
        }
        layer.appendChild(beam);
        break;
      }
      case "spark": {
        for (let i = 0; i < 7; i++) {
          const spark = document.createElement("div");
          spark.className = "fx-spark";
          spark.style.left = targetX;
          spark.style.top = targetY;
          spark.style.setProperty("--vx", `${(Math.random() - 0.5) * 80}px`);
          spark.style.setProperty("--vy", `${(Math.random() - 0.5) * 60}px`);
          layer.appendChild(spark);
        }
        break;
      }
      case "missile": {
        for (let i = 0; i < 4; i++) {
          const missile = document.createElement("div");
          missile.className = "fx-missile";
          missile.style.setProperty("--sx", startX);
          missile.style.setProperty("--sy", `${40 + i * 14}%`);
          missile.style.setProperty("--ex", targetX);
          missile.style.setProperty("--ey", `${44 + (Math.random() - 0.5) * 20}%`);
          missile.style.setProperty("--rot", fromPlayer ? "-15deg" : "15deg");
          missile.style.animationDelay = `${i * 0.08}s`;
          layer.appendChild(missile);
        }
        break;
      }
      case "mortar": {
        const mortar = document.createElement("div");
        mortar.className = "fx-mortar";
        mortar.style.left = targetX;
        mortar.style.top = targetY;
        layer.appendChild(mortar);
        break;
      }
      case "sonic": {
        for (let i = 0; i < 3; i++) {
          const sonic = document.createElement("div");
          sonic.className = "fx-sonic";
          sonic.style.left = targetX;
          sonic.style.top = targetY;
          sonic.style.animationDelay = `${i * 0.12}s`;
          layer.appendChild(sonic);
        }
        break;
      }
      case "drill": {
        const drill = document.createElement("div");
        drill.className = "fx-drill";
        drill.style.left = targetX;
        drill.style.top = targetY;
        drill.style.transform = fromPlayer ? "translate(-50%, -50%) rotate(180deg)" : "translate(-50%, -50%)";
        layer.appendChild(drill);
        break;
      }
      case "magic": {
        const magic = document.createElement("div");
        magic.className = "fx-magic";
        magic.style.left = targetX;
        magic.style.top = targetY;
        layer.appendChild(magic);
        break;
      }
      case "chrono": {
        const chrono = document.createElement("div");
        chrono.className = "fx-chrono";
        layer.appendChild(chrono);
        break;
      }
      case "flame": {
        const flame = document.createElement("div");
        flame.className = "fx-flame";
        flame.style.left = targetX;
        flame.style.top = targetY;
        layer.appendChild(flame);
        break;
      }
      case "starburst": {
        const star = document.createElement("div");
        star.className = "fx-starburst";
        star.style.left = targetX;
        star.style.top = targetY;
        layer.appendChild(star);
        break;
      }
    }
  },

  playDialogue(lines) {
    return new Promise(resolve => {
      if (!lines || lines.length === 0) {
        resolve();
        return;
      }

      let idx = 0;
      let currentScene = "";
      const overlay = this.els.dialogueOverlay;
      const sceneTag = this.els.dlgSceneTag;
      const box = document.getElementById("dlg-box");
      const skipBtn = document.getElementById("btn-dlg-skip");
      overlay.classList.remove("hidden");

      const renderLine = () => {
        const line = lines[idx];
        this.els.dlgSpeaker.textContent = line.speaker;
        this.els.dlgText.textContent = line.text;

        // 場景切換標籤（如「📍 十分鐘前・三隻小豬建築工地」）
        if (typeof line.scene === "string") {
          currentScene = line.scene;
        }
        if (currentScene) {
          sceneTag.textContent = currentScene;
          sceneTag.classList.remove("hidden");
        } else {
          sceneTag.classList.add("hidden");
        }

        // 對話框敵我辨識：我方藍色 / 敵方紅色 / 旁白與系統提示金色
        const faction = line.faction
          || (line.side === "left" ? "player" : line.side === "right" ? "enemy" : "neutral");
        box.className = `dialogue-box faction-${faction}`;

        const left = this.els.dlgPortraitLeft;
        const right = this.els.dlgPortraitRight;

        // 若切新場景可選擇清除對側舊立繪，避免跨場殘留
        if (line.clearPortraits) {
          left.innerHTML = "";
          left.className = "portrait-slot left";
          right.innerHTML = "";
          right.className = "portrait-slot right";
        }

        if (line.side === "left" && line.sprite) {
          left.innerHTML = window.SFTW.getPilotSvg(line.sprite);
          left.className = "portrait-slot left visible active";
          right.classList.remove("active");
          if (right.innerHTML) right.classList.add("dim");
        } else if (line.side === "right" && line.sprite) {
          right.innerHTML = window.SFTW.getPilotSvg(line.sprite);
          right.className = "portrait-slot right visible active";
          left.classList.remove("active");
          if (left.innerHTML) left.classList.add("dim");
        } else {
          left.classList.remove("active");
          right.classList.remove("active");
          if (left.innerHTML) left.classList.add("dim");
          if (right.innerHTML) right.classList.add("dim");
        }
      };

      const finish = () => {
        box.removeEventListener("click", next);
        skipBtn.removeEventListener("click", onSkip);
        document.removeEventListener("keydown", onKey);
        overlay.classList.add("hidden");
        sceneTag.classList.add("hidden");
        sceneTag.textContent = "";
        this.els.dlgPortraitLeft.innerHTML = "";
        this.els.dlgPortraitLeft.className = "portrait-slot left";
        this.els.dlgPortraitRight.innerHTML = "";
        this.els.dlgPortraitRight.className = "portrait-slot right";
        resolve();
      };

      const next = () => {
        window.SFTW.AudioAdapter.playClick();
        idx++;
        if (idx >= lines.length) {
          finish();
        } else {
          renderLine();
        }
      };

      const onSkip = (e) => {
        e.stopPropagation();
        window.SFTW.AudioAdapter.playClick();
        finish();
      };

      const onKey = (e) => {
        if (e.code === "Space" || e.code === "Enter") {
          e.preventDefault();
          next();
        }
      };

      box.addEventListener("click", next);
      skipBtn.addEventListener("click", onSkip);
      document.addEventListener("keydown", onKey);
      renderLine();
    });
  },

  showResultModal(isVictory, state, settlement, failOverride = null) {
    const stId = state.stage.id;
    this.els.resultBadge.textContent = isVictory ? `STAGE ${stId} CLEAR` : "GAME OVER";
    this.els.resultTitle.textContent = isVictory
      ? `🎉 第 ${stId} 話過關！`
      : ((failOverride && failOverride.title) || "💥 任務失敗……");
    const stageResultDescs = {
      1: "紅豆湯保溫送達！皮諾丘正式入隊，進入整備階段改造機體後出擊第 2 話！",
      2: "三隻小豬工地守住了！豬三弟入隊，整備後趕赴第 3 話展開綠野仙蹤篇！",
      3: "智慧大腦晶片奪回！【稻草人（智腦稻草機）】正式入隊，整備後前往第 4 話幫錫鐵人找回心！",
      4: "感情紅心爐奪回！【錫鐵人（重裝鋼心機）】正式入隊，整備後前往第 5 話喚醒膽小獅的勇氣！",
      5: "奧茲三人組大合流！【膽小獅（勇氣獅王機）】入隊，整備後可自由編組出擊第 6 話支援灰姑娘！",
      6: "午夜斷電危機解除！【灰姑娘】與成功勸回的【豬大哥】正式入隊！整備後編組出擊第 7 話《強制睡眠領域》！",
      7: "睡美人覺醒入隊——但緊急警報傳來，外婆家遭聯軍突襲！整備後火速回防第 8 話！",
      8: "紅帽一號機大破並遭遇帝國大軍包圍撤退！小紅帽改搭高速【紅帽緊急指揮艇】，整備後出擊第 9 話！",
      9: "成功護送小紅帽指揮艇突破封鎖！整備後出擊第 10 話殺進紅豆湯實驗室啟動【紅帽二號機】！",
      10: "傳說後繼機【紅帽二號機 RED-02】覺醒大破大野狼！已選定接下來第 11～14 話的前進分支路線，整備後出擊！",
      "11A": "【A 路線】三隻小豬世紀重逢！【豬二哥・伍迪（千年原木重裝機）】入隊，整備後迎戰第 12 話 A 三隻小豬債務完結篇！",
      "12A": "【A 路線】高利貸借據化為灰燼，三隻小豬兄弟故事圓滿落幕！整備後火速馳援第 13 話 A 水晶礦坑！",
      "13A": "【A 路線】礦坑外圍守住了！緊接著深入主礦脈迎戰第 14 話 A 白雪公主下篇與壞皇后最終對決！",
      "14A": "【A 路線完結・雙線合流！】白雪公主正式入隊，並與 B 線夥伴【人魚公主】【愛麗絲】盛大會師！整備後進入主線第 15 話！",
      "11B": "【B 路線】糖霜海峽外圍突破！【人魚公主・艾莉兒（潮汐聲納機）】正式加入（第二位修理王牌），整備後出擊第 12 話 B！",
      "12B": "【B 路線】人魚公主與皮諾丘雙修理默契大爆發，徹底淨化深海護盾！整備後馳援第 13 話 B 奇境茶會！",
      "13B": "【B 路線】奇境廣場解危！【愛麗絲（懷錶量子機）】正式加入，整備後追進第 14 話 B 懷錶迷宮！",
      "14B": "【B 路線完結・雙線合流！】奇境時間核心奪回，並與 A 線夥伴【豬二哥】【白雪公主】盛大會師！整備後進入主線第 15 話！",
      15: "高空雷雲護盾瓦解！前方偵測到散發化學糖漿氣味的盜版工廠，整備後出擊第 16 話！",
      16: "盜版紅豆湯工廠炸毀！【糖果屋兄妹（雙核變形機：哥哥坦型 ⇄ 妹妹敏捷型）】正式加入格納庫！整備後前往第 17 話藍鬍子禁庫！",
      17: "攻破藍鬍子武裝禁庫！睡美人習得【深層夢境・超重力枕頭星爆】、豬三弟習得【超鋼筋・城堡重砲】！整備後出擊第 18 話！",
      18: "擊碎冰雪女王的絕對零度！白雪公主習得【極光菱鏡・七彩齊射】、灰姑娘習得【午夜星塵・高跟光束斬】！整備後出擊第 19 話！",
      19: "帝國黃金護城龍擊墜！膽小獅習得【百獸霸王・黃金咆哮砲】、皮諾丘習得【誠實極限・萬米電磁長鼻砲】！整備後迎戰第 20 話！",
      20: "通過無頭騎士的終極試煉！愛麗絲與糖果屋兄妹雙形態覺醒究極必殺——第 21～25 話最終五連戰開放【10 機大陣容出擊】！",
      21: "擊潰虎克船長的海賊艦隊，強行登陸帝國外海門！整備後直撲第 22 話皇城內門三幹部總決戰！",
      22: "邪惡繼母、壞皇后、黑魔女三幹部全面潰敗！皇城內門洞開，整備後衝進第 23 話迎戰宿敵狼皇！",
      23: "宿命的黑核狼皇倒下！大野狼竟爆出外婆把總部改建成紅豆湯廚房的驚人真相……整備後迎戰第 24 話黑暗要塞！",
      24: "暴走的終焉黑暗要塞徹底瓦解！🔥【紅帽二號機】覺醒最終奧義《紅蓮星爆・雙斧連斬》，整備後迎接最終第 25 話挑戰外婆！",
      25: "🏆 全 25 話破關大結局！通過外婆【紅豆湯武神】的百年火候畢業考，全體反派被罰在紅豆湯總店打工抵債，童話大陸迎來最熱鬧的和平！"
    };
    this.els.resultDesc.textContent = isVictory
      ? (stageResultDescs[stId] || `第 ${stId} 話過關！進入整備階段強化戰力吧！`)
      : ((failOverride && failOverride.desc) || "任務失敗……已賺取的資金與經驗值皆已保留，前往整備區改造強化後再戰吧！");

    const aliveAllies = state.units.filter(u => u.faction === "player" && u.hp > 0).length;
    const earned = settlement ? settlement.goldEarned : 0;
    const aceClearBonuses = (settlement && Array.isArray(settlement.aceClearBonuses)) ? settlement.aceClearBonuses : [];
    const totalAceClearGold = (settlement && settlement.totalAceClearGold) || 0;
    const factoryG1Choice = settlement ? settlement.factoryG1Choice : null;
    const factoryG1Name = settlement ? (settlement.factoryG1Name || "") : "";
    const factoryBonusGold = (settlement && settlement.factoryBonusGold) || 0;
    const factoryBonusPP = (settlement && settlement.factoryBonusPP) || 0;
    const stageDamageDealt = (settlement && settlement.stageDamageDealt) || 0;
    const stagePpEarned = (settlement && settlement.stagePpEarned) || 0;
    const stageDroppedParts = (settlement && Array.isArray(settlement.stageDroppedParts)) ? settlement.stageDroppedParts : [];
    const repairList = settlement ? settlement.destroyedAllies : [];
    const totalRepair = settlement ? settlement.totalRepairCost : 0;
    const repairCharged = settlement ? settlement.repairCharged : 0;
    const netGold = earned + totalAceClearGold + factoryBonusGold - repairCharged;
    const currentTotalGold = settlement ? settlement.currentGold : 0;
    const currentTotalPP = (settlement && typeof settlement.currentPP === "number")
      ? settlement.currentPP
      : (window.SFTW.Campaign && window.SFTW.Campaign.getPP ? window.SFTW.Campaign.getPP() : 0);

    const aceClearBonusHtml = aceClearBonuses.length > 0
      ? aceClearBonuses.map(b => `
          <div class="finance-row gain" style="color:#fde047;">
            <span>👑 ${b.pilotName} 王牌【${b.aceName}】出擊通關獎勵</span>
            <strong>${b.amount > 0 ? `+${b.amount.toLocaleString()} G` : ""}${b.amount > 0 && b.ppAmount > 0 ? " ／ " : ""}${b.ppAmount > 0 ? `+${b.ppAmount.toLocaleString()} PP` : ""}</strong>
          </div>
        `).join("")
      : "";

    const zeroLossPpBonus = (isVictory && settlement && settlement.zeroLossPpBonus > 0) ? settlement.zeroLossPpBonus : 0;
    const zeroLossBonusHtml = zeroLossPpBonus > 0
      ? `
          <div class="finance-row gain" style="color:#4ade80;">
            <span>🛡️ 零損機完美通關操作獎勵</span>
            <strong>+${zeroLossPpBonus.toLocaleString()} PP</strong>
          </div>
        `
      : "";

    const factoryG1Entries = (settlement && Array.isArray(settlement.factoryG1Entries))
      ? settlement.factoryG1Entries
      : (factoryG1Choice ? [{ key: factoryG1Choice, name: factoryG1Name, gold: factoryBonusGold, pp: factoryBonusPP }] : []);

    const factoryG1RowsHtml = (isVictory && factoryG1Entries.length > 0)
      ? factoryG1Entries.map(entry => `
          ${entry.gold > 0 ? `
            <div class="finance-row gain" style="color:#fcd34d;">
              <span>🏭 工廠 GRADE 1-${entry.key}【${entry.name}】（傷害 ${stageDamageDealt.toLocaleString()} ÷ ${entry.key === "A" ? 20 : 40}）</span>
              <strong>+${entry.gold.toLocaleString()} G</strong>
            </div>
          ` : ""}
          ${entry.pp > 0 ? `
            <div class="finance-row gain" style="color:#d8b4fe;">
              <span>🏭 工廠 GRADE 1-${entry.key}【${entry.name}】（擊墜 ${state.defeatedEnemies} × ${entry.key === "B" ? 10 : 5}）</span>
              <strong>+${entry.pp.toLocaleString()} PP</strong>
            </div>
          ` : ""}
        `).join("")
      : "";

    const droppedPartsHtml = stageDroppedParts.length > 0
      ? `
          <div style="margin-top:8px;padding-top:8px;border-top:1px dashed rgba(148,163,184,0.28);">
            <div style="font-size:12px;font-weight:800;color:#fde68a;margin-bottom:4px;">🎁 本關獲得強化零件（共 ${stageDroppedParts.length} 件）</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${stageDroppedParts.map(p => `<span class="part-mini-pill">${p.icon} ${p.name}</span>`).join("")}
            </div>
          </div>
        `
      : "";

    const repairDetailHtml = repairList.length > 0
      ? `
        <div class="repair-list">
          ${repairList.map(r => `<div>• ${r.mechName}（${r.pilotName}）：-${r.repairCost.toLocaleString()} G</div>`).join("")}
        </div>
      `
      : `<div style="font-size:12px;color:#4ade80;margin:2px 0 6px 8px;">✨ 全機無損生還！修理費 0 G</div>`;

    const defeatNoteHtml = !isVictory
      ? `<div style="font-size:11px;color:#93c5fd;margin-top:4px;">※ 戰敗重整保護：本場獲得的資金、PP、強化零件與經驗值已全數保留，本次不扣修理費！</div>`
      : "";

    this.els.resultStats.innerHTML = `
      <div class="finance-row"><span>經過回合數</span><strong>${state.turn} 回合</strong></div>
      <div class="finance-row"><span>擊破敵機數</span><strong>${state.defeatedEnemies} 台</strong></div>
      <div class="finance-row"><span>我方給予總傷害</span><strong>${stageDamageDealt.toLocaleString()}</strong></div>
      <div class="finance-row"><span>我方存活機體</span><strong>${aliveAllies} 台</strong></div>
      <div class="finance-box">
        <div style="font-size:12px;font-weight:800;color:#38bdf8;margin-bottom:4px;">💰 戰後資金、PP 與戰利品結算</div>
        <div class="finance-row gain"><span>本關擊墜獲得金幣（已即時入帳）</span><strong>+${earned.toLocaleString()} G</strong></div>
        <div class="finance-row gain" style="color:#d8b4fe;"><span>本關擊墜獲得共享 PP（已即時入帳）</span><strong>+${stagePpEarned.toLocaleString()} PP</strong></div>
        ${zeroLossBonusHtml}
        ${aceClearBonusHtml}
        ${factoryG1RowsHtml}
        <div class="finance-row loss"><span>機體修理費合計（${repairList.length} 台損毀）</span><strong>${repairCharged > 0 ? `-${repairCharged.toLocaleString()} G` : `${totalRepair > 0 ? `0 G（原 ${totalRepair.toLocaleString()} G 免收）` : "0 G"}`}</strong></div>
        ${repairDetailHtml}
        <div class="finance-row ${netGold >= 0 ? "gain" : "loss"}">
          <span>本關淨資金收益</span>
          <strong>${netGold >= 0 ? "+" : ""}${netGold.toLocaleString()} G</strong>
        </div>
        <div class="finance-row total">
          <span>目前持有總資金 ／ 共享 PP</span>
          <span>💰 ${currentTotalGold.toLocaleString()} G ｜ 🧪 ${currentTotalPP.toLocaleString()} PP</span>
        </div>
        ${droppedPartsHtml}
        ${defeatNoteHtml}
      </div>
    `;

    this.els.btnResultIntermission.textContent = isVictory
      ? "🔧 進入整備階段（改造與下一關）"
      : "🔧 帶著保留資金進入整備階段";
    const btnReplay = document.getElementById("btn-result-replay");
    if (btnReplay) {
      if (isVictory) {
        btnReplay.classList.add("hidden");
      } else {
        btnReplay.classList.remove("hidden");
        btnReplay.textContent = `↻ 重新挑戰第 ${stId} 話`;
      }
    }
    this.els.resultModal.classList.remove("hidden");
  },

  /**
   * 格納室精簡清單點擊展開之共用詳情／操作彈窗（支援 ◀ 上一台 / 下一台 ▶ 快速切換＋同 ID 重刷保留捲動位置）
   */
  openIntermissionDetailModal({
    title = "詳細資料",
    resourceHtml = "",
    bodyHtml = "",
    itemIds = [],
    activeId = null,
    prevLabel = "◀ 上一台",
    nextLabel = "下一台 ▶",
    onSwitch = null,
    onClose = null,
    bindBody = null
  } = {}) {
    const modal = this.els.intermissionDetailModal;
    const body = this.els.intermissionDetailBody;
    if (!modal || !body) return;

    const wasOpen = !modal.classList.contains("hidden");
    const sameItem = wasOpen && this._intermissionDetailLastId === activeId;
    const prevScroll = sameItem ? body.scrollTop : 0;

    this._intermissionDetailLastId = activeId;
    this._intermissionDetailOnClose = onClose || (() => this.closeIntermissionDetailModal());

    const list = Array.isArray(itemIds) ? itemIds : [];
    const curIdx = Math.max(0, list.indexOf(activeId));
    const total = list.length;

    if (this.els.intermissionDetailTitle) {
      this.els.intermissionDetailTitle.textContent = title;
    }
    if (this.els.intermissionDetailRes) {
      if (resourceHtml) {
        this.els.intermissionDetailRes.innerHTML = resourceHtml;
        this.els.intermissionDetailRes.classList.remove("hidden");
      } else {
        this.els.intermissionDetailRes.innerHTML = "";
        this.els.intermissionDetailRes.classList.add("hidden");
      }
    }
    if (this.els.intermissionDetailCounter) {
      this.els.intermissionDetailCounter.textContent = total > 0 ? `${curIdx + 1} / ${total}` : "—";
    }
    if (this.els.btnIntermissionDetailPrev) {
      this.els.btnIntermissionDetailPrev.textContent = prevLabel;
      this.els.btnIntermissionDetailPrev.disabled = total <= 1;
    }
    if (this.els.btnIntermissionDetailNext) {
      this.els.btnIntermissionDetailNext.textContent = nextLabel;
      this.els.btnIntermissionDetailNext.disabled = total <= 1;
    }

    this._intermissionDetailOnPrev = () => {
      if (total <= 1 || !onSwitch) return;
      const nextIdx = (curIdx - 1 + total) % total;
      onSwitch(list[nextIdx]);
    };
    this._intermissionDetailOnNext = () => {
      if (total <= 1 || !onSwitch) return;
      const nextIdx = (curIdx + 1) % total;
      onSwitch(list[nextIdx]);
    };

    body.innerHTML = bodyHtml;
    modal.classList.remove("hidden");
    body.scrollTop = sameItem ? prevScroll : 0;

    if (typeof bindBody === "function") {
      bindBody(body);
    }
  },

  closeIntermissionDetailModal() {
    if (this.els.intermissionDetailModal) {
      this.els.intermissionDetailModal.classList.add("hidden");
    }
    this._intermissionDetailLastId = null;
  },

  /**
   * 經典戰棋格納庫精簡清單列產生器（支援表頭點擊排序、選中金線高亮、點擊整列彈出操作視窗）
   */
  buildSrwRosterTable({ columns = [], rows = [], sortKey = "default", sortDir = "desc", activeId = null, tableClass = "" } = {}) {
    const headCells = columns.map(col => {
      const isSorted = col.sortKey && sortKey === col.sortKey;
      const arrow = isSorted ? (sortDir === "asc" ? " ▲" : " ▼") : (col.sortKey ? " ⇅" : "");
      const cls = `srw-th ${col.cls || ""} ${col.sortKey ? "sortable" : ""} ${isSorted ? "sorted" : ""}`;
      if (col.sortKey) {
        return `<button type="button" class="${cls}" data-sort-key="${col.sortKey}">${col.label}<span class="srw-sort-arrow">${arrow}</span></button>`;
      }
      return `<div class="${cls}">${col.label}</div>`;
    }).join("");

    const rowsHtml = rows.map(r => {
      const isSelected = activeId && r.id === activeId;
      const rowCls = `srw-row ${isSelected ? "active" : ""} ${r.disabled ? "disabled" : ""} ${r.rowCls || ""}`;
      const cellsHtml = r.cells.map((cell, i) => {
        const colCls = (columns[i] && columns[i].cls) || "";
        return `<div class="srw-td ${colCls}">${cell}</div>`;
      }).join("");
      return `<button type="button" class="${rowCls}" data-row-id="${r.id}" ${r.disabled ? "disabled" : ""}>${cellsHtml}</button>`;
    }).join("");

    return `
      <div class="srw-table ${tableClass}">
        <div class="srw-thead">${headCells}</div>
        <div class="srw-tbody">${rowsHtml}</div>
      </div>
    `;
  },

  /**
   * 渲染整備階段（Intermission）：機體一覽 / 駕駛員一覽 / 機體＋武器改造 / 強化零件 / 外婆工廠 / 📖 敵我圖鑑
   */
  renderIntermission(activeTab, selectedMechId, selectedStageId, handlers, codexSubTab = "mechs", factoryState = null) {
    if (window.SFTW.applyTestToolsVisibility) {
      window.SFTW.applyTestToolsVisibility();
    }
    const Campaign = window.SFTW.Campaign;
    const Templates = window.SFTW.UnitTemplates;
    const UpCfg = window.SFTW.UpgradeConfig;

    const roster = Campaign.data.roster;
    const gold = Campaign.getGold();
    const pp = Campaign.getPP ? Campaign.getPP() : 0;
    const isTowerPrep = !!(Campaign.isInTowerMode && Campaign.isInTowerMode());

    if (this.els.intermissionTag) {
      this.els.intermissionTag.textContent = isTowerPrep
        ? "GRANDMA'S TRIAL TOWER // 試煉塔完全體專屬整備室（獨立沙盒・不影響主線）"
        : "INTERMISSION // 戰間整備階段";
    }
    if (this.els.intermissionTitle) {
      this.els.intermissionTitle.textContent = isTowerPrep
        ? "🗼 外婆的試煉塔 — 完全體沙盒格納庫"
        : "格林聯邦格納庫";
    }
    if (this.els.intermissionGoldBox) {
      this.els.intermissionGoldBox.classList.toggle("hidden", isTowerPrep);
    }
    if (this.els.intermissionFooter) {
      this.els.intermissionFooter.classList.toggle("hidden", isTowerPrep);
    }
    if (this.els.btnIntermissionTowerReset) {
      this.els.btnIntermissionTowerReset.classList.toggle("hidden", !isTowerPrep);
    }
    if (this.els.btnIntermissionTowerExit) {
      this.els.btnIntermissionTowerExit.classList.remove("hidden");
    }
    const btnAddGoldTest = document.getElementById("btn-intermission-add-gold");
    if (btnAddGoldTest && isTowerPrep) {
      btnAddGoldTest.classList.add("hidden");
    }

    this.els.intermissionGold.textContent = `${gold.toLocaleString()} G`;
    if (this.els.intermissionPp) {
      this.els.intermissionPp.textContent = `${pp.toLocaleString()} PP`;
    }
    if (this.els.intermissionTurns) {
      if (isTowerPrep && window.SFTW.Tower) {
        const bestW = (window.SFTW.Tower.saveData && window.SFTW.Tower.saveData.bestWave) || 0;
        if (this.els.intermissionTurnsLabel) this.els.intermissionTurnsLabel.textContent = "歷史最高紀錄";
        this.els.intermissionTurns.textContent = `第 ${bestW} 波`;
      } else {
        if (this.els.intermissionTurnsLabel) this.els.intermissionTurnsLabel.textContent = "累計總回合";
        const runMap = (Campaign.data && Campaign.data.runStageTurns && typeof Campaign.data.runStageTurns === "object") ? Campaign.data.runStageTurns : {};
        // 與「閃電戰指揮官」成就一致：僅計算 1～25 話主線回合數（排除第 26 話真結局）
        const totalRunTurns = Object.entries(runMap)
          .filter(([k]) => String(k) !== "26")
          .reduce((acc, [, v]) => acc + (Number(v) || 0), 0);
        this.els.intermissionTurns.textContent = `${totalRunTurns} 回合`;
      }
    }
    document.querySelectorAll(".intermission-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.tab === activeTab);
    });

    // 更新關卡選擇器與出擊按鈕文字（相容 A／B 分支鍵值如 11A、14B；試煉塔改顯示 8 機出擊按鈕）
    const targetStage = window.SFTW.getStage ? window.SFTW.getStage(selectedStageId) : (window.SFTW.Stages[selectedStageId] || window.SFTW.Stage1);
    this.els.btnIntermissionSortie.textContent = isTowerPrep
      ? "🗼 挑選 8 機・挑戰外婆的試煉塔！"
      : `🚀 出擊：第 ${targetStage.id} 話`;
    document.querySelectorAll(".stage-pick-btn").forEach(btn => {
      btn.classList.toggle("active", String(btn.dataset.stage) === String(targetStage.id));
    });

    const container = this.els.intermissionContent;
    const detailOpen = !!(factoryState && factoryState.detailOpen);
    const detailId = (factoryState && factoryState.detailId) || null;
    const sortKey = (factoryState && factoryState.sortKey) || "default";
    const sortDir = (factoryState && factoryState.sortDir) || "desc";

    const sortListBy = (ids, getters) => {
      const copy = [...ids];
      if (!sortKey || sortKey === "default" || !getters[sortKey]) return copy;
      const fn = getters[sortKey];
      copy.sort((a, b) => {
        const va = fn(a);
        const vb = fn(b);
        if (typeof va === "string" || typeof vb === "string") {
          const cmp = String(va).localeCompare(String(vb), "zh-Hant");
          return sortDir === "asc" ? cmp : -cmp;
        }
        const diff = (Number(va) || 0) - (Number(vb) || 0);
        return sortDir === "asc" ? diff : -diff;
      });
      return copy;
    };

    const bindTableEvents = (root) => {
      root.querySelectorAll("[data-sort-key]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (handlers && handlers.onSortList) handlers.onSortList(btn.dataset.sortKey);
        });
      });
      root.querySelectorAll(".srw-row:not(:disabled)").forEach(row => {
        row.addEventListener("click", () => {
          if (handlers && handlers.onOpenDetail) handlers.onOpenDetail(row.dataset.rowId);
        });
      });
    };

    // 分頁：🧩 強化零件（經典清單列 ＋ 點擊彈出零件裝卸視窗）
    if (activeTab === "parts") {
      const catalog = window.SFTW.PartsCatalog || {};
      const order = window.SFTW.PartsOrder || Object.keys(catalog);
      const inv = Campaign.getPartInventory ? Campaign.getPartInventory() : {};
      const invItems = order.filter(pid => (inv[pid] || 0) > 0);
      const totalBagCount = invItems.reduce((s, pid) => s + (inv[pid] || 0), 0);

      const bagHtml = invItems.length > 0
        ? invItems.map(pid => {
            const p = catalog[pid];
            return `
              <div class="part-bag-chip tier-${p.tier}">
                <span class="part-bag-name">${p.icon} ${p.name} <strong>×${inv[pid]}</strong></span>
                <span class="part-bag-desc">${p.tierLabel} ｜ ${p.desc}</span>
              </div>
            `;
          }).join("")
        : `<div class="parts-empty-hint">背包目前尚無閒置零件</div>`;

      // 去重（糖果兄妹共用插槽）
      const seenUpgradeKeys = new Set();
      const dedupIds = [];
      for (const id of roster) {
        const upKey = Campaign.getUpgradeKey(id);
        const tpl = window.SFTW.getActiveTemplate(id);
        if (!tpl) continue;
        if (tpl.transformPair && seenUpgradeKeys.has(upKey)) continue;
        seenUpgradeKeys.add(upKey);
        dedupIds.push(id);
      }

      const sortedIds = sortListBy(dedupIds, {
        mech: (id) => (window.SFTW.getActiveTemplate(id) || {}).mechName || id,
        equipped: (id) => (Campaign.getEquippedParts ? Campaign.getEquippedParts(id) : []).filter(Boolean).length,
        pilot: (id) => (window.SFTW.getActiveTemplate(id) || {}).pilotName || id
      });

      const rows = sortedIds.map(id => {
        const tpl = window.SFTW.getActiveTemplate(id);
        const eq = Campaign.getEquippedParts ? Campaign.getEquippedParts(id) : [null, null];
        const eqCount = eq.filter(Boolean).length;
        const slotPills = eq.map(pid => {
          const info = pid ? catalog[pid] : null;
          return info
            ? `<span class="srw-part-pill tier-${info.tier}">${info.icon} ${info.name}</span>`
            : `<span class="srw-part-pill empty">— 空槽</span>`;
        }).join("");
        const twinTag = tpl.transformPair ? ` <span class="srw-mini-tag">🔄共享</span>` : "";
        return {
          id,
          cells: [
            `<div class="srw-unit-cell"><div class="srw-mini-icon">${window.SFTW.getSpriteSvg(tpl.spriteId)}</div><div class="srw-unit-texts"><div class="srw-main-name">${tpl.mechName}${twinTag}</div><div class="srw-sub-name">${tpl.pilotName}</div></div></div>`,
            `<div class="srw-parts-col">${slotPills}</div>`,
            `<span class="srw-count-pill ${eqCount === 2 ? "full" : (eqCount > 0 ? "some" : "")}">${eqCount}/2</span>`
          ]
        };
      });

      const tableHtml = this.buildSrwRosterTable({
        columns: [
          { label: "機體", sortKey: "mech", cls: "col-main" },
          { label: "已裝強化零件", cls: "col-parts" },
          { label: "格數", sortKey: "equipped", cls: "col-num" }
        ],
        rows,
        sortKey,
        sortDir,
        activeId: detailOpen ? detailId : null,
        tableClass: "srw-table-parts"
      });

      // 計算全 24 種零件的固定總數（背包閒置 + 全隊已裝備）、閒置餘數與目前持有者明細
      const equippedCountMap = {};
      const equippedHoldersMap = {};
      for (const id of dedupIds) {
        const eq = Campaign.getEquippedParts ? Campaign.getEquippedParts(id) : [null, null];
        const t = window.SFTW.getActiveTemplate(id);
        eq.forEach((pid, sIdx) => {
          if (!pid) return;
          equippedCountMap[pid] = (equippedCountMap[pid] || 0) + 1;
          if (!equippedHoldersMap[pid]) equippedHoldersMap[pid] = [];
          equippedHoldersMap[pid].push({
            uid: id,
            slotIdx: sIdx,
            mechName: t ? t.mechName : id,
            pilotName: t ? t.pilotName : "",
            spriteId: t ? t.spriteId : id
          });
        });
      }
      const unlockedTypeCount = order.filter(pid => ((inv[pid] || 0) + (equippedCountMap[pid] || 0)) > 0).length;

      container.innerHTML = `
        <div class="parts-shell">
          <div class="parts-bag-panel parts-bag-compact">
            <div class="parts-panel-title" style="margin-bottom:0;">
              <span>🎒 強化零件庫存（已獲得 ${unlockedTypeCount}/${order.length} 種 ｜ 閒置 ${totalBagCount} 件）</span>
            </div>
            ${totalBagCount === 0 ? `<div class="parts-empty-hint" style="margin-top:4px;padding:0;">背包目前尚無閒置零件</div>` : ""}
          </div>
          ${tableHtml}
        </div>
      `;
      bindTableEvents(container);

      // 若已點選機體 → 彈出該機專屬「經典 SRW 分頁式（5 個一頁・固定位置・未知顯示 ？？？）強化零件選單」
      if (detailOpen && sortedIds.length > 0) {
        const curId = sortedIds.includes(detailId) ? detailId : sortedIds[0];
        const tpl = window.SFTW.getActiveTemplate(curId);
        const eq = Campaign.getEquippedParts ? Campaign.getEquippedParts(curId) : [null, null];
        const pairNote = tpl.transformPair ? `<span class="part-shared-badge">🔄 雙形態共享</span>` : "";
        const activeSlotIdx = (factoryState && Number(factoryState.partSlotIdx) === 1) ? 1 : 0;
        const otherSlotIdx = activeSlotIdx === 0 ? 1 : 0;
        const curSlotPid = eq[activeSlotIdx] || null;
        const otherSlotPid = eq[otherSlotIdx] || null;

        const PAGE_SIZE = 5;
        const totalPages = Math.max(1, Math.ceil(order.length / PAGE_SIZE));
        const curPage = Math.max(0, Math.min(totalPages - 1, Number(factoryState && factoryState.partPage) || 0));
        const pageSlice = order.slice(curPage * PAGE_SIZE, (curPage + 1) * PAGE_SIZE);

        const slotTabsHtml = [0, 1].map(sIdx => {
          const pid = eq[sIdx];
          const info = pid ? catalog[pid] : null;
          const isSel = sIdx === activeSlotIdx;
          return `
            <button type="button" class="srw-slot-tab ${isSel ? "active" : ""} ${info ? `filled tier-${info.tier}` : "empty"}" data-part-slot="${sIdx}">
              <div class="srw-slot-tab-top">
                <span>插槽 ${sIdx + 1}${isSel ? " ★編輯中" : ""}</span>
              </div>
              <div class="srw-slot-tab-name">${info ? `${info.icon} ${info.name}` : "— 空插槽 —"}</div>
              <div class="srw-slot-tab-desc">${info ? info.desc : "點擊選取並由下方清單裝備"}</div>
            </button>
          `;
        }).join("");

        const transferPid = (factoryState && factoryState.transferPartId && catalog[factoryState.transferPartId])
          ? factoryState.transferPartId
          : null;

        // 固定每頁永遠渲染滿 5 格（不足 5 格補上同高度空佔位格，確保翻頁時框體與按鈕位置完全不動！）
        const paddedSlice = Array.from({ length: PAGE_SIZE }, (_, i) => pageSlice[i] || null);
        const pageRowsHtml = paddedSlice.map(pid => {
          if (!pid) {
            return `<div class="srw-part-row filler" aria-hidden="true"></div>`;
          }
          const p = catalog[pid];
          const remain = inv[pid] || 0;
          const total = remain + (equippedCountMap[pid] || 0);

          if (total <= 0) {
            return `
              <button type="button" class="srw-part-row unknown" disabled>
                <div class="srw-part-main">
                  <div class="srw-part-title">❓ ？？？？？？</div>
                  <div class="srw-part-desc">尚未獲得此強化零件</div>
                </div>
                <div class="srw-part-counts">
                  <span class="srw-pc-rem zero">0</span>
                  <span class="srw-pc-tot">0</span>
                </div>
              </button>
            `;
          }

          const isCurrent = curSlotPid === pid;
          const isOtherDup = otherSlotPid === pid;
          const canDirectEquip = remain > 0 && !isCurrent && !isOtherDup;
          const canTransfer = remain <= 0 && total > 0 && !isCurrent && !isOtherDup;
          const tagHtml = isCurrent
            ? `<span class="srw-part-state equipped">裝備中</span>`
            : (isOtherDup
              ? `<span class="srw-part-state dup">他槽已裝</span>`
              : (canTransfer ? `<span class="srw-part-state transfer">🔄 轉移</span>` : ""));

          const rowCls = canDirectEquip
            ? "selectable"
            : (canTransfer ? "selectable transferable" : "unavailable");
          const dataAttr = canDirectEquip
            ? `data-equip-pid="${pid}"`
            : (canTransfer ? `data-transfer-pid="${pid}"` : "");

          return `
            <button type="button" class="srw-part-row tier-${p.tier} ${rowCls} ${isCurrent ? "is-current" : ""}" ${dataAttr} ${(canDirectEquip || canTransfer) ? "" : "disabled"}>
              <div class="srw-part-main">
                <div class="srw-part-title">${p.icon} ${p.name} ${tagHtml}</div>
                <div class="srw-part-desc">${p.desc}</div>
              </div>
              <div class="srw-part-counts">
                <span class="srw-pc-rem ${remain > 0 ? "has" : "zero"}">${remain}</span>
                <span class="srw-pc-tot">${total}</span>
              </div>
            </button>
          `;
        }).join("");

        // 若正在強制轉移餘數為 0 之零件 → 顯示「目前使用中機體清單」，一點即拆下並裝備給目前機體
        let transferPanelHtml = "";
        if (transferPid) {
          const tp = catalog[transferPid];
          const holders = (equippedHoldersMap[transferPid] || []).filter(h => h.uid !== curId);
          const holderBtnsHtml = holders.map(h => `
            <button type="button" class="srw-transfer-item" data-from-uid="${h.uid}" data-from-slot="${h.slotIdx}" data-part-id="${transferPid}">
              <div class="srw-mini-icon">${window.SFTW.getSpriteSvg(h.spriteId)}</div>
              <div class="srw-unit-texts">
                <div class="srw-main-name">${h.mechName}</div>
                <div class="srw-sub-name">${h.pilotName} ｜ 目前位於插槽 ${h.slotIdx + 1}</div>
              </div>
              <span class="srw-transfer-cta">拆下並裝備 ▶</span>
            </button>
          `).join("");
          transferPanelHtml = `
            <div class="srw-transfer-panel">
              <div class="srw-transfer-head">
                <div>
                  <div class="srw-transfer-title">🔄 強制轉移【${tp.icon} ${tp.name}】</div>
                  <div class="srw-transfer-sub">選擇要從哪台機體拆下，並直接裝備至【${tpl.mechName}】插槽 ${activeSlotIdx + 1}：</div>
                </div>
                <button type="button" class="id-nav-btn" id="btn-cancel-part-transfer">↩ 返回</button>
              </div>
              <div class="srw-transfer-list">${holderBtnsHtml || `<div class="parts-empty-hint">目前無其他機體裝備此零件</div>`}</div>
            </div>
          `;
        }

        const dotsHtml = Array.from({ length: totalPages }, (_, i) =>
          `<button type="button" class="srw-page-dot ${i === curPage ? "active" : ""}" data-part-page="${i}" aria-label="第 ${i + 1} 頁"></button>`
        ).join("");

        const modalBodyHtml = `
          <div class="part-unit-card" style="border:none;padding:0;background:transparent;gap:8px;">
            <div class="part-unit-head">
              <div class="part-unit-thumb zoomable-thumb" data-zoom-title="${tpl.mechName}" data-zoom-src="${window.SFTW.getMechImagePath(tpl.spriteId)}" title="點擊放大機體立繪">${window.SFTW.getSpriteSvg(tpl.spriteId)}</div>
              <div class="part-unit-meta">
                <div class="part-unit-name">${tpl.mechName}</div>
                <div class="part-unit-pilot">${tpl.pilotName} ${pairNote}</div>
              </div>
            </div>
            <div class="srw-slot-tabs">${slotTabsHtml}</div>
            ${transferPid ? transferPanelHtml : `
              <div class="srw-parts-menu" id="srw-parts-menu">
                <div class="srw-parts-pager">
                  <div class="srw-pager-controls">
                    <button type="button" class="srw-page-btn" id="btn-part-page-prev" ${totalPages <= 1 ? "disabled" : ""}>◀</button>
                    <span class="srw-page-num">${curPage + 1} / ${totalPages}</span>
                    <button type="button" class="srw-page-btn" id="btn-part-page-next" ${totalPages <= 1 ? "disabled" : ""}>▶</button>
                    <div class="srw-page-dots">${dotsHtml}</div>
                  </div>
                  <div class="srw-parts-colhead">
                    <span>餘</span>
                    <span>總</span>
                  </div>
                </div>
                <button type="button" class="srw-part-unequip-row" id="btn-part-unequip-cur" ${curSlotPid ? "" : "disabled"}>
                  <span>✕ 卸除插槽 ${activeSlotIdx + 1} 零件</span>
                  <span class="srw-unequip-sub">${curSlotPid && catalog[curSlotPid] ? catalog[curSlotPid].name : "目前為空"}</span>
                </button>
                <div class="srw-parts-list">${pageRowsHtml}</div>
              </div>
            `}
          </div>
        `;

        this.openIntermissionDetailModal({
          title: `🧩 強化零件 — ${tpl.mechName}`,
          resourceHtml: `🎒 閒置 <strong>${totalBagCount}</strong> 件`,
          bodyHtml: modalBodyHtml,
          itemIds: sortedIds,
          activeId: curId,
          prevLabel: "◀ 上一台",
          nextLabel: "下一台 ▶",
          onSwitch: (nid) => handlers && handlers.onSwitchDetail && handlers.onSwitchDetail(nid),
          onClose: () => handlers && handlers.onCloseDetail && handlers.onCloseDetail(),
          bindBody: (bodyEl) => {
            bodyEl.querySelectorAll("[data-part-slot]").forEach(btn => {
              btn.addEventListener("click", () => {
                if (handlers && handlers.onSelectPartSlot) {
                  handlers.onSelectPartSlot(Number(btn.dataset.partSlot));
                }
              });
            });
            const goPage = (p) => {
              const wrapped = (p + totalPages) % totalPages;
              if (handlers && handlers.onChangePartPage) handlers.onChangePartPage(wrapped);
            };
            const btnPrev = bodyEl.querySelector("#btn-part-page-prev");
            const btnNext = bodyEl.querySelector("#btn-part-page-next");
            if (btnPrev) btnPrev.addEventListener("click", () => goPage(curPage - 1));
            if (btnNext) btnNext.addEventListener("click", () => goPage(curPage + 1));
            bodyEl.querySelectorAll("[data-part-page]").forEach(dot => {
              dot.addEventListener("click", () => goPage(Number(dot.dataset.partPage)));
            });

            // 支援手機左右滑動（Swipe）快速切換零件頁籤
            const menuEl = bodyEl.querySelector("#srw-parts-menu");
            if (menuEl && totalPages > 1) {
              let startX = 0;
              let startY = 0;
              menuEl.addEventListener("touchstart", (e) => {
                if (e.touches && e.touches.length === 1) {
                  startX = e.touches[0].clientX;
                  startY = e.touches[0].clientY;
                }
              }, { passive: true });
              menuEl.addEventListener("touchend", (e) => {
                if (!e.changedTouches || e.changedTouches.length !== 1) return;
                const dx = e.changedTouches[0].clientX - startX;
                const dy = e.changedTouches[0].clientY - startY;
                if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                  goPage(dx < 0 ? curPage + 1 : curPage - 1);
                }
              }, { passive: true });
            }

            const btnUnequip = bodyEl.querySelector("#btn-part-unequip-cur");
            if (btnUnequip) {
              btnUnequip.addEventListener("click", () => {
                if (curSlotPid && handlers && handlers.onUnequipPart) {
                  handlers.onUnequipPart(curId, activeSlotIdx);
                }
              });
            }
            bodyEl.querySelectorAll("[data-equip-pid]").forEach(btn => {
              btn.addEventListener("click", () => {
                if (btn.disabled) return;
                if (handlers && handlers.onEquipPart) {
                  handlers.onEquipPart(curId, activeSlotIdx, btn.dataset.equipPid);
                }
              });
            });
            bodyEl.querySelectorAll("[data-transfer-pid]").forEach(btn => {
              btn.addEventListener("click", () => {
                if (btn.disabled) return;
                if (handlers && handlers.onOpenPartTransfer) {
                  handlers.onOpenPartTransfer(btn.dataset.transferPid);
                }
              });
            });
            const btnCancelTransfer = bodyEl.querySelector("#btn-cancel-part-transfer");
            if (btnCancelTransfer) {
              btnCancelTransfer.addEventListener("click", () => {
                if (handlers && handlers.onCancelPartTransfer) handlers.onCancelPartTransfer();
              });
            }
            bodyEl.querySelectorAll(".srw-transfer-item").forEach(btn => {
              btn.addEventListener("click", () => {
                if (handlers && handlers.onTransferPart) {
                  handlers.onTransferPart(
                    btn.dataset.fromUid,
                    Number(btn.dataset.fromSlot),
                    curId,
                    activeSlotIdx,
                    btn.dataset.partId
                  );
                }
              });
            });
            bodyEl.querySelectorAll(".zoomable-thumb").forEach(el => {
              el.addEventListener("click", () => {
                window.SFTW.AudioAdapter.playClick();
                this.openArtZoom(el.dataset.zoomTitle, el.dataset.zoomSrc);
              });
            });
          }
        });
      } else {
        this.closeIntermissionDetailModal();
      }
      return;
    }

    // 分頁：🏭 外婆的秘密工廠（三子分頁：① 系統 GRADE 提升 1～4 ｜ ② ⭐ PP 技能研習 ｜ ③ 💪 駕駛員能力養成，同消耗共享 PP）
    if (activeTab === "factory") {
      const factorySubTab = (factoryState && (factoryState.subTab === "skills" || factoryState.subTab === "training"))
        ? factoryState.subTab
        : "grades";
      const unlockedOptCnt = Campaign.getUnlockedFactoryOptionCount ? Campaign.getUnlockedFactoryOptionCount() : 0;
      const everUnlockedOptCnt = Campaign.getEverUnlockedFactoryOptions ? Campaign.getEverUnlockedFactoryOptions().size : unlockedOptCnt;
      const commonSkillTotal = (window.SFTW.CommonSkillsOrder || Object.keys(window.SFTW.CommonSkills || {})).length;
      const trainCfg = window.SFTW.PilotTrainingConfig || { cost: 150, gain: 5, maxStat: window.SFTW.MAX_PILOT_STAT || 400 };

      const subTabsBarHtml = `
        <div class="factory-subtabs-bar">
          <div class="factory-subtabs" role="tablist" aria-label="外婆工廠功能分頁">
            <button type="button" class="factory-subtab-btn ${factorySubTab === "grades" ? "active" : ""}" data-fsub="grades" role="tab" aria-selected="${factorySubTab === "grades"}">
              <span>🏭 系統 GRADE</span>
            </button>
            <button type="button" class="factory-subtab-btn ${factorySubTab === "skills" ? "active" : ""}" data-fsub="skills" role="tab" aria-selected="${factorySubTab === "skills"}">
              <span>⭐ 技能研習</span>
            </button>
            <button type="button" class="factory-subtab-btn ${factorySubTab === "training" ? "active" : ""}" data-fsub="training" role="tab" aria-selected="${factorySubTab === "training"}">
              <span>💪 能力養成</span>
            </button>
          </div>
        </div>
      `;

      const bindSubTabClicks = () => {
        container.querySelectorAll(".factory-subtab-btn").forEach(btn => {
          btn.addEventListener("click", () => {
            if (handlers && handlers.onSelectFactorySubTab) {
              handlers.onSelectFactorySubTab(btn.dataset.fsub);
            }
          });
        });
      };

      // 子分頁 3：💪 駕駛員能力養成（經典清單列 ＋ 點擊彈出能力養成視窗）
      if (factorySubTab === "training") {
        if (isTowerPrep) {
          this.closeIntermissionDetailModal();
          container.innerHTML = `
            <div class="factory-shell">
              ${subTabsBarHtml}
              <div class="tower-prep-lock-card">
                <div class="tower-prep-lock-icon">🗼</div>
                <div class="tower-prep-lock-title">試煉塔整備室全員六維已達 400 完全體上限！</div>
                <div class="tower-prep-lock-desc">
                  在《外婆的試煉塔》整備室中，全部 16 位駕駛員皆已自動設定為 <strong>Lv.30 滿等・六維全 400・50 殺 ACE・15 改神匠（75/75）</strong>。<br />
                  為了保留肉鴿構築的破限爽感，整備室贈送的 <strong>30,000 PP</strong> 專供配置 <strong>6 格共通技能</strong>；<strong>突破 400 屬性上限</strong>統一於塔內透過過波 <strong>3 選 1 肉鴿 BUFF 卡</strong>實現！
                </div>
                <button type="button" class="big-btn primary" id="btn-tower-goto-skills" style="margin-top:12px;">⭐ 前往 PP 技能研習（配置 6 格共通技能）</button>
              </div>
            </div>
          `;
          bindSubTabClicks();
          const goSkills = document.getElementById("btn-tower-goto-skills");
          if (goSkills && handlers && handlers.onSelectFactorySubTab) {
            goSkills.addEventListener("click", () => handlers.onSelectFactorySubTab("skills"));
          }
          return;
        }
        const statMetaList = window.SFTW.PilotStatMeta || [];
        const maxStat = trainCfg.maxStat || window.SFTW.MAX_PILOT_STAT || 400;

        const sortedIds = sortListBy(roster, {
          pilot: (id) => (window.SFTW.getActiveTemplate(id) || {}).pilotName || id,
          lv: (id) => (Campaign.getEffectiveStats(id) || {}).level || 1,
          totalStat: (id) => {
            const st = (Campaign.getEffectiveStats(id) || {}).pilotStats || {};
            return statMetaList.reduce((s, m) => s + (Number(st[m.key]) || 0), 0);
          },
          trained: (id) => {
            const tr = (Campaign.getEffectiveStats(id) || {}).trainedStats || {};
            return Object.values(tr).reduce((s, v) => s + (Number(v) || 0), 0);
          }
        });

        const rows = sortedIds.map(id => {
          const t = window.SFTW.getActiveTemplate(id);
          const e = Campaign.getEffectiveStats(id);
          const st = e.pilotStats || {};
          const tr = e.trainedStats || {};
          const trSum = Object.values(tr).reduce((s, v) => s + (Number(v) || 0), 0);
          const stSum = statMetaList.reduce((s, m) => s + (Number(st[m.key]) || 0), 0);
          const aceTag = e.isAce ? ` <span class="fskill-ace-tag">👑</span>` : "";
          return {
            id,
            cells: [
              `<div class="srw-unit-cell"><div class="srw-mini-icon pilot">${window.SFTW.getPilotSvg(t.spriteId)}</div><div class="srw-unit-texts"><div class="srw-main-name">${t.pilotName}${aceTag}</div><div class="srw-sub-name">${t.mechName}</div></div></div>`,
              `<span class="srw-lv-val">Lv.${e.level}</span>`,
              `<span class="srw-stat-val">${stSum}</span>`,
              `<span class="srw-count-pill ${trSum > 0 ? "some" : ""}">+${trSum}</span>`
            ]
          };
        });

        const tableHtml = this.buildSrwRosterTable({
          columns: [
            { label: "駕駛員", sortKey: "pilot", cls: "col-main" },
            { label: "Lv", sortKey: "lv", cls: "col-lv" },
            { label: "六維總和", sortKey: "totalStat", cls: "col-num" },
            { label: "已養成", sortKey: "trained", cls: "col-num" }
          ],
          rows,
          sortKey,
          sortDir,
          activeId: detailOpen ? detailId : null,
          tableClass: "srw-table-4col"
        });

        container.innerHTML = `
          <div class="factory-shell">
            ${subTabsBarHtml}
            ${tableHtml}
          </div>
        `;
        bindSubTabClicks();
        bindTableEvents(container);

        if (detailOpen && sortedIds.length > 0) {
          const activePilotId = sortedIds.includes(detailId) ? detailId : sortedIds[0];
          const activeTpl = window.SFTW.getActiveTemplate(activePilotId);
          const activeEff = Campaign.getEffectiveStats(activePilotId);
          const activeStats = activeEff.pilotStats || {};
          const activeTrained = activeEff.trainedStats || (Campaign.getPilotTrainedStats ? Campaign.getPilotTrainedStats(activePilotId) : {});
          const totalTrainedPts = Object.values(activeTrained).reduce((s, v) => s + (Number(v) || 0), 0);
          const totalStatSum = statMetaList.reduce((s, m) => s + (Number(activeStats[m.key]) || 0), 0);

          const statRowsHtml = statMetaList.map(m => {
            const curVal = Math.floor(activeStats[m.key] || 100);
            const trainedVal = Math.floor(activeTrained[m.key] || 0);
            const baseVal = Math.max(0, curVal - trainedVal);
            const isMax = curVal >= maxStat;
            const gainAmt = Math.min(trainCfg.gain, Math.max(0, maxStat - curVal));
            const nextVal = curVal + gainAmt;
            const canTrain = !isMax && pp >= trainCfg.cost;
            const basePct = Math.min(100, (baseVal / maxStat) * 100);
            const trainedPct = Math.min(100 - basePct, (trainedVal / maxStat) * 100);
            const btnText = isMax
              ? `★ 已達上限 ${maxStat}`
              : (!canTrain
                ? `🧪 PP 不足（${trainCfg.cost} PP）`
                : `💪 提升 +${gainAmt}（${trainCfg.cost} PP）`);

            return `
              <div class="ftrain-stat-row ${isMax ? "is-max" : ""}">
                <div class="ftrain-stat-head">
                  <div class="ftrain-stat-name">${m.icon || "💪"} ${m.label}</div>
                  <div class="ftrain-stat-desc">${m.desc}</div>
                </div>
                <div class="ftrain-stat-mid">
                  <div class="ftrain-stat-nums">
                    <span class="ftrain-cur-val">${curVal}${isMax ? ` <span class="ftrain-max-tag">MAX</span>` : ` <span class="ftrain-next-arrow">→ ${nextVal}</span>`}</span>
                    <span class="ftrain-sub-meta">上限 ${maxStat}${trainedVal > 0 ? ` ｜ <strong class="ftrain-bonus-tag">PP 養成 +${trainedVal}</strong>` : ""}</span>
                  </div>
                  <div class="ftrain-bar-track" aria-label="${m.label} ${curVal}/${maxStat}">
                    <div class="ftrain-bar-base" style="width:${basePct.toFixed(1)}%"></div>
                    <div class="ftrain-bar-trained" style="left:${basePct.toFixed(1)}%;width:${trainedPct.toFixed(1)}%"></div>
                  </div>
                </div>
                <button type="button" class="ftrain-buy-btn" data-train-stat="${m.key}" ${canTrain ? "" : "disabled"}>
                  ${btnText}
                </button>
              </div>
            `;
          }).join("");

          const twinStatNote = (activeTpl && activeTpl.transformPair)
            ? `<div class="fskill-twin-banner">🔄 糖果屋兄妹（漢賽爾／葛蕾特）保有各自獨立的六維數值，可分別強化！</div>`
            : "";

          const modalBodyHtml = `
            <div class="factory-skill-detail" style="border:none;padding:0;background:transparent;">
              <div class="fskill-pilot-header">
                <div class="inspect-avatar pilot zoomable-thumb" data-zoom-title="${activeTpl ? activeTpl.pilotName : activePilotId}" data-zoom-src="${activeTpl ? window.SFTW.getPilotImagePath(activeTpl.spriteId) : ""}" title="點擊放大駕駛員立繪">
                  ${activeTpl ? window.SFTW.getPilotSvg(activeTpl.spriteId) : ""}
                  <span class="zoom-badge-corner">🔍</span>
                </div>
                <div class="fskill-pilot-header-info">
                  <div class="fskill-pilot-header-name">
                    ${activeTpl ? activeTpl.pilotName : activePilotId}
                    <span class="fskill-pilot-lv">Lv.${activeEff.level}</span>
                    ${activeEff.isAce ? `<span class="ace-pill">👑 ACE</span>` : ""}
                    <span class="ftrain-summary-pill">PP 養成 +${totalTrainedPts}</span>
                  </div>
                  <div class="fskill-pilot-header-sub">搭乘：${activeTpl ? activeTpl.mechName : ""} ｜ 六維總和 <strong>${totalStatSum}</strong> / ${maxStat * 6}</div>
                </div>
              </div>
              ${twinStatNote}
              <div class="ftrain-stats-list">${statRowsHtml}</div>
            </div>
          `;

          this.openIntermissionDetailModal({
            title: `💪 能力養成 — ${activeTpl ? activeTpl.pilotName : activePilotId}`,
            resourceHtml: `🧪 <strong>${pp.toLocaleString()} PP</strong>`,
            bodyHtml: modalBodyHtml,
            itemIds: sortedIds,
            activeId: activePilotId,
            prevLabel: "◀ 上一位",
            nextLabel: "下一位 ▶",
            onSwitch: (nid) => handlers && handlers.onSwitchDetail && handlers.onSwitchDetail(nid),
            onClose: () => handlers && handlers.onCloseDetail && handlers.onCloseDetail(),
            bindBody: (bodyEl) => {
              bodyEl.querySelectorAll("[data-train-stat]").forEach(btn => {
                btn.addEventListener("click", () => {
                  if (btn.disabled) return;
                  if (handlers && handlers.onTrainPilotStat) {
                    handlers.onTrainPilotStat(activePilotId, btn.dataset.trainStat);
                  }
                });
              });
              bodyEl.querySelectorAll(".zoomable-thumb").forEach(el => {
                el.addEventListener("click", () => {
                  window.SFTW.AudioAdapter.playClick();
                  this.openArtZoom(el.dataset.zoomTitle, el.dataset.zoomSrc);
                });
              });
            }
          });
        } else {
          this.closeIntermissionDetailModal();
        }
        return;
      }

      // 子分頁 2：⭐ PP 技能研習（經典清單列 ＋ 點擊彈出技能研習視窗）
      if (factorySubTab === "skills") {
        const sortedIds = sortListBy(roster, {
          pilot: (id) => (window.SFTW.getActiveTemplate(id) || {}).pilotName || id,
          slots: (id) => (Campaign.getPilotCommonSkillSlots ? Campaign.getPilotCommonSkillSlots(id) : []).filter(Boolean).length,
          lv: (id) => (Campaign.getEffectiveStats(id) || {}).level || 1
        });

        const rows = sortedIds.map(id => {
          const t = window.SFTW.getActiveTemplate(id);
          const e = Campaign.getEffectiveStats(id);
          const pSlots = Campaign.getPilotCommonSkillSlots ? Campaign.getPilotCommonSkillSlots(id) : [];
          const eqCnt = pSlots.filter(Boolean).length;
          const dotsHtml = Array.from({ length: 6 }, (_, i) =>
            `<span class="srw-slot-dot ${pSlots[i] ? "filled" : ""}"></span>`
          ).join("");
          const twinTag = t.transformPair ? ` <span class="srw-mini-tag">🔄共用</span>` : "";
          const aceTag = e.isAce ? ` <span class="fskill-ace-tag">👑</span>` : "";
          return {
            id,
            cells: [
              `<div class="srw-unit-cell"><div class="srw-mini-icon pilot">${window.SFTW.getPilotSvg(t.spriteId)}</div><div class="srw-unit-texts"><div class="srw-main-name">${t.pilotName}${aceTag}${twinTag}</div><div class="srw-sub-name">${t.mechName}</div></div></div>`,
              `<div class="srw-dots-wrap"><div class="srw-slot-dots">${dotsHtml}</div><span class="srw-count-pill ${eqCnt >= 6 ? "full" : (eqCnt > 0 ? "some" : "")}">${eqCnt}/6</span></div>`,
              `<span class="srw-lv-val">Lv.${e.level}</span>`
            ]
          };
        });

        const tableHtml = this.buildSrwRosterTable({
          columns: [
            { label: "駕駛員", sortKey: "pilot", cls: "col-main" },
            { label: "已裝共通技能", sortKey: "slots", cls: "col-mid" },
            { label: "Lv", sortKey: "lv", cls: "col-lv" }
          ],
          rows,
          sortKey,
          sortDir,
          activeId: detailOpen ? detailId : null,
          tableClass: "srw-table-3col"
        });

        container.innerHTML = `
          <div class="factory-shell">
            ${subTabsBarHtml}
            ${tableHtml}
          </div>
        `;
        bindSubTabClicks();
        bindTableEvents(container);

        if (detailOpen && sortedIds.length > 0) {
          const activePilotId = sortedIds.includes(detailId) ? detailId : sortedIds[0];
          const activeTpl = window.SFTW.getActiveTemplate(activePilotId);
          const activeEff = Campaign.getEffectiveStats(activePilotId);
          const activeSlots = Campaign.getPilotCommonSkillSlots ? Campaign.getPilotCommonSkillSlots(activePilotId) : [null, null, null, null, null, null];
          const firstEmpty = activeSlots.findIndex(s => !s);
          const rawSlotIdx = factoryState ? factoryState.selectedSlotIdx : null;
          const selectedSlotIdx = (rawSlotIdx !== null && rawSlotIdx !== undefined && !Number.isNaN(Number(rawSlotIdx)) && Number(rawSlotIdx) >= 0 && Number(rawSlotIdx) < 6)
            ? Number(rawSlotIdx)
            : (firstEmpty >= 0 ? firstEmpty : 0);
          const catFilter = (factoryState && factoryState.categoryFilter) || "all";

          const personalSkill = activeEff.personalSkill || (window.SFTW.getPersonalSkill ? window.SFTW.getPersonalSkill(activePilotId) : null);
          const pairPersonal = (activeTpl && activeTpl.transformPair && window.SFTW.getPersonalSkill)
            ? window.SFTW.getPersonalSkill(activeTpl.transformPair)
            : null;
          const personalHtml = personalSkill ? `
            <div class="pilot-personal-skill-box" style="margin-bottom:0;">
              <div class="pilot-personal-skill-title">🌟 固有特技：<strong>${personalSkill.icon} ${personalSkill.name}</strong></div>
              <div class="pilot-personal-skill-desc">${personalSkill.desc}</div>
              ${pairPersonal ? `<div class="pilot-personal-skill-pair">🔄 搭檔形態：<strong>${pairPersonal.icon} ${pairPersonal.name}</strong>（${pairPersonal.shortDesc}）</div>` : ""}
            </div>
          ` : "";

          const slotBarHtml = activeSlots.map((sid, idx) => {
            const sk = sid && window.SFTW.getCommonSkill ? window.SFTW.getCommonSkill(sid) : null;
            const isTarget = idx === selectedSlotIdx;
            return `
              <button type="button" class="cs-modal-slot-btn ${sk ? "filled" : "empty"} ${isTarget ? "selected" : ""}" data-pick-slot="${idx}">
                <div class="fskill-slot-top">第 ${idx + 1} 格${isTarget ? " ★" : ""}</div>
                <div class="fskill-slot-title">${sk ? `${sk.icon} ${sk.name}` : "＋ 空槽位"}</div>
                <div class="fskill-slot-sub">${sk ? sk.shortDesc : "點選指定"}</div>
              </button>
            `;
          }).join("");

          const targetCurrentSid = activeSlots[selectedSlotIdx] || null;
          const targetCurrentSk = targetCurrentSid && window.SFTW.getCommonSkill ? window.SFTW.getCommonSkill(targetCurrentSid) : null;
          const actionHintHtml = targetCurrentSk
            ? `<div class="cs-modal-warn">⚠️ 第 ${selectedSlotIdx + 1} 格已裝備【${targetCurrentSk.icon} ${targetCurrentSk.name}】：點下方新技能將直接<strong>覆蓋取代</strong>。</div>`
            : `<div class="cs-modal-hint">✅ 目前指定裝備至 <strong>第 ${selectedSlotIdx + 1} 格空槽</strong></div>`;

          const order = window.SFTW.CommonSkillsOrder || Object.keys(window.SFTW.CommonSkills || {});
          const catDefs = [
            { key: "all", label: `全部 (${order.length})` },
            { key: "eco", label: "💰 經濟" },
            { key: "offense", label: "⚔️ 進攻" },
            { key: "defense", label: "🛡️ 防禦" },
            { key: "spirit", label: "✨ 精神" }
          ];
          const catFilterHtml = catDefs.map(c => `
            <button type="button" class="fskill-cat-btn ${catFilter === c.key ? "active" : ""}" data-skill-cat="${c.key}">${c.label}</button>
          `).join("");

          const equippedSet = new Set(activeSlots.filter(Boolean));
          const filteredOrder = catFilter === "all"
            ? order
            : order.filter(sid => window.SFTW.CommonSkills[sid] && window.SFTW.CommonSkills[sid].category === catFilter);

          const skillCardsHtml = filteredOrder.map(sid => {
            const sk = window.SFTW.CommonSkills[sid];
            if (!sk) return "";
            const already = equippedSet.has(sid);
            const canAfford = pp >= sk.cost;
            const disabled = already || !canAfford;
            const btnLabel = already
              ? "✅ 已裝備"
              : (!canAfford
                ? `🧪 PP 不足 (${sk.cost} PP)`
                : (targetCurrentSk
                  ? `⚠️ 覆蓋第 ${selectedSlotIdx + 1} 格 (${sk.cost} PP)`
                  : `🛒 習得裝備 (${sk.cost} PP)`));
            return `
              <div class="skill-shop-card cat-${sk.category} ${already ? "owned" : ""}">
                <div class="skill-shop-top">
                  <span class="skill-cat-pill">${sk.categoryLabel}</span>
                  <span class="skill-cost-pill">🧪 ${sk.cost} PP</span>
                </div>
                <div class="skill-shop-name">${sk.icon} ${sk.name}</div>
                <div class="skill-shop-desc">${sk.desc}</div>
                <button type="button" class="skill-buy-btn ${targetCurrentSk && !already ? "replace" : ""}" data-buy-skill="${sid}" ${disabled ? "disabled" : ""}>${btnLabel}</button>
              </div>
            `;
          }).join("");

          const twinShareBanner = (activeTpl && activeTpl.transformPair)
            ? `<div class="fskill-twin-banner">🔄 糖果屋兄妹共用同一組 6 格共通技能槽，任一方習得即雙形態同步生效！</div>`
            : "";

          const modalBodyHtml = `
            <div class="factory-skill-detail" style="border:none;padding:0;background:transparent;">
              <div class="fskill-pilot-header">
                <div class="inspect-avatar pilot zoomable-thumb" data-zoom-title="${activeTpl ? activeTpl.pilotName : activePilotId}" data-zoom-src="${activeTpl ? window.SFTW.getPilotImagePath(activeTpl.spriteId) : ""}" title="點擊放大駕駛員立繪">
                  ${activeTpl ? window.SFTW.getPilotSvg(activeTpl.spriteId) : ""}
                  <span class="zoom-badge-corner">🔍</span>
                </div>
                <div class="fskill-pilot-header-info">
                  <div class="fskill-pilot-header-name">
                    ${activeTpl ? activeTpl.pilotName : activePilotId}
                    <span class="fskill-pilot-lv">Lv.${activeEff.level}</span>
                    ${activeEff.isAce ? `<span class="ace-pill">👑 ACE</span>` : ""}
                    <span class="fskill-slot-badge">已裝 ${activeSlots.filter(Boolean).length} / 6</span>
                  </div>
                  <div class="fskill-pilot-header-sub">搭乘：${activeTpl ? activeTpl.mechName : ""} ｜ 💀 擊破 ${activeEff.kills || 0} 台</div>
                  ${personalHtml}
                </div>
              </div>
              ${twinShareBanner}
              <div class="inspect-section-title" style="margin:6px 0 6px;">📌 選擇欲裝備／覆蓋的共通技能槽（6 格）</div>
              <div class="cs-modal-slots-row">${slotBarHtml}</div>
              ${actionHintHtml}
              <div class="fskill-shop-head">
                <div class="inspect-section-title" style="margin:0;">🛒 可研習共通技能</div>
                <div class="fskill-cat-bar">${catFilterHtml}</div>
              </div>
              <div class="skill-shop-grid">${skillCardsHtml}</div>
            </div>
          `;

          this.openIntermissionDetailModal({
            title: `⭐ 技能研習 — ${activeTpl ? activeTpl.pilotName : activePilotId}`,
            resourceHtml: `🧪 <strong>${pp.toLocaleString()} PP</strong>`,
            bodyHtml: modalBodyHtml,
            itemIds: sortedIds,
            activeId: activePilotId,
            prevLabel: "◀ 上一位",
            nextLabel: "下一位 ▶",
            onSwitch: (nid) => handlers && handlers.onSwitchDetail && handlers.onSwitchDetail(nid),
            onClose: () => handlers && handlers.onCloseDetail && handlers.onCloseDetail(),
            bindBody: (bodyEl) => {
              bodyEl.querySelectorAll("[data-pick-slot]").forEach(btn => {
                btn.addEventListener("click", () => {
                  if (handlers && handlers.onSelectSkillSlot) {
                    handlers.onSelectSkillSlot(Number(btn.dataset.pickSlot));
                  }
                });
              });
              bodyEl.querySelectorAll("[data-skill-cat]").forEach(btn => {
                btn.addEventListener("click", () => {
                  if (handlers && handlers.onSelectSkillCategory) {
                    handlers.onSelectSkillCategory(btn.dataset.skillCat);
                  }
                });
              });
              bodyEl.querySelectorAll("[data-buy-skill]").forEach(btn => {
                btn.addEventListener("click", () => {
                  if (btn.disabled) return;
                  if (handlers && handlers.onBuyCommonSkill) {
                    handlers.onBuyCommonSkill(activePilotId, btn.dataset.buySkill, selectedSlotIdx);
                  }
                });
              });
              bodyEl.querySelectorAll(".zoomable-thumb").forEach(el => {
                el.addEventListener("click", () => {
                  window.SFTW.AudioAdapter.playClick();
                  this.openArtZoom(el.dataset.zoomTitle, el.dataset.zoomSrc);
                });
              });
            }
          });
        } else {
          this.closeIntermissionDetailModal();
        }
        return;
      }

      // 子分頁 1：🏭 系統 GRADE 提升（不開詳情彈窗）
      this.closeIntermissionDetailModal();
      const grades = window.SFTW.FactoryGrades || [];
      const roundNum = (Campaign.data && Campaign.data.playthroughCount) || 1;
      const maxPerGrade = Campaign.getMaxFactoryChoicesPerGrade ? Campaign.getMaxFactoryChoicesPerGrade() : Math.min(3, roundNum);
      const runPpAvail = Campaign.getRunPpAvailable ? Campaign.getRunPpAvailable() : (Campaign.getTotalPpEarned ? Campaign.getTotalPpEarned() : pp);
      const nextCarryRate = Campaign.getNewGamePlusCarryRateForNext ? Campaign.getNewGamePlusCarryRateForNext() : 0.20;
      const nextCarryPct = Math.round(nextCarryRate * 100);
      const nextCarryPP = Campaign.getNewGamePlusCarryPP ? Campaign.getNewGamePlusCarryPP() : Math.round(runPpAvail * nextCarryRate);

      const gradesHtml = grades.map(g => {
        const chosenList = Campaign.getFactoryGradeChoices ? Campaign.getFactoryGradeChoices(g.grade) : [];
        const chosenCount = chosenList.length;
        const prevUnlocked = g.grade === 1 || (Campaign.getFactoryGradeChoices && Campaign.getFactoryGradeChoices(g.grade - 1).length > 0);
        const canPickMoreInRound = chosenCount < maxPerGrade && chosenCount < 3;
        const canBuyAny = canPickMoreInRound && prevUnlocked && pp >= g.cost;

        let statusBadge = "";
        if (chosenCount >= 3) {
          statusBadge = `<span class="factory-grade-badge done">👑 全 3 項已完全解鎖（3/3 同時生效）</span>`;
        } else if (!prevUnlocked) {
          statusBadge = `<span class="factory-grade-badge locked">🔒 需先完成 GRADE ${g.grade - 1}</span>`;
        } else if (chosenCount >= maxPerGrade) {
          statusBadge = `<span class="factory-grade-badge done">✅ 本輪已啟用 ${chosenList.join("／")}（${chosenCount}/3・第 ${maxPerGrade + 1} 周目可再選下 1 項）</span>`;
        } else if (pp >= g.cost) {
          statusBadge = `<span class="factory-grade-badge ready">🔓 可解鎖（${chosenCount}/${maxPerGrade}・消耗 ${g.cost.toLocaleString()} PP）</span>`;
        } else {
          statusBadge = `<span class="factory-grade-badge need-pp">🧪 PP 不足（需要 ${g.cost.toLocaleString()} PP，尚缺 ${(g.cost - pp).toLocaleString()} PP）</span>`;
        }

        const optionsHtml = g.options.map(opt => {
          const isPicked = chosenList.includes(opt.key);
          const isRoundCapLocked = !isPicked && chosenCount >= maxPerGrade;
          const canBuyThis = !isPicked && canBuyAny;
          const cardCls = isPicked
            ? "factory-opt-card picked"
            : isRoundCapLocked
              ? "factory-opt-card other-locked"
              : canBuyThis
                ? "factory-opt-card buyable"
                : "factory-opt-card disabled";
          const btnText = isPicked
            ? "✅ 生效中"
            : isRoundCapLocked
              ? `🔒 第 ${maxPerGrade + 1} 周目開放加選`
              : !prevUnlocked
                ? `🔒 需先開 GRADE ${g.grade - 1}`
                : `🏭 選擇 ${opt.key}（${g.cost.toLocaleString()} PP）`;

          return `
            <div class="${cardCls}">
              <div class="factory-opt-head">
                <span class="factory-opt-key">選項 ${opt.key}</span>
                <span class="factory-opt-title">${opt.icon} ${opt.name}</span>
              </div>
              <div class="factory-opt-short">${opt.shortDesc}</div>
              <div class="factory-opt-desc">${opt.desc}</div>
              <button type="button" class="factory-buy-btn" data-grade="${g.grade}" data-key="${opt.key}" ${canBuyThis ? "" : "disabled"}>
                ${btnText}
              </button>
            </div>
          `;
        }).join("");

        return `
          <div class="factory-grade-block ${chosenCount >= maxPerGrade ? "grade-done" : (prevUnlocked ? "grade-open" : "grade-locked")}">
            <div class="factory-grade-head">
              <div>
                <div class="factory-grade-title">${g.title}</div>
                <div class="factory-grade-sub">${g.subtitle}</div>
              </div>
              ${statusBadge}
            </div>
            <div class="factory-options-grid">${optionsHtml}</div>
          </div>
        `;
      }).join("");

      container.innerHTML = `
        <div class="factory-shell">
          ${subTabsBarHtml}
          ${gradesHtml}
        </div>
      `;

      bindSubTabClicks();
      container.querySelectorAll(".factory-buy-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          if (btn.disabled) return;
          if (handlers.onPurchaseFactoryGrade) {
            handlers.onPurchaseFactoryGrade(Number(btn.dataset.grade), btn.dataset.key);
          }
        });
      });
      return;
    }

    // 分頁 1：🤖 機體一覽（經典清單列 ＋ 點擊彈出完整機體詳細資料）
    if (activeTab === "mechs") {
      const curMaxLv = Campaign.getMaxUpgradeLevel ? Campaign.getMaxUpgradeLevel() : (UpCfg.maxLevel || 10);
      const curMaxSlots = Campaign.getMaxTotalUpgradeSlots ? Campaign.getMaxTotalUpgradeSlots() : (curMaxLv * 5);

      const sortedIds = sortListBy(roster, {
        mech: (id) => (window.SFTW.getActiveTemplate(id) || {}).mechName || id,
        upgrade: (id) => Campaign.getTotalUpgradeCount ? Campaign.getTotalUpgradeCount(id) : 0,
        pilot: (id) => (window.SFTW.getActiveTemplate(id) || {}).pilotName || id,
        hp: (id) => (Campaign.getEffectiveStats(id) || {}).maxHp || 0
      });

      const rows = sortedIds.map(id => {
        const tpl = window.SFTW.getActiveTemplate(id);
        const eff = Campaign.getEffectiveStats(id);
        const totalUp = Campaign.getTotalUpgradeCount ? Campaign.getTotalUpgradeCount(id) : 0;
        const awayInfo = Campaign.getUnitAwayInfo ? Campaign.getUnitAwayInfo(id, targetStage.id) : { away: false, otherRoute: null };
        const statusTag = awayInfo.away
          ? ` <span class="srw-mini-tag away">🛫${awayInfo.otherRoute}線</span>`
          : (id === "redhood" && Campaign.isRedhoodInjured()
              ? ` <span class="srw-mini-tag warn">✈️指揮艇</span>`
              : (eff.isMasterSmith ? ` <span class="srw-mini-tag gold">🔥神匠</span>` : (eff.fullBonusId ? ` <span class="srw-mini-tag gold">★全改</span>` : "")));
        return {
          id,
          rowCls: awayInfo.away ? "away-route" : "",
          cells: [
            `<div class="srw-unit-cell"><div class="srw-mini-icon">${window.SFTW.getSpriteSvg(tpl.spriteId)}</div><div class="srw-unit-texts"><div class="srw-main-name">${tpl.mechName}${statusTag}</div><div class="srw-sub-name">${tpl.pilotName}（Lv.${eff.level}）</div></div></div>`,
            `<span class="srw-count-pill ${totalUp >= curMaxSlots ? "full" : (totalUp > 0 ? "some" : "")}">${totalUp}/${curMaxSlots}</span>`,
            `<span class="srw-hp-val">${eff.maxHp.toLocaleString()}</span>`
          ]
        };
      });

      const tableHtml = this.buildSrwRosterTable({
        columns: [
          { label: "機體", sortKey: "mech", cls: "col-main" },
          { label: "改造", sortKey: "upgrade", cls: "col-num" },
          { label: "HP", sortKey: "hp", cls: "col-num" }
        ],
        rows,
        sortKey,
        sortDir,
        activeId: detailOpen ? detailId : null,
        tableClass: "srw-table-3col"
      });

      container.innerHTML = tableHtml;
      bindTableEvents(container);

      if (detailOpen && sortedIds.length > 0) {
        const curId = sortedIds.includes(detailId) ? detailId : sortedIds[0];
        const tpl = window.SFTW.getActiveTemplate(curId);
        const eff = Campaign.getEffectiveStats(curId);
        const up = eff.upgrades;
        const wBonus = eff.weaponBonus || 0;
        const isInjuredRed = curId === "redhood" && Campaign.isRedhoodInjured();
        const awayInfo = Campaign.getUnitAwayInfo ? Campaign.getUnitAwayInfo(curId, targetStage.id) : { away: false, label: "" };
        const awayBadge = awayInfo.away ? `<div class="away-route-badge">${awayInfo.label}</div>` : "";
        const statusBadge = awayBadge + (isInjuredRed
          ? `<div style="margin-top:4px;font-size:11px;font-weight:900;color:#38bdf8;">✈️ 暫時改搭緊急指揮艇 RED-CMD</div>`
          : (curId === "redhood" && Campaign.isRedhoodMk2()
              ? `<div style="margin-top:4px;font-size:11px;font-weight:900;color:#4ade80;">🔥 後繼機 RED-02 換乘完成</div>`
              : (tpl.transformPair
                  ? `<div style="margin-top:4px;font-size:11px;font-weight:900;color:#f59e0b;">🔄 雙核變形機（戰場可切換形態・兄妹改造 100% 同步）</div>`
                  : "")));
        const fullBonusObj = eff.fullBonusId ? window.SFTW.getFullBonusInfo(eff.fullBonusId) : null;
        const fullBonusBadge = (fullBonusObj
          ? `<div class="full-bonus-badge">🏆 50格全改 BONUS：${fullBonusObj.icon} ${fullBonusObj.label}</div>`
          : "")
          + (eff.isMasterSmith
            ? `<div class="full-bonus-badge master-smith">🔥 75格神匠 BONUS：全武裝傷害 +${eff.masterSmithWeaponBonus || 500}</div>`
            : "");
        const totalWBonus = wBonus + (eff.masterSmithWeaponBonus || 0);
        const activeWeapons = window.SFTW.getUnlockedWeaponsForTemplate
          ? window.SFTW.getUnlockedWeaponsForTemplate(tpl)
          : tpl.weapons;
        const weaponsHtml = activeWeapons.map(w => {
          const icon = window.SFTW.getWeaponIcon(w);
          const typeLabel = window.SFTW.getWeaponTypeLabel(w);
          const curPow = w.power + totalWBonus;
          const effMaxRange = (eff.weaponRangeBonus > 0 && w.maxRange > 1) ? (w.maxRange + eff.weaponRangeBonus) : w.maxRange;
          const rangeUpTag = effMaxRange > w.maxRange ? ` <span style="color:#4ade80;">(+${effMaxRange - w.maxRange})</span>` : "";
          return `
            <div class="weapon-item">
              <div class="weapon-item-head">
                <span>${icon} ${w.name} <span style="font-size:11px;color:#93c5fd;">[${typeLabel}]</span></span>
                <span>威力 ${curPow}${totalWBonus > 0 ? ` <span style="color:#4ade80;">(+${totalWBonus})</span>` : ""}</span>
              </div>
              <div class="weapon-item-sub">射程 ${w.minRange}–${effMaxRange}${rangeUpTag} ｜ 命中 +${w.hitBonus || 0}% ｜ 爆擊 +${(w.critBonus || 0) + (eff.critBonusPct || 0)}%</div>
            </div>
          `;
        }).join("");

        const roleTag = window.SFTW.getRoleBadge ? window.SFTW.getRoleBadge(tpl.roleType) : "";
        const modalBodyHtml = `
          <div class="roster-card mech-card" style="border:none;padding:0;background:transparent;">
            <div class="roster-card-head mech-card-head">
              <div class="roster-thumb zoomable-thumb" data-zoom-title="${tpl.mechName}" data-zoom-src="${window.SFTW.getMechImagePath(tpl.spriteId)}" title="點擊放大機體立繪">
                ${window.SFTW.getSpriteSvg(tpl.spriteId)}
                <span class="zoom-badge-corner">🔍</span>
              </div>
              <div class="mech-head-info">
                <div style="font-size:17px;font-weight:900;color:#f8fafc;">${tpl.mechName} <span class="role-type-badge ${tpl.roleType || "balanced"}">${roleTag}</span></div>
                <div style="font-size:12px;color:#93c5fd;">駕駛員：${tpl.pilotName}（Lv.${eff.level}）</div>
                <div style="font-size:11px;color:#9db0d6;margin-top:2px;">${tpl.role}</div>
                ${statusBadge}
                ${fullBonusBadge}
                <div class="inspect-upgrade-tags">
                  <span class="upgrade-mini-tag">HP ${up.hp}/${curMaxLv}</span>
                  <span class="upgrade-mini-tag">裝甲 ${up.armor}/${curMaxLv}</span>
                  <span class="upgrade-mini-tag">命中 ${up.accuracy}/${curMaxLv}</span>
                  <span class="upgrade-mini-tag">運動性 ${up.mobility}/${curMaxLv}</span>
                  <span class="upgrade-mini-tag" style="border-color:#fb7185;color:#fecdd3;">武器 ${up.weapon || 0}/${curMaxLv}</span>
                </div>
              </div>
            </div>
            <div class="roster-mini-stats mech-stats-row">
              <div class="stat-box"><div class="stat-box-label">HP</div><div class="stat-box-val">${eff.maxHp}</div></div>
              <div class="stat-box"><div class="stat-box-label">裝甲值</div><div class="stat-box-val">${eff.armor}</div></div>
              <div class="stat-box"><div class="stat-box-label">移動力</div><div class="stat-box-val">${eff.move}${(eff.isAce && eff.aceBonus && eff.aceBonus.effects && eff.aceBonus.effects.moveBonus) ? ` <span style="font-size:11px;color:#fde047;">(+${eff.aceBonus.effects.moveBonus} ACE)</span>` : ""}</div></div>
              <div class="stat-box"><div class="stat-box-label">機體命中</div><div class="stat-box-val">${eff.mechAccuracy}</div></div>
              <div class="stat-box"><div class="stat-box-label">運動性</div><div class="stat-box-val" style="color:#7dd3fc;">${eff.mobility}</div></div>
              <div class="stat-box"><div class="stat-box-label">修理費</div><div class="stat-box-val" style="font-size:13px;color:#fda4af;">${tpl.repairCost.toLocaleString()} G</div></div>
            </div>
            <div class="mech-weapons-section">
              <div class="inspect-section-title" style="margin:2px 0 6px;">搭載武裝（🗡️近戰 / 🔫遠程）</div>
              <div class="mech-weapons-list">${weaponsHtml}</div>
            </div>
          </div>
        `;

        this.openIntermissionDetailModal({
          title: `🤖 ${tpl.mechName}`,
          resourceHtml: `改造 <strong>${Campaign.getTotalUpgradeCount ? Campaign.getTotalUpgradeCount(curId) : 0}/${curMaxSlots}</strong>`,
          bodyHtml: modalBodyHtml,
          itemIds: sortedIds,
          activeId: curId,
          prevLabel: "◀ 上一台",
          nextLabel: "下一台 ▶",
          onSwitch: (nid) => handlers && handlers.onSwitchDetail && handlers.onSwitchDetail(nid),
          onClose: () => handlers && handlers.onCloseDetail && handlers.onCloseDetail(),
          bindBody: (bodyEl) => {
            bodyEl.querySelectorAll(".zoomable-thumb").forEach(el => {
              el.addEventListener("click", () => {
                window.SFTW.AudioAdapter.playClick();
                this.openArtZoom(el.dataset.zoomTitle, el.dataset.zoomSrc);
              });
            });
          }
        });
      } else {
        this.closeIntermissionDetailModal();
      }
      return;
    }

    // 分頁 2：🧑‍✈️ 駕駛員一覽（經典清單列 ＋ 點擊彈出駕駛員完整詳情）
    if (activeTab === "pilots") {
      const expPerLv = window.SFTW.EXP_PER_LEVEL || 500;
      const maxPilotLv = window.SFTW.MAX_PILOT_LEVEL || 30;
      const aceReq = window.SFTW.ACE_KILL_THRESHOLD || 50;
      const showKillTools = window.SFTW.isTestToolEnabled ? window.SFTW.isTestToolEnabled("pilotKillTools") : true;
      const aceTestToolbarHtml = showKillTools
        ? `
          <div class="ace-test-toolbar">
            <div class="ace-test-toolbar-label">🧪 擊破數與 ACE 驗收（測試）</div>
            <div class="ace-test-toolbar-btns">
              <button type="button" class="ace-test-btn gold" id="btn-test-all-ace">👑 全員 ${aceReq} 殺</button>
              <button type="button" class="ace-test-btn" id="btn-test-all-zero">🔄 全部歸零</button>
            </div>
          </div>
        `
        : "";

      const sortedIds = sortListBy(roster, {
        pilot: (id) => (window.SFTW.getActiveTemplate(id) || {}).pilotName || id,
        lv: (id) => (Campaign.getEffectiveStats(id) || {}).level || 1,
        kills: (id) => (Campaign.getEffectiveStats(id) || {}).kills || 0,
        skills: (id) => (Campaign.getPilotCommonSkillSlots ? Campaign.getPilotCommonSkillSlots(id) : []).filter(Boolean).length
      });

      const rows = sortedIds.map(id => {
        const tpl = window.SFTW.getActiveTemplate(id);
        const eff = Campaign.getEffectiveStats(id);
        const kills = eff.kills || 0;
        const pSlots = Campaign.getPilotCommonSkillSlots ? Campaign.getPilotCommonSkillSlots(id) : [];
        const eqCnt = pSlots.filter(Boolean).length;
        const aceTag = eff.isAce ? ` <span class="fskill-ace-tag">👑</span>` : "";
        const awayInfo = Campaign.getUnitAwayInfo ? Campaign.getUnitAwayInfo(id, targetStage.id) : { away: false, otherRoute: null };
        const awayTag = awayInfo.away ? ` <span class="srw-mini-tag away">🛫${awayInfo.otherRoute}線</span>` : "";
        return {
          id,
          rowCls: awayInfo.away ? "away-route" : "",
          cells: [
            `<div class="srw-unit-cell"><div class="srw-mini-icon pilot">${window.SFTW.getPilotSvg(tpl.spriteId)}</div><div class="srw-unit-texts"><div class="srw-main-name">${tpl.pilotName}${aceTag}${awayTag}</div><div class="srw-sub-name">${tpl.mechName}</div></div></div>`,
            `<span class="srw-lv-val">Lv.${eff.level}</span>`,
            `<span class="srw-stat-val">${kills}</span>`,
            `<span class="srw-count-pill ${eqCnt >= 6 ? "full" : (eqCnt > 0 ? "some" : "")}">${eqCnt}/6</span>`
          ]
        };
      });

      const tableHtml = this.buildSrwRosterTable({
        columns: [
          { label: "駕駛員", sortKey: "pilot", cls: "col-main" },
          { label: "Lv", sortKey: "lv", cls: "col-lv" },
          { label: "擊破", sortKey: "kills", cls: "col-num" },
          { label: "技能", sortKey: "skills", cls: "col-num" }
        ],
        rows,
        sortKey,
        sortDir,
        activeId: detailOpen ? detailId : null,
        tableClass: "srw-table-4col"
      });

      container.innerHTML = `${aceTestToolbarHtml}${tableHtml}`;
      bindTableEvents(container);

      const btnAllAce = container.querySelector("#btn-test-all-ace");
      if (btnAllAce && handlers && handlers.onSetAllPilotKills) {
        btnAllAce.addEventListener("click", () => handlers.onSetAllPilotKills(aceReq));
      }
      const btnAllZero = container.querySelector("#btn-test-all-zero");
      if (btnAllZero && handlers && handlers.onSetAllPilotKills) {
        btnAllZero.addEventListener("click", () => handlers.onSetAllPilotKills(0));
      }

      if (detailOpen && sortedIds.length > 0) {
        const curId = sortedIds.includes(detailId) ? detailId : sortedIds[0];
        const tpl = window.SFTW.getActiveTemplate(curId);
        const eff = Campaign.getEffectiveStats(curId);
        const isMaxLv = eff.level >= maxPilotLv;
        const expPct = isMaxLv ? 100 : Math.min(100, Math.round((eff.exp / expPerLv) * 100));
        const kills = eff.kills || 0;
        const pilotAceReq = eff.aceThreshold || aceReq;
        const isAce = !!eff.isAce;
        const aceInfo = eff.aceBonus || Campaign.getPilotAceBonus(curId);
        const killPct = Math.min(100, Math.round((kills / pilotAceReq) * 100));
        const awayInfo = Campaign.getUnitAwayInfo ? Campaign.getUnitAwayInfo(curId, targetStage.id) : { away: false, label: "" };
        const injuredTag = (curId === "redhood" && Campaign.isRedhoodInjured())
          ? `<span style="font-size:11px;color:#fb7185;font-weight:800;margin-left:6px;">🩹 負傷休養中</span>`
          : (awayInfo.away ? `<span class="away-route-pill">🛫 ${awayInfo.otherRoute}線出勤中</span>` : "");
        const twinShareNote = tpl.transformPair
          ? `<div style="font-size:11px;color:#38bdf8;margin-top:3px;">🔄 糖果屋兄妹共用擊破數與 6 格共通技能槽：合計達 ${pilotAceReq} 殺即雙人同時覺醒 ACE！</div>`
          : "";

        const personalSkill = eff.personalSkill || (window.SFTW.getPersonalSkill ? window.SFTW.getPersonalSkill(curId) : null);
        const pairPersonal = (tpl.transformPair && window.SFTW.getPersonalSkill) ? window.SFTW.getPersonalSkill(tpl.transformPair) : null;
        const personalHtml = personalSkill ? `
          <div class="pilot-personal-skill-box">
            <div class="pilot-personal-skill-title">🌟 固有專屬特技：<strong>${personalSkill.icon} ${personalSkill.name}</strong></div>
            <div class="pilot-personal-skill-desc">${personalSkill.desc}</div>
            ${pairPersonal ? `<div class="pilot-personal-skill-pair">🔄 搭檔形態固有特技：<strong>${pairPersonal.icon} ${pairPersonal.name}</strong>（${pairPersonal.shortDesc}）</div>` : ""}
          </div>
        ` : "";

        const commonSlots = Array.isArray(eff.commonSkillSlots) ? eff.commonSkillSlots : (Campaign.getPilotCommonSkillSlots ? Campaign.getPilotCommonSkillSlots(curId) : [null, null, null, null, null, null]);
        const equippedCommonCount = commonSlots.filter(Boolean).length;
        const commonSlotsHtml = commonSlots.map((sid, idx) => {
          const sk = sid && window.SFTW.getCommonSkill ? window.SFTW.getCommonSkill(sid) : null;
          if (sk) {
            return `
              <button type="button" class="common-skill-slot filled" data-skill-uid="${curId}" data-skill-slot="${idx}" title="${sk.desc}">
                <span class="cs-slot-num">#${idx + 1}</span>
                <span class="cs-slot-name">${sk.icon} ${sk.name}</span>
                <span class="cs-slot-sub">${sk.shortDesc}</span>
              </button>
            `;
          }
          return `
            <button type="button" class="common-skill-slot empty" data-skill-uid="${curId}" data-skill-slot="${idx}" title="點擊開啟 PP 共通技能研習">
              <span class="cs-slot-num">#${idx + 1}</span>
              <span class="cs-slot-name">＋ 空技能槽</span>
              <span class="cs-slot-sub">點擊消耗 PP 習得</span>
            </button>
          `;
        }).join("");

        const modalBodyHtml = `
          <div class="roster-card pilot-card" style="border:none;padding:0;background:transparent;">
            <div class="roster-card-head pilot-card-head">
              <div class="roster-thumb pilot zoomable-thumb" data-zoom-title="${tpl.pilotName}" data-zoom-src="${window.SFTW.getPilotImagePath(tpl.spriteId)}" title="點擊放大駕駛員立繪">
                ${window.SFTW.getPilotSvg(tpl.spriteId)}
                <span class="zoom-badge-corner">🔍</span>
              </div>
              <div class="pilot-head-info">
                <div style="font-size:18px;font-weight:900;color:#fde047;">${tpl.pilotName} <span style="font-size:14px;color:#38bdf8;">Lv.${eff.level}${isMaxLv ? " MAX" : ""}</span> ${isAce ? `<span class="ace-pill">👑 ACE</span>` : ""}${injuredTag}</div>
                <div style="font-size:12px;color:#93c5fd;">搭乘：${tpl.mechName}｜最大 SP ${eff.maxSp}｜💀 擊破 ${kills} 台</div>
                <div class="pilot-bio-text">${tpl.pilotBio}</div>
              </div>
            </div>
            <div class="exp-box pilot-exp-box">
              <div class="exp-head">
                <span class="exp-lv">⭐ 經驗值</span>
                <span class="exp-nums">${isMaxLv ? "MAX（Lv.30）" : `EXP ${eff.exp} / ${expPerLv}`}</span>
              </div>
              <div class="exp-track"><div class="exp-fill" style="width:${expPct}%"></div></div>
            </div>
            <div class="ace-kill-box pilot-ace-box ${isAce ? "ace-active" : ""}">
              <div class="ace-kill-head">
                <span>💀 擊破數：<strong>${kills} / ${pilotAceReq}</strong></span>
                <span>${isAce ? "👑 王牌能力已覺醒！" : `還差 ${Math.max(0, pilotAceReq - kills)} 台`}</span>
              </div>
              <div class="ace-kill-track"><div class="ace-kill-fill" style="width:${killPct}%"></div></div>
              <div class="ace-ability-row"><strong>${isAce ? "✨ ACE 能力：" : `🔒 ${pilotAceReq} 擊破能力：`}</strong>${aceInfo.name}（${aceInfo.desc}）</div>
              ${twinShareNote}
              ${showKillTools ? `
              <div class="pilot-kill-test-row">
                <span class="pilot-kill-test-tag">🧪 調整擊破：</span>
                <button type="button" class="ace-test-btn mini" data-kill-uid="${curId}" data-kill-val="${Math.max(0, kills - 10)}">-10</button>
                <button type="button" class="ace-test-btn mini" data-kill-uid="${curId}" data-kill-val="${Math.min(999, kills + 10)}">+10</button>
                <button type="button" class="ace-test-btn mini gold" data-kill-uid="${curId}" data-kill-val="${pilotAceReq}">👑 ${pilotAceReq}</button>
                <button type="button" class="ace-test-btn mini" data-kill-uid="${curId}" data-kill-val="0">歸零</button>
                <input type="number" class="pilot-kill-input" min="0" max="999" value="${kills}" data-kill-input="${curId}" />
                <button type="button" class="ace-test-btn mini" data-kill-apply="${curId}">套用</button>
              </div>` : ""}
            </div>
            <div class="pilot-skills-section">
              <div class="pilot-skills-head">
                <div class="inspect-section-title" style="margin:0;">⭐ 特殊技能（固有 1 ＋ 共通 ${equippedCommonCount}/6）</div>
                <button type="button" class="btn-open-skill-shop" data-skill-uid="${curId}">⭐ 前往研習</button>
              </div>
              ${personalHtml}
              <div class="pilot-common-skills-grid">${commonSlotsHtml}</div>
            </div>
            <div class="pilot-stats-section">
              <div class="pilot-skills-head" style="margin-bottom:6px;">
                <div class="inspect-section-title" style="margin:0;">駕駛員六維屬性</div>
                <button type="button" class="btn-open-skill-shop btn-open-train-shop" data-train-uid="${curId}">💪 前往養成</button>
              </div>
              ${this.buildPilotSixStatsHtml(eff.pilotStats)}
            </div>
            <div class="pilot-spirits-section">
              <div class="inspect-section-title" style="margin:0 0 6px;">精神力（6 格）</div>
              ${this.buildSpiritSlotsHtml(tpl.spirits, false, curId, eff.level)}
            </div>
          </div>
        `;

        this.openIntermissionDetailModal({
          title: `🧑‍✈️ ${tpl.pilotName}`,
          resourceHtml: `Lv.<strong>${eff.level}</strong> ｜ 💀 <strong>${kills}</strong>`,
          bodyHtml: modalBodyHtml,
          itemIds: sortedIds,
          activeId: curId,
          prevLabel: "◀ 上一位",
          nextLabel: "下一位 ▶",
          onSwitch: (nid) => handlers && handlers.onSwitchDetail && handlers.onSwitchDetail(nid),
          onClose: () => handlers && handlers.onCloseDetail && handlers.onCloseDetail(),
          bindBody: (bodyEl) => {
            bodyEl.querySelectorAll(".zoomable-thumb").forEach(el => {
              el.addEventListener("click", () => {
                window.SFTW.AudioAdapter.playClick();
                this.openArtZoom(el.dataset.zoomTitle, el.dataset.zoomSrc);
              });
            });
            bodyEl.querySelectorAll("[data-kill-uid]").forEach(btn => {
              btn.addEventListener("click", () => {
                if (handlers && handlers.onSetPilotKills) {
                  handlers.onSetPilotKills(btn.dataset.killUid, Number(btn.dataset.killVal));
                }
              });
            });
            bodyEl.querySelectorAll("[data-kill-apply]").forEach(btn => {
              btn.addEventListener("click", () => {
                const uid = btn.dataset.killApply;
                const inp = bodyEl.querySelector(`[data-kill-input="${uid}"]`);
                if (inp && handlers && handlers.onSetPilotKills) {
                  handlers.onSetPilotKills(uid, Number(inp.value));
                }
              });
            });
            bodyEl.querySelectorAll("[data-skill-uid]").forEach(btn => {
              btn.addEventListener("click", () => {
                if (handlers && handlers.onOpenCommonSkillShop) {
                  const slotRaw = btn.dataset.skillSlot;
                  const slotIdx = (slotRaw !== undefined && slotRaw !== "") ? Number(slotRaw) : null;
                  handlers.onOpenCommonSkillShop(btn.dataset.skillUid, slotIdx);
                }
              });
            });
            bodyEl.querySelectorAll("[data-train-uid]").forEach(btn => {
              btn.addEventListener("click", () => {
                if (handlers && handlers.onOpenPilotTraining) {
                  handlers.onOpenPilotTraining(btn.dataset.trainUid);
                }
              });
            });
          }
        });
      } else {
        this.closeIntermissionDetailModal();
      }
      return;
    }

    // 分頁 4：📖 敵我圖鑑（與設定視窗共用圖鑑渲染函式）
    if (activeTab === "codex") {
      this.closeIntermissionDetailModal();
      this.renderCodexInto(container, codexSubTab, (nextSub) => handlers.onSelectCodexSubTab(nextSub));
      return;
    }

    // 分頁 3：🔧 機體改造＋武器改造（經典清單列 ＋ 點擊彈出該機專屬改造視窗）
    const awaySet = Campaign.getAwayRouteUnits ? Campaign.getAwayRouteUnits(targetStage.id) : new Set();
    const curMaxLv = Campaign.getMaxUpgradeLevel ? Campaign.getMaxUpgradeLevel() : (UpCfg.maxLevel || 10);
    const curMaxSlots = Campaign.getMaxTotalUpgradeSlots ? Campaign.getMaxTotalUpgradeSlots() : (curMaxLv * 5);
    const full50Req = UpCfg.totalMaxSlots || 50;
    const master75Req = UpCfg.ngPlusTotalMaxSlots || 75;
    const isNgPlusCap = curMaxLv > 10;
    const masterSmithBonusAmt = (UpCfg && UpCfg.masterSmithWeaponBonus) || 500;

    const sortedIds = sortListBy(roster, {
      mech: (id) => (window.SFTW.getActiveTemplate(id) || {}).mechName || id,
      progress: (id) => Campaign.getTotalUpgradeCount ? Campaign.getTotalUpgradeCount(id) : 0,
      bonus: (id) => {
        const b = Campaign.getFullUpgradeBonus ? Campaign.getFullUpgradeBonus(id) : null;
        if (b) return 2;
        return (Campaign.isFullUpgraded && Campaign.isFullUpgraded(id)) ? 1 : 0;
      }
    });
    const selectableIds = sortedIds.filter(id => !awaySet.has(id));

    const rows = sortedIds.map(id => {
      const t = window.SFTW.getActiveTemplate(id);
      const totalLv = Campaign.getTotalUpgradeCount ? Campaign.getTotalUpgradeCount(id) : 0;
      const awayInfo = Campaign.getUnitAwayInfo ? Campaign.getUnitAwayInfo(id, targetStage.id) : { away: false, otherRoute: null };
      const bonusId = Campaign.getFullUpgradeBonus ? Campaign.getFullUpgradeBonus(id) : null;
      const isFull = Campaign.isFullUpgraded ? Campaign.isFullUpgraded(id) : (totalLv >= full50Req);
      const isSmith = isNgPlusCap && totalLv >= master75Req;
      const bonusCell = awayInfo.away
        ? `<span class="srw-mini-tag away">🛫出勤中</span>`
        : ((isFull && !bonusId)
            ? `<span class="srw-bonus-pill ready">🎁待選</span>`
            : (isSmith
                ? `<span class="srw-bonus-pill smith">🔥神匠</span>`
                : (bonusId
                    ? `<span class="srw-bonus-pill done">★已選</span>`
                    : `<span class="srw-bonus-pill none">—</span>`)));
      const inj = (id === "redhood" && Campaign.isRedhoodInjured()) ? " (指揮艇)" : "";
      return {
        id,
        disabled: !!awayInfo.away,
        rowCls: awayInfo.away ? "away-route" : "",
        cells: [
          `<div class="srw-unit-cell"><div class="srw-mini-icon">${window.SFTW.getSpriteSvg(t.spriteId)}</div><div class="srw-unit-texts"><div class="srw-main-name">${t.mechName}</div><div class="srw-sub-name">${t.pilotName}${inj}</div></div></div>`,
          `<span class="srw-count-pill ${totalLv >= curMaxSlots ? "full" : (totalLv > 0 ? "some" : "")}">${totalLv}/${curMaxSlots}</span>`,
          bonusCell
        ]
      };
    });

    const tableHtml = this.buildSrwRosterTable({
      columns: [
        { label: "機體", sortKey: "mech", cls: "col-main" },
        { label: "改造度", sortKey: "progress", cls: "col-num" },
        { label: "BONUS", sortKey: "bonus", cls: "col-num" }
      ],
      rows,
      sortKey,
      sortDir,
      activeId: detailOpen ? detailId : null,
      tableClass: "srw-table-3col"
    });

    const pendingBonusCount = selectableIds.filter(id => {
      const b = Campaign.getFullUpgradeBonus ? Campaign.getFullUpgradeBonus(id) : null;
      const tot = Campaign.getTotalUpgradeCount ? Campaign.getTotalUpgradeCount(id) : 0;
      const full = Campaign.isFullUpgraded ? Campaign.isFullUpgraded(id) : (tot >= full50Req);
      return full && !b;
    }).length;
    const pendingBonusAlertHtml = pendingBonusCount > 0
      ? `<div class="srw-bonus-alert">🎁 尚有 <strong>${pendingBonusCount} 台</strong>全改機體未挑選「6 選 1 專屬 BONUS」，點擊標示【🎁待選】的機體即可選擇！</div>`
      : "";

    container.innerHTML = `${pendingBonusAlertHtml}${tableHtml}`;
    bindTableEvents(container);

    if (detailOpen && selectableIds.length > 0) {
      const activeId = selectableIds.includes(detailId) ? detailId : (selectableIds.includes(selectedMechId) ? selectedMechId : selectableIds[0]);
      const tpl = window.SFTW.getActiveTemplate(activeId);
      const eff = Campaign.getEffectiveStats(activeId);
      const up = eff.upgrades;

      const statRowsHtml = UpCfg.stats.map(st => {
        const lv = up[st.key] || 0;
        const isMax = lv >= curMaxLv;
        const cost = Campaign.getNextUpgradeCost(lv, false);
        const canAfford = !isMax && gold >= cost;
        const curVal = st.key === "hp"
          ? eff.maxHp
          : st.key === "accuracy"
            ? eff.mechAccuracy
            : eff[st.key];
        const nextVal = curVal + st.step;

        const pipsHtml = Array.from({ length: curMaxLv }, (_, i) =>
          `<div class="upgrade-pip ${i >= 10 ? "overlimit" : ""} ${i < lv ? "filled" : ""}"></div>`
        ).join("");

        const btnLabel = isMax
          ? `★ 已達 ${curMaxLv} 改上限`
          : `🔧 改造（${cost.toLocaleString()} G）`;

        return `
          <div class="upgrade-row">
            <div>
              <div class="upgrade-stat-name">${st.label}</div>
              <div class="upgrade-stat-val">
                ${curVal}${st.unit}${isMax ? "（MAX）" : ` → ${nextVal}${st.unit}`}
              </div>
            </div>
            <div>
              <div class="upgrade-pips">${pipsHtml}</div>
              <div class="upgrade-lv-text">改造階段：${lv} / ${curMaxLv} 改（${st.desc}）</div>
            </div>
            <button type="button" class="upgrade-buy-btn" data-stat="${st.key}" ${canAfford ? "" : "disabled"}>
              ${btnLabel}
            </button>
          </div>
        `;
      }).join("");

      const wLv = up.weapon || 0;
      const wMax = wLv >= curMaxLv;
      const wCost = Campaign.getNextUpgradeCost(wLv, true);
      const wCanAfford = !wMax && gold >= wCost;
      const curWBonus = wLv * UpCfg.weaponStep;
      const smithExtra = eff.masterSmithWeaponBonus || 0;
      const nextWBonus = curWBonus + UpCfg.weaponStep;
      const wPipsHtml = Array.from({ length: curMaxLv }, (_, i) =>
        `<div class="upgrade-pip ${i >= 10 ? "overlimit" : ""} ${i < wLv ? "filled" : ""}"></div>`
      ).join("");
      const wBtnLabel = wMax
        ? `★ 武器 ${curMaxLv} 改上限`
        : `⚔️ 強化武器（${wCost.toLocaleString()} G）`;

      const previewWeapons = window.SFTW.getUnlockedWeaponsForTemplate
        ? window.SFTW.getUnlockedWeaponsForTemplate(tpl)
        : (window.SFTW.sortWeaponsByPower ? window.SFTW.sortWeaponsByPower(tpl.weapons) : tpl.weapons);
      const weaponPreviewChips = previewWeapons.map(w => {
        const icon = window.SFTW.getWeaponIcon(w);
        const curP = w.power + curWBonus + smithExtra;
        const nextP = curP + UpCfg.weaponStep;
        return `<span class="cmd-chip gold">${icon} ${w.name}：${curP}${wMax ? " (MAX)" : ` → ${nextP}`}</span>`;
      }).join("");

      const weaponRowHtml = `
        <div class="upgrade-row weapon-upgrade-row">
          <div>
            <div class="upgrade-stat-name" style="color:#fda4af;">⚔️ 武器改造</div>
            <div class="upgrade-stat-val">
              全武裝 +${curWBonus + smithExtra}${smithExtra > 0 ? "（含神匠+500）" : ""}${wMax ? "（MAX）" : ` → +${nextWBonus + smithExtra}`}
            </div>
          </div>
          <div>
            <div class="upgrade-pips">${wPipsHtml}</div>
            <div class="upgrade-lv-text">武器改造：${wLv} / ${curMaxLv} 改（每改全武裝威力 +${UpCfg.weaponStep}）</div>
            <div class="weapon-upgrade-preview">${weaponPreviewChips}</div>
          </div>
          <button type="button" class="upgrade-buy-btn" data-stat="weapon" ${wCanAfford ? "" : "disabled"}>
            ${wBtnLabel}
          </button>
        </div>
      `;

      const totalActiveUp = Campaign.getTotalUpgradeCount(activeId);
      const isFull50Reached = Campaign.isFullUpgraded ? Campaign.isFullUpgraded(activeId) : (totalActiveUp >= full50Req);
      const isMaster75Reached = Campaign.isMasterSmithUpgraded ? Campaign.isMasterSmithUpgraded(activeId) : (totalActiveUp >= master75Req);
      const statsAt10Count = Campaign.getStatsAtMinLevelCount ? Campaign.getStatsAtMinLevelCount(activeId, 10) : 0;
      const activeFullBonusId = Campaign.getFullUpgradeBonus(activeId);
      const activeFullBonusInfo = activeFullBonusId ? window.SFTW.getFullBonusInfo(activeFullBonusId) : null;

      let fullBonusBannerHtml = "";
      if (activeFullBonusInfo) {
        fullBonusBannerHtml = `
          <div class="full-bonus-banner ${isTowerPrep ? "ready" : "locked"}">
            <div>
              <div style="font-size:13px;font-weight:900;color:#fde047;">🏆 50 格全改 BONUS${isTowerPrep ? "（試煉塔可自由更換）" : ""}</div>
              <div style="font-size:12px;color:#fef9c3;margin-top:2px;">${activeFullBonusInfo.icon} <strong>${activeFullBonusInfo.label}</strong> — ${activeFullBonusInfo.desc}</div>
            </div>
            ${isTowerPrep ? `<button type="button" class="big-btn secondary" id="btn-claim-full-bonus" style="min-height:36px;font-size:12px;padding:6px 12px;">🔄 更換 BONUS</button>` : ""}
          </div>
        `;
      } else if (isFull50Reached) {
        fullBonusBannerHtml = `
          <div class="full-bonus-banner ready">
            <div>
              <div style="font-size:13.5px;font-weight:900;color:#fde047;">🌟 達成 50 格全改！尚未選擇 6 選 1 BONUS！</div>
            </div>
            <button type="button" class="big-btn primary" id="btn-claim-full-bonus" style="min-height:36px;font-size:12.5px;padding:6px 12px;">🎁 立即選擇</button>
          </div>
        `;
      } else {
        fullBonusBannerHtml = `
          <div class="full-bonus-banner progress">
            <span>🌟 50 格全改 BONUS：<strong>${statsAt10Count} / 5 項達 10 改</strong>（目前 ${totalActiveUp}/${curMaxSlots} 格）</span>
          </div>
        `;
      }

      let masterSmithBannerHtml = "";
      if (isNgPlusCap) {
        if (isMaster75Reached) {
          masterSmithBannerHtml = `
            <div class="full-bonus-banner master-smith">
              <div>
                <div style="font-size:13px;font-weight:900;color:#fed7aa;">🔥 ${master75Req}/${master75Req} 格神匠 BONUS【已覺醒】</div>
                <div style="font-size:12px;color:#ffedd5;margin-top:2px;">⚔️ 本機所有武裝基礎威力永久 <strong>+${masterSmithBonusAmt}</strong>！</div>
              </div>
            </div>
          `;
        } else {
          masterSmithBannerHtml = `
            <div class="full-bonus-banner progress" style="border-color:rgba(192,132,252,0.5);">
              <span>🔥 15 改神匠 BONUS 進度：<strong>${totalActiveUp} / ${master75Req} 格</strong></span>
            </div>
          `;
        }
      }

      const modalBodyHtml = `
        <div class="upgrade-detail-panel" style="border:none;padding:0;background:transparent;">
          <div class="inspect-top" style="margin-bottom:4px;">
            <div class="inspect-dual-visual">
              <div class="inspect-avatar-box">
                <div class="inspect-avatar zoomable-thumb" data-zoom-title="${tpl.mechName}" data-zoom-src="${window.SFTW.getMechImagePath(tpl.spriteId)}" title="點擊放大機體立繪">
                  ${window.SFTW.getSpriteSvg(tpl.spriteId)}
                  <span class="zoom-badge-corner">🔍</span>
                </div>
                <span class="inspect-avatar-caption">🤖 點圖放大</span>
              </div>
              <div class="inspect-avatar-box">
                <div class="inspect-avatar pilot zoomable-thumb" data-zoom-title="${tpl.pilotName}" data-zoom-src="${window.SFTW.getPilotImagePath(tpl.spriteId)}" title="點擊放大駕駛員立繪">
                  ${window.SFTW.getPilotSvg(tpl.spriteId)}
                  <span class="zoom-badge-corner">🔍</span>
                </div>
                <span class="inspect-avatar-caption">🧑‍✈️ 點圖放大</span>
              </div>
            </div>
            <div>
              <div style="font-size:17px;font-weight:900;color:#fde047;">${tpl.mechName}</div>
              <div style="font-size:12px;color:#93c5fd;margin-top:2px;">駕駛員：${tpl.pilotName}</div>
              <div style="font-size:11.5px;color:#9db0d6;margin-top:2px;">${tpl.role}</div>
            </div>
          </div>
          ${fullBonusBannerHtml}
          ${masterSmithBannerHtml}
          ${statRowsHtml}
          ${weaponRowHtml}
        </div>
      `;

      this.openIntermissionDetailModal({
        title: `🔧 機體改造 — ${tpl.mechName}`,
        resourceHtml: isTowerPrep ? `🗼 <strong>滿改完全體</strong>` : `💰 <strong>${gold.toLocaleString()} G</strong>`,
        bodyHtml: modalBodyHtml,
        itemIds: selectableIds,
        activeId,
        prevLabel: "◀ 上一台",
        nextLabel: "下一台 ▶",
        onSwitch: (nid) => handlers && handlers.onSwitchDetail && handlers.onSwitchDetail(nid),
        onClose: () => handlers && handlers.onCloseDetail && handlers.onCloseDetail(),
        bindBody: (bodyEl) => {
          const claimBtn = bodyEl.querySelector("#btn-claim-full-bonus");
          if (claimBtn && handlers.onOpenFullBonus) {
            claimBtn.addEventListener("click", () => handlers.onOpenFullBonus(activeId));
          }
          bodyEl.querySelectorAll(".upgrade-buy-btn").forEach(btn => {
            btn.addEventListener("click", () => handlers.onBuyUpgrade(activeId, btn.dataset.stat));
          });
          bodyEl.querySelectorAll(".zoomable-thumb").forEach(el => {
            el.addEventListener("click", () => {
              window.SFTW.AudioAdapter.playClick();
              this.openArtZoom(el.dataset.zoomTitle, el.dataset.zoomSrc);
            });
          });
        }
      });
    } else {
      this.closeIntermissionDetailModal();
    }
  },

  /**
   * 開啟 25 格全改造 BONUS 選擇彈窗（6 選 1，選定後永久鎖定不可更改！）
   */
  openFullBonusModal(templateId, onChooseBonus) {
    if (!this.els.fullBonusModal) return;
    const tpl = window.SFTW.getActiveTemplate(templateId);
    const mechLabel = tpl ? `${tpl.mechName}（${tpl.pilotName}）` : templateId;
    const maxSlots = (window.SFTW.UpgradeConfig && window.SFTW.UpgradeConfig.totalMaxSlots) || 50;
    this.els.fullBonusSubtitle.textContent = `恭喜【${mechLabel}】達成 ${maxSlots}/${maxSlots} 全改造上限！請選擇一項永久 BONUS：`;

    const bonuses = window.SFTW.FullUpgradeBonuses || [];
    this.els.fullBonusGrid.innerHTML = bonuses.map(b => `
      <button type="button" class="full-bonus-choice" data-bid="${b.id}">
        <div class="full-bonus-choice-head">${b.icon} ${b.label}</div>
        <div class="full-bonus-choice-desc">${b.desc}</div>
        <div class="full-bonus-choice-cta">點此永久鎖定 ▶</div>
      </button>
    `).join("");

    this.els.fullBonusGrid.querySelectorAll(".full-bonus-choice").forEach(btn => {
      btn.addEventListener("click", () => {
        const bid = btn.dataset.bid;
        if (onChooseBonus) onChooseBonus(templateId, bid);
      });
    });

    this.els.fullBonusModal.classList.remove("hidden");
  },

  closeFullBonusModal() {
    if (!this.els.fullBonusModal) return;
    this.els.fullBonusModal.classList.add("hidden");
  },

  /**
   * ⭐ 開啟駕駛員「PP 共通技能研習／覆蓋取代」彈窗（6 格・不可拆除可取代）
   */
  openCommonSkillModal(pilotId, initialSlotIdx = null, onBuy = null) {
    if (!this.els.commonSkillModal || !window.SFTW.Campaign) return;
    const Campaign = window.SFTW.Campaign;
    const tpl = window.SFTW.getActiveTemplate ? window.SFTW.getActiveTemplate(pilotId) : (window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[pilotId]);
    const pilotName = tpl ? tpl.pilotName : pilotId;
    const slots = Campaign.getPilotCommonSkillSlots ? Campaign.getPilotCommonSkillSlots(pilotId) : [null, null, null, null, null, null];
    const firstEmpty = slots.findIndex(s => !s);
    let selectedSlotIdx = (initialSlotIdx !== null && initialSlotIdx !== undefined && initialSlotIdx >= 0 && initialSlotIdx < 6)
      ? initialSlotIdx
      : (firstEmpty >= 0 ? firstEmpty : 0);

    const renderBody = () => {
      const curPP = Campaign.getPP ? Campaign.getPP() : 0;
      const curSlots = Campaign.getPilotCommonSkillSlots ? Campaign.getPilotCommonSkillSlots(pilotId) : slots;
      const equippedSet = new Set(curSlots.filter(Boolean));
      const targetCurrentSid = curSlots[selectedSlotIdx] || null;
      const targetCurrentSk = targetCurrentSid && window.SFTW.getCommonSkill ? window.SFTW.getCommonSkill(targetCurrentSid) : null;

      if (this.els.commonSkillModalTitle) {
        this.els.commonSkillModalTitle.textContent = `⭐ ${pilotName} — PP 共通技能研習（可用 ${curPP.toLocaleString()} PP）`;
      }

      const slotBarHtml = curSlots.map((sid, idx) => {
        const sk = sid && window.SFTW.getCommonSkill ? window.SFTW.getCommonSkill(sid) : null;
        const active = idx === selectedSlotIdx;
        return `
          <button type="button" class="cs-modal-slot-btn ${sk ? "filled" : "empty"} ${active ? "selected" : ""}" data-pick-slot="${idx}">
            <div style="font-size:10px;opacity:0.8;">第 ${idx + 1} 格${active ? "（目前目標）" : ""}</div>
            <div style="font-weight:800;font-size:12px;">${sk ? `${sk.icon} ${sk.name}` : "＋ 空槽位"}</div>
          </button>
        `;
      }).join("");

      const actionHint = targetCurrentSk
        ? `<div class="cs-modal-warn">⚠️ 第 ${selectedSlotIdx + 1} 格目前已裝備【${targetCurrentSk.icon} ${targetCurrentSk.name}】：點擊下方新技能將消耗 PP <strong>直接覆蓋取代</strong>（原技能不可拆回、不退 PP）。</div>`
        : `<div class="cs-modal-hint">✅ 將裝備至 <strong>第 ${selectedSlotIdx + 1} 格空槽</strong>（點上方任一格可切換欲裝備或欲覆蓋的格位）。</div>`;

      const order = window.SFTW.CommonSkillsOrder || Object.keys(window.SFTW.CommonSkills || {});
      const cardsHtml = order.map(sid => {
        const sk = window.SFTW.CommonSkills[sid];
        if (!sk) return "";
        const already = equippedSet.has(sid);
        const canAfford = curPP >= sk.cost;
        const disabled = already || !canAfford;
        const btnLabel = already
          ? "✅ 已裝備"
          : (!canAfford
            ? `PP 不足 (${sk.cost} PP)`
            : (targetCurrentSk ? `⚠️ 覆蓋第 ${selectedSlotIdx + 1} 格 (${sk.cost} PP)` : `🛒 習得裝備 (${sk.cost} PP)`));
        return `
          <div class="skill-shop-card cat-${sk.category} ${already ? "owned" : ""}">
            <div class="skill-shop-top">
              <span class="skill-cat-pill">${sk.categoryLabel}</span>
              <span class="skill-cost-pill">🧪 ${sk.cost} PP</span>
            </div>
            <div class="skill-shop-name">${sk.icon} ${sk.name}</div>
            <div class="skill-shop-desc">${sk.desc}</div>
            <button type="button" class="skill-buy-btn ${targetCurrentSk && !already ? "replace" : ""}" data-buy-skill="${sid}" ${disabled ? "disabled" : ""}>${btnLabel}</button>
          </div>
        `;
      }).join("");

      this.els.commonSkillModalBody.innerHTML = `
        <div class="cs-modal-slots-row">${slotBarHtml}</div>
        ${actionHint}
        <div class="skill-shop-grid">${cardsHtml}</div>
      `;

      this.els.commonSkillModalBody.querySelectorAll("[data-pick-slot]").forEach(btn => {
        btn.addEventListener("click", () => {
          window.SFTW.AudioAdapter.playClick();
          selectedSlotIdx = Number(btn.dataset.pickSlot);
          renderBody();
        });
      });
      this.els.commonSkillModalBody.querySelectorAll("[data-buy-skill]").forEach(btn => {
        btn.addEventListener("click", () => {
          if (typeof onBuy === "function") {
            onBuy(pilotId, btn.dataset.buySkill, selectedSlotIdx);
          }
        });
      });
    };

    renderBody();
    if (this.els.btnCloseCommonSkill) {
      this.els.btnCloseCommonSkill.onclick = () => {
        window.SFTW.AudioAdapter.playClick();
        this.closeCommonSkillModal();
      };
    }
    this.els.commonSkillModal.classList.remove("hidden");
  },

  closeCommonSkillModal() {
    if (!this.els.commonSkillModal) return;
    this.els.commonSkillModal.classList.add("hidden");
  },

  /**
   * 🔄 開啟多周目（下一輪 NG+）滾雪球繼承確認與「挑選 2/4/6/8/10 個強化零件帶入下輪」彈窗
   */
  openNewGamePlusModal(onConfirm, explicitSnapshot = null) {
    if (!this.els.ngplusModal || !window.SFTW.Campaign) return;
    const Campaign = window.SFTW.Campaign;
    const snap = explicitSnapshot || (Campaign.getHighestPlaythroughSnapshot ? Campaign.getHighestPlaythroughSnapshot() : null);
    const nextRound = snap ? snap.targetPlaythrough : (((Campaign.data && Campaign.data.playthroughCount) || 1) + 1);
    const limit = snap ? snap.carryPartsLimit : (Campaign.getNewGamePlusCarryPartsLimit ? Campaign.getNewGamePlusCarryPartsLimit() : Math.min(10, Math.max(1, nextRound - 1) * 2));
    const carryRate = snap ? snap.carryRate : (Campaign.getNewGamePlusCarryRateForNext ? Campaign.getNewGamePlusCarryRateForNext() : (nextRound === 2 ? 0.20 : nextRound === 3 ? 0.50 : 0.80));
    const carryRatePct = Math.round(carryRate * 100);
    const estCarryGold = snap ? snap.carryGold : (Campaign.getNewGamePlusCarryGold ? Campaign.getNewGamePlusCarryGold() : 50000);
    const carryPP = snap ? snap.carryPP : (Campaign.getNewGamePlusCarryPP ? Campaign.getNewGamePlusCarryPP() : 0);
    const runGoldAvail = snap ? snap.prevRunGoldAvailable : (Campaign.getRunGoldAvailable ? Campaign.getRunGoldAvailable() : estCarryGold);
    const runPpAvail = snap ? snap.prevRunPpAvailable : (Campaign.getRunPpAvailable ? Campaign.getRunPpAvailable() : carryPP);
    const nextMaxPerGrade = Math.min(3, nextRound);
    const fChoicesMap = snap && snap.factoryChoices ? snap.factoryChoices : null;
    const grandmaUnlocked = snap ? !!snap.grandmaAllyUnlocked : !!(Campaign.data && Campaign.data.grandmaAllyUnlocked);

    // 整理保留的工廠 GRADE 清單（支援多周目累加之多項啟用顯示）
    const factoryListHtml = [1, 2, 3, 4].map(g => {
      const list = fChoicesMap
        ? (Array.isArray(fChoicesMap[g]) ? fChoicesMap[g] : [])
        : (Campaign.getFactoryGradeChoices ? Campaign.getFactoryGradeChoices(g) : []);
      if (list.length === 0) return `<span class="ngplus-grade-pill off">GRADE ${g}：未解鎖（本輪可開至 ${nextMaxPerGrade}/3）</span>`;
      const labels = list.map(ch => {
        const meta = window.SFTW.getFactoryOptionMeta ? window.SFTW.getFactoryOptionMeta(g, ch) : null;
        return meta ? `${ch} ${meta.icon}${meta.name}` : ch;
      }).join(" ＋ ");
      return `<span class="ngplus-grade-pill on">✅ GRADE ${g}（${list.length}/3）：${labels}</span>`;
    }).join("");

    if (this.els.ngplusModalTitle) {
      this.els.ngplusModalTitle.textContent = `🔄 第 ${nextRound} 周目開局（重選攜帶零件・繼承 ${carryRatePct}% 資源・可帶 ${limit} 件）`;
    }
    if (this.els.ngplusPartsHeadText) {
      this.els.ngplusPartsHeadText.innerHTML = `🧩 請挑選要帶入第 ${nextRound} 周目開局的強化零件（最多可選 <strong>${limit}</strong> 個）`;
    }
    if (this.els.ngplusSummary) {
      const nextFeatureHtml = nextRound === 2
        ? `<div class="ngplus-info-row" style="color:#fed7aa;"><strong>🕯️ 二周目真結局特權：</strong>開放【15 改上限（75 格神匠全武裝傷害 +500）】、第 10 話強制踏上另一條分支路線、第 25 話通關後外婆 Lv.30 滿改入隊並開啟隱藏第 26 話《賣火柴的小女孩》真結局！</div>`
        : (grandmaUnlocked
            ? `<div class="ngplus-info-row" style="color:#fde68a;"><strong>👑 三周目以上特權：</strong>開放【15 改神匠】、自由選擇 A／B 路線，且【外婆・格林老奶奶】自第 8 話起固定常駐加入隊伍（第 25 話改戰寒冬幻火複製體）！</div>`
            : `<div class="ngplus-info-row" style="color:#fed7aa;"><strong>🕯️ 多周目真結局特權：</strong>開放【15 改神匠（75 格全武裝 +500）】，通關第 25 話即可挑戰第 26 話真結局！</div>`);
      this.els.ngplusSummary.innerHTML = `
        <div class="ngplus-info-row"><strong>🏭 外婆工廠 GRADE（完整保留生效，第 ${nextRound} 周目每階開放選至 ${nextMaxPerGrade}/3 項）：</strong><div class="ngplus-grade-list">${factoryListHtml}</div></div>
        <div class="ngplus-info-row"><strong>💰 滾雪球繼承資金（${carryRatePct}%）：</strong>${estCarryGold.toLocaleString()} G（前輪總可用 ${runGoldAvail.toLocaleString()} × ${carryRatePct}%）｜ <strong>🧪 滾雪球繼承 PP（${carryRatePct}%）：</strong>${carryPP.toLocaleString()} PP（前輪總可用 ${runPpAvail.toLocaleString()} × ${carryRatePct}%）</div>
        <div class="ngplus-info-row"><strong>🧩 強化零件攜帶上限：</strong>最多 <strong>${limit} 件</strong>（可於此自由重選攜帶零件！）｜ <strong>💀 全員擊破數：</strong>100% 繼承 ｜ <strong>⭐ 共通技能：</strong>新周目重置為 6 格空槽自由重配</div>
        ${nextFeatureHtml}
      `;
    }

    const ownedMap = (snap && snap.partsPool) ? snap.partsPool : (Campaign.getNewGamePlusSelectableParts ? Campaign.getNewGamePlusSelectableParts() : {});
    const catalog = window.SFTW.PartsCatalog || {};
    const order = window.SFTW.PartsOrder || Object.keys(catalog);
    // 展開成可獨立勾選的實體零件卡片（例如擁有 2 顆保溫瓶則可勾選 2 顆）
    const instances = [];
    for (const pid of order) {
      const cnt = ownedMap[pid] || 0;
      const info = catalog[pid];
      if (!info || cnt <= 0) continue;
      for (let i = 0; i < cnt; i++) {
        instances.push({ key: `${pid}__${i}`, partId: pid, info, indexLabel: cnt > 1 ? ` #${i + 1}` : "" });
      }
    }

    const selectedKeys = new Set();
    const renderPartsPicker = () => {
      if (this.els.ngplusPartCount) {
        this.els.ngplusPartCount.textContent = `已選 ${selectedKeys.size} / ${limit}`;
      }
      if (!this.els.ngplusPartsGrid) return;
      if (instances.length === 0) {
        this.els.ngplusPartsGrid.innerHTML = `<div class="parts-empty-hint">上一輪尚未取得任何強化零件，可直接啟動第 ${nextRound} 周目！</div>`;
        return;
      }
      this.els.ngplusPartsGrid.innerHTML = instances.map(item => {
        const picked = selectedKeys.has(item.key);
        const disabled = !picked && selectedKeys.size >= limit;
        return `
          <button type="button" class="ngplus-part-card tier-${item.info.tier} ${picked ? "selected" : ""}" data-ikey="${item.key}" ${disabled ? "disabled" : ""}>
            <div class="ngplus-part-top">
              <span>${item.info.tierLabel}</span>
              <span>${picked ? "✅ 已選" : "點擊選擇"}</span>
            </div>
            <div class="ngplus-part-name">${item.info.icon} ${item.info.name}${item.indexLabel}</div>
            <div class="ngplus-part-desc">${item.info.desc}</div>
          </button>
        `;
      }).join("");

      this.els.ngplusPartsGrid.querySelectorAll(".ngplus-part-card").forEach(btn => {
        btn.addEventListener("click", () => {
          const k = btn.dataset.ikey;
          if (selectedKeys.has(k)) {
            selectedKeys.delete(k);
          } else if (selectedKeys.size < limit) {
            selectedKeys.add(k);
          }
          window.SFTW.AudioAdapter.playClick();
          renderPartsPicker();
        });
      });
    };

    renderPartsPicker();

    const closeModal = () => {
      window.SFTW.AudioAdapter.playClick();
      this.closeNewGamePlusModal();
    };
    if (this.els.btnCloseNgplus) this.els.btnCloseNgplus.onclick = closeModal;
    if (this.els.btnNgplusCancel) this.els.btnNgplusCancel.onclick = closeModal;
    if (this.els.btnNgplusConfirm) {
      this.els.btnNgplusConfirm.onclick = () => {
        const pickedIds = Array.from(selectedKeys)
          .map(k => {
            const found = instances.find(x => x.key === k);
            return found ? found.partId : null;
          })
          .filter(Boolean);
        window.SFTW.AudioAdapter.playLevelUp();
        this.closeNewGamePlusModal();
        if (onConfirm) onConfirm(pickedIds);
      };
    }

    this.els.ngplusModal.classList.remove("hidden");
  },

  closeNewGamePlusModal() {
    if (!this.els.ngplusModal) return;
    this.els.ngplusModal.classList.add("hidden");
  },

  /**
   * ⚠️ 開啟「重新開始」防呆確認視窗（有既有存檔紀錄時，防止玩家誤觸清空本輪進度）
   */
  openNewGameConfirmModal(onConfirm) {
    if (!this.els.newgameConfirmModal || !window.SFTW.Campaign) {
      if (typeof onConfirm === "function") onConfirm();
      return;
    }
    const Campaign = window.SFTW.Campaign;
    const info = Campaign.getContinueSummary ? Campaign.getContinueSummary() : null;
    const roundNum = (Campaign.data && Campaign.data.playthroughCount) || 1;
    const gold = Campaign.getGold ? Campaign.getGold() : 0;
    const pp = Campaign.getPP ? Campaign.getPP() : 0;
    const clearedCnt = info ? info.clearedCount : 0;
    const canNgPlus = Campaign.canStartNewGamePlus ? Campaign.canStartNewGamePlus() : false;

    if (this.els.newgameConfirmBody) {
      const whereLabel = info
        ? (info.scene === "stage" && info.hasBattleSnapshot
            ? `${info.stageTitle}（第 ${info.battleTurn} 回合戰場存檔）`
            : `${info.stageTitle}（${info.scene === "intermission" ? "格納室" : "戰場"}）`)
        : "已有遊玩紀錄";
      this.els.newgameConfirmBody.innerHTML = `
        <div class="newgame-save-preview">
          <div><strong>💾 目前偵測到的既有存檔（第 ${roundNum} 周目）：</strong></div>
          <div>進度：<strong>${whereLabel}</strong> ｜ 已通關 <strong>${clearedCnt}</strong> 話</div>
          <div>持有資源：💰 <strong>${gold.toLocaleString()} G</strong> ｜ 🧪 <strong>${pp.toLocaleString()} PP</strong></div>
        </div>
        <div class="newgame-warn-box">
          <strong>⚠️ 注意：</strong>選擇「確定重新開始」後，將會覆蓋目前存檔並從<strong>第 1 話（全新第 1 周目）</strong>重新開始！本輪的資金、機體改造、駕駛員等級、強化零件與本輪工廠進度皆會重置。
        </div>
        <div class="newgame-keep-box">
          <strong>✅ 仍會永久保留：</strong>已收集之敵我圖鑑、已達成之成就紀錄、歷代通關流程圖歷史，以及<strong>最高周目繼承資料</strong>（隨時可由「開始遊戲 → 周目按鈕」重選零件開局）。
        </div>
        ${canNgPlus ? (() => {
          const snap = Campaign.getHighestPlaythroughSnapshot ? Campaign.getHighestPlaythroughSnapshot() : null;
          const cRate = snap ? Math.round(snap.carryRate * 100) : (Campaign.getNewGamePlusCarryRateForNext ? Math.round(Campaign.getNewGamePlusCarryRateForNext() * 100) : 20);
          const pLim = snap ? snap.carryPartsLimit : (Campaign.getNewGamePlusCarryPartsLimit ? Campaign.getNewGamePlusCarryPartsLimit() : 2);
          const tRound = snap ? snap.targetPlaythrough : (((Campaign.data && Campaign.data.playthroughCount) || 1) + 1);
          return `
          <div class="newgame-ngplus-tip">
            <strong>💡 溫馨提醒：</strong>你已解鎖 <strong>第 ${tRound} 周目</strong>！若想保留工廠效果、繼承 <strong>${cRate}% 資金與 PP</strong>、擊破數並重選 <strong>${pLim} 個強化零件</strong>，請按「取消」並從「🚀 開始遊戲」彈窗選擇 <strong>「🔄 第 ${tRound} 周目開局」</strong>！
          </div>
        `;
        })() : ""}
      `;
    }

    const closeModal = () => {
      window.SFTW.AudioAdapter.playClick();
      this.closeNewGameConfirmModal();
    };
    if (this.els.btnCloseNewgameConfirm) this.els.btnCloseNewgameConfirm.onclick = closeModal;
    if (this.els.btnNewgameCancel) this.els.btnNewgameCancel.onclick = closeModal;
    if (this.els.btnNewgameProceed) {
      this.els.btnNewgameProceed.onclick = () => {
        window.SFTW.AudioAdapter.playClick();
        this.closeNewGameConfirmModal();
        if (typeof onConfirm === "function") onConfirm();
      };
    }

    this.els.newgameConfirmModal.classList.remove("hidden");
  },

  closeNewGameConfirmModal() {
    if (!this.els.newgameConfirmModal) return;
    this.els.newgameConfirmModal.classList.add("hidden");
  },

  /**
   * 渲染「出擊機體編成」視窗（強制出擊置頂、不預設勾選其餘機體、排除本關新加入機體、上限不超過可用機數）
   */
  renderSortieModal(stage, rosterIds, selectedSet, onToggleUnit, effectiveMaxDeploy = null) {
    if (!this.els.sortieModal) return;
    const forced = new Set(stage.forcedUnits || []);
    const maxDeploy = effectiveMaxDeploy || Math.min(stage.maxDeploy || 6, rosterIds.length);
    const Campaign = window.SFTW.Campaign;

    const guestNames = (stage.stageGuestUnits || [])
      .map(gid => {
        const gt = window.SFTW.UnitTemplates[gid];
        return gt ? `${gt.pilotName}（${gt.mechName}）` : gid;
      });
    const guestNote = guestNames.length > 0
      ? `｜✨ 本話劇情現場參戰：${guestNames.join("、")}（不佔出擊名額）`
      : "";

    this.els.sortieModalTitle.textContent = `🚀 出擊編成 — ${stage.shortTitle}`;
    this.els.sortieStageDesc.textContent = `請自行點選本關出擊機體，最多 ${maxDeploy} 機（🔒 強制出擊角色固定置頂）${guestNote}`;
    this.els.sortieCountPill.textContent = `已選 ${selectedSet.size} / ${maxDeploy} 機`;

    const rowsHtml = rosterIds.map(uid => {
      const overrideKey = stage.unitOverrides && stage.unitOverrides[uid] && stage.unitOverrides[uid].forceTemplateKey;
      const tpl = window.SFTW.getActiveTemplate(uid, overrideKey || null);
      const eff = Campaign.getEffectiveStats(uid, overrideKey || null);
      const isForced = forced.has(uid);
      const isSelected = selectedSet.has(uid);
      const rBadge = window.SFTW.getRoleBadge ? window.SFTW.getRoleBadge(tpl.roleType) : "";
      const repairTag = tpl.canRepair ? ` <span class="srw-mini-tag">🔧修理</span>` : "";
      const transformTag = tpl.transformPair ? ` <span class="srw-mini-tag gold">🔄變形</span>` : "";
      const statusPill = isForced
        ? `<span class="sortie-lock-pill">🔒 強制</span>`
        : (isSelected ? `<span class="sortie-check-pill">✔ 出擊</span>` : `<span class="sortie-off-pill">待機</span>`);

      return `
        <button type="button" class="srw-row sortie-list-row ${isSelected ? "active" : ""} ${isForced ? "forced" : ""}" data-uid="${uid}">
          <div class="srw-td col-main">
            <div class="srw-unit-cell">
              <div class="srw-mini-icon">${window.SFTW.getSpriteSvg(tpl.spriteId)}</div>
              <div class="srw-unit-texts">
                <div class="srw-main-name">${tpl.mechName}${repairTag}${transformTag}</div>
                <div class="srw-sub-name">${tpl.pilotName} Lv.${eff.level} ｜ ${rBadge} ｜ HP ${eff.maxHp}</div>
              </div>
            </div>
          </div>
          <div class="srw-td col-num">${statusPill}</div>
        </button>
      `;
    }).join("");

    this.els.sortieGrid.innerHTML = `
      <div class="srw-table srw-table-sortie">
        <div class="srw-thead">
          <div class="srw-th col-main">出擊機體（點選切換）</div>
          <div class="srw-th col-num">狀態</div>
        </div>
        <div class="srw-tbody">${rowsHtml}</div>
      </div>
    `;

    this.els.sortieGrid.querySelectorAll(".sortie-list-row").forEach(btn => {
      btn.addEventListener("click", () => {
        if (onToggleUnit) onToggleUnit(btn.dataset.uid);
      });
    });

    this.els.sortieModal.classList.remove("hidden");
  },

  closeSortieModal() {
    if (!this.els.sortieModal) return;
    this.els.sortieModal.classList.add("hidden");
  },

  /**
   * 共用圖鑑渲染器（供「整備室圖鑑分頁」與「設定與圖鑑視窗」共同使用）
   * - 支援「全部 / 我方陣營 / 敵方勢力」分頁篩選
   * - 明確拆開「🛡️ 我方陣營」與「⚔️ 敵方勢力」分區標題，絕不混雜
   */
  renderCodexInto(container, codexSubTab = "mechs", onSelectSubTab = null) {
    const Campaign = window.SFTW.Campaign;
    const Templates = window.SFTW.UnitTemplates;
    const codexIds = window.SFTW.CodexIds || [];
    const prog = Campaign.getCodexProgress();
    const isMechSub = codexSubTab !== "pilots";
    if (!this._codexFactionFilter) this._codexFactionFilter = "all";
    const factionFilter = this._codexFactionFilter;

    const indexedEntries = codexIds.map((cid, idx) => ({
      cid,
      noStr: `#${String(idx + 1).padStart(2, "0")}`,
      tpl: Templates[cid],
      discovered: Campaign.isDiscovered(cid)
    }));

    const allyEntries = indexedEntries.filter(e => !e.tpl || e.tpl.faction !== "enemy");
    const enemyEntries = indexedEntries.filter(e => e.tpl && e.tpl.faction === "enemy");
    const allyFound = allyEntries.filter(e => e.discovered).length;
    const enemyFound = enemyEntries.filter(e => e.discovered).length;

    const renderCard = ({ cid, noStr, tpl, discovered }) => {
      if (!discovered || !tpl) {
        return `
          <div class="codex-card unknown">
            <div class="roster-card-head">
              <div class="codex-unknown-thumb">❓</div>
              <div>
                <div style="font-size:11px;color:#64748b;font-weight:800;">${noStr}</div>
                <div style="font-size:17px;font-weight:900;color:#94a3b8;">？？？</div>
                <div class="codex-badges">
                  <span class="codex-faction-pill" style="border-color:#475569;color:#94a3b8;background:rgba(71,85,105,0.2);">尚未遭遇</span>
                </div>
              </div>
            </div>
            <div class="codex-lore" style="border-left-color:#475569;color:#64748b;">
              尚未在戰場上遭遇此${isMechSub ? "機體" : "駕駛員"}，推進關卡劇情或觸發隱藏說得事件即可解鎖圖鑑紀錄！
            </div>
          </div>
        `;
      }

      const isEnemy = tpl.faction === "enemy";

      if (isMechSub) {
        return `
          <div class="codex-card ${isEnemy ? "enemy-entry" : ""}">
            <div class="roster-card-head">
              <div class="roster-thumb zoomable-thumb" data-zoom-title="${tpl.mechName}" data-zoom-src="${window.SFTW.getMechImagePath(tpl.spriteId)}" title="點擊放大機體立繪">
                ${window.SFTW.getSpriteSvg(tpl.spriteId)}
                <span class="zoom-badge-corner">🔍</span>
              </div>
              <div>
                <div style="font-size:11px;color:#9db0d6;font-weight:800;">${noStr} ｜ 駕駛：${tpl.pilotName}</div>
                <div style="font-size:16px;font-weight:900;color:#f8fafc;">${tpl.mechName}</div>
                <div class="codex-badges">
                  <span class="codex-faction-pill ${isEnemy ? "enemy" : ""}">${tpl.factionLabel || (isEnemy ? "敵方勢力" : "我方勢力")}</span>
                </div>
              </div>
            </div>
            <div class="codex-lore">${tpl.mechLore || tpl.role}</div>
          </div>
        `;
      }

      return `
        <div class="codex-card ${isEnemy ? "enemy-entry" : ""}">
          <div class="roster-card-head">
            <div class="roster-thumb pilot zoomable-thumb" data-zoom-title="${tpl.pilotName}" data-zoom-src="${window.SFTW.getPilotImagePath(tpl.spriteId)}" title="點擊放大駕駛員立繪">
              ${window.SFTW.getPilotSvg(tpl.spriteId)}
              <span class="zoom-badge-corner">🔍</span>
            </div>
            <div>
              <div style="font-size:11px;color:#9db0d6;font-weight:800;">${noStr} ｜ 專屬機：${tpl.mechName}</div>
              <div style="font-size:17px;font-weight:900;color:#fde047;">${tpl.pilotName}</div>
              <div class="codex-badges">
                <span class="codex-faction-pill ${isEnemy ? "enemy" : ""}">${tpl.factionLabel || (isEnemy ? "敵方勢力" : "我方勢力")}</span>
              </div>
            </div>
          </div>
          <div class="codex-lore">${tpl.pilotLore || tpl.pilotBio}</div>
        </div>
      `;
    };

    const sectionsHtml = [];
    if (factionFilter === "all" || factionFilter === "ally") {
      sectionsHtml.push(`
        <div class="codex-section-header ally">
          <span>🛡️ 我方陣營 — 格林童話義勇隊＆奧茲遠征小隊</span>
          <span class="codex-section-count">已收錄 ${allyFound} / ${allyEntries.length}</span>
        </div>
        <div class="codex-grid">${allyEntries.map(renderCard).join("")}</div>
      `);
    }
    if (factionFilter === "all" || factionFilter === "enemy") {
      sectionsHtml.push(`
        <div class="codex-section-header enemy">
          <span>⚔️ 敵方勢力 — 黑童話帝國軍團＆各話 BOSS</span>
          <span class="codex-section-count">已收錄 ${enemyFound} / ${enemyEntries.length}</span>
        </div>
        <div class="codex-grid">${enemyEntries.map(renderCard).join("")}</div>
      `);
    }

    container.innerHTML = `
      <div class="codex-header">
        <div class="codex-subtabs">
          <button type="button" class="codex-subtab-btn ${isMechSub ? "active" : ""}" data-csub="mechs">🤖 機體圖鑑（${prog.found}/${prog.total}）</button>
          <button type="button" class="codex-subtab-btn ${!isMechSub ? "active" : ""}" data-csub="pilots">🧑‍✈️ 駕駛員圖鑑（${prog.found}/${prog.total}）</button>
        </div>
        <div class="codex-progress-box">
          <div class="codex-progress-top">
            <span>📖 圖鑑收集達成率</span>
            <span>${prog.found} / ${prog.total}（${prog.percent}%）</span>
          </div>
          <div class="codex-progress-track">
            <div class="codex-progress-fill" style="width:${prog.percent}%"></div>
          </div>
        </div>
      </div>
      <div class="codex-faction-tabs">
        <button type="button" class="codex-faction-tab-btn ${factionFilter === "all" ? "active" : ""}" data-cfaction="all">🌐 全部（${prog.found}/${prog.total}）</button>
        <button type="button" class="codex-faction-tab-btn ally ${factionFilter === "ally" ? "active" : ""}" data-cfaction="ally">🛡️ 我方陣營（${allyFound}/${allyEntries.length}）</button>
        <button type="button" class="codex-faction-tab-btn enemy ${factionFilter === "enemy" ? "active" : ""}" data-cfaction="enemy">⚔️ 敵方勢力（${enemyFound}/${enemyEntries.length}）</button>
      </div>
      ${sectionsHtml.join("")}
    `;

    if (onSelectSubTab) {
      container.querySelectorAll(".codex-subtab-btn").forEach(btn => {
        btn.addEventListener("click", () => onSelectSubTab(btn.dataset.csub));
      });
    }
    container.querySelectorAll(".codex-faction-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        window.SFTW.AudioAdapter.playClick();
        this._codexFactionFilter = btn.dataset.cfaction || "all";
        this.renderCodexInto(container, codexSubTab, onSelectSubTab);
      });
    });
    container.querySelectorAll(".zoomable-thumb").forEach(el => {
      el.addEventListener("click", () => {
        window.SFTW.AudioAdapter.playClick();
        this.openArtZoom(el.dataset.zoomTitle, el.dataset.zoomSrc);
      });
    });
  },

  /**
   * 第 10 話結束後彈出「A／B 分支路線選擇視窗」，回傳 Promise<"A"|"B">
   * - 二周目傳入 forcedRoute ("A" | "B") 時，鎖定第一輪已走過的路線，引導玩家體驗另一條分支並進入第 26 話真結局！
   */
  promptRouteChoice(forcedRoute = null) {
    return new Promise((resolve) => {
      const modal = document.getElementById("route-choice-modal");
      const btnA = document.getElementById("btn-choose-route-a");
      const btnB = document.getElementById("btn-choose-route-b");
      if (!modal || !btnA || !btnB) {
        resolve(forcedRoute || "A");
        return;
      }

      const subEl = modal.querySelector(".route-choice-sub");
      const existingBanner = modal.querySelector(".route-ngplus-banner");
      if (existingBanner) existingBanner.remove();

      const ctaA = btnA.querySelector(".route-card-cta");
      const ctaB = btnB.querySelector(".route-card-cta");

      const lockA = forcedRoute === "B";
      const lockB = forcedRoute === "A";

      btnA.disabled = lockA;
      btnB.disabled = lockB;
      btnA.classList.toggle("route-locked", lockA);
      btnB.classList.toggle("route-locked", lockB);

      if (ctaA) ctaA.textContent = lockA ? "🔒 第一輪已完成此路線（二周目鎖定）" : (forcedRoute === "A" ? "🕯️ 進入 A 路線・邁向真結局 ▶" : "選擇 A 路線出擊 ▶");
      if (ctaB) ctaB.textContent = lockB ? "🔒 第一輪已完成此路線（二周目鎖定）" : (forcedRoute === "B" ? "🕯️ 進入 B 路線・邁向真結局 ▶" : "選擇 B 路線出擊 ▶");

      if (forcedRoute && subEl) {
        const prevRoute = forcedRoute === "A" ? "B" : "A";
        const banner = document.createElement("div");
        banner.className = "route-ngplus-banner";
        banner.innerHTML = `🕯️ <strong>【二周目真結局強制分歧】</strong>第一輪已完成 <strong>${prevRoute} 路線</strong>，本輪必須踏上另一條 <strong>${forcedRoute} 路線</strong> 以補齊全圖鑑與雙線伏筆，通關第 25 話後即解鎖隱藏第 26 話真結局！`;
        subEl.appendChild(banner);
      }

      const finish = (route) => {
        if (forcedRoute && route !== forcedRoute) return;
        window.SFTW.AudioAdapter.playLevelUp();
        modal.classList.add("hidden");
        btnA.onclick = null;
        btnB.onclick = null;
        resolve(route);
      };
      btnA.onclick = () => finish("A");
      btnB.onclick = () => finish("B");
      modal.classList.remove("hidden");
    });
  },

  /**
   * 各話大綱清單（供路線分支流程圖點選關卡時顯示，呈現劇情概要而不顯示勝敗條件）
   */
  getStageSynopsis(stageId) {
    const map = {
      "1": "外送少女小紅帽駕駛祖傳紅帽一號機送紅豆湯途中，遭大野狼軍團攔截搶湯，並與前來助陣的修理技師皮諾丘初次並肩作戰。",
      "2": "大野狼率領拆屋砲擊部隊強拆三隻小豬工地！小紅帽一行人緊急馳援，與鋼筋水泥魔神「豬三弟・布里克」合力守住磚屋。",
      "3": "進入奧茲農場篇！黑魔女奪走稻草人的智慧大腦晶片，眾人擊潰黑魔女先遣隊奪回晶片，稻草人正式加入聯軍。",
      "4": "轉戰翡翠鍛造廠，幫助生鏽動彈不得的錫鐵人奪回感情紅心爐，奧茲三人組再添強悍重裝前鋒。",
      "5": "黃磚大道總攻防！膽小獅因勇氣胸章被奪而怯懦受困，眾人打倒黑魔女奪回胸章、喚醒獅王真正實力，奧茲三人組全員合流！",
      "6": "皇宮西側大道爆發午夜斷電危機！眾人馳援灰姑娘對抗邪惡繼母催債軍團，並趁機說得遭高利貸逼債的豬大哥重返我方。",
      "7": "黑魔女偷接睡美人床墊電表並將她洗腦夢遊！擊醒睡美人後竟引爆可怕起床氣進入二階段暴走，安撫後睡美人正式入隊。",
      "8": "外婆家遭黑童話聯軍突襲！大野狼伏兵重創紅帽一號機，眾人遭遇帝國主力包圍緊急撤退，並從外婆紅豆罐底的紙條得知紅豆湯實驗室線索。",
      "9": "小紅帽改搭高機動脆皮的緊急指揮艇，在夥伴掩護下殺出黑魔女峽谷封鎖線；反派同時意外查到紅豆湯實驗室位置，以為那裡只藏著紅豆湯秘方。",
      "10": "黑魔女圍住紅豆湯實驗室想搶秘方，小紅帽駕指揮艇衝進實驗室推開 2 號壓力鍋啟動【紅帽二號機】逆轉大破大野狼！戰後進入 A／B 路線分歧。",
      "11A": "【A 路線】深入紅檜深山尋獲失蹤已久的木工大師【豬二哥・伍迪】，三隻小豬兄弟重逢並聯手擊退帝國伐木軍團。",
      "12A": "【A 路線】三隻小豬全員出擊！直搗帝國催債金庫擊潰邪惡繼母與大野狼，當場燒毀大哥的高利貸借據，三兄弟團圓故事圓滿完結。",
      "13A": "【A 路線】火速馳援北方七矮人水晶礦坑，與【白雪公主】聯手抵禦壞皇后的毒蘋果無人機大軍，揭開白雪篇上篇序幕。",
      "14A": "【A 路線完結・合流】殺入水晶主礦脈徹底擊退壞皇后與黑魔女，白雪公主正式入隊，並與完成海峽與奇境任務的 B 線夥伴盛大會師！",
      "11B": "【B 路線】趕赴東南糖霜海峽解救拒簽嗓音賣身契的【人魚公主・艾莉兒】，粉碎深海海巫外圍封鎖線，隊伍迎來第二位修理王牌。",
      "12B": "【B 路線】深入海底海溝！人魚公主與皮諾丘組成「雙修理黃金搭檔」，聯手擊潰深海海巫與邪惡繼母，徹底淨化糖霜海峽。",
      "13B": "【B 路線】追蹤壞皇后前往西境奇境茶會廣場，掩護超高機動王牌【愛麗絲】擊退搶奪時間核心的敵軍，愛麗絲正式加盟！",
      "14B": "【B 路線完結・合流】追進失控的懷錶迷宮奪回奇境時間核心，保住三點鐘下午茶，並與完成森林雪山任務的 A 線夥伴盛大會師！",
      "15": "雙線合流後全軍重回主線！登上高空雷雲天柱迎戰戰力大幅強化的帝國精銳與遭洗腦的雲端巨人，戰後發現前方盜版糖果工廠的線索。",
      "16": "大野狼夥同糖果女巫山寨外婆紅豆湯！眾人殺入糖果屋工廠解救【糖果屋兄妹】，雙核變形機（哥哥坦型 ⇄ 妹妹敏捷型）驚豔登場。",
      "17": "武裝覺醒試煉第一戰！攻破軍閥【藍鬍子】的黑金武裝禁庫，奪回傳說武裝藍圖，睡美人與豬三弟雙雙覺醒全新強大武裝！",
      "18": "武裝覺醒試煉第二戰！踏入北境冰封魔宮挑戰高機動【冰雪女王】，以羈絆熱血融穿絕對零度，白雪公主與灰姑娘覺醒極光新武裝！",
      "19": "武裝覺醒試煉第三戰！迎戰帝國國庫守門巨獸【帝國黃金護城龍】，奪取黃金共鳴核心，膽小獅與皮諾丘覺醒傳說新必殺！",
      "20": "決戰前夜最終試煉！面對終盤全面強化的冥火騎士團與【無頭騎士・杜拉漢】，愛麗絲與糖果屋兄妹覺醒究極必殺，開啟 10 機最終五連戰！",
      "21": "【最終章 I】10 機大陣容出擊！於帝國外海門迎戰【虎克船長・鐵鉤】與 16 機海賊艦隊，強行搶灘登陸黑童話帝國本島。",
      "22": "【最終章 II】殺入皇城內門！邪惡繼母、壞皇后、黑魔女三大女幹部聯手死守，全員宿敵恩怨在此一次徹底總清算！",
      "23": "【最終章 III】帝國王座廳宿命終局戰！與【大野狼・沃爾夫（2 階段黑核狼皇）】堂堂正正決出勝負，揭曉外婆把總部改成紅豆湯廚房的爆笑真相！",
      "24": "【最終章 IV】被奪走廚房的幕後主腦【暗影格林 AI・終焉黑暗要塞】徹底暴走！10 機聯軍浴血激戰，小紅帽在戰後覺醒最終奧義迎向終戰！",
      "25": "【最終話】外婆駕駛金紅傳說機甲【紅豆湯武神・百年大鍋皇（2 階段）】獻上百年火候最終畢業考！二周目通關更將揭曉火柴幻覺真兇並開啟真結局第 26 話！",
      "26": "【二周目真結局最終話】外婆 Lv.30 滿改正式入隊！面對幕後黑手【賣火柴的小女孩（成熟爆走態／清純真身 2 階段）】與全遊戲 13 位歷代強化 BOSS 幻影軍團，透過 4 人溫柔說得瓦解孤獨心防，並由外婆給予最後的溫柔擁抱迎向真正大結局！"
    };
    const norm = String(window.SFTW.normalizeStageId ? window.SFTW.normalizeStageId(stageId) : stageId);
    return map[norm] || "推進童話大陸戰役，揭開黑童話帝國與外婆紅豆湯的終極秘密！";
  },

  /**
   * 建構 SRW 經典六角格戰術網格路線分支流程圖（第 1～10 話 → A/B 分支第 11～14 話 → 合流第 15～25 話！）
   */
  buildRouteFlowchartSvg(interactive = true) {
    const Camp = window.SFTW.Campaign;
    const cleared = (Camp && Camp.getEverClearedSet)
      ? Camp.getEverClearedSet()
      : ((Camp && Camp.data && Array.isArray(Camp.data.clearedStages))
        ? new Set(Camp.data.clearedStages.map(c => String(window.SFTW.normalizeStageId ? window.SFTW.normalizeStageId(c) : c)))
        : new Set());
    const rawCurrent = (Camp && Camp.data && (Camp.data.lastStageId || Camp.data.currentStageId)) || 1;
    const currentId = String(window.SFTW.normalizeStageId ? window.SFTW.normalizeStageId(rawCurrent) : rawCurrent);

    const colX = (col) => 48 + col * 68;
    const yMid = 128;
    const yTop = 58;
    const yBot = 198;
    const totalW = colX(25) + 96;
    const totalH = 256;

    const hexPts = (cx, cy, r = 22) => {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI / 180) * (60 * i);
        pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
      }
      return pts.join(" ");
    };

    const nodes = [];
    for (let i = 1; i <= 10; i++) {
      nodes.push({ id: String(i), label: `${i}`, sub: "MAIN", x: colX(i - 1), y: yMid, route: "M" });
    }
    for (let i = 11; i <= 14; i++) {
      nodes.push({ id: `${i}A`, label: `${i}A`, sub: "A線", x: colX(i - 1), y: yTop, route: "A" });
      nodes.push({ id: `${i}B`, label: `${i}B`, sub: "B線", x: colX(i - 1), y: yBot, route: "B" });
    }
    for (let i = 15; i <= 25; i++) {
      nodes.push({ id: String(i), label: `${i}`, sub: i >= 21 ? (i === 25 ? "FINAL" : "決戰") : "MAIN", x: colX(i - 1), y: yMid, route: i >= 21 ? "F" : "M" });
    }
    nodes.push({ id: "26", label: "26", sub: "TRUE", x: colX(25), y: yMid, route: "T" });

    const lines = [];
    lines.push(`<line x1="${colX(0)}" y1="${yMid}" x2="${colX(9)}" y2="${yMid}" stroke="#e2e8f0" stroke-width="3" />`);
    const splitX = colX(9) + 34;
    lines.push(`<path d="M ${colX(9)} ${yMid} L ${splitX} ${yMid} M ${splitX} ${yTop} L ${splitX} ${yBot} M ${splitX} ${yTop} L ${colX(10)} ${yTop} M ${splitX} ${yBot} L ${colX(10)} ${yBot}" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-linecap="square" />`);
    lines.push(`<line x1="${colX(10)}" y1="${yTop}" x2="${colX(13)}" y2="${yTop}" stroke="#fbbf24" stroke-width="3" />`);
    lines.push(`<line x1="${colX(10)}" y1="${yBot}" x2="${colX(13)}" y2="${yBot}" stroke="#38bdf8" stroke-width="3" />`);
    const mergeX = colX(13) + 34;
    lines.push(`<path d="M ${colX(13)} ${yTop} L ${mergeX} ${yTop} M ${colX(13)} ${yBot} L ${mergeX} ${yBot} M ${mergeX} ${yTop} L ${mergeX} ${yBot} M ${mergeX} ${yMid} L ${colX(14)} ${yMid}" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-linecap="square" />`);
    lines.push(`<line x1="${colX(14)}" y1="${yMid}" x2="${colX(24)}" y2="${yMid}" stroke="#e2e8f0" stroke-width="3" />`);
    lines.push(`<line x1="${colX(24)}" y1="${yMid}" x2="${colX(25)}" y2="${yMid}" stroke="#fb923c" stroke-width="3" stroke-dasharray="6 4" />`);

    const nodeSvgs = nodes.map(n => {
      const isCleared = cleared.has(n.id);
      const isCurrent = currentId === n.id;
      const fill = n.route === "A"
        ? (isCleared ? "#14532d" : "#292014")
        : n.route === "B"
          ? (isCleared ? "#0c4a6e" : "#102238")
          : n.route === "T"
            ? (isCleared ? "#9a3412" : "#3b170e")
            : n.route === "F"
              ? (isCleared ? "#7f1d1d" : "#2b121b")
              : (isCleared ? "#14532d" : "#10231b");
      const stroke = isCurrent
        ? "#fde047"
        : (n.route === "A" ? "#f59e0b" : n.route === "B" ? "#38bdf8" : n.route === "T" ? "#fb923c" : n.route === "F" ? "#fb7185" : "#22c55e");
      const ring = isCurrent
        ? `
          <circle cx="${n.x}" cy="${n.y}" r="36" fill="rgba(250,204,21,0.12)" stroke="#facc15" stroke-width="1.8" stroke-dasharray="5 3" class="fc-radar-outer" />
          <circle cx="${n.x}" cy="${n.y}" r="29" fill="none" stroke="#fde047" stroke-width="2.6" class="fc-radar-inner" />
          <rect x="${n.x - 16}" y="${n.y - 36}" width="32" height="12" rx="6" fill="#facc15" />
          <text x="${n.x}" y="${n.y - 27}" text-anchor="middle" font-size="8" font-weight="900" fill="#0f172a">NOW</text>
        `
        : "";
      const checkMark = isCleared
        ? `<text x="${n.x}" y="${n.y - 10}" text-anchor="middle" font-size="11" font-weight="900" fill="#facc15">✓</text>`
        : "";
      const stObj = window.SFTW.getStage ? window.SFTW.getStage(n.id) : null;
      const titleTip = stObj ? stObj.title : `第 ${n.id} 話`;
      return `
        <g class="fc-node ${interactive ? "interactive" : ""} ${isCurrent ? "current" : ""}" data-stage-id="${n.id}" data-x="${n.x}">
          <title>${titleTip}</title>
          ${ring}
          <circle cx="${n.x}" cy="${n.y}" r="26" fill="none" stroke="#38bdf8" stroke-width="2.2" class="fc-select-ring" opacity="0" />
          <polygon points="${hexPts(n.x, n.y, 22)}" fill="${fill}" stroke="${stroke}" stroke-width="${isCurrent ? 3 : 2}" />
          <polygon points="${hexPts(n.x, n.y, 17)}" fill="none" stroke="${stroke}" stroke-width="0.9" opacity="0.45" />
          ${checkMark}
          <text x="${n.x}" y="${n.y + 3}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#f8fafc">${n.label}</text>
          <text x="${n.x}" y="${n.y + 14}" text-anchor="middle" font-size="7.5" font-weight="800" fill="${stroke}">${n.sub}</text>
        </g>
      `;
    }).join("");

    return `
      <svg class="route-flowchart-svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="srw-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(56,189,248,0.11)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="${totalW}" height="${totalH}" fill="#070d16" />
        <rect width="${totalW}" height="${totalH}" fill="url(#srw-grid)" />
        <text x="${colX(10) - 8}" y="20" font-size="12" font-weight="900" fill="#fbbf24">🅰️ A路線：三隻小豬完結＆白雪公主上下篇（11A～14A）</text>
        <text x="${colX(10) - 8}" y="244" font-size="12" font-weight="900" fill="#38bdf8">🅱️ B路線：人魚公主＆愛麗絲奇境篇（11B～14B）</text>
        <text x="${colX(20) - 10}" y="80" font-size="12" font-weight="900" fill="#fb7185">🔥 最終章五連戰（10機出擊｜21～25話）</text>
        <text x="${colX(25)}" y="180" text-anchor="middle" font-size="11" font-weight="900" fill="#fb923c">🕯️ 真結局（二周目）</text>
        <text x="${colX(14) - 8}" y="80" font-size="11" font-weight="800" fill="#4ade80">🤝 第14話合流</text>
        ${lines.join("")}
        ${nodeSvgs}
      </svg>
    `;
  },

  scrollFlowchartToCurrent(scrollContainer) {
    if (!scrollContainer) return;
    const curNode = scrollContainer.querySelector(".fc-node.current");
    if (!curNode) return;
    const nx = Number(curNode.dataset.x) || 0;
    const svg = scrollContainer.querySelector("svg");
    if (!svg) return;
    const viewW = svg.viewBox && svg.viewBox.baseVal ? svg.viewBox.baseVal.width : svg.clientWidth;
    const scale = viewW > 0 ? (svg.getBoundingClientRect().width / viewW) : 1;
    const targetScroll = Math.max(0, Math.round(nx * scale - scrollContainer.clientWidth * 0.5));
    scrollContainer.scrollLeft = targetScroll;
  },

  renderTitleFlowchartPreview() {
    const el = document.getElementById("title-flowchart-preview");
    if (!el) return;
    el.innerHTML = `
      <div class="title-fc-head">
        <span>🗺️ 全 25 話關卡路線分支＋二周目第 26 話真結局流程圖</span>
        <span class="title-fc-cta">🔍 點擊展開完整路線圖</span>
      </div>
      <div class="title-fc-scroll">${this.buildRouteFlowchartSvg(false)}</div>
    `;
    const sc = el.querySelector(".title-fc-scroll");
    requestAnimationFrame(() => this.scrollFlowchartToCurrent(sc));
  },

  openFlowchartModal() {
    const modal = document.getElementById("flowchart-modal");
    const canvas = document.getElementById("flowchart-svg-container");
    const detail = document.getElementById("flowchart-node-detail");
    const infoBtn = document.getElementById("btn-flowchart-info");
    const popover = document.getElementById("flowchart-legend-popover");
    if (!modal || !canvas) return;
    if (popover) popover.classList.add("hidden");
    if (infoBtn && popover) {
      infoBtn.onclick = (e) => {
        e.stopPropagation();
        window.SFTW.AudioAdapter.playClick();
        popover.classList.toggle("hidden");
      };
    }

    canvas.innerHTML = this.buildRouteFlowchartSvg(true);

    const rawCur = (window.SFTW.Campaign && window.SFTW.Campaign.data && (window.SFTW.Campaign.data.lastStageId || window.SFTW.Campaign.data.currentStageId)) || 1;
    const curId = String(window.SFTW.normalizeStageId ? window.SFTW.normalizeStageId(rawCur) : rawCur);

    const selectNode = (sid) => {
      const normId = String(window.SFTW.normalizeStageId ? window.SFTW.normalizeStageId(sid) : sid);
      const st = window.SFTW.getStage ? window.SFTW.getStage(normId) : null;
      const cleared = !!(window.SFTW.Campaign && window.SFTW.Campaign.hasEverClearedStage
        ? window.SFTW.Campaign.hasEverClearedStage(normId)
        : (window.SFTW.Campaign && window.SFTW.Campaign.data && (window.SFTW.Campaign.data.clearedStages || []).some(c => String(window.SFTW.normalizeStageId(c)) === normId)));
      const isCur = normId === curId;
      const routeTag = normId === "26"
        ? "🕯️ 二周目真結局"
        : (st && st.route === "A" ? "🅰️ A 路線" : (st && st.route === "B" ? "🅱️ B 路線" : "🌐 主線"));

      canvas.querySelectorAll(".fc-node .fc-select-ring").forEach(r => r.setAttribute("opacity", "0"));
      const activeG = canvas.querySelector(`.fc-node[data-stage-id="${normId}"] .fc-select-ring`);
      if (activeG && !isCur) activeG.setAttribute("opacity", "0.95");

      if (detail && st) {
        const synopsisHtml = cleared
          ? `<div style="font-size:13px;color:#e2e8f0;margin-top:6px;line-height:1.6;">${this.getStageSynopsis(normId)}</div>`
          : `<div style="font-size:13px;color:#94a3b8;margin-top:6px;line-height:1.6;font-style:italic;">🔒 尚未通關此話，通關打勾後即可解鎖本關劇情大綱。</div>`;
        detail.innerHTML = `
          <div style="flex:1;min-width:0;">
            <div style="font-size:16px;font-weight:900;color:#fde047;">
              ${st.title}
              <span style="font-size:12px;color:#38bdf8;margin-left:4px;">[${routeTag}]</span>
              ${isCur ? `<span style="font-size:11px;color:#0f172a;background:#facc15;padding:1px 7px;border-radius:999px;margin-left:4px;font-weight:900;">📍 目前進度</span>` : ""}
              ${cleared ? `<span style="font-size:12px;color:#4ade80;margin-left:4px;">✓ 已通關</span>` : `<span style="font-size:12px;color:#94a3b8;margin-left:4px;">🔒 未通關</span>`}
            </div>
            ${synopsisHtml}
          </div>
        `;
      }
    };

    canvas.querySelectorAll(".fc-node").forEach(g => {
      g.addEventListener("click", () => {
        if (popover) popover.classList.add("hidden");
        window.SFTW.AudioAdapter.playClick();
        selectNode(g.dataset.stageId);
      });
    });

    selectNode(curId);
    modal.classList.remove("hidden");
    requestAnimationFrame(() => this.scrollFlowchartToCurrent(canvas));
  },

  closeFlowchartModal() {
    const modal = document.getElementById("flowchart-modal");
    const popover = document.getElementById("flowchart-legend-popover");
    if (popover) popover.classList.add("hidden");
    if (modal) modal.classList.add("hidden");
  },

  /**
   * 渲染「🏆 成就系統」彈窗（14 項成就任務＋即時進度條＋達成率統計）
   */
  openAchievementsModal() {
    const modal = document.getElementById("achievements-modal");
    const body = document.getElementById("achievements-body");
    const summary = document.getElementById("achievements-summary");
    if (!modal || !body) return;
    const list = window.SFTW.Campaign ? window.SFTW.Campaign.getAchievementsStatus() : [];
    const doneCount = list.filter(a => a.unlocked).length;
    const pct = list.length ? Math.round((doneCount / list.length) * 100) : 0;

    if (summary) {
      summary.innerHTML = `
        <div class="ach-summary-row">
          <span>🏆 成就達成進度：<strong>${doneCount} / ${list.length}</strong>（${pct}%）</span>
          <span style="font-size:12px;color:#93c5fd;">成就紀錄跨輪次永久保留</span>
        </div>
        <div class="ach-summary-track"><div class="ach-summary-fill" style="width:${pct}%"></div></div>
      `;
    }

    body.innerHTML = `
      <div class="ach-grid">
        ${list.map((a, idx) => {
          const masked = !!a.isHiddenLocked;
          const displayIcon = masked ? "🔒" : a.icon;
          const displayName = masked ? "？？？" : a.name;
          const displayDesc = masked ? "此為隱藏成就，達成特定隱藏條件後解鎖並揭曉內容。" : a.desc;
          const badgeText = a.unlocked ? "✓ 已達成" : (masked ? "🔒 隱藏成就" : "未解鎖");
          const badgeClass = a.unlocked ? "done" : (masked ? "secret" : "");
          const progPct = masked ? 0 : a.percent;
          const progText = masked ? "？？？" : (a.progText || `${a.cur.toLocaleString()} / ${a.max.toLocaleString()} ${a.unit}`);
          return `
          <div class="ach-card ${a.unlocked ? "unlocked" : ""} ${masked ? "secret-locked" : ""}">
            <div class="ach-card-top">
              <div class="ach-icon">${displayIcon}</div>
              <div class="ach-meta">
                <div class="ach-title-row">
                  <span class="ach-no">#${String(idx + 1).padStart(2, "0")}</span>
                  <span class="ach-name">${displayName}</span>
                  <span class="ach-badge ${badgeClass}">${badgeText}</span>
                </div>
                <div class="ach-desc">${displayDesc}</div>
              </div>
            </div>
            <div class="ach-prog-row">
              <div class="ach-prog-track"><div class="ach-prog-fill" style="width:${progPct}%"></div></div>
              <span class="ach-prog-val">${progText}</span>
            </div>
          </div>
        `;
        }).join("")}
      </div>
    `;
    modal.classList.remove("hidden");
  },

  closeAchievementsModal() {
    const modal = document.getElementById("achievements-modal");
    if (modal) modal.classList.add("hidden");
  },

  // =========================================================================
  // 🗼 外婆的試煉塔（v7.0）專屬彈窗渲染：續戰入口／3選1肉鴿BUFF／BUFF檢視／戰績結算
  // =========================================================================

  openTowerEntryModal(activeRun, saveData, handlers = {}) {
    if (!this.els.towerEntryModal || !this.els.towerEntryBody || !this.els.towerEntryActions) return;
    const aliveCnt = (activeRun.units || []).filter(u => u.faction === "player" && u.hp > 0).length;
    const deadCnt = (activeRun.deadAllies || []).length;
    const buffAgg = window.SFTW.Tower ? window.SFTW.Tower.aggregateBuffs(activeRun.buffs || {}) : { totalBuffStacks: 0 };
    const bestW = (saveData && saveData.bestWave) || 0;
    const pendingTag = (Array.isArray(activeRun.pendingBuffChoices) && activeRun.pendingBuffChoices.length > 0)
      ? `<div class="tower-entry-pill">🃏 正停留在第 ${activeRun.wave} 波過關後的 3 選 1 BUFF 挑選畫面！</div>`
      : "";

    this.els.towerEntryBody.innerHTML = `
      <div class="tower-entry-summary">
        <div>🌊 目前進行中進度：<strong>第 ${activeRun.wave} 波・第 ${activeRun.waveTurn || 1} 回合</strong></div>
        <div>🛡️ 隊伍狀態：存活 <strong>${aliveCnt}</strong> 機${deadCnt > 0 ? ` ｜ 陣亡 <strong style="color:#fda4af;">${deadCnt}</strong> 機` : "（全員健在）"} ｜ 🃏 已獲 BUFF：<strong>${buffAgg.totalBuffStacks}</strong> 層</div>
        <div>🏆 歷史最高紀錄：<strong>第 ${bestW} 波</strong> ｜ 本輪累計擊破：<strong>${activeRun.totalKills || 0}</strong> 機</div>
        ${pendingTag}
      </div>
      <div class="tower-entry-note">
        💡 試煉塔存檔（<code>sftw_tower_save_v1</code>）與主線存檔完全隔離；選擇「重新進入整備室」僅清除本輪進行中波次，不會影響歷史最高紀錄與主線進度。
      </div>
    `;

    this.els.towerEntryActions.innerHTML = `
      <button type="button" class="big-btn primary" id="btn-tower-resume-now">▶ 繼續第 ${activeRun.wave} 波挑戰</button>
      <button type="button" class="big-btn secondary" id="btn-tower-restart-prep">🛠️ 放棄本輪・進入試煉塔整備室</button>
    `;
    const btnRes = document.getElementById("btn-tower-resume-now");
    const btnPrep = document.getElementById("btn-tower-restart-prep");
    if (btnRes && handlers.onResume) btnRes.onclick = handlers.onResume;
    if (btnPrep && handlers.onRestartPrep) btnPrep.onclick = handlers.onRestartPrep;
    this.els.towerEntryModal.classList.remove("hidden");
  },

  closeTowerEntryModal() {
    if (this.els.towerEntryModal) this.els.towerEntryModal.classList.add("hidden");
  },

  openTowerBuffChoiceModal(state, choices, onChoose) {
    if (!this.els.towerBuffModal || !this.els.towerBuffChoices) return;
    const clearedWave = state.towerWave || 1;
    const nextWave = clearedWave + 1;
    const nextCfg = window.SFTW.Tower ? window.SFTW.Tower.getWaveConfig(nextWave) : { bossCount: 1, enrageLimit: 8, gruntCount: 3 };
    const aliveCnt = (state.units || []).filter(u => u.faction === "player" && u.hp > 0).length;
    const deadCnt = (state.towerDeadAllies || []).length;

    if (this.els.towerBuffModalTitle) {
      this.els.towerBuffModalTitle.textContent = `🎉 第 ${clearedWave} 波突破！挑選 1 張肉鴿 BUFF 迎戰第 ${nextWave} 波`;
    }
    if (this.els.towerBuffModalSub) {
      this.els.towerBuffModalSub.innerHTML = `
        <span>🛡️ 存活我方：<strong>${aliveCnt} 機</strong>${deadCnt > 0 ? `（💀 陣亡 ${deadCnt} 機・波間不自動回血與復活）` : "（波間不自動回血／回 SP）"}</span>
        <span>⚔️ 下波預告：第 <strong>${nextWave}</strong> 波（<strong>${nextCfg.bossCount} 王＋${nextCfg.gruntCount} 精銳</strong>｜⏱️ 狂暴倒數 <strong>${nextCfg.enrageLimit} 回合</strong>）</span>
      `;
    }

    this.els.towerBuffChoices.innerHTML = (choices || []).map(item => {
      const c = item.card;
      const cur = item.curStacks || 0;
      const capText = c.instant
        ? "一次性即時效果"
        : (c.maxStacks && c.maxStacks < 900 ? `疊加進度：${cur} → ${cur + 1} / ${c.maxStacks}` : `目前已疊：${cur} → ${cur + 1} 層（無上限）`);
      const tierCls = c.tier === "legendary" ? "legendary" : (c.tier === "rare" ? "rare" : c.category);
      return `
        <button type="button" class="tower-buff-card ${tierCls}" data-buff-id="${c.id}">
          <div class="tower-buff-cat">${c.categoryLabel}</div>
          <div class="tower-buff-icon">${c.icon}</div>
          <div class="tower-buff-name">${c.name}</div>
          <div class="tower-buff-short">${c.shortDesc}</div>
          <div class="tower-buff-desc">${c.desc}</div>
          <div class="tower-buff-cap">${capText}</div>
          <div class="tower-buff-pick-cta">選擇此強化 ▶</div>
        </button>
      `;
    }).join("");

    this.els.towerBuffChoices.querySelectorAll(".tower-buff-card").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.buffId;
        if (typeof onChoose === "function") onChoose(id);
      });
    });

    this.els.towerBuffModal.classList.remove("hidden");
  },

  closeTowerBuffModal() {
    if (this.els.towerBuffModal) this.els.towerBuffModal.classList.add("hidden");
  },

  openTowerBuffListModal(state) {
    if (!this.els.towerBuffListModal || !this.els.towerBuffListBody || !state) return;
    const buffs = state.towerBuffs || {};
    const agg = window.SFTW.Tower ? window.SFTW.Tower.aggregateBuffs(buffs) : { totalBuffStacks: 0 };
    const inst = state.towerInstantStats || { heals: 0, revives: 0 };
    const catalog = window.SFTW.TowerBuffCatalog || {};
    const entries = Object.entries(buffs)
      .filter(([, cnt]) => (Number(cnt) || 0) > 0)
      .map(([id, cnt]) => ({ card: catalog[id], cnt: Number(cnt) || 0 }))
      .filter(x => !!x.card);

    if (this.els.towerBuffListTitle) {
      this.els.towerBuffListTitle.textContent = `🃏 第 ${state.towerWave || 1} 波 — 已獲肉鴿 BUFF（共 ${agg.totalBuffStacks} 層）`;
    }

    const summaryBar = `
      <div class="tower-buff-agg-bar">
        <span>⚔️ 格/射 <strong>+${agg.atkStatBonus || 0}</strong></span>
        <span>🎯 命/迴 <strong>+${agg.hitEvaBonus || 0}</strong></span>
        <span>🧱 防禦 <strong>+${agg.defStatBonus || 0}</strong></span>
        <span>💥 武裝 <strong>+${agg.weaponPowerBonus || 0}</strong></span>
        <span>🗡️ 破甲 <strong>${Math.round((agg.armorPiercePct || 0) * 100)}%</strong></span>
        <span>🛡️ 受傷 <strong>×${(agg.damageTakenMult || 1).toFixed(2)}</strong></span>
        <span>🚀 移動 <strong>+${agg.moveBonus || 0}</strong></span>
        <span>🔭 射程 <strong>+${agg.rangeBonus || 0}</strong></span>
        <span>🔮 最大SP <strong>+${agg.maxSpBonus || 0}</strong></span>
        <span>💠 精神省耗 <strong>-${Math.round((agg.spiritCostReductionPct || 0) * 100)}%</strong></span>
        ${agg.killExtraAction ? `<span style="color:#fde047;">👑 擊破再動 ON</span>` : ""}
      </div>
    `;

    const listHtml = entries.length > 0
      ? `<div class="tower-buff-list-grid">${entries.map(({ card, cnt }) => `
          <div class="tower-buff-list-item ${card.tier || card.category}">
            <div class="tower-buff-list-head">
              <span>${card.icon} <strong>${card.name}</strong></span>
              <span class="tower-buff-stack-pill">×${cnt}${card.maxStacks && card.maxStacks < 900 ? ` / ${card.maxStacks}` : ""}</span>
            </div>
            <div class="tower-buff-list-desc">${card.shortDesc}</div>
          </div>
        `).join("")}</div>`
      : `<div class="parts-empty-hint">目前尚無累積常駐 BUFF（突破第 1 波後即可從 3 張肉鴿卡中挑選強化！）</div>`;

    const instNote = (inst.heals > 0 || inst.revives > 0)
      ? `<div class="tower-entry-note" style="margin-top:10px;">🍲 本輪已使用即時補給：大鍋救急 <strong>${inst.heals}</strong> 次 ｜ 奇蹟復活湯 <strong>${inst.revives}</strong> 次</div>`
      : "";

    this.els.towerBuffListBody.innerHTML = summaryBar + listHtml + instNote;
    this.els.towerBuffListModal.classList.remove("hidden");
  },

  closeTowerBuffListModal() {
    if (this.els.towerBuffListModal) this.els.towerBuffListModal.classList.add("hidden");
  },

  showTowerResultModal(summary, handlers = {}) {
    if (!this.els.towerResultModal || !this.els.towerResultBody || !this.els.towerResultActions) return;
    const agg = window.SFTW.Tower ? window.SFTW.Tower.aggregateBuffs(summary.buffs || {}) : { totalBuffStacks: 0 };
    const squadNames = (summary.deployedIds || []).map(id => {
      const tpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[id];
      return tpl ? tpl.pilotName.split("・")[0] : id;
    }).join("、");

    if (this.els.towerResultBadge) {
      this.els.towerResultBadge.textContent = summary.isNewRecord ? "🏆 NEW RECORD !!" : "TRIAL TOWER CLEAR LOG";
    }
    if (this.els.towerResultTitle) {
      this.els.towerResultTitle.textContent = `🗼 試煉止步於第 ${summary.failedWave} 波（突破 ${summary.clearedWaves} 波）`;
    }

    this.els.towerResultBody.innerHTML = `
      <div class="tower-result-kpis">
        <div class="tower-kpi"><span>成功突破波數</span><strong>第 ${summary.clearedWaves} 波</strong></div>
        <div class="tower-kpi ${summary.isNewRecord ? "record" : ""}"><span>歷史最高紀錄</span><strong>第 ${summary.bestWave} 波${summary.isNewRecord ? " 🏆" : ""}</strong></div>
        <div class="tower-kpi"><span>累計擊破敵機</span><strong>${summary.totalKills} 機</strong></div>
        <div class="tower-kpi"><span>累積肉鴿 BUFF</span><strong>${agg.totalBuffStacks} 層</strong></div>
      </div>
      <div class="tower-entry-summary" style="margin-top:10px;">
        <div>👥 本輪 8 機出擊陣容：<strong>${squadNames || "—"}</strong></div>
        <div>⏱️ 本輪總作戰回合：<strong>${summary.totalTurns} 回合</strong> ｜ 🍲 即時補給：救急 ${summary.instantStats?.heals || 0} 次・復活 ${summary.instantStats?.revives || 0} 次</div>
      </div>
    `;

    this.els.towerResultActions.innerHTML = `
      <button type="button" class="big-btn primary" id="btn-tower-result-prep">🛠️ 返回試煉塔整備室再戰！</button>
      <button type="button" class="big-btn secondary" id="btn-tower-result-title">🏠 返回主標題畫面</button>
    `;
    const btnPrep = document.getElementById("btn-tower-result-prep");
    const btnTitle = document.getElementById("btn-tower-result-title");
    if (btnPrep && handlers.onRetryPrep) btnPrep.onclick = handlers.onRetryPrep;
    if (btnTitle && handlers.onBackTitle) btnTitle.onclick = handlers.onBackTitle;
    this.els.towerResultModal.classList.remove("hidden");
  },

  closeTowerResultModal() {
    if (this.els.towerResultModal) this.els.towerResultModal.classList.add("hidden");
  }
};
