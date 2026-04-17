import type {
  BuildingDef,
  BuildingInstance,
  BuildingKind,
  GameState,
  Resources,
  Tile,
} from '../types';
import buildingsData from '../data/buildings.json';
import { canAfford, spend } from './resources';
import { newBuildingId } from './state';

const DEFS = new Map<BuildingKind, BuildingDef>(
  (buildingsData as BuildingDef[]).map((def) => [def.kind, def]),
);

export const BUILDING_KINDS: BuildingKind[] = (buildingsData as BuildingDef[]).map((d) => d.kind);

export function getBuildingDef(kind: BuildingKind): BuildingDef {
  const def = DEFS.get(kind);
  if (!def) throw new Error(`Unknown building kind: ${kind}`);
  return def;
}

export function getBuildingAt(state: GameState, tile: Tile): BuildingInstance | undefined {
  return state.buildings.find((b) => b.tileX === tile.x && b.tileY === tile.y);
}

export type PlacementResult =
  | { ok: true; building: BuildingInstance }
  | { ok: false; reason: 'occupied' | 'unaffordable' };

export function placeBuilding(
  state: GameState,
  kind: BuildingKind,
  tile: Tile,
): PlacementResult {
  if (getBuildingAt(state, tile)) return { ok: false, reason: 'occupied' };
  const def = getBuildingDef(kind);
  if (!canAfford(state.resources, def.baseCost)) return { ok: false, reason: 'unaffordable' };
  spend(state.resources, def.baseCost);
  const b: BuildingInstance = {
    id: newBuildingId(),
    kind,
    tileX: tile.x,
    tileY: tile.y,
    level: 1,
  };
  state.buildings.push(b);
  return { ok: true, building: b };
}

export function upgradeCost(building: BuildingInstance): Partial<Resources> {
  const nextLevel = building.level + 1;
  return {
    bricks: 20 * nextLevel,
  };
}

export function canUpgrade(state: GameState, building: BuildingInstance): boolean {
  return canAfford(state.resources, upgradeCost(building));
}

export function applyUpgrade(state: GameState, buildingId: string): BuildingInstance | null {
  const b = state.buildings.find((x) => x.id === buildingId);
  if (!b) return null;
  const cost = upgradeCost(b);
  if (!canAfford(state.resources, cost)) return null;
  spend(state.resources, cost);
  b.level += 1;
  return b;
}
