// Shared state for the "enable rainbow grid" corner toggle (RainbowGridToggle.svelte)
// and the background it controls (ReactiveHalftoneBackground.svelte). The effect is opt
// in: until it's switched on, the background is a still dot grid. The choice is saved in
// localStorage, so it survives refreshes, and broadcast on a window event so the mounted
// background reacts without a reload.
const STORAGE_KEY = 'pweb-rainbow-grid';
const EVENT_NAME = 'pweb:rainbow-grid-change';

export function getRainbowGridEnabled(): boolean {
  // Storage can be unavailable (blocked site data), which leaves the default.
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setRainbowGridEnabled(value: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(value));
  } catch {
    // Not saved; the switch still works for this visit.
  }
  window.dispatchEvent(new CustomEvent<boolean>(EVENT_NAME, { detail: value }));
}

export function onRainbowGridChange(handler: (value: boolean) => void): () => void {
  const listener = (e: Event) => handler((e as CustomEvent<boolean>).detail);
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}
