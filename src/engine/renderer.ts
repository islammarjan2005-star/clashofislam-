import { Application, Container, Graphics, Text, TextStyle } from 'pixi.js';
import type { BuildingInstance, GameState, Tile } from '../types';
import { getBuildingDef } from '../game/buildings';
import {
  GRID_W,
  GRID_H,
  TILE_W,
  TILE_H,
  tileToScreen,
  screenToTile,
  isInBounds,
  computeCentredOrigin,
  type IsoOrigin,
} from './isoGrid';

type TileClickHandler = (tile: Tile) => void;
type BuildingClickHandler = (building: BuildingInstance) => void;

export class Renderer {
  readonly app: Application;
  private tileLayer = new Container();
  private hoverLayer = new Container();
  private buildingLayer = new Container();
  private labelLayer = new Container();
  private world = new Container();
  private origin: IsoOrigin = { x: 0, y: 0 };
  private hoverTile: Tile | null = null;
  private hoverGraphics = new Graphics();
  private onTileClick: TileClickHandler | null = null;
  private onBuildingClick: BuildingClickHandler | null = null;
  private state: GameState | null = null;

  constructor() {
    this.app = new Application();
  }

  async init(container: HTMLElement): Promise<void> {
    await this.app.init({
      background: '#f4ecd8',
      resizeTo: container,
      antialias: true,
      autoDensity: true,
      resolution: window.devicePixelRatio || 1,
    });
    container.appendChild(this.app.canvas);

    this.world.addChild(this.tileLayer, this.hoverLayer, this.buildingLayer, this.labelLayer);
    this.hoverLayer.addChild(this.hoverGraphics);
    this.app.stage.addChild(this.world);

    this.recomputeOrigin();
    this.app.renderer.on('resize', () => this.recomputeOrigin());

    this.drawGrid();
    this.attachInput();
  }

  setState(state: GameState): void {
    this.state = state;
  }

  onTile(handler: TileClickHandler): void {
    this.onTileClick = handler;
  }

  onBuilding(handler: BuildingClickHandler): void {
    this.onBuildingClick = handler;
  }

  setHover(tile: Tile | null): void {
    this.hoverTile = tile && isInBounds(tile) ? tile : null;
    this.drawHover();
  }

  drawBuildings(state: GameState): void {
    this.state = state;
    this.buildingLayer.removeChildren();
    this.labelLayer.removeChildren();

    const sorted = [...state.buildings].sort((a, b) => a.tileX + a.tileY - (b.tileX + b.tileY));
    for (const b of sorted) {
      this.drawBuilding(b);
    }
  }

  private recomputeOrigin(): void {
    this.origin = computeCentredOrigin(this.app.renderer.width, this.app.renderer.height);
    this.drawGrid();
    if (this.state) this.drawBuildings(this.state);
    this.drawHover();
  }

  private drawGrid(): void {
    this.tileLayer.removeChildren();
    const g = new Graphics();
    for (let y = 0; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        const pos = tileToScreen(x, y, this.origin);
        drawDiamond(g, pos.x, pos.y, TILE_W, TILE_H, 0xe8d7b0, 0xa88455, 1);
      }
    }
    this.tileLayer.addChild(g);
  }

  private drawHover(): void {
    this.hoverGraphics.clear();
    if (!this.hoverTile) return;
    const pos = tileToScreen(this.hoverTile.x, this.hoverTile.y, this.origin);
    drawDiamond(this.hoverGraphics, pos.x, pos.y, TILE_W, TILE_H, 0xfff0c0, 0xc9a046, 2, 0.55);
  }

  private drawBuilding(b: BuildingInstance): void {
    const def = getBuildingDef(b.kind);
    const pos = tileToScreen(b.tileX, b.tileY, this.origin);
    const heightPerLevel = 14;
    const height = heightPerLevel + (b.level - 1) * 6;

    const g = new Graphics();
    const topY = pos.y - height;
    drawDiamond(g, pos.x, topY, TILE_W * 0.72, TILE_H * 0.72, def.color, 0x4a2c12, 2);

    g.moveTo(pos.x - (TILE_W * 0.72) / 2, topY);
    g.lineTo(pos.x - (TILE_W * 0.72) / 2, pos.y);
    g.lineTo(pos.x, pos.y + (TILE_H * 0.72) / 2);
    g.lineTo(pos.x, topY + (TILE_H * 0.72) / 2);
    g.closePath();
    g.fill({ color: darken(def.color, 0.25) });
    g.stroke({ color: 0x4a2c12, width: 2 });

    g.moveTo(pos.x, topY + (TILE_H * 0.72) / 2);
    g.lineTo(pos.x + (TILE_W * 0.72) / 2, topY);
    g.lineTo(pos.x + (TILE_W * 0.72) / 2, pos.y);
    g.lineTo(pos.x, pos.y + (TILE_H * 0.72) / 2);
    g.closePath();
    g.fill({ color: darken(def.color, 0.4) });
    g.stroke({ color: 0x4a2c12, width: 2 });

    this.buildingLayer.addChild(g);

    const label = new Text({
      text: `${def.label} L${b.level}`,
      style: new TextStyle({
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: 11,
        fontWeight: '600',
        fill: 0x2a2010,
        stroke: { color: 0xffffff, width: 3 },
        align: 'center',
      }),
    });
    label.anchor.set(0.5, 1);
    label.x = pos.x;
    label.y = topY - 2;
    this.labelLayer.addChild(label);
  }

  private attachInput(): void {
    const canvas = this.app.canvas as HTMLCanvasElement;
    canvas.style.touchAction = 'none';

    canvas.addEventListener('pointermove', (e) => {
      const tile = this.pointerToTile(e);
      if (!tile || !isInBounds(tile)) {
        this.setHover(null);
        return;
      }
      this.setHover(tile);
    });

    canvas.addEventListener('pointerleave', () => this.setHover(null));

    canvas.addEventListener('pointerdown', (e) => {
      const tile = this.pointerToTile(e);
      if (!tile || !isInBounds(tile)) return;
      const hitBuilding = this.state?.buildings.find(
        (b) => b.tileX === tile.x && b.tileY === tile.y,
      );
      if (hitBuilding && this.onBuildingClick) {
        this.onBuildingClick(hitBuilding);
      } else if (this.onTileClick) {
        this.onTileClick(tile);
      }
    });
  }

  private pointerToTile(e: PointerEvent): Tile | null {
    const canvas = this.app.canvas as HTMLCanvasElement;
    const rect = canvas.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) * canvas.width) / rect.width / (window.devicePixelRatio || 1);
    const sy = ((e.clientY - rect.top) * canvas.height) / rect.height / (window.devicePixelRatio || 1);
    return screenToTile(sx, sy, this.origin);
  }
}

function drawDiamond(
  g: Graphics,
  cx: number,
  cy: number,
  w: number,
  h: number,
  fill: number,
  stroke: number,
  strokeWidth: number,
  fillAlpha = 1,
): void {
  g.moveTo(cx, cy - h / 2);
  g.lineTo(cx + w / 2, cy);
  g.lineTo(cx, cy + h / 2);
  g.lineTo(cx - w / 2, cy);
  g.closePath();
  g.fill({ color: fill, alpha: fillAlpha });
  g.stroke({ color: stroke, width: strokeWidth });
}

function darken(color: number, amount: number): number {
  const r = (color >> 16) & 0xff;
  const gc = (color >> 8) & 0xff;
  const b = color & 0xff;
  const k = 1 - amount;
  const nr = Math.max(0, Math.floor(r * k));
  const ng = Math.max(0, Math.floor(gc * k));
  const nb = Math.max(0, Math.floor(b * k));
  return (nr << 16) | (ng << 8) | nb;
}
