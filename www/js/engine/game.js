/**
 * 核心回合制戰術狀態機（支援第 1 話＆第 2 話、地形點擊顯示、敵方移動格高亮、戰鬥結算確認視窗、整備與武器改造）
 */
window.SFTW = window.SFTW || {};

window.SFTW.Game = {
  state: null,
  sortieState: null,
  lastSortieSelection: null,
  intermissionState: {
    tab: "mechs",
    codexSubTab: "mechs",
    factorySubTab: "grades",
    selectedSkillPilotId: "redhood",
    selectedSkillSlotIdx: null,
    skillCategoryFilter: "all",
    selectedMechId: "redhood",
    selectedStageId: 1,
    detailOpen: false,
    detailId: null,
    sortKey: "default",
    sortDir: "desc",
    partSlotIdx: 0,
    partPage: 0,
    transferPartId: null
  },

  init() {
    window.SFTW.AudioAdapter.loadSettings();
    window.SFTW.Campaign.load();
    if (window.SFTW.Tower && window.SFTW.Tower.load) {
      window.SFTW.Tower.load();
    }
    this.intermissionState.selectedStageId = window.SFTW.Campaign.data.currentStageId || 1;
    window.SFTW.Renderer.init();
    this.bindGlobalButtons();
    window.SFTW.Renderer.syncAudioUI();
    window.SFTW.Renderer.updateContinueButton();
    this.prepareStage(window.SFTW.Stage1);

    // 瀏覽器自動解鎖音效：首次點擊標題畫面任何區域即啟動標題主題曲 BGM
    const unlockOnce = () => {
      window.SFTW.AudioAdapter.unlock();
      window.SFTW.Renderer.syncAudioUI();
      document.removeEventListener("pointerdown", unlockOnce);
    };
    document.addEventListener("pointerdown", unlockOnce);

    // v8.3 保留手動全螢幕切換鈕（手機預設採直版原生瀏覽，不再強制鎖定橫向或自動彈出全螢幕）
    this.setupMobileFullscreen();

    // 累計遊玩時間追蹤（每 10 秒累計、頁面可見時計時，每 30 秒自動寫入存檔供「60 分鐘成就」使用）
    if (!this._playtimeTimer) {
      let ticks = 0;
      this._playtimeTimer = setInterval(() => {
        if (document.visibilityState === "hidden") return;
        ticks += 1;
        if (window.SFTW.Campaign && window.SFTW.Campaign.addPlaySeconds) {
          window.SFTW.Campaign.addPlaySeconds(10, ticks % 3 === 0);
        }
      }, 10000);
    }
  },

  /**
   * v8.3 全螢幕手動切換鈕（電腦版與手機橫/直版皆可依需求自行點擊切換，不再強制鎖定橫向）
   */
  setupMobileFullscreen() {
    const btnHudFs = document.getElementById("btn-fullscreen");
    const isFullscreen = () =>
      !!(document.fullscreenElement || document.webkitFullscreenElement);

    const requestFs = () => {
      const el = document.documentElement;
      const fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (fn) {
        try {
          const p = fn.call(el);
          if (p && typeof p.catch === "function") p.catch(() => {});
        } catch (_) {}
      }
    };

    const exitFs = () => {
      const fn = document.exitFullscreen || document.webkitExitFullscreen;
      if (fn) {
        try {
          const p = fn.call(document);
          if (p && typeof p.catch === "function") p.catch(() => {});
        } catch (_) {}
      }
    };

    const syncFsUI = () => {
      const fs = isFullscreen();
      const supported = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
      if (btnHudFs) {
        if (!supported) {
          btnHudFs.classList.add("hidden");
        } else {
          btnHudFs.textContent = fs ? "🗗 退出" : "⛶ 全螢幕";
        }
      }
    };

    if (btnHudFs) {
      btnHudFs.addEventListener("click", () => {
        if (isFullscreen()) exitFs();
        else requestFs();
      });
    }

    document.addEventListener("fullscreenchange", syncFsUI);
    document.addEventListener("webkitfullscreenchange", syncFsUI);
    window.addEventListener("resize", syncFsUI);
    syncFsUI();
  },

  bindGlobalButtons() {
    const R = window.SFTW.Renderer;
    const A = window.SFTW.AudioAdapter;

    // 🚀 開始遊戲主入口（精簡標題按鈕！無存檔且無最高周目時直接開局；有紀錄時彈出比照試煉塔的三選一入口彈窗！）
    const startFreshNewGame = () => {
      window.SFTW.Campaign.resetNewGame();
      this.intermissionState.selectedStageId = 1;
      R.updateContinueButton();
      R.els.titleOverlay.classList.add("hidden");
      this.launchStage(1, false);
    };
    const continueExistingGame = () => {
      if (!window.SFTW.Campaign.hasSavedGame()) return;
      const info = window.SFTW.Campaign.getContinueSummary();
      R.els.titleOverlay.classList.add("hidden");
      this.intermissionState.selectedStageId = info.stageId || 1;
      if (info.scene === "intermission") {
        this.openIntermission("mechs", false);
      } else {
        const snap = window.SFTW.Campaign.getBattleSnapshot();
        if (snap) {
          this.resumeBattleFromSnapshot(snap);
        } else {
          const sid = info.stageId || 1;
          const savedUnits = window.SFTW.Campaign.getLastSortieUnits(sid);
          this.launchStage(sid, false, savedUnits);
        }
      }
    };
    const openHighestPlaythroughPicker = (snap = null) => {
      const targetSnap = snap || (window.SFTW.Campaign.getHighestPlaythroughSnapshot ? window.SFTW.Campaign.getHighestPlaythroughSnapshot() : null);
      if (!targetSnap) return;
      R.openNewGamePlusModal((selectedParts) => {
        const res = window.SFTW.Campaign.startFromHighestPlaythrough
          ? window.SFTW.Campaign.startFromHighestPlaythrough(selectedParts)
          : window.SFTW.Campaign.startNewGamePlus(selectedParts);
        if (!res) return;
        this.intermissionState.selectedStageId = 1;
        R.updateContinueButton();
        R.els.titleOverlay.classList.add("hidden");
        const carryPct = Math.round((res.carryRate || 0.2) * 100);
        R.showSaveToast(`🔄 第 ${res.playthroughCount} 周目啟動！已繼承 ${(res.carryGold || 0).toLocaleString()} G ＋ ${res.carryPP.toLocaleString()} PP（${carryPct}%）、保留工廠效果與本次所選零件！`);
        this.launchStage(1, false);
      }, targetSnap);
    };

    const btnStartGame = document.getElementById("btn-start-game");
    if (btnStartGame) {
      btnStartGame.addEventListener("click", () => {
        A.unlock();
        A.playClick();
        const hasSave = window.SFTW.Campaign.hasSavedGame && window.SFTW.Campaign.hasSavedGame();
        const highSnap = window.SFTW.Campaign.getHighestPlaythroughSnapshot && window.SFTW.Campaign.getHighestPlaythroughSnapshot();
        if (!hasSave && !highSnap) {
          startFreshNewGame();
          return;
        }
        R.openStartEntryModal({
          onContinue: () => {
            A.playClick();
            R.closeStartEntryModal();
            continueExistingGame();
          },
          onHighestPlaythrough: (snap) => {
            A.playClick();
            R.closeStartEntryModal();
            openHighestPlaythroughPicker(snap);
          },
          onRestart: () => {
            A.playClick();
            R.closeStartEntryModal();
            if (hasSave) {
              R.openNewGameConfirmModal(startFreshNewGame);
            } else {
              startFreshNewGame();
            }
          }
        });
      });
    }
    const btnCloseStartEntry = document.getElementById("btn-close-start-entry");
    if (btnCloseStartEntry) {
      btnCloseStartEntry.addEventListener("click", () => {
        A.playClick();
        R.closeStartEntryModal();
      });
    }

    // 相容舊版按鈕參考（若 DOM 存在仍可安全觸發）
    const btnNgPlus = document.getElementById("btn-start-ngplus");
    if (btnNgPlus) {
      btnNgPlus.addEventListener("click", () => {
        A.unlock();
        A.playClick();
        openHighestPlaythroughPicker();
      });
    }

    // 🗼 外婆的試煉塔（二周目通關解鎖・完全體無限波肉鴿模式）
    const btnOpenTower = document.getElementById("btn-open-tower");
    if (btnOpenTower) {
      btnOpenTower.addEventListener("click", () => {
        A.unlock();
        A.playClick();
        this.openTowerEntry(false);
      });
    }
    const btnDebugTower = document.getElementById("btn-debug-tower");
    if (btnDebugTower) {
      btnDebugTower.addEventListener("click", () => {
        if (window.SFTW.isTestToolEnabled && !window.SFTW.isTestToolEnabled("titleDebugPanel")) return;
        A.unlock();
        A.playClick();
        this.openTowerEntry(true);
      });
    }
    const btnTowerBuffs = document.getElementById("btn-tower-buffs");
    if (btnTowerBuffs) {
      btnTowerBuffs.addEventListener("click", () => {
        if (!this.state || !this.state.stage || !this.state.stage.isTowerStage) return;
        A.playClick();
        R.openTowerBuffListModal(this.state);
      });
    }
    const btnCloseTowerBuffList = document.getElementById("btn-close-tower-buff-list");
    if (btnCloseTowerBuffList) {
      btnCloseTowerBuffList.addEventListener("click", () => {
        A.playClick();
        R.closeTowerBuffListModal();
      });
    }
    const btnCloseTowerEntry = document.getElementById("btn-close-tower-entry");
    if (btnCloseTowerEntry) {
      btnCloseTowerEntry.addEventListener("click", () => {
        A.playClick();
        R.closeTowerEntryModal();
      });
    }
    const btnTowerPrepReset = document.getElementById("btn-intermission-tower-reset");
    if (btnTowerPrepReset) {
      btnTowerPrepReset.addEventListener("click", () => {
        if (!window.SFTW.Campaign.isInTowerMode || !window.SFTW.Campaign.isInTowerMode()) return;
        A.playClick();
        const fresh = window.SFTW.Tower.resetPrepSandbox();
        window.SFTW.Campaign.enterTowerSandbox(fresh);
        this.intermissionState.selectedMechId = "redhood";
        this.renderIntermissionView();
        R.showSaveToast("🔄 已重置試煉塔整備室（30,000 PP・24種零件×2・全改 BONUS 歸零重配）！");
      });
    }
    const btnTowerPrepExit = document.getElementById("btn-intermission-tower-exit");
    if (btnTowerPrepExit) {
      btnTowerPrepExit.addEventListener("click", () => {
        A.playClick();
        this.returnToTitleScreen();
      });
    }
    const btnBattleHome = document.getElementById("btn-battle-home");
    if (btnBattleHome) {
      btnBattleHome.addEventListener("click", () => {
        if (this.state && this.state.busy) return;
        A.playClick();
        this.returnToTitleScreen();
      });
    }

    // 繼續遊戲（舊版相容：已收斂至「🚀 開始遊戲」彈窗）
    const btnContinueLegacy = document.getElementById("btn-continue-game");
    if (btnContinueLegacy) {
      btnContinueLegacy.addEventListener("click", () => {
        if (!window.SFTW.Campaign.hasSavedGame()) return;
        A.unlock();
        A.playClick();
        continueExistingGame();
      });
    }

    // 標題畫面＆頂部 HUD：開啟設定與圖鑑視窗
    const openSettings = () => {
      A.unlock();
      A.playClick();
      R.openSettingsModal("audio");
    };
    document.getElementById("btn-open-settings-title").addEventListener("click", openSettings);
    const hudSettingsBtn = document.getElementById("btn-hud-settings");
    if (hudSettingsBtn) hudSettingsBtn.addEventListener("click", openSettings);

    document.getElementById("btn-close-settings").addEventListener("click", () => {
      A.playClick();
      R.closeSettingsModal();
    });

    // 標題右上角「i」按鈕＆頂部 HUD「i 說明」：開啟玩法說明視窗
    const openHowto = () => {
      A.unlock();
      A.playClick();
      R.openHowtoModal();
    };
    document.getElementById("btn-title-info").addEventListener("click", openHowto);
    const hudHowtoBtn = document.getElementById("btn-hud-howto");
    if (hudHowtoBtn) hudHowtoBtn.addEventListener("click", openHowto);

    document.getElementById("btn-close-howto").addEventListener("click", () => {
      A.playClick();
      R.closeHowtoModal();
    });

    // 設定視窗：BGM / SFX 開關、音量滑桿、背景音樂試聽、音效試聽
    document.getElementById("btn-toggle-bgm").addEventListener("click", () => {
      A.unlock();
      A.setBgmEnabled(!A.bgmEnabled);
      A.playClick();
      R.syncAudioUI();
    });

    document.getElementById("btn-toggle-sfx").addEventListener("click", () => {
      A.unlock();
      A.setSfxEnabled(!A.sfxEnabled);
      if (A.sfxEnabled) A.playClick();
      R.syncAudioUI();
    });

    document.getElementById("slider-bgm-vol").addEventListener("input", (e) => {
      A.unlock();
      A.setBgmVolume(Number(e.target.value) / 100);
      R.syncAudioUI();
    });

    document.getElementById("slider-sfx-vol").addEventListener("input", (e) => {
      A.unlock();
      A.setSfxVolume(Number(e.target.value) / 100);
      R.syncAudioUI();
    });

    document.getElementById("slider-sfx-vol").addEventListener("change", () => {
      A.playClick();
    });

    document.querySelectorAll("[data-bgm-preview]").forEach(btn => {
      btn.addEventListener("click", () => {
        A.unlock();
        const track = btn.dataset.bgmPreview;
        if (!A.bgmEnabled) A.setBgmEnabled(true);
        A.playBgm(track);
        R.syncAudioUI();
      });
    });

    document.querySelectorAll("[data-sfx-preview]").forEach(btn => {
      btn.addEventListener("click", () => {
        A.unlock();
        if (!A.sfxEnabled) A.setSfxEnabled(true);
        const kind = btn.dataset.sfxPreview;
        if (kind === "levelup") A.playLevelUp();
        else if (kind === "destroy") A.playDestroy();
        else if (kind === "upgrade") A.playUpgrade();
        else if (kind === "victory") A.playVictory();
        else A.playClick();
        R.syncAudioUI();
      });
    });

    // 測試跳關浮動視窗內的所有跳關／整備捷徑（含 11A–14A、11B–14B 與真結局第 26 話！）
    const jumpStageKeys = [2,3,4,5,6,7,8,9,10,"11A","12A","13A","14A","11B","12B","13B","14B",15,16,17,18,19,20,21,22,23,24,25,26];
    for (const sid of jumpStageKeys) {
      const jumpBtn = document.getElementById(`btn-start-stage${sid}`);
      if (jumpBtn) {
        jumpBtn.addEventListener("click", () => {
          A.unlock(); A.playClick();
          if (sid === 26 && window.SFTW.Campaign) {
            if (window.SFTW.Campaign.getPlaythroughCount() < 2) {
              window.SFTW.Campaign.setPlaythroughForTest(2);
            }
            window.SFTW.Campaign.unlockGrandmaAtMaxForStage26();
          }
          R.els.titleOverlay.classList.add("hidden");
          this.launchStage(sid, false);
        });
      }
    }

    // 測試工具：1 / 2 / 3 周目快速切換（受 testTools.js 集中開關控制）
    for (const ptNum of [1, 2, 3]) {
      const ptBtn = document.getElementById(`btn-debug-pt-${ptNum}`);
      if (ptBtn) {
        ptBtn.addEventListener("click", () => {
          if (window.SFTW.isTestToolEnabled && !window.SFTW.isTestToolEnabled("titleDebugPanel")) return;
          A.unlock(); A.playClick();
          window.SFTW.Campaign.setPlaythroughForTest(ptNum);
          R.updateContinueButton();
          R.renderTitleFlowchartPreview();
          const descMap = {
            1: "第 1 周目（10改上限／自由路線）",
            2: "第 2 周目（15改神匠／強制走另一路線／第26話真結局）",
            3: "第 3 周目（15改神匠／第8話外婆固定加入／第25話複製體外婆）"
          };
          R.showSaveToast(`🧪 已切換測試周目：${descMap[ptNum]}`);
        });
      }
    }

    // 標題畫面「🗺️ 路線分支流程圖」按鈕＆預覽橫幅點擊開啟（純檢視路線與劇情大綱，不提供跳關避免主線與存檔混亂）
    const openFlowchart = () => {
      A.unlock(); A.playClick();
      R.openFlowchartModal();
    };
    const btnOpenFlowchartTitle = document.getElementById("btn-open-flowchart-title");
    if (btnOpenFlowchartTitle) btnOpenFlowchartTitle.addEventListener("click", openFlowchart);
    const titleFlowchartBanner = document.getElementById("title-flowchart-preview");
    if (titleFlowchartBanner) titleFlowchartBanner.addEventListener("click", openFlowchart);
    const btnCloseFlowchart = document.getElementById("btn-close-flowchart");
    if (btnCloseFlowchart) {
      btnCloseFlowchart.addEventListener("click", () => {
        A.playClick();
        R.closeFlowchartModal();
      });
    }

    // 標題畫面「🏆 成就系統」按鈕
    const btnOpenAchTitle = document.getElementById("btn-open-achievements-title");
    if (btnOpenAchTitle) {
      btnOpenAchTitle.addEventListener("click", () => {
        A.unlock(); A.playClick();
        R.openAchievementsModal();
      });
    }
    const btnCloseAch = document.getElementById("btn-close-achievements");
    if (btnCloseAch) {
      btnCloseAch.addEventListener("click", () => {
        A.playClick();
        R.closeAchievementsModal();
      });
    }

    // 渲染標題畫面內嵌的 SRW 風格關卡路線分支預覽圖！
    R.renderTitleFlowchartPreview();

    const closeFullBonusBtn = document.getElementById("btn-close-full-bonus");
    if (closeFullBonusBtn) {
      closeFullBonusBtn.addEventListener("click", () => {
        A.playClick();
        R.closeFullBonusModal();
      });
    }

    document.getElementById("btn-start-skip").addEventListener("click", () => {
      A.unlock(); A.playClick();
      window.SFTW.Campaign.resetNewGame();
      this.intermissionState.selectedStageId = 1;
      R.updateContinueButton();
      R.els.titleOverlay.classList.add("hidden");
      this.launchStage(1, true);
    });

    document.getElementById("btn-open-intermission-title").addEventListener("click", () => {
      A.unlock(); A.playClick();
      R.els.titleOverlay.classList.add("hidden");
      this.openIntermission("mechs");
    });

    document.getElementById("btn-end-turn").addEventListener("click", () => {
      if (!this.state || this.state.busy || this.state.phase !== "player") return;
      A.playClick();
      this.endPlayerPhase();
    });

    const btnSaveBattle = document.getElementById("btn-save-battle");
    if (btnSaveBattle) {
      btnSaveBattle.addEventListener("click", () => {
        if (!this.state || this.state.ended || this.state.busy || this.state.phase !== "player") {
          R.showSaveToast("⚠️ 請於我方行動階段（無演出時）再進行儲存！");
          return;
        }
        // 若正處於尚未提交的移動預覽，先還原原位再存檔以維持狀態乾淨
        const activeUnit = this.getSelectedUnit();
        if (activeUnit && activeUnit.hasMoved && !activeUnit.hasActed && this.state.moveBackup) {
          this.undoMove(activeUnit);
          this.clearSelection();
        }
        A.playClick();
        if (this.state.stage && this.state.stage.isTowerStage) {
          this.saveTowerProgress("manual");
          const msg = `💾 已儲存試煉塔進度：第 ${this.state.towerWave || 1} 波・第 ${this.state.towerWaveTurn || 1} 回合`;
          R.addLog(`${msg}！（獨立存檔，絕不影響主線進度）`, true);
          R.showSaveToast(msg);
          return;
        }
        const ok = window.SFTW.Campaign.saveBattleSnapshot(this.state, "manual");
        if (ok) {
          R.updateContinueButton();
          const msg = `💾 已儲存進度：第 ${this.state.stage.id} 話・第 ${this.state.turn} 回合`;
          R.addLog(`${msg}！（重開選「繼續遊戲」即可原位還原）`, true);
          R.showSaveToast(msg);
        }
      });
    }

    document.getElementById("btn-restart").addEventListener("click", () => {
      A.playClick();
      R.els.resultModal.classList.add("hidden");
      R.closeInspectModal();
      R.closeForecastModal();
      if (R.els.combatOverlay) R.els.combatOverlay.classList.add("hidden");
      if (R.els.dialogueOverlay) R.els.dialogueOverlay.classList.add("hidden");
      const wasTower = !!(this.state && this.state.stage && this.state.stage.isTowerStage);
      if (wasTower) {
        if (this.state && !this.state.ended && this.state.phase === "player" && !this.state.busy) {
          this.saveTowerProgress("auto_exit_to_prep");
        }
        if (this.state) {
          this.state.ended = true;
          this.state.busy = false;
        }
        this.enterTowerPrep();
        R.showSaveToast("🗼 已返回試煉塔專屬整備室（目前波次進度已保留，回標題可續戰）");
        return;
      }
      const curId = this.state ? this.state.stage.id : (window.SFTW.Campaign.data.currentStageId || 1);
      if (this.state) {
        this.state.ended = true;
        this.state.busy = false;
      }
      this.intermissionState.selectedStageId = curId;
      this.openIntermission("mechs");
    });

    document.getElementById("btn-result-intermission").addEventListener("click", () => {
      A.playClick();
      R.els.resultModal.classList.add("hidden");
      this.intermissionState.selectedStageId = window.SFTW.Campaign.data.currentStageId || 1;
      this.openIntermission("upgrade");
    });

    document.getElementById("btn-result-replay").addEventListener("click", () => {
      A.playClick();
      R.els.resultModal.classList.add("hidden");
      const curId = this.state ? this.state.stage.id : 1;
      const prevPick = (this.lastSortieSelection && this.lastSortieSelection.stageId === curId)
        ? this.lastSortieSelection.selectedRosterIds
        : null;
      this.launchStage(curId, false, prevPick);
    });

    // 整備階段分頁、關卡切換、測試加金幣與出擊按鈕
    document.querySelectorAll(".intermission-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        A.playClick();
        this.intermissionState.tab = tab.dataset.tab;
        this.intermissionState.detailOpen = false;
        this.intermissionState.sortKey = "default";
        this.intermissionState.sortDir = "desc";
        this.renderIntermissionView();
      });
    });

    document.querySelectorAll(".stage-pick-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        A.playClick();
        this.intermissionState.selectedStageId = window.SFTW.normalizeStageId(btn.dataset.stage || 1);
        this.renderIntermissionView();
      });
    });

    document.getElementById("btn-intermission-add-gold").addEventListener("click", () => {
      if (window.SFTW.isTestToolEnabled && !window.SFTW.isTestToolEnabled("intermissionGoldBtn")) return;
      A.playCoin();
      window.SFTW.Campaign.addGold(50000);
      this.renderIntermissionView();
      if (this.state) this.refreshUI();
    });

    const btnAddPp = document.getElementById("btn-intermission-add-pp");
    if (btnAddPp) {
      btnAddPp.addEventListener("click", () => {
        if (window.SFTW.isTestToolEnabled && !window.SFTW.isTestToolEnabled("intermissionPpBtn")) return;
        A.playCoin();
        window.SFTW.Campaign.addPP(2000);
        this.renderIntermissionView();
        if (this.state) this.refreshUI();
      });
    }

    const btnIntermissionSave = document.getElementById("btn-intermission-save");
    if (btnIntermissionSave) {
      btnIntermissionSave.addEventListener("click", () => {
        A.playClick();
        if (window.SFTW.Campaign.isInTowerMode && window.SFTW.Campaign.isInTowerMode()) {
          window.SFTW.Tower.save();
          R.showSaveToast("💾 已儲存試煉塔整備配置（獨立存檔，不影響主線進度）");
          return;
        }
        window.SFTW.Campaign.clearBattleSnapshot();
        window.SFTW.Campaign.recordLastPlayed(this.intermissionState.selectedStageId || 1, "intermission");
        R.updateContinueButton();
        R.showSaveToast(`💾 已儲存格納室進度（第 ${this.intermissionState.selectedStageId || 1} 話待命）`);
      });
    }

    document.getElementById("btn-intermission-sortie").addEventListener("click", () => {
      A.playClick();
      this.intermissionState.detailOpen = false;
      R.closeIntermissionDetailModal();
      if (window.SFTW.Campaign.isInTowerMode && window.SFTW.Campaign.isInTowerMode()) {
        this.openTowerSortiePicker();
        return;
      }
      const targetId = this.intermissionState.selectedStageId || 1;
      this.openSortiePicker(targetId, false);
    });

    // 出擊機體編成彈窗按鈕
    const closeSortie = () => {
      A.playClick();
      R.closeSortieModal();
      this.sortieState = null;
    };
    const btnCloseSortie = document.getElementById("btn-close-sortie");
    if (btnCloseSortie) btnCloseSortie.addEventListener("click", closeSortie);
    const btnSortieCancel = document.getElementById("btn-sortie-cancel");
    if (btnSortieCancel) btnSortieCancel.addEventListener("click", closeSortie);

    const btnSortieConfirm = document.getElementById("btn-sortie-confirm");
    if (btnSortieConfirm) {
      btnSortieConfirm.addEventListener("click", () => {
        if (!this.sortieState) return;
        const { stageId, skipPrologue, selectedSet, isTower } = this.sortieState;
        if (selectedSet.size === 0) return;
        A.playClick();
        const chosen = Array.from(selectedSet);
        R.closeSortieModal();
        R.els.intermissionOverlay.classList.add("hidden");
        this.sortieState = null;
        if (isTower) {
          this.startNewTowerRun(chosen);
          return;
        }
        this.launchStage(stageId, skipPrologue, chosen);
      });
    }

    document.getElementById("btn-sound").addEventListener("click", () => {
      A.unlock();
      A.enabled = !A.enabled;
      if (A.enabled) A.playClick();
      R.syncAudioUI();
    });

    document.getElementById("btn-close-inspect").addEventListener("click", () => {
      A.playClick();
      R.closeInspectModal();
    });

    document.getElementById("btn-close-forecast").addEventListener("click", () => {
      A.playClick();
      R.closeForecastModal();
      if (this._pendingDefenseResolve) {
        const res = this._pendingDefenseResolve;
        this._pendingDefenseResolve = null;
        res({ mode: "guard", counterWeapon: null });
      }
    });
  },

  /**
   * 開啟出擊機體編成選單：
   * - 第 1～2 話教學關跳過
   * - 本關「新加入／現場參戰機體（stageGuestUnits）」不放進格納庫出擊選單，開戰後自動登場、過關才正式入庫
   * - 強制出擊機體固定排在最前面；其餘機體預設皆為未選取，由玩家每關自行挑選
   * - 上限人數絕不超過目前可用格納庫機體數
   */
  openSortiePicker(stageId, skipPrologue = false) {
    const stage = window.SFTW.getStage(stageId);
    const R = window.SFTW.Renderer;

    const guestSet = new Set(stage.stageGuestUnits || []);

    // 若進入第 26 話真結局，確保外婆機以 Lv.30 滿改狀態解鎖就緒！
    if (stage.id === 26 && window.SFTW.Campaign && window.SFTW.Campaign.unlockGrandmaAtMaxForStage26) {
      if (!(window.SFTW.Campaign.data.roster || []).includes("grandma_ally")) {
        window.SFTW.Campaign.unlockGrandmaAtMaxForStage26();
      }
    }
    // 三周目以上（已破真結局）從第 8 話起外婆固定常駐解鎖
    if (window.SFTW.Campaign && window.SFTW.Campaign.getPlaythroughCount && window.SFTW.Campaign.getPlaythroughCount() >= 3 && window.SFTW.Campaign.data && window.SFTW.Campaign.data.grandmaAllyUnlocked) {
      const ord = window.SFTW.getStageOrderNum ? window.SFTW.getStageOrderNum(stage.id) : 1;
      if (ord >= 8) window.SFTW.Campaign.unlockUnit("grandma_ally");
    }

    // 僅確保「前置既有機體」與「格納庫內強制出擊角色」已解鎖，絕不提前把本關新角色放進格納庫！
    if (Array.isArray(stage.unlockOnStart)) {
      for (const uid of stage.unlockOnStart) {
        if (!guestSet.has(uid)) window.SFTW.Campaign.unlockUnit(uid);
      }
    }
    if (Array.isArray(stage.forcedUnits)) {
      for (const uid of stage.forcedUnits) {
        if (!guestSet.has(uid)) window.SFTW.Campaign.unlockUnit(uid);
      }
    }

    // 排除本關現場參戰的新加入機體、另一條分支出勤中隊友，以及雙核變形機副形態（如妹妹 gretel，由哥哥 hansel 代表出擊！）
    const awaySet = window.SFTW.Campaign.getAwayRouteUnits ? window.SFTW.Campaign.getAwayRouteUnits(stage.id) : new Set();
    const rawRoster = (window.SFTW.Campaign.data.roster || []).filter(uid => {
      if (guestSet.has(uid)) return false;
      if (awaySet.has(uid)) return false;
      const tpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[uid];
      if (tpl && tpl.hideInSortie) return false;
      return true;
    });
    const forcedOrder = (stage.forcedUnits || []).filter(uid => rawRoster.includes(uid));
    const forcedSet = new Set(forcedOrder);
    const optionalUnits = rawRoster.filter(uid => !forcedSet.has(uid));
    const rosterIds = forcedOrder.concat(optionalUnits);

    if (stage.skipSortiePicker || rosterIds.length <= 1) {
      R.els.intermissionOverlay.classList.add("hidden");
      this.launchStage(stage.id, skipPrologue, null);
      return;
    }

    const effectiveMaxDeploy = Math.max(
      forcedOrder.length,
      Math.min(stage.maxDeploy || rosterIds.length, rosterIds.length)
    );

    // 預設僅鎖定強制出擊機體，拿掉自動全選，其餘機體皆由玩家每關手動勾選！
    const selectedSet = new Set(forcedOrder);

    this.sortieState = {
      stageId: stage.id,
      skipPrologue,
      rosterIds,
      selectedSet,
      effectiveMaxDeploy
    };
    this.refreshSortieModal();
  },

  refreshSortieModal() {
    if (!this.sortieState) return;
    const stage = this.sortieState.isTower
      ? this.sortieState.towerStageMeta
      : window.SFTW.getStage(this.sortieState.stageId);
    window.SFTW.Renderer.renderSortieModal(
      stage,
      this.sortieState.rosterIds,
      this.sortieState.selectedSet,
      (uid) => this.toggleSortieUnit(uid),
      this.sortieState.effectiveMaxDeploy
    );
  },

  toggleSortieUnit(uid) {
    if (!this.sortieState) return;
    const stage = this.sortieState.isTower
      ? this.sortieState.towerStageMeta
      : window.SFTW.getStage(this.sortieState.stageId);
    const forced = new Set(stage.forcedUnits || []);
    const maxDeploy = this.sortieState.effectiveMaxDeploy || Math.min(stage.maxDeploy || 6, this.sortieState.rosterIds.length);
    const sel = this.sortieState.selectedSet;

    if (forced.has(uid)) {
      window.SFTW.AudioAdapter.playClick();
      return;
    }
    if (sel.has(uid)) {
      sel.delete(uid);
    } else if (sel.size < maxDeploy) {
      sel.add(uid);
    }
    window.SFTW.AudioAdapter.playClick();
    this.refreshSortieModal();
  },

  getBattleBgmTrack(stageObj = null) {
    const st = stageObj || (this.state && this.state.stage);
    if (st && st.isTowerStage) return "boss";
    const num = st && window.SFTW.getStageOrderNum ? window.SFTW.getStageOrderNum(st.id) : 1;
    return num >= 21 ? "boss" : "battle";
  },

  launchStage(stageId, skipPrologue, selectedRosterIds = null) {
    const stage = window.SFTW.getStage(stageId);
    const guestSet = new Set(stage.stageGuestUnits || []);
    if (stage.id === 26 && window.SFTW.Campaign && window.SFTW.Campaign.unlockGrandmaAtMaxForStage26) {
      if (!(window.SFTW.Campaign.data.roster || []).includes("grandma_ally")) {
        window.SFTW.Campaign.unlockGrandmaAtMaxForStage26();
      }
    }
    // 僅登錄前置既有機體與格納庫強制角色；本關新加入機體維持在過關後才入庫
    if (Array.isArray(stage.unlockOnStart)) {
      for (const uid of stage.unlockOnStart) {
        if (!guestSet.has(uid)) window.SFTW.Campaign.unlockUnit(uid);
      }
    }
    if (Array.isArray(stage.forcedUnits)) {
      for (const uid of stage.forcedUnits) {
        if (!guestSet.has(uid)) window.SFTW.Campaign.unlockUnit(uid);
      }
    }
    this.lastSortieSelection = selectedRosterIds
      ? { stageId: stage.id, selectedRosterIds: selectedRosterIds.slice() }
      : null;
    if (Array.isArray(selectedRosterIds) && selectedRosterIds.length > 0) {
      window.SFTW.Campaign.setLastSortieSelection(stage.id, selectedRosterIds);
    } else if (stage.skipSortiePicker) {
      window.SFTW.Campaign.setLastSortieSelection(stage.id, null);
    }

    window.SFTW.Campaign.recordLastPlayed(stage.id, "stage");
    window.SFTW.AudioAdapter.playBgm(this.getBattleBgmTrack(stage));
    window.SFTW.Renderer.syncAudioUI();
    this.prepareStage(stage, selectedRosterIds);
    // 選完角色出戰時自動儲存一筆開戰快照！
    window.SFTW.Campaign.saveBattleSnapshot(this.state, "auto_sortie");
    window.SFTW.Renderer.updateContinueButton();
    window.SFTW.Renderer.showSaveToast(`💾 已自動存檔：第 ${stage.id} 話出擊陣容`);
    this.startStage(skipPrologue);
  },

  /**
   * 從戰場存檔快照直接還原至存檔當下的精準戰場狀態（免重看序章、原位還原血量／SP／已行動與事件進度！）
   */
  resumeBattleFromSnapshot(snap) {
    const stage = window.SFTW.getStage(snap.stageId);
    const R = window.SFTW.Renderer;
    const units = JSON.parse(JSON.stringify(snap.units || [])).map(u => {
      u.justSpawned = false;
      return u;
    });

    this.state = {
      stage,
      units,
      turn: snap.turn || 1,
      phase: "player",
      mode: "idle",
      selectedUnitId: null,
      selectedTile: null,
      selectedWeapon: null,
      moveBackup: null,
      highlights: { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] },
      triggeredReinforcements: new Set(snap.triggeredReinforcements || []),
      triggeredDefeatDialogues: new Set(snap.triggeredDefeatDialogues || []),
      triggeredPersuasions: new Set(snap.triggeredPersuasions || []),
      triggeredBattleDialogues: new Set(snap.triggeredBattleDialogues || []),
      triggeredScriptedEvents: new Set(snap.triggeredScriptedEvents || []),
      defeatedEnemies: snap.defeatedEnemies || 0,
      stageGoldEarned: snap.stageGoldEarned || 0,
      stageDamageDealt: snap.stageDamageDealt || 0,
      stagePpEarned: snap.stagePpEarned || 0,
      stageDroppedParts: JSON.parse(JSON.stringify(snap.stageDroppedParts || [])),
      deployedTemplateIds: new Set(
        Array.isArray(snap.deployedTemplateIds) && snap.deployedTemplateIds.length > 0
          ? snap.deployedTemplateIds
          : units.filter(u => u.faction === "player").map(u => u.templateId)
      ),
      destroyedAllies: JSON.parse(JSON.stringify(snap.destroyedAllies || [])),
      dynamicObjectiveText: snap.dynamicObjectiveText || null,
      busy: false,
      ended: false
    };

    window.SFTW.AudioAdapter.playBgm(this.getBattleBgmTrack(stage));
    R.syncAudioUI();
    R.clearLog();
    R.renderScriptViewer(stage, async (lines) => {
      if (!this.state || this.state.busy) return;
      this.state.busy = true;
      await R.playDialogue(lines);
      this.state.busy = false;
    });

    R.addLog(`📂 已讀取戰場存檔：【${stage.title}】第 ${this.state.turn} 回合繼續作戰！`, true);
    R.showSaveToast(`📂 已還原進度：第 ${stage.id} 話・第 ${this.state.turn} 回合`);

    const readyAlly = this.state.units.find(u => u.faction === "player" && u.hp > 0 && !u.hasActed);
    if (readyAlly) {
      this.selectUnit(readyAlly);
    } else {
      this.refreshUI();
      R.renderCommands("行動指令", []);
    }
  },

  prepareStage(stage, selectedRosterIds = null) {
    const roster = window.SFTW.Campaign ? window.SFTW.Campaign.data.roster : [];
    const Grid = window.SFTW.Grid;
    const isEnemyDef = (u) => {
      if (u.overrides && u.overrides.faction === "enemy") return true;
      if (u.overrides && u.overrides.faction === "player") return false;
      const tpl = window.SFTW.UnitTemplates[u.templateId];
      return tpl ? tpl.faction === "enemy" : false;
    };

    let units = [];
    if (Array.isArray(selectedRosterIds) && selectedRosterIds.length > 0) {
      const stagePlayerDefs = new Map();
      const enemyDefs = [];
      for (const u of stage.initialUnits) {
        if (isEnemyDef(u)) {
          enemyDefs.push(u);
        } else if (!stagePlayerDefs.has(u.templateId)) {
          stagePlayerDefs.set(u.templateId, u);
        }
      }

      // 合併玩家自選的格納庫機體＋本關劇情現場參戰的新加入機體（stageGuestUnits）
      const deployIds = selectedRosterIds.slice();
      for (const gid of (stage.stageGuestUnits || [])) {
        if (!deployIds.includes(gid)) deployIds.push(gid);
      }

      // 先建立全部敵軍單位（確保尋找備用空位時不會與敵機重疊）
      const enemyUnits = enemyDefs.map(u => {
        if (window.SFTW.Campaign) {
          window.SFTW.Campaign.discoverUnit((u.overrides && (u.overrides.codexId || u.overrides.forceTemplateKey)) || u.templateId);
        }
        return window.SFTW.createUnitInstance(u.id, u.templateId, u.x, u.y, u.customName, { ...(u.overrides || {}), _stageId: stage.id });
      });

      const playerUnits = [];
      const occupiedSoFar = () => playerUnits.concat(enemyUnits);
      const spawnSlots = Array.isArray(stage.allySpawnSlots) ? stage.allySpawnSlots : [];
      let slotCursor = 0;

      // 兩段式生成：先放置原關卡已有指定座標的劇情／既定機體（保留精準 ID 與站位）
      const extraChosen = [];
      for (const uid of deployIds) {
        const def = stagePlayerDefs.get(uid);
        if (def) {
          const ov = { ...((stage.unitOverrides && stage.unitOverrides[uid]) || {}), ...(def.overrides || {}), _stageId: stage.id };
          if (window.SFTW.Campaign) {
            window.SFTW.Campaign.discoverUnit(ov.codexId || ov.forceTemplateKey || def.templateId);
          }
          playerUnits.push(window.SFTW.createUnitInstance(def.id, def.templateId, def.x, def.y, def.customName, ov));
        } else {
          extraChosen.push(uid);
        }
      }

      // 再放置玩家從編成畫面額外挑選的隊友至 allySpawnSlots（或鄰近空地）
      for (const uid of extraChosen) {
        let chosenPos = null;
        while (slotCursor < spawnSlots.length) {
          const cand = spawnSlots[slotCursor++];
          const t = Grid.getTerrain(stage, cand.x, cand.y);
          if (t && t.passable && !Grid.getUnitAt(occupiedSoFar(), cand.x, cand.y)) {
            chosenPos = { x: cand.x, y: cand.y };
            break;
          }
        }
        if (!chosenPos) {
          const anchor = playerUnits[0] || { x: 2, y: Math.floor((stage.rows || 15) / 2) };
          chosenPos = Grid.findNearestOpenTile(stage, occupiedSoFar(), anchor.x, anchor.y);
        }
        const ov = (stage.unitOverrides && stage.unitOverrides[uid]) ? { ...stage.unitOverrides[uid], _stageId: stage.id } : { _stageId: stage.id };
        const customId = ov.id || `u${stage.id}_pick_${uid}`;
        if (ov.id) delete ov.id;
        if (window.SFTW.Campaign) {
          window.SFTW.Campaign.discoverUnit(ov.forceTemplateKey || uid);
        }
        playerUnits.push(window.SFTW.createUnitInstance(customId, uid, chosenPos.x, chosenPos.y, null, ov));
      }

      units = playerUnits.concat(enemyUnits);
    } else {
      units = stage.initialUnits
        .filter(u => !u.requireUnlocked || roster.includes(u.requireUnlocked))
        .map(u => {
          if (window.SFTW.Campaign) {
            window.SFTW.Campaign.discoverUnit((u.overrides && (u.overrides.codexId || u.overrides.forceTemplateKey)) || u.templateId);
          }
          return window.SFTW.createUnitInstance(u.id, u.templateId, u.x, u.y, u.customName, { ...(u.overrides || {}), _stageId: stage.id });
        });
    }

    // 多周目劇情特化：
    // 1) 三周目以上且已通關真結局 → 第 8 話外婆固定親臨登場並永久加入格納庫！
    // 2) 三周目以上且已通關真結局 → 第 25 話敵方外婆改為「寒冬幻火複製體」，避免兩個真外婆同台互打！
    const campRef = window.SFTW.Campaign;
    const isThirdPlusGrandma = !!(
      campRef &&
      campRef.getPlaythroughCount &&
      campRef.getPlaythroughCount() >= 3 &&
      campRef.data &&
      campRef.data.grandmaAllyUnlocked
    );
    if (stage.id === 8 && isThirdPlusGrandma) {
      campRef.unlockUnit("grandma_ally");
      const hasGrandma = units.some(u => u.faction === "player" && u.templateId === "grandma_ally");
      if (!hasGrandma) {
        const anchor = units.find(u => u.faction === "player" && u.templateId === "redhood") || { x: 2, y: 10 };
        const gPos = Grid.findNearestOpenTile(stage, units, Math.max(0, anchor.x - 1), anchor.y);
        campRef.discoverUnit("grandma_ally");
        const gUnit = window.SFTW.createUnitInstance("u8_grandma_3rd", "grandma_ally", gPos.x, gPos.y, null, { _stageId: stage.id });
        units.unshift(gUnit);
      }
    }
    if (stage.id === 25 && isThirdPlusGrandma) {
      for (const u of units) {
        if (u.faction === "enemy" && (u.id === "u25_boss_grandma_p1" || u.templateId === "grandma_boss")) {
          u.pilotName = "神秘老奶奶（寒冬幻火複製體）";
          u.mechName = "外婆廚皇機・幻火複製型";
        }
      }
    }

    this.state = {
      stage,
      units,
      turn: 1,
      phase: "player",
      mode: "idle",
      selectedUnitId: null,
      selectedTile: null,
      selectedWeapon: null,
      moveBackup: null,
      highlights: { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] },
      triggeredReinforcements: new Set(),
      triggeredDefeatDialogues: new Set(),
      triggeredPersuasions: new Set(),
      triggeredBattleDialogues: new Set(),
      triggeredScriptedEvents: new Set(),
      defeatedEnemies: 0,
      stageGoldEarned: 0,
      stageDamageDealt: 0,
      stagePpEarned: 0,
      stageDroppedParts: [],
      deployedTemplateIds: new Set(units.filter(u => u.faction === "player").map(u => u.templateId)),
      destroyedAllies: [],
      dynamicObjectiveText: null,
      busy: false,
      ended: false
    };

    window.SFTW.Renderer.clearLog();
    window.SFTW.Renderer.renderCommands("行動指令", []);
    window.SFTW.Renderer.renderScriptViewer(stage, async (lines) => {
      if (!this.state || this.state.busy) return;
      this.state.busy = true;
      await window.SFTW.Renderer.playDialogue(lines);
      this.state.busy = false;
    });
    this.refreshUI();
  },

  async startStage(skipPrologue) {
    const R = window.SFTW.Renderer;
    const camp = window.SFTW.Campaign;
    const isThirdPlusGrandma = !!(
      camp &&
      camp.getPlaythroughCount &&
      camp.getPlaythroughCount() >= 3 &&
      camp.data &&
      camp.data.grandmaAllyUnlocked
    );
    this.state.busy = true;
    this.refreshUI();

    if (!skipPrologue) {
      if (this.state.stage.id === 25 && isThirdPlusGrandma && this.state.stage.thirdRunClonePrologue) {
        await R.playDialogue(this.state.stage.thirdRunClonePrologue);
      } else {
        await R.playDialogue(this.state.stage.prologueDialogue);
      }
      if (this.state.stage.id === 8 && isThirdPlusGrandma && this.state.stage.thirdRunGrandmaDialogue) {
        await R.playDialogue(this.state.stage.thirdRunGrandmaDialogue);
        R.addLog("👑 【三周目專屬】外婆・格林老奶奶於第 8 話親臨戰場並永久加入隊伍！", true);
      }
    }

    R.addLog(`【${this.state.stage.title}】作戰開始！`, true);
    await R.showPhaseBanner(this.state.turn, "player");

    // 👑 開場 ACE 王牌效果觸發（例：愛麗絲【量子茶會】首回合自動附加【⚡ 加速】！）
    for (const u of this.state.units) {
      if (u.faction !== "player" || u.hp <= 0) continue;
      const ace = window.SFTW.getActiveAceBonus ? window.SFTW.getActiveAceBonus(u) : null;
      if (ace && ace.effects && ace.effects.startWithAccel) {
        u.buffs = u.buffs || {};
        u.buffs.accel = true;
        R.addLog(`👑 【${u.pilotName}】王牌能力《${ace.name}》發動！首回合自動附加【⚡ 加速（移動 +2）】！`, true);
      }
    }
    // 🏭 工廠 GRADE 4C：每關第 1 回合我方全體移動 +1
    if (window.SFTW.Campaign && window.SFTW.Campaign.hasFactoryOption && window.SFTW.Campaign.hasFactoryOption(4, "C")) {
      R.addLog("🏭 工廠 GRADE 4-C【全軍緊急出擊】發動！第 1 回合我方全體移動力 +1！", true);
    }

    this.state.busy = false;
    const hero = this.state.units.find(u => u.faction === "player" && u.hp > 0);
    if (hero) {
      this.selectUnit(hero);
    } else {
      this.refreshUI();
    }
  },

  getSelectedUnit() {
    if (!this.state || !this.state.selectedUnitId) return null;
    return this.state.units.find(u => u.id === this.state.selectedUnitId && u.hp > 0) || null;
  },

  clearSelection() {
    this.state.selectedUnitId = null;
    this.state.selectedTile = null;
    this.state.selectedWeapon = null;
    this.state.moveBackup = null;
    this.state.mode = "idle";
    this.state.highlights = { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] };
    this.refreshUI();
    window.SFTW.Renderer.renderCommands("行動指令", []);
  },

  refreshUI() {
    const R = window.SFTW.Renderer;
    R.renderHud(this.state);
    R.renderBoard(this.state, (x, y) => this.onTileClick(x, y));
    R.renderSummary(this.state);
    R.renderRivalHintFloat(this.state);
  },

  /**
   * 棋盤格子點擊事件總入口（支援點選機體，也支援點選空地查看地形加成！）
   */
  onTileClick(x, y) {
    if (!this.state || this.state.busy || this.state.ended || this.state.phase !== "player") return;

    const Grid = window.SFTW.Grid;
    const Audio = window.SFTW.AudioAdapter;
    const clickedUnit = Grid.getUnitAt(this.state.units, x, y);
    const activeUnit = this.getSelectedUnit();

    // 1. 正在選擇「移動」落點
    if (this.state.mode === "moving" && activeUnit) {
      const canLand = this.state.highlights.move.some(t => t.x === x && t.y === y);
      if (canLand) {
        this.executeMove(activeUnit, x, y);
        return;
      }
      Audio.playClick();
      this.openUnitMenu(activeUnit);
      return;
    }

    // 2. 正在選擇「攻擊目標」
    if (this.state.mode === "chooseTarget" && activeUnit && this.state.selectedWeapon) {
      const isValidTarget = this.state.highlights.targets.some(t => t.x === x && t.y === y);
      if (isValidTarget && clickedUnit) {
        Audio.playClick();
        this.openPlayerAttackForecast(activeUnit, clickedUnit, this.state.selectedWeapon);
        return;
      }
      Audio.playClick();
      this.openUnitMenu(activeUnit);
      return;
    }

    // 2.5 正在選擇「🔧 修理目標」（皮諾丘輔助修理機）
    if (this.state.mode === "chooseRepair" && activeUnit) {
      const isValidRepair = (this.state.highlights.repair || []).some(t => t.x === x && t.y === y);
      if (isValidRepair && clickedUnit && clickedUnit.faction === "player") {
        this.executeRepair(activeUnit, clickedUnit);
        return;
      }
      Audio.playClick();
      this.openUnitMenu(activeUnit);
      return;
    }

    // 2.5 正在選擇「指定友軍精神力（如：✨ 祝福）」目標
    if (this.state.mode === "chooseSpiritTarget" && activeUnit && this.state.selectedSpiritId) {
      const isValidTarget = (this.state.highlights.repair || []).some(t => t.x === x && t.y === y);
      if (isValidTarget && clickedUnit && clickedUnit.faction === "player") {
        this.executeTargetedSpirit(activeUnit, this.state.selectedSpiritId, clickedUnit);
        return;
      }
      Audio.playClick();
      this.state.selectedSpiritId = null;
      this.state.highlights = { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] };
      this.refreshUI();
      this.openSpiritMenu(activeUnit);
      return;
    }

    // 3. 若有未提交的移動先還原
    if (activeUnit && activeUnit.hasMoved && !activeUnit.hasActed && this.state.moveBackup) {
      if (!clickedUnit || clickedUnit.id !== activeUnit.id) {
        this.undoMove(activeUnit);
      }
    }

    if (clickedUnit) {
      Audio.playClick();
      this.selectUnit(clickedUnit);
    } else {
      // 點選空地／地形時顯示詳細地形加成資訊！
      Audio.playClick();
      this.selectTerrainTile(x, y);
    }
  },

  selectTerrainTile(x, y) {
    const terrain = window.SFTW.Grid.getTerrain(this.state.stage, x, y);
    this.state.selectedUnitId = null;
    this.state.selectedTile = { x, y };
    this.state.selectedWeapon = null;
    this.state.mode = "idle";
    this.state.highlights = { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] };
    this.refreshUI();
    window.SFTW.Renderer.renderCommands(`地形檢視 — ${terrain.icon || ""} ${terrain.name}`, [
      {
        label: "✖ 關閉地形游標",
        cls: "cancel-btn",
        onClick: () => {
          window.SFTW.AudioAdapter.playClick();
          this.clearSelection();
        }
      }
    ]);
  },

  selectUnit(unit) {
    this.state.selectedUnitId = unit.id;
    this.state.selectedTile = null;
    this.state.selectedWeapon = null;
    this.state.highlights = { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] };

    if (unit.faction === "player" && !unit.hasActed) {
      this.openUnitMenu(unit);
    } else {
      let extraLegend = "";
      if (unit.faction === "enemy") {
        // 清楚分離顯示：敵方「可移動格數範圍（橘黃斜紋）」與「外層攻擊延伸範圍（紅虛線）」
        const Grid = window.SFTW.Grid;
        const enemyMove = Grid.getReachableTiles(this.state.stage, this.state.units, unit);
        const allThreat = Grid.getThreatTiles(this.state.stage, this.state.units, unit);
        const moveKeys = new Set(enemyMove.map(t => `${t.x},${t.y}`));
        const attackOnly = allThreat.filter(t => !moveKeys.has(`${t.x},${t.y}`));

        this.state.highlights.enemyMove = enemyMove;
        this.state.highlights.threat = attackOnly;

        const effMove = Grid.getEffectiveMove(unit);
        const holdHint = unit.holdPosition
          ? `<div style="font-size:11px;color:#fde68a;margin-top:3px;">⏸ <strong>後方待命中</strong>：副指揮被擊破前不會主動移動</div>`
          : "";
        const wakeHint = (unit.wakeUpTurn && this.state.turn < unit.wakeUpTurn)
          ? `<div style="font-size:11px;color:#fde68a;margin-top:3px;">🕯️ <strong>第 ${unit.wakeUpTurn} 回合開始主動行動</strong>：本回合先觀望幻影軍團進攻</div>`
          : "";
        const pCur = Array.isArray(unit.persuadedByIds) ? unit.persuadedByIds.length : 0;
        const pReq = unit.requirePersuadeCount || 0;
        const persuadeHint = (pReq > 0 && pCur < pReq)
          ? `<div style="font-size:11px;color:#f9a8d4;margin-top:3px;">💬 <strong>孤獨心防結界（${pCur}/${pReq}）</strong>：需 ${pReq} 位不同我方角色相鄰執行【說得】後才可造成傷害！</div>`
          : "";
        const finisherHint = (unit.halfHpTriggered && unit.requireFinisherTemplateId === "grandma_ally")
          ? `<div style="font-size:11px;color:#fde047;margin-top:3px;">👵 <strong>最終溫柔收尾</strong>：請由【外婆・格林老奶奶】給予最後一擊（其他人最低打至 1 HP）</div>`
          : "";
        extraLegend = `
          <div class="enemy-range-legend">
            <div><strong style="color:#fde047;">🦶 敵機移動力：${effMove} 格</strong>（橘黃斜紋為可移動範圍）</div>
            <div style="font-size:11px;color:#fda4af;">🟥 紅色虛線格：移動後武器射程可及區域</div>
            ${holdHint}${wakeHint}${persuadeHint}${finisherHint}
          </div>
        `;
      }
      this.state.mode = "idle";
      this.refreshUI();
      const label = unit.faction === "enemy" ? `${unit.pilotName}（敵方）` : `${unit.pilotName}（已行動）`;
      window.SFTW.Renderer.renderCommands(label, [
        {
          label: "🔍 查看機體與駕駛員",
          sub: "分頁檢視性能／立繪／六維",
          cls: "inspect-highlight",
          onClick: () => {
            window.SFTW.AudioAdapter.playClick();
            window.SFTW.Renderer.openInspectModal(this.state.stage, unit, "mech");
          }
        },
        {
          label: "✖ 取消選取",
          cls: "cancel-btn",
          onClick: () => {
            window.SFTW.AudioAdapter.playClick();
            this.clearSelection();
          }
        }
      ], extraLegend);
    }
  },

  openUnitMenu(unit) {
    const Grid = window.SFTW.Grid;
    const R = window.SFTW.Renderer;

    this.state.mode = "unitMenu";
    this.state.selectedWeapon = null;
    this.state.highlights = { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] };

    const usableWeapons = Grid.getUsableWeapons(this.state.units, unit);
    const buttons = [];

    if (!unit.hasMoved) {
      if (unit.statDebuff && unit.statDebuff.immobilize) {
        buttons.push({
          label: "🔒 無法移動（嚇到腿軟）",
          sub: "奪回勇氣胸章前無法移動",
          cls: "",
          disabled: true,
          onClick: () => {}
        });
      } else {
        buttons.push({
          label: "🦶 移動",
          sub: `移動力 ${Grid.getEffectiveMove(unit)} 格`,
          cls: "move-highlight",
          onClick: () => {
            window.SFTW.AudioAdapter.playClick();
            this.enterMoveMode(unit);
          }
        });
      }
    }

    if (usableWeapons.length > 0) {
      buttons.push({
        label: "⚔️ 攻擊",
        sub: `可用武裝 ${usableWeapons.length} 種`,
        cls: "attack-highlight",
        onClick: () => {
          window.SFTW.AudioAdapter.playClick();
          this.openWeaponMenu(unit);
        }
      });
    }

    // 🔧 輔助修理指令：當具備修理裝置（皮諾丘／人魚公主）且有效距離內有受損我方機體時顯示！
    const repairTargets = this.getAdjacentRepairTargets(unit);
    if (repairTargets.length > 0) {
      const healAmt = window.SFTW.getRepairAmount ? window.SFTW.getRepairAmount(unit) : 500;
      const repRange = window.SFTW.getRepairRange ? window.SFTW.getRepairRange(unit) : 1;
      const rangeNote = repRange > 1 ? `1～${repRange} 格內` : "相鄰 1 格內";
      buttons.push({
        label: `🔧 修理隊友（+${healAmt} HP）`,
        sub: `${rangeNote}有 ${repairTargets.length} 架受損友機`,
        cls: "repair-highlight",
        onClick: () => {
          window.SFTW.AudioAdapter.playClick();
          this.enterRepairMode(unit);
        }
      });
    }

    // 經典機戰【💬 說得】指令：支援單人劇情說得＆第 26 話多人安撫破盾說得！
    const persuasions = this.getAvailablePersuasions(unit);
    for (const item of persuasions) {
      buttons.push({
        label: item.label || `💬 說得（${item.target.pilotName}）`,
        sub: item.sub || "勸降轉為我方友軍！",
        cls: "persuade-highlight",
        onClick: () => {
          window.SFTW.AudioAdapter.playClick();
          this.executePersuasion(unit, item.persuasion, item.target);
        }
      });
    }

    // 🔄 雙核機甲變形指令（糖果屋兄妹：坦克型哥哥 ⇄ 敏捷型妹妹，依百分比保留 HP 且各自保有獨立 SP 池，變形不消耗行動回合！）
    if (unit.transformPair && window.SFTW.UnitTemplates[unit.transformPair]) {
      const nextTpl = window.SFTW.UnitTemplates[unit.transformPair];
      const nextSpPreview = (unit.twinSpMap && typeof unit.twinSpMap[unit.transformPair] === "number")
        ? unit.twinSpMap[unit.transformPair]
        : (window.SFTW.Campaign ? window.SFTW.Campaign.getPilotProgress(unit.transformPair).maxSp : nextTpl.maxSp);
      buttons.push({
        label: `🔄 變形：${nextTpl.pilotName}`,
        sub: `${window.SFTW.getRoleBadge(nextTpl.roleType)}｜SP ${nextSpPreview}（HP按比例保留）`,
        cls: "transform-highlight",
        onClick: () => {
          window.SFTW.AudioAdapter.playUpgrade();
          this.executeTransform(unit);
        }
      });
    }

    if (unit.spirits.length > 0) {
      buttons.push({
        label: "✨ 精神力",
        sub: `SP ${unit.sp}/${unit.maxSp}`,
        cls: "spirit-highlight",
        onClick: () => {
          window.SFTW.AudioAdapter.playClick();
          this.openSpiritMenu(unit);
        }
      });
    }

    buttons.push({
      label: "🔍 查看",
      sub: "機體立繪／駕駛員六維",
      cls: "inspect-highlight",
      onClick: () => {
        window.SFTW.AudioAdapter.playClick();
        R.openInspectModal(this.state.stage, unit, "mech");
      }
    });

    buttons.push({
      label: "⏸ 待機",
      sub: "結束本機行動",
      onClick: () => {
        window.SFTW.AudioAdapter.playClick();
        this.finishUnitTurn(unit);
      }
    });

    if (unit.hasMoved && this.state.moveBackup) {
      buttons.push({
        label: "↩ 返回原位",
        sub: "取消本次移動",
        cls: "cancel-btn",
        onClick: () => {
          window.SFTW.AudioAdapter.playClick();
          this.undoMove(unit);
          this.openUnitMenu(unit);
        }
      });
    }

    this.refreshUI();
    R.renderCommands(`${unit.pilotName} — 行動指令`, buttons);
  },

  /**
   * 執行雙核變形機甲【🔄 變形】（哥哥坦型 ⇄ 妹妹敏捷型）
   * - 完整保留當前 HP 百分比（例如受損 20% → 變形後同樣為 80% HP，絕不靠變形回血！）
   * - 哥哥與妹妹的精神力（SP）完全獨立，各自記錄於 unit.twinSpMap
   * - 機體改造進度自動 100% 同步套用至切換後的新形態
   */
  executeTransform(unit) {
    if (!unit || !unit.transformPair) return;
    const nextId = unit.transformPair;
    const nextTpl = window.SFTW.UnitTemplates[nextId];
    if (!nextTpl) return;

    const R = window.SFTW.Renderer;
    const hpRatio = unit.maxHp > 0 ? Math.max(0, Math.min(1, unit.hp / unit.maxHp)) : 1;
    unit.twinSpMap = unit.twinSpMap || {};
    unit.twinSpMap[unit.templateId] = unit.sp;

    const stageId = (this.state && this.state.stage) ? this.state.stage.id : null;
    const fresh = window.SFTW.createUnitInstance(unit.id, nextId, unit.x, unit.y, null, { _stageId: stageId });

    // 保留另一位駕駛員的獨立 SP（初次切換為滿 SP，之後讀取上次剩餘 SP）
    const nextSp = typeof unit.twinSpMap[nextId] === "number"
      ? Math.min(fresh.maxSp, unit.twinSpMap[nextId])
      : fresh.maxSp;
    unit.twinSpMap[nextId] = nextSp;

    const prevName = `${unit.pilotName}（${unit.mechName}）`;
    const newHp = Math.max(1, Math.min(fresh.maxHp, Math.round(fresh.maxHp * hpRatio)));

    // 切換為目標形態全部機體／駕駛員屬性，保留場上座標、已移動狀態與既有機身 buffs
    unit.templateId = fresh.templateId;
    unit.codexId = fresh.codexId;
    unit.spriteId = fresh.spriteId;
    unit.roleType = fresh.roleType;
    unit.canRepair = fresh.canRepair;
    unit.transformPair = fresh.transformPair;
    unit.mechName = fresh.mechName;
    unit.pilotName = fresh.pilotName;
    unit.pilotBio = fresh.pilotBio;
    unit.shortTag = fresh.shortTag;
    unit.role = fresh.role;
    unit.maxHp = fresh.maxHp;
    unit.hp = newHp;
    unit.maxSp = fresh.maxSp;
    unit.sp = nextSp;
    unit.move = fresh.move;
    unit.armor = fresh.armor;
    unit.mechAccuracy = fresh.mechAccuracy;
    unit.mobility = fresh.mobility;
    unit.fullBonusId = fresh.fullBonusId;
    unit.fullBonusCrit = fresh.fullBonusCrit;
    unit.level = fresh.level;
    unit.exp = fresh.exp;
    unit.kills = fresh.kills;
    unit.isAce = fresh.isAce;
    unit.pilotStats = { ...fresh.pilotStats };
    unit.upgrades = { ...fresh.upgrades };
    unit.spirits = fresh.spirits.slice();
    unit.spiritQuotes = { ...fresh.spiritQuotes };
    unit.weapons = fresh.weapons.map(w => ({ ...w }));
    unit.defeatQuote = fresh.defeatQuote;
    unit.personalSkill = fresh.personalSkill || null;
    unit.commonSkills = Array.isArray(fresh.commonSkills) ? fresh.commonSkills.slice() : (unit.commonSkills || []);
    unit.justSpawned = true;

    // 🗼 試煉塔雙核變形時重新套用目前累積的肉鴿 BUFF（避免變形後遺失破限屬性／射程／移動／最大 SP！）
    if (this.state && this.state.stage && this.state.stage.isTowerStage && window.SFTW.applyTowerBuffsToUnit) {
      delete unit._towerBase;
      const hadPairSp = typeof unit.twinSpMap[nextId] === "number" && unit.twinSpMap[nextId] !== fresh.maxSp;
      window.SFTW.applyTowerBuffsToUnit(unit, this.state.towerBuffs || {}, false);
      if (!hadPairSp) {
        unit.sp = unit.maxSp;
        unit.twinSpMap[nextId] = unit.sp;
      } else {
        unit.sp = Math.min(unit.maxSp, unit.sp);
      }
    }

    // 🍪🍬 漢賽爾 ⇄ 葛蕾特固有專屬特技：雙核變形切換觸發當回合增益！
    if (nextId === "gretel") {
      unit.tempEvadeBonus = Math.max(unit.tempEvadeBonus || 0, 10);
      R.addLog(`🍪 【焦糖裝甲層】切換為葛蕾特：本回合迴避率 +10%！`, false);
    } else if (nextId === "hansel") {
      unit.tempDmgTakenPct = Math.min(unit.tempDmgTakenPct || 0, -0.10);
      R.addLog(`🍬 【糖分疾走】切換為漢賽爾：本回合所受傷害 -10%！`, false);
    }

    if (window.SFTW.Campaign) {
      window.SFTW.Campaign.discoverUnit(nextId);
      window.SFTW.Campaign.recordTransformAction();
    }

    const hpPct = Math.round(hpRatio * 100);
    R.addLog(`🔄 機體變形！【${prevName}】切換為【${unit.pilotName}（${unit.mechName}）】！（HP ${unit.hp}/${unit.maxHp} [${hpPct}%]｜獨立 SP ${unit.sp}/${unit.maxSp}）`, true);
    this.openUnitMenu(unit);
    setTimeout(() => {
      if (unit) unit.justSpawned = false;
    }, 400);
  },

  enterMoveMode(unit) {
    let reachable = window.SFTW.Grid.getReachableTiles(this.state.stage, this.state.units, unit);
    if (unit.hitAndAwayPending && unit.hitAndAwayMoveCap > 0) {
      const origMove = unit.move;
      unit.move = Math.min(origMove, unit.hitAndAwayMoveCap);
      reachable = window.SFTW.Grid.getReachableTiles(this.state.stage, this.state.units, unit);
      unit.move = origMove;
    }
    this.state.mode = "moving";
    this.state.highlights = { move: reachable, enemyMove: [], attack: [], targets: [], threat: [] };
    this.refreshUI();

    if (unit.hitAndAwayPending) {
      const capTxt = unit.hitAndAwayMoveCap > 0 ? `（最多 ${unit.hitAndAwayMoveCap} 格）` : "";
      window.SFTW.Renderer.renderCommands(`🏃 打帶跑！點擊藍格再移動${capTxt}或直接待機`, [
        {
          label: "⏸️ 不再移動・結束行動",
          cls: "cancel-btn",
          onClick: () => {
            window.SFTW.AudioAdapter.playClick();
            unit.hitAndAwayPending = false;
            unit.hitAndAwayMoveCap = 0;
            this.finishUnitTurn(unit);
          }
        }
      ]);
      return;
    }

    window.SFTW.Renderer.renderCommands("請點擊藍色格子移動", [
      {
        label: "↩ 取消移動",
        cls: "cancel-btn",
        onClick: () => {
          window.SFTW.AudioAdapter.playClick();
          this.openUnitMenu(unit);
        }
      }
    ]);
  },

  /**
   * 檢查是否可觸發【🏃 打帶跑】或【🍬 糖分疾走】（未移動即攻擊／修理後再移動一次）
   */
  tryEnterHitAndAway(unit, actionType = "attack") {
    if (!unit || unit.faction !== "player" || unit.hp <= 0) return false;
    if (unit.movedThisTurn || unit.usedHitAndAwayThisTurn) return false;
    const spProf = window.SFTW.getUnitSkillProfile ? window.SFTW.getUnitSkillProfile(unit) : null;
    if (!spProf || !spProf.eff) return false;
    let canTrigger = false;
    let moveCap = 0;
    let skillTitle = "";
    if (spProf.eff.hitAndAway && (actionType === "attack" || actionType === "repair")) {
      canTrigger = true;
      moveCap = 0; // 全額移動力
      skillTitle = "🏃 打帶跑";
    } else if (spProf.eff.hitAndAwayMaxSteps > 0 && actionType === "attack") {
      canTrigger = true;
      moveCap = spProf.eff.hitAndAwayMaxSteps;
      skillTitle = "🍬 糖分疾走";
    }
    if (!canTrigger) return false;
    unit.usedHitAndAwayThisTurn = true;
    unit.hitAndAwayPending = true;
    unit.hitAndAwayMoveCap = moveCap;
    this.state.selectedUnitId = unit.id;
    window.SFTW.Renderer.addLog(`${skillTitle}發動！【${unit.pilotName}】可於行動後再移動一次！`, true);
    this.enterMoveMode(unit);
    return true;
  },

  async executeMove(unit, x, y) {
    const isHitAndAwayMove = !!unit.hitAndAwayPending;
    if (x === unit.x && y === unit.y) {
      if (isHitAndAwayMove) {
        unit.hitAndAwayPending = false;
        unit.hitAndAwayMoveCap = 0;
        this.finishUnitTurn(unit);
        return;
      }
      this.openUnitMenu(unit);
      return;
    }
    this.state.moveBackup = isHitAndAwayMove ? null : { x: unit.x, y: unit.y };
    unit.x = x;
    unit.y = y;
    unit.hasMoved = true;
    unit.movedThisTurn = true;
    window.SFTW.AudioAdapter.playMove();
    window.SFTW.Renderer.addLog(`${unit.pilotName}${isHitAndAwayMove ? "（打帶跑）" : ""} 移動至 (${x + 1}, ${y + 1})。`);

    // 檢查是否踏入特定區域觸發增援或換乘事件（觸發後鎖定本次移動不可撤銷）
    const triggered = await this.checkReinforcements("onEnterArea", { unit, x, y });
    let nextActive = unit;
    if (triggered) {
      this.state.moveBackup = null;
      const aliveCurrent = this.state.units.find(u => u.id === unit.id && u.hp > 0);
      const selectedNow = this.state.units.find(u => u.id === this.state.selectedUnitId && u.hp > 0);
      nextActive = aliveCurrent || selectedNow || unit;
      this.state.selectedUnitId = nextActive.id;
    }
    if (isHitAndAwayMove) {
      unit.hitAndAwayPending = false;
      unit.hitAndAwayMoveCap = 0;
      this.finishUnitTurn(nextActive);
      return;
    }
    this.openUnitMenu(nextActive);
  },

  /**
   * 查詢輔助修理機（皮諾丘／人魚公主）有效修理距離內所有受損的我方友機（皮諾丘 ACE 擴大至 1～2 格！）
   */
  getAdjacentRepairTargets(unit) {
    if (!unit || !unit.canRepair) return [];
    const Grid = window.SFTW.Grid;
    const maxDist = window.SFTW.getRepairRange ? window.SFTW.getRepairRange(unit) : 1;
    return this.state.units.filter(u => {
      if (u.faction !== "player" || u.hp <= 0 || u.hp >= u.maxHp || u.id === unit.id) return false;
      const d = Grid.distance(unit.x, unit.y, u.x, u.y);
      return d >= 1 && d <= maxDist;
    });
  },

  enterRepairMode(unit) {
    const targets = this.getAdjacentRepairTargets(unit);
    if (targets.length === 0) {
      this.openUnitMenu(unit);
      return;
    }
    const healAmt = window.SFTW.getRepairAmount ? window.SFTW.getRepairAmount(unit) : 500;
    this.state.mode = "chooseRepair";
    this.state.highlights = {
      move: [],
      enemyMove: [],
      attack: [],
      targets: [],
      threat: [],
      repair: targets.map(t => ({ x: t.x, y: t.y }))
    };
    this.refreshUI();
    window.SFTW.Renderer.renderCommands(`🔧 點擊綠框受損友機修理（+${healAmt} HP）`, [
      {
        label: "↩ 返回指令",
        cls: "cancel-btn",
        onClick: () => {
          window.SFTW.AudioAdapter.playClick();
          this.openUnitMenu(unit);
        }
      }
    ]);
  },

  async executeRepair(healer, target) {
    const R = window.SFTW.Renderer;
    const rawHeal = window.SFTW.getRepairAmount ? window.SFTW.getRepairAmount(healer) : 500;
    const actualHeal = Math.min(target.maxHp - target.hp, rawHeal);
    if (actualHeal <= 0) {
      this.openUnitMenu(healer);
      return;
    }

    this.state.busy = true;
    this.state.highlights = { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] };
    target.hp += actualHeal;

    if (window.SFTW.AudioAdapter.playRepair) {
      window.SFTW.AudioAdapter.playRepair();
    } else {
      window.SFTW.AudioAdapter.playSpirit();
    }
    R.addLog(`🔧 ${healer.pilotName}（Lv.${healer.level}）使用【現場應急木工修理】為 ${target.pilotName} 恢復 ${actualHeal} HP（${target.hp}/${target.maxHp}）！`, true);
    if (window.SFTW.Campaign) window.SFTW.Campaign.recordRepairAction();

    // 🔧 皮諾丘【誠實木工魂】＆ 🎵 人魚公主【治癒潮汐曲】修理後觸發
    const healerSk = (window.SFTW.getUnitSkillProfile ? window.SFTW.getUnitSkillProfile(healer) : null);
    if (healerSk && healerSk.eff) {
      if (healerSk.eff.repairArmorBuffPct > 0) {
        target.tempArmorBuffPct = Math.max(target.tempArmorBuffPct || 0, healerSk.eff.repairArmorBuffPct);
        R.addLog(`🔧 【誠實木工魂】為 ${target.pilotName} 額外強化裝甲 +${Math.round(healerSk.eff.repairArmorBuffPct * 100)}%（1 回合）！`, false);
      }
      if (healerSk.eff.supportActionSpGain > 0 && healer.sp < healer.maxSp) {
        const beforeSp = healer.sp;
        healer.sp = Math.min(healer.maxSp, healer.sp + healerSk.eff.supportActionSpGain);
        if (healer.sp > beforeSp) {
          R.addLog(`🎵 【治癒潮汐曲】${healer.pilotName} 修理後自身回復 +${healer.sp - beforeSp} SP！`, false);
        }
      }
    }

    // 修理支援經驗值：依【被修理友機等級 − 修理機等級】動態計算，並像戰鬥結算一樣彈出經驗值視窗（試煉塔全員 Lv.30 滿等，略過結算彈窗維持節奏！）
    const isTowerBattle = !!(this.state.stage && this.state.stage.isTowerStage);
    let expRes = null;
    if (!isTowerBattle) {
      const expGained = window.SFTW.Combat.calculateRepairExpGain(healer, target);
      expRes = window.SFTW.Campaign.addPilotExp(healer.templateId, expGained);
      if (expRes) {
        healer.level = expRes.newLevel;
        healer.exp = expRes.currentExp;
        healer.maxSp = expRes.maxSp;
        healer.pilotStats = { ...expRes.stats };
        if (window.SFTW.getUnlockedSpiritsForLevel) {
          const hTpl = window.SFTW.getActiveTemplate ? window.SFTW.getActiveTemplate(healer.templateId) : window.SFTW.UnitTemplates[healer.templateId];
          if (hTpl) healer.spirits = window.SFTW.getUnlockedSpiritsForLevel(hTpl, healer.level);
        }
        R.addLog(`⭐ ${healer.pilotName} 修理 Lv.${target.level || 1} ${target.pilotName} 獲得 ${expGained} EXP！`, expRes.leveledUp);
        if (expRes.leveledUp) {
          window.SFTW.AudioAdapter.playLevelUp();
          const nextHeal = window.SFTW.getRepairAmount ? window.SFTW.getRepairAmount(healer) : rawHeal;
          R.addLog(`🎉 ${healer.pilotName} 升級！Lv.${expRes.oldLevel} → Lv.${expRes.newLevel}（修理量提升至 +${nextHeal} HP）！`, true);
          if (expRes.newlyUnlockedSpirits && expRes.newlyUnlockedSpirits.length > 0) {
            const spNames = expRes.newlyUnlockedSpirits.map(x => `${x.spirit.icon}【${x.spirit.name}】`).join("、");
            R.addLog(`✨ ${healer.pilotName} 習得新精神力：${spNames}！`, true);
          }
        }
      }
    }

    this.refreshUI();
    if (!isTowerBattle && expRes) {
      await R.showCombatRewardModal({
        goldReward: null,
        expResult: expRes,
        allyUnit: healer,
        enemyKilled: false,
        repairInfo: {
          targetName: target.pilotName,
          targetLevel: target.level || 1,
          actualHeal,
          afterHp: target.hp,
          maxHp: target.maxHp
        }
      });
    }

    this.state.busy = false;
    if (this.tryEnterHitAndAway(healer, "repair")) return;
    this.finishUnitTurn(healer);
  },

  /**
   * 查詢機體目前相鄰 1 格內是否有可執行【說得】的劇情對象（含第 26 話 4 人安撫破盾說得！）
   */
  getAvailablePersuasions(unit) {
    const list = this.state.stage.persuasions || [];
    const results = [];
    for (const p of list) {
      if (this.state.triggeredPersuasions.has(p.id)) continue;
      if (p.speakerTemplateId !== unit.templateId) continue;
      const target = this.state.units.find(
        u => u.id === p.targetUnitId && u.hp > 0 && u.faction === "enemy"
      );
      if (!target) continue;
      if (window.SFTW.Grid.distance(unit.x, unit.y, target.x, target.y) === 1) {
        results.push({ persuasion: p, target });
      }
    }

    // 🕯️ 第 26 話真結局專屬：任意 4 位不同角色相鄰安撫【賣火柴的小女孩（真身）】解除心防結界！
    const multiTargetId = this.state.stage.multiPersuadeTargetId;
    const multiReq = this.state.stage.multiPersuadeRequired || 4;
    if (multiTargetId && unit.faction === "player") {
      const mTarget = this.state.units.find(
        u => u.id === multiTargetId && u.hp > 0 && u.faction === "enemy"
      );
      if (mTarget) {
        const already = Array.isArray(mTarget.persuadedByIds) ? mTarget.persuadedByIds : [];
        const speakerKey = String(unit.templateId || "").startsWith("redhood") ? "redhood" : unit.templateId;
        if (
          already.length < multiReq &&
          !already.includes(speakerKey) &&
          window.SFTW.Grid.distance(unit.x, unit.y, mTarget.x, mTarget.y) === 1
        ) {
          results.push({
            label: `💬 溫柔說得（${already.length}/${multiReq}）`,
            sub: `傳達 ${unit.pilotName} 的心意，瓦解孤獨心防！`,
            persuasion: {
              id: `multi_persuade_${speakerKey}`,
              isMultiPersuade: true,
              speakerKey,
              requiredCount: multiReq
            },
            target: mTarget
          });
        }
      }
    }
    return results;
  },

  /**
   * 執行【💬 說得】：支援單人勸降轉友軍，以及第 26 話多人溫柔安撫破除孤獨心防結界！
   */
  async executePersuasion(speaker, persuasion, target) {
    const R = window.SFTW.Renderer;
    this.state.busy = true;
    this.state.triggeredPersuasions.add(persuasion.id);
    this.state.highlights = { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] };
    this.refreshUI();

    window.SFTW.AudioAdapter.playPersuade();

    // 🕯️ 第 26 話多人安撫說得流程（方案 A：全員 16 人專屬安慰台詞，滿 4 位解除心防結界！）
    if (persuasion.isMultiPersuade) {
      const linesMap = this.state.stage.multiPersuadeLines || {};
      const lines = linesMap[persuasion.speakerKey] || linesMap.redhood || [];
      if (lines.length > 0) {
        await R.playDialogue(lines);
      }
      if (!Array.isArray(target.persuadedByIds)) target.persuadedByIds = [];
      if (!target.persuadedByIds.includes(persuasion.speakerKey)) {
        target.persuadedByIds.push(persuasion.speakerKey);
      }
      const cur = target.persuadedByIds.length;
      const req = persuasion.requiredCount || target.requirePersuadeCount || 4;
      R.addLog(`💬 【${speaker.pilotName}】溫柔安撫了賣火柴的小女孩！（孤獨心防瓦解進度：${cur} / ${req}）`, true);

      if (cur >= req) {
        window.SFTW.AudioAdapter.playLevelUp();
        this.state.dynamicObjectiveText = "✨ 孤獨心防已瓦解！削弱【賣火柴的小女孩（真身）】的失控幻火（HP 降至 50% 將觸發最終劇情）！";
        this.refreshUI();
        if (this.state.stage.persuadeCompleteDialogue && this.state.stage.persuadeCompleteDialogue.length) {
          await R.playDialogue(this.state.stage.persuadeCompleteDialogue);
        }
        R.addLog("✨ 【說得 4 / 4 達成！】孤獨心防結界徹底解除，現在可以對賣火柴的小女孩造成傷害！", true);
      } else {
        this.state.dynamicObjectiveText = `🕯️ 心防結界展開中：請操作其他未說得角色相鄰執行【💬 說得】（進度 ${cur} / ${req}）！`;
      }

      this.refreshUI();
      this.state.busy = false;
      this.finishUnitTurn(speaker);
      return;
    }

    await R.playDialogue(persuasion.dialogue);

    // 解鎖並將該機體從敵軍切換為我方友軍
    const tpl = window.SFTW.UnitTemplates[persuasion.unlockTemplateId || target.templateId];
    if (persuasion.unlockTemplateId) {
      window.SFTW.Campaign.unlockUnit(persuasion.unlockTemplateId);
      if (persuasion.unlockTemplateId === "strawpig") {
        window.SFTW.Campaign.recordPersuadeStrawpig();
      }
    }
    target.faction = "player";
    target.pilotName = persuasion.newPilotName || (tpl ? tpl.pilotName : target.pilotName);
    if (tpl) {
      target.spriteId = tpl.spriteId || target.spriteId;
      target.codexId = tpl.codexId || tpl.templateId;
      target.mechName = tpl.mechName || target.mechName;
    }
    target.hasMoved = false;
    target.hasActed = false;
    if (tpl) {
      target.spirits = window.SFTW.getUnlockedSpiritsForLevel
        ? window.SFTW.getUnlockedSpiritsForLevel(tpl, target.level)
        : tpl.spirits.slice();
      target.allSpirits = tpl.spirits.slice();
      target.spiritQuotes = tpl.spiritQuotes || {};
      target.maxSp = tpl.maxSp;
      target.sp = tpl.maxSp;
      target.repairCost = tpl.repairCost || 0;
    }

    R.addLog(`💬 說得成功！【${target.pilotName}（${target.mechName}）】轉為我方友軍！`, true);
    this.refreshUI();

    const finished = await this.checkWinLoss();
    if (finished) return;

    this.state.busy = false;
    this.finishUnitTurn(speaker);
  },

  undoMove(unit) {
    if (!this.state.moveBackup) return;
    unit.x = this.state.moveBackup.x;
    unit.y = this.state.moveBackup.y;
    unit.hasMoved = false;
    unit.movedThisTurn = false;
    this.state.moveBackup = null;
  },

  /**
   * 選擇攻擊武裝（兩列式排版＋清楚晶片標籤，絕不斷行）
   */
  openWeaponMenu(unit) {
    const Grid = window.SFTW.Grid;
    this.state.mode = "chooseWeapon";

    const buttons = unit.weapons.map(w => {
      const targets = Grid.getTargetsForWeapon(this.state.units, unit, w);
      const inRange = targets.length > 0;
      const effMaxRange = Grid.getEffectiveWeaponMaxRange(unit, w);
      const snipeTag = effMaxRange > w.maxRange ? " (+1)" : "";
      const wIcon = window.SFTW.getWeaponIcon(w);
      const typeLabel = window.SFTW.getWeaponTypeLabel(w);
      const chips = [
        { text: unit.statDebuff ? `威力 ${w.power} (▼-50%)` : `威力 ${w.power}`, cls: unit.statDebuff ? "debuff" : "gold" },
        { text: `命中 +${w.hitBonus || 0}%` },
        { text: `爆擊 +${w.critBonus || 0}%` },
        { text: inRange ? `射程 ${w.minRange}-${effMaxRange}${snipeTag}` : `射程 ${w.minRange}-${effMaxRange}${snipeTag}（範圍外）`, cls: inRange ? "" : "warn" }
      ];
      return {
        label: `${wIcon} ${w.name}`,
        sub: `[${typeLabel}]`,
        chips,
        cls: inRange ? "attack-highlight" : "",
        disabled: !inRange,
        onClick: () => {
          window.SFTW.AudioAdapter.playClick();
          this.enterTargetMode(unit, w);
        }
      };
    });

    buttons.push({
      label: "↩ 返回指令",
      cls: "cancel-btn",
      onClick: () => {
        window.SFTW.AudioAdapter.playClick();
        this.openUnitMenu(unit);
      }
    });

    window.SFTW.Renderer.renderCommands("選擇攻擊武裝", buttons);
  },

  enterTargetMode(unit, weapon) {
    const Grid = window.SFTW.Grid;
    const rangeTiles = Grid.getWeaponRangeTiles(this.state.stage, unit.x, unit.y, weapon, unit);
    const targets = Grid.getTargetsForWeapon(this.state.units, unit, weapon);

    this.state.mode = "chooseTarget";
    this.state.selectedWeapon = weapon;
    this.state.highlights = {
      move: [],
      enemyMove: [],
      attack: rangeTiles,
      targets: targets.map(t => ({ x: t.x, y: t.y })),
      threat: []
    };

    this.refreshUI();
    window.SFTW.Renderer.renderCommands(`【${weapon.name}】點擊閃爍敵機攻擊`, [
      {
        label: "↩ 重選武裝",
        cls: "cancel-btn",
        onClick: () => {
          window.SFTW.AudioAdapter.playClick();
          this.state.highlights = { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] };
          this.refreshUI();
          this.openWeaponMenu(unit);
        }
      }
    ]);
  },

  openSpiritMenu(unit) {
    const Spirits = window.SFTW.Spirits;
    this.state.mode = "chooseSpirit";
    this.state.selectedSpiritId = null;

    const buttons = unit.spirits.map(id => {
      const sp = Spirits[id];
      if (!sp) return null;
      const cost = window.SFTW.getSpiritCost ? window.SFTW.getSpiritCost(sp, unit) : sp.cost;
      const usable = sp.canUse(unit, this.state.units);
      return {
        label: `${sp.icon} ${sp.name}`,
        sub: `SP ${cost}`,
        chips: [{ text: sp.desc }],
        cls: usable ? "spirit-highlight" : "",
        disabled: !usable,
        onClick: () => {
          if (sp.targetType === "ally") {
            window.SFTW.AudioAdapter.playClick();
            this.enterSpiritTargetMode(unit, id);
            return;
          }
          const msg = sp.apply(unit);
          window.SFTW.AudioAdapter.playSpirit();
          window.SFTW.Renderer.addLog(msg, true);
          window.SFTW.Renderer.showSpiritToast(unit, sp, unit.spiritQuotes[id]);
          this.openUnitMenu(unit);
        }
      };
    }).filter(Boolean);

    buttons.push({
      label: "↩ 返回指令",
      cls: "cancel-btn",
      onClick: () => {
        window.SFTW.AudioAdapter.playClick();
        this.openUnitMenu(unit);
      }
    });

    window.SFTW.Renderer.renderCommands(`精神力指令（SP ${unit.sp}/${unit.maxSp}）`, buttons);
  },

  /**
   * 進入「指定我方目標」精神力選擇模式（例如 ✨ 祝福）：
   * 同時高亮棋盤上可指定的友機，並在側欄列出快選按鈕（點棋盤或點清單皆可直接施放！）
   */
  enterSpiritTargetMode(caster, spiritId) {
    const sp = window.SFTW.Spirits[spiritId];
    if (!sp) return;
    const targets = typeof sp.getValidTargets === "function"
      ? sp.getValidTargets(caster, this.state.units)
      : this.state.units.filter(u => u.hp > 0 && u.faction === "player");

    if (targets.length === 0) {
      this.openSpiritMenu(caster);
      return;
    }

    this.state.mode = "chooseSpiritTarget";
    this.state.selectedSpiritId = spiritId;
    this.state.highlights = {
      move: [],
      enemyMove: [],
      attack: [],
      targets: [],
      threat: [],
      repair: targets.map(t => ({ x: t.x, y: t.y }))
    };
    this.refreshUI();

    const buttons = targets.map(t => ({
      label: `${sp.icon} ${t.pilotName}${t.id === caster.id ? "（自身）" : ""}`,
      sub: `${t.mechName}｜HP ${t.hp}/${t.maxHp}`,
      cls: "spirit-highlight",
      onClick: () => this.executeTargetedSpirit(caster, spiritId, t)
    }));

    buttons.push({
      label: "↩ 返回精神力",
      cls: "cancel-btn",
      onClick: () => {
        window.SFTW.AudioAdapter.playClick();
        this.state.selectedSpiritId = null;
        this.state.highlights = { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] };
        this.refreshUI();
        this.openSpiritMenu(caster);
      }
    });

    window.SFTW.Renderer.renderCommands(`${sp.icon}【${sp.name}】選擇目標友機（點棋盤或清單）`, buttons);
  },

  executeTargetedSpirit(caster, spiritId, target) {
    const sp = window.SFTW.Spirits[spiritId];
    if (!sp || !target) return;
    const msg = sp.apply(caster, target);
    this.state.selectedSpiritId = null;
    this.state.highlights = { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] };
    if (sp.type === "targetAllyHeal" && window.SFTW.AudioAdapter.playRepair) {
      window.SFTW.AudioAdapter.playRepair();
    } else {
      window.SFTW.AudioAdapter.playSpirit();
    }
    window.SFTW.Renderer.addLog(msg, true);
    // 🎵 人魚公主【治癒潮汐曲】：施放祝福／信賴後自身回復 +5 SP
    if ((spiritId === "bless" || spiritId === "trust") && window.SFTW.getUnitSkillProfile) {
      const cSk = window.SFTW.getUnitSkillProfile(caster);
      if (cSk && cSk.eff && cSk.eff.supportActionSpGain > 0 && caster.sp < caster.maxSp) {
        const beforeSp = caster.sp;
        caster.sp = Math.min(caster.maxSp, caster.sp + cSk.eff.supportActionSpGain);
        if (caster.sp > beforeSp) {
          window.SFTW.Renderer.addLog(`🎵 【治癒潮汐曲】${caster.pilotName} 施放支援精神後回復 +${caster.sp - beforeSp} SP！`, false);
        }
      }
    }
    window.SFTW.Renderer.showSpiritToast(caster, sp, caster.spiritQuotes[spiritId] || msg);
    this.openUnitMenu(caster);
  },

  openPlayerAttackForecast(attacker, defender, initialWeapon) {
    const Combat = window.SFTW.Combat;
    const Grid = window.SFTW.Grid;
    const R = window.SFTW.Renderer;

    const dist = Grid.distance(attacker.x, attacker.y, defender.x, defender.y);
    let selectedWeapon = initialWeapon;
    const counterWeapon = Grid.getBestCounterWeapon(defender, attacker);

    const renderPreview = () => {
      const myCalc = Combat.calculateAttack(this.state.stage, attacker, defender, selectedWeapon, "counter", { isCounter: false });
      const enemyCalc = counterWeapon
        ? Combat.calculateAttack(this.state.stage, defender, attacker, counterWeapon, "counter", { isCounter: true })
        : null;

      const myWIcon = window.SFTW.getWeaponIcon(selectedWeapon);
      const dmgSpiritTag = myCalc.isSoul ? " 🌟" : (myCalc.isHotblood ? " 🔥" : "");
      const hitSpiritTag = `${myCalc.isSurehit ? " 🎯" : ""}${myCalc.isFocus ? " 👁️" : ""}`;
      const attAceObj = window.SFTW.getActiveAceBonus ? window.SFTW.getActiveAceBonus(attacker) : null;
      const aceGoldPct = (attAceObj && attAceObj.effects && attAceObj.effects.goldBonusPct) ? Math.round(attAceObj.effects.goldBonusPct * 100) : 0;
      const isAttLuck = !!(attacker.buffs && attacker.buffs.luck);
      let luckHint = "";
      if (isAttLuck && aceGoldPct > 0) {
        luckHint = `<div class="forecast-mod-tag guard" style="color:#fde047;border-color:rgba(250,204,21,0.5);">🍀 幸運＋👑 ${attAceObj.name}（擊墜資金 ×${(2 + aceGoldPct / 100).toFixed(2)}）</div>`;
      } else if (isAttLuck) {
        luckHint = `<div class="forecast-mod-tag guard" style="color:#fde047;border-color:rgba(250,204,21,0.5);">🍀 幸運生效中（擊墜資金 ×2）</div>`;
      } else if (aceGoldPct > 0) {
        luckHint = `<div class="forecast-mod-tag guard" style="color:#fde047;border-color:rgba(250,204,21,0.5);">👑 ${attAceObj.name}（擊墜資金 +${aceGoldPct}%）</div>`;
      }
      const myAceTagsHtml = (myCalc.aceTags && myCalc.aceTags.length > 0)
        ? myCalc.aceTags.map(t => `<div class="forecast-mod-tag ace">${t}</div>`).join("")
        : "";
      const myDefAceTagsHtml = (enemyCalc && enemyCalc.defAceTags && enemyCalc.defAceTags.length > 0)
        ? enemyCalc.defAceTags.map(t => `<div class="forecast-mod-tag ace">${t}</div>`).join("")
        : "";
      const allyAttackHtml = `
        <div class="forecast-weapon-name" style="color:#93c5fd;">${myWIcon} ${selectedWeapon.name}（${myCalc.offenseType}｜命中 +${selectedWeapon.hitBonus || 0}%）</div>
        <div class="forecast-num">${myCalc.damage} 傷害${dmgSpiritTag}</div>
        <div style="font-size:12px;">命中率：<strong>${myCalc.hitRate}%</strong>${hitSpiritTag} ｜ 爆擊率：<strong style="color:#fde047;">${myCalc.critRate}%</strong></div>
        ${myAceTagsHtml}${myDefAceTagsHtml}${luckHint}
      `;

      const enemyAttackHtml = counterWeapon
        ? `
          <div class="forecast-weapon-name" style="color:#fda4af;">反擊：${window.SFTW.getWeaponIcon(counterWeapon)} ${counterWeapon.name}</div>
          <div class="forecast-num">${enemyCalc.damage} 傷害</div>
          <div style="font-size:12px;">命中率：<strong>${enemyCalc.hitRate}%</strong>${enemyCalc.isDefFocus ? " 👁️" : ""} ｜ 爆擊率：<strong style="color:#fde047;">${enemyCalc.critRate}%</strong></div>
          <div style="font-size:11px;color:#9db0d6;margin-top:3px;">所在地形：${myCalc.terrainName}</div>
        `
        : `
          <div class="forecast-weapon-name" style="color:#94a3b8;">無法反擊（射程外）</div>
          <div class="forecast-num" style="color:#94a3b8;">0 傷害</div>
          <div style="font-size:12px;color:#9db0d6;">所在地形：${myCalc.terrainName}</div>
        `;

      const weaponButtonsHtml = attacker.weapons.map((w, idx) => {
        const effMaxRange = Grid.getEffectiveWeaponMaxRange(attacker, w);
        const usable = dist >= w.minRange && dist <= effMaxRange;
        const active = w.id === selectedWeapon.id;
        return `
          <button type="button" class="weapon-switch-btn ${active ? "active" : ""}" data-widx="${idx}" ${usable ? "" : "disabled"}>
            ${window.SFTW.getWeaponIcon(w)} ${w.name}
            <span class="weapon-switch-sub">${usable ? `威力 ${w.power}｜命中 +${w.hitBonus || 0}%` : `射程 ${w.minRange}-${effMaxRange}（範圍外）`}</span>
          </button>
        `;
      }).join("");

      // 永遠固定【左側＝敵方、右側＝我方】，不因先攻方交換左右！
      const forbidWarn = this.isForbiddenDefeatEnemy(defender);
      const lethalRisk = forbidWarn && (myCalc.damage >= defender.hp || myCalc.critDamage >= defender.hp);
      let dangerBannerHtml = "";
      if (forbidWarn) {
        dangerBannerHtml = `
          <div class="forecast-danger-banner ${lethalRisk ? "critical" : ""}">
            ${lethalRisk
              ? `🚨【嚴重防呆警告】此擊（含爆擊可能）會直接擊墜【${defender.pilotName}】導致作戰失敗！請立刻按取消，改讓【豬三弟・布里克】移動至相鄰 1 格執行【💬 說得】！`
              : `⚠️【不可擊墜目標】若擊墜【${defender.pilotName}】將立刻作戰失敗！請改讓【豬三弟・布里克】移動至相鄰 1 格執行【💬 說得】勸降！`}
          </div>
        `;
      } else if (myCalc.isPersuadeShielded) {
        const curP = myCalc.persuadeProgress ? myCalc.persuadeProgress.cur : 0;
        const reqP = myCalc.persuadeProgress ? myCalc.persuadeProgress.req : 4;
        dangerBannerHtml = `
          <div class="forecast-danger-banner critical">
            🕯️【孤獨心防結界生效中（說得 ${curP}/${reqP}）】目前所有攻擊傷害均為 0！請按取消並操作【${reqP - curP} 位尚未說得的角色】移動至相鄰 1 格執行【💬 溫柔說得】解除結界！
          </div>
        `;
      } else if (myCalc.requiresOtherFinisher) {
        dangerBannerHtml = `
          <div class="forecast-safe-banner">
            👵【最終溫柔安撫階段】此擊最低只會將【${defender.pilotName}】降至 1 HP 絕不誤殺；削弱後請由【外婆・格林老奶奶】給予最後的溫柔一擊！
          </div>
        `;
      }

      const html = `
        ${dangerBannerHtml}
        <div class="forecast-grid">
          ${R.buildForecastUnitCard(defender, "敵方防禦", myCalc.damage, enemyAttackHtml)}
          <div class="forecast-vs">VS</div>
          ${R.buildForecastUnitCard(attacker, "我方主動攻擊", enemyCalc ? enemyCalc.damage : 0, allyAttackHtml)}
        </div>
        <div class="forecast-section-label">切換攻擊武裝（即時更新傷害與命中預覽）：</div>
        <div class="forecast-weapon-row">${weaponButtonsHtml}</div>
      `;

      R.openForecastModal("戰鬥預測 — 確認後開始交戰", html, [
        {
          label: "⚔️ 確認開戰！",
          cls: "primary",
          onClick: () => {
            R.closeForecastModal();
            this.executeCombatExchange(attacker, defender, selectedWeapon, "counter", counterWeapon);
          }
        },
        {
          label: "↩ 取消",
          cls: "secondary",
          onClick: () => {
            window.SFTW.AudioAdapter.playClick();
            R.closeForecastModal();
          }
        }
      ]);

      R.els.forecastBody.querySelectorAll(".weapon-switch-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const w = attacker.weapons[Number(btn.dataset.widx)];
          if (!w || w.id === selectedWeapon.id) return;
          window.SFTW.AudioAdapter.playClick();
          selectedWeapon = w;
          renderPreview();
        });
      });
    };

    renderPreview();
  },

  async executeCombatExchange(attacker, defender, weapon, defenseMode, explicitCounterWeapon = null) {
    const Combat = window.SFTW.Combat;
    const Grid = window.SFTW.Grid;
    const R = window.SFTW.Renderer;

    this.state.busy = true;
    this.state.highlights = { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] };
    this.refreshUI();

    const allyUnit = attacker.faction === "player" ? attacker : defender;
    const enemyUnit = attacker.faction === "enemy" ? attacker : defender;
    let enemyKilled = false;
    let goldReward = null;
    const destroyedUnits = [];
    const retreatedUnits = [];

    // 死對頭／特定角色首次交戰前觸發專屬嘴砲對話！
    await this.playBattleDialogueIfNeeded(attacker, defender);

    const halfHpTriggeredTargets = [];
    const counterWeaponPlanned = (defenseMode === "counter")
      ? (explicitCounterWeapon || Grid.getBestCounterWeapon(defender, attacker))
      : null;

    // ⏱️ 愛麗絲【懷錶先機】：敵方攻來且我方選擇反擊時，35% 機率發動「先制反擊」搶在敵人出手前先打！
    let attackerStoppedByFirstStrike = false;
    let didFirstStrikeCounter = false;
    if (attacker.faction === "enemy" && defender.faction === "player" && defenseMode === "counter" && counterWeaponPlanned && window.SFTW.getUnitSkillProfile) {
      const defSkProf = window.SFTW.getUnitSkillProfile(defender);
      const fsChance = (defSkProf && defSkProf.eff && defSkProf.eff.firstStrikeCounterChance) || 0;
      if (fsChance > 0 && Math.random() < fsChance) {
        didFirstStrikeCounter = true;
        R.addLog(`⏱️ 【${defender.pilotName}】發動【懷錶先機・先制反擊】搶在敵軍出手前率先反擊！`, true);
        const attBeforeHp = attacker.hp;
        const strikeFs = Combat.resolveStrike(this.state.stage, defender, attacker, counterWeaponPlanned, "counter", { isCounter: true, units: this.state.units });
        await R.playStrikeAnimation(defender, attacker, counterWeaponPlanned, strikeFs, attBeforeHp);
        if (strikeFs.hit) {
          if (strikeFs.isPersuadeShielded) {
            const curP = strikeFs.persuadeProgress ? strikeFs.persuadeProgress.cur : 0;
            const reqP = strikeFs.persuadeProgress ? strikeFs.persuadeProgress.req : 4;
            R.addLog(`🕯️ ${defender.pilotName} 的先制反擊被【孤獨心防結界】溫柔彈開！（0 傷害｜需說得 ${curP}/${reqP} 解除結界）`, true);
          } else {
            const critTag = strikeFs.isCrit ? "⚡爆擊！" : "";
            R.addLog(`${defender.pilotName} 先制反擊【${counterWeaponPlanned.name}】${critTag}造成 ${strikeFs.actualDamage} 傷害！`, true);
            this.state.stageDamageDealt = (this.state.stageDamageDealt || 0) + (strikeFs.actualDamage || 0);
            if (window.SFTW.Campaign) window.SFTW.Campaign.recordSingleDamage(strikeFs.actualDamage);
            if (strikeFs.triggeredHalfHpNow) {
              attacker.halfHpTriggered = true;
              halfHpTriggeredTargets.push(attacker);
            }
            if (strikeFs.clampedByFinisherRule) {
              R.addLog(`👵 【${attacker.pilotName}】保留 1 HP 等待最後安撫——請由【外婆・格林老奶奶】給予最後溫柔一擊！`, true);
            }
          }
        } else {
          R.addLog(`${defender.pilotName} 的先制反擊落空了！`);
        }
        if (strikeFs.destroyed) {
          destroyedUnits.push(attacker);
          const res = this.handleUnitDestroyed(attacker, defender);
          enemyKilled = true;
          goldReward = res;
          attackerStoppedByFirstStrike = true;
        } else if (this.shouldUnitRetreat(attacker)) {
          attacker.retreated = true;
          attacker.hp = 0;
          retreatedUnits.push(attacker);
          R.addLog(`💨 ${attacker.pilotName}（${attacker.mechName}）HP 低於 ${Math.round(attacker.retreatHpRatio * 100)}%，啟動緊急撤退！`, true);
          attackerStoppedByFirstStrike = true;
        }
        this.refreshUI();
      }
    }

    // ❤️ 錫鐵人【炙熱援護心】：當相鄰 1 格我方友軍遭敵軍攻擊且自身存活未使用援護，自動代為承傷並強制防禦減半！
    let strike1Target = defender;
    let strike1DefMode = defenseMode;
    if (!attackerStoppedByFirstStrike && attacker.faction === "enemy" && defender.faction === "player" && window.SFTW.getUnitSkillProfile) {
      const protector = this.state.units.find(u => {
        if (!u || u.faction !== "player" || u.hp <= 0 || u.id === defender.id || u.usedSupportDefendThisTurn) return false;
        if (Grid.distance(u.x, u.y, defender.x, defender.y) !== 1) return false;
        const p = window.SFTW.getUnitSkillProfile(u);
        return !!(p && p.eff && p.eff.supportDefend);
      });
      if (protector) {
        protector.usedSupportDefendThisTurn = true;
        strike1Target = protector;
        strike1DefMode = "guard";
        R.addLog(`❤️ 【${protector.pilotName}】發動【炙熱援護心】衝上前為 ${defender.pilotName} 擋下攻擊（強制防禦減傷）！`, true);
      }
    }

    // 第一段：攻擊方出招（若未遭先制反擊擊倒）
    let strike1 = { destroyed: false };
    let defenderRetreated = false;
    if (!attackerStoppedByFirstStrike) {
      const defBeforeHp = strike1Target.hp;
      strike1 = Combat.resolveStrike(this.state.stage, attacker, strike1Target, weapon, strike1DefMode, { isCounter: false, units: this.state.units });
      await R.playStrikeAnimation(attacker, strike1Target, weapon, strike1, defBeforeHp);

      if (strike1.hit) {
        if (strike1.isPersuadeShielded) {
          const curP = strike1.persuadeProgress ? strike1.persuadeProgress.cur : 0;
          const reqP = strike1.persuadeProgress ? strike1.persuadeProgress.req : 4;
          R.addLog(`🕯️ ${attacker.pilotName} 的攻擊被【孤獨心防結界】溫柔彈開！（0 傷害｜需說得 ${curP}/${reqP} 解除結界）`, true);
        } else {
          const critTag = strike1.isCrit ? "⚡爆擊！" : "";
          R.addLog(`${attacker.pilotName} 以【${weapon.name}】${critTag}對 ${strike1Target.pilotName} 造成 ${strike1.actualDamage} 傷害！`, strike1.isCrit || strike1.isHotblood || strike1.destroyed);
          if (attacker.faction === "player" && strike1Target.faction === "enemy") {
            this.state.stageDamageDealt = (this.state.stageDamageDealt || 0) + (strike1.actualDamage || 0);
          }
          if (attacker.faction === "player" && window.SFTW.Campaign) {
            window.SFTW.Campaign.recordSingleDamage(strike1.actualDamage);
          }
          if (strike1.triggeredHalfHpNow) {
            strike1Target.halfHpTriggered = true;
            halfHpTriggeredTargets.push(strike1Target);
          }
          if (strike1.clampedByFinisherRule) {
            R.addLog(`👵 【${strike1Target.pilotName}】保留 1 HP 等待最後安撫——請由【外婆・格林老奶奶】給予最後溫柔一擊！`, true);
          }
        }
      } else {
        if (strike1.mirageEvaded) {
          R.addLog(`👠 【${strike1Target.pilotName}】發動【午夜幻影步】玻璃殘影完全迴避了攻擊！`, true);
        } else {
          R.addLog(`${attacker.pilotName} 的【${weapon.name}】被 ${strike1Target.pilotName} 閃開了！`);
        }
        if (strike1Target.faction === "player" && window.SFTW.Campaign && window.SFTW.Campaign.recordEvadeAction) {
          window.SFTW.Campaign.recordEvadeAction();
        }
      }

      if (strike1.destroyed) {
        destroyedUnits.push(strike1Target);
        const res = this.handleUnitDestroyed(strike1Target, attacker);
        if (strike1Target.faction === "enemy") {
          enemyKilled = true;
          goldReward = res;
        }
      } else if (this.shouldUnitRetreat(strike1Target)) {
        defenderRetreated = true;
        strike1Target.retreated = true;
        strike1Target.hp = 0;
        retreatedUnits.push(strike1Target);
        R.addLog(`💨 ${strike1Target.pilotName}（${strike1Target.mechName}）HP 低於 ${Math.round(strike1Target.retreatHpRatio * 100)}%，啟動緊急撤退！`, true);
      }

      this.refreshUI();
    }

    // 第二段：反擊（若未執行過先制反擊、且原防禦方存活未撤退、且攻擊方仍存活）
    if (!didFirstStrikeCounter && !attackerStoppedByFirstStrike && defender.hp > 0 && !(strike1Target.id === defender.id && (strike1.destroyed || defenderRetreated)) && defenseMode === "counter") {
      const counterWeapon = counterWeaponPlanned || Grid.getBestCounterWeapon(defender, attacker);
      if (counterWeapon) {
        const attBeforeHp = attacker.hp;
        const strike2 = Combat.resolveStrike(this.state.stage, defender, attacker, counterWeapon, "counter", { isCounter: true, units: this.state.units });
        await R.playStrikeAnimation(defender, attacker, counterWeapon, strike2, attBeforeHp);

        if (strike2.hit) {
          if (strike2.isPersuadeShielded) {
            const curP = strike2.persuadeProgress ? strike2.persuadeProgress.cur : 0;
            const reqP = strike2.persuadeProgress ? strike2.persuadeProgress.req : 4;
            R.addLog(`🕯️ ${defender.pilotName} 的反擊被【孤獨心防結界】溫柔彈開！（0 傷害｜需說得 ${curP}/${reqP} 解除結界）`, true);
          } else {
            const critTag = strike2.isCrit ? "⚡爆擊！" : "";
            R.addLog(`${defender.pilotName} 反擊【${counterWeapon.name}】${critTag}造成 ${strike2.actualDamage} 傷害！`, strike2.isCrit || strike2.destroyed);
            if (defender.faction === "player" && attacker.faction === "enemy") {
              this.state.stageDamageDealt = (this.state.stageDamageDealt || 0) + (strike2.actualDamage || 0);
            }
            if (defender.faction === "player" && window.SFTW.Campaign) {
              window.SFTW.Campaign.recordSingleDamage(strike2.actualDamage);
            }
            if (strike2.triggeredHalfHpNow) {
              attacker.halfHpTriggered = true;
              halfHpTriggeredTargets.push(attacker);
            }
            if (strike2.clampedByFinisherRule) {
              R.addLog(`👵 【${attacker.pilotName}】保留 1 HP 等待最後安撫——請由【外婆・格林老奶奶】給予最後溫柔一擊！`, true);
            }
          }
        } else {
          if (strike2.mirageEvaded) {
            R.addLog(`👠 【${attacker.pilotName}】發動【午夜幻影步】玻璃殘影完全迴避了反擊！`, true);
          } else {
            R.addLog(`${defender.pilotName} 的反擊落空了！`);
          }
          if (attacker.faction === "player" && window.SFTW.Campaign && window.SFTW.Campaign.recordEvadeAction) {
            window.SFTW.Campaign.recordEvadeAction();
          }
        }

        if (strike2.destroyed) {
          destroyedUnits.push(attacker);
          const res = this.handleUnitDestroyed(attacker, defender);
          if (attacker.faction === "enemy") {
            enemyKilled = true;
            goldReward = res;
          }
        } else if (this.shouldUnitRetreat(attacker)) {
          attacker.retreated = true;
          attacker.hp = 0;
          retreatedUnits.push(attacker);
          R.addLog(`💨 ${attacker.pilotName}（${attacker.mechName}）HP 低於 ${Math.round(attacker.retreatHpRatio * 100)}%，啟動緊急撤退！`, true);
        }
        this.refreshUI();
      }
    }

    // 戰鬥後結算金幣與經驗值（試煉塔全員 Lv.30 滿等且無金幣結算，直接跳過結算彈窗維持爽快節奏！）
    const isTowerBattle = !!(this.state.stage && this.state.stage.isTowerStage);
    let expResult = null;
    if (!isTowerBattle) {
      if (goldReward && goldReward.bounty > 0) {
        window.SFTW.AudioAdapter.playCoin();
      }
      if (allyUnit && enemyUnit && allyUnit.hp > 0) {
        expResult = this.grantCombatExp(allyUnit, enemyUnit, enemyKilled);
        if (expResult && expResult.leveledUp) {
          window.SFTW.AudioAdapter.playLevelUp();
        }
      }
    }

    this.refreshUI();

    if (!isTowerBattle && ((goldReward && goldReward.bounty > 0) || expResult)) {
      await R.showCombatRewardModal({
        goldReward,
        expResult,
        allyUnit,
        enemyKilled
      });
    }

    // 🕯️ 第 26 話二階段 50% 血量劇情觸發：「好想奶奶……」＋勝利條件切換為由外婆給予最後溫柔一擊！
    for (const halfUnit of halfHpTriggeredTargets) {
      this.state.dynamicObjectiveText = "👵 勝利條件變更：由【外婆・格林老奶奶】給予賣火柴的小女孩最後溫柔一擊！（非外婆攻擊最低保留 1 HP）";
      R.addLog(`🕯️ 【${halfUnit.pilotName}】HP 降至 50%！勝利條件變更：請由【外婆・格林老奶奶】給予最後的溫柔安撫一擊！`, true);
      this.refreshUI();
      if (this.state.stage.halfHpDialogue && this.state.stage.halfHpDialogue.length) {
        await R.playDialogue(this.state.stage.halfHpDialogue);
      }
    }

    // 半血撤退單位：播放緊急推進撤退音效與撤退對話！
    for (const ret of retreatedUnits) {
      window.SFTW.AudioAdapter.playRetreat();
      await this.playUnitRetreatDialogue(ret);
      await this.checkReinforcements("onUnitDefeated", { unit: ret });
    }

    // BOSS 或劇情機體擊墜當下立即觸發擊墜對話，並檢查「擊破特定機體」增援！
    for (const dead of destroyedUnits) {
      await this.playUnitDefeatDialogue(dead);
      await this.checkReinforcements("onUnitDefeated", { unit: dead });
    }

    this.state.busy = false;

    const finished = await this.checkWinLoss();
    if (finished) return;

    if (this.state.phase === "player" && attacker.faction === "player") {
      // 👑 試煉塔傳說神卡【王牌連斬・再動突擊】：主動擊破敵機後立即再行動 1 次（每機每回合限 1 次）！
      if (
        isTowerBattle &&
        attacker.hp > 0 &&
        enemyKilled &&
        this.state.towerBuffs &&
        this.state.towerBuffs.kill_extra_action > 0 &&
        !attacker.usedExtraActionThisTurn
      ) {
        attacker.usedExtraActionThisTurn = true;
        attacker.hasMoved = false;
        attacker.movedThisTurn = false;
        attacker.hasActed = false;
        attacker.hitAndAwayPending = false;
        attacker.hitAndAwayMoveCap = 0;
        this.state.moveBackup = null;
        window.SFTW.AudioAdapter.playLevelUp();
        R.addLog(`👑 【王牌連斬・再動突擊】${attacker.pilotName} 擊破敵機！立即獲得再行動 1 次（本回合限 1 次）！`, true);
        this.selectUnit(attacker);
        return;
      }
      if (attacker.hp > 0 && this.tryEnterHitAndAway(attacker, "attack")) return;
      this.finishUnitTurn(attacker);
    }
  },

  finishUnitTurn(unit) {
    unit.hasActed = true;
    unit.hasMoved = true;
    this.state.moveBackup = null;
    this.clearSelection();

    const remaining = this.state.units.filter(u => u.faction === "player" && u.hp > 0 && !u.hasActed);
    if (remaining.length === 0 && !this.state.ended) {
      setTimeout(() => {
        if (this.state.phase === "player" && !this.state.busy && !this.state.ended) {
          this.endPlayerPhase();
        }
      }, 380);
    }
  },

  async endPlayerPhase() {
    this.clearSelection();
    this.state.phase = "enemy";
    this.state.busy = true;
    this.refreshUI();

    await window.SFTW.Renderer.showPhaseBanner(this.state.turn, "enemy");
    window.SFTW.AudioAdapter.playBgm("enemy");
    window.SFTW.Renderer.syncAudioUI();

    // 檢查敵方階段開頭的特殊劇情事件（例如第 5 話第 2 回合大野狼黑核劇情殺！）
    await this.checkScriptedEvents("enemyPhaseStart", { turn: this.state.turn });
    if (this.state.ended) return;

    // 敵軍增援標準時機：在【敵方階段開始】進場！
    await this.checkReinforcements("enemyPhaseStart", { turn: this.state.turn });

    // 敵方階段開始時先重置敵軍行動狀態，待每台敵機行動完畢後標記 hasActed=true 並呈現待機變暗特效
    for (const u of this.state.units) {
      if (u.faction === "enemy" && u.hp > 0) {
        u.hasMoved = false;
        u.hasActed = false;
      }
    }

    // 動態追蹤已行動敵機：凡是在敵方階段中（含開頭或途中因擊破小BOSS）增援出來的敵人，本回合皆可立刻行動！
    const actedEnemyIds = new Set();
    while (!this.state.ended) {
      const enemy = this.state.units.find(
        u => u.faction === "enemy" && u.hp > 0 && !actedEnemyIds.has(u.id)
      );
      if (!enemy) break;
      actedEnemyIds.add(enemy.id);

      const plan = window.SFTW.AI.decideAction(this.state.stage, this.state.units, enemy);
      this.state.selectedUnitId = enemy.id;
      this.refreshUI();
      await this.sleep(320);

      if (plan.moveTo.x !== enemy.x || plan.moveTo.y !== enemy.y) {
        enemy.x = plan.moveTo.x;
        enemy.y = plan.moveTo.y;
        enemy.hasMoved = true;
        window.SFTW.AudioAdapter.playMove();
        window.SFTW.Renderer.addLog(`${enemy.pilotName} 推進至 (${enemy.x + 1}, ${enemy.y + 1})。`);
        this.refreshUI();
        await this.sleep(360);
      }

      if (plan.target && plan.weapon && plan.target.hp > 0) {
        const choice = await this.askPlayerDefenseChoice(enemy, plan.target, plan.weapon);
        await this.executeCombatExchange(enemy, plan.target, plan.weapon, choice.mode, choice.counterWeapon);
        if (this.state.ended) return;
        this.state.busy = true;
        await this.sleep(240);
      }

      // 本台敵機行動結束：套用與我方待機相同的變暗效果，清楚辨識哪些敵人已動過！
      if (enemy.hp > 0) {
        enemy.hasMoved = true;
        enemy.hasActed = true;
        this.state.selectedUnitId = null;
        this.refreshUI();
        await this.sleep(160);
      }
    }

    if (this.state.ended) return;
    await this.startNextPlayerTurn();
  },

  isForbiddenDefeatEnemy(unit) {
    const ids = this.state && this.state.stage && this.state.stage.forbidDefeatEnemyIds;
    return !!(unit && unit.faction === "enemy" && Array.isArray(ids) && ids.includes(unit.id));
  },

  askPlayerDefenseChoice(enemy, ally, enemyWeapon) {
    return new Promise(resolve => {
      const Combat = window.SFTW.Combat;
      const Grid = window.SFTW.Grid;
      const R = window.SFTW.Renderer;

      const dist = Grid.distance(ally.x, ally.y, enemy.x, enemy.y);
      const validCounterWeapons = ally.weapons.filter(w => dist >= w.minRange && dist <= Grid.getEffectiveWeaponMaxRange(ally, w));
      let selectedCounterWeapon = Grid.getBestCounterWeapon(ally, enemy);
      const forbidEnemy = this.isForbiddenDefeatEnemy(enemy);
      // 防呆機制：面對不可擊墜的說得對象（如第 6 話敵對豬大哥），自動預設【🛡️ 防禦】避免反擊誤殺！
      let selectedMode = forbidEnemy ? "guard" : (selectedCounterWeapon ? "counter" : "guard");

      const baseEnemyCalc = Combat.calculateAttack(this.state.stage, enemy, ally, enemyWeapon, "counter", { isCounter: false });

      this._pendingDefenseResolve = resolve;

      const renderPreview = () => {
        const enemyCalc = Combat.calculateAttack(this.state.stage, enemy, ally, enemyWeapon, selectedMode, { isCounter: false });
        const allyCounterCalc = (selectedMode === "counter" && selectedCounterWeapon)
          ? Combat.calculateAttack(this.state.stage, ally, enemy, selectedCounterWeapon, "counter", { isCounter: true })
          : null;

        let enemyModHtml = "";
        if (selectedMode === "guard") {
          enemyModHtml = `<div class="forecast-mod-tag guard">🛡️ 防禦減半（${baseEnemyCalc.damage} → ${enemyCalc.damage}）</div>`;
        } else if (selectedMode === "evade") {
          enemyModHtml = `<div class="forecast-mod-tag evade">💨 迴避中（命中 ${baseEnemyCalc.hitRate}% → ${enemyCalc.hitRate}%）</div>`;
        }
        if (ally.buffs.ironwall) {
          enemyModHtml += `<div class="forecast-mod-tag guard">🧱 鐵壁生效中（傷害已減半）</div>`;
        }
        if (ally.buffs.flash) {
          enemyModHtml += `<div class="forecast-mod-tag evade">💨 必閃生效中（本次必閃避 0%）</div>`;
        }
        if (ally.buffs.focus) {
          enemyModHtml += `<div class="forecast-mod-tag evade">👁️ 集中生效中（敵方命中 -30%）</div>`;
        }
        if (enemyCalc.defAceTags && enemyCalc.defAceTags.length > 0) {
          enemyModHtml += enemyCalc.defAceTags.map(t => `<div class="forecast-mod-tag ace">${t}</div>`).join("");
        }

        const enemyInfoHtml = `
          <div class="forecast-weapon-name" style="color:#fda4af;">${window.SFTW.getWeaponIcon(enemyWeapon)} ${enemyWeapon.name}（${enemyCalc.offenseType}）</div>
          <div class="forecast-num">${enemyCalc.damage} 傷害</div>
          <div style="font-size:12px;">命中率：<strong>${enemyCalc.hitRate}%</strong> ｜ 爆擊率：<strong style="color:#fde047;">${enemyCalc.critRate}%</strong></div>
          ${enemyModHtml}
        `;

        let allyInfoHtml = "";
        if (selectedMode === "counter" && selectedCounterWeapon && allyCounterCalc) {
          const counterDmgTag = allyCounterCalc.isSoul ? " 🌟" : (allyCounterCalc.isHotblood ? " 🔥" : "");
          const counterHitTag = `${allyCounterCalc.isSurehit ? " 🎯" : ""}${allyCounterCalc.isFocus ? " 👁️" : ""}`;
          const counterAceHtml = (allyCounterCalc.aceTags && allyCounterCalc.aceTags.length > 0)
            ? allyCounterCalc.aceTags.map(t => `<div class="forecast-mod-tag ace">${t}</div>`).join("")
            : "";
          allyInfoHtml = `
            <div class="forecast-weapon-name" style="color:#93c5fd;">反擊：${window.SFTW.getWeaponIcon(selectedCounterWeapon)} ${selectedCounterWeapon.name}（命中 +${selectedCounterWeapon.hitBonus || 0}%）</div>
            <div class="forecast-num">${allyCounterCalc.damage} 傷害${counterDmgTag}</div>
            <div style="font-size:12px;">命中率：<strong>${allyCounterCalc.hitRate}%</strong>${counterHitTag} ｜ 爆擊率：<strong style="color:#fde047;">${allyCounterCalc.critRate}%</strong></div>
            ${counterAceHtml}
          `;
        } else if (selectedMode === "guard") {
          allyInfoHtml = `
            <div class="forecast-weapon-name" style="color:#4ade80;">🛡️ 防禦姿勢</div>
            <div class="forecast-num" style="color:#4ade80;font-size:16px;">所受傷害減半</div>
            <div style="font-size:12px;color:#9db0d6;">本回合不進行反擊</div>
          `;
        } else {
          allyInfoHtml = `
            <div class="forecast-weapon-name" style="color:#d8b4fe;">💨 專注迴避</div>
            <div class="forecast-num" style="color:#d8b4fe;font-size:16px;">敵方命中 -28%</div>
            <div style="font-size:12px;color:#9db0d6;">本回合不進行反擊</div>
          `;
        }

        const stanceRowHtml = `
          <div class="forecast-section-label">1. 選擇應對方式（點選即可即時預覽變化）：</div>
          <div class="forecast-stance-row">
            <button type="button" class="stance-tab-btn ${selectedMode === "counter" ? "active" : ""}" data-mode="counter" ${validCounterWeapons.length ? "" : "disabled"}>
              ⚔️ ${validCounterWeapons.length ? "反擊" : "無法反擊"}
            </button>
            <button type="button" class="stance-tab-btn ${selectedMode === "guard" ? "active" : ""}" data-mode="guard">
              🛡️ 防禦（傷害減半）
            </button>
            <button type="button" class="stance-tab-btn ${selectedMode === "evade" ? "active" : ""}" data-mode="evade">
              💨 迴避（命中-28%）
            </button>
          </div>
        `;

        let weaponSwitchHtml = "";
        if (selectedMode === "counter" && validCounterWeapons.length > 0) {
          const btns = ally.weapons.map((w, idx) => {
            const effMaxRange = Grid.getEffectiveWeaponMaxRange(ally, w);
            const usable = dist >= w.minRange && dist <= effMaxRange;
            const active = selectedCounterWeapon && w.id === selectedCounterWeapon.id;
            return `
              <button type="button" class="weapon-switch-btn ${active ? "active" : ""}" data-widx="${idx}" ${usable ? "" : "disabled"}>
                ${window.SFTW.getWeaponIcon(w)} ${w.name}
                <span class="weapon-switch-sub">${usable ? `威力 ${w.power}｜命中 +${w.hitBonus || 0}%` : `射程 ${w.minRange}-${effMaxRange}（範圍外）`}</span>
              </button>
            `;
          }).join("");
          weaponSwitchHtml = `
            <div class="forecast-section-label">2. 更換反擊武裝：</div>
            <div class="forecast-weapon-row">${btns}</div>
          `;
        }

        const defenseWarnHtml = forbidEnemy
          ? (selectedMode === "counter"
              ? `<div class="forecast-danger-banner critical">🚨【防誤殺警告】反擊可能會擊墜【${enemy.pilotName}】導致作戰失敗！強烈建議切換回【🛡️ 防禦】或【💨 迴避】，待我方階段由豬三弟執行【💬 說得】！</div>`
              : `<div class="forecast-safe-banner">🛡️【防呆保護已啟動】對象為不可擊墜的【${enemy.pilotName}】，已自動預設為【防禦】避免反擊誤殺！</div>`)
          : "";

        const html = `
          ${defenseWarnHtml}
          <div class="forecast-grid">
            ${R.buildForecastUnitCard(enemy, "敵軍來襲", allyCounterCalc ? allyCounterCalc.damage : 0, enemyInfoHtml)}
            <div class="forecast-vs">VS</div>
            ${R.buildForecastUnitCard(ally, "我方應對", enemyCalc.damage, allyInfoHtml)}
          </div>
          ${stanceRowHtml}
          ${weaponSwitchHtml}
        `;

        const modeLabel = selectedMode === "counter"
          ? `⚔️ 確認以【${selectedCounterWeapon.name}】反擊開戰！`
          : selectedMode === "guard"
            ? "🛡️ 確認採取【防禦】開始戰鬥！"
            : "💨 確認採取【迴避】開始戰鬥！";

        R.openForecastModal("敵軍襲來 — 戰術預覽與應對", html, [
          {
            label: modeLabel,
            cls: "primary",
            onClick: () => {
              window.SFTW.AudioAdapter.playClick();
              this._pendingDefenseResolve = null;
              R.closeForecastModal();
              resolve({
                mode: selectedMode,
                counterWeapon: selectedMode === "counter" ? selectedCounterWeapon : null
              });
            }
          }
        ], { hideClose: true });

        R.els.forecastBody.querySelectorAll(".stance-tab-btn").forEach(btn => {
          btn.addEventListener("click", () => {
            const nextMode = btn.dataset.mode;
            if (!nextMode || nextMode === selectedMode) return;
            window.SFTW.AudioAdapter.playClick();
            selectedMode = nextMode;
            renderPreview();
          });
        });

        R.els.forecastBody.querySelectorAll(".weapon-switch-btn").forEach(btn => {
          btn.addEventListener("click", () => {
            const w = ally.weapons[Number(btn.dataset.widx)];
            if (!w || (selectedCounterWeapon && w.id === selectedCounterWeapon.id)) return;
            window.SFTW.AudioAdapter.playClick();
            selectedCounterWeapon = w;
            renderPreview();
          });
        });
      };

      renderPreview();
    });
  },

  async startNextPlayerTurn() {
    const R = window.SFTW.Renderer;
    this.state.turn++;
    this.state.phase = "player";
    this.state.selectedUnitId = null;

    // 重置敵我雙方行動狀態，並清除我方回合型精神力（熱血保留至下次攻擊；鐵壁維持至下一我方回合開始）
    for (const u of this.state.units) {
      if (u.hp > 0) {
        u.movedLastTurn = !!u.movedThisTurn;
        u.hasMoved = false;
        u.movedThisTurn = false;
        u.hasActed = false;
        u.usedSupportDefendThisTurn = false;
        u.usedHitAndAwayThisTurn = false;
        u.usedExtraActionThisTurn = false;
        u.hitAndAwayPending = false;
        u.hitAndAwayMoveCap = 0;
        u.tempArmorBuffPct = 0;
        u.tempEvadeBonus = 0;
        u.tempDmgTakenPct = 0;
        u.lionRoarShieldPct = 0;
        if (u.faction === "player") {
          u.buffs.surehit = false;
          u.buffs.accel = false;
          u.buffs.ironwall = false;
          u.buffs.focus = false;
          u.buffs.snipe = false;
        }
      }
    }

    // ⭐ 我方回合開始「固有專屬特殊技能」回復觸發（皮諾丘 +3 SP、睡美人 8% HP＆未移動 +6 SP、外婆 10% HP／+5 SP）
    if (window.SFTW.getUnitSkillProfile) {
      for (const u of this.state.units) {
        if (u.faction !== "player" || u.hp <= 0) continue;
        const spProf = window.SFTW.getUnitSkillProfile(u);
        const sk = spProf && spProf.eff ? spProf.eff : null;
        if (!sk) continue;
        const pName = spProf.personal ? spProf.personal.name : "專屬特技";
        if (sk.hpRegenPct > 0 && u.hp < u.maxHp) {
          const prev = u.hp;
          u.hp = Math.min(u.maxHp, u.hp + Math.max(1, Math.round(u.maxHp * sk.hpRegenPct)));
          if (u.hp > prev) {
            R.addLog(`⭐ 【${u.pilotName}】專屬《${pName}》回復 +${u.hp - prev} HP（${u.hp}/${u.maxHp}）！`, false);
          }
        }
        let spAdd = sk.spRegenPerTurn || 0;
        if (sk.stationaryEndSpGain > 0 && !u.movedLastTurn) {
          spAdd += sk.stationaryEndSpGain;
        }
        if (spAdd > 0 && u.sp < u.maxSp) {
          const prev = u.sp;
          u.sp = Math.min(u.maxSp, u.sp + spAdd);
          if (u.sp > prev) {
            R.addLog(`⭐ 【${u.pilotName}】專屬《${pName}》回復 +${u.sp - prev} SP（${u.sp}/${u.maxSp}）！`, false);
          }
        }
      }
    }

    // 👑 我方回合開始 ACE 王牌被動觸發（愛麗絲 SP +5、人魚公主周圍 1 格友軍回復 8% HP）
    const Grid = window.SFTW.Grid;
    for (const u of this.state.units) {
      if (u.faction !== "player" || u.hp <= 0) continue;
      const ace = window.SFTW.getActiveAceBonus ? window.SFTW.getActiveAceBonus(u) : null;
      const eff = ace && ace.effects ? ace.effects : null;
      if (!eff) continue;

      if (eff.spRegenPerTurn && u.sp < u.maxSp) {
        const beforeSp = u.sp;
        u.sp = Math.min(u.maxSp, u.sp + eff.spRegenPerTurn);
        const gainedSp = u.sp - beforeSp;
        if (gainedSp > 0) {
          R.addLog(`👑 【${u.pilotName}】王牌《${ace.name}》：SP 自動回復 +${gainedSp}（${u.sp}/${u.maxSp}）！`, false);
        }
      }

      if (eff && eff.auraHealRange && eff.auraHealPct) {
        const healedNames = [];
        for (const ally of this.state.units) {
          if (ally.faction !== "player" || ally.hp <= 0 || ally.id === u.id || ally.hp >= ally.maxHp) continue;
          const d = Grid.distance(u.x, u.y, ally.x, ally.y);
          if (d >= 1 && d <= eff.auraHealRange) {
            const healVal = Math.max(1, Math.round(ally.maxHp * eff.auraHealPct));
            const beforeHp = ally.hp;
            ally.hp = Math.min(ally.maxHp, ally.hp + healVal);
            const actual = ally.hp - beforeHp;
            if (actual > 0) healedNames.push(`${ally.pilotName} +${actual} HP`);
          }
        }
        if (healedNames.length > 0) {
          R.addLog(`👑 【${u.pilotName}】王牌《${ace.name}》治癒歌聲響起：${healedNames.join("、")}！`, true);
        }
      }
    }

    // 🏭 工廠 GRADE 2A（全員回復 +5 SP）／ 2B（全機回復 10% HP）＆ 🧩 強化零件每回合自動回復
    const campRef = window.SFTW.Campaign;
    const factoryG2A = !!(campRef && campRef.hasFactoryOption && campRef.hasFactoryOption(2, "A"));
    const factoryG2B = !!(campRef && campRef.hasFactoryOption && campRef.hasFactoryOption(2, "B"));
    let g2aCount = 0;
    let g2bCount = 0;
    for (const u of this.state.units) {
      if (u.faction !== "player" || u.hp <= 0) continue;
      if (factoryG2A && u.sp < u.maxSp) {
        const prev = u.sp;
        u.sp = Math.min(u.maxSp, u.sp + 5);
        if (u.sp > prev) g2aCount++;
      }
      if (factoryG2B && u.hp < u.maxHp) {
        const prev = u.hp;
        u.hp = Math.min(u.maxHp, u.hp + Math.max(1, Math.round(u.maxHp * 0.10)));
        if (u.hp > prev) g2bCount++;
      }
      const pEff = u.partsEffects || {};
      if (pEff.hpRegenPct > 0 && u.hp < u.maxHp) {
        const prev = u.hp;
        u.hp = Math.min(u.maxHp, u.hp + Math.max(1, Math.round(u.maxHp * pEff.hpRegenPct)));
        const gained = u.hp - prev;
        if (gained > 0) {
          R.addLog(`🧩 【${u.pilotName}】強化零件自動回復 +${gained} HP（${u.hp}/${u.maxHp}）！`, false);
        }
      }
      if (pEff.spRegen > 0 && u.sp < u.maxSp) {
        const prev = u.sp;
        u.sp = Math.min(u.maxSp, u.sp + pEff.spRegen);
        const gained = u.sp - prev;
        if (gained > 0) {
          R.addLog(`🧩 【${u.pilotName}】強化零件自動回復 +${gained} SP（${u.sp}/${u.maxSp}）！`, false);
        }
      }
    }
    if (factoryG2A && g2aCount > 0) {
      R.addLog(`🏭 工廠 GRADE 2-A【滾燙紅豆湯補給】：我方 ${g2aCount} 名駕駛員回復 +5 SP！`, false);
    }
    if (factoryG2B && g2bCount > 0) {
      R.addLog(`🏭 工廠 GRADE 2-B【自動補焊系統】：我方 ${g2bCount} 台受損機體回復 10% HP！`, false);
    }

    // 🗼 外婆的試煉塔：波次回合計數、肉鴿每回合 HP／SP 回復 BUFF 與【💢 超時狂暴】警戒！
    if (this.state.stage && this.state.stage.isTowerStage) {
      this.state.towerWaveTurn = (this.state.towerWaveTurn || 1) + 1;
      this.state.towerTotalTurns = (this.state.towerTotalTurns || 1) + 1;
      const tAgg = window.SFTW.Tower ? window.SFTW.Tower.aggregateBuffs(this.state.towerBuffs || {}) : null;
      if (tAgg) {
        let hpHealedCnt = 0;
        let spHealedCnt = 0;
        for (const u of this.state.units) {
          if (u.faction !== "player" || u.hp <= 0) continue;
          if (tAgg.turnHpRegenPct > 0 && u.hp < u.maxHp) {
            const prev = u.hp;
            u.hp = Math.min(u.maxHp, u.hp + Math.max(1, Math.round(u.maxHp * tAgg.turnHpRegenPct)));
            if (u.hp > prev) hpHealedCnt++;
          }
          if (tAgg.turnSpRegen > 0 && u.sp < u.maxSp) {
            const prev = u.sp;
            u.sp = Math.min(u.maxSp, u.sp + tAgg.turnSpRegen);
            if (u.sp > prev) spHealedCnt++;
          }
        }
        if (hpHealedCnt > 0) {
          R.addLog(`🍲 試煉塔 BUFF【百年紅豆湯溫補】：我方 ${hpHealedCnt} 台受損機體回復 ${Math.round(tAgg.turnHpRegenPct * 100)}% HP！`, false);
        }
        if (spHealedCnt > 0) {
          R.addLog(`✨ 試煉塔 BUFF【星光茶會湧泉】：我方 ${spHealedCnt} 名駕駛員回復 +${tAgg.turnSpRegen} SP！`, false);
        }
      }
      const enrageLimit = this.state.stage.towerEnrageLimit || 8;
      if (this.state.towerWaveTurn > enrageLimit) {
        const overTurns = this.state.towerWaveTurn - enrageLimit;
        window.SFTW.AudioAdapter.playAlarm();
        R.addLog(`💢 【超時狂暴生效！】第 ${this.state.towerWave || 1} 波已超時 ${overTurns} 回合，敵全體攻擊力 +${overTurns * 15}%！！`, true);
      } else if (this.state.towerWaveTurn === enrageLimit) {
        R.addLog(`⚠️ 【狂暴最後警告】本回合為第 ${this.state.towerWave || 1} 波最後安全回合（第 ${enrageLimit} 回），下回合敵軍將進入超時狂暴！`, true);
      }
    }

    this.refreshUI();
    await R.showPhaseBanner(this.state.turn, "player");
    window.SFTW.AudioAdapter.playBgm(this.getBattleBgmTrack());
    R.syncAudioUI();

    // 檢查「我方階段開始」特殊事件與增援（例如第 1 話皮諾丘、第 7 話紅帽二號機 RED-02 覺醒增援！）
    await this.checkScriptedEvents("playerPhaseStart", { turn: this.state.turn });
    await this.checkReinforcements("playerPhaseStart", { turn: this.state.turn });

    this.state.busy = false;
    const firstAlly = this.state.units.find(u => u.faction === "player" && u.hp > 0);
    if (firstAlly) {
      this.selectUnit(firstAlly);
    } else {
      this.refreshUI();
    }
  },

  /**
   * 檢查兩名交戰角色是否有專屬「死對頭首次交鋒對話」，每組於該關卡觸發一次
   */
  async playBattleDialogueIfNeeded(unit1, unit2) {
    const list = this.state.stage.battleDialogues || [];
    if (!unit1 || !unit2 || list.length === 0) return;

    for (let i = 0; i < list.length; i++) {
      const bd = list[i];
      const bid = bd.id || `bd_${i}`;
      if (this.state.triggeredBattleDialogues.has(bid)) continue;

      const directMatch = unit1.templateId === bd.unitA && unit2.templateId === bd.unitB;
      const reverseMatch = unit1.templateId === bd.unitB && unit2.templateId === bd.unitA;
      if (!directMatch && !reverseMatch) continue;

      // 可選陣營條件（例如區分豬大哥「敵對狀態」與「說得反水後」的專屬對話）
      if (bd.requireUnitAFaction) {
        const uA = directMatch ? unit1 : unit2;
        if (uA.faction !== bd.requireUnitAFaction) continue;
      }
      if (bd.requireUnitBFaction) {
        const uB = directMatch ? unit2 : unit1;
        if (uB.faction !== bd.requireUnitBFaction) continue;
      }

      this.state.triggeredBattleDialogues.add(bid);
      if (window.SFTW.Campaign && window.SFTW.Campaign.recordBattleDialogue) {
        window.SFTW.Campaign.recordBattleDialogue(this.state.stage.id, bid);
      }
      await window.SFTW.Renderer.playDialogue(bd.dialogue);
      return;
    }
  },

  /**
   * 播放 BOSS 或劇情單位被擊墜當下的立即對話
   */
  async playUnitDefeatDialogue(unit) {
    const map = this.state.stage.unitDefeatDialogues;
    if (!map || !unit) return;
    const key = map[unit.id] ? unit.id : (map[unit.templateId] ? unit.templateId : null);
    if (!key || this.state.triggeredDefeatDialogues.has(key)) return;

    this.state.triggeredDefeatDialogues.add(key);
    await window.SFTW.Renderer.playDialogue(map[key]);
  },

  shouldUnitRetreat(unit) {
    return !!(unit && unit.hp > 0 && unit.retreatHpRatio > 0 && (unit.hp / unit.maxHp) <= unit.retreatHpRatio);
  },

  async playUnitRetreatDialogue(unit) {
    const map = this.state.stage.unitRetreatDialogues;
    if (!map || !unit) return;
    const key = map[unit.id] ? unit.id : (map[unit.templateId] ? unit.templateId : null);
    if (!key) return;
    await window.SFTW.Renderer.playDialogue(map[key]);
  },

  /**
   * 執行關卡內預設的劇情事件（支援「伏兵增援登場＋劇情殺」或「強制大破」且不計修理費、不直接判敗）
   */
  async checkScriptedEvents(triggerType, ctx = {}) {
    const R = window.SFTW.Renderer;
    const list = this.state.stage.scriptedEvents || [];

    for (let i = 0; i < list.length; i++) {
      const ev = list[i];
      const eid = ev.id || `sev_${i}`;
      if (this.state.triggeredScriptedEvents.has(eid)) continue;
      if (ev.trigger !== triggerType) continue;
      if (ev.turn && ev.turn !== (ctx.turn || this.state.turn)) continue;

      if (ev.action === "scriptedDefeatUnit" || ev.action === "ambushAndScriptedDefeat") {
        const target = this.state.units.find(u => u.id === ev.targetUnitId && u.hp > 0);
        const hasSpawn = Array.isArray(ev.spawnUnits) && ev.spawnUnits.length > 0;
        if (!target && !hasSpawn) continue;

        this.state.triggeredScriptedEvents.add(eid);
        const prevBusy = this.state.busy;
        this.state.busy = true;

        // 若為伏兵增援劇情殺，先將伏兵 BOSS 生成至棋盤（確保開場沒先被打死，邏輯 100% 通順！）
        let firstSpawned = null;
        if (hasSpawn) {
          for (const uDef of ev.spawnUnits) {
            const pos = window.SFTW.Grid.findNearestOpenTile(this.state.stage, this.state.units, uDef.x, uDef.y);
            const spawned = window.SFTW.createUnitInstance(
              uDef.id,
              uDef.templateId,
              pos.x,
              pos.y,
              uDef.customName,
              uDef.overrides || {}
            );
            if (window.SFTW.Campaign) window.SFTW.Campaign.discoverUnit(uDef.templateId);
            this.state.units.push(spawned);
            if (!firstSpawned) firstSpawned = spawned;
            R.addLog(`⚠️ 伏兵現身！【${spawned.pilotName}（${spawned.mechName}）】從死角突襲登場！`, true);
          }
        }

        this.state.selectedUnitId = target ? target.id : (firstSpawned ? firstSpawned.id : null);
        this.refreshUI();

        if (target) {
          if (ev.dialogueBefore && ev.dialogueBefore.length) {
            await R.playDialogue(ev.dialogueBefore);
          }

          // 劇情強制大破（不收修理費、標記紅帽進入負傷狀態等待換乘二號機）
          window.SFTW.AudioAdapter.playBoom();
          target.hp = 0;
          target.scriptedDefeat = true;
          if (ev.setRedhoodInjured && !window.SFTW.Campaign.isRedhoodMk2()) {
            window.SFTW.Campaign.setRedhoodState("injured");
          }
          R.addLog(`💥【劇情事件】${target.mechName}（${target.pilotName}）遭黑核砲擊大破，小紅帽負傷緊急撤離戰場！`, true);
          this.state.selectedUnitId = null;
          this.refreshUI();
          await this.sleep(450);

          if (ev.dialogueAfter && ev.dialogueAfter.length) {
            await R.playDialogue(ev.dialogueAfter);
          }
        }
        this.state.busy = prevBusy;
      }
    }
  },

  /**
   * 統一增援事件判定器：
   * - playerPhaseStart：我方階段開始增援（多為我方援軍）
   * - enemyPhaseStart：敵方階段開始增援（標準敵軍增援時機）
   * - onUnitDefeated：擊破特定小BOSS／單位時立即增援
   * - onEnterArea：我方進入特定區域範圍時立即增援
   */
  async checkReinforcements(triggerType, ctx = {}) {
    const R = window.SFTW.Renderer;
    const list = this.state.stage.reinforcements || [];
    let anyTriggered = false;

    let earlyWaveTriggered = false;
    for (let i = 0; i < list.length; i++) {
      const reinf = list[i];
      const rid = reinf.id || `reinf_${i}`;
      if (this.state.triggeredReinforcements.has(rid)) continue;

      const rTrigger = reinf.trigger || (reinf.faction === "enemy" ? "enemyPhaseStart" : "playerPhaseStart");
      const isNoEscortCheck = triggerType === "checkNoEscorts" && reinf.triggerOnNoEscorts;
      if (!isNoEscortCheck && rTrigger !== triggerType) continue;

      let matched = false;
      if (triggerType === "playerPhaseStart" || triggerType === "enemyPhaseStart") {
        matched = reinf.turn === (ctx.turn || this.state.turn);
        // 第 26 話護衛 BOSS 提前清光時，於下一次對應階段（我方階段開頭）自動提前召喚下一波（單次最多提前 1 波避免同回合堆疊）
        if (!matched && reinf.triggerOnNoEscorts && !earlyWaveTriggered) {
          const hasAliveEscort = this.state.units.some(
            u => u.faction === "enemy" && u.hp > 0 && u.templateId !== "matchgirl_p1" && u.templateId !== "matchgirl_p2"
          );
          if (!hasAliveEscort) {
            matched = true;
            earlyWaveTriggered = true;
          }
        }
      } else if (isNoEscortCheck && !earlyWaveTriggered) {
        matched = true;
        earlyWaveTriggered = true;
      } else if (triggerType === "onUnitDefeated" && ctx.unit) {
        matched = (reinf.targetUnitId && reinf.targetUnitId === ctx.unit.id)
          || (reinf.targetTemplateId && reinf.targetTemplateId === ctx.unit.templateId);
      } else if (triggerType === "onEnterArea" && reinf.area && ctx.unit && ctx.unit.faction === "player") {
        const a = reinf.area;
        const inside = ctx.x >= a.minX && ctx.x <= a.maxX && ctx.y >= a.minY && ctx.y <= a.maxY;
        const unitIdOk = !reinf.requireUnitId || ctx.unit.id === reinf.requireUnitId;
        const unitTplOk = !reinf.requireTemplateId || ctx.unit.templateId === reinf.requireTemplateId;
        const aliveReqOk = !reinf.requireAliveTemplateId
          || this.state.units.some(u => u.templateId === reinf.requireAliveTemplateId && u.hp > 0);
        matched = inside && unitIdOk && unitTplOk && aliveReqOk;
      }

      if (!matched) continue;

      this.state.triggeredReinforcements.add(rid);
      anyTriggered = true;

      const prevBusy = this.state.busy;
      this.state.busy = true;

      // 若此事件代表「小紅帽抵達外婆家並換乘紅帽二號機 RED-02」，立即切換狀態並原地換乘（100% 繼承改造與駕駛員屬性！）
      let transformedUnit = null;
      if (reinf.activateRedhoodMk2 && window.SFTW.Campaign) {
        window.SFTW.Campaign.setRedhoodState("mk2");
        window.SFTW.AudioAdapter.playLevelUp();
      }

      if (reinf.transformUnitId) {
        const idx = this.state.units.findIndex(u => u.id === reinf.transformUnitId && u.hp > 0);
        if (idx >= 0) {
          const oldUnit = this.state.units[idx];
          const mk2Inst = window.SFTW.createUnitInstance(
            reinf.transformedUnitId || "u7_redhood_mk2",
            oldUnit.templateId,
            oldUnit.x,
            oldUnit.y,
            null,
            { forceTemplateKey: "redhood_mk2" }
          );
          mk2Inst.hasMoved = false;
          mk2Inst.hasActed = false;
          mk2Inst.justSpawned = true;
          this.state.units.splice(idx, 1, mk2Inst);
          transformedUnit = mk2Inst;
          this.state.selectedUnitId = mk2Inst.id;
          R.addLog(`🔥 換乘啟動！【${mk2Inst.pilotName}】開出傳說後繼機【${mk2Inst.mechName}】（本回合可立刻行動）！`, true);
        }
      }

      // 若此事件負責解除特定友機的劇情 DEBUFF（例如第 5 話奪回勇氣胸章，獅子解除怯懦並直接回滿 HP！）
      if (reinf.clearDebuffTemplateId && window.SFTW.clearStatDebuff) {
        const debuffedUnit = this.state.units.find(
          u => u.templateId === reinf.clearDebuffTemplateId && u.faction === "player" && u.hp > 0
        );
        if (debuffedUnit) {
          window.SFTW.clearStatDebuff(debuffedUnit, reinf.fullHealOnClearDebuff !== false);
          debuffedUnit.justSpawned = true;
          window.SFTW.AudioAdapter.playLevelUp();
          R.addLog(`✨ 勇氣覺醒！【${debuffedUnit.pilotName}（${debuffedUnit.mechName}）】解除減半狀態，全能力恢復 100% 且 HP 全滿（${debuffedUnit.hp}/${debuffedUnit.maxHp}）！`, true);
        }
      }

      // 若此事件負責解除後方待命敵軍的守備鎖定（例如大野狼＋身邊 2 隻狼親衛在副官倒下後全軍出擊！）
      if (reinf.releaseAllHoldEnemies) {
        let releasedCount = 0;
        for (const u of this.state.units) {
          if (u.faction === "enemy" && u.hp > 0 && u.holdPosition) {
            u.holdPosition = false;
            releasedCount++;
          }
        }
        if (releasedCount > 0) {
          R.addLog(`🚨 後方待命的大野狼與狼形親衛隊（共 ${releasedCount} 機）解除待命，全面展開總攻！！`, true);
        }
      }

      const uList = reinf.units ? reinf.units : (reinf.unit ? [reinf.unit] : []);
      let lastSpawned = transformedUnit;
      const deadAnchor = (ctx && ctx.unit) ? { x: ctx.unit.x, y: ctx.unit.y } : null;
      for (const uDef of uList) {
        const targetX = ((uDef.spawnAtDeadUnit || uDef.nearDeadUnit || reinf.spawnNearDeadUnit) && deadAnchor)
          ? deadAnchor.x
          : uDef.x;
        const targetY = ((uDef.spawnAtDeadUnit || uDef.nearDeadUnit || reinf.spawnNearDeadUnit) && deadAnchor)
          ? deadAnchor.y
          : uDef.y;
        const pos = window.SFTW.Grid.findNearestOpenTile(this.state.stage, this.state.units, targetX, targetY);
        const newUnit = window.SFTW.createUnitInstance(
          uDef.id,
          uDef.templateId,
          pos.x,
          pos.y,
          uDef.customName,
          { ...(uDef.overrides || {}), _stageId: this.state.stage.id }
        );
        // 三周目第 25 話二階段外婆同樣改名為「寒冬幻火複製體」
        if (
          this.state.stage.id === 25 &&
          newUnit.faction === "enemy" &&
          (newUnit.id === "u25_boss_grandma_p2" || newUnit.templateId === "grandma_boss_p2") &&
          window.SFTW.Campaign &&
          window.SFTW.Campaign.getPlaythroughCount &&
          window.SFTW.Campaign.getPlaythroughCount() >= 3 &&
          window.SFTW.Campaign.data &&
          window.SFTW.Campaign.data.grandmaAllyUnlocked
        ) {
          newUnit.pilotName = "格林老奶奶（寒冬幻火複製體・覺醒）";
          newUnit.mechName = "百年大鍋皇・幻火複製型";
        }
        // 第 26 話二階段登場時更新即時目標文字，清楚指引 4 人說得破盾！
        if (newUnit.id === "u26_boss_matchgirl_p2") {
          this.state.dynamicObjectiveText = "🕯️ 心防結界展開：請操作 4 位不同角色相鄰執行【💬 溫柔說得】（0 / 4）解除結界！";
        }
        newUnit.justSpawned = true;
        if (window.SFTW.Campaign) {
          window.SFTW.Campaign.discoverUnit((uDef.overrides && (uDef.overrides.codexId || uDef.overrides.forceTemplateKey)) || uDef.templateId);
        }
        this.state.units.push(newUnit);
        if (newUnit.faction === "player" && this.state.deployedTemplateIds) {
          this.state.deployedTemplateIds.add(newUnit.templateId);
        }
        lastSpawned = newUnit;
        const tag = newUnit.faction === "player"
          ? "✨ 我方增援"
          : (uDef.spawnAtDeadUnit ? "💢 BOSS 變身暴走" : "⚠️ 敵軍增援");
        const buffNote = newUnit.statBuff ? `【${newUnit.statBuff.label}】` : "";
        R.addLog(`${tag}【${newUnit.pilotName}／${newUnit.mechName}】${buffNote}登場！`, true);
      }
      if (uList.some(u => u.spawnAtDeadUnit)) {
        window.SFTW.AudioAdapter.playAlarm();
      }

      // 若此事件附帶我方全軍聲援士氣回復（例如第 25 話最終戰外婆 2 階段，全體夥伴熱血集結 HP/SP 全滿！）
      if (reinf.healAllAlliesFull) {
        for (const ally of this.state.units) {
          if (ally.faction === "player" && ally.hp > 0) {
            ally.hp = ally.maxHp;
            ally.sp = ally.maxSp;
            if (ally.twinSpMap && ally.transformPair) {
              const pairEff = window.SFTW.Campaign ? window.SFTW.Campaign.getPilotProgress(ally.transformPair) : null;
              ally.twinSpMap[ally.templateId] = ally.maxSp;
              if (pairEff) ally.twinSpMap[ally.transformPair] = pairEff.maxSp;
            }
          }
        }
        window.SFTW.AudioAdapter.playLevelUp();
        R.addLog(`✨ 童話大陸羈絆全開！我方全體機體 HP 與 SP 全數回復 100%！！`, true);
      }

      if (lastSpawned) this.state.selectedUnitId = lastSpawned.id;
      this.refreshUI();
      if (reinf.dialogue && reinf.dialogue.length) {
        await R.playDialogue(reinf.dialogue);
      }

      // 若開出二號機對話後緊接著觸發「大野狼率領手下強襲增援」，立刻於盤面生成並播放增援對話！
      if (Array.isArray(reinf.enemyReinforcements) && reinf.enemyReinforcements.length > 0) {
        window.SFTW.AudioAdapter.playAlarm();
        for (const eDef of reinf.enemyReinforcements) {
          const ePos = window.SFTW.Grid.findNearestOpenTile(this.state.stage, this.state.units, eDef.x, eDef.y);
          const eUnit = window.SFTW.createUnitInstance(
            eDef.id,
            eDef.templateId,
            ePos.x,
            ePos.y,
            eDef.customName,
            { ...(eDef.overrides || {}), _stageId: this.state.stage.id }
          );
          eUnit.justSpawned = true;
          if (window.SFTW.Campaign) window.SFTW.Campaign.discoverUnit(eDef.templateId);
          this.state.units.push(eUnit);
          R.addLog(`⚠️ 敵軍增援【${eUnit.pilotName}／${eUnit.mechName}】緊急殺到！`, true);
        }
        this.refreshUI();
        await this.sleep(360);
        if (reinf.enemyDialogue && reinf.enemyDialogue.length) {
          await R.playDialogue(reinf.enemyDialogue);
        }
      }

      for (const u of this.state.units) u.justSpawned = false;
      if (transformedUnit) this.state.selectedUnitId = transformedUnit.id;
      this.refreshUI();
      this.state.busy = prevBusy;
    }

    return anyTriggered;
  },

  handleUnitDestroyed(unit, killer = null) {
    const R = window.SFTW.Renderer;
    const isTowerBattle = !!(this.state && this.state.stage && this.state.stage.isTowerStage);
    if (isTowerBattle) {
      if (unit.faction === "enemy") {
        this.state.defeatedEnemies++;
        this.state.towerTotalKills = (this.state.towerTotalKills || 0) + 1;
        const killerSkillProf = (killer && killer.faction === "player" && window.SFTW.getUnitSkillProfile)
          ? window.SFTW.getUnitSkillProfile(killer)
          : null;
        const killerSk = killerSkillProf && killerSkillProf.eff ? killerSkillProf.eff : null;
        if (killer && killer.faction === "player" && killerSk) {
          if (killerSk.postKillShieldPct > 0) {
            killer.lionRoarShieldPct = killerSk.postKillShieldPct;
            R.addLog(`🦁 【${killer.pilotName}】發動【覺醒獅吼】！本回合下一次受擊傷害 -${Math.round(killerSk.postKillShieldPct * 100)}%！`, false);
          }
          if (killerSk.firstKillSpGain > 0 && !killer.usedFirstKillSpThisStage) {
            killer.usedFirstKillSpThisStage = true;
            const prevSp = killer.sp;
            killer.sp = Math.min(killer.maxSp, killer.sp + killerSk.firstKillSpGain);
            if (killer.sp > prevSp) {
              R.addLog(`🦁 【${killer.pilotName}】本波首次擊墜觸發【覺醒獅吼】：回復 +${killer.sp - prevSp} SP！`, true);
            }
          }
        }
        R.addLog(`💥 【試煉塔擊破】${unit.pilotName}（${unit.mechName}）已被擊墜！（累計擊破 ${this.state.towerTotalKills} 機）`, true);
        return null;
      } else {
        this.state.destroyedAllies.push({
          mechName: unit.mechName,
          pilotName: unit.pilotName,
          repairCost: 0
        });
        if (!Array.isArray(this.state.towerDeadAllies)) this.state.towerDeadAllies = [];
        const baseTid = unit.templateId === "gretel" ? "hansel" : unit.templateId;
        if (!this.state.towerDeadAllies.some(d => d.templateId === baseTid)) {
          this.state.towerDeadAllies.push({
            templateId: baseTid,
            pilotName: unit.pilotName,
            mechName: unit.mechName,
            id: unit.id
          });
        }
        R.addLog(`💀 【試煉塔陣亡】${unit.pilotName}（${unit.mechName}）已陣亡！（波間不自動復活，需抽中稀有復活 BUFF 方可重返戰場）`, true);
        return null;
      }
    }
    if (unit.faction === "enemy") {
      this.state.defeatedEnemies++;
      const baseBounty = unit.bounty || 0;
      const isBossEnemy = !!(unit.isBoss || unit.bossTier === "sub" || unit.bossTier === "main");
      const isLuck = !!(killer && killer.faction === "player" && killer.buffs && killer.buffs.luck);
      const killerAce = (killer && killer.faction === "player" && window.SFTW.getActiveAceBonus)
        ? window.SFTW.getActiveAceBonus(killer)
        : null;
      const aceGoldBonusPct = (killerAce && killerAce.effects && killerAce.effects.goldBonusPct)
        ? killerAce.effects.goldBonusPct
        : 0;
      const partGoldBonusPct = (killer && killer.faction === "player" && killer.partsEffects && killer.partsEffects.goldBonusPct)
        ? killer.partsEffects.goldBonusPct
        : 0;
      const killerSkillProf = (killer && killer.faction === "player" && window.SFTW.getUnitSkillProfile)
        ? window.SFTW.getUnitSkillProfile(killer)
        : null;
      const killerSk = killerSkillProf && killerSkillProf.eff ? killerSkillProf.eff : null;
      let skillGoldBonusPct = 0;
      if (killerSk) {
        if (killerSk.goldBonusPct > 0) skillGoldBonusPct += killerSk.goldBonusPct;
        if (isBossEnemy && killerSk.bossGoldBonusPct > 0) skillGoldBonusPct += killerSk.bossGoldBonusPct;
      }
      // 資金加成嚴格採「加法疊加」：基礎 1.0 + 幸運(+1.0) + ACE + 強化零件 + 固有/共通技能
      const totalGoldMult = 1 + (isLuck ? 1 : 0) + aceGoldBonusPct + partGoldBonusPct + skillGoldBonusPct;
      const bounty = Math.round(baseBounty * totalGoldMult);
      if (isLuck) {
        killer.buffs.luck = false;
      }
      this.state.stageGoldEarned += bounty;
      const newTotalGold = window.SFTW.Campaign.addGold(bounty);

      // 🧪 擊破獲得全隊共用 PP（嚴格採「加法疊加」：基礎 × (1 + 雙零件 + 共通技能 + 固有特技 + ACE)）
      const ppRes = window.SFTW.getEffectiveKillPP
        ? window.SFTW.getEffectiveKillPP(killer, unit, this.state.stage ? this.state.stage.id : null)
        : { basePP: 15, finalPP: 15, bonusPct: 0, breakdown: [] };
      const ppGain = ppRes.finalPP;
      this.state.stagePpEarned = (this.state.stagePpEarned || 0) + ppGain;
      const newTotalPP = window.SFTW.Campaign.addPP ? window.SFTW.Campaign.addPP(ppGain) : 0;

      // 🦁 膽小獅【覺醒獅吼】：擊墜後本回合下次受擊 -15%，本關首次擊墜回復 +8 SP
      if (killer && killer.faction === "player" && killerSk) {
        if (killerSk.postKillShieldPct > 0) {
          killer.lionRoarShieldPct = killerSk.postKillShieldPct;
          R.addLog(`🦁 【${killer.pilotName}】發動【覺醒獅吼】！本回合下一次受擊傷害 -${Math.round(killerSk.postKillShieldPct * 100)}%！`, false);
        }
        if (killerSk.firstKillSpGain > 0 && !killer.usedFirstKillSpThisStage) {
          killer.usedFirstKillSpThisStage = true;
          const prevSp = killer.sp;
          killer.sp = Math.min(killer.maxSp, killer.sp + killerSk.firstKillSpGain);
          if (killer.sp > prevSp) {
            R.addLog(`🦁 【${killer.pilotName}】本關首次擊墜觸發【覺醒獅吼】：回復 +${killer.sp - prevSp} SP！`, true);
          }
        }
      }

      // 🎁 擊破強化零件掉落（小怪／小王／大王）
      let droppedPart = null;
      if (unit.dropPartId && window.SFTW.getPartInfo) {
        const pInfo = window.SFTW.getPartInfo(unit.dropPartId);
        if (pInfo && window.SFTW.Campaign.addPart) {
          window.SFTW.Campaign.addPart(pInfo.id, 1);
          droppedPart = pInfo;
          if (!Array.isArray(this.state.stageDroppedParts)) this.state.stageDroppedParts = [];
          this.state.stageDroppedParts.push(pInfo);
        }
      }

      const bonusTags = [];
      if (isLuck) bonusTags.push("🍀 幸運 +100%");
      if (aceGoldBonusPct > 0) bonusTags.push(`👑 ${killerAce.name} +${Math.round(aceGoldBonusPct * 100)}%`);
      if (partGoldBonusPct > 0) bonusTags.push(`🧩 零件 +${Math.round(partGoldBonusPct * 100)}%`);
      if (skillGoldBonusPct > 0) bonusTags.push(`⭐ 技能 +${Math.round(skillGoldBonusPct * 100)}%`);
      const luckTag = bonusTags.length > 0 ? ` 【${bonusTags.join(" ＋ ")} ＝ ×${totalGoldMult.toFixed(2).replace(/\.00$/, "")}】` : "";
      const ppBonusTag = ppRes.bonusPct > 0 ? `（${ppRes.breakdown.join("＋")}＝×${(1 + ppRes.bonusPct).toFixed(2).replace(/\.00$/, "")}）` : "";
      const partLog = droppedPart ? ` 🎁 獲得零件【${droppedPart.icon} ${droppedPart.name}】！` : "";
      R.addLog(`💥 ${unit.pilotName}（${unit.mechName}）被擊墜！${luckTag}💰 +${bounty.toLocaleString()} G ｜ 🧪 +${ppGain} PP${ppBonusTag}（總 PP ${newTotalPP.toLocaleString()}）！${partLog}`, true);
      return {
        bounty,
        baseBounty,
        isLuck,
        aceGoldBonusPct,
        aceGoldName: aceGoldBonusPct > 0 ? killerAce.name : null,
        partGoldBonusPct,
        skillGoldBonusPct,
        totalGoldMult,
        newTotalGold,
        ppGain,
        ppBase: ppRes.basePP,
        ppBonusPct: ppRes.bonusPct,
        newTotalPP,
        droppedPart
      };
    } else {
      const repairCost = unit.repairCost || 0;
      this.state.destroyedAllies.push({
        mechName: unit.mechName,
        pilotName: unit.pilotName,
        repairCost
      });
      R.addLog(`💥 ${unit.pilotName}（${unit.mechName}）被擊墜！（修理費 ${repairCost.toLocaleString()} G）`, true);
      return { repairCost };
    }
  },

  grantCombatExp(ally, enemy, enemyKilled) {
    const R = window.SFTW.Renderer;
    const expGained = window.SFTW.Combat.calculateExpGain(ally, enemy, enemyKilled);
    const res = window.SFTW.Campaign.addPilotExp(ally.templateId, expGained);
    if (!res) return null;

    ally.level = res.newLevel;
    ally.exp = res.currentExp;
    ally.maxSp = res.maxSp;
    if (window.SFTW.getUnlockedSpiritsForLevel) {
      const aTpl = window.SFTW.getActiveTemplate ? window.SFTW.getActiveTemplate(ally.templateId) : window.SFTW.UnitTemplates[ally.templateId];
      if (aTpl) ally.spirits = window.SFTW.getUnlockedSpiritsForLevel(aTpl, ally.level);
    }
    if (ally.statDebuff) {
      const mult = ally.statDebuff.multiplier || 0.5;
      const halved = {};
      for (const k of Object.keys(res.stats)) {
        halved[k] = Math.max(1, Math.round(res.stats[k] * mult));
      }
      ally.pilotStats = halved;
      if (ally._preDebuffStats) ally._preDebuffStats.pilotStats = { ...res.stats };
    } else {
      ally.pilotStats = { ...res.stats };
    }

    // 🏆 擊破數統計與 50 擊破 ACE 特殊能力覺醒檢測！
    if (enemyKilled) {
      const killRes = window.SFTW.Campaign.addPilotKill(ally.templateId, 1);
      if (killRes) {
        ally.kills = killRes.kills;
        ally.isAce = killRes.isAce;
        R.addLog(`💀 【${ally.pilotName}】擊破數 +1（累計 ${killRes.kills} 台）！`, killRes.justReachedAce);
        if (killRes.justReachedAce) {
          window.SFTW.AudioAdapter.playLevelUp();
          // 若覺醒附帶永久移動力加成（例：豬大哥移動 +1），立即套用至場上實例
          if (killRes.aceBonus && killRes.aceBonus.effects && killRes.aceBonus.effects.moveBonus) {
            ally.move = (ally.move || 4) + killRes.aceBonus.effects.moveBonus;
          }
          if (killRes.sharedWithPair && killRes.pairAceBonus) {
            const pairTpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[killRes.pairId];
            const pairName = pairTpl ? pairTpl.pilotName : "搭檔";
            R.addLog(`👑 雙核 ACE 王牌同步覺醒！【${ally.pilotName}】＆【${pairName}】共享達成 ${window.SFTW.ACE_KILL_THRESHOLD || 50} 擊破，雙雙解鎖【${killRes.aceBonus.name}】＆【${killRes.pairAceBonus.name}】！`, true);
          } else {
            R.addLog(`👑 ACE 王牌覺醒！【${ally.pilotName}】達成 ${window.SFTW.ACE_KILL_THRESHOLD || 50} 擊破，解鎖王牌特殊能力【${killRes.aceBonus.name}】！`, true);
          }
        }
      }
    }

    R.addLog(`⭐ ${ally.pilotName} 獲得 ${expGained} EXP！`, res.leveledUp);
    if (res.leveledUp) {
      const gainStr = window.SFTW.PilotStatMeta
        .filter(m => res.statGains[m.key] > 0)
        .map(m => `${m.label}+${res.statGains[m.key]}`)
        .join("、");
      R.addLog(`🎉 ${ally.pilotName} 升級！Lv.${res.oldLevel} → Lv.${res.newLevel}（${gainStr}）`, true);
      if (res.newlyUnlockedSpirits && res.newlyUnlockedSpirits.length > 0) {
        const spNames = res.newlyUnlockedSpirits.map(x => `${x.spirit.icon}【${x.spirit.name}】`).join("、");
        R.addLog(`✨ ${ally.pilotName} 習得新精神力：${spNames}！`, true);
      }
    }
    return res;
  },

  buildSettlement(deductRepair) {
    const goldEarned = this.state.stageGoldEarned || 0;
    const destroyedAllies = this.state.destroyedAllies || [];
    const totalRepairCost = destroyedAllies.reduce((sum, u) => sum + (u.repairCost || 0), 0);
    const repairCharged = deductRepair ? totalRepairCost : 0;

    // 👑 通關專屬 ACE 獎金＆PP（例：錫鐵人【鋼鐵紅心】出擊並通關額外獲得 +10,000 G 與 +80 PP！）
    const aceClearBonuses = [];
    let totalAceClearGold = 0;
    let totalAceClearPP = 0;
    if (deductRepair && window.SFTW.Campaign) {
      const deployedSet = new Set(this.state.deployedTemplateIds || []);
      for (const u of (this.state.units || [])) {
        if (u && u.faction === "player" && u.templateId) {
          deployedSet.add(u.templateId);
        }
      }
      for (const tid of deployedSet) {
        const ace = window.SFTW.getActiveAceBonus ? window.SFTW.getActiveAceBonus(tid) : null;
        const goldAmt = (ace && ace.effects && ace.effects.stageClearGoldBonus > 0) ? ace.effects.stageClearGoldBonus : 0;
        const ppAmt = (ace && ace.effects && ace.effects.stageClearPpBonus > 0) ? ace.effects.stageClearPpBonus : 0;
        if (goldAmt > 0 || ppAmt > 0) {
          const tpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[tid];
          const pilotName = tpl ? tpl.pilotName : tid;
          if (goldAmt > 0) {
            window.SFTW.Campaign.addGold(goldAmt);
            totalAceClearGold += goldAmt;
          }
          if (ppAmt > 0 && window.SFTW.Campaign.addPP) {
            window.SFTW.Campaign.addPP(ppAmt);
            totalAceClearPP += ppAmt;
          }
          aceClearBonuses.push({ templateId: tid, pilotName, aceName: ace.name, amount: goldAmt, ppAmount: ppAmt });
          if (window.SFTW.Renderer && window.SFTW.Renderer.addLog) {
            const ppTxt = ppAmt > 0 ? `、+${ppAmt} PP` : "";
            window.SFTW.Renderer.addLog(`👑 【${pilotName}】王牌《${ace.name}》出擊通關獎勵：+${goldAmt.toLocaleString()} G${ppTxt}！`, true);
          }
        }
      }
    }

    // 🛡️ 零損機通關操作獎勵：+50 PP（無我方機體被擊墜並勝利通關）
    let zeroLossPpBonus = 0;
    if (deductRepair && destroyedAllies.length === 0 && window.SFTW.Campaign && window.SFTW.Campaign.addPP) {
      zeroLossPpBonus = window.SFTW.ZERO_LOSS_PP_BONUS || 50;
      window.SFTW.Campaign.addPP(zeroLossPpBonus);
      if (window.SFTW.Renderer && window.SFTW.Renderer.addLog) {
        window.SFTW.Renderer.addLog(`🛡️ 零損機完美通關獎勵：🧪 +${zeroLossPpBonus} PP！`, true);
      }
    }

    // 🏭 工廠 GRADE 1 過關結算分紅（多周目累加開放後，A／B／C 可同時觸發！）
    let factoryG1Choice = null;
    let factoryG1Name = "";
    const factoryG1Entries = [];
    let factoryBonusGold = 0;
    let factoryBonusPP = 0;
    const stageDamageDealt = Math.max(0, Math.round(this.state.stageDamageDealt || 0));
    const stageKills = Math.max(0, Math.round(this.state.defeatedEnemies || 0));
    if (deductRepair && window.SFTW.Campaign) {
      const g1List = window.SFTW.Campaign.getFactoryGradeChoices
        ? window.SFTW.Campaign.getFactoryGradeChoices(1)
        : (window.SFTW.Campaign.getFactoryChoice && window.SFTW.Campaign.getFactoryChoice(1) ? [window.SFTW.Campaign.getFactoryChoice(1)] : []);
      if (g1List.length > 0) {
        factoryG1Choice = g1List[0];
        for (const g1 of g1List) {
          const optMeta = window.SFTW.getFactoryOptionMeta ? window.SFTW.getFactoryOptionMeta(1, g1) : null;
          const optName = optMeta ? optMeta.name : `GRADE 1-${g1}`;
          if (!factoryG1Name) factoryG1Name = optName;
          let entryGold = 0;
          let entryPP = 0;
          if (g1 === "A") {
            entryGold = Math.floor(stageDamageDealt / 20);
          } else if (g1 === "B") {
            entryPP = stageKills * 10;
          } else if (g1 === "C") {
            entryGold = Math.floor(stageDamageDealt / 40);
            entryPP = stageKills * 5;
          }
          factoryBonusGold += entryGold;
          factoryBonusPP += entryPP;
          factoryG1Entries.push({
            key: g1,
            name: optName,
            gold: entryGold,
            pp: entryPP
          });
        }
        if (factoryBonusGold > 0) window.SFTW.Campaign.addGold(factoryBonusGold);
        if (factoryBonusPP > 0) window.SFTW.Campaign.addPP(factoryBonusPP);
      }
    }

    if (repairCharged > 0) {
      window.SFTW.Campaign.addGold(-repairCharged);
    }

    return {
      goldEarned,
      aceClearBonuses,
      totalAceClearGold,
      totalAceClearPP,
      zeroLossPpBonus,
      factoryG1Choice,
      factoryG1Name,
      factoryG1Entries,
      factoryBonusGold,
      factoryBonusPP,
      stageDamageDealt,
      stageKills,
      stagePpEarned: this.state.stagePpEarned || 0,
      stageDroppedParts: (this.state.stageDroppedParts || []).slice(),
      destroyedAllies,
      totalRepairCost,
      repairCharged,
      netGold: goldEarned + totalAceClearGold + factoryBonusGold - repairCharged,
      currentGold: window.SFTW.Campaign.getGold(),
      currentPP: window.SFTW.Campaign.getPP ? window.SFTW.Campaign.getPP() : 0
    };
  },

  /**
   * 由格納室或戰場安全返回遊戲主標題畫面（試煉塔自動走獨立退出流程，主線保留存檔進度）
   */
  returnToTitleScreen() {
    const R = window.SFTW.Renderer;
    this.intermissionState.detailOpen = false;
    this.intermissionState.transferPartId = null;
    if (R.closeIntermissionDetailModal) R.closeIntermissionDetailModal();
    if (R.closeSortieModal) R.closeSortieModal();
    if (R.els.resultModal) R.els.resultModal.classList.add("hidden");

    const isTower = !!(
      (window.SFTW.Campaign && window.SFTW.Campaign.isInTowerMode && window.SFTW.Campaign.isInTowerMode()) ||
      (this.state && this.state.stage && this.state.stage.isTowerStage)
    );
    if (isTower && typeof this.exitTowerToTitle === "function") {
      if (this.state && this.state.stage && this.state.stage.isTowerStage && !this.state.ended && typeof this.saveTowerProgress === "function") {
        this.saveTowerProgress("manual_exit");
      }
      this.exitTowerToTitle();
      return;
    }

    if (R.els.intermissionOverlay) R.els.intermissionOverlay.classList.add("hidden");
    if (R.els.titleOverlay) R.els.titleOverlay.classList.remove("hidden");
    if (R.updateContinueButton) R.updateContinueButton();
    if (R.renderTitleFlowchartPreview) R.renderTitleFlowchartPreview();
    if (window.SFTW.AudioAdapter && window.SFTW.AudioAdapter.playBgm) {
      window.SFTW.AudioAdapter.playBgm("title");
    }
    if (R.syncAudioUI) R.syncAudioUI();
  },

  openIntermission(defaultTab = "mechs", showAutoSaveToast = true) {
    this.intermissionState.tab = defaultTab;
    this.intermissionState.detailOpen = false;
    this.intermissionState.sortKey = "default";
    this.intermissionState.sortDir = "desc";
    const isTowerPrep = !!(window.SFTW.Campaign && window.SFTW.Campaign.isInTowerMode && window.SFTW.Campaign.isInTowerMode());
    const nextStId = this.intermissionState.selectedStageId || 1;
    if (!isTowerPrep) {
      // 進入格納室時嚴格把關名單（杜絕任何未入隊機體提早出現！）並清除戰場快照
      if (window.SFTW.Campaign.sanitizeRoster) {
        window.SFTW.Campaign.sanitizeRoster(nextStId);
      }
      window.SFTW.Campaign.clearBattleSnapshot();
      window.SFTW.Campaign.recordLastPlayed(nextStId, "intermission");
      window.SFTW.Renderer.updateContinueButton();
    } else {
      if (this.intermissionState.factorySubTab === "training") {
        this.intermissionState.factorySubTab = "skills";
      }
    }
    window.SFTW.AudioAdapter.playIntermissionOpen();
    window.SFTW.AudioAdapter.playBgm("intermission");
    window.SFTW.Renderer.syncAudioUI();
    window.SFTW.Renderer.els.intermissionOverlay.classList.remove("hidden");
    this.renderIntermissionView();
    if (showAutoSaveToast) {
      window.SFTW.Renderer.showSaveToast(
        isTowerPrep
          ? "🗼 已進入《外婆的試煉塔》完全體專屬整備室（與主線完全隔離）"
          : "💾 已自動存檔：格納室整備進度"
      );
    }
  },

  openFullBonusSelector(templateId) {
    const R = window.SFTW.Renderer;
    R.openFullBonusModal(templateId, (uid, bonusId) => {
      const res = window.SFTW.Campaign.setFullUpgradeBonus(uid, bonusId);
      if (res.ok) {
        window.SFTW.AudioAdapter.playLevelUp();
        R.closeFullBonusModal();
        this.renderIntermissionView();
      }
    });
  },

  renderIntermissionView() {
    window.SFTW.Renderer.renderIntermission(
      this.intermissionState.tab,
      this.intermissionState.selectedMechId,
      this.intermissionState.selectedStageId,
      {
        onOpenDetail: (uid) => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.detailOpen = true;
          this.intermissionState.detailId = uid;
          this.intermissionState.transferPartId = null;
          if (this.intermissionState.tab === "upgrade") {
            this.intermissionState.selectedMechId = uid;
          } else if (this.intermissionState.tab === "factory") {
            this.intermissionState.selectedSkillPilotId = uid;
            this.intermissionState.selectedSkillSlotIdx = null;
          } else if (this.intermissionState.tab === "parts") {
            const eq = window.SFTW.Campaign.getEquippedParts ? window.SFTW.Campaign.getEquippedParts(uid) : [null, null];
            this.intermissionState.partSlotIdx = !eq[0] ? 0 : (!eq[1] ? 1 : 0);
          }
          this.renderIntermissionView();
        },
        onSwitchDetail: (uid) => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.detailOpen = true;
          this.intermissionState.detailId = uid;
          this.intermissionState.transferPartId = null;
          if (this.intermissionState.tab === "upgrade") {
            this.intermissionState.selectedMechId = uid;
          } else if (this.intermissionState.tab === "factory") {
            this.intermissionState.selectedSkillPilotId = uid;
            this.intermissionState.selectedSkillSlotIdx = null;
          } else if (this.intermissionState.tab === "parts") {
            const eq = window.SFTW.Campaign.getEquippedParts ? window.SFTW.Campaign.getEquippedParts(uid) : [null, null];
            this.intermissionState.partSlotIdx = !eq[0] ? 0 : (!eq[1] ? 1 : 0);
          }
          this.renderIntermissionView();
        },
        onSelectPartSlot: (slotIdx) => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.partSlotIdx = Number(slotIdx) === 1 ? 1 : 0;
          this.intermissionState.transferPartId = null;
          this.renderIntermissionView();
        },
        onChangePartPage: (pageIdx) => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.partPage = Math.max(0, Number(pageIdx) || 0);
          this.intermissionState.transferPartId = null;
          this.renderIntermissionView();
        },
        onOpenPartTransfer: (partId) => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.transferPartId = partId || null;
          this.renderIntermissionView();
        },
        onCancelPartTransfer: () => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.transferPartId = null;
          this.renderIntermissionView();
        },
        onTransferPart: (fromUid, fromSlotIdx, toUid, toSlotIdx, partId) => {
          const unRes = window.SFTW.Campaign.unequipPart(fromUid, fromSlotIdx);
          if (!unRes || !unRes.ok) {
            window.SFTW.Renderer.showSaveToast("⚠️ 無法拆下原機體零件");
            return;
          }
          const eqRes = window.SFTW.Campaign.equipPart(toUid, toSlotIdx, partId);
          if (eqRes && eqRes.ok) {
            window.SFTW.AudioAdapter.playUpgrade();
            const fromTpl = window.SFTW.getActiveTemplate ? window.SFTW.getActiveTemplate(fromUid) : null;
            const info = window.SFTW.getPartInfo ? window.SFTW.getPartInfo(partId) : null;
            window.SFTW.Renderer.showSaveToast(`🔄 已從【${fromTpl ? fromTpl.mechName : fromUid}】拆下並裝備【${info ? info.name : partId}】！`);
            this.intermissionState.transferPartId = null;
            const eqAfter = window.SFTW.Campaign.getEquippedParts ? window.SFTW.Campaign.getEquippedParts(toUid) : [null, null];
            if (toSlotIdx === 0 && !eqAfter[1]) this.intermissionState.partSlotIdx = 1;
            this.renderIntermissionView();
          } else {
            // 若裝備失敗則還原回原機體避免遺失
            window.SFTW.Campaign.equipPart(fromUid, fromSlotIdx, partId);
            if (eqRes && eqRes.reason) window.SFTW.Renderer.showSaveToast(`⚠️ ${eqRes.reason}`);
          }
        },
        onCloseDetail: () => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.detailOpen = false;
          window.SFTW.Renderer.closeIntermissionDetailModal();
          this.renderIntermissionView();
        },
        onSortList: (key) => {
          window.SFTW.AudioAdapter.playClick();
          if (this.intermissionState.sortKey === key) {
            this.intermissionState.sortDir = this.intermissionState.sortDir === "desc" ? "asc" : "desc";
          } else {
            this.intermissionState.sortKey = key;
            this.intermissionState.sortDir = key === "default" ? "asc" : "desc";
          }
          this.renderIntermissionView();
        },
        onSelectMech: (uid) => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.selectedMechId = uid;
          this.renderIntermissionView();
        },
        onBuyUpgrade: (uid, statKey) => {
          const res = window.SFTW.Campaign.purchaseUpgrade(uid, statKey);
          if (res.ok) {
            window.SFTW.AudioAdapter.playUpgrade();
            this.renderIntermissionView();
            if (res.justCompletedMaster75) {
              window.SFTW.AudioAdapter.playLevelUp();
              const tpl = window.SFTW.getActiveTemplate ? window.SFTW.getActiveTemplate(uid) : (window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[uid]);
              const mName = tpl ? tpl.mechName : uid;
              window.SFTW.Renderer.showSaveToast(`🌟 【${mName}】達成 75 格滿改！神匠 BONUS 覺醒：全武裝傷害 +500！！`);
            } else if (res.justCompletedFull || res.justCompletedFull25) {
              window.SFTW.AudioAdapter.playLevelUp();
              this.openFullBonusSelector(uid);
            }
          }
        },
        onOpenFullBonus: (uid) => {
          window.SFTW.AudioAdapter.playClick();
          this.openFullBonusSelector(uid);
        },
        onSelectCodexSubTab: (sub) => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.codexSubTab = sub;
          this.renderIntermissionView();
        },
        onSetPilotKills: (uid, kills) => {
          if (window.SFTW.isTestToolEnabled && !window.SFTW.isTestToolEnabled("pilotKillTools")) return;
          const res = window.SFTW.Campaign.setPilotKills(uid, kills);
          if (res) {
            if (res.isAce) window.SFTW.AudioAdapter.playLevelUp();
            else window.SFTW.AudioAdapter.playClick();
            const tpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[uid];
            const name = tpl ? tpl.pilotName : uid;
            const pairNote = res.sharedWithPair ? "（糖果屋兄妹同步）" : "";
            window.SFTW.Renderer.showSaveToast(`🧪 【${name}】擊破數已設為 ${res.kills} 台${res.isAce ? "（👑 ACE 已覺醒！）" : ""}${pairNote}`);
            this.renderIntermissionView();
          }
        },
        onSetAllPilotKills: (kills) => {
          if (window.SFTW.isTestToolEnabled && !window.SFTW.isTestToolEnabled("pilotKillTools")) return;
          const next = window.SFTW.Campaign.setAllPilotKills(kills);
          if (next >= (window.SFTW.ACE_KILL_THRESHOLD || 50)) {
            window.SFTW.AudioAdapter.playLevelUp();
          } else {
            window.SFTW.AudioAdapter.playClick();
          }
          window.SFTW.Renderer.showSaveToast(`🧪 全隊擊破數已統一設為 ${next} 台${next >= 50 ? "（👑 全員 ACE！）" : ""}`);
          this.renderIntermissionView();
        },
        onOpenCommonSkillShop: (uid, slotIdx = null) => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.tab = "factory";
          this.intermissionState.factorySubTab = "skills";
          if (uid) {
            this.intermissionState.selectedSkillPilotId = uid;
            this.intermissionState.detailId = uid;
            this.intermissionState.detailOpen = true;
          }
          this.intermissionState.selectedSkillSlotIdx = (slotIdx !== null && slotIdx !== undefined && !Number.isNaN(Number(slotIdx)))
            ? Number(slotIdx)
            : null;
          this.renderIntermissionView();
          if (window.SFTW.Renderer.els.intermissionContent) {
            window.SFTW.Renderer.els.intermissionContent.scrollTop = 0;
          }
        },
        onOpenPilotTraining: (uid) => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.tab = "factory";
          this.intermissionState.factorySubTab = "training";
          if (uid) {
            this.intermissionState.selectedSkillPilotId = uid;
            this.intermissionState.detailId = uid;
            this.intermissionState.detailOpen = true;
          }
          this.renderIntermissionView();
          if (window.SFTW.Renderer.els.intermissionContent) {
            window.SFTW.Renderer.els.intermissionContent.scrollTop = 0;
          }
        },
        onSelectFactorySubTab: (sub) => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.factorySubTab = (sub === "skills" || sub === "training") ? sub : "grades";
          this.intermissionState.detailOpen = false;
          this.intermissionState.sortKey = "default";
          this.intermissionState.sortDir = "desc";
          this.renderIntermissionView();
        },
        onSelectSkillPilot: (uid) => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.selectedSkillPilotId = uid;
          this.intermissionState.selectedSkillSlotIdx = null;
          this.renderIntermissionView();
        },
        onSelectSkillSlot: (slotIdx) => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.selectedSkillSlotIdx = Number(slotIdx);
          this.renderIntermissionView();
        },
        onSelectSkillCategory: (cat) => {
          window.SFTW.AudioAdapter.playClick();
          this.intermissionState.skillCategoryFilter = cat || "all";
          this.renderIntermissionView();
        },
        onTrainPilotStat: (pilotId, statKey) => {
          const contentEl = window.SFTW.Renderer.els.intermissionContent;
          const prevScroll = contentEl ? contentEl.scrollTop : 0;
          const res = window.SFTW.Campaign.trainPilotStat(pilotId, statKey);
          if (res && res.ok) {
            window.SFTW.AudioAdapter.playUpgrade();
            const tpl = window.SFTW.getActiveTemplate ? window.SFTW.getActiveTemplate(pilotId) : (window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[pilotId]);
            const pName = tpl ? tpl.pilotName : pilotId;
            window.SFTW.Renderer.showSaveToast(`💪 【${pName}】${res.statIcon} ${res.statLabel} +${res.gained}（${res.before} → ${res.after}）！剩餘 ${res.remainingPP.toLocaleString()} PP`);
            this.renderIntermissionView();
            if (contentEl) contentEl.scrollTop = prevScroll;
          } else if (res && res.reason) {
            window.SFTW.Renderer.showSaveToast(`⚠️ ${res.reason}`);
          }
        },
        onBuyCommonSkill: (pilotId, skillId, replaceSlotIdx) => {
          const res = window.SFTW.Campaign.buyCommonSkill(pilotId, skillId, replaceSlotIdx);
          if (res && res.ok) {
            window.SFTW.AudioAdapter.playLevelUp();
            const repTxt = res.replacedSkill ? `（已覆蓋取代【${res.replacedSkill.name}】）` : "";
            window.SFTW.Renderer.showSaveToast(`⭐ 已習得【${res.skill.icon} ${res.skill.name}】${repTxt}！剩餘 ${res.remainingPP.toLocaleString()} PP`);
            // 若還有下一個空槽則自動指向空槽，否則留在剛操作的槽位方便確認
            const nextEmpty = Array.isArray(res.slots) ? res.slots.findIndex(s => !s) : -1;
            this.intermissionState.selectedSkillSlotIdx = nextEmpty >= 0 ? nextEmpty : res.slotIndex;
            this.renderIntermissionView();
          } else if (res && res.reason) {
            window.SFTW.Renderer.showSaveToast(`⚠️ ${res.reason}`);
          }
        },
        onPurchaseFactoryGrade: (grade, choiceKey) => {
          const res = window.SFTW.Campaign.purchaseFactoryGrade(grade, choiceKey);
          if (res && res.ok) {
            window.SFTW.AudioAdapter.playLevelUp();
            window.SFTW.Renderer.showSaveToast(`🏭 已解鎖 GRADE ${res.grade}-${res.choiceKey}【${res.option.name}】！`);
            this.renderIntermissionView();
          } else if (res && res.reason) {
            window.SFTW.Renderer.showSaveToast(`⚠️ ${res.reason}`);
          }
        },
        onEquipPart: (uid, slotIdx, partId) => {
          const res = window.SFTW.Campaign.equipPart(uid, slotIdx, partId);
          if (res && res.ok) {
            window.SFTW.AudioAdapter.playUpgrade();
            const info = window.SFTW.getPartInfo(partId);
            window.SFTW.Renderer.showSaveToast(`🧩 已裝備【${info ? info.name : partId}】！`);
            // 若剛裝完插槽 1 且插槽 2 為空，自動切換至插槽 2 方便連續裝備！
            const eqAfter = window.SFTW.Campaign.getEquippedParts ? window.SFTW.Campaign.getEquippedParts(uid) : [null, null];
            if (slotIdx === 0 && !eqAfter[1]) this.intermissionState.partSlotIdx = 1;
            this.renderIntermissionView();
          } else if (res && res.reason) {
            window.SFTW.Renderer.showSaveToast(`⚠️ ${res.reason}`);
          }
        },
        onUnequipPart: (uid, slotIdx) => {
          const res = window.SFTW.Campaign.unequipPart(uid, slotIdx);
          if (res && res.ok) {
            window.SFTW.AudioAdapter.playClick();
            this.renderIntermissionView();
          }
        }
      },
      this.intermissionState.codexSubTab,
      {
        subTab: this.intermissionState.factorySubTab || "grades",
        selectedPilotId: this.intermissionState.selectedSkillPilotId || "redhood",
        selectedSlotIdx: this.intermissionState.selectedSkillSlotIdx,
        categoryFilter: this.intermissionState.skillCategoryFilter || "all",
        detailOpen: !!this.intermissionState.detailOpen,
        detailId: this.intermissionState.detailId,
        sortKey: this.intermissionState.sortKey || "default",
        sortDir: this.intermissionState.sortDir || "desc",
        partSlotIdx: this.intermissionState.partSlotIdx || 0,
        partPage: this.intermissionState.partPage || 0,
        transferPartId: this.intermissionState.transferPartId || null
      }
    );
  },

  async checkWinLoss() {
    const R = window.SFTW.Renderer;
    const aliveAllies = this.state.units.filter(u => u.faction === "player" && u.hp > 0);
    const aliveEnemies = this.state.units.filter(u => u.faction === "enemy" && u.hp > 0);

    // 🗼 外婆的試煉塔專屬勝敗判定（嚴格與主線解耦：全滅結算戰績，清波進入 3 選 1 肉鴿 BUFF！）
    if (this.state.stage && this.state.stage.isTowerStage) {
      if (aliveAllies.length === 0) {
        this.state.ended = true;
        this.state.busy = true;
        window.SFTW.AudioAdapter.playDefeat();
        const clearedWaves = Math.max(0, (this.state.towerWave || 1) - 1);
        const rec = window.SFTW.Tower.recordWaveCleared(
          clearedWaves,
          this.state.towerDeployedIds || [],
          this.state.towerBuffs || {}
        );
        window.SFTW.Tower.clearActiveRun();
        R.addLog(`💀 【外婆的試煉塔挑戰結束】全軍陣亡於第 ${this.state.towerWave || 1} 波（成功突破 ${clearedWaves} 波｜歷史最高第 ${rec.bestWave} 波）！`, true);
        R.showTowerResultModal({
          failedWave: this.state.towerWave || 1,
          clearedWaves,
          bestWave: rec.bestWave,
          isNewRecord: rec.isNewRecord,
          totalTurns: this.state.towerTotalTurns || 1,
          totalKills: this.state.towerTotalKills || 0,
          deployedIds: (this.state.towerDeployedIds || []).slice(),
          buffs: { ...(this.state.towerBuffs || {}) },
          instantStats: { ...(this.state.towerInstantStats || { heals: 0, revives: 0 }) }
        }, {
          onRetryPrep: () => {
            window.SFTW.AudioAdapter.playClick();
            R.closeTowerResultModal();
            this.enterTowerPrep();
          },
          onBackTitle: () => {
            window.SFTW.AudioAdapter.playClick();
            R.closeTowerResultModal();
            this.exitTowerToTitle();
          }
        });
        return true;
      }
      if (aliveEnemies.length === 0) {
        this.state.ended = true;
        this.state.busy = true;
        await this.advanceTowerAfterWaveClear();
        return true;
      }
      return false;
    }

    const hero = this.state.units.find(u => u.templateId === "redhood");
    const rawProtected = Array.isArray(this.state.stage.protectedUnits)
      ? this.state.stage.protectedUnits
      : [].concat(this.state.stage.forcedUnits || [], this.state.stage.stageGuestUnits || []);
    const forcedProtectedIds = rawProtected.filter(uid => {
      if (uid === "redhood" && this.state.stage.allowRedhoodDefeat) return false;
      return true;
    });
    const requiredHeroDead = forcedProtectedIds.some(uid => {
      const u = this.state.units.find(unit => unit.templateId === uid && unit.faction === "player");
      return u && u.hp <= 0;
    });

    // 敗北條件判定：
    // - 誤擊墜本關規定「不可擊墜（須說得）」的敵軍目標（如第 6 話敵對狀態豬大哥）
    // - 若本關規定「完成 4 人說得前我方存活不可少於指定機數」（第 26 話防卡關條件），少於門檻立即敗北
    // - 全滅一定敗北
    // - 若非允許紅帽退場的關卡（第 8 話），且小紅帽或本關強制保護主線角色被擊墜則敗北
    const minBeforePersuade = this.state.stage.minAliveBeforePersuade || 0;
    if (minBeforePersuade > 0) {
      const multiTargetId = this.state.stage.multiPersuadeTargetId;
      const multiReq = this.state.stage.multiPersuadeRequired || 4;
      const mTarget = multiTargetId ? this.state.units.find(u => u.id === multiTargetId) : null;
      const persuadeCompleted = !!(mTarget && Array.isArray(mTarget.persuadedByIds) && mTarget.persuadedByIds.length >= multiReq);
      if (!persuadeCompleted && aliveAllies.length < minBeforePersuade) {
        this.state.ended = true;
        this.state.busy = true;
        window.SFTW.AudioAdapter.playDefeat();
        const failMsg = {
          title: `💥 作戰失敗：說得前存活機體少於 ${minBeforePersuade} 架！`,
          desc: `在完成【${multiReq} 人溫柔說得】瓦解孤獨心防結界前，我方存活機體少於 ${minBeforePersuade} 架，無法達成說得條件，請重整陣容再次挑戰！`
        };
        R.addLog(`任務失敗：${failMsg.title}`, true);
        const settlement = this.buildSettlement(false);
        R.showResultModal(false, this.state, settlement, failMsg);
        return true;
      }
    }
    const forbidIds = this.state.stage.forbidDefeatEnemyIds || [];
    const forbiddenEnemyDead = forbidIds.length > 0 && this.state.units.some(
      u => forbidIds.includes(u.id) && u.faction === "enemy" && u.hp <= 0
    );
    if (forbiddenEnemyDead) {
      this.state.ended = true;
      this.state.busy = true;
      window.SFTW.AudioAdapter.playDefeat();
      const failMsg = this.state.stage.forbidDefeatMessage || {
        title: "💥 作戰失敗：誤擊說得目標！",
        desc: "不可擊墜的關鍵敵方目標遭到擊墜，請重新挑戰並執行【💬 說得】！"
      };
      R.addLog(`任務失敗：${failMsg.title}`, true);
      const settlement = this.buildSettlement(false);
      R.showResultModal(false, this.state, settlement, failMsg);
      return true;
    }

    const redhoodRequiredAndDead = !this.state.stage.allowRedhoodDefeat && hero && hero.hp <= 0;
    if (aliveAllies.length === 0 || redhoodRequiredAndDead || requiredHeroDead) {
      this.state.ended = true;
      this.state.busy = true;
      window.SFTW.AudioAdapter.playDefeat();
      R.addLog("任務失敗：關鍵我方機體被擊墜或全滅！", true);
      const settlement = this.buildSettlement(false);
      R.showResultModal(false, this.state, settlement);
      return true;
    }

    // 勝利條件：敵軍全滅（若有關卡必經事件未完成，如第 7 話尚未進入外婆家開出二號機、第 26 話尚有歷代 BOSS 波次未登場，不提早判勝！）
    if (aliveEnemies.length === 0) {
      if (this.state.stage.id === 26) {
        const pendingWave = (this.state.stage.reinforcements || []).find(
          (r, idx) => r.triggerOnNoEscorts && !this.state.triggeredReinforcements.has(r.id || `reinf_${idx}`)
        );
        if (pendingWave) {
          await this.checkReinforcements("checkNoEscorts", { turn: this.state.turn });
          const afterWaveEnemies = this.state.units.filter(u => u.faction === "enemy" && u.hp > 0);
          if (afterWaveEnemies.length > 0) return false;
        }
        if (!this.state.triggeredReinforcements.has("s26_matchgirl_phase2")) {
          return false;
        }
      }

      if (this.state.stage.requireEventBeforeVictory && !this.state.triggeredReinforcements.has(this.state.stage.requireEventBeforeVictory)) {
        const obj = this.state.stage.objectiveTile;
        const coordHint = obj ? `(${obj.x + 1}, ${obj.y + 1})` : "目標地點";
        const labelHint = (obj && obj.label) ? obj.label : "紅豆湯實驗室";
        R.addLog(`💡 實驗室周圍敵軍已清空！快讓小紅帽的【紅帽緊急指揮艇】移動至閃耀金框的【${labelHint} ${coordHint}】開出二號機！`, true);
        return false;
      }

      const pendingAmbush = (this.state.stage.scriptedEvents || []).find(
        (ev, idx) => ev.action === "ambushAndScriptedDefeat" && !this.state.triggeredScriptedEvents.has(ev.id || `sev_${idx}`)
      );
      if (pendingAmbush) {
        await this.checkScriptedEvents(pendingAmbush.trigger, { turn: pendingAmbush.turn });
        const afterAmbushEnemies = this.state.units.filter(u => u.faction === "enemy" && u.hp > 0);
        if (afterAmbushEnemies.length > 0) {
          return false;
        }
      }

      this.state.ended = true;
      this.state.busy = true;
      R.addLog(`🎉 先遣敵軍清光！STAGE ${this.state.stage.id} 進入戰後劇情！`, true);

      const stIdForDlg = this.state.stage.id;
      const isNgPlusRun = !!(window.SFTW.Campaign && window.SFTW.Campaign.isNgPlus && window.SFTW.Campaign.isNgPlus());
      const isTrueEndPath = !!(window.SFTW.Campaign && window.SFTW.Campaign.isTrueEndingEligible && window.SFTW.Campaign.isTrueEndingEligible());
      let resolvedVictoryDialogue = this.state.stage.victoryDialogue;
      if (stIdForDlg === 8 && isNgPlusRun && this.state.stage.ngPlusVictoryDialogue) {
        resolvedVictoryDialogue = this.state.stage.ngPlusVictoryDialogue;
      } else if (stIdForDlg === 25 && isTrueEndPath && this.state.stage.ngPlusVictoryDialogue) {
        resolvedVictoryDialogue = this.state.stage.ngPlusVictoryDialogue;
      }

      // 若本話有戰後「盤面即時包圍增援演出」（如第 5 話帝國大軍圍滿棋盤四周）
      const vc = this.state.stage.victoryCutscene;
      if (vc) {
        if (vc.beforeEncircle && vc.beforeEncircle.length) {
          await R.playDialogue(vc.beforeEncircle);
        }
        if (Array.isArray(vc.encircleUnits) && vc.encircleUnits.length > 0) {
          window.SFTW.AudioAdapter.playBgm("enemy");
          window.SFTW.AudioAdapter.playAlarm();
          R.syncAudioUI();
          R.addLog("🚨 警告！！黑童話帝國主力大軍從四面八方蜂擁而至，將戰場徹底包圍！！", true);
          this.state.highlights = { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] };
          this.state.selectedUnitId = null;

          // 分波順時針快速在棋盤最外圍生成一整圈敵軍，讓玩家親眼看到被團團包圍！
          for (let i = 0; i < vc.encircleUnits.length; i += 2) {
            const batch = vc.encircleUnits.slice(i, i + 2);
            for (const uDef of batch) {
              const occupied = window.SFTW.Grid.getUnitAt(this.state.units, uDef.x, uDef.y);
              const pos = occupied
                ? window.SFTW.Grid.findNearestOpenTile(this.state.stage, this.state.units, uDef.x, uDef.y)
                : { x: uDef.x, y: uDef.y };
              const encUnit = window.SFTW.createUnitInstance(
                uDef.id,
                uDef.templateId,
                pos.x,
                pos.y,
                uDef.customName,
                uDef.overrides || {}
              );
              encUnit.justSpawned = true;
              if (window.SFTW.Campaign) window.SFTW.Campaign.discoverUnit(uDef.templateId);
              this.state.units.push(encUnit);
            }
            window.SFTW.AudioAdapter.playSpawn();
            this.refreshUI();
            await this.sleep(115);
          }

          // 停頓片刻讓玩家看清楚整圈帝國包圍網，再切入被包圍撤退對話！
          await this.sleep(780);
          for (const u of this.state.units) u.justSpawned = false;
        }
        await R.playDialogue(resolvedVictoryDialogue);
        window.SFTW.AudioAdapter.playVictory();
        window.SFTW.AudioAdapter.playBgm("victory");
      } else {
        window.SFTW.AudioAdapter.playVictory();
        window.SFTW.AudioAdapter.playBgm("victory");
        await R.playDialogue(resolvedVictoryDialogue);
      }
      const settlement = this.buildSettlement(true);
      const stId = this.state.stage.id;
      window.SFTW.Campaign.markStageCleared(stId, this.state.turn);
      if (stId === 2) {
        window.SFTW.Campaign.unlockUnit("brickpig");
      } else if (stId === 3) {
        window.SFTW.Campaign.unlockUnit("scarecrow");
      } else if (stId === 4) {
        window.SFTW.Campaign.unlockUnit("tinman");
      } else if (stId === 5) {
        window.SFTW.Campaign.unlockUnit("lion");
      } else if (stId === 6) {
        window.SFTW.Campaign.unlockUnit("cinderella");
        window.SFTW.Campaign.unlockUnit("strawpig");
      } else if (stId === 7) {
        window.SFTW.Campaign.unlockUnit("sleepingbeauty");
      } else if (stId === 8) {
        if (!window.SFTW.Campaign.isRedhoodMk2()) {
          window.SFTW.Campaign.setRedhoodState("injured");
        }
        if (window.SFTW.Campaign.getPlaythroughCount && window.SFTW.Campaign.getPlaythroughCount() >= 3 && window.SFTW.Campaign.data && window.SFTW.Campaign.data.grandmaAllyUnlocked) {
          window.SFTW.Campaign.unlockUnit("grandma_ally");
        }
      } else if (stId === 10) {
        window.SFTW.Campaign.setRedhoodState("mk2");
        // 第 10 話結束：彈出 A／B 分支路線選擇視窗（二周目強制選擇與第一輪相反的另一條路線以開啟真結局！）
        const forcedRoute = window.SFTW.Campaign.getForcedRouteForCurrentRun
          ? window.SFTW.Campaign.getForcedRouteForCurrentRun()
          : null;
        const chosenRoute = await R.promptRouteChoice(forcedRoute);
        window.SFTW.Campaign.setSelectedRoute(chosenRoute);
        R.addLog(`🧭 已選擇【${chosenRoute === "B" ? "B 路線：深海＆奇境篇（人魚公主＆愛麗絲）" : "A 路線：森林＆雪山篇（三隻小豬完結＆白雪上下篇）"}】！`, true);
      } else if (stId === "11A") {
        window.SFTW.Campaign.unlockUnit("woodpig");
      } else if (stId === "14A") {
        // A 線第 14 話完結：白雪公主正式入隊＋與 B 線人魚公主＆愛麗絲合流！
        window.SFTW.Campaign.unlockUnit("snowwhite");
        window.SFTW.Campaign.unlockUnit("mermaid");
        window.SFTW.Campaign.unlockUnit("alice");
      } else if (stId === "11B") {
        window.SFTW.Campaign.unlockUnit("mermaid");
      } else if (stId === "13B") {
        window.SFTW.Campaign.unlockUnit("alice");
      } else if (stId === "14B") {
        // B 線第 14 話完結：與 A 線豬二哥＆白雪公主合流！
        window.SFTW.Campaign.unlockUnit("woodpig");
        window.SFTW.Campaign.unlockUnit("snowwhite");
      } else if (stId === 16) {
        window.SFTW.Campaign.unlockUnit("hansel");
      } else if (stId === 17) {
        R.addLog("🔥 新武裝覺醒！【極致賴床號】習得《深層夢境・超重力枕頭星爆》、【磚屋王】習得《超鋼筋・城堡重砲》！", true);
      } else if (stId === 18) {
        R.addLog("❄️ 新武裝覺醒！【魔鏡白雪號】習得《極光菱鏡・七彩齊射》、【南瓜變形機】習得《午夜星塵・高跟光束斬》！", true);
      } else if (stId === 19) {
        R.addLog("🦁 新武裝覺醒！【勇氣獅王機】習得《百獸霸王・黃金咆哮砲》、【誠實木偶號】習得《誠實極限・萬米電磁長鼻砲》！", true);
      } else if (stId === 20) {
        R.addLog("⏰ 新武裝覺醒！【懷錶量子機】習得《量子時停・懷錶終焉斬》、【糖果屋兄妹雙形態】覺醒終極必殺！最終五連戰正式開放 10 機出擊！", true);
      } else if (stId === 24) {
        R.addLog("🔥 最終奧義覺醒！【紅帽二號機 RED-02】習得《紅蓮星爆・雙斧連斬》，準備迎戰最終第 25 話外婆！", true);
      } else if (stId === 25 && isTrueEndPath) {
        // 二周目以上通關第 25 話：外婆 Lv.30 全滿改正式加入，開啟第 26 話真結局！
        if (window.SFTW.Campaign.unlockGrandmaAtMaxForStage26) {
          window.SFTW.Campaign.unlockGrandmaAtMaxForStage26();
        }
        R.addLog("🕯️【真結局第 26 話開放！】外婆・格林老奶奶（Lv.30 全滿改）正式加入隊伍，整備後立即迎戰賣火柴的小女孩！", true);
      } else if (stId === 26) {
        R.addLog("🌅【TRUE ENDING CLEAR!!】已解鎖隱藏成就【🕯️ 寒冬中不滅的微光】並永久解鎖外婆於第 3 周目起第 8 話固定參戰！", true);
      }
      window.SFTW.Campaign.clearBattleSnapshot();
      window.SFTW.Campaign.recordLastPlayed(window.SFTW.Campaign.data.currentStageId || stId, "intermission");
      R.updateContinueButton();
      R.renderTitleFlowchartPreview();
      R.showSaveToast(`💾 過關進度已自動存檔！`);
      R.showResultModal(true, this.state, settlement);
      return true;
    }

    return false;
  },

  // =========================================================================
  // 🗼 外婆的試煉塔（v7.0 完全體無限波肉鴿模式）核心流程（與主線完全隔離）
  // =========================================================================

  openTowerEntry(bypassUnlock = false) {
    const T = window.SFTW.Tower;
    const R = window.SFTW.Renderer;
    if (!T) return;
    if (!bypassUnlock && !T.isUnlocked()) {
      R.showSaveToast("🔒 【外婆的試煉塔】須先完成第二周目（通關第 26 話真結局）後才會解鎖！");
      return;
    }
    T.load();
    if (T.hasActiveRun()) {
      const active = T.getActiveRun();
      R.openTowerEntryModal(active, T.saveData, {
        onResume: () => {
          window.SFTW.AudioAdapter.playClick();
          R.closeTowerEntryModal();
          this.resumeTowerRun();
        },
        onRestartPrep: () => {
          window.SFTW.AudioAdapter.playClick();
          R.closeTowerEntryModal();
          T.clearActiveRun();
          this.enterTowerPrep();
        }
      });
      return;
    }
    this.enterTowerPrep();
  },

  enterTowerPrep() {
    const T = window.SFTW.Tower;
    const R = window.SFTW.Renderer;
    T.load();
    window.SFTW.Campaign.enterTowerSandbox(T.saveData.prepSandbox);
    R.els.titleOverlay.classList.add("hidden");
    R.els.resultModal.classList.add("hidden");
    if (R.closeTowerResultModal) R.closeTowerResultModal();
    if (R.closeTowerBuffModal) R.closeTowerBuffModal();
    if (R.closeTowerBuffListModal) R.closeTowerBuffListModal();
    this.intermissionState.selectedMechId = "redhood";
    this.intermissionState.factorySubTab = "skills";
    this.openIntermission("mechs", true);
  },

  exitTowerToTitle() {
    const R = window.SFTW.Renderer;
    if (window.SFTW.Campaign && window.SFTW.Campaign.exitTowerSandbox) {
      window.SFTW.Campaign.exitTowerSandbox();
    }
    R.els.intermissionOverlay.classList.add("hidden");
    R.els.resultModal.classList.add("hidden");
    if (R.closeTowerResultModal) R.closeTowerResultModal();
    if (R.closeTowerBuffModal) R.closeTowerBuffModal();
    if (R.closeTowerBuffListModal) R.closeTowerBuffListModal();
    if (R.closeTowerEntryModal) R.closeTowerEntryModal();
    R.els.titleOverlay.classList.remove("hidden");
    R.updateContinueButton();
    R.renderTitleFlowchartPreview();
    window.SFTW.AudioAdapter.playBgm("title");
    R.syncAudioUI();
  },

  openTowerSortiePicker() {
    const T = window.SFTW.Tower;
    T.load();
    const rawRoster = (window.SFTW.Campaign.data.roster || []).filter(uid => {
      const tpl = window.SFTW.UnitTemplates && window.SFTW.UnitTemplates[uid];
      return !(tpl && tpl.hideInSortie);
    });
    const maxDeploy = Math.min(window.SFTW.TOWER_MAX_DEPLOY || 8, rawRoster.length);
    const savedPick = Array.isArray(T.saveData.lastDeployIds) ? T.saveData.lastDeployIds : [];
    const selectedSet = new Set(savedPick.filter(id => rawRoster.includes(id)).slice(0, maxDeploy));
    if (selectedSet.size === 0) {
      rawRoster.slice(0, maxDeploy).forEach(id => selectedSet.add(id));
    }
    const towerStageMeta = {
      id: "tower",
      isTowerStage: true,
      title: "🗼 外婆的試煉塔 — 挑選 8 機出擊陣容",
      shortTitle: "🗼 試煉塔 8 機編成",
      maxDeploy,
      forcedUnits: [],
      stageGuestUnits: []
    };
    this.sortieState = {
      isTower: true,
      towerStageMeta,
      stageId: "tower",
      skipPrologue: true,
      rosterIds: rawRoster,
      selectedSet,
      effectiveMaxDeploy: maxDeploy
    };
    this.refreshSortieModal();
  },

  startNewTowerRun(allyIds) {
    const T = window.SFTW.Tower;
    const R = window.SFTW.Renderer;
    T.load();
    const cleanIds = (allyIds || []).slice(0, window.SFTW.TOWER_MAX_DEPLOY || 8);
    T.saveData.lastDeployIds = cleanIds.slice();
    T.saveData.totalRuns = (T.saveData.totalRuns || 0) + 1;
    T.saveData.activeRun = null;
    T.save();

    const wave1Stage = T.buildWaveStage(1, cleanIds);
    const units = wave1Stage.initialUnits.map(u =>
      window.SFTW.createUnitInstance(u.id, u.templateId, u.x, u.y, u.customName, { ...(u.overrides || {}), _stageId: "tower" })
    );
    for (const u of units) {
      if (u.faction === "player" && window.SFTW.applyTowerBuffsToUnit) {
        window.SFTW.applyTowerBuffsToUnit(u, {}, false);
      }
    }

    this.state = {
      stage: wave1Stage,
      units,
      turn: 1,
      phase: "player",
      mode: "idle",
      selectedUnitId: null,
      selectedTile: null,
      selectedWeapon: null,
      moveBackup: null,
      highlights: { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] },
      triggeredReinforcements: new Set(),
      triggeredDefeatDialogues: new Set(),
      triggeredPersuasions: new Set(),
      triggeredBattleDialogues: new Set(),
      triggeredScriptedEvents: new Set(),
      defeatedEnemies: 0,
      stageGoldEarned: 0,
      stageDamageDealt: 0,
      stagePpEarned: 0,
      stageDroppedParts: [],
      deployedTemplateIds: new Set(cleanIds),
      destroyedAllies: [],
      dynamicObjectiveText: null,
      // 🗼 試煉塔專屬狀態
      isTowerRun: true,
      towerWave: 1,
      towerWaveTurn: 1,
      towerTotalTurns: 1,
      towerTotalKills: 0,
      towerDeployedIds: cleanIds.slice(),
      towerBuffs: {},
      towerInstantStats: { heals: 0, revives: 0 },
      towerDeadAllies: [],
      towerPendingBuffChoices: null,
      busy: false,
      ended: false
    };

    R.clearLog();
    if (R.els.scriptViewerBox) R.els.scriptViewerBox.classList.add("hidden");
    this.saveTowerProgress("wave_start");
    this.startTowerWaveBattle(true);
  },

  async startTowerWaveBattle(isFirstWave = false) {
    const R = window.SFTW.Renderer;
    this.state.busy = true;
    this.state.ended = false;
    window.SFTW.AudioAdapter.playBgm("boss");
    R.syncAudioUI();
    this.refreshUI();

    const w = this.state.towerWave || 1;
    const lim = this.state.stage.towerEnrageLimit || 8;
    const bossCnt = this.state.stage.towerBossCount || 1;
    R.addLog(`🗼 【外婆的試煉塔 — 第 ${w} 波開戰！】敵軍配置：${bossCnt} 名王牌 BOSS＋精銳護衛 ｜ ⏱️ 狂暴倒數 ${lim} 回合！`, true);
    await R.showPhaseBanner(1, "player");

    // 開波首回合觸發愛麗絲【量子茶會】首回合加速與工廠 GRADE 4-C 提示
    for (const u of this.state.units) {
      if (u.faction !== "player" || u.hp <= 0) continue;
      const ace = window.SFTW.getActiveAceBonus ? window.SFTW.getActiveAceBonus(u) : null;
      if (ace && ace.effects && ace.effects.startWithAccel) {
        u.buffs = u.buffs || {};
        u.buffs.accel = true;
        R.addLog(`👑 【${u.pilotName}】王牌《${ace.name}》發動！第 ${w} 波首回合自動附加【⚡ 加速】！`, false);
      }
    }
    if (isFirstWave) {
      R.showSaveToast(`💾 試煉塔第 1 波自動存檔完成！（獨立存檔，不影響主線）`);
    }

    this.state.busy = false;
    const hero = this.state.units.find(u => u.faction === "player" && u.hp > 0);
    if (hero) {
      this.selectUnit(hero);
    } else {
      this.refreshUI();
    }
  },

  saveTowerProgress(reason = "manual") {
    if (!this.state || !this.state.stage || !this.state.stage.isTowerStage) return false;
    const T = window.SFTW.Tower;
    T.load();
    T.saveData.activeRun = {
      reason,
      savedAt: Date.now(),
      wave: this.state.towerWave || 1,
      waveTurn: this.state.towerWaveTurn || 1,
      turn: this.state.turn || 1,
      totalTurns: this.state.towerTotalTurns || 1,
      totalKills: this.state.towerTotalKills || 0,
      deployedIds: (this.state.towerDeployedIds || []).slice(),
      buffs: { ...(this.state.towerBuffs || {}) },
      instantStats: { ...(this.state.towerInstantStats || { heals: 0, revives: 0 }) },
      deadAllies: JSON.parse(JSON.stringify(this.state.towerDeadAllies || [])),
      pendingBuffChoices: Array.isArray(this.state.towerPendingBuffChoices)
        ? this.state.towerPendingBuffChoices.slice()
        : null,
      stageMeta: {
        towerWave: this.state.stage.towerWave,
        towerBossCount: this.state.stage.towerBossCount,
        towerEnrageLimit: this.state.stage.towerEnrageLimit,
        title: this.state.stage.title,
        shortTitle: this.state.stage.shortTitle,
        objectiveText: this.state.stage.objectiveText,
        allySpawnSlots: JSON.parse(JSON.stringify(this.state.stage.allySpawnSlots || []))
      },
      units: JSON.parse(JSON.stringify(this.state.units || []))
    };
    T.save();
    return true;
  },

  resumeTowerRun() {
    const T = window.SFTW.Tower;
    const R = window.SFTW.Renderer;
    T.load();
    const active = T.getActiveRun();
    if (!active) {
      this.enterTowerPrep();
      return;
    }
    window.SFTW.Campaign.enterTowerSandbox(T.saveData.prepSandbox);
    R.els.titleOverlay.classList.add("hidden");
    R.els.intermissionOverlay.classList.add("hidden");

    const st26 = window.SFTW.Stage26;
    const meta = active.stageMeta || {};
    const wave = active.wave || 1;
    const cfg = T.getWaveConfig(wave);
    const restoredStage = {
      id: "tower",
      isTowerStage: true,
      towerWave: meta.towerWave || wave,
      towerBossCount: meta.towerBossCount || cfg.bossCount,
      towerEnrageLimit: meta.towerEnrageLimit || cfg.enrageLimit,
      maxDeploy: window.SFTW.TOWER_MAX_DEPLOY || 8,
      forcedUnits: [],
      protectedUnits: [],
      allowRedhoodDefeat: true,
      width: 17,
      height: 17,
      map: st26 ? st26.map.map(r => r.slice()) : [],
      title: meta.title || `🗼 外婆的試煉塔 — 第 ${wave} 波`,
      shortTitle: meta.shortTitle || `🗼 試煉塔 第 ${wave} 波`,
      objectiveText: meta.objectiveText || `勝利條件：殲滅第 ${wave} 波全數敵軍`,
      allySpawnSlots: meta.allySpawnSlots || [
        { x: 8, y: 13 }, { x: 7, y: 13 }, { x: 9, y: 13 }, { x: 6, y: 13 },
        { x: 10, y: 13 }, { x: 8, y: 14 }, { x: 7, y: 14 }, { x: 9, y: 14 }
      ],
      initialUnits: [],
      reinforcements: [],
      scriptedEvents: [],
      persuasions: [],
      battleDialogues: [],
      prologueDialogue: [],
      victoryDialogue: []
    };

    const units = JSON.parse(JSON.stringify(active.units || [])).map(u => {
      u.justSpawned = false;
      return u;
    });

    this.state = {
      stage: restoredStage,
      units,
      turn: active.turn || active.waveTurn || 1,
      phase: "player",
      mode: "idle",
      selectedUnitId: null,
      selectedTile: null,
      selectedWeapon: null,
      moveBackup: null,
      highlights: { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] },
      triggeredReinforcements: new Set(),
      triggeredDefeatDialogues: new Set(),
      triggeredPersuasions: new Set(),
      triggeredBattleDialogues: new Set(),
      triggeredScriptedEvents: new Set(),
      defeatedEnemies: 0,
      stageGoldEarned: 0,
      stageDamageDealt: 0,
      stagePpEarned: 0,
      stageDroppedParts: [],
      deployedTemplateIds: new Set(active.deployedIds || []),
      destroyedAllies: [],
      dynamicObjectiveText: null,
      isTowerRun: true,
      towerWave: wave,
      towerWaveTurn: active.waveTurn || 1,
      towerTotalTurns: active.totalTurns || 1,
      towerTotalKills: active.totalKills || 0,
      towerDeployedIds: (active.deployedIds || []).slice(),
      towerBuffs: { ...(active.buffs || {}) },
      towerInstantStats: { ...(active.instantStats || { heals: 0, revives: 0 }) },
      towerDeadAllies: JSON.parse(JSON.stringify(active.deadAllies || [])),
      towerPendingBuffChoices: Array.isArray(active.pendingBuffChoices) ? active.pendingBuffChoices.slice() : null,
      busy: false,
      ended: false
    };

    window.SFTW.AudioAdapter.playBgm("boss");
    R.syncAudioUI();
    R.clearLog();
    if (R.els.scriptViewerBox) R.els.scriptViewerBox.classList.add("hidden");
    R.addLog(`📂 已還原【外婆的試煉塔】第 ${wave} 波・第 ${this.state.towerWaveTurn} 回合！`, true);
    R.showSaveToast(`📂 已接續試煉塔第 ${wave} 波・第 ${this.state.towerWaveTurn} 回合！`);

    // 若上次於「過波 3 選 1 BUFF」畫面離線，直接重開原本的 3 張卡讓玩家選取！
    if (Array.isArray(this.state.towerPendingBuffChoices) && this.state.towerPendingBuffChoices.length > 0) {
      this.state.ended = true;
      this.state.busy = true;
      this.refreshUI();
      const cards = this.state.towerPendingBuffChoices
        .map(id => {
          const c = window.SFTW.TowerBuffCatalog[id];
          if (!c) return null;
          return { card: c, curStacks: (this.state.towerBuffs && this.state.towerBuffs[id]) || 0 };
        })
        .filter(Boolean);
      R.openTowerBuffChoiceModal(this.state, cards, (cardId) => {
        this.applyChosenTowerBuffAndLaunchNextWave(cardId);
      });
      return;
    }

    const readyAlly = this.state.units.find(u => u.faction === "player" && u.hp > 0 && !u.hasActed)
      || this.state.units.find(u => u.faction === "player" && u.hp > 0);
    if (readyAlly) {
      this.selectUnit(readyAlly);
    } else {
      this.refreshUI();
    }
  },

  async advanceTowerAfterWaveClear() {
    const T = window.SFTW.Tower;
    const R = window.SFTW.Renderer;
    const clearedWave = this.state.towerWave || 1;
    const rec = T.recordWaveCleared(
      clearedWave,
      this.state.towerDeployedIds || [],
      this.state.towerBuffs || {}
    );
    window.SFTW.AudioAdapter.playVictory();
    const recordTag = rec.isNewRecord ? " 🏆【突破歷史新紀錄！】" : "";
    R.addLog(`🎉 【第 ${clearedWave} 波殲滅完成！】${recordTag} 請從 3 張肉鴿 BUFF 中擇一強化全隊，準備迎戰第 ${clearedWave + 1} 波！`, true);

    const deadCount = (this.state.towerDeadAllies || []).length;
    const choices = T.drawThreeBuffCards(this.state.towerBuffs || {}, deadCount);
    this.state.towerPendingBuffChoices = choices.map(x => x.card.id);
    this.saveTowerProgress("wave_clear_pending_buff");
    this.refreshUI();

    R.openTowerBuffChoiceModal(this.state, choices, (cardId) => {
      this.applyChosenTowerBuffAndLaunchNextWave(cardId);
    });
  },

  applyChosenTowerBuffAndLaunchNextWave(cardId) {
    const T = window.SFTW.Tower;
    const R = window.SFTW.Renderer;
    const card = window.SFTW.TowerBuffCatalog[cardId];
    if (!card || !this.state) return;

    window.SFTW.AudioAdapter.playLevelUp();
    if (R.closeTowerBuffModal) R.closeTowerBuffModal();

    const buffs = this.state.towerBuffs || {};
    const survivingAllies = this.state.units.filter(u => u.faction === "player" && u.hp > 0);

    if (card.id === "instant_heal_50") {
      this.state.towerInstantStats = this.state.towerInstantStats || { heals: 0, revives: 0 };
      this.state.towerInstantStats.heals++;
      for (const u of survivingAllies) {
        u.hp = Math.min(u.maxHp, u.hp + Math.round(u.maxHp * 0.5));
        u.sp = Math.min(u.maxSp, u.sp + Math.round(u.maxSp * 0.5));
      }
      R.addLog(`🍲 已選取【${card.name}】！全體存活 ${survivingAllies.length} 架機體立即回復 50% HP 與 50% SP！`, true);
    } else if (card.id === "revive_ally_50") {
      this.state.towerInstantStats = this.state.towerInstantStats || { heals: 0, revives: 0 };
      this.state.towerInstantStats.revives++;
      const deadList = this.state.towerDeadAllies || [];
      if (deadList.length > 0) {
        const pickIdx = Math.floor(Math.random() * deadList.length);
        const revivedMeta = deadList.splice(pickIdx, 1)[0];
        const ov = revivedMeta.templateId === "redhood" ? { forceTemplateKey: "redhood_mk2", _stageId: "tower" } : { _stageId: "tower" };
        const revivedUnit = window.SFTW.createUnitInstance(
          revivedMeta.id || `tower_ally_${revivedMeta.templateId}`,
          revivedMeta.templateId,
          8,
          14,
          null,
          ov
        );
        if (window.SFTW.applyTowerBuffsToUnit) {
          window.SFTW.applyTowerBuffsToUnit(revivedUnit, buffs, false);
        }
        revivedUnit.hp = Math.max(1, Math.round(revivedUnit.maxHp * 0.5));
        revivedUnit.sp = Math.round(revivedUnit.maxSp * 0.5);
        survivingAllies.push(revivedUnit);
        R.addLog(`🕊️ 已選取【${card.name}】！【${revivedUnit.pilotName}（${revivedUnit.mechName}）】以 50% HP／50% SP 重返戰場！`, true);
      }
    } else {
      buffs[card.id] = (buffs[card.id] || 0) + 1;
      this.state.towerBuffs = buffs;
      const grantSpDelta = card.id === "max_sp_25";
      for (const u of survivingAllies) {
        if (window.SFTW.applyTowerBuffsToUnit) {
          window.SFTW.applyTowerBuffsToUnit(u, buffs, grantSpDelta);
        }
      }
      R.addLog(`🃏 已獲得肉鴿 BUFF【${card.icon} ${card.name}】（目前 ${buffs[card.id]} 層）— ${card.shortDesc}！`, true);
    }

    // 進入下一波：嚴格保留所有存活機體之精準 HP／SP（波間不自動回血／回 SP！），重置站位至南側安全區並刷新新波次敵軍！
    const nextWave = (this.state.towerWave || 1) + 1;
    const nextStage = T.buildWaveStage(nextWave, []);
    const allySlots = nextStage.allySpawnSlots || [];
    survivingAllies.forEach((u, idx) => {
      const pos = allySlots[idx] || { x: 5 + (idx % 8), y: 14 };
      u.x = pos.x;
      u.y = pos.y;
      u.hasMoved = false;
      u.movedThisTurn = false;
      u.movedLastTurn = false;
      u.hasActed = false;
      u.usedSupportDefendThisTurn = false;
      u.usedHitAndAwayThisTurn = false;
      u.usedExtraActionThisTurn = false;
      u.hitAndAwayPending = false;
      u.hitAndAwayMoveCap = 0;
      u.tempArmorBuffPct = 0;
      u.tempEvadeBonus = 0;
      u.tempDmgTakenPct = 0;
      u.lionRoarShieldPct = 0;
      u.usedFirstKillSpThisStage = false;
      u.justSpawned = false;
      // 試煉塔跨波：保留尚未觸發消耗的一次性精神（熱血／魂／必閃／幸運），僅清除單回合制精神（必中／加速／鐵壁／集中／狙擊）
      const prevBuffs = u.buffs || {};
      u.buffs = {
        hotblood: !!prevBuffs.hotblood,
        soul: !!prevBuffs.soul,
        surehit: false,
        accel: false,
        ironwall: false,
        flash: !!prevBuffs.flash,
        focus: false,
        luck: !!prevBuffs.luck,
        snipe: false
      };
    });

    const newEnemies = nextStage.initialUnits.map(e =>
      window.SFTW.createUnitInstance(e.id, e.templateId, e.x, e.y, e.customName, { ...(e.overrides || {}), _stageId: "tower" })
    );

    this.state.stage = nextStage;
    this.state.units = survivingAllies.concat(newEnemies);
    this.state.turn = 1;
    this.state.phase = "player";
    this.state.mode = "idle";
    this.state.selectedUnitId = null;
    this.state.selectedTile = null;
    this.state.selectedWeapon = null;
    this.state.moveBackup = null;
    this.state.highlights = { move: [], enemyMove: [], attack: [], targets: [], threat: [], repair: [] };
    this.state.towerWave = nextWave;
    this.state.towerWaveTurn = 1;
    this.state.towerTotalTurns = (this.state.towerTotalTurns || 1) + 1;
    this.state.towerPendingBuffChoices = null;
    this.state.ended = false;
    this.state.busy = false;

    this.saveTowerProgress("wave_start");
    R.showSaveToast(`💾 第 ${nextWave} 波已自動存檔！存活 ${survivingAllies.length} 機迎戰！`);
    this.startTowerWaveBattle(false);
  },

  sleep(ms) {
    return new Promise(r => setTimeout(r, ms));
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.SFTW.Game.init();
});
