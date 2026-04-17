import type { BuildingKind, GameState, Resources } from '../types';
import { BUILDING_KINDS, getBuildingDef } from '../game/buildings';
import { canAfford } from '../game/resources';

let buttons: Map<BuildingKind, HTMLButtonElement> = new Map();
let selectedKind: BuildingKind | null = null;
let onSelectHandler: ((kind: BuildingKind | null) => void) | null = null;

export function mountBuildMenu(
  container: HTMLElement,
  onSelect: (kind: BuildingKind | null) => void,
): void {
  container.innerHTML = '';
  buttons = new Map();
  onSelectHandler = onSelect;

  const label = document.createElement('div');
  label.className = 'build-menu-label';
  label.textContent = 'Build';
  container.appendChild(label);

  for (const kind of BUILDING_KINDS) {
    const def = getBuildingDef(kind);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'build-button';
    btn.dataset.kind = kind;

    const swatch = document.createElement('span');
    swatch.className = 'build-swatch';
    swatch.style.background = `#${def.color.toString(16).padStart(6, '0')}`;
    btn.appendChild(swatch);

    const name = document.createElement('span');
    name.className = 'build-name';
    name.textContent = def.label;
    btn.appendChild(name);

    const cost = document.createElement('span');
    cost.className = 'build-cost';
    cost.textContent = formatCost(def.baseCost);
    btn.appendChild(cost);

    btn.title = def.description;

    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      setSelectedKind(selectedKind === kind ? null : kind);
    });

    buttons.set(kind, btn);
    container.appendChild(btn);
  }
}

export function setSelectedKind(kind: BuildingKind | null): void {
  selectedKind = kind;
  for (const [k, btn] of buttons) {
    btn.classList.toggle('selected', k === kind);
  }
  onSelectHandler?.(kind);
}

export function getSelectedKind(): BuildingKind | null {
  return selectedKind;
}

export function renderBuildMenu(state: GameState): void {
  for (const [kind, btn] of buttons) {
    const def = getBuildingDef(kind);
    const affordable = canAfford(state.resources, def.baseCost);
    btn.disabled = !affordable;
    btn.classList.toggle('unaffordable', !affordable);
  }
}

function formatCost(cost: Partial<Resources>): string {
  const parts: string[] = [];
  if (cost.bricks) parts.push(`${cost.bricks} bricks`);
  if (cost.scrolls) parts.push(`${cost.scrolls} scrolls`);
  if (cost.dinars) parts.push(`${cost.dinars} dinars`);
  if (cost.dates) parts.push(`${cost.dates} dates`);
  return parts.join(' · ');
}
