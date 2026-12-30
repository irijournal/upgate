/** Runs once: when the page has finished loading and is idle, or at the first touch, key or scroll. */
export function whenCalm(run: () => void, maxWait = 2500): void {
  let done = false;
  const events = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'scroll'] as const;
  const go = () => {
    if (done) return;
    done = true;
    events.forEach((e) => removeEventListener(e, go));
    run();
  };
  events.forEach((e) => addEventListener(e, go, { passive: true, once: true }));
  const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(go, { timeout: maxWait }) : setTimeout(go, 300));
  if (document.readyState === 'complete') idle();
  else addEventListener('load', idle, { once: true });
}
