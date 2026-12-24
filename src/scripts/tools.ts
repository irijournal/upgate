/** The free tools: links, QR codes, posters and the Google preview. All of it is made in the browser; nothing typed here is sent anywhere. */
import { encode, renderSVG } from 'uqr';
import { track } from './attribution';

type Made = { link: string; heading: string; name: string; sub: string; file: string } | { error: string } | null;
const INK = '#110f33';

/** The grey example shown before anything is typed. */
const EXAMPLE: Record<string, { heading: string; sub: string }> = {
  'whatsapp-link-generator': { heading: 'Chat with us', sub: 'Scan to open WhatsApp' },
  'upi-qr-code-generator': { heading: 'Scan to pay', sub: 'name@bank · any UPI app' },
  'google-review-qr-code': { heading: 'How did we do?', sub: 'Scan to leave a Google review' },
  'wifi-qr-code-generator': { heading: 'Free Wi-Fi', sub: 'Scan to connect' },
  'visiting-card-qr-code-generator': { heading: 'Save my number', sub: 'Scan to add me to your contacts' },
};

/** A typed phone number as digits with its country code ('' when it cannot be one). Ten digits mean India. */
function phone(raw: string) {
  let d = raw.replace(/\D/g, '');
  const plus = /^\s*(\+|00)/.test(raw);
  if (raw.trim().startsWith('00')) d = d.slice(2);
  if (!plus && d.length === 11 && d.startsWith('0')) d = d.slice(1);
  if (!plus && d.length === 10) d = /^[6-9]/.test(d) ? '91' + d : '';
  return d.length < 8 || d.length > 15 || d.startsWith('0') ? '' : d;
}
const BAD_PHONE = 'That number looks incomplete. Ten digits for India, or + and the country code for other countries.';

const root = document.querySelector<HTMLElement>('[data-tool]');
if (root) start(root);

function start(root: HTMLElement) {
  const kind = root.dataset.tool!;
  const base = root.dataset.base!;
  const form = root.querySelector('form')!;
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s);
  const val = (n: string) => ((form.elements.namedItem(n) as HTMLInputElement | RadioNodeList | null)?.value ?? '').trim();
  const ticked = (n: string) => !!(form.elements.namedItem(n) as HTMLInputElement | null)?.checked;
  const err = $('[data-err]');
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('input', () => track('tool_start', { tool: kind }), { once: true });

  const copy = async (btn: HTMLElement, text: string) => {
    const label = btn.querySelector('span')!;
    const was = label.textContent;
    try { await navigator.clipboard.writeText(text); label.textContent = 'Copied'; } catch { label.textContent = 'Press and hold to copy'; }
    setTimeout(() => (label.textContent = was), 1800);
    track('tool_done', { tool: kind, action: 'copy' });
  };

  if (kind === 'google-title-preview') return google();

  /* ── what each tool makes from the form ── */
  const make: Record<string, () => Made> = {
    'whatsapp-link-generator': () => {
      const raw = val('phone');
      if (!raw) return null;
      const d = phone(raw);
      if (!d) return { error: BAD_PHONE };
      const text = val('message');
      return { link: `https://wa.me/${d}${text ? `?text=${encodeURIComponent(text)}` : ''}`, heading: 'Chat with us', name: val('name'), sub: 'Scan to open WhatsApp', file: 'whatsapp-qr' };
    },
    'upi-qr-code-generator': () => {
      const pa = val('vpa').replace(/\s/g, '');
      if (!pa) return null;
      if (!/^[a-z0-9._-]{2,}@[a-z][a-z0-9.]{1,}$/i.test(pa)) return { error: 'A UPI ID looks like name@bank, with one @ in the middle.' };
      const pn = val('name');
      if (!pn) return { error: 'Add the name customers should see.' };
      const am = val('amount').replace(/[,₹\s]/g, '');
      if (am && !(Number(am) >= 1 && Number(am) <= 1000000)) return { error: 'The amount should be a number, such as 250.' };
      const tn = val('note').slice(0, 60);
      const link = `upi://pay?pa=${pa}&pn=${encodeURIComponent(pn)}${am ? `&am=${Number(am).toFixed(2)}` : ''}&cu=INR${tn ? `&tn=${encodeURIComponent(tn)}` : ''}`;
      return { link, heading: am ? `Pay ₹${Number(am).toLocaleString('en-IN')}` : 'Scan to pay', name: pn, sub: `${pa} · any UPI app`, file: 'upi-qr' };
    },
    'google-review-qr-code': () => {
      const raw = val('place');
      if (!raw) return null;
      let link = '';
      if (/^https?:\/\//i.test(raw) || /^(g\.page|maps\.app\.goo\.gl|search\.google\.)/i.test(raw)) {
        try {
          const u = new URL(/^https?:/i.test(raw) ? raw : `https://${raw}`);
          if (/(^|\.)(google\.[a-z.]+|g\.page|goo\.gl)$/i.test(u.hostname)) link = u.href;
        } catch { /* not an address */ }
      } else if (/^[A-Za-z0-9_-]{20,}$/.test(raw)) link = `https://search.google.com/local/writereview?placeid=${raw}`;
      if (!link) return { error: 'Paste the link from “Ask for reviews” in your Google Business Profile, or a Place ID.' };
      return { link, heading: 'How did we do?', name: val('name'), sub: 'Scan to leave a Google review', file: 'google-review-qr' };
    },
    'wifi-qr-code-generator': () => {
      const ssid = val('ssid');
      if (!ssid) return null;
      if (new TextEncoder().encode(ssid).length > 32) return { error: 'A Wi-Fi name can be 32 characters at most, fewer in Hindi or with emoji.' };
      const open = ticked('open');
      const pass = val('pass');
      if (!open && !pass) return { error: 'Add the password, or tick “no password”.' };
      if (!open && pass.length < 8) return { error: 'Wi-Fi passwords have at least 8 characters. Check it once more.' };
      // The format phones read. “WPA” covers WPA2 and WPA3 too; \ ; , : and " need a backslash in front.
      const esc = (s: string) => s.replace(/([\\;,:"])/g, '\\$1');
      const link = `WIFI:T:${open ? 'nopass' : 'WPA'};S:${esc(ssid)};${open ? '' : `P:${esc(pass)};`}${ticked('hidden') ? 'H:true;' : ''};`;
      return { link, heading: 'Free Wi-Fi', name: val('name'), sub: !open && ticked('show') ? `${ssid} · ${pass}` : `Scan to join ${ssid}`, file: 'wifi-qr' };
    },
    'visiting-card-qr-code-generator': () => {
      const [first, last, tel] = [val('first'), val('last'), val('phone')];
      if (!first && !tel) return null;
      if (!first) return { error: 'Add your first name.' };
      if (!tel) return { error: 'Add your phone number.' };
      const d = phone(tel);
      if (!d) return { error: BAD_PHONE };
      const email = val('email');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { error: 'The email address looks incomplete.' };
      const web = val('web');
      const full = [first, last].filter(Boolean).join(' ');
      const esc = (s: string) => s.replace(/([\\;,])/g, '\\$1');
      const link = [
        'BEGIN:VCARD', 'VERSION:3.0', `N:${esc(last)};${esc(first)};;;`, `FN:${esc(full)}`,
        val('org') && `ORG:${esc(val('org'))}`, val('role') && `TITLE:${esc(val('role'))}`, `TEL;TYPE=CELL:+${d}`,
        email && `EMAIL:${email}`, web && `URL:${/^https?:\/\//i.test(web) ? web : `https://${web}`}`, 'END:VCARD',
      ].filter(Boolean).join('\r\n');
      return { link, heading: 'Save my number', name: full, sub: val('org') || 'Scan to add me to your contacts', file: 'visiting-card-qr' };
    },
  };

  /* ── the poster (A6 at 300 dpi) ── */
  const canvas = $<HTMLCanvasElement>('[data-poster]')!;
  const g = canvas.getContext('2d')!;
  const [W, H] = [canvas.width, canvas.height];
  const pics = new Map<string, Promise<HTMLImageElement>>();
  const pic = (key: string) => {
    if (!pics.has(key)) pics.set(key, new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `${base}art/${key}.webp`; }));
    return pics.get(key)!;
  };
  const words = (t: string, y: number, font: (px: number) => string, px: number, max: number) => {
    do { g.font = font(px); px -= 2; } while (g.measureText(t).width > max && px > 24);
    g.fillText(t, W / 2, y);
  };
  let turn = 0;
  let now: Made = null;
  const draw = async () => {
    const mine = ++turn;
    const look = val('look') || 'plain';
    const d = now && 'link' in now ? now : null;
    const example = !d;
    const show = d ?? { link: 'https://upgate.in/tools/', name: 'Your business', file: '', ...EXAMPLE[kind] };
    const img = look === 'plain' ? null : await pic(look).catch(() => null);
    await Promise.all([document.fonts.load('italic 560 90px "Fraunces Variable"'), document.fonts.load('600 60px "Familjen Grotesk Variable"')]).catch(() => {});
    if (mine !== turn) return;
    const m = img ? 92 : 44;
    g.fillStyle = '#f5f2fa';
    g.fillRect(0, 0, W, H);
    if (img) {
      const k = Math.max(W / img.width, H / img.height);
      g.drawImage(img, (W - img.width * k) / 2, (H - img.height * k) / 2, img.width * k, img.height * k);
    }
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.roundRect(m, m, W - m * 2, H - m * 2, 52);
    g.fill();
    if (!img) { g.lineWidth = 6; g.strokeStyle = '#1c194e'; g.stroke(); }
    const max = W - m * 2 - 110;
    g.textAlign = 'center';
    g.fillStyle = '#1c194e';
    words(show.heading, m + 205, (p) => `italic 560 ${p}px "Fraunces Variable", Georgia, serif`, 138, max);
    if (show.name) words(show.name, m + 305, (p) => `600 ${p}px "Familjen Grotesk Variable", system-ui, sans-serif`, 58, max);
    const q = encode(show.link, { ecc: 'M', border: 0 });
    const box = 860;
    const cell = Math.floor(box / (q.size + 4));
    const size = cell * q.size;
    const x0 = Math.round((W - size) / 2);
    const y0 = m + 372 + Math.round((box - size) / 2);
    g.fillStyle = INK;
    g.globalAlpha = example ? 0.22 : 1;
    q.data.forEach((row, y) => row.forEach((on, x) => on && g.fillRect(x0 + x * cell, y0 + y * cell, cell, cell)));
    g.globalAlpha = 1;
    if (example) words('your code appears here', y0 + size / 2 + 20, (p) => `400 ${p}px Mansalva, cursive`, 64, size);
    g.fillStyle = '#1c194e';
    words(show.sub, m + 372 + box + 92, (p) => `600 ${p}px "Familjen Grotesk Variable", system-ui, sans-serif`, 52, max);
    if (ticked('credit')) {
      g.fillStyle = '#6b6787';
      words('made free at upgate.in/tools', H - m - 54, (p) => `400 ${p}px "Familjen Grotesk Variable", system-ui, sans-serif`, 32, max);
    }
  };

  const out = $('[data-out]')!;
  const acts = root.querySelectorAll<HTMLButtonElement | HTMLAnchorElement>('[data-needs]');
  let quiet = 0;
  const update = (loud = false) => {
    now = make[kind]();
    const ok = !!now && 'link' in now;
    out.textContent = ok ? out.dataset.done || (now as { link: string }).link : out.dataset.idle!;
    out.classList.toggle('is-on', ok);
    acts.forEach((a) => { a.toggleAttribute('disabled', !ok); a.setAttribute('aria-disabled', String(!ok)); });
    const open = $<HTMLAnchorElement>('[data-open]');
    if (open) ok ? (open.href = (now as { link: string }).link) : open.removeAttribute('href');
    clearTimeout(quiet);
    const say = () => { if (err) err.textContent = now && 'error' in now ? now.error : ''; };
    // let people finish typing before we complain
    if (ok || !now) say(); else quiet = window.setTimeout(say, loud ? 0 : 900);
    draw();
  };
  form.addEventListener('input', () => update());
  form.addEventListener('change', () => update(true));
  root.querySelectorAll<HTMLButtonElement>('[data-say]').forEach((b) => b.addEventListener('click', () => {
    (form.elements.namedItem('message') as HTMLTextAreaElement).value = b.dataset.say!;
    update();
  }));

  const save = (blob: Blob, name: string) => {
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };
  root.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-do]');
    if (!b || !now || !('link' in now)) return;
    const { link, file } = now;
    if (b.dataset.do === 'copy') return void copy(b, link);
    if (b.dataset.do === 'poster') draw().then(() => canvas.toBlob((x) => x && save(x, `${file}-poster-a6.png`)));
    if (b.dataset.do === 'svg') save(new Blob([renderSVG(link, { ecc: 'M', border: 4 })], { type: 'image/svg+xml' }), `${file}.svg`);
    if (b.dataset.do === 'png') {
      const q = encode(link, { ecc: 'M', border: 4 });
      const cell = Math.ceil(1200 / q.size);
      const c = Object.assign(document.createElement('canvas'), { width: q.size * cell, height: q.size * cell });
      const x = c.getContext('2d')!;
      x.fillStyle = '#fff';
      x.fillRect(0, 0, c.width, c.height);
      x.fillStyle = INK;
      q.data.forEach((row, yy) => row.forEach((on, xx) => on && x.fillRect(xx * cell, yy * cell, cell, cell)));
      c.toBlob((bl) => bl && save(bl, `${file}.png`));
    }
    track('tool_done', { tool: kind, action: b.dataset.do });
  });
  update();

  /* ── how a page looks in Google ── */
  function google() {
    const ruler = document.createElement('canvas').getContext('2d')!;
    const wide = (t: string, font: string) => { ruler.font = font; return ruler.measureText(t).width; };
    const cut = (t: string, font: string, max: number) => {
      if (wide(t, font) <= max) return t;
      let s = t;
      while (s && wide(s + ' ...', font) > max) s = s.slice(0, -1);
      return s.replace(/\s+\S*$/, '') + ' ...';
    };
    const T = '20px Arial, sans-serif';
    const D = '14px Arial, sans-serif';
    const line = (sel: string, ok: boolean | null, text: string) => { const e = $(sel)!; e.textContent = text; e.dataset.ok = ok === null ? '' : String(ok); };
    const run = () => {
      const title = val('title') || 'Kids’ Dentist in Indore: Same-Day Visits | Smile Clinic';
      const desc = val('desc') || 'Gentle check-ups for children from 1 to 14. Book a time online, see the fees first, and bring the old reports. Open till 9 pm, parking downstairs.';
      const addr = (val('url') || 'yourbusiness.com/kids-dentist').replace(/^https?:\/\//, '').replace(/\/$/, '');
      const [host, ...rest] = addr.split('/');
      root.querySelectorAll('[data-g-host]').forEach((e) => (e.textContent = host));
      root.querySelectorAll('[data-g-path]').forEach((e) => (e.textContent = [`https://${host}`, ...rest].join(' › ')));
      root.querySelectorAll('[data-g-letter]').forEach((e) => (e.textContent = (host.replace(/^www\./, '')[0] || 'u').toUpperCase()));
      $('[data-g-title="d"]')!.textContent = cut(title, T, 580);
      $('[data-g-title="p"]')!.textContent = cut(title, T, 660);
      $('[data-g-desc="d"]')!.textContent = cut(desc, D, 920);
      $('[data-g-desc="p"]')!.textContent = cut(desc, D, 680);
      const tw = Math.round(wide(title, T));
      const dw = Math.round(wide(desc, D));
      const mine = !!val('title');
      line('[data-c-title]', mine ? tw <= 580 && title.length >= 20 : null, !mine ? 'Type a title and it is measured here.' : tw > 580 ? `Too wide: ${title.length} characters, ${tw} of about 580 pixels. The end will be cut.` : title.length < 20 ? `Very short: ${title.length} characters. You have room to say what the page offers.` : `Fits: ${title.length} characters, ${tw} of about 580 pixels.`);
      const said = !!val('desc');
      line('[data-c-desc]', said ? dw <= 920 && desc.length >= 70 : null, !said ? 'Then add a description.' : dw > 920 ? `Too long for a computer: ${desc.length} characters. Google will cut it.` : desc.length < 70 ? `Short: ${desc.length} characters. Google may use other text from the page.` : dw > 680 ? `Fits on a computer (${desc.length} characters). On a phone the end is cut, so keep the promise at the start.` : `Fits everywhere: ${desc.length} characters.`);
    };
    form.addEventListener('input', run);
    root.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-do="tags"]');
      if (!b) return;
      const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
      copy(b, `<title>${esc(val('title') || 'Your title')}</title>\n<meta name="description" content="${esc(val('desc') || 'Your description')}" />`);
    });
    run();
  }
}
