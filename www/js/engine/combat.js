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
    const attTerrain = window.SFTW.Grid.getTerrain(stage, attacker.x, attacker.y);
    const dist = window.SFTW.Grid.distance(attacker.x, attacker.y, defender.x, defender.y);
    const attP = attacker.pilotStats;
    const defP = defender.pilotStats;
    const isCounter = !!(opts && opts.isCounter);
    const isRanged = weapon && weapon.type === "ranged";
    const isMelee = !isRanged;
    const isStationary = typeof attacker.movedThisTurn === "boolean"
      ? !attacker.movedThisTurn
      : !attacker.hasMoved;
    const defMoved = typeof defender.movedThisTurn === "boolean"
      ? !!defender.movedThisTurn
      : !!defender.hasMoved;

    const attAce = window.SFTW.getActiveAceBonus ? window.SFTW.getActiveAceBonus(attacker) : null;
    const defAce = window.SFTW.getActiveAceBonus ? window.SFTW.getActiveAceBonus(defender) : null;
    const attEff = attAce && attAce.effects ? attAce.effects : null;
    const defEff = defAce && defAce.effects ? defAce.effects : null;
    const attSkillProf = (attacker.faction === "player" && window.SFTW.getUnitSkillProfile) ? window.SFTW.getUnitSkillProfile(attacker) : null;
    const defSkillProf = (defender.faction === "player" && window.SFTW.getUnitSkillProfile) ? window.SFTW.getUnitSkillProfile(defender) : null;
    const attSk = attSkillProf ? attSkillProf.eff : null;
    const defSk = defSkillProf ? defSkillProf.eff : null;
    const aceTags = [];
    const defAceTags = [];

    // 計算【底力（Potential）】分階數值
    const calcPotential = (u, sk) => {
      if (!sk || !sk.potential || !u || !u.maxHp) return { armorPct: 0, bonus: 0, tier: 0 };
      const ratio = u.hp / u.maxHp;
      if (ratio <= 0.25) return { armorPct: 0.22, bonus: 18, tier: 3 };
      if (ratio <= 0.50) return { armorPct: 0.12, bonus: 10, tier: 2 };
      if (ratio <= 0.75) return { armorPct: 0.05, bonus: 5, tier: 1 };
      return { armorPct: 0, bonus: 0, tier: 0 };
    };
    const attPot = calcPotential(attacker, attSk);
    const defPot = calcPotential(defender, defSk);

    // 1. 命中率 = 基準 + (機體命中 + 駕駛命中*0.75 + 武器命中補正) - (機體運動性 + 駕駛迴避*0.75 + 地形迴避)
    //    ※ 駕駛員權重 0.75 × 差值倍率 0.65 ≈ 0.4875（對齊正統機戰每 2 點命中／迴避 ≈ 1%，每次 +5 點提供約 ±2.5%）
    const hitScore = attacker.mechAccuracy + attP.accuracy * 0.75 + (weapon.hitBonus || 0);
    const evadeScore = defender.mobility + defP.evasion * 0.75 + defTerrain.evaBonus;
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

    // ⭐ 固有專屬特技 ＋ PP 共通技能（命中／迴避）
    if (attSk) {
      if (attSk.hitBonus) {
        hitRate += attSk.hitBonus;
        aceTags.push(`⭐ 見切：命中+${attSk.hitBonus}%`);
      }
      if (attSk.lowHpThreshold && attacker.maxHp > 0 && (attacker.hp / attacker.maxHp) <= attSk.lowHpThreshold && attSk.lowHpHitBonus) {
        hitRate += attSk.lowHpHitBonus;
        aceTags.push(`🔥 紅蓮意志：命中+${attSk.lowHpHitBonus}%`);
      }
      if (attPot.bonus > 0) {
        hitRate += attPot.bonus;
        aceTags.push(`🔥 底力 Lv.${attPot.tier}：命/爆+${attPot.bonus}%`);
      }
    }
    if (defSk) {
      if (defSk.evadeBonus) {
        hitRate -= defSk.evadeBonus;
        defAceTags.push(`⭐ 見切：迴避+${defSk.evadeBonus}%`);
      }
      if (defSk.lowHpThreshold && defender.maxHp > 0 && (defender.hp / defender.maxHp) <= defSk.lowHpThreshold && defSk.lowHpEvadeBonus) {
        hitRate -= defSk.lowHpEvadeBonus;
        defAceTags.push(`🔥 紅蓮意志：迴避+${defSk.lowHpEvadeBonus}%`);
      }
      if (defPot.bonus > 0) {
        hitRate -= defPot.bonus;
        defAceTags.push(`🔥 底力 Lv.${defPot.tier}：避+${defPot.bonus}%／甲+${Math.round(defPot.armorPct * 100)}%`);
      }
      if (defSk.movedEvadeBonus && defMoved) {
        hitRate -= defSk.movedEvadeBonus;
        defAceTags.push(`💰 還債求生術：移動迴避+${defSk.movedEvadeBonus}%`);
      }
      const defCell = stage && stage.map && stage.map[defender.y] ? stage.map[defender.y][defender.x] : null;
      if (defSk.terrainEvadeBonus && (defCell === "F" || defCell === "B")) {
        hitRate -= defSk.terrainEvadeBonus;
        defAceTags.push(`🌲 森林狂斧：地形迴避+${defSk.terrainEvadeBonus}%`);
      }
    }
    if (defender.tempEvadeBonus) {
      hitRate -= defender.tempEvadeBonus;
      defAceTags.push(`🍪 焦糖切換：迴避+${defender.tempEvadeBonus}%`);
    }

    // 🎵 人魚公主【治癒潮汐曲】周圍 1 格友軍光環（命中／迴避 +6%）
    const allUnits = (opts && Array.isArray(opts.units))
      ? opts.units
      : ((window.SFTW.Game && window.SFTW.Game.state && window.SFTW.Game.state.units) || []);
    if (allUnits.length && window.SFTW.getUnitSkillProfile) {
      const hasAuraFor = (targetUnit) => {
        if (!targetUnit || targetUnit.faction !== "player") return null;
        for (const u of allUnits) {
          if (!u || u.faction !== "player" || u.hp <= 0 || u.id === targetUnit.id) continue;
          const p = window.SFTW.getUnitSkillProfile(u);
          if (p && p.eff && p.eff.auraRange > 0 && (p.eff.auraHitBonus || p.eff.auraEvadeBonus)) {
            if (window.SFTW.Grid.distance(u.x, u.y, targetUnit.x, targetUnit.y) <= p.eff.auraRange) {
              return p.eff;
            }
          }
        }
        return null;
      };
      const attAura = hasAuraFor(attacker);
      if (attAura && attAura.auraHitBonus) {
        hitRate += attAura.auraHitBonus;
        aceTags.push(`🎵 治癒潮汐曲：命中+${attAura.auraHitBonus}%`);
      }
      const defAura = hasAuraFor(defender);
      if (defAura && defAura.auraEvadeBonus) {
        hitRate -= defAura.auraEvadeBonus;
        defAceTags.push(`🎵 治癒潮汐曲：迴避+${defAura.auraEvadeBonus}%`);
      }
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

    // 2. 爆擊率 = 基礎 10% + 武器爆擊補正 + 全改造爆擊 BONUS + 技量差加權 + ACE 爆擊加成 + 技能加成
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
    if (attSk) {
      if (isMelee && attSk.meleeCritBonus) {
        aceCritBonus += attSk.meleeCritBonus;
        aceTags.push(`🌲 森林狂斧：格鬥爆擊+${attSk.meleeCritBonus}%`);
      }
      if (attPot.bonus > 0) {
        aceCritBonus += attPot.bonus;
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

    // 3. 傷害 = 武器威力 * (近戰看格鬥 / 遠程看射擊 / 100) - (有效裝甲*0.8 + 駕駛防禦*0.65 + 地形防禦*2)
    const offenseStat = isRanged ? attP.shooting : attP.melee;
    const rawAttack = weapon.power * (offenseStat / 100);
    const ignoreTerrainDef = !!(attEff && attEff.ignoreTerrainDef);
    if (ignoreTerrainDef && defTerrain.defBonus > 0) {
      aceTags.push(`👑 ${attAce.name}：無視地形防禦`);
    }
    const terrainDefPart = ignoreTerrainDef ? 0 : (defTerrain.defBonus * 2);

    // 破甲（破甲打擊 +12%、稻草人遠程弱點解析 +12%、試煉塔破甲貫穿彈頭 +15%×N）＆ 防禦方臨時裝甲（皮諾丘修理+15%、底力裝甲）
    const isTowerBattle = !!(stage && stage.isTowerStage);
    const towerBuffsNow = (isTowerBattle && window.SFTW.Game && window.SFTW.Game.state && window.SFTW.Game.state.towerBuffs) || null;
    const towerAgg = (isTowerBattle && towerBuffsNow && window.SFTW.Tower) ? window.SFTW.Tower.aggregateBuffs(towerBuffsNow) : null;
    let armorPiercePct = 0;
    if (attSk) {
      if (attSk.armorPiercePct) {
        armorPiercePct += attSk.armorPiercePct;
        aceTags.push(`⚔️ 破甲打擊：無視${Math.round(attSk.armorPiercePct * 100)}%裝甲`);
      }
      if (attSk.longRangeArmorPiercePct && dist >= (attSk.longRangeMinDist || 3)) {
        armorPiercePct += attSk.longRangeArmorPiercePct;
        aceTags.push(`🧠 弱點解析：無視${Math.round(attSk.longRangeArmorPiercePct * 100)}%裝甲`);
      }
    }
    if (towerAgg && attacker.faction === "player" && towerAgg.armorPiercePct > 0) {
      armorPiercePct += towerAgg.armorPiercePct;
      aceTags.push(`🗼 破甲彈頭：無視${Math.round(towerAgg.armorPiercePct * 100)}%裝甲`);
    }
    let effDefArmor = defender.armor;
    if (defPot.armorPct > 0) {
      effDefArmor = Math.round(effDefArmor * (1 + defPot.armorPct));
    }
    if (defender.tempArmorBuffPct) {
      effDefArmor = Math.round(effDefArmor * (1 + defender.tempArmorBuffPct));
      defAceTags.push(`🔧 誠實木工魂：裝甲+${Math.round(defender.tempArmorBuffPct * 100)}%`);
    }
    if (armorPiercePct > 0) {
      effDefArmor = Math.round(effDefArmor * Math.max(0.15, 1 - armorPiercePct));
    }
    // 防禦裝甲連動＋強化減傷（以基準防禦 120 為無變動支點，超過 120 後同步放大有效裝甲與固定減傷，讓每 +5 防禦實質減少約 30～41 傷害）
    const defOverBase = Math.max(0, (defP.defense || 0) - 120);
    const defArmorScale = 1 + defOverBase / 110;
    const totalDefense = effDefArmor * defArmorScale * 0.8 + defP.defense * 0.65 + defOverBase * 4.5 + terrainDefPart;
    let damage = Math.max(50, Math.round(rawAttack - totalDefense));

    // 攻擊方 ACE ＋ 特殊技能傷害加成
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
    if (attSk) {
      if (attSk.lowHpThreshold && attacker.maxHp > 0 && (attacker.hp / attacker.maxHp) <= attSk.lowHpThreshold && attSk.lowHpDmgPct) {
        aceDmgMult += attSk.lowHpDmgPct;
        aceTags.push(`🔥 紅蓮意志：傷害+${Math.round(attSk.lowHpDmgPct * 100)}%`);
      }
      if (isCounter && attSk.counterDmgPct) {
        aceDmgMult += attSk.counterDmgPct;
        aceTags.push(`↩️ 反擊專家：反擊+${Math.round(attSk.counterDmgPct * 100)}%`);
      }
      const attCell = stage && stage.map && stage.map[attacker.y] ? stage.map[attacker.y][attacker.x] : null;
      if (attSk.terrainDmgPct && (attCell === "F" || attCell === "B")) {
        aceDmgMult += attSk.terrainDmgPct;
        aceTags.push(`🌲 森林狂斧：地形傷害+${Math.round(attSk.terrainDmgPct * 100)}%`);
      }
    }
    if (aceDmgMult !== 1.0) {
      damage = Math.max(50, Math.round(damage * aceDmgMult));
    }

    // 🧩 強化零件全武裝增傷（例：龍鱗戰魂徽章 +8%、無頭騎士煉獄核心 +10%、百年大鍋皇宗師印 +10%、紅豆湯帝國特許狀 +6%）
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

    // 防禦指令（豬三弟耐震壁壘 HP≥50% 時減傷 55%）或精神力【鐵壁】減半傷害
    if (defenseMode === "guard") {
      let guardMult = 0.5;
      if (defSk && defSk.highHpGuardBonusPct && defender.maxHp > 0 && (defender.hp / defender.maxHp) >= 0.5) {
        guardMult = Math.max(0.3, 0.5 - defSk.highHpGuardBonusPct);
        defAceTags.push(`🧱 耐震壁壘：防禦減傷+${Math.round(defSk.highHpGuardBonusPct * 100)}%`);
      }
      damage = Math.round(damage * guardMult);
    }
    if (defender.buffs && defender.buffs.ironwall) {
      damage = Math.round(damage * 0.5);
    }
    // 防禦方 ACE 減傷被動（如磚屋王、漢賽爾 -10%）
    if (defEff && defEff.damageTakenPct) {
      damage = Math.max(50, Math.round(damage * (1 + defEff.damageTakenPct)));
      defAceTags.push(`👑 ${defAce.name}：受傷${Math.round(defEff.damageTakenPct * 100)}%`);
    }
    // ⭐ 防禦方特殊技能減傷（堅壁防護 -8%、魔鏡折射盾遠程 -15%、覺醒獅吼 -15%、妹妹切換哥哥 -10%）
    if (defSk && defSk.damageTakenPct) {
      damage = Math.max(50, Math.round(damage * (1 + defSk.damageTakenPct)));
      defAceTags.push(`🛡️ 堅壁防護：受傷${Math.round(defSk.damageTakenPct * 100)}%`);
    }
    if (defSk && defSk.rangedDamageTakenPct && dist >= 2) {
      damage = Math.max(50, Math.round(damage * (1 + defSk.rangedDamageTakenPct)));
      defAceTags.push(`🪞 魔鏡折射盾：遠程受傷${Math.round(defSk.rangedDamageTakenPct * 100)}%`);
    }
    if (defender.lionRoarShieldPct > 0) {
      damage = Math.max(50, Math.round(damage * (1 - defender.lionRoarShieldPct)));
      defAceTags.push(`🦁 覺醒獅吼：下擊受傷-${Math.round(defender.lionRoarShieldPct * 100)}%`);
    }
    if (defender.tempDmgTakenPct) {
      damage = Math.max(50, Math.round(damage * (1 + defender.tempDmgTakenPct)));
      defAceTags.push(`🍬 雙核切換：受傷${Math.round(defender.tempDmgTakenPct * 100)}%`);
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
    // 🗼 試煉塔 BUFF【童話奇蹟力場】：乘法遞減減傷 ×0.9^N（上限 5 層 ≈ -41%）
    if (towerAgg && defender.faction === "player" && towerAgg.damageTakenMult < 0.999) {
      damage = Math.max(50, Math.round(damage * towerAgg.damageTakenMult));
      const redShow = Math.round((1 - towerAgg.damageTakenMult) * 100);
      defAceTags.push(`🗼 奇蹟力場：受傷-${redShow}%`);
    }
    // 💢 試煉塔動態狂暴：超過本波狂暴回合上限後，敵全體每超時 1 回合攻擊 +15%！
    if (isTowerBattle && attacker.faction === "enemy" && stage.towerEnrageLimit > 0) {
      const gSt = window.SFTW.Game && window.SFTW.Game.state;
      const curWTurn = (gSt && gSt.towerWaveTurn) || 1;
      if (curWTurn > stage.towerEnrageLimit) {
        const overTurns = curWTurn - stage.towerEnrageLimit;
        const enragePct = overTurns * 15;
        damage = Math.max(50, Math.round(damage * (1 + overTurns * 0.15)));
        aceTags.push(`💢 超時狂暴：攻擊+${enragePct}%`);
      }
    }
    // ⭐ 固定吸傷護盾（豬三弟耐震壁壘 350／漢賽爾焦糖裝甲層 300）
    if (defSk && defSk.flatBarrier > 0) {
      damage = Math.max(50, damage - defSk.flatBarrier);
      defAceTags.push(`🛡️ 固定護盾：吸收 ${defSk.flatBarrier} 傷`);
    }
    // 👠 灰姑娘【午夜幻影步】提示
    if (defSk && defSk.mirageEvadeChance > 0 && !(attacker.buffs && attacker.buffs.surehit)) {
      defAceTags.push(`👠 午夜幻影步：${Math.round(defSk.mirageEvadeChance * 100)}% 玻璃殘影迴避`);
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
    if (towerAgg && attacker.faction === "player" && towerAgg.critMultBonus > 0) {
      critMult = Math.round((critMult + towerAgg.critMultBonus) * 100) / 100;
      aceTags.push(`🗼 星火增幅：爆擊倍率+${towerAgg.critMultBonus.toFixed(2)}×`);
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
    // 👠 灰姑娘【午夜幻影步】：遭非必中攻擊時 18% 機率「玻璃殘影」完全迴避
    let mirageEvaded = false;
    const defSkillProf = (defender.faction === "player" && window.SFTW.getUnitSkillProfile) ? window.SFTW.getUnitSkillProfile(defender) : null;
    if (defSkillProf && defSkillProf.eff && defSkillProf.eff.mirageEvadeChance > 0 && !calc.isSurehit && !(defender.buffs && defender.buffs.flash)) {
      if (Math.random() < defSkillProf.eff.mirageEvadeChance) {
        mirageEvaded = true;
      }
    }
    const hitRoll = Math.random() * 100;
    const hit = !mirageEvaded && (hitRoll < calc.hitRate);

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

    // 🦁 膽小獅【覺醒獅吼】消耗（受擊後清除）
    if (defender.lionRoarShieldPct > 0) {
      defender.lionRoarShieldPct = 0;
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
      mirageEvaded,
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
