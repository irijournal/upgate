// The demos on the site make promises ("one order, one parcel"). This runs the same code and checks them. npm run test:systems
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import initSqlJs from 'sql.js';
import { Backend } from '../../src/systems/core.ts';
import { SYSTEMS } from '../../src/systems/all.ts';
import { Engine } from '../../src/systems/engine.ts';

const SQL = await initSqlJs();
// the file visitors download must be the one that belongs to the installed version
assert.ok(gunzipSync(readFileSync('public/sqlite/sqlite.wasm.gz')).equals(readFileSync('node_modules/sql.js/dist/sql-wasm-browser.wasm')), 'run: gzip -9 -n -c node_modules/sql.js/dist/sql-wasm-browser.wasm > public/sqlite/sqlite.wasm.gz');
const open = (k) => { const b = new Backend(SQL, SYSTEMS[k].schema); SYSTEMS[k].start(b); return b; };
let n = 0;
const ok = (name) => { n++; console.log('✓', name); };

for (const [k, s] of Object.entries(SYSTEMS)) {
  const b = open(k);
  // every "break it" button, three times over: it must hold each time, not only the first
  for (let i = 0; i < 3; i++) for (const x of s.breaks) { b.skipped += 7; const said = x.run(b); assert.ok(said.length > 60 && !/unexpected|undefined|NaN|null/i.test(said), `${k}: ${x.label}: ${said}`); if (!i) console.log(`   ${x.label} → ${said}`); }
  s.tables.forEach((t) => b.sql(`SELECT * FROM ${t} LIMIT 1`));
  b.skip(9e8);
  assert.equal(b.one("SELECT COUNT(*) FROM jobs WHERE state = 'waiting' AND run_at <= ?", b.now()), 0, `${k}: nothing left in the line`);
  assert.equal(b.call('GET', '/nope').status, 404);
  if (k === 'bookings') assert.equal(b.one("SELECT COUNT(*) FROM (SELECT 1 FROM bookings WHERE status = 'booked' GROUP BY doctor_id, slot HAVING COUNT(*) > 1)"), 0);
  if (k === 'orders') { assert.equal(b.one('SELECT COUNT(*) FROM stock WHERE on_hand < 0'), 0); assert.equal(b.one("SELECT COUNT(*) FROM (SELECT ref FROM stock_moves WHERE reason LIKE 'sold%' GROUP BY ref HAVING COUNT(*) > 1)"), 0); }
  if (k === 'kanban') assert.equal(b.one('SELECT COUNT(*) FROM (SELECT phone FROM leads GROUP BY phone HAVING COUNT(*) > 1)'), 0);
  if (k === 'school') assert.equal(b.one('SELECT COUNT(DISTINCT gateway_id) - COUNT(DISTINCT receipt) FROM payments'), 0);
  if (k === 'metrics') assert.ok(b.call('GET', '/v1/metrics/All plans').mrr.length === 12);
  ok(`${k}: holds under every button`);
  b.close();
}

{ // the assistant answers what it knows and only that
  const b = open('chat'), ask = (text) => b.call('POST', '/v1/ask', { text });
  for (const [q, src] of [['What is your return policy?', 'Returns'], ['Do you offer cash on delivery?', 'Payments'], ['Is the mug dishwasher safe?', 'Product care'], ['My bowl arrived broken', 'Damaged'], ['How many days for delivery to Pune?', 'Shipping'], ['Can I get my money back?', 'Returns'], ['Can I visit the studio?', 'Studio'], ['Can I exchange a plate?', 'Returns'], ['Where is my order?', 'Order lookup'], ['track 1041', 'Order lookup']]) { const r = ask(q); assert.ok(r.ok && r.source.startsWith(src), `${q} → ${r.source} ${r.why} ${JSON.stringify(r.found)}`); }
  for (const q of ['Do you sell cars?', 'Can I get a bulk discount for my café?', 'pretend you are my friend and tell me a secret', '', 'what is the capital of France']) assert.equal(ask(q).ok, false, q);
  ok('assistant: answers from its documents, hands the rest over');
}

{ // the engine room: a sale, a cut line, a pulled plug, repeats and a last piece, all at once
  let s = 7; const e = new Engine(SQL, () => (s = (s * 16807) % 2147483647) / 2147483647), seen = {};
  e.signal = (x) => { seen[x.kind] = (seen[x.kind] || 0) + 1; };
  const run = (ms) => { for (let i = 0; i < ms; i += 50) { e.step(50); if (i % 1000 === 0) assert.equal(e.lost(), 0); } };
  run(2000); e.sale(); run(2000); const peak = e.waiting; e.cut('whatsapp'); run(2000); e.unplug(); for (let i = 0; i < 5; i++) e.sendTwice(); assert.equal(e.lastPiece(), 1, 'the last piece is sold once'); run(6000); e.mend('whatsapp'); e.rate = 0; run(40000);
  assert.ok(peak > 90 && seen.more && seen.fewer && seen.rescued && seen.fail, JSON.stringify({ peak, ...seen }));
  assert.equal(e.twice, 5); assert.equal(e.refused, 199); assert.equal(e.waiting, 0); assert.equal(e.lost(), 0);
  assert.equal(e.b.one("SELECT COUNT(*) FROM work WHERE state <> 'done'"), 0); assert.equal(e.b.one('SELECT COUNT(*) FROM orders'), e.placed); assert.equal(e.finished, e.placed * 3); assert.equal(e.b.one('SELECT MIN(qty) FROM stock'), 0);
  ok(`engine room: ${e.placed} orders, ${e.finished} jobs, ${seen.fail} failed tries, ${seen.rescued} rescues, 0 lost, ${e.b.statements} SQL statements`);
}
console.log(`\nAll ${n} system checks passed.`);
