import type { GameState } from '../types';
import { applyProduction } from '../game/resources';
import { persist } from '../game/save';

export type TickListener = (state: GameState) => void;

export const TICK_MS = 1000;
export const TICKS_PER_DAY = 60;

export interface TickerHandle {
  stop: () => void;
}

export function startTicker(state: GameState, onTick: TickListener): TickerHandle {
  const id = window.setInterval(() => {
    applyProduction(state);
    state.tickCount += 1;
    if (state.tickCount % TICKS_PER_DAY === 0) {
      state.day += 1;
    }
    persist(state);
    onTick(state);
  }, TICK_MS);

  return { stop: () => window.clearInterval(id) };
}
