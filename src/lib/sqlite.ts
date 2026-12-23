/** SQLite, compiled to WebAssembly (sql.js, MIT). 336 KB, fetched once and only when a live demo is about to be seen. */
import type { SqlJsStatic } from 'sql.js';

let ready: Promise<SqlJsStatic> | undefined;

export function openSQL(base: string): Promise<SqlJsStatic> {
  return (ready ??= (async () => {
    const [mod, res] = await Promise.all([import('sql.js/dist/sql-wasm-browser.js'), fetch(`${base}sqlite/sqlite.wasm.gz`)]);
    if (!res.ok) throw new Error('database file missing');
    let file = await res.arrayBuffer();
    const head = new Uint8Array(file, 0, 2);
    // some servers unpack .gz files on the way, so look at the bytes instead of trusting the name
    if (head[0] === 0x1f && head[1] === 0x8b) file = await new Response(new Blob([file]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const m = mod as unknown as { default: ((o: object) => Promise<SqlJsStatic>) & { default?: (o: object) => Promise<SqlJsStatic> } };
    return (m.default.default ?? m.default)({ wasmBinary: file });
  })().catch((e) => { ready = undefined; throw e; }));
}

/** Run once, when the element is close to the screen and the page has finished loading. */
export function whenNear(el: Element, run: () => void, margin = 500) {
  const io = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting)) return;
    io.disconnect();
    if (document.readyState === 'complete') run();
    else addEventListener('load', run, { once: true });
  }, { rootMargin: `${margin}px 0px` });
  io.observe(el);
}
