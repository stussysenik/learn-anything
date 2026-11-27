// Expo Router hides the outgoing screen from assistive tech during a web
// transition. A focused button inside it triggers an aria-hidden warning.
export function releaseFocus(): void {
  const doc = (globalThis as { document?: { activeElement?: { blur?: () => void } } }).document;
  doc?.activeElement?.blur?.();
}
