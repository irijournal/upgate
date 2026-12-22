// Runs Code.gs inside Node with tiny fakes of the Apps Script services.  `npm run test:backend`
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const sent = [];
const sheets = {};
const props = {};
const cache = {};
const mkSheet = (name) => {
  const rows = [];
  const s = {
    name, rows,
    appendRow: (r) => rows.push(r), setFrozenRows() {}, setFrozenColumns() {}, setName(n) { delete sheets[s.name]; s.name = n; sheets[n] = s; },
    getRange: () => ({ setFontWeight() { return this; }, setBackground() { return this; }, setFontColor() { return this; }, setDataValidation() { return this; } }),
    setConditionalFormatRules() {}, setColumnWidth() {},
    getDataRange: () => ({ getValues: () => rows.map((r) => r.slice()) }),
  };
  sheets[name] = s;
  return s;
};
const builder = () => new Proxy({}, { get: (_, k) => (k === 'build' ? () => ({}) : () => builder()) });
const ss = { getId: () => 'sheet123', getUrl: () => 'https://docs.google.com/spreadsheets/d/sheet123', getSheets: () => [sheets.Sheet1], getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => mkSheet(n) };
const ctx = {
  console, Date, Math, JSON, String, Number, Object, encodeURIComponent,
  PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => (k in props ? props[k] : null), setProperty: (k, v) => (props[k] = v) }) },
  SpreadsheetApp: { create: () => { mkSheet('Sheet1'); return ss; }, openById: () => ss, newDataValidation: builder, newConditionalFormatRule: builder },
  CacheService: { getScriptCache: () => ({ get: (k) => cache[k] ?? null, put: (k, v) => (cache[k] = v) }) },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  MailApp: { sendEmail: (o) => sent.push(o) },
  Utilities: { formatDate: (d) => d.toISOString().slice(0, 16).replace('T', ' '), base64EncodeWebSafe: (s) => Buffer.from(s).toString('base64url'), getUuid: () => 'uuid-1234-5678-90ab-cdef' },
  ContentService: { createTextOutput: (t) => ({ t, setMimeType() { return this; } }), MimeType: { JSON: 'json' } },
  HtmlService: { createHtmlOutput: (h) => ({ h, setTitle() { return this; }, addMetaTag() { return this; } }) },
  ScriptApp: { getProjectTriggers: () => [], deleteTrigger() {}, newTrigger: () => builder() },
};
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL('../apps-script/Code.gs', import.meta.url), 'utf8'), ctx);
const post = (o) => JSON.parse(ctx.doPost({ postData: { contents: JSON.stringify(o) } }).t);

const good = { form_type: 'enquiry', name: 'Asha Rao', email: 'asha@example.com', message: 'We need a new website for our bakery with online orders and a menu.', services: 'Websites, Online stores', start_with: 'Live demo call', timeline: 'As soon as possible', phone: '9876543210', _elapsed_ms: '95000', utm_source: 'google' };

let r = post(good);
assert.equal(r.ok, true); assert.match(r.id, /^UPG-/);
assert.equal(sheets.Leads.rows.length, 2, 'lead row appended');
const row = sheets.Leads.rows[1];
assert.equal(row[3], 'New'); assert.equal(row[5], 'Hot', 'scored Hot');
assert.equal(sent.length, 2, 'owner + client emails');
assert.match(sent[0].subject, /Hot enquiry: Asha Rao/); assert.equal(sent[0].replyTo, 'asha@example.com');
assert.equal(sent[1].to, 'asha@example.com');
assert.ok(sent[0].htmlBody.includes('wa.me/919876543210'), 'WhatsApp quick action');
console.log('✓ valid enquiry → Leads, Hot, 2 emails');

r = post({ ...good, email: 'bad-email', name: 'X' });
assert.deepEqual(r, { ok: false, error: 'invalid_email' }); console.log('✓ invalid email rejected');

r = post({ ...good, email: 'bot@example.com', _hp: 'http://spam' });
assert.equal(r.ok, true); assert.equal(sheets.Spam.rows.length, 2); assert.equal(sent.length, 2, 'no emails for spam');
console.log('✓ honeypot → Spam tab, no emails');

r = post({ ...good, email: 'fast@example.com', _elapsed_ms: '900' });
assert.equal(sheets.Spam.rows.length, 3); console.log('✓ time-trap → Spam tab');

r = post({ ...good, email: 'evil@example.com', name: '=HYPERLINK("http://x")' });
assert.equal(sheets.Leads.rows.at(-1)[6], '\'=HYPERLINK("http://x")'); console.log('✓ formula injection neutralised');

for (let i = 0; i < 4; i++) r = post({ ...good, email: 'flood@example.com' });
r = post({ ...good, email: 'flood@example.com' });
assert.deepEqual(r, { ok: false, error: 'rate_limited' }); console.log('✓ per-email rate limit');

r = post({ form_type: 'plan', name: 'Ravi', email: 'ravi@example.com', plan: 'Websites · Standard · No rush', services: 'Websites', _elapsed_ms: '30000' });
assert.equal(r.ok, true); assert.match(sent.at(-1).subject, /project brief/i); assert.ok(!/₹/.test(sent.at(-1).htmlBody), 'no prices in emails'); console.log('✓ plan → client gets their brief, no prices');

r = post({ form_type: 'enquiry', email: 'x@example.com' });
assert.equal(r.ok, false); assert.match(r.error, /missing/); console.log('✓ missing fields rejected');
r = post({ form_type: 'enquiry', name: 'Ravi', phone: '9123456780', about: 'Clinics', _elapsed_ms: '30000' });
assert.equal(r.ok, true, 'a phone number is enough'); assert.ok(sent.at(-1).htmlBody.includes('wa.me/919123456780')); assert.ok(sent.at(-1).htmlBody.includes('Clinics'));
assert.equal(post({ form_type: 'enquiry', name: 'Ravi', _elapsed_ms: '30000' }).error, 'missing:email or phone'); console.log('✓ name + phone is a valid enquiry, name alone is not');

assert.match(ctx.setup(), /docs\.google/); assert.ok(props.DASHBOARD_KEY); console.log('✓ setup creates sheet + dashboard key');
const dash = ctx.doGet({ parameter: { view: 'dashboard', key: props.DASHBOARD_KEY } });
assert.ok(dash.h.includes('Upgate Creative · leads')); assert.ok(ctx.doGet({ parameter: { view: 'dashboard', key: 'nope' } }).h.includes('Not authorised'));
console.log('✓ dashboard is key-protected');
r = post({ form_type: 'plan', name: 'Meera', phone: '9000000001', plan: 'Websites · Business', budget: 'around 60k', _elapsed_ms: '40000' });
assert.equal(r.ok, true, 'a brief with only a phone number'); assert.ok(sent.at(-1).htmlBody.includes('around 60k'), 'budget reaches the owner');
r = post({ form_type: 'audit', name: 'Kabir', phone: '9000000002', url: 'example.com', _elapsed_ms: '40000' }); assert.equal(r.ok, true, 'a review request with only a phone number');
const head = sheets.Leads.rows[0]; const col = (n) => head.indexOf(n);
['Budget', 'Asking about', 'Follow up on', 'Proposal value', 'Outcome'].forEach((n) => assert.ok(col(n) > 0, n));
assert.match(String(sheets.Leads.rows.at(-1)[col('Follow up on')]), /^\d{4}-\d{2}-\d{2}/);
const meera = sheets.Leads.rows.find((x) => x[col('Name')] === 'Meera'); meera[col('Status')] = 'Proposal sent'; meera[col('Follow up on')] = '2026-01-01';
console.log('✓ budget, follow-up date, proposal value and outcome columns');
ctx.dailyDigest(); assert.match(sent.at(-1).subject, /Daily digest/); assert.ok(/Follow up today[\s\S]*Meera[\s\S]*Proposal sent/.test(sent.at(-1).htmlBody), 'due follow-ups are listed'); console.log('✓ daily digest');
console.log('\nAll backend tests passed.');
