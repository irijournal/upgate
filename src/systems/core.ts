/**
 * A small but real backend that runs inside the page: routes, transactions, a job queue with retries,
 * and an SQL database (SQLite compiled to WebAssembly). The project demos and the engine room on the home page
 * are built on it, and backend/test/systems.mjs runs the same code in Node on every deploy.
 */
import type { Database, SqlJsStatic, SqlValue, Statement } from 'sql.js';

export type Row = Record<string, SqlValue>;
export type Step = { sql?: string; job?: string; rows: number; error?: string };
export type Call = { id: number; method: string; path: string; status: number; ms: number; why: string; steps: Step[] };
export type Reply = { status: number; error?: string; [k: string]: unknown };
type Handler = (body: Record<string, any>, params: string[]) => Record<string, unknown> | void;

/** Say no, with a reason a person can read. Everything done so far in the request is undone. */
export class Refuse extends Error {
  status: number;
  data: Record<string, unknown>;
  /** runs after the undo, e.g. to write the attempt down */
  after?: () => void;
  constructor(status: number, message: string, data: Record<string, unknown> = {}, after?: () => void) {
    super(message);
    this.status = status;
    this.data = data;
    this.after = after;
  }
}

const JOBS = `CREATE TABLE jobs(id INTEGER PRIMARY KEY, kind TEXT, about TEXT, state TEXT DEFAULT 'waiting', tries INT DEFAULT 0, run_at INT, last_error TEXT);
CREATE INDEX jobs_due ON jobs(state, run_at);`;

export class Backend {
  db: Database;
  calls: Call[] = [];
  /** the demo clock can be moved forward: "five minutes later" */
  skipped = 0;
  statements = 0;
  onCall?: (c: Call) => void;
  onJob?: (job: Row, ok: boolean) => void;
  private steps: Step[] = [];
  /** only what a request does is written down, not what the screen asks for */
  private noting = false;
  private cache = new Map<string, Statement>();
  private routes: { method: string; re: RegExp; run: Handler }[] = [];
  private workers: Record<string, (job: Row) => void> = {};
  private seq = 0;

  constructor(SQL: SqlJsStatic, schema: string) {
    this.db = new SQL.Database();
    this.db.run(`PRAGMA foreign_keys = ON; ${JOBS} ${schema}`);
  }

  now() {
    return Date.now() + this.skipped;
  }

  /** One SQL statement; rows come back as objects. */
  sql<T = Row>(text: string, ...params: SqlValue[]): T[] {
    let st = this.cache.get(text);
    if (!st) this.cache.set(text, (st = this.db.prepare(text)));
    const out: T[] = [];
    this.statements++;
    try {
      st.bind(params);
      while (st.step()) out.push(st.getAsObject() as T);
    } catch (e) {
      if (this.noting) this.steps.push({ sql: fill(text, params), rows: 0, error: (e as Error).message });
      throw e;
    } finally {
      st.reset();
    }
    if (this.noting) this.steps.push({ sql: fill(text, params), rows: /^\s*(insert|update|delete)/i.test(text) ? this.db.getRowsModified() : out.length });
    return out;
  }

  /** All or nothing. */
  tx<T>(work: () => T): T {
    this.db.run('BEGIN IMMEDIATE');
    try {
      const out = work();
      this.db.run('COMMIT');
      return out;
    } catch (e) {
      this.db.run('ROLLBACK');
      throw e;
    }
  }

  route(method: string, path: string, run: Handler) {
    this.routes.push({ method, re: new RegExp(`^${path.replace(/:\w+/g, '([^/]+)')}$`), run });
  }

  call(method: string, path: string, body: Record<string, unknown> = {}): Reply {
    const t = performance.now();
    this.steps = [];
    this.noting = true;
    let reply: Reply = { status: 404, error: 'No such address' };
    for (const r of this.routes) {
      const m = r.method === method && path.match(r.re);
      if (!m) continue;
      try {
        const out = this.tx(() => r.run(body, m.slice(1).map(decodeURIComponent))) || {};
        reply = { status: method === 'POST' ? 201 : 200, ...out };
      } catch (e) {
        if (!(e instanceof Refuse)) { this.noting = false; throw e; }
        e.after?.();
        reply = { status: e.status, error: e.message, ...e.data };
      }
      break;
    }
    this.noting = false;
    const c: Call = { id: ++this.seq, method, path, status: reply.status, ms: performance.now() - t, why: reply.error || String(reply.note || ''), steps: this.steps };
    this.calls.unshift(c);
    this.calls.length = Math.min(this.calls.length, 40);
    this.onCall?.(c);
    return reply;
  }

  /** Put work in the queue. It is saved in the same transaction as the thing it belongs to, so neither exists without the other. */
  later(kind: string, about: string, delay = 0) {
    this.sql('INSERT INTO jobs(kind, about, run_at) VALUES (?, ?, ?)', kind, about, this.now() + delay);
    if (this.noting) this.steps[this.steps.length - 1] = { job: `${kind}: ${about}${delay ? `, in ${span(delay)}` : ''}`, rows: 1 };
  }

  worker(kind: string, run: (job: Row) => void) {
    this.workers[kind] = run;
  }

  /** Do what is due. A job that fails waits a little longer each time, then tries again. */
  work(max = 20) {
    const due = this.sql('SELECT * FROM jobs WHERE state = ? AND run_at <= ? ORDER BY run_at, id LIMIT ?', 'waiting', this.now(), max);
    for (const job of due) {
      let error = '';
      try {
        this.tx(() => this.workers[String(job.kind)]?.(job));
      } catch (e) {
        error = (e as Error).message;
      }
      if (error) this.sql('UPDATE jobs SET tries = tries + 1, last_error = ?, run_at = ? WHERE id = ?', error, this.now() + 1000 * 2 ** Number(job.tries), job.id);
      else this.sql("UPDATE jobs SET state = 'done', tries = tries + 1, last_error = NULL WHERE id = ?", job.id);
      this.onJob?.(job, !error);
    }
    return due.length;
  }

  skip(ms: number) {
    this.skipped += ms;
    while (this.work()) if (!this.sql('SELECT 1 FROM jobs WHERE state = ? AND run_at <= ? LIMIT 1', 'waiting', this.now()).length) break;
  }

  one(text: string, ...params: SqlValue[]): number {
    return Number(Object.values(this.sql(text, ...params)[0] ?? { v: 0 })[0]);
  }

  close() {
    this.cache.forEach((s) => s.free());
    this.cache.clear();
    this.db.close();
  }
}

/** The statement as a person would type it, for the server panel. */
const fill = (text: string, params: SqlValue[]) => {
  let i = 0;
  return text.replace(/\s+/g, ' ').trim().replace(/\?/g, () => { const v = params[i++]; return typeof v === 'number' || v === null ? String(v) : `'${String(v).replace(/'/g, "''")}'`; });
};

export const MIN = 60_000;
export const HOUR = 60 * MIN;
export const DAY = 24 * HOUR;
export const span = (ms: number) => (ms >= DAY ? `${Math.round(ms / DAY)} day${ms >= 2 * DAY ? 's' : ''}` : ms >= HOUR ? `${Math.round(ms / HOUR)} h` : ms >= MIN ? `${Math.round(ms / MIN)} min` : `${Math.round(ms / 1000)} s`);
export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
