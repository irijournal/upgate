/**
 * The live systems on the project pages. Left: the app a team would use. Right: what the server is doing for it.
 * Both sides read the same SQL database, which runs in the page (src/systems). Text from the database is always escaped.
 */
import { Backend, DAY, inr, span, type Call, type Row } from '../systems/core.ts';
import { DAYS, MENU, MONTHS, STAGES, SYSTEMS, TIMES } from '../systems/all.ts';
import { openSQL, whenNear } from '../lib/sqlite';
import { track } from './attribution';

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const esc = (v: unknown) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
type Say = (msg: string) => void;
type View = { draw: () => void; click?: (el: HTMLButtonElement) => void; tick?: () => void };
type Make = (b: Backend, body: HTMLElement, say: Say) => View;

/* ───────── the seven apps ───────── */
const bookings: Make = (b, body, say) => {
  let doc = 1, held = '', guest = 0;
  const people = ['Meera', 'Farhan', 'Lakshmi', 'Joseph', 'Pooja', 'Aman'];
  body.innerHTML = '<div class="sd-tabs"></div><div class="sd-stats"></div><div class="sd-cal"></div><p class="sd-tip">Tap a free time to book it. Tap a booked one to cancel it.</p>';
  const [tabs, stats, cal] = ['.sd-tabs', '.sd-stats', '.sd-cal'].map((s) => body.querySelector(s)!);
  return {
    draw() {
      const rows = b.sql("SELECT id, slot, patient FROM bookings WHERE doctor_id = ? AND status = 'booked'", doc), by = new Map(rows.map((r) => [r.slot, r]));
      tabs.innerHTML = b.sql('SELECT * FROM doctors').map((d) => `<button type="button" aria-pressed="${d.id === doc}" data-doc="${d.id}">${esc(d.name)}</button>`).join('');
      cal.innerHTML = '<span></span>' + DAYS.map((d) => `<b>${d}</b>`).join('') + TIMES.map((t) => `<i>${t}</i>` + DAYS.map((d) => {
        const s = `${d} ${t}`, x = by.get(s), st = held === s ? 'held' : x ? 'booked' : 'free';
        return `<button type="button" class="sd-slot is-${st}" ${x ? `data-off="${x.id}"` : `data-slot="${s}"`} aria-label="${s}: ${x ? `booked for ${esc(x.patient)}` : 'free'}">${st === 'held' ? 'Holding…' : x ? esc(x.patient) : 'Free'}</button>`;
      }).join('')).join('');
      stats.innerHTML = `<span><b>${rows.length}</b> booked this week</span><span><b>${30 - rows.length}</b> free slots</span><span><b>${b.one("SELECT COUNT(*) FROM jobs WHERE state = 'waiting'")}</b> reminders waiting</span>`;
    },
    click(el) {
      if (el.dataset.doc) { doc = +el.dataset.doc; this.draw(); }
      if (el.dataset.slot) {
        const slot = (held = el.dataset.slot), doctor = doc;
        this.draw();
        setTimeout(() => { held = ''; const r = b.call('POST', '/v1/bookings', { doctor, slot, patient: people[guest++ % 6] }); say(r.status === 201 ? `Booked ${slot}. A confirmation is on its way, and two reminders are in the line.` : `${r.error}. Next free: ${r.free}.`); }, 450);
      }
      if (el.dataset.off) { const r = b.call('POST', `/v1/bookings/${el.dataset.off}/cancel`); say(`Cancelled.${r.offered ? ` ${r.offered}, first on the waitlist, gets the offer.` : ''}`); }
    },
  };
};

const orders: Make = (b, body, say) => {
  body.innerHTML = '<div class="sd-head"><b>Order desk</b><button type="button" class="sd-btn" data-new>+ New order arrives</button></div><div class="sd-scroll"><table class="sd-table"><thead><tr><th>Order</th><th>Channel</th><th>Item</th><th>Status</th><th></th></tr></thead><tbody></tbody></table></div><div class="sd-stock"></div>';
  const tb = body.querySelector('tbody')!, st = body.querySelector('.sd-stock')!;
  let n = 0;
  const buy = () => b.call('POST', '/v1/orders', { event: `demo-${b.now()}-${n++}`, channel: pick(['Website', 'Marketplace', 'Shop counter']), sku: pick(['MUG-SAGE', 'BOWL-IND', 'PLATE-SET']), qty: 1 });
  buy(); buy();
  return {
    draw() {
      tb.innerHTML = b.sql('SELECT o.*, v.name FROM orders o JOIN variants v USING (sku) ORDER BY o.id DESC LIMIT 6').map((o) => `<tr><td>#${o.id}</td><td>${esc(o.channel)}</td><td>${o.qty} × ${esc(o.name)}</td><td><span class="sd-pill ${o.status === 'new' ? 'is-new' : 'is-done'}">${o.status === 'new' ? 'New' : 'Shipped'}</span></td><td>${o.status === 'new' ? `<button type="button" class="sd-btn sd-btn--sm" data-ship="${o.id}">Pack &amp; ship</button>` : `<small>${esc(o.awb || 'earlier')}</small>`}</td></tr>`).join('');
      st.innerHTML = '<b>One stock count, every channel. It is a sum of every unit in and out, never a typed number.</b>' + b.sql('SELECT * FROM stock ORDER BY name').map((s) => `<span class="${Number(s.on_hand) < 4 ? 'is-low' : ''}">${esc(s.name)} <em>${s.on_hand}</em>${Number(s.on_hand) < 4 ? ' · low' : ''}</span>`).join('');
    },
    click(el) {
      if (el.hasAttribute('data-new')) { const r = buy(); say(r.status === 201 ? `Order #${r.id} is in the queue. ${r.left} left, and every channel knows.` : 'Sold out, so the order was refused before anyone paid.'); }
      if (el.dataset.ship) { const r = b.call('POST', `/v1/orders/${el.dataset.ship}/fulfil`); say(r.status === 200 ? `Shipped. Label ${r.awb}, invoice ${r.invoice}, tracking link on its way.` : String(r.error)); }
    },
  };
};

const kanban: Make = (b, body, say) => {
  const act = ['Log call', 'Book visit', 'Mark booked'];
  let n = 0;
  const add = () => b.call('POST', '/v1/leads', { phone: `9${String(b.now()).slice(-5)} ${String(10000 + n++).slice(-5)}`, name: pick(['Priya S.', 'Sana P.', 'Dev J.', 'Rahul B.', 'Arjun K.']), wants: pick(['2BHK · Baner', '3BHK · Wakad', '1BHK · Kharadi']), source: pick(['Meta ad', 'Website', 'Portal']) });
  add();
  body.innerHTML = '<div class="sd-head"><b>Lead pipeline</b><button type="button" class="sd-btn" data-new>+ A new enquiry</button></div><div class="sd-kb"></div>';
  const kb = body.querySelector('.sd-kb')!;
  return {
    draw() {
      const all = b.sql('SELECT * FROM leads ORDER BY id DESC');
      kb.innerHTML = STAGES.map((c, i) => { const mine = all.filter((l) => l.stage === i); return `<div class="sd-kb__col"><h4>${c} <span>${mine.length}</span></h4>${mine.slice(0, 4).map((l) => `<div class="sd-kb__card"><b>${esc(l.name)}</b><span>${esc(l.wants)}</span><small>${esc(l.sources)} · ${esc(l.owner)}</small>${l.call_by ? `<small class="sd-due" data-by="${l.call_by}"></small>` : ''}${i < 3 ? `<button type="button" class="sd-btn sd-btn--sm" data-mv="${l.id}">${act[i]} →</button>` : '<em>Booked ✓</em>'}</div>`).join('')}</div>`; }).join('');
      this.tick!();
    },
    tick() { kb.querySelectorAll<HTMLElement>('[data-by]').forEach((e) => { const s = Math.max(0, Math.round((+e.dataset.by! - b.now()) / 1000)); e.textContent = `call within ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }); },
    click(el) {
      if (el.hasAttribute('data-new')) { const r = add(); say(`Given to ${r.owner}, who has the fewest open leads. The five-minute clock is running.`); }
      if (el.dataset.mv) { const l = b.call('POST', `/v1/leads/${el.dataset.mv}/move`).lead as Row; say(l.stage === 1 ? `Call logged for ${l.name}. The clock stopped.` : l.stage === 2 ? `Visit booked. ${l.name} gets the time and a map pin.` : `Booked. The credit goes to: ${l.sources}.`); }
    },
  };
};

const kds: Make = (b, body, say) => {
  body.innerHTML = '<div class="sd-head"><b>Kitchen display</b><span class="sd-live"><i></i>live</span><button type="button" class="sd-btn" data-new>+ A table orders</button></div><div class="sd-kds"></div>';
  const wrap = body.querySelector('.sd-kds')!, age = (t: number) => Math.max(0, Math.round((b.now() - t) / 1000)), look = (s: number) => (s > 60 ? 'is-late' : s > 30 ? 'is-warm' : '');
  return {
    draw() {
      const all = b.sql('SELECT * FROM tickets WHERE ready_at IS NULL ORDER BY placed_at');
      wrap.innerHTML = ['Tandoor', 'Curry', 'Bar'].map((s) => `<div class="sd-kds__col"><h4>${s}</h4>${all.filter((t) => t.station === s).slice(0, 4).map((t) => `<div class="sd-tk" data-at="${t.placed_at}"><b>Table ${t.table_no} · ${esc(t.id).slice(0, 10)}</b><span>${esc(t.item)}</span><small></small><button type="button" class="sd-btn sd-btn--sm" data-ready="${esc(t.id)}">Ready</button></div>`).join('') || '<p class="sd-empty">All clear</p>'}</div>`).join('');
      this.tick!();
    },
    tick() { wrap.querySelectorAll<HTMLElement>('[data-at]').forEach((e) => { const s = age(+e.dataset.at!); e.className = `sd-tk ${look(s)}`; e.querySelector('small')!.textContent = `${s}s`; }); },
    click(el) {
      if (el.hasAttribute('data-new')) { const r = b.call('POST', '/v1/tickets', { table: 1 + Math.floor(Math.random() * 12), item: Math.floor(Math.random() * MENU.length) }); say(`Straight to the ${r.station} screen. No notepad, no shouting.`); }
      if (el.dataset.ready) { const r = b.call('POST', `/v1/tickets/${encodeURIComponent(el.dataset.ready)}/ready`), t = r.ticket as Row; say(t ? `Table ${t.table_no}: ${t.item} is ready. The waiter’s phone buzzes.` : String(r.error)); }
    },
  };
};

const school: Make = (b, body, say) => {
  const absent = new Set([4, 8]);
  body.innerHTML = '<div class="sd-sc"><div><div class="sd-head"><b>Class 5-B · attendance</b><span data-count></span></div><div class="sd-kids"></div><button type="button" class="sd-btn" data-save>Save &amp; tell the parents</button></div><div><div class="sd-head"><b>Fee dues</b><span data-total></span></div><ul class="sd-dues"></ul></div></div>';
  const q = (s: string) => body.querySelector(s)!;
  return {
    draw() {
      q('.sd-kids').innerHTML = b.sql('SELECT * FROM students').map((s) => { const p = !absent.has(Number(s.id)); return `<button type="button" class="sd-kid ${p ? 'is-p' : 'is-a'}" data-kid="${s.id}" aria-pressed="${p}"><b>${p ? 'P' : 'A'}</b>${esc(s.name)}</button>`; }).join('');
      q('[data-count]').textContent = `${10 - absent.size}/10 present`;
      const dues = b.sql('SELECT i.*, s.name, MIN(p.receipt) AS receipt FROM invoices i JOIN students s ON s.id = i.student_id LEFT JOIN payments p ON p.invoice_id = i.id GROUP BY i.id');
      q('.sd-dues').innerHTML = dues.map((d) => `<li><span><b>${esc(d.name)} · 5-B</b><small>${inr(Number(d.amount))} · ${d.status === 'paid' ? 'paid' : d.status === 'reminded' ? 'reminder sent' : 'due 10 Jan'}</small></span>${d.status === 'paid' ? `<em>${esc(d.receipt)}</em>` : `<span class="sd-row"><button type="button" class="sd-btn sd-btn--sm sd-btn--ghost" data-remind="${d.id}" ${d.status === 'reminded' ? 'disabled' : ''}>Remind</button><button type="button" class="sd-btn sd-btn--sm" data-pay="${d.id}">Parent pays</button></span>`}</li>`).join('');
      q('[data-total]').textContent = `${inr(dues.filter((d) => d.status !== 'paid').reduce((a, d) => a + Number(d.amount), 0))} outstanding`;
    },
    click(el) {
      if (el.dataset.kid) { const i = +el.dataset.kid; absent.has(i) ? absent.delete(i) : absent.add(i); this.draw(); }
      if (el.hasAttribute('data-save')) { b.call('POST', '/v1/attendance', { absent: [...absent] }); say(absent.size ? `Saved. ${absent.size} parent${absent.size > 1 ? 's are' : ' is'} being told on WhatsApp.` : 'Saved. Everyone is in today.'); }
      if (el.dataset.remind) { b.call('POST', `/v1/invoices/${el.dataset.remind}/remind`); say('A polite reminder with a payment link is on its way.'); }
      if (el.dataset.pay) { const r = b.call('POST', '/v1/webhooks/payments', { gateway_id: `pay_${b.now()}`, invoice: +el.dataset.pay }); say(`The bank confirmed it. Receipt ${r.receipt} sent.`); }
    },
  };
};

const metrics: Make = (b, body, say) => {
  let plan = 'All plans', range = 12;
  body.innerHTML = '<div class="sd-head"><b>Revenue dashboard</b><span class="sd-seg" data-seg></span></div><div class="sd-tabs"></div><div class="sd-kpis"></div><div class="sd-chart"></div>';
  const q = (s: string) => body.querySelector(s)!;
  return {
    draw() {
      const like = plan === 'All plans' ? '%' : plan;
      const t = performance.now(), all = b.sql<{ month: number; total: number; customers: number }>("SELECT i.month, SUM(i.amount) AS total, COUNT(*) AS customers FROM invoices i JOIN subscriptions s USING (workspace_id) WHERE s.plan LIKE ? AND i.status <> 'proration' GROUP BY i.month ORDER BY i.month", like), ms = performance.now() - t;
      const m = all.slice(-range), last = m.at(-1)!, prev = m.at(-2)!, rows = b.one('SELECT COUNT(*) FROM invoices');
      q('.sd-tabs').innerHTML = ['All plans', 'Starter', 'Teams', 'Business'].map((k) => `<button type="button" aria-pressed="${k === plan}" data-plan="${k}">${k}</button>`).join('');
      q('[data-seg]').innerHTML = [6, 12].map((r) => `<button type="button" aria-pressed="${r === range}" data-r="${r}">${r}m</button>`).join('');
      const g = ((last.total - prev.total) / prev.total) * 100;
      q('.sd-kpis').innerHTML = `<span><small>This month</small><b>${inr(last.total)}</b></span><span><small>vs last month</small><b class="${g >= 0 ? 'up' : ''}">${g >= 0 ? '+' : ''}${g.toFixed(1)}%</b></span><span><small>Paying customers</small><b>${last.customers}</b></span><span><small>Rows added up</small><b>${rows.toLocaleString('en-IN')}</b><i>in ${ms < 1 ? 'under 1' : Math.round(ms)} ms</i></span>`;
      const W = 640, H = 200, vals = m.map((x) => x.total), max = Math.max(...vals) * 1.08, x = (i: number) => 20 + (i * (W - 40)) / (m.length - 1), y = (v: number) => H - 24 - (v / max) * (H - 40);
      const line = vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
      q('.sd-chart').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Revenue by month, ${plan}, sample data"><defs><linearGradient id="sdg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".28"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path d="${line} L${x(m.length - 1)},${H - 24} L${x(0)},${H - 24} Z" fill="url(#sdg)"/><path d="${line}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>${m.map((v, i) => `<circle cx="${x(i)}" cy="${y(v.total)}" r="4" fill="#fff" stroke="currentColor" stroke-width="2"><title>${MONTHS[v.month]}: ${inr(v.total)}, ${v.customers} customers</title></circle><text x="${x(i)}" y="${H - 6}" text-anchor="middle">${MONTHS[v.month]}</text>`).join('')}</svg>`;
    },
    click(el) {
      if (el.dataset.plan) { plan = el.dataset.plan; b.call('GET', `/v1/metrics/${encodeURIComponent(plan)}`); say(`${plan}: added up again from the invoices themselves.`); }
      if (el.dataset.r) { range = +el.dataset.r; this.draw(); }
    },
  };
};

const chat: Make = (b, body, say) => {
  body.innerHTML = '<div class="sd-chat"><div class="sd-msgs" aria-live="polite" data-lenis-prevent></div><div class="sd-chips"></div><form class="sd-ask"><input type="text" maxlength="160" placeholder="Ask about returns, delivery, care…" aria-label="Your question" /><button type="submit" class="sd-btn">Send</button></form></div>';
  const msgs = body.querySelector<HTMLElement>('.sd-msgs')!, form = body.querySelector('form')!, input = form.querySelector('input')!;
  const bubble = (who: string, text: string, src = '') => {
    const d = document.createElement('div');
    d.className = `sd-b sd-b--${who}`;
    d.textContent = text;
    if (src) { const s = document.createElement('small'); s.textContent = src; d.appendChild(s); }
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  };
  const ask = (q: string) => {
    if (!q.trim()) return;
    bubble('me', q);
    const wait = bubble('bot', '…');
    setTimeout(() => {
      wait.remove();
      const r = b.call('POST', '/v1/ask', { text: q });
      if (r.ok) bubble('bot', String(r.answer), `Source: ${r.source}`);
      else { bubble('bot', 'I’m not sure, and I don’t want to guess. I’ve passed this to Riya from the team, with our chat attached.'); bubble('sys', String(r.why)); say('It said “I don’t know” and called a person.'); }
    }, 500);
  };
  body.querySelector('.sd-chips')!.innerHTML = ['What is your return policy?', 'Do you offer cash on delivery?', 'Where is my order?', 'Can I get a bulk discount?'].map((c) => `<button type="button" class="sd-chip">${c}</button>`).join('');
  form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); input.value = ''; });
  bubble('bot', 'Hi! I’m the help assistant of Mitti & Co., a sample store. Ask me about returns, delivery, payments or washing up.');
  return { draw() {}, click(el) { if (el.classList.contains('sd-chip')) ask(el.textContent || ''); } };
};

const VIEWS: Record<string, Make> = { bookings, orders, kanban, kds, school, metrics, chat };

/* ───────── the server side ───────── */
const LINE_STATE: Record<string, string> = { waiting: 'waiting', done: 'done', dropped: 'dropped' };
const tableHtml = (rows: Row[], max = 8) => {
  if (!rows.length) return '<p class="srv__none">No rows.</p>';
  const cols = Object.keys(rows[0]);
  return `<div class="srv__scroll" data-lenis-prevent><table><thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.slice(0, max).map((r) => `<tr>${cols.map((c) => `<td>${r[c] === null ? '<i>null</i>' : esc(r[c]).slice(0, 60)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
};
const callHtml = (c: Call, open: boolean) => `<details class="srv__call" ${open ? 'open' : ''}><summary><b>${c.method}</b><code>${esc(decodeURIComponent(c.path))}</code><em class="s${String(c.status)[0]}">${c.status}</em><small>${c.ms < 1 ? '<1' : Math.round(c.ms)} ms</small></summary><ol>${c.steps.map((s) => `<li class="${s.error ? 'is-no' : s.job ? 'is-job' : ''}"><code>${esc(s.job ? `queue ← ${s.job}` : s.sql)}</code><small>${s.error ? esc(s.error) : s.job ? 'saved in the line' : `${s.rows} row${s.rows === 1 ? '' : 's'}`}</small></li>`).join('')}${c.why ? `<li class="is-why">${esc(c.why)}</li>` : ''}</ol></details>`;

function panel(el: HTMLElement, b: Backend, tables: string[], redraw: () => void) {
  let tab = 'requests', table = tables[0], query = `SELECT * FROM ${tables[0]} ORDER BY 1 DESC LIMIT 5`, answer = '';
  el.innerHTML = '<p class="srv__h"><i></i>What the server is doing</p><div class="srv__tabs"></div><div class="srv__view" data-lenis-prevent></div>';
  const tabs = el.querySelector('.srv__tabs')!, view = el.querySelector<HTMLElement>('.srv__view')!;
  const NAMES: Record<string, string> = { requests: 'Requests', database: 'Database', line: 'Job line', sql: 'Ask in SQL' };
  const draw = () => {
    tabs.innerHTML = Object.entries(NAMES).map(([k, n]) => `<button type="button" aria-pressed="${k === tab}" data-tab="${k}">${n}</button>`).join('');
    if (tab === 'requests') view.innerHTML = b.calls.length ? b.calls.slice(0, 12).map((c, i) => callHtml(c, i === 0)).join('') : '<p class="srv__none">Quiet. Press something on the left, or one of the buttons above.</p>';
    if (tab === 'database') view.innerHTML = `<div class="srv__pick">${tables.map((t) => `<button type="button" aria-pressed="${t === table}" data-table="${t}">${t} <small>${b.one(`SELECT COUNT(*) FROM ${t}`)}</small></button>`).join('')}</div>${tableHtml(b.sql(`SELECT * FROM ${table} ORDER BY rowid DESC LIMIT 8`))}`;
    if (tab === 'line') view.innerHTML = `<div class="srv__pick"><button type="button" data-skip>Move the clock a day ahead</button></div><ol class="srv__line">${b.sql("SELECT * FROM jobs ORDER BY (state = 'waiting') DESC, run_at LIMIT 9").map((j) => `<li class="is-${LINE_STATE[String(j.state)]}"><b>${esc(j.kind)}</b><span>${esc(j.about)}</span><small>${j.state === 'waiting' ? (Number(j.run_at) <= b.now() ? 'now' : `in ${span(Number(j.run_at) - b.now())}`) : esc(j.state)}</small></li>`).join('') || '<p class="srv__none">Nothing is waiting.</p>'}</ol>`;
    if (tab === 'sql' && !view.querySelector('textarea')) {
      view.innerHTML = '<form class="srv__sql"><label for="sd-sql">This is a real SQL database, and this copy is yours. Change it, break it.</label><textarea id="sd-sql" rows="3" spellcheck="false" autocapitalize="off"></textarea><button type="submit" class="sd-btn sd-btn--sm">Run</button></form><div data-out></div>';
      const area = view.querySelector('textarea')!;
      area.value = query;
      const run = () => {
        query = area.value;
        try { const t = performance.now(), res = b.db.exec(query)[0], ms = performance.now() - t; answer = `${res ? tableHtml(res.values.map((v) => Object.fromEntries(res.columns.map((c, i) => [c, v[i]]))), 30) : `<p class="srv__none">Done. ${b.db.getRowsModified()} row(s) changed.</p>`}<p class="srv__none">${ms.toFixed(1)} ms</p>`; }
        catch (e) { answer = `<p class="srv__none is-no">The database says: ${esc((e as Error).message)}</p>`; }
        view.querySelector('[data-out]')!.innerHTML = answer;
        try { redraw(); } catch { /* the visitor may have dropped a table; “Start again” brings it back */ }
      };
      view.querySelector('form')!.addEventListener('submit', (e) => { e.preventDefault(); run(); });
      area.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); run(); } });
      run();
    }
  };
  const click = (e: Event) => {
    const x = (e.target as HTMLElement).closest('button');
    if (!x) return;
    if (x.dataset.tab) { tab = x.dataset.tab; if (tab === 'sql') view.textContent = ''; draw(); }
    if (x.dataset.table) { table = x.dataset.table; draw(); }
    if (x.hasAttribute('data-skip')) { b.skip(DAY); redraw(); draw(); }
  };
  el.addEventListener('click', click);
  return { draw, close: () => el.removeEventListener('click', click) };
}

/* ───────── put together ───────── */
document.querySelectorAll<HTMLElement>('[data-sysdemo]').forEach((root) => {
  const key = root.dataset.sysdemo || '', sys = SYSTEMS[key], make = VIEWS[key];
  const q = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const body = q('[data-sd-body]'), srv = q('[data-sd-srv]'), told = q('[data-sd-told]');
  if (!sys || !make) return;
  const say: Say = (msg) => {
    root.querySelector('.sd-toast')?.remove();
    const t = document.createElement('div');
    t.className = 'sd-toast';
    t.setAttribute('role', 'status');
    t.textContent = msg;
    root.appendChild(t);
    requestAnimationFrame(() => t.classList.add('on'));
    setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 400); }, 3400);
  };
  let b: Backend, view: View, side: { draw: () => void; close: () => void } | undefined, seen = false, queued = 0, touched = false;
  const refresh = () => { queued ||= requestAnimationFrame(() => { queued = 0; try { view.draw(); side?.draw(); } catch { say('That table is gone. Press “Start again” for a fresh copy.'); } }); };

  whenNear(root, () => openSQL(root.dataset.base || '/').then((SQL) => {
    const start = () => {
      side?.close();
      b?.close();
      b = new Backend(SQL, sys.schema);
      sys.start(b);
      body.textContent = '';
      view = make(b, body, say);
      side = panel(srv, b, sys.tables, refresh);
      b.onCall = refresh;
      told.textContent = '';
      view.draw();
      side.draw();
    };
    start();
    root.classList.add('is-on');
    body.addEventListener('click', (e) => { const el = (e.target as HTMLElement).closest('button'); if (el && !(el as HTMLButtonElement).disabled) view.click?.(el as HTMLButtonElement); });
    q('.sd__break').addEventListener('click', (e) => {
      const el = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
      if (!el) return;
      if (el.hasAttribute('data-again')) { start(); return; }
      if (!touched) { touched = true; track('system_break', { system: key }); }
      root.querySelector('.sd-toast')?.remove();
      try { told.textContent = sys.breaks[Number(el.dataset.break)].run(b); } catch { say('Press “Start again” for a fresh copy.'); }
      told.classList.remove('on');
      requestAnimationFrame(() => told.classList.add('on'));
      refresh();
    });
    new IntersectionObserver(([e]) => (seen = e.isIntersecting)).observe(root);
    setInterval(() => { if (!seen || document.hidden) return; try { if (b.work()) refresh(); view.tick?.(); } catch { /* a table the visitor dropped */ } }, 1000);
  }).catch(() => { body.innerHTML = '<p>The live demo could not start in this browser. The write-up below covers the same ground.</p>'; }));
});
