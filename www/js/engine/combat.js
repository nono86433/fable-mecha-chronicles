/**
 * 戰鬥與經驗值公式模組（完整採用六維駕駛員屬性＋機體裝甲／命中／運動性）
 * - 格鬥：提高近戰武器傷害
 * - 射擊：提高遠程武器傷害
 * - 命中：與機體命中合併，影響命中率
 * - 迴避：與機體運動性合併，影響迴避率
 * - 防禦：與機體裝甲合併，減輕所受傷害
 * - 技量：高於敵方技量時提高爆擊機率
 */
window.SFTW = window.SFTW || {};

window.SFTW.Combat = {
  CRIT_MULTIPLIER: 1.5,

  /**
   * 計算單次攻擊預測數值（整合 15 位駕駛員 50 殺 ACE 王牌被動效果）
   * @param {object} opts { isCounter?: boolean }
   */
  calculateAttack(stage, attacker, defender, weapon, defenseMode = "counter", opts = {}) {
    const defTerrain = window.SFTW.Grid.getTerrain(stage, defender.x, defender.y);
    const attP = attacker.pilotStats;
    const defP = defender.pilotStats;
    const isCounter = !!(opts && opts.isCounter);
    const isRanged = weapon && weapon.type === "ranged";
    const isMelee = !isRanged;
    const isStationary = typeof attacker.movedThisTurn === "boolean"
      ? !attacker.movedThisTurn
      : !attacker.hasMoved;

    const attAce = window.SFTW.getActiveAceBonus ? window.SFTW.getActiveAceBonus(attacker) : null;
    const defAce = window.SFTW.getActiveAceBonus ? window.SFTW.getActiveAceBonus(defender) : null;
    const attEff = attAce && attAce.effects ? attAce.effects : null;
    const defEff = defAce && defAce.effects ? defAce.effects : null;
    const aceTags = [];
    const defAceTags = [];

    // 1. 命中率 = 基準 + (機體命中 + 駕駛命中*0.5 + 武器命中補正) - (機體運動性 + 駕駛迴避*0.5 + 地形迴避)
    const hitScore = attacker.mechAccuracy + attP.accuracy * 0.5 + (weapon.hitBonus || 0);
    const evadeScore = defender.mobility + defP.evasion * 0.5 + defTerrain.evaBonus;
    let hitRate = 70 + (hitScore - evadeScore) * 0.65;

    // 攻擊方 ACE 命中加成
    if (attEff) {
      if (isRanged && attEff.rangedHitBonus) {
        hitRate += attEff.rangedHitBonus;
        aceTags.push(`👑 ${attAce.name}：遠程命中+${attEff.rangedHitBonus}%`);
      }
      if (isStationary && attEff.stationaryHitBonus) {
        hitRate += attEff.stationaryHitBonus;
        aceTags.push(`👑 ${attAce.name}：未移動命中+${attEff.stationaryHitBonus}%`);
      }
    }
    // 防禦方 ACE 迴避加成
    if (defEff && defEff.evadeBonus) {
      hitRate -= defEff.evadeBonus;
      defAceTags.push(`👑 ${defAce.name}：迴避+${defEff.evadeBonus}%`);
    }

    // 🏭 工廠 GRADE 2C：我方全體命中／迴避 +5%
    const camp = window.SFTW.Campaign;
    const hasFactoryG2C = !!(camp && camp.hasFactoryOption && camp.hasFactoryOption(2, "C"));
    if (hasFactoryG2C) {
      if (attacker.faction === "player") {
        hitRate += 5;
        aceTags.push("🏭 工廠 G2-C：命中+5%");
      }
      if (defender.faction === "player") {
        hitRate -= 5;
        defAceTags.push("🏭 工廠 G2-C：迴避+5%");
      }
    }

    // 精神力【集中】：1 回合內命中率與迴避率 +30%
    const isFocus = !!(attacker.buffs && attacker.buffs.focus);
    const isDefFocus = !!(defender.buffs && defender.buffs.focus);
    if (isFocus) hitRate += 30;
    if (isDefFocus) hitRate -= 30;

    if (defenseMode === "evade") {
      hitRate -= 28;
    }
    if (defender.buffs && defender.buffs.flash) {
      hitRate = 0;
    } else if (attacker.buffs && attacker.buffs.surehit) {
      hitRate = 100;
    } else {
      hitRate = Math.max(10, Math.min(100, Math.round(hitRate)));
    }

    // 2. 爆擊率 = 基礎 10% + 武器爆擊補正 + 全改造爆擊 BONUS + 技量差加權 + ACE 爆擊加成
    const skillDiff = attP.skill - defP.skill;
    const skillBonus = skillDiff > 0 ? skillDiff * 0.6 : skillDiff * 0.25;
    const fullCritBonus = attacker.fullBonusCrit || 0;
    let aceCritBonus = 0;
    if (attEff) {
      if (attEff.critBonus) {
        aceCritBonus += attEff.critBonus;
        aceTags.push(`👑 ${attAce.name}：爆擊+${attEff.critBonus}%`);
      }
      if (isRanged && attEff.rangedCritBonus) {
        aceCritBonus += attEff.rangedCritBonus;
        aceTags.push(`👑 ${attAce.name}：遠程爆擊+${attEff.rangedCritBonus}%`);
      }
      if (!isCounter && attEff.initiateCritBonus) {
        aceCritBonus += attEff.initiateCritBonus;
        aceTags.push(`👑 ${attAce.name}：先攻爆擊+${attEff.initiateCritBonus}%`);
      }
    }
    // 工廠 GRADE 4A：全體爆擊 +10%、爆擊倍率 +0.05×
    const hasFactoryG4A = !!(camp && camp.hasFactoryOption && camp.hasFactoryOption(4, "A"));
    let factoryCritBonus = 0;
    if (hasFactoryG4A && attacker.faction === "player") {
      factoryCritBonus = 10;
      aceTags.push("🏭 工廠 G4-A：爆擊+10%／倍率+0.05×");
    }
    const attParts = (attacker.faction === "player" && attacker.partsEffects) ? attacker.partsEffects : {};
    const defParts = (defender.faction === "player" && defender.partsEffects) ? defender.partsEffects : {};
    const critRate = Math.max(5, Math.min(95, Math.round(10 + (weapon.critBonus || 0) + fullCritBonus + skillBonus + aceCritBonus + factoryCritBonus)));

    // 3. 傷害 = 武器威力 * (近戰看格鬥 / 遠程看射擊 / 100) - (機體裝甲*0.8 + 駕駛防禦*0.65 + 地形防禦*2)
    const offenseStat = isRanged ? attP.shooting : attP.melee;
    const rawAttack = weapon.power * (offenseStat / 100);
    const ignoreTerrainDef = !!(attEff && attEff.ignoreTerrainDef);
    if (ignoreTerrainDef && defTerrain.defBonus > 0) {
      aceTags.push(`👑 ${attAce.name}：無視地形防禦`);
    }
    const terrainDefPart = ignoreTerrainDef ? 0 : (defTerrain.defBonus * 2);
    const totalDefense = defender.armor * 0.8 + defP.defense * 0.65 + terrainDefPart;
    let damage = Math.max(50, Math.round(rawAttack - totalDefense));

    // 攻擊方 ACE 傷害加成（皆為條件式或溫和增傷）
    let aceDmgMult = 1.0;
    if (attEff) {
      if (isMelee && attEff.meleeDmgPct) {
        aceDmgMult += attEff.meleeDmgPct;
        aceTags.push(`👑 ${attAce.name}：格鬥+${Math.round(attEff.meleeDmgPct * 100)}%`);
      }
      if (isRanged && attEff.rangedDmgPct) {
        aceDmgMult += attEff.rangedDmgPct;
        aceTags.push(`👑 ${attAce.name}：射擊+${Math.round(attEff.rangedDmgPct * 100)}%`);
      }
      if (!isCounter && attEff.initiateDmgPct) {
        aceDmgMult += attEff.initiateDmgPct;
        aceTags.push(`👑 ${attAce.name}：先攻+${Math.round(attEff.initiateDmgPct * 100)}%`);
      }
      if (isCounter && attEff.counterDmgPct) {
        aceDmgMult += attEff.counterDmgPct;
        aceTags.push(`👑 ${attAce.name}：反擊+${Math.round(attEff.counterDmgPct * 100)}%`);
      }
      if (isStationary && attEff.stationaryDmgPct) {
        aceDmgMult += attEff.stationaryDmgPct;
        aceTags.push(`👑 ${attAce.name}：未移動+${Math.round(attEff.stationaryDmgPct * 100)}%`);
      }
    }
    if (aceDmgMult !== 1.0) {
      damage = Math.max(50, Math.round(damage * aceDmgMult));
    }

    // 🧩 強化零件全武裝增傷（例：龍鱗戰魂徽章 +8%、無頭騎士煉獄核心 +10%、百年大鍋皇宗師印 +10%）
    if (attParts.allDmgPct) {
      damage = Math.max(50, Math.round(damage * (1 + attParts.allDmgPct)));
      aceTags.push(`🧩 強化零件：傷害+${Math.round(attParts.allDmgPct * 100)}%`);
    }

    // 精神力【魂】×2.2 ／ 【熱血】×2（兩者互斥）
    const isSoul = !!(attacker.buffs && attacker.buffs.soul);
    const isHotblood = !isSoul && !!(attacker.buffs && attacker.buffs.hotblood);
    if (isSoul) {
      damage = Math.round(damage * 2.2);
    } else if (isHotblood) {
      damage = Math.round(damage * 2);
    }

    // 防禦指令或精神力【鐵壁】減半傷害
    if (defenseMode === "guard") {
      damage = Math.round(damage * 0.5);
    }
    if (defender.buffs && defender.buffs.ironwall) {
      damage = Math.round(damage * 0.5);
    }
    // 防禦方 ACE 減傷被動（如磚屋王、漢賽爾 -10%）
    if (defEff && defEff.damageTakenPct) {
      damage = Math.max(50, Math.round(damage * (1 + defEff.damageTakenPct)));
      defAceTags.push(`👑 ${defAce.name}：受傷${Math.round(defEff.damageTakenPct * 100)}%`);
    }
    // 🧩 防禦方強化零件減傷（例：極冰光束塗層 -12%）
    if (defParts.damageTakenPct) {
      damage = Math.max(50, Math.round(damage * (1 + defParts.damageTakenPct)));
      defAceTags.push(`🧩 強化零件：受傷${Math.round(defParts.damageTakenPct * 100)}%`);
    }
    // 🏭 工廠 GRADE 4B：我方全體所受最終傷害 -5%
    const hasFactoryG4B = !!(camp && camp.hasFactoryOption && camp.hasFactoryOption(4, "B"));
    if (hasFactoryG4B && defender.faction === "player") {
      damage = Math.max(50, Math.round(damage * 0.95));
      defAceTags.push("🏭 工廠 G4-B：受傷-5%");
    }
    // 🕯️ BOSS 專屬特殊減傷結界（例：第 26 話賣火柴的小女孩；正負皆視為減傷百分比）
    if (defender.specialDamageReductionPct) {
      const redPct = Math.abs(defender.specialDamageReductionPct);
      damage = Math.max(50, Math.round(damage * Math.max(0.1, 1 - redPct)));
      defAceTags.push(`🕯️ 寒冬幻火結界：受傷-${Math.round(redPct * 100)}%`);
    }

    // 🕯️ 第 26 話二階段「四人說得護盾」：集滿規定說得人數前傷害完全無效
    const persuadeCur = Array.isArray(defender.persuadedByIds) ? defender.persuadedByIds.length : 0;
    const persuadeReq = defender.requirePersuadeCount || 0;
    const isPersuadeShielded = persuadeReq > 0 && persuadeCur < persuadeReq;
    if (isPersuadeShielded) {
      damage = 0;
      defAceTags.push(`🕯️ 孤獨心防結界（說得 ${persuadeCur}/${persuadeReq} 前傷害無效）`);
    }

    // 👵 第 26 話 50% 血量劇情後「指定角色（外婆）收尾」提示
    const requiresOtherFinisher = !!(
      defender.halfHpTriggered &&
      defender.requireFinisherTemplateId &&
      attacker.templateId !== defender.requireFinisherTemplateId
    );
    if (requiresOtherFinisher) {
      defAceTags.push("👵 需由【外婆・格林老奶奶】給予最後安撫一擊（最低保留 1 HP）");
    }

    let critMult = (attEff && attEff.critMultiplier) ? attEff.critMultiplier : this.CRIT_MULTIPLIER;
    if (attEff && attEff.critMultiplier && attEff.critMultiplier !== this.CRIT_MULTIPLIER) {
      aceTags.push(`👑 ${attAce.name}：爆擊${attEff.critMultiplier}×`);
    }
    if (hasFactoryG4A && attacker.faction === "player") {
      critMult = Math.round((critMult + 0.05) * 100) / 100;
    }
    if (attParts.critMultBonus) {
      critMult = Math.round((critMult + attParts.critMultBonus) * 100) / 100;
      aceTags.push(`🧩 強化零件：爆擊倍率+${attParts.critMultBonus.toFixed(2)}×`);
    }
    const critDamage = isPersuadeShielded ? 0 : Math.round(damage * critMult);

    return {
      hitRate,
      critRate,
      damage,
      critDamage,
      critMult,
      skillDiff,
      offenseType: isRanged ? "射擊" : "格鬥",
      isHotblood,
      isSoul,
      isFocus,
      isDefFocus,
      isSurehit: !!(attacker.buffs && attacker.buffs.surehit),
      isPersuadeShielded,
      persuadeProgress: persuadeReq > 0 ? { cur: persuadeCur, req: persuadeReq } : null,
      requiresOtherFinisher,
      terrainName: defTerrain.name,
      terrainDefBonus: ignoreTerrainDef ? 0 : defTerrain.defBonus,
      terrainEvaBonus: defTerrain.evaBonus,
      aceTags,
      defAceTags
    };
  },

  /**
   * 實際擲骰執行一次攻擊（含爆擊判定）
   */
  resolveStrike(stage, attacker, defender, weapon, defenseMode = "counter", opts = {}) {
    const calc = this.calculateAttack(stage, attacker, defender, weapon, defenseMode, opts);
    const hitRoll = Math.random() * 100;
    const hit = hitRoll < calc.hitRate;

    let isCrit = false;
    let actualDamage = 0;
    let triggeredHalfHpNow = false;
    let clampedByFinisherRule = false;

    if (hit) {
      if (calc.isPersuadeShielded) {
        actualDamage = 0;
      } else {
        const critRoll = Math.random() * 100;
        isCrit = critRoll < calc.critRate;
        actualDamage = isCrit ? calc.critDamage : calc.damage;
        let nextHp = Math.max(0, defender.hp - actualDamage);

        // 血量到達 50% 劇情鎖血觸發（第 26 話二階段「好想奶奶」）
        if (defender.halfHpTriggerRatio > 0 && !defender.halfHpTriggered) {
          const halfThreshold = Math.ceil(defender.maxHp * defender.halfHpTriggerRatio);
          if (nextHp <= halfThreshold) {
            nextHp = Math.max(1, halfThreshold);
            triggeredHalfHpNow = true;
          }
        } else if (calc.requiresOtherFinisher && nextHp <= 0) {
          // 需由外婆給予最後一擊時，非外婆攻擊最低保留 1 HP，防止意外卡關
          nextHp = 1;
          clampedByFinisherRule = true;
        }

        actualDamage = Math.max(0, defender.hp - nextHp);
        defender.hp = nextHp;
      }
    }

    if (!calc.isPersuadeShielded) {
      if (attacker.buffs && attacker.buffs.soul) {
        attacker.buffs.soul = false;
      } else if (attacker.buffs && attacker.buffs.hotblood) {
        attacker.buffs.hotblood = false;
      }
    }
    // 防禦方的【閃身】在遭攻擊一次後消耗
    if (defender.buffs && defender.buffs.flash) {
      defender.buffs.flash = false;
    }

    return {
      ...calc,
      hit,
      isCrit,
      actualDamage,
      triggeredHalfHpNow,
      clampedByFinisherRule,
      destroyed: defender.hp <= 0
    };
  },

  /**
   * 純粹依「敵我等級差」計算經驗值獲得量（不再綁定敵機個別擊破基準）
   * - 同等級擊破基準 300 EXP，未擊破交戰約 1/10（30 EXP）
   * - 我方高於敵方越多，比例越少；我方低於敵方越多，比例越高
   */
  calculateExpGain(ally, enemy, killed) {
    const STANDARD_KILL_EXP = 300;
    const levelDiff = (enemy.level || 1) - (ally.level || 1);

    let mult = 1.0;
    if (levelDiff === 0) {
      mult = 1.0;
    } else if (levelDiff < 0) {
      const above = Math.abs(levelDiff);
      if (above === 1) mult = 0.70;
      else if (above === 2) mult = 0.45;
      else if (above === 3) mult = 0.25;
      else mult = Math.max(0.10, 0.25 - (above - 3) * 0.05);
    } else {
      if (levelDiff === 1) mult = 1.35;
      else if (levelDiff === 2) mult = 1.75;
      else if (levelDiff === 3) mult = 2.20;
      else mult = Math.min(4.0, 2.20 + (levelDiff - 3) * 0.45);
    }

    const ratio = killed ? 1.0 : 0.1;
    const minExp = killed ? 25 : 5;
    return Math.max(minExp, Math.round(STANDARD_KILL_EXP * ratio * mult));
  },

  /**
   * 輔助機體「修理指令」經驗值公式：依【被修理友機等級 − 修理機等級】動態計算
   * - 同等級基準 150 EXP；修理高等級友機倍率大幅提高（最高 4.0× = 600 EXP），讓輔助機體好練等！
   * - 修理低等級友機倍率遞減，但保底至少 35 EXP
   */
  calculateRepairExpGain(healer, target) {
    const STANDARD_REPAIR_EXP = 150;
    const levelDiff = (target.level || 1) - (healer.level || 1);

    let mult = 1.0;
    if (levelDiff === 0) {
      mult = 1.0;
    } else if (levelDiff < 0) {
      const above = Math.abs(levelDiff);
      if (above === 1) mult = 0.75;
      else if (above === 2) mult = 0.55;
      else if (above === 3) mult = 0.40;
      else mult = Math.max(0.25, 0.40 - (above - 3) * 0.05);
    } else {
      if (levelDiff === 1) mult = 1.35;
      else if (levelDiff === 2) mult = 1.75;
      else if (levelDiff === 3) mult = 2.20;
      else mult = Math.min(4.0, 2.20 + (levelDiff - 3) * 0.45);
    }

    return Math.max(35, Math.round(STANDARD_REPAIR_EXP * mult));
  }
};
