/** The window behind “Google Meet” (Meet.astro): fills in the next days and puts the chosen time into the two links. */
import { calendarLink } from '../lib/meet';

const box = document.querySelector<HTMLDialogElement>('[data-meet]')!;
const form = box.querySelector('form')!;
const days = box.querySelector<HTMLElement>('[data-meet-days]')!;
const sum = box.querySelector<HTMLElement>('[data-meet-sum]')!;
const links = [...box.querySelectorAll<HTMLAnchorElement>('[data-meet-go]')];
const { guest = '', phone = '', wa = '' } = box.dataset;

const date = (d: Date, timeZone?: string) => new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone }).format(d).replace(',', '');
const time = (d: Date, timeZone?: string) => new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone }).format(d).replace(/\s/g, ' ').toLowerCase();

/** The next six working days from tomorrow, as the calendar in India has them: '2027-01-05'. Sundays are free. */
function nextDays() {
  const out: string[] = [], d = new Date(Date.now() + 5.5 * 3_600_000); // India's clock, read with the UTC functions
  while (out.length < 6) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (d.getUTCDay()) out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

const picked = () => {
  const f = new FormData(form), d = f.get('day'), t = f.get('time');
  return d && t ? new Date(`${d}T${t}:00+05:30`) : null;
};

function update() {
  sum.classList.remove('is-ask');
  const at = picked();
  if (!at) return;
  const india = `${date(at, 'Asia/Kolkata')}, ${time(at, 'Asia/Kolkata')}`;
  sum.textContent = at.getTimezoneOffset() === -330 ? india : `${india} in India. That is ${date(at)}, ${time(at)} where you are.`;
  for (const a of links) a.href = a.dataset.meetGo === 'wa' ? `https://wa.me/${wa}?text=${encodeURIComponent(`Hi Upgate! Can we do a Google Meet on ${india} (India time)?`)}` : calendarLink(guest, phone, at);
}

form.addEventListener('change', update);
box.addEventListener('click', (e) => {
  const t = e.target as Element;
  if (t === box || t.closest('[data-meet-close]')) return box.close();
  if (t.closest('[data-meet-go]') && !picked()) {
    e.preventDefault();
    const day = new FormData(form).get('day');
    sum.textContent = day ? 'Now choose a time.' : 'Choose a day first.';
    sum.classList.add('is-ask');
    form.querySelector<HTMLInputElement>(`[name=${day ? 'time' : 'day'}]`)?.focus();
  }
});

export function open() {
  const list = nextDays();
  if (days.dataset.from !== list[0]) {
    days.dataset.from = list[0];
    days.replaceChildren(...list.map((v) => {
      const label = document.createElement('label'), input = document.createElement('input'), text = document.createElement('span');
      label.className = 'choice'; input.type = 'radio'; input.name = 'day'; input.value = v;
      text.textContent = date(new Date(v), 'UTC');
      label.append(input, text);
      return label;
    }));
  }
  if (!box.open) box.showModal();
  form.querySelector<HTMLInputElement>('[name=day]:checked, [name=day]')?.focus({ preventScroll: true });
}
