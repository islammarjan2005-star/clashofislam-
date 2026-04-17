import type { GameState, ResourceKey } from '../types';
import { RESOURCE_LABELS } from '../types';
import { RESOURCE_KEYS } from '../game/resources';

let resourceEls: Partial<Record<ResourceKey, HTMLElement>> = {};
let dayEl: HTMLElement | null = null;
let resetButton: HTMLButtonElement | null = null;

export function mountHud(container: HTMLElement, onReset: () => void): void {
  container.innerHTML = '';

  const resourceBar = document.createElement('div');
  resourceBar.className = 'resource-bar';
  resourceEls = {};
  for (const key of RESOURCE_KEYS) {
    const chip = document.createElement('div');
    chip.className = `resource-chip resource-${key}`;
    const label = document.createElement('span');
    label.className = 'resource-label';
    label.textContent = RESOURCE_LABELS[key];
    const value = document.createElement('span');
    value.className = 'resource-value';
    value.textContent = '0';
    chip.appendChild(label);
    chip.appendChild(value);
    resourceEls[key] = value;
    resourceBar.appendChild(chip);
  }
  container.appendChild(resourceBar);

  const right = document.createElement('div');
  right.className = 'hud-right';

  const day = document.createElement('div');
  day.className = 'day-counter';
  day.textContent = 'Day 1';
  dayEl = day;
  right.appendChild(day);

  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'reset-button';
  reset.textContent = 'Reset';
  reset.addEventListener('click', () => {
    const confirmed = window.confirm(
      'Reset your city? Resources, buildings, and day counter will be wiped. Knowledge retained in the Ilm Tree will persist — once the tree is implemented.',
    );
    if (confirmed) onReset();
  });
  resetButton = reset;
  right.appendChild(reset);

  container.appendChild(right);
}

export function renderHud(state: GameState): void {
  for (const key of RESOURCE_KEYS) {
    const el = resourceEls[key];
    if (!el) continue;
    el.textContent = formatResource(state.resources[key]);
  }
  if (dayEl) dayEl.textContent = `Day ${state.day}`;
  if (resetButton) resetButton.disabled = false;
}

function formatResource(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  if (Number.isInteger(n)) return n.toString();
  return n.toFixed(1);
}
