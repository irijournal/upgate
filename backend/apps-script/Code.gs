/**
 * UPGATE CREATIVE — lead backend (Google Apps Script web app)
 * ────────────────────────────────────────────────────────────────────
 * Receives every website form (enquiry, plan, audit, newsletter) and:
 *   1. validates + cleans the data (and blocks spreadsheet formula injection)
 *   2. filters spam (honeypot, time-trap, link spam, keywords) → "Spam" tab, never lost
 *   3. rate-limits floods (per email + global)
 *   4. scores the lead (how they want to start, timeline, detail, intent) → Hot / Warm / Cool
 *   5. saves it to the "Leads" sheet (your CRM: Status, Notes, Next step)
 *   6. emails YOU a summary with one-tap Reply / WhatsApp buttons
 *   7. emails the CLIENT a warm confirmation (+ their project brief, if any)
 *   8. sends a daily digest + follow-up reminders for leads nobody answered
 *   9. serves a private dashboard: <web-app-url>?view=dashboard&key=<DASHBOARD_KEY>
 * Setup: see backend/SETUP.md (≈10 minutes, no coding).
 */

var DEFAULTS = {
  OWNER_EMAIL: 'upgate.in@gmail.com',
  STUDIO_NAME: 'Upgate Creative',
  SITE_URL: 'https://upgate.in/',
  REPLY_PROMISE: 'within one working day',
  TZ: 'Asia/Kolkata',
};
var STATUSES = ['New', 'Replied', 'Demo booked', 'Demo done', 'Proposal sent', 'Won', 'Lost', 'Spam'];
var COLUMNS = ['ID', 'Received (IST)', 'Type', 'Status', 'Score', 'Tier', 'Name', 'Email', 'Phone', 'Contact via', 'Company', 'Website', 'Services', 'Start with', 'Timeline', 'Message', 'Plan', 'Audit scores', 'Goal', 'Found us via', 'UTM source', 'UTM medium', 'UTM campaign', 'Referrer', 'Landing page', 'Journey', 'Pageviews', 'Device', 'Time zone', 'Language', 'Form page', 'Seconds to submit', 'Spam reasons', 'Next step', 'Notes'];
var FIELD_OF = { 'Name': 'name', 'Email': 'email', 'Phone': 'phone', 'Contact via': 'contact_via', 'Company': 'company', 'Website': 'url', 'Services': 'services', 'Start with': 'start_with', 'Timeline': 'timeline', 'Message': 'message', 'Plan': 'plan', 'Audit scores': 'audit_scores', 'Goal': 'goal', 'Found us via': 'heard', 'UTM source': 'utm_source', 'UTM medium': 'utm_medium', 'UTM campaign': 'utm_campaign', 'Referrer': 'referrer', 'Landing page': 'landing', 'Journey': 'journey', 'Pageviews': 'pageviews', 'Device': 'device', 'Time zone': 'tz', 'Language': 'lang', 'Form page': 'page' };
var REQUIRED = { enquiry: ['name', 'email', 'message'], plan: ['name', 'email'], audit: ['name', 'email', 'url'], newsletter: ['email'] };
var LIMITS = { message: 4000, journey: 600, default: 300 };
var SPAM_WORDS = /(crypto|bitcoin|casino|backlinks?|guest post|seo services? (at )?cheap|loan offer|viagra|forex|investment opportunity|rank (you|your site) #?1)/i;
var DISPOSABLE = /@(mailinator|guerrillamail|10minutemail|tempmail|yopmail|trashmail|sharklasers|getnada)\./i;

/* ───────── config ───────── */
function cfg_(key) {
  var v = PropertiesService.getScriptProperties().getProperty(key);
  return v !== null && v !== '' ? v : DEFAULTS[key];
}

/* ───────── entry points ───────── */
function doPost(e) {
  try {
    var data = parse_(e);
    var res = handle_(data);
    return json_(res);
  } catch (err) {
    console.error(err && err.stack ? err.stack : err);
    log_('error', String(err));
    return json_({ ok: false, error: 'server' });
  }
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.view === 'dashboard') {
    var key = PropertiesService.getScriptProperties().getProperty('DASHBOARD_KEY');
    if (!key || p.key !== key) return HtmlService.createHtmlOutput('<p style="font:16px system-ui;padding:40px">Not authorised.</p>');
    return dashboard_();
  }
  return json_({ ok: true, service: 'upgate-leads', time: new Date().toISOString() });
}

/* ───────── core ───────── */
function parse_(e) {
  var raw = {};
  if (e && e.postData && e.postData.contents) {
    try { raw = JSON.parse(e.postData.contents); } catch (x) { raw = {}; }
  }
  if ((!raw || !Object.keys(raw).length) && e && e.parameter) raw = e.parameter;
  var out = {};
  Object.keys(raw || {}).forEach(function (k) {
    if (!/^[a-z_]{1,40}$/i.test(k)) return;
    out[k] = clean_(raw[k], LIMITS[k] || LIMITS.default);
  });
  out.form_type = REQUIRED[out.form_type] ? out.form_type : 'enquiry';
  return out;
}

function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  return s.length > max ? s.slice(0, max) + '…' : s;
}

/** Sheets would execute values starting with = + - @ as formulas. Neutralise them. */
function safeCell_(v) {
  var s = String(v == null ? '' : v);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function validate_(d) {
  var missing = (REQUIRED[d.form_type] || []).filter(function (k) { return !d[k]; });
  if (missing.length) return 'missing:' + missing.join(',');
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return 'invalid_email';
  return '';
}

function spamReasons_(d) {
  var r = [];
  if (d._hp) r.push('honeypot');
  var ms = Number(d._elapsed_ms || 0);
  if (ms && ms < 2500) r.push('too fast (' + ms + 'ms)');
  var links = ((d.message || '').match(/https?:\/\//g) || []).length;
  if (links > 3) r.push(links + ' links');
  if (SPAM_WORDS.test((d.message || '') + ' ' + (d.company || ''))) r.push('spam words');
  if (DISPOSABLE.test(d.email || '')) r.push('disposable email');
  if (/[\u0400-\u04FF]{12,}/.test(d.message || '')) r.push('unexpected script');
  return r;
}

function rateLimited_(d) {
  var cache = CacheService.getScriptCache();
  var gk = 'rl:global';
  var g = Number(cache.get(gk) || 0);
  if (g > 40) return true;
  cache.put(gk, String(g + 1), 600);
  if (d.email) {
    var ek = 'rl:' + Utilities.base64EncodeWebSafe(d.email.toLowerCase()).slice(0, 60);
    var n = Number(cache.get(ek) || 0);
    if (n >= 4) return true;
    cache.put(ek, String(n + 1), 600);
  }
  return false;
}

function score_(d) {
  var s = 0;
  var w = d.start_with || '';
  if (/demo/i.test(w)) s += 22; else if (/whatsapp|call/i.test(w)) s += 16; else if (/email/i.test(w)) s += 8; else if (w) s += 6;
  var t = d.timeline || '';
  if (/soon/i.test(t)) s += 15; else if (/month/i.test(t) && !/1–3/.test(t)) s += 12; else if (/1–3/.test(t)) s += 8; else if (t) s += 2;
  if (/Web apps|AI|3D|Online stores/i.test(d.services || '')) s += 8;
  if ((d.message || '').length > 200) s += 8; else if ((d.message || '').length > 60) s += 4;
  if (d.phone) s += 6;
  if (d.url) s += 3;
  if (d.company) s += 3;
  if (d.plan) s += 8;
  if (d.form_type === 'audit') s += 10;
  if (d.gclid || d.utm_campaign) s += 3;
  if (Number(d.pageviews || 0) >= 4) s += 4;
  s = Math.min(100, s);
  return { score: s, tier: s >= 55 ? 'Hot' : s >= 30 ? 'Warm' : 'Cool' };
}

function handle_(d) {
  var problem = validate_(d);
  if (problem) return { ok: false, error: problem };
  if (rateLimited_(d)) return { ok: false, error: 'rate_limited' };

  var id = 'UPG-' + Utilities.formatDate(new Date(), cfg_('TZ'), 'yyMMdd') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  var spam = spamReasons_(d);
  var sc = score_(d);
  var row = COLUMNS.map(function (c) {
    switch (c) {
      case 'ID': return id;
      case 'Received (IST)': return Utilities.formatDate(new Date(), cfg_('TZ'), 'yyyy-MM-dd HH:mm');
      case 'Type': return d.form_type;
      case 'Status': return spam.length ? 'Spam' : 'New';
      case 'Score': return spam.length ? 0 : sc.score;
      case 'Tier': return spam.length ? '—' : sc.tier;
      case 'Seconds to submit': return d._elapsed_ms ? Math.round(Number(d._elapsed_ms) / 1000) : '';
      case 'Spam reasons': return spam.join(', ');
      case 'Next step': return spam.length ? '' : 'Reply ' + cfg_('REPLY_PROMISE');
      default: return safeCell_(d[FIELD_OF[c]] || '');
    }
  });

  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    sheet_(spam.length ? 'Spam' : 'Leads').appendRow(row);
  } finally {
    lock.releaseLock();
  }

  if (!spam.length) {
    notifyOwner_(id, d, sc);
    if (d.email) confirmClient_(id, d);
  }
  return { ok: true, id: id };
}

/* ───────── sheets ───────── */
function book_() {
  var props = PropertiesService.getScriptProperties();
  var sid = props.getProperty('SHEET_ID');
  if (sid) return SpreadsheetApp.openById(sid);
  var ss = SpreadsheetApp.create(cfg_('STUDIO_NAME') + ' — Leads CRM');
  props.setProperty('SHEET_ID', ss.getId());
  prepare_(ss);
  return ss;
}

function sheet_(name) {
  var ss = book_();
  return ss.getSheetByName(name) || prepareSheet_(ss.insertSheet(name), name);
}

function prepare_(ss) {
  var first = ss.getSheets()[0];
  first.setName('Leads');
  prepareSheet_(first, 'Leads');
  prepareSheet_(ss.insertSheet('Spam'), 'Spam');
  var log = ss.insertSheet('Log');
  log.appendRow(['Time', 'Level', 'Message']);
  log.setFrozenRows(1);
}

function prepareSheet_(sh, name) {
  if (name === 'Log') { sh.appendRow(['Time', 'Level', 'Message']); return sh; }
  sh.appendRow(COLUMNS);
  sh.setFrozenRows(1);
  sh.setFrozenColumns(2);
  sh.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold').setBackground('#191A17').setFontColor('#F1EBDD');
  var statusCol = COLUMNS.indexOf('Status') + 1;
  var tierCol = COLUMNS.indexOf('Tier') + 1;
  var statusRange = sh.getRange(2, statusCol, 1000, 1);
  statusRange.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  var tierRange = sh.getRange(2, tierCol, 1000, 1);
  var rules = [
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Hot').setBackground('#F6D3C8').setFontColor('#8F2F1D').setRanges([tierRange]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Warm').setBackground('#F3E6C4').setRanges([tierRange]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Won').setBackground('#D9E4CF').setRanges([statusRange]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('New').setBackground('#DDE3F3').setRanges([statusRange]).build(),
  ];
  sh.setConditionalFormatRules(rules);
  sh.setColumnWidth(COLUMNS.indexOf('Message') + 1, 380);
  return sh;
}

function log_(level, msg) {
  try { sheet_('Log').appendRow([new Date(), level, String(msg).slice(0, 500)]); } catch (x) { console.warn(msg); }
}

/* ───────── emails ───────── */
function esc_(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
}

function shell_(inner) {
  return '<div style="background:#F1EBDD;padding:28px 12px;font-family:Georgia,serif;color:#191A17">' +
    '<div style="max-width:580px;margin:0 auto;background:#FBF8F0;border:1px solid #d8cfbb;padding:28px">' +
    '<p style="font:12px/1 monospace;letter-spacing:.12em;text-transform:uppercase;color:#D9573B;margin:0 0 18px">' + esc_(cfg_('STUDIO_NAME')) + ' — digital things, differently</p>' +
    inner + '</div></div>';
}

function table_(d, keys) {
  return '<table style="width:100%;border-collapse:collapse;font:14px/1.5 Arial,sans-serif">' + keys.filter(function (k) { return d[k[1]]; }).map(function (k) {
    return '<tr><td style="padding:7px 8px 7px 0;color:#6e695c;vertical-align:top;width:34%;border-bottom:1px solid #e6dcc7">' + esc_(k[0]) + '</td><td style="padding:7px 0;border-bottom:1px solid #e6dcc7;white-space:pre-wrap">' + esc_(d[k[1]]) + '</td></tr>';
  }).join('') + '</table>';
}

var SUMMARY_KEYS = [['Services', 'services'], ['Wants to start with', 'start_with'], ['Timeline', 'timeline'], ['Project brief', 'plan'], ['Business', 'company'], ['Website', 'url'], ['Goal', 'goal'], ['Message', 'message'], ['Phone', 'phone'], ['Prefers', 'contact_via'], ['Audit scores', 'audit_scores']];

function notifyOwner_(id, d, sc) {
  var first = (d.name || 'there').split(' ')[0];
  var waNum = (d.phone || '').replace(/\D/g, '');
  if (waNum.length === 10) waNum = '91' + waNum;
  var reply = 'mailto:' + encodeURIComponent(d.email || '') + '?subject=' + encodeURIComponent('Re: your ' + cfg_('STUDIO_NAME') + ' enquiry (' + id + ')') + '&body=' + encodeURIComponent('Hi ' + first + ',\n\nThanks for reaching out to ' + cfg_('STUDIO_NAME') + '. ');
  var btn = function (href, label, bg) { return '<a href="' + href + '" style="display:inline-block;margin:0 8px 8px 0;padding:10px 16px;background:' + bg + ';color:#fff;text-decoration:none;font:600 14px Arial,sans-serif">' + label + '</a>'; };
  var html = shell_(
    '<h1 style="font-weight:400;font-size:26px;margin:0 0 6px">' + (sc.tier === 'Hot' ? '🔥 ' : '') + esc_(sc.tier) + ' lead · ' + esc_(d.name || '') + '</h1>' +
    '<p style="font:14px Arial,sans-serif;color:#6e695c;margin:0 0 18px">' + esc_(d.form_type) + ' · score ' + sc.score + '/100 · ' + esc_(d.email || '') + ' · ' + esc_(id) + '</p>' +
    btn(reply, 'Reply now', '#191A17') + (waNum.length >= 11 ? btn('https://wa.me/' + waNum + '?text=' + encodeURIComponent('Hi ' + first + ', this is ' + cfg_('STUDIO_NAME') + ' — thanks for your enquiry!'), 'WhatsApp', '#59664D') : '') +
    btn(book_().getUrl(), 'Open CRM sheet', '#D9573B') +
    table_(d, SUMMARY_KEYS) +
    '<p style="font:12px/1.6 monospace;color:#6e695c;margin-top:18px">Source: ' + esc_(d.utm_source || d.referrer || 'direct') + (d.utm_campaign ? ' / ' + esc_(d.utm_campaign) : '') + ' · landed on ' + esc_(d.landing || '?') + ' · ' + esc_(d.pageviews || '?') + ' pages · ' + esc_(d.device || '') + ' · ' + esc_(d.tz || '') + '<br>Journey: ' + esc_(d.journey || '') + '</p>'
  );
  MailApp.sendEmail({
    to: cfg_('OWNER_EMAIL'),
    subject: '[' + cfg_('STUDIO_NAME') + '] ' + sc.tier + ' ' + d.form_type + ': ' + (d.name || d.email) + (d.services ? ' — ' + d.services.slice(0, 60) : ''),
    htmlBody: html,
    body: 'New ' + d.form_type + ' from ' + d.name + ' <' + d.email + '>\n\n' + SUMMARY_KEYS.map(function (k) { return d[k[1]] ? k[0] + ': ' + d[k[1]] : ''; }).filter(String).join('\n'),
    replyTo: d.email || cfg_('OWNER_EMAIL'),
    name: cfg_('STUDIO_NAME') + ' website',
  });
}

function confirmClient_(id, d) {
  var first = esc_((d.name || '').split(' ')[0] || 'there');
  var site = cfg_('SITE_URL');
  var bodies = {
    enquiry: '<p>We’ve got your note — thank you. A real person at ' + esc_(cfg_('STUDIO_NAME')) + ' will read it and reply <b>' + esc_(cfg_('REPLY_PROMISE')) + '</b>, usually with a couple of questions and a time for a free demo call.</p><p>Here’s a copy of what you sent:</p>' + table_(d, SUMMARY_KEYS),
    plan: '<p>Here’s the project brief you put together on our site:</p>' + table_(d, [['Brief', 'plan'], ['Services', 'services'], ['Selections', 'message']]) + '<p><b>Next step: a free demo call.</b> We show you work that fits, talk through your goals and then send a written proposal. Reply with two times that suit you, or <a href="' + site + 'contact/" style="color:#D9573B">book it here</a>.</p>',
    audit: '<p>Your free website review is in the queue. We’ll look at <b>' + esc_(d.url || 'your site') + '</b> ourselves and send a short video walkthrough — what works, what’s costing you enquiries and three fixes in priority order — within two working days.</p>',
    newsletter: '<p>You’re on the list for the ' + esc_(cfg_('STUDIO_NAME')) + ' journal: practical notes on websites, brands and growth. One email when there’s something worth reading. Unsubscribe any time by replying “stop”.</p>',
  };
  var html = shell_(
    '<h1 style="font-weight:400;font-size:28px;margin:0 0 14px">Thank you, ' + first + '.</h1>' +
    '<div style="font:15px/1.6 Arial,sans-serif">' + (bodies[d.form_type] || bodies.enquiry) +
    '<p style="color:#6e695c;font-size:13px;margin-top:22px">Reference: ' + esc_(id) + ' · Reply to this email any time — it comes straight to us.</p></div>'
  );
  MailApp.sendEmail({
    to: d.email,
    subject: d.form_type === 'plan' ? 'Your project brief — ' + cfg_('STUDIO_NAME') : 'We’ve got your message — ' + cfg_('STUDIO_NAME'),
    htmlBody: html,
    body: 'Thank you, ' + (d.name || '') + '. We reply ' + cfg_('REPLY_PROMISE') + '. Reference: ' + id,
    replyTo: cfg_('OWNER_EMAIL'),
    name: cfg_('STUDIO_NAME'),
  });
}

/* ───────── scheduled jobs ───────── */
function rows_() {
  var sh = sheet_('Leads');
  var v = sh.getDataRange().getValues();
  var head = v.shift() || [];
  return v.map(function (r, i) { var o = { _row: i + 2 }; head.forEach(function (h, j) { o[h] = r[j]; }); return o; });
}

function ageHours_(o) {
  var t = o['Received (IST)'];
  var d = t instanceof Date ? t : new Date(String(t).replace(' ', 'T') + ':00+05:30');
  return (Date.now() - d.getTime()) / 36e5;
}

function dailyDigest() {
  var all = rows_();
  var fresh = all.filter(function (o) { return ageHours_(o) <= 24; });
  var waiting = all.filter(function (o) { return o.Status === 'New' && ageHours_(o) > 24; });
  if (!fresh.length && !waiting.length) return;
  var li = function (o) { return '<li>' + esc_(o.Tier) + ' · <b>' + esc_(o.Name) + '</b> — ' + esc_(o.Services || o.Type) + ' (' + esc_(o['Start with'] || 'no preference') + ') · ' + esc_(o.ID) + '</li>'; };
  MailApp.sendEmail({
    to: cfg_('OWNER_EMAIL'),
    subject: '[' + cfg_('STUDIO_NAME') + '] Daily digest: ' + fresh.length + ' new, ' + waiting.length + ' waiting for a reply',
    htmlBody: shell_('<h1 style="font-weight:400">Good morning ☕</h1><div style="font:15px/1.6 Arial,sans-serif"><p><b>Last 24 hours:</b></p><ul>' + (fresh.map(li).join('') || '<li>No new leads.</li>') + '</ul><p><b>Still waiting for a reply (over 24h):</b></p><ul>' + (waiting.map(li).join('') || '<li>Nobody. Inbox zero!</li>') + '</ul><p><a href="' + book_().getUrl() + '" style="color:#D9573B">Open the CRM sheet</a></p></div>'),
  });
}

function followUps() {
  var waiting = rows_().filter(function (o) { return o.Status === 'New' && ageHours_(o) > 20 && ageHours_(o) < 72 && o.Tier !== 'Cool'; });
  if (!waiting.length) return;
  MailApp.sendEmail({
    to: cfg_('OWNER_EMAIL'),
    subject: '[' + cfg_('STUDIO_NAME') + '] Reminder: ' + waiting.length + ' lead(s) waiting — the promise is ' + cfg_('REPLY_PROMISE'),
    htmlBody: shell_('<div style="font:15px/1.6 Arial,sans-serif"><p>Gentle nudge — these people are waiting:</p><ul>' + waiting.map(function (o) { return '<li><b>' + esc_(o.Name) + '</b> &lt;' + esc_(o.Email) + '&gt; · ' + esc_(o.Tier) + ' · ' + esc_(o.ID) + '</li>'; }).join('') + '</ul><p>Set Status to “Replied” in the sheet once done.</p></div>'),
  });
}

/* ───────── dashboard ───────── */
function dashboard_() {
  var all = rows_();
  var count = function (f) { return all.filter(f).length; };
  var week = count(function (o) { return ageHours_(o) <= 168; });
  var by = function (key) {
    var m = {};
    all.forEach(function (o) { String(o[key] || '—').split(', ').forEach(function (k) { m[k] = (m[k] || 0) + 1; }); });
    return Object.keys(m).sort(function (a, b) { return m[b] - m[a]; }).slice(0, 8).map(function (k) { return '<tr><td>' + esc_(k) + '</td><td>' + m[k] + '</td></tr>'; }).join('');
  };
  var latest = all.slice(-15).reverse().map(function (o) { return '<tr><td>' + esc_(o['Received (IST)']) + '</td><td>' + esc_(o.Tier) + '</td><td>' + esc_(o.Name) + '</td><td>' + esc_(o.Services || o.Type) + '</td><td>' + esc_(o.Status) + '</td></tr>'; }).join('');
  var kpi = function (n, l) { return '<div class="k"><b>' + n + '</b><span>' + l + '</span></div>'; };
  var html = '<style>body{font:15px system-ui;background:#F1EBDD;color:#191A17;margin:0;padding:24px}h1{font:400 34px Georgia,serif;margin:0 0 18px}.ks{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:20px}.k{background:#FBF8F0;padding:16px;border:1px solid #d8cfbb}.k b{display:block;font:400 34px Georgia,serif}.k span{font:12px monospace;text-transform:uppercase;color:#6e695c}table{width:100%;border-collapse:collapse;background:#FBF8F0;margin-bottom:20px}td{padding:8px;border-bottom:1px solid #e6dcc7}.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px}h2{font:12px monospace;text-transform:uppercase;letter-spacing:.1em;color:#D9573B}</style>' +
    '<h1>' + esc_(cfg_('STUDIO_NAME')) + ' · leads</h1><div class="ks">' + kpi(all.length, 'all leads') + kpi(week, 'this week') + kpi(count(function (o) { return o.Tier === 'Hot'; }), 'hot') + kpi(count(function (o) { return o.Status === 'New'; }), 'waiting') + kpi(count(function (o) { return o.Status === 'Won'; }), 'won') + '</div>' +
    '<div class="g"><div><h2>By service</h2><table>' + by('Services') + '</table></div><div><h2>By source</h2><table>' + by('UTM source') + '</table></div><div><h2>How they want to start</h2><table>' + by('Start with') + '</table></div></div>' +
    '<h2>Latest</h2><table>' + latest + '</table><p><a href="' + book_().getUrl() + '">Open the sheet →</a></p>';
  return HtmlService.createHtmlOutput(html).setTitle(cfg_('STUDIO_NAME') + ' leads').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* ───────── one-time setup (run from the editor) ───────── */
function setup() {
  var props = PropertiesService.getScriptProperties();
  var ss = book_();
  if (!props.getProperty('DASHBOARD_KEY')) props.setProperty('DASHBOARD_KEY', Utilities.getUuid().replace(/-/g, '').slice(0, 20));
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('dailyDigest').timeBased().atHour(9).everyDays(1).inTimezone(cfg_('TZ')).create();
  ScriptApp.newTrigger('followUps').timeBased().atHour(18).everyDays(1).inTimezone(cfg_('TZ')).create();
  console.log('✅ Leads sheet: ' + ss.getUrl());
  console.log('🔑 Dashboard: <your web-app URL>?view=dashboard&key=' + props.getProperty('DASHBOARD_KEY'));
  return ss.getUrl();
}

/** Run from the editor to send yourself a test lead (checks sheet + both emails). */
function sendTestLead() {
  return handle_({ form_type: 'enquiry', name: 'Test Lead', email: cfg_('OWNER_EMAIL'), message: 'This is a test enquiry from setup. Safe to delete.', services: 'Websites', start_with: 'Live demo call', timeline: 'Within a month', _elapsed_ms: '60000' });
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
