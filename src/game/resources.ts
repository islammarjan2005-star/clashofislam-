import type { BuildingInstance, GameState, Resources, ResourceKey } from '../types';
import { getBuildingDef } from './buildings';

export const RESOURCE_KEYS: ResourceKey[] = ['scrolls', 'dinars', 'bricks', 'dates'];

export function applyProduction(state: GameState): void {
  for (const b of state.buildings) {
    const production = productionOf(b);
    for (const key of RESOURCE_KEYS) {
      const amount = production[key];
      if (!amount) continue;
      state.resources[key] = round2(state.resources[key] + amount);
    }
  }
}

export function productionOf(building: BuildingInstance): Partial<Resources> {
  const def = getBuildingDef(building.kind);
  const scale = Math.pow(def.upgradeScale, building.level - 1);
  const out: Partial<Resources> = {};
  for (const key of RESOURCE_KEYS) {
    const base = def.baseProduction[key];
    if (base == null) continue;
    out[key] = round2(base * scale);
  }
  return out;
}

export function canAfford(resources: Resources, cost: Partial<Resources>): boolean {
  for (const key of RESOURCE_KEYS) {
    const need = cost[key];
    if (need == null) continue;
    if (resources[key] < need) return false;
  }
  return true;
}

export function spend(resources: Resources, cost: Partial<Resources>): void {
  for (const key of RESOURCE_KEYS) {
    const need = cost[key];
    if (need == null) continue;
    resources[key] = round2(resources[key] - need);
  }
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
