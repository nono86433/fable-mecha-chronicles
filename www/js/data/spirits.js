/**
 * 精神力指令模組資料（每位駕駛員預留 6 個精神力欄位，未開啟以「？」顯示）
 */
window.SFTW = window.SFTW || {};
window.SFTW.MAX_SPIRIT_SLOTS = 6;
// 全員 6 格精神力預設解鎖等級：Lv.1 兩招，Lv.7 / 15 / 20 / 25 各新增一招！
window.SFTW.SPIRIT_UNLOCK_LEVELS = [1, 1, 7, 15, 20, 25];

/**
 * 取得角色模板的完整 6 格精神力學習表：[{ id, unlockLv, slotIndex }]
 */
window.SFTW.getSpiritLearnList = function getSpiritLearnList(tplOrSpiritIds) {
  const raw = Array.isArray(tplOrSpiritIds)
    ? tplOrSpiritIds
    : ((tplOrSpiritIds && Array.isArray(tplOrSpiritIds.spirits)) ? tplOrSpiritIds.spirits : []);
  const levels = window.SFTW.SPIRIT_UNLOCK_LEVELS || [1, 1, 7, 15, 20, 25];
  return raw.slice(0, window.SFTW.MAX_SPIRIT_SLOTS || 6).map((item, idx) => {
    if (item && typeof item === "object") {
      return { id: item.id, unlockLv: item.unlockLv || levels[idx] || 1, slotIndex: idx };
    }
    return { id: item, unlockLv: levels[idx] || 1, slotIndex: idx };
  });
};

/**
 * 依目前駕駛員等級回傳「已習得」的精神力 ID 清單
 */
window.SFTW.getUnlockedSpiritsForLevel = function getUnlockedSpiritsForLevel(tplOrSpiritIds, level = 1) {
  const lv = Number(level) || 1;
  return window.SFTW.getSpiritLearnList(tplOrSpiritIds)
    .filter(entry => entry.id && lv >= entry.unlockLv)
    .map(entry => entry.id);
};

/**
 * 計算駕駛員從 oldLevel 升級至 newLevel 時，本次新習得的精神力清單
 */
window.SFTW.getNewlyUnlockedSpirits = function getNewlyUnlockedSpirits(tplOrSpiritIds, oldLevel, newLevel) {
  const prev = Number(oldLevel) || 1;
  const next = Number(newLevel) || 1;
  if (next <= prev) return [];
  const Spirits = window.SFTW.Spirits || {};
  return window.SFTW.getSpiritLearnList(tplOrSpiritIds)
    .filter(entry => entry.id && Spirits[entry.id] && entry.unlockLv > prev && entry.unlockLv <= next)
    .map(entry => ({
      id: entry.id,
      unlockLv: entry.unlockLv,
      slotIndex: entry.slotIndex,
      spirit: Spirits[entry.id]
    }));
};

/**
 * 取得指定駕駛員施放某項精神力的實際 SP 消耗（含小紅帽熱血 35 SP、ACE 王牌減耗、以及工廠 GRADE 3 減耗！）
 */
window.SFTW.getSpiritCost = function getSpiritCost(spiritOrId, unitOrId = null) {
  const sp = typeof spiritOrId === "string"
    ? (window.SFTW.Spirits && window.SFTW.Spirits[spiritOrId])
    : spiritOrId;
  if (!sp) return 0;
  let cost = (typeof sp.getCost === "function") ? sp.getCost(unitOrId) : (sp.cost || 0);
  const ace = (unitOrId && window.SFTW.getActiveAceBonus) ? window.SFTW.getActiveAceBonus(unitOrId) : null;
  if (ace && ace.effects && ace.effects.spiritCostOverrides && typeof ace.effects.spiritCostOverrides[sp.id] === "number") {
    cost = ace.effects.spiritCostOverrides[sp.id];
  }
  // 🏭 工廠 GRADE 3 精神力減耗（全隊生效，多周目累加後可同時生效！）
  const camp = window.SFTW.Campaign;
  if (camp && typeof camp.hasFactoryOption === "function") {
    if (camp.hasFactoryOption(3, "A") && (sp.id === "hotblood" || sp.id === "soul")) {
      cost = Math.max(1, Math.round(cost * 0.85));
    }
    if (camp.hasFactoryOption(3, "B") && (sp.id === "luck" || sp.id === "bless")) {
      cost = Math.max(1, Math.round(cost * 0.75));
    }
    if (camp.hasFactoryOption(3, "C") && sp.id === "focus") {
      cost = 10;
    }
  }
  // ⭐ 共通技能【集中力】：全精神力 SP 消耗 -15%
  if (unitOrId && window.SFTW.getUnitSkillProfile) {
    const spProf = window.SFTW.getUnitSkillProfile(unitOrId);
    if (spProf && spProf.eff && spProf.eff.allSpiritCostPct) {
      cost = Math.max(1, Math.round(cost * (1 + spProf.eff.allSpiritCostPct)));
    }
  }
  // 🗼 試煉塔 BUFF【超頻精神迴路】：全精神力 SP 消耗 -15% × 層數（最多 3 層＝-45%，最低保底 5 SP）
  const gState = window.SFTW.Game && window.SFTW.Game.state;
  if (gState && gState.stage && gState.stage.isTowerStage && gState.towerBuffs && window.SFTW.Tower) {
    const agg = window.SFTW.Tower.aggregateBuffs(gState.towerBuffs);
    if (agg.spiritCostReductionPct > 0) {
      cost = Math.max(5, Math.round(cost * (1 - agg.spiritCostReductionPct)));
    }
  }
  return cost;
};

window.SFTW.Spirits = {
  hotblood: {
    id: "hotblood",
    name: "熱血",
    icon: "🔥",
    cost: 40,
    getCost(unitOrId) {
      const id = typeof unitOrId === "string"
        ? unitOrId
        : (unitOrId && (unitOrId.templateId || unitOrId.spriteId || ""));
      return String(id).startsWith("redhood") ? 35 : 40;
    },
    desc: "下次攻擊造成 2 倍傷害",
    type: "buff",
    buffKey: "hotblood",
    canUse(unit) {
      const cost = window.SFTW.getSpiritCost(this, unit);
      return unit.sp >= cost && !unit.buffs.hotblood && !unit.buffs.soul;
    },
    apply(unit) {
      const cost = window.SFTW.getSpiritCost(this, unit);
      unit.sp -= cost;
      unit.buffs.hotblood = true;
      return `${unit.pilotName} 發動【熱血】！下次攻擊傷害 2 倍！`;
    }
  },

  soul: {
    id: "soul",
    name: "魂",
    icon: "🌟",
    cost: 50,
    desc: "下次攻擊造成 2.2 倍傷害",
    type: "buff",
    buffKey: "soul",
    canUse(unit) {
      const cost = window.SFTW.getSpiritCost(this, unit);
      return unit.sp >= cost && !unit.buffs.soul && !unit.buffs.hotblood;
    },
    apply(unit) {
      const cost = window.SFTW.getSpiritCost(this, unit);
      unit.sp -= cost;
      unit.buffs.soul = true;
      return `${unit.pilotName} 發動【魂】！下次攻擊傷害 2.2 倍！`;
    }
  },

  guts: {
    id: "guts",
    name: "毅力",
    icon: "💚",
    cost: 20,
    desc: "回復自身 50% 最大 HP",
    type: "heal",
    canUse(unit) {
      return unit.sp >= this.cost && unit.hp < unit.maxHp;
    },
    apply(unit) {
      unit.sp -= this.cost;
      const heal = Math.round(unit.maxHp * 0.5);
      const before = unit.hp;
      unit.hp = Math.min(unit.maxHp, unit.hp + heal);
      const gained = unit.hp - before;
      return `${unit.pilotName} 發動【毅力】！回復了 ${gained} HP！`;
    }
  },

  superguts: {
    id: "superguts",
    name: "大根性",
    icon: "💖",
    cost: 35,
    desc: "自身 HP 完全回復",
    type: "heal",
    canUse(unit) {
      return unit.sp >= this.cost && unit.hp < unit.maxHp;
    },
    apply(unit) {
      unit.sp -= this.cost;
      const before = unit.hp;
      unit.hp = unit.maxHp;
      const gained = unit.hp - before;
      return `${unit.pilotName} 發動【大根性】！HP 完全回復（+${gained} HP）！`;
    }
  },

  surehit: {
    id: "surehit",
    name: "必中",
    icon: "🎯",
    cost: 20,
    desc: "本回合攻擊命中率變成 100%",
    type: "buff",
    buffKey: "surehit",
    canUse(unit) {
      return unit.sp >= this.cost && !unit.buffs.surehit;
    },
    apply(unit) {
      unit.sp -= this.cost;
      unit.buffs.surehit = true;
      return `${unit.pilotName} 發動【必中】！本回合攻擊絕不落空！`;
    }
  },

  focus: {
    id: "focus",
    name: "集中",
    icon: "👁️",
    cost: 15,
    desc: "1 回合內命中率與迴避率提升 30%",
    type: "buff",
    buffKey: "focus",
    canUse(unit) {
      const cost = window.SFTW.getSpiritCost(this, unit);
      return unit.sp >= cost && !unit.buffs.focus;
    },
    apply(unit) {
      const cost = window.SFTW.getSpiritCost(this, unit);
      unit.sp -= cost;
      unit.buffs.focus = true;
      return `${unit.pilotName} 發動【集中】！1 回合內命中率與迴避率 +30%！`;
    }
  },

  accel: {
    id: "accel",
    name: "加速",
    icon: "⚡",
    cost: 15,
    desc: "本回合移動力 +2（移動前使用）",
    type: "buff",
    buffKey: "accel",
    canUse(unit) {
      return unit.sp >= this.cost && !unit.buffs.accel && !unit.hasMoved;
    },
    apply(unit) {
      unit.sp -= this.cost;
      unit.buffs.accel = true;
      return `${unit.pilotName} 發動【加速】！本回合移動力 +2！`;
    }
  },

  snipe: {
    id: "snipe",
    name: "狙擊",
    icon: "🔭",
    cost: 20,
    desc: "1 回合內武器射程增加 +1 格",
    type: "buff",
    buffKey: "snipe",
    canUse(unit) {
      return unit.sp >= this.cost && !unit.buffs.snipe;
    },
    apply(unit) {
      unit.sp -= this.cost;
      unit.buffs.snipe = true;
      return `${unit.pilotName} 發動【狙擊】！1 回合內全武裝射程 +1 格！`;
    }
  },

  ironwall: {
    id: "ironwall",
    name: "鐵壁",
    icon: "🛡️",
    cost: 20,
    desc: "本回合（含敵方回合）所受傷害減半",
    type: "buff",
    buffKey: "ironwall",
    canUse(unit) {
      const cost = window.SFTW.getSpiritCost(this, unit);
      return unit.sp >= cost && !unit.buffs.ironwall;
    },
    apply(unit) {
      const cost = window.SFTW.getSpiritCost(this, unit);
      unit.sp -= cost;
      unit.buffs.ironwall = true;
      return `${unit.pilotName} 發動【鐵壁】！鋼筋水泥裝甲啟動，受傷害減半！`;
    }
  },

  flash: {
    id: "flash",
    name: "必閃",
    icon: "💨",
    cost: 10,
    desc: "下次受到攻擊時必定完全閃避（命中率歸 0）",
    type: "buff",
    buffKey: "flash",
    canUse(unit) {
      return unit.sp >= this.cost && !unit.buffs.flash;
    },
    apply(unit) {
      unit.sp -= this.cost;
      unit.buffs.flash = true;
      return `${unit.pilotName} 發動【必閃】！下次遭攻擊必將完全閃避！`;
    }
  },

  luck: {
    id: "luck",
    name: "幸運",
    icon: "🍀",
    cost: 40,
    desc: "下次擊墜敵人時獲得的資金變為 2 倍",
    type: "buff",
    buffKey: "luck",
    canUse(unit) {
      const cost = window.SFTW.getSpiritCost(this, unit);
      return unit.sp >= cost && !unit.buffs.luck;
    },
    apply(unit) {
      const cost = window.SFTW.getSpiritCost(this, unit);
      unit.sp -= cost;
      unit.buffs.luck = true;
      return `${unit.pilotName} 發動【幸運】！下次擊墜敵軍獲得資金 2 倍！`;
    }
  },

  bless: {
    id: "bless",
    name: "祝福",
    icon: "✨",
    cost: 50,
    desc: "指定我方任一單位獲得「幸運」效果（下次擊墜資金 2 倍）",
    type: "targetAllyBuff",
    targetType: "ally",
    buffKey: "luck",
    getValidTargets(caster, units) {
      return (units || []).filter(u => u && u.hp > 0 && u.faction === "player" && !(u.buffs && u.buffs.luck));
    },
    canUse(unit, units) {
      const cost = window.SFTW.getSpiritCost(this, unit);
      if (unit.sp < cost) return false;
      if (Array.isArray(units)) {
        return this.getValidTargets(unit, units).length > 0;
      }
      return true;
    },
    apply(caster, target) {
      if (!target) return "";
      const cost = window.SFTW.getSpiritCost(this, caster);
      caster.sp -= cost;
      target.buffs = target.buffs || {};
      target.buffs.luck = true;
      return `${caster.pilotName} 對【${target.pilotName}】施展【祝福】！賦予「🍀 幸運（下次擊墜資金 2 倍）」效果！`;
    }
  },

  trust: {
    id: "trust",
    name: "信賴",
    icon: "🤝",
    cost: 25,
    healAmount: 2000,
    desc: "回復指定我方單位 2,000 HP",
    type: "targetAllyHeal",
    targetType: "ally",
    getValidTargets(caster, units) {
      return (units || []).filter(u => u && u.hp > 0 && u.faction === "player" && u.hp < u.maxHp);
    },
    canUse(unit, units) {
      const cost = window.SFTW.getSpiritCost(this, unit);
      if (unit.sp < cost) return false;
      if (Array.isArray(units)) {
        return this.getValidTargets(unit, units).length > 0;
      }
      return true;
    },
    apply(caster, target) {
      if (!target) return "";
      const cost = window.SFTW.getSpiritCost(this, caster);
      caster.sp -= cost;
      const before = target.hp;
      target.hp = Math.min(target.maxHp, target.hp + this.healAmount);
      const gained = target.hp - before;
      return `${caster.pilotName} 對【${target.pilotName}】施展【信賴】！回復 ${gained} HP（${target.hp}/${target.maxHp}）！`;
    }
  }
};
