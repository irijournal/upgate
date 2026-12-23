/**
 * The engine room: one shop on a busy day. Orders come in, are written to the database together with the work they cause,
 * and a pool of workers sends the message, makes the invoice and books the courier. Everything here is real except the outside world.
 */
import type { SqlJsStatic } from 'sql.js';
import { Backend, Refuse, type Row } from './core.ts';

export const SERVICES = ['whatsapp', 'invoice', 'courier'] as const;
export type Service = (typeof SERVICES)[number];
export type Worker = { n: number; job: Row | null; until: number; off: number };
export type Signal =
  | { kind: 'order'; ok: boolean; why?: 'twice' | 'sold out'; id?: number }
  | { kind: 'take'; worker: number }
  | { kind: 'done' | 'fail'; service: Service; worker: number; tries: number; order: number }
  | { kind: 'off' | 'on' | 'more' | 'fewer'; count: number }
  | { kind: 'rescued'; count: number };

const LEASE = 2400; // a worker that says nothing for this long is presumed gone, and its job goes back in the line
const HANDS = 6, MOST = 12;

export class Engine {
  b: Backend;
  t = 0;
  rate = 2.5;
  down = new Set<Service>();
  workers: Worker[] = [];
  placed = 0;
  twice = 0;
  refused = 0;
  waiting = 0;
  finished = 0;
  signal: (s: Signal) => void = () => {};
  private due = 0;
  private saleUntil = 0;
  private calm = 0;
  private seq = 0;
  private rnd: () => number;

  constructor(SQL: SqlJsStatic, rnd: () => number = Math.random) {
    this.rnd = rnd;
    const b = (this.b = new Backend(SQL, `
      CREATE TABLE stock(sku TEXT PRIMARY KEY, qty INT CHECK (qty >= 0));
      CREATE TABLE orders(id INTEGER PRIMARY KEY, idempotency_key TEXT UNIQUE, sku TEXT REFERENCES stock(sku), at INT);
      CREATE TABLE work(id INTEGER PRIMARY KEY, order_id INT REFERENCES orders(id), service TEXT, state TEXT DEFAULT 'waiting', tries INT DEFAULT 0, run_at INT, worker INT, lease INT, UNIQUE(order_id, service));
      CREATE INDEX work_line ON work(state, run_at);
      INSERT INTO stock VALUES ('lamp', 1000000), ('last piece', 0);`));
    b.route('POST', '/v1/orders', ({ key, sku }) => {
      const [seen] = b.sql('SELECT id FROM orders WHERE idempotency_key = ?', key);
      if (seen) return { status: 200, id: seen.id, repeated: true };
      const [left] = b.sql('UPDATE stock SET qty = qty - 1 WHERE sku = ? AND qty > 0 RETURNING qty', sku);
      if (!left) throw new Refuse(409, 'Sold out');
      const [{ id }] = b.sql('INSERT INTO orders(idempotency_key, sku, at) VALUES (?, ?, ?) RETURNING id', key, sku, Math.round(this.t));
      for (const s of SERVICES) b.sql('INSERT INTO work(order_id, service, run_at) VALUES (?, ?, ?)', id, s, Math.round(this.t));
      return { id };
    });
    for (let n = 1; n <= HANDS; n++) this.workers.push({ n, job: null, until: 0, off: 0 });
  }

  place(key = `k${++this.seq}`, sku = 'lamp') {
    const r = this.b.call('POST', '/v1/orders', { key, sku });
    if (r.repeated) this.twice++;
    else if (r.status === 201) { this.placed++; this.waiting += SERVICES.length; }
    else this.refused++;
    this.signal({ kind: 'order', ok: r.status === 201, id: r.id as number, why: r.repeated ? 'twice' : r.status === 409 ? 'sold out' : undefined });
    return r;
  }

  /* ── what a visitor can do to it ── */
  sale(ms = 7000) { this.saleUntil = this.t + ms; }
  get selling() { return this.t < this.saleUntil; }
  cut(s: Service) { this.down.add(s); }
  mend(s: Service) {
    this.down.delete(s);
    // the line opens again: what was waiting for this service may try now
    this.b.sql("UPDATE work SET run_at = ? WHERE state = 'waiting' AND service = ? AND run_at > ?", Math.round(this.t), s, Math.round(this.t));
  }
  sendTwice() { const key = `twice${++this.seq}`; return [this.place(key), this.place(key)]; }
  lastPiece(people = 200) {
    this.b.sql("UPDATE stock SET qty = 1 WHERE sku = 'last piece'");
    let sold = 0;
    for (let i = 0; i < people; i++) if (this.place(`last${++this.seq}`, 'last piece').status === 201) sold++;
    return sold;
  }
  /** switch off half of the workers, in the middle of whatever they are doing */
  unplug(ms = 6000) {
    const half = this.workers.slice(0, Math.ceil(this.workers.length / 2));
    half.forEach((w) => { w.off = this.t + ms; w.job = null; });
    this.signal({ kind: 'off', count: half.length });
    return half.length;
  }

  /** orders whose work is missing: this has to stay at zero */
  lost() {
    return this.b.one('SELECT COUNT(*) FROM orders o WHERE (SELECT COUNT(*) FROM work w WHERE w.order_id = o.id) <> 3');
  }

  step(ms: number) {
    const b = this.b, now = Math.round((this.t += ms));
    // orders arrive
    for (this.due += (ms / 1000) * this.rate * (this.selling ? 12 : 1); this.due >= 1; this.due--) this.place();

    b.tx(() => {
      // a worker went silent: its job goes back in the line for somebody else
      const back = b.sql("UPDATE work SET state = 'waiting', worker = NULL WHERE state = 'running' AND lease < ? RETURNING id", now).length;
      if (back) this.signal({ kind: 'rescued', count: back });

      for (const w of this.workers) {
        if (w.off) {
          if (w.off > now) continue;
          w.off = 0;
          this.signal({ kind: 'on', count: 1 });
        }
        if (w.job && w.until <= now) {
          const { id, service, tries, order_id } = w.job as { id: number; service: Service; tries: number; order_id: number };
          const ok = !this.down.has(service);
          if (ok) { b.sql("UPDATE work SET state = 'done', tries = tries + 1 WHERE id = ?", id); this.waiting--; this.finished++; }
          else b.sql("UPDATE work SET state = 'waiting', worker = NULL, tries = tries + 1, run_at = ? WHERE id = ?", now + Math.min(8000, 600 * 2 ** tries) + Math.round(this.rnd() * 300), id);
          this.signal({ kind: ok ? 'done' : 'fail', service, worker: w.n, tries: tries + 1, order: order_id });
          w.job = null;
        }
        if (!w.job) {
          const [job] = b.sql("UPDATE work SET state = 'running', worker = ?, lease = ? WHERE id = (SELECT id FROM work WHERE state = 'waiting' AND run_at <= ? ORDER BY run_at, id LIMIT 1) RETURNING id, order_id, service, tries", w.n, now + LEASE, now);
          if (job) { w.job = job; w.until = now + 130 + this.rnd() * 170; this.signal({ kind: 'take', worker: w.n }); }
        }
      }
    });

    // more hands when the line is long, fewer when it is quiet
    if (this.waiting > 90 && this.workers.length < MOST) { for (let i = 0; i < 2; i++) this.workers.push({ n: this.workers.length + 1, job: null, until: 0, off: 0 }); this.calm = now; this.signal({ kind: 'more', count: this.workers.length }); }
    if (this.waiting > 30) this.calm = now;
    else if (this.workers.length > HANDS && now - this.calm > 2500 && !this.workers.at(-1)!.job) { this.workers.pop(); if (this.workers.length === HANDS) this.signal({ kind: 'fewer', count: HANDS }); }
  }
}
