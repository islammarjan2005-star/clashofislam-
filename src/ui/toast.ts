let container: HTMLElement | null = null;
let hideTimer: number | null = null;

export function mountToast(el: HTMLElement): void {
  container = el;
}

export function showToast(message: string, variant: 'info' | 'warn' = 'info'): void {
  if (!container) return;
  container.textContent = message;
  container.className = `toast toast-${variant}`;
  container.hidden = false;
  if (hideTimer !== null) window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => {
    if (container) container.hidden = true;
    hideTimer = null;
  }, 2200);
}
