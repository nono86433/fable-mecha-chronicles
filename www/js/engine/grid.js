/**
 * 棋盤運算引擎：地形查詢、移動範圍（含地形消耗與敵軍阻擋）、射程判定
 */
window.SFTW = window.SFTW || {};

window.SFTW.Grid = {
  distance(x1, y1, x2, y2) {
    return Math.abs(x1 - x2) + Math.abs(y1 - y2);
  },

  inBounds(stage, x, y) {
    return x >= 0 && y >= 0 && x < stage.width && y < stage.height;
  },

  getTerrain(stage, x, y) {
    const code = stage.map[y][x];
    return window.SFTW.Terrains[code] || window.SFTW.Terrains.P;
  },

  getUnitAt(units, x, y) {
    return units.find(u => u.hp > 0 && u.x === x && u.y === y) || null;
  },

  getEffectiveMove(unit) {
    if (unit && unit.statDebuff && unit.statDebuff.immobilize) return 0;
    let extra = (unit.buffs && unit.buffs.accel) ? 2 : 0;
    // 🏭 工廠 GRADE 4C：每關第 1 回合我方全體移動力 +1
    if (
      unit && unit.faction === "player"
      && window.SFTW.Game && window.SFTW.Game.state && window.SFTW.Game.state.turn === 1
      && window.SFTW.Campaign && window.SFTW.Campaign.hasFactoryOption
      && window.SFTW.Campaign.hasFactoryOption(4, "C")
    ) {
      extra += 1;
    }
    return unit.move + extra;
  },

  /**
   * 計算機體可抵達的所有格子（可穿過友軍但不能停在友軍上；不可穿過敵軍與不可通行地形）
   */
  getReachableTiles(stage, units, unit) {
    const maxMove = this.getEffectiveMove(unit);
    const bestCost = new Map();
    const key = (x, y) => `${x},${y}`;
    const queue = [{ x: unit.x, y: unit.y, cost: 0 }];
    bestCost.set(key(unit.x, unit.y), 0);

    const dirs = [
      [1, 0], [-1, 0], [0, 1], [0, -1]
    ];

    while (queue.length > 0) {
      queue.sort((a, b) => a.cost - b.cost);
      const cur = queue.shift();

      for (const [dx, dy] of dirs) {
        const nx = cur.x + dx;
        const ny = cur.y + dy;
        if (!this.inBounds(stage, nx, ny)) continue;

        const terrain = this.getTerrain(stage, nx, ny);
        if (!terrain.passable) continue;

        const occ = this.getUnitAt(units, nx, ny);
        if (occ && occ.faction !== unit.faction) continue;

        const nextCost = cur.cost + terrain.moveCost;
        if (nextCost > maxMove) continue;

        const k = key(nx, ny);
        if (!bestCost.has(k) || nextCost < bestCost.get(k)) {
          bestCost.set(k, nextCost);
          queue.push({ x: nx, y: ny, cost: nextCost });
        }
      }
    }

    const reachable = [];
    for (const k of bestCost.keys()) {
      const [x, y] = k.split(",").map(Number);
      const occ = this.getUnitAt(units, x, y);
      if (!occ || occ.id === unit.id) {
        reachable.push({ x, y });
      }
    }
    return reachable;
  },

  /**
   * 取得機體套用【🔭 狙擊】後該武器的有效最大射程（1 回合內武器射程 +1）
   */
  getEffectiveWeaponMaxRange(unit, weapon) {
    const base = weapon ? (weapon.maxRange || 1) : 1;
    const snipeBonus = (unit && unit.buffs && unit.buffs.snipe) ? 1 : 0;
    return base + snipeBonus;
  },

  /**
   * 計算指定武器從 (ux, uy) 出發的射程格
   */
  getWeaponRangeTiles(stage, ux, uy, weapon, unit = null) {
    const maxRange = this.getEffectiveWeaponMaxRange(unit, weapon);
    const tiles = [];
    for (let y = 0; y < stage.height; y++) {
      for (let x = 0; x < stage.width; x++) {
        const d = this.distance(ux, uy, x, y);
        if (d >= weapon.minRange && d <= maxRange) {
          tiles.push({ x, y });
        }
      }
    }
    return tiles;
  },

  /**
   * 取得機體在目前位置下，指定武器可命中的敵對目標清單
   */
  getTargetsForWeapon(units, attacker, weapon) {
    const maxRange = this.getEffectiveWeaponMaxRange(attacker, weapon);
    return units.filter(target => {
      if (target.hp <= 0 || target.faction === attacker.faction) return false;
      const d = this.distance(attacker.x, attacker.y, target.x, target.y);
      return d >= weapon.minRange && d <= maxRange;
    });
  },

  /**
   * 判斷機體在目前位置下，是否有任何武器能攻擊到任何敵人
   * （核心規則：只有在攻擊範圍內有敵人時，指令選單才會出現「攻擊」）
   */
  getUsableWeapons(units, attacker) {
    return attacker.weapons.filter(w => this.getTargetsForWeapon(units, attacker, w).length > 0);
  },

  /**
   * 反擊時挑選最佳可用武器
   */
  getBestCounterWeapon(defender, attacker) {
    const d = this.distance(defender.x, defender.y, attacker.x, attacker.y);
    const valid = defender.weapons.filter(w => d >= w.minRange && d <= this.getEffectiveWeaponMaxRange(defender, w));
    if (valid.length === 0) return null;
    valid.sort((a, b) => b.power - a.power);
    return valid[0];
  },

  /**
   * 計算敵方單位移動 + 攻擊的總威脅範圍（點選敵人時顯示）
   */
  getThreatTiles(stage, units, unit) {
    const moveTiles = this.getReachableTiles(stage, units, unit);
    const set = new Set();
    for (const mt of moveTiles) {
      for (const w of unit.weapons) {
        const rangeTiles = this.getWeaponRangeTiles(stage, mt.x, mt.y, w, unit);
        for (const rt of rangeTiles) {
          set.add(`${rt.x},${rt.y}`);
        }
      }
    }
    return Array.from(set).map(k => {
      const [x, y] = k.split(",").map(Number);
      return { x, y };
    });
  },

  /**
   * 尋找離指定座標最近的空地（用於增援生成，避免剛好被佔用）
   */
  findNearestOpenTile(stage, units, startX, startY) {
    const visited = new Set([`${startX},${startY}`]);
    const queue = [{ x: startX, y: startY }];
    const dirs = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];

    while (queue.length > 0) {
      const cur = queue.shift();
      const terrain = this.getTerrain(stage, cur.x, cur.y);
      if (terrain.passable && !this.getUnitAt(units, cur.x, cur.y)) {
        return cur;
      }
      for (const [dx, dy] of dirs.slice(1)) {
        const nx = cur.x + dx;
        const ny = cur.y + dy;
        const k = `${nx},${ny}`;
        if (this.inBounds(stage, nx, ny) && !visited.has(k)) {
          visited.add(k);
          queue.push({ x: nx, y: ny });
        }
      }
    }
    return { x: startX, y: startY };
  }
};
