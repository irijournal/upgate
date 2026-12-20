/**
 * Live mini demos for the backend project pages. Each runs in the browser on sample data,
 * just enough to show how the system behaves. User-typed text only ever goes in via textContent.
 */
type Toast = (msg: string) => void;
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const inr = (n: number) => '₹' + n.toLocaleString('en-IN');

function bookings(body: HTMLElement, toast: Toast) {
  const docs = ['Dr. Mehta · General', 'Dr. Rao · Paediatrics'];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const times = ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30'];
  const state = docs.map((_, d) => days.map((_, i) => times.map((_, j) => ((i * 7 + j * 3 + d * 5) % 4 === 0 ? 'booked' : 'free'))));
  let doc = 0, reminders = 6;
  body.innerHTML = '<div class="sd-tabs" role="tablist"></div><div class="sd-stats"></div><div class="sd-cal"></div>';
  const tabs = body.querySelector('.sd-tabs')!, cal = body.querySelector('.sd-cal')!, stats = body.querySelector('.sd-stats')!;
  const render = () => {
    const s = state[doc];
    tabs.innerHTML = docs.map((d, i) => `<button type="button" role="tab" aria-selected="${i === doc}" data-doc="${i}">${d}</button>`).join('');
    cal.innerHTML = '<span></span>' + days.map((d) => `<b>${d}</b>`).join('') +
      times.map((t, j) => `<i>${t}</i>` + days.map((d, i) => {
        const v = s[i][j];
        return `<button type="button" class="sd-slot is-${v}" data-i="${i}" data-j="${j}" ${v === 'free' ? '' : 'disabled'} aria-label="${d} ${t}: ${v}">${v === 'free' ? 'Free' : v === 'held' ? 'Holding…' : 'Booked'}</button>`;
      }).join('')).join('');
    const booked = s.flat().filter((x) => x === 'booked').length;
    stats.innerHTML = `<span><b>${booked}</b> booked this week</span><span><b>${s.flat().length - booked}</b> free slots</span><span><b>${reminders}</b> WhatsApp reminders queued</span>`;
  };
  body.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!b) return;
    if (b.dataset.doc) { doc = +b.dataset.doc; render(); return; }
    if (b.dataset.i) {
      const i = +b.dataset.i, j = +b.dataset.j!, d = doc;
      state[d][i][j] = 'held';
      render();
      setTimeout(() => {
        state[d][i][j] = 'booked';
        reminders += 2;
        render();
        toast(`Booked ${days[i]} ${times[j]} with ${docs[d].split(' · ')[0]}. Reminders set for the day before and 2 hours before.`);
      }, 900);
    }
  });
  render();
}

function orders(body: HTMLElement, toast: Toast) {
  const names: Record<string, string> = { 'MUG-SAGE': 'Sage mug', 'BOWL-IND': 'Indigo bowl', 'PLATE-SET': 'Plate set (4)' };
  const stock: Record<string, number> = { 'MUG-SAGE': 9, 'BOWL-IND': 6, 'PLATE-SET': 4 };
  const chans = ['Website', 'Marketplace', 'Shop counter'];
  type Order = { id: number; sku: string; ch: string; q: number; status: string; awb?: string };
  let n = 1041;
  const mk = (sku: string, ch: string, q: number): Order => ({ id: n++, sku, ch, q, status: 'New' });
  const list: Order[] = [mk('MUG-SAGE', 'Website', 2), mk('BOWL-IND', 'Marketplace', 1), mk('PLATE-SET', 'Website', 1), mk('MUG-SAGE', 'Shop counter', 1)];
  body.innerHTML = '<div class="sd-head"><b>Order desk</b><button type="button" class="sd-btn" data-new>+ New order arrives</button></div><div class="sd-scroll"><table class="sd-table"><thead><tr><th>Order</th><th>Channel</th><th>Item</th><th>Status</th><th></th></tr></thead><tbody></tbody></table></div><div class="sd-stock"></div>';
  const tb = body.querySelector('tbody')!, st = body.querySelector('.sd-stock')!;
  const render = () => {
    tb.innerHTML = list.slice(0, 6).map((o) => `<tr><td>#${o.id}</td><td>${o.ch}</td><td>${o.q} × ${names[o.sku]}</td><td><span class="sd-pill ${o.status === 'New' ? 'is-new' : 'is-done'}">${o.status}</span></td><td>${o.status === 'New' ? `<button type="button" class="sd-btn sd-btn--sm" data-ship="${o.id}">Pack &amp; ship</button>` : `<small>${o.awb}</small>`}</td></tr>`).join('');
    st.innerHTML = '<b>One stock count, every channel</b>' + Object.keys(stock).map((k) => `<span class="${stock[k] < 5 ? 'is-low' : ''}">${names[k]} <em>${stock[k]}</em>${stock[k] < 5 ? ' · low' : ''}</span>`).join('');
  };
  body.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!b) return;
    if (b.hasAttribute('data-new')) { list.unshift(mk(pick(Object.keys(stock)), pick(chans), 1 + Math.floor(Math.random() * 2))); render(); toast('New order synced: every channel lands in one queue.'); return; }
    if (b.dataset.ship) {
      const o = list.find((x) => x.id === +b.dataset.ship!)!;
      if (stock[o.sku] < o.q) { toast(`Only ${stock[o.sku]} left: the system blocks overselling and drafts a purchase order.`); return; }
      stock[o.sku] -= o.q;
      o.status = 'Shipped';
      o.awb = 'AWB ' + (7712000000 + o.id * 37);
      render();
      toast(stock[o.sku] < 5 ? `Shipped. ${names[o.sku]} is running low, so a purchase order was drafted.` : 'Shipped: label printed, GST invoice made, stock updated on every channel.');
    }
  });
  render();
}

function kanban(body: HTMLElement, toast: Toast) {
  const cols = ['New', 'Contacted', 'Site visit', 'Booked'];
  const acts = ['Log call', 'Book visit', 'Mark booked'];
  const team = ['Asha', 'Rohan', 'Imran'];
  let k = 0;
  type Lead = { n: string; src: string; p: string; c: number; o: string };
  const leads: Lead[] = [
    { n: 'Priya S.', src: 'Website', p: '2BHK · Baner', c: 0, o: '' },
    { n: 'Arjun K.', src: 'Meta ad', p: '3BHK · Wakad', c: 0, o: '' },
    { n: 'Neha & Sameer', src: 'Portal', p: 'Villa · Hinjewadi', c: 1, o: '' },
    { n: 'Vikram T.', src: 'Website', p: '2BHK · Baner', c: 2, o: '' },
    { n: 'Fatima R.', src: 'Portal', p: '1BHK · Kharadi', c: 1, o: '' },
  ].map((l) => ({ ...l, o: team[k++ % 3] }));
  body.innerHTML = '<div class="sd-head"><b>Lead pipeline</b><button type="button" class="sd-btn" data-new>+ Lead from a Meta ad</button></div><div class="sd-kb"></div>';
  const kb = body.querySelector('.sd-kb')!;
  const render = () => {
    kb.innerHTML = cols.map((c, ci) => `<div class="sd-kb__col"><h4>${c} <span>${leads.filter((l) => l.c === ci).length}</span></h4>${leads.map((l, i) => (l.c === ci ? `<div class="sd-kb__card"><b>${l.n}</b><span>${l.p}</span><small>${l.src} · ${l.o}</small>${ci < 3 ? `<button type="button" class="sd-btn sd-btn--sm" data-mv="${i}">${acts[ci]} →</button>` : '<em>Booked ✓</em>'}</div>` : '')).join('')}</div>`).join('');
  };
  body.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!b) return;
    if (b.hasAttribute('data-new')) {
      const o = team[k++ % 3];
      leads.unshift({ n: pick(['Karan M.', 'Sana P.', 'Dev J.', 'Meera L.', 'Rahul B.']), src: 'Meta ad', p: pick(['2BHK · Baner', '3BHK · Wakad', '1BHK · Kharadi']), c: 0, o });
      render();
      toast(`New lead assigned to ${o} in 2 seconds. First-call timer started: 5:00.`);
      return;
    }
    if (b.dataset.mv) {
      const l = leads[+b.dataset.mv];
      l.c++;
      render();
      toast(l.c === 1 ? `Call logged for ${l.n}. Next action: book a site visit.` : l.c === 2 ? `Site visit booked. ${l.n} gets a WhatsApp confirmation with the location pin.` : `Booked! “${l.src}” gets the credit in the source report.`);
    }
  });
  render();
}

function kds(body: HTMLElement, toast: Toast, root: HTMLElement) {
  const stations = ['Tandoor', 'Curry', 'Bar'];
  const menu: [string, number][] = [['Paneer tikka', 0], ['Butter naan ×2', 0], ['Tandoori roti ×3', 0], ['Dal makhani', 1], ['Kadai chicken', 1], ['Veg biryani', 1], ['Masala chaas', 2], ['Fresh lime soda', 2]];
  type Tk = { id: number; name: string; st: number; table: number; at: number };
  let id = 101;
  const tickets: Tk[] = [];
  const add = (ageS = 0) => { const [name, st] = pick(menu); tickets.push({ id: id++, name, st, table: 1 + Math.floor(Math.random() * 12), at: Date.now() - ageS * 1000 }); };
  [34, 18, 9, 3].forEach(add);
  body.innerHTML = '<div class="sd-head"><b>Kitchen display</b><span class="sd-live"><i></i>live</span><button type="button" class="sd-btn" data-new>+ A table orders</button></div><div class="sd-kds"></div>';
  const wrap = body.querySelector('.sd-kds')!;
  const age = (t: Tk) => Math.round((Date.now() - t.at) / 1000);
  const cls = (a: number) => (a > 45 ? 'is-late' : a > 25 ? 'is-warm' : '');
  const render = () => {
    wrap.innerHTML = stations.map((s, si) => `<div class="sd-kds__col"><h4>${s}</h4>${tickets.filter((t) => t.st === si).map((t) => `<div class="sd-tk ${cls(age(t))}" data-tk="${t.id}"><b>Table ${t.table} · #${t.id}</b><span>${t.name}</span><small data-age>${age(t)}s</small><button type="button" class="sd-btn sd-btn--sm" data-ready="${t.id}">Ready</button></div>`).join('') || '<p class="sd-empty">All clear</p>'}</div>`).join('');
  };
  body.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!b) return;
    if (b.hasAttribute('data-new')) { add(); render(); toast('Order placed from the QR menu: it went straight to the right station.'); return; }
    if (b.dataset.ready) {
      const i = tickets.findIndex((t) => t.id === +b.dataset.ready!);
      if (i < 0) return;
      const [t] = tickets.splice(i, 1);
      render();
      toast(`Table ${t.table}: ${t.name} is ready. The waiter’s phone buzzes.`);
    }
  });
  let visible = false;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(root);
  setInterval(() => {
    if (!visible) return;
    if (tickets.length < 8 && Math.random() < 0.3) { add(); render(); return; }
    wrap.querySelectorAll<HTMLElement>('[data-tk]').forEach((el) => {
      const t = tickets.find((x) => x.id === +el.dataset.tk!);
      if (!t) return;
      el.querySelector('[data-age]')!.textContent = `${age(t)}s`;
      el.className = `sd-tk ${cls(age(t))}`;
    });
  }, 1000);
  render();
}

function school(body: HTMLElement, toast: Toast) {
  const kids = ['Aarav', 'Diya', 'Kabir', 'Anaya', 'Vihaan', 'Isha', 'Reyansh', 'Myra', 'Arjun', 'Sara'];
  const present = kids.map((_, i) => i !== 3 && i !== 7);
  const dues = [{ n: 'Kabir · 5-B', amt: 18500, s: 'due' }, { n: 'Myra · 5-B', amt: 9250, s: 'due' }, { n: 'Sara · 5-B', amt: 18500, s: 'reminded' }];
  let receipt = 2041;
  body.innerHTML = '<div class="sd-sc"><div><div class="sd-head"><b>Class 5-B · attendance</b><span data-count></span></div><div class="sd-kids"></div><button type="button" class="sd-btn" data-save>Save &amp; alert parents of absentees</button></div><div><div class="sd-head"><b>Fee dues</b><span data-total></span></div><ul class="sd-dues"></ul></div></div>';
  const kidsEl = body.querySelector('.sd-kids')!, duesEl = body.querySelector('.sd-dues')!;
  const render = () => {
    kidsEl.innerHTML = kids.map((k, i) => `<button type="button" class="sd-kid ${present[i] ? 'is-p' : 'is-a'}" data-kid="${i}" aria-pressed="${present[i]}"><b>${present[i] ? 'P' : 'A'}</b>${k}</button>`).join('');
    body.querySelector('[data-count]')!.textContent = `${present.filter(Boolean).length}/${kids.length} present`;
    duesEl.innerHTML = dues.map((d, i) => `<li><span><b>${d.n}</b><small>${inr(d.amt)} · ${d.s === 'paid' ? 'paid' : d.s === 'reminded' ? 'reminder sent' : 'due 10 Jan'}</small></span>${d.s === 'paid' ? `<em>${(d as { r?: string }).r}</em>` : `<span class="sd-row"><button type="button" class="sd-btn sd-btn--sm sd-btn--ghost" data-remind="${i}" ${d.s === 'reminded' ? 'disabled' : ''}>Remind</button><button type="button" class="sd-btn sd-btn--sm" data-pay="${i}">Paid by UPI</button></span>`}</li>`).join('');
    body.querySelector('[data-total]')!.textContent = `${inr(dues.filter((d) => d.s !== 'paid').reduce((a, d) => a + d.amt, 0))} outstanding`;
  };
  body.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!b) return;
    if (b.dataset.kid) { const i = +b.dataset.kid; present[i] = !present[i]; render(); return; }
    if (b.hasAttribute('data-save')) { const a = present.filter((p) => !p).length; toast(a ? `Attendance saved. ${a} parent${a > 1 ? 's' : ''} notified on WhatsApp.` : 'Attendance saved. Everyone is in today!'); return; }
    if (b.dataset.remind) { dues[+b.dataset.remind].s = 'reminded'; render(); toast('A polite reminder went out on WhatsApp and email, with a payment link.'); return; }
    if (b.dataset.pay) { const d = dues[+b.dataset.pay] as { s: string; r?: string; n: string }; d.s = 'paid'; d.r = `Receipt R-${receipt++}`; render(); toast(`Payment confirmed by the gateway. ${d.r} sent to the parent.`); }
  });
  render();
}

function metrics(body: HTMLElement, toast: Toast) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const series = (seed: number, base: number, g: number) => { let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); let v = base; return months.map(() => (v = Math.round(v * (1 + g + (r() - 0.45) * 0.06)))); };
  const T: Record<string, { mrr: number[]; seats: number; churn: string }> = {
    'All workspaces': { mrr: series(7, 182000, 0.07), seats: 1284, churn: '1.9%' },
    'Teams plan': { mrr: series(11, 96000, 0.08), seats: 812, churn: '1.4%' },
    'Starter plan': { mrr: series(5, 54000, 0.05), seats: 472, churn: '3.1%' },
  };
  let cur = 'All workspaces', range = 12;
  body.innerHTML = '<div class="sd-head"><b>Revenue dashboard</b><span class="sd-seg" data-seg></span></div><div class="sd-tabs" data-tabs></div><div class="sd-kpis"></div><div class="sd-chart"></div>';
  const render = () => {
    const d = T[cur], m = d.mrr.slice(-range), ms = months.slice(-range);
    const last = m[m.length - 1], prev = m[m.length - 2];
    body.querySelector('[data-tabs]')!.innerHTML = Object.keys(T).map((k) => `<button type="button" role="tab" aria-selected="${k === cur}" data-t="${k}">${k}</button>`).join('');
    body.querySelector('[data-seg]')!.innerHTML = [6, 12].map((r) => `<button type="button" aria-pressed="${r === range}" data-r="${r}">${r}m</button>`).join('');
    body.querySelector('.sd-kpis')!.innerHTML = `<span><small>MRR</small><b>${inr(last)}</b></span><span><small>vs last month</small><b class="up">+${(((last - prev) / prev) * 100).toFixed(1)}%</b></span><span><small>Active seats</small><b>${d.seats.toLocaleString('en-IN')}</b></span><span><small>Monthly churn</small><b>${d.churn}</b></span>`;
    const W = 640, H = 200, max = Math.max(...m) * 1.08, min = Math.min(...m) * 0.85;
    const x = (i: number) => 20 + (i * (W - 40)) / (m.length - 1), y = (v: number) => H - 24 - ((v - min) / (max - min)) * (H - 40);
    const line = m.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    body.querySelector('.sd-chart')!.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Monthly recurring revenue, ${cur}, sample data"><defs><linearGradient id="sdg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".28"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path d="${line} L${x(m.length - 1)},${H - 24} L${x(0)},${H - 24} Z" fill="url(#sdg)"/><path d="${line}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>${m.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.2" fill="#fff" stroke="currentColor" stroke-width="2"><title>${ms[i]}: ${inr(v)}</title></circle>`).join('')}${ms.map((mo, i) => `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${mo}</text>`).join('')}</svg>`;
  };
  body.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
    if (!b) return;
    if (b.dataset.t) { cur = b.dataset.t; render(); toast(`Filtered to “${cur}”. Each customer only ever sees their own workspace.`); }
    if (b.dataset.r) { range = +b.dataset.r; render(); }
  });
  render();
}

function chat(body: HTMLElement, toast: Toast) {
  const KB = [
    { k: ['return', 'refund', 'exchange'], a: 'You can return unused items within 7 days of delivery. Refunds reach the original payment method in 5–7 working days.', src: 'Returns policy · section 2' },
    { k: ['ship', 'deliver', 'delivery', 'dispatch', 'days'], a: 'Orders ship within 24 hours on working days. Metro cities usually receive them in 2–4 days, other areas in 4–7.', src: 'Shipping FAQ' },
    { k: ['cod', 'cash'], a: 'Yes. Cash on delivery is available on orders up to ₹5,000, with a small handling fee shown at checkout.', src: 'Payments FAQ · cash on delivery' },
    { k: ['track', 'where', 'status', 'order'], a: 'Order #1042 left our studio yesterday with Delhivery and is out for delivery today.', src: 'Order lookup (read-only tool)' },
    { k: ['wash', 'clean', 'microwave', 'dishwasher', 'care'], a: 'Our stoneware is dishwasher and microwave safe. Hand-painted pieces last longest with a gentle hand wash.', src: 'Product care guide' },
  ];
  const chips = ['What is your return policy?', 'Do you offer cash on delivery?', 'Where is my order?', 'Can I get a bulk discount for my café?'];
  body.innerHTML = '<div class="sd-chat"><div class="sd-msgs" aria-live="polite"></div><div class="sd-chips"></div><form class="sd-ask"><input type="text" maxlength="160" placeholder="Ask about returns, delivery, care…" aria-label="Your question" /><button type="submit" class="sd-btn">Send</button></form></div>';
  const msgs = body.querySelector<HTMLElement>('.sd-msgs')!, chipsEl = body.querySelector<HTMLElement>('.sd-chips')!, form = body.querySelector('form')!, input = form.querySelector('input')!;
  const bubble = (who: 'me' | 'bot' | 'sys', text: string, src?: string) => {
    const b = document.createElement('div');
    b.className = `sd-b sd-b--${who}`;
    b.textContent = text;
    if (src) { const s = document.createElement('small'); s.textContent = `Source: ${src}`; b.appendChild(s); }
    msgs.appendChild(b);
    msgs.scrollTop = msgs.scrollHeight;
    return b;
  };
  const ask = (q: string) => {
    if (!q.trim()) return;
    bubble('me', q);
    const typing = bubble('bot', '…');
    typing.classList.add('is-typing');
    const words = q.toLowerCase();
    const best = KB.map((e) => ({ e, n: e.k.filter((k) => words.includes(k)).length })).sort((a, b) => b.n - a.n)[0];
    setTimeout(() => {
      typing.remove();
      if (best.n > 0 && !/discount|bulk|wholesale|price/.test(words)) bubble('bot', best.e.a, best.e.src);
      else {
        bubble('bot', 'I’m not sure about that, and I don’t want to guess. I’ve passed it to Riya from the team with a summary; she’ll reply on WhatsApp within the hour.');
        bubble('sys', 'Handed over to a person · conversation and summary attached');
        toast('No approved answer, so it handed over instead of making one up.');
      }
    }, 750);
  };
  chipsEl.innerHTML = chips.map((c) => `<button type="button" class="sd-chip">${c}</button>`).join('');
  chipsEl.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('button'); if (b) ask(b.textContent || ''); });
  form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); input.value = ''; });
  bubble('bot', 'Hi! I’m the help assistant for Mitti & Co. (a sample store). Ask me about returns, delivery, payments or caring for your ceramics.');
}

const DEMOS: Record<string, (body: HTMLElement, toast: Toast, root: HTMLElement) => void> = { bookings, orders, kanban, kds, school, metrics, chat };
document.querySelectorAll<HTMLElement>('[data-sysdemo]').forEach((root) => {
  const body = root.querySelector<HTMLElement>('[data-sd-body]');
  const run = DEMOS[root.dataset.sysdemo || ''];
  if (!body || !run) return;
  const toast: Toast = (msg) => {
    root.querySelector('.sd-toast')?.remove();
    const t = document.createElement('div');
    t.className = 'sd-toast';
    t.setAttribute('role', 'status');
    t.textContent = msg;
    root.appendChild(t);
    requestAnimationFrame(() => t.classList.add('on'));
    setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 400); }, 3200);
  };
  run(body, toast, root);
});
