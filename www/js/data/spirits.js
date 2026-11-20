/**
 * 精神力指令模組資料（每位駕駛員預留 6 個精神力欄位，未開啟以「？」顯示）
 */
window.SFTW = window.SFTW || {};
window.SFTW.MAX_SPIRIT_SLOTS = 6;

window.SFTW.Spirits = {
  hotblood: {
    id: "hotblood",
    name: "熱血",
    icon: "🔥",
    cost: 25,
    desc: "下次攻擊造成 2 倍傷害",
    type: "buff",
    buffKey: "hotblood",
    canUse(unit) {
      return unit.sp >= this.cost && !unit.buffs.hotblood;
    },
    apply(unit) {
      unit.sp -= this.cost;
      unit.buffs.hotblood = true;
      return `${unit.pilotName} 發動【熱血】！下次攻擊傷害 2 倍！`;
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

  surehit: {
    id: "surehit",
    name: "必中",
    icon: "🎯",
    cost: 15,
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

  ironwall: {
    id: "ironwall",
    name: "鐵壁",
    icon: "🛡️",
    cost: 20,
    desc: "本回合（含敵方回合）所受傷害減半",
    type: "buff",
    buffKey: "ironwall",
    canUse(unit) {
      return unit.sp >= this.cost && !unit.buffs.ironwall;
    },
    apply(unit) {
      unit.sp -= this.cost;
      unit.buffs.ironwall = true;
      return `${unit.pilotName} 發動【鐵壁】！鋼筋水泥裝甲啟動，受傷害減半！`;
    }
  },

  flash: {
    id: "flash",
    name: "閃身",
    icon: "💨",
    cost: 15,
    desc: "下次受到攻擊時必定完全閃避（命中率歸 0）",
    type: "buff",
    buffKey: "flash",
    canUse(unit) {
      return unit.sp >= this.cost && !unit.buffs.flash;
    },
    apply(unit) {
      unit.sp -= this.cost;
      unit.buffs.flash = true;
      return `${unit.pilotName} 發動【閃身】！下次遭攻擊必將完全閃避！`;
    }
  }
};
