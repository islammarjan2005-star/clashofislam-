import type { Tile } from '../types';

export const GRID_W = 10;
export const GRID_H = 10;
export const TILE_W = 64;
export const TILE_H = 32;

export interface IsoOrigin {
  x: number;
  y: number;
}

export function tileToScreen(tx: number, ty: number, origin: IsoOrigin): { x: number; y: number } {
  return {
    x: origin.x + (tx - ty) * (TILE_W / 2),
    y: origin.y + (tx + ty) * (TILE_H / 2),
  };
}

export function screenToTile(sx: number, sy: number, origin: IsoOrigin): Tile {
  const dx = sx - origin.x;
  const dy = sy - origin.y;
  const tx = dx / TILE_W + dy / TILE_H;
  const ty = dy / TILE_H - dx / TILE_W;
  return { x: Math.floor(tx), y: Math.floor(ty) };
}

export function isInBounds(tile: Tile): boolean {
  return tile.x >= 0 && tile.x < GRID_W && tile.y >= 0 && tile.y < GRID_H;
}

export function tileKey(tile: Tile): string {
  return `${tile.x},${tile.y}`;
}

export function computeCentredOrigin(canvasWidth: number, canvasHeight: number): IsoOrigin {
  const gridPixelHeight = (GRID_W + GRID_H) * (TILE_H / 2);
  return {
    x: canvasWidth / 2,
    y: (canvasHeight - gridPixelHeight) / 2 + TILE_H / 2,
  };
}
