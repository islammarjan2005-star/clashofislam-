import type { GameState } from '../types';

export function createInitialState(): GameState {
  return {
    version: 1,
    day: 1,
    tickCount: 0,
    resources: {
      scrolls: 0,
      dinars: 0,
      bricks: 50,
      dates: 10,
    },
    buildings: [
      {
        id: newBuildingId(),
        kind: 'tent',
        tileX: 5,
        tileY: 5,
        level: 1,
      },
    ],
    answeredQuestionIds: [],
  };
}

let idCounter = 0;

export function newBuildingId(): string {
  idCounter += 1;
  return `b_${Date.now().toString(36)}_${idCounter.toString(36)}`;
}
