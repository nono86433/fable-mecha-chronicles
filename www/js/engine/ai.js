/**
 * 敵方戰術 AI 模組：尋找可攻擊目標或朝最近我方機體推進
 */
window.SFTW = window.SFTW || {};

window.SFTW.AI = {
  /**
   * 決定單台敵機的移動目標與攻擊計畫
   */
  decideAction(stage, units, enemy) {
    const currentTurn = (window.SFTW.Game && window.SFTW.Game.state && window.SFTW.Game.state.turn) || 1;
    // 若此敵機處於劇情「後方待命守備」或「尚未開始行動回合（wakeUpTurn）」狀態，本回合原地待命不動
    if (enemy.holdPosition || (enemy.wakeUpTurn && currentTurn < enemy.wakeUpTurn)) {
      return { moveTo: { x: enemy.x, y: enemy.y }, target: null, weapon: null };
    }

    const Grid = window.SFTW.Grid;
    const allies = units.filter(u => u.hp > 0 && u.faction === "player");
    if (allies.length === 0) {
      return { moveTo: { x: enemy.x, y: enemy.y }, target: null, weapon: null };
    }

    const reachable = Grid.getReachableTiles(stage, units, enemy);
    let bestPlan = null;

    // 1. 優先尋找移動後可以直接攻擊到我方的方案（傷害最高、優先打血少的）
    for (const tile of reachable) {
      for (const weapon of enemy.weapons) {
        for (const ally of allies) {
          const d = Grid.distance(tile.x, tile.y, ally.x, ally.y);
          if (d >= weapon.minRange && d <= weapon.maxRange) {
            const terrain = Grid.getTerrain(stage, tile.x, tile.y);
            const score = weapon.power * 2 + terrain.defBonus * 3 - ally.hp * 0.25;
            if (!bestPlan || score > bestPlan.score) {
              bestPlan = { moveTo: tile, target: ally, weapon, score };
            }
          }
        }
      }
    }

    if (bestPlan) {
      return bestPlan;
    }

    // 2. 若本回合都摸不到，移動到離最近我方距離最短的位置
    let closestTile = { x: enemy.x, y: enemy.y };
    let minDist = Infinity;

    for (const tile of reachable) {
      for (const ally of allies) {
        const d = Grid.distance(tile.x, tile.y, ally.x, ally.y);
        if (d < minDist) {
          minDist = d;
          closestTile = tile;
        }
      }
    }

    return { moveTo: closestTile, target: null, weapon: null };
  }
};
