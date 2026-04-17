import { Renderer } from './engine/renderer';
import { startTicker } from './engine/ticker';
import { createInitialState } from './game/state';
import { applyUpgrade, getBuildingDef, placeBuilding } from './game/buildings';
import { load, persist, clear } from './game/save';
import type { BuildingInstance, GameState } from './types';
import { mountHud, renderHud } from './ui/hud';
import {
  mountBuildMenu,
  renderBuildMenu,
  setSelectedKind,
  getSelectedKind,
} from './ui/buildMenu';
import {
  mountBuildingPanel,
  openBuildingPanel,
  closeBuildingPanel,
  refreshBuildingPanel,
} from './ui/buildingPanel';
import { mountQuizModal, askQuestion } from './ui/quizModal';
import { mountToast, showToast } from './ui/toast';

let state: GameState = load() ?? createInitialState();

const worldEl = document.getElementById('world') as HTMLElement;
const hudEl = document.getElementById('hud') as HTMLElement;
const buildMenuEl = document.getElementById('build-menu') as HTMLElement;
const panelEl = document.getElementById('building-panel') as HTMLElement;
const quizEl = document.getElementById('quiz-modal') as HTMLElement;
const toastEl = document.getElementById('toast') as HTMLElement;

const renderer = new Renderer();

async function boot(): Promise<void> {
  await renderer.init(worldEl);
  renderer.setState(state);

  mountHud(hudEl, handleReset);
  mountBuildMenu(buildMenuEl, (_kind) => {
    // selection-change callback is informational; actual placement happens on tile click
  });
  mountBuildingPanel(panelEl, handleUpgradeRequest, closeBuildingPanel);
  mountQuizModal(quizEl);
  mountToast(toastEl);

  renderer.onTile(handleTileClick);
  renderer.onBuilding(handleBuildingClick);

  refreshAll();
  startTicker(state, () => refreshAll());
}

function refreshAll(): void {
  renderer.setState(state);
  renderer.drawBuildings(state);
  renderHud(state);
  renderBuildMenu(state);
  refreshBuildingPanel(state);
}

function handleTileClick(tile: { x: number; y: number }): void {
  const kind = getSelectedKind();
  if (!kind) return;
  const def = getBuildingDef(kind);
  const result = placeBuilding(state, kind, tile);
  if (!result.ok) {
    if (result.reason === 'occupied') showToast('Tile is already occupied.', 'warn');
    else if (result.reason === 'unaffordable') showToast(`Not enough resources for a ${def.label}.`, 'warn');
    return;
  }
  persist(state);
  refreshAll();
  showToast(`${def.label} placed.`);
}

function handleBuildingClick(building: BuildingInstance): void {
  setSelectedKind(null);
  openBuildingPanel(state, building);
}

async function handleUpgradeRequest(building: BuildingInstance): Promise<void> {
  const def = getBuildingDef(building.kind);
  const correct = await askQuestion(state, def.branch);
  if (!correct) {
    persist(state);
    refreshAll();
    return;
  }
  const upgraded = applyUpgrade(state, building.id);
  if (!upgraded) {
    showToast('Not enough resources for the upgrade cost.', 'warn');
    persist(state);
    refreshAll();
    return;
  }
  persist(state);
  refreshAll();
  showToast(`${def.label} reached Level ${upgraded.level}.`);
}

function handleReset(): void {
  clear();
  state = createInitialState();
  closeBuildingPanel();
  refreshAll();
  showToast('City reset.');
}

boot().catch((err) => {
  console.error(err);
  const msg = err instanceof Error ? err.message : String(err);
  document.body.innerHTML = `<pre style="padding:24px;color:#a33;">Ummah Rising failed to boot: ${msg}</pre>`;
});
