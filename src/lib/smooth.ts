/**
 * Small helpers that keep the page smooth while the 3D scenes are being built.
 */

type Sched = { scheduler?: { yield?: () => Promise<void> } };
type Net = Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };

/** Hand the page back to the visitor for a moment (scrolls, taps) between two heavy steps. */
export const breathe = (): Promise<void> => {
  const s = (globalThis as Sched).scheduler;
  return s?.yield ? s.yield() : new Promise((r) => setTimeout(r, 0));
};

let slow: boolean | undefined;
/** No usable graphics chip: the browser would paint every 3D frame on the processor and freeze the page while it does. */
const noGpu = (): boolean => {
  if (slow === undefined) {
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    // Some browsers hand out a processor-drawn WebGL without saying so. Its name gives it away.
    const info = gl?.getExtension('WEBGL_debug_renderer_info');
    const name = gl ? String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)) : '';
    slow = !gl || /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }
  return slow;
};

/** Data saver is on, the phone has very little memory, or there is no graphics chip: show the pictures and skip the 3D. */
export const lite = (): boolean => {
  const n = navigator as Net;
  return !!n.connection?.saveData || (!!n.deviceMemory && n.deviceMemory <= 2) || noGpu();
};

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

/**
 * Call the returned function once per frame. When frames keep taking too long the scene is drawn at a
 * lower resolution; if that does not help (a phone in low-power mode caps every page at 30 fps), it goes
 * back to full sharpness and leaves it there.
 */
export function steady(start: number, apply: (dpr: number) => void, floor = 0.85): () => void {
  let dpr = start, last = 0, n = 0, sum = 0, before = 0, settled = false;
  return () => {
    if (settled) return;
    const now = performance.now();
    const dt = now - last;
    last = now;
    if (dt > 250) return; // the first frame, or back from another tab
    sum += dt;
    if (++n < 24) return;
    const avg = sum / n;
    n = 0;
    sum = 0;
    if (avg <= 24) { settled = before > 0; return; }
    if (before && avg > before * 0.9) { settled = true; apply(start); return; }
    if (dpr <= floor) { settled = true; return; }
    before = avg;
    dpr = Math.max(floor, dpr * 0.78);
    apply(dpr);
  };
}
