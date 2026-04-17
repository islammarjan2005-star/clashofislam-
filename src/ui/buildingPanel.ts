import type { BuildingInstance, GameState, Resources } from '../types';
import { ILM_BRANCH_LABELS } from '../types';
import { RESOURCE_KEYS, productionOf } from '../game/resources';
import { canUpgrade, getBuildingDef, upgradeCost } from '../game/buildings';

let container: HTMLElement | null = null;
let currentBuildingId: string | null = null;
let onUpgradeHandler: ((b: BuildingInstance) => void) | null = null;
let onCloseHandler: (() => void) | null = null;

export function mountBuildingPanel(
  el: HTMLElement,
  onUpgrade: (b: BuildingInstance) => void,
  onClose: () => void,
): void {
  container = el;
  onUpgradeHandler = onUpgrade;
  onCloseHandler = onClose;
}

export function openBuildingPanel(state: GameState, building: BuildingInstance): void {
  if (!container) return;
  currentBuildingId = building.id;
  render(state, building);
  container.hidden = false;
}

export function closeBuildingPanel(): void {
  if (!container) return;
  currentBuildingId = null;
  container.hidden = true;
}

export function refreshBuildingPanel(state: GameState): void {
  if (!container || !currentBuildingId) return;
  const b = state.buildings.find((x) => x.id === currentBuildingId);
  if (!b) {
    closeBuildingPanel();
    return;
  }
  render(state, b);
}

function render(state: GameState, b: BuildingInstance): void {
  if (!container) return;
  const def = getBuildingDef(b.kind);
  const cost = upgradeCost(b);
  const production = productionOf(b);
  const affordable = canUpgrade(state, b);

  container.innerHTML = '';

  const header = document.createElement('div');
  header.className = 'panel-header';

  const titleWrap = document.createElement('div');
  const title = document.createElement('h2');
  title.textContent = def.label;
  const subtitle = document.createElement('div');
  subtitle.className = 'panel-subtitle';
  subtitle.textContent = `Level ${b.level} · ${ILM_BRANCH_LABELS[def.branch]}`;
  titleWrap.appendChild(title);
  titleWrap.appendChild(subtitle);

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'panel-close';
  close.textContent = 'X';
  close.setAttribute('aria-label', 'Close');
  close.addEventListener('click', () => onCloseHandler?.());

  header.appendChild(titleWrap);
  header.appendChild(close);
  container.appendChild(header);

  const desc = document.createElement('p');
  desc.className = 'panel-desc';
  desc.textContent = def.description;
  container.appendChild(desc);

  const prodSection = document.createElement('section');
  prodSection.className = 'panel-section';
  const prodTitle = document.createElement('h3');
  prodTitle.textContent = 'Production per second';
  prodSection.appendChild(prodTitle);
  const prodList = document.createElement('ul');
  prodList.className = 'stat-list';
  let anyProduction = false;
  for (const key of RESOURCE_KEYS) {
    const amount = production[key];
    if (!amount) continue;
    anyProduction = true;
    const li = document.createElement('li');
    li.innerHTML = `<span>${capitalize(key)}</span><strong>+${amount}</strong>`;
    prodList.appendChild(li);
  }
  if (!anyProduction) {
    const li = document.createElement('li');
    li.textContent = 'No passive production';
    prodList.appendChild(li);
  }
  prodSection.appendChild(prodList);
  container.appendChild(prodSection);

  const upSection = document.createElement('section');
  upSection.className = 'panel-section';
  const upTitle = document.createElement('h3');
  upTitle.textContent = `Upgrade to Level ${b.level + 1}`;
  upSection.appendChild(upTitle);

  const costList = document.createElement('ul');
  costList.className = 'stat-list';
  for (const key of RESOURCE_KEYS) {
    const need = (cost as Partial<Resources>)[key];
    if (!need) continue;
    const li = document.createElement('li');
    const has = state.resources[key];
    li.innerHTML = `<span>${capitalize(key)}</span><strong class="${has < need ? 'short' : ''}">${need}</strong>`;
    costList.appendChild(li);
  }
  upSection.appendChild(costList);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'upgrade-button';
  button.textContent = affordable ? 'Upgrade — answer to unlock' : 'Need more bricks';
  button.disabled = !affordable;
  button.addEventListener('click', () => {
    if (!affordable) return;
    onUpgradeHandler?.(b);
  });
  upSection.appendChild(button);

  const hint = document.createElement('p');
  hint.className = 'panel-hint';
  hint.textContent = 'To upgrade you must correctly answer a question of knowledge. The gate is not skippable.';
  upSection.appendChild(hint);

  container.appendChild(upSection);
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
