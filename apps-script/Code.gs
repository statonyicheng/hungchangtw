/**
 * 弘昌官網（hungchangtw.com）線上諮詢表單後端
 * 綁定試算表：弘昌官網線上諮詢紀錄
 *
 * 每筆諮詢：1) 寫一列到「諮詢紀錄」 2) 用部署者的帳號寄通知信
 *
 * 收件人不寫在程式裡（這份程式放在公開的 repo），設在「專案設定 → 指令碼屬性」：
 *   LIVE_RECIPIENTS  正式收件人，用逗號分隔
 *   TEST_RECIPIENTS  測試收件人
 *
 * 防濫用：隱藏欄位、填寫時間、重複送出、每小時與每天的寄信上限。
 * 除了隱藏欄位與重複送出，其他情況都會留下紀錄（每小時最多 60 筆）。
 *
 * 改完後要「部署 → 管理部署作業 → 編輯 → 版本：新版本 → 部署」才會生效（網址不變）。
 */
const TEST_MODE = false; // true = 只寄測試收件人、只寫「測試紀錄」分頁
const SHEET_NAME = '諮詢紀錄';
const TEST_SHEET_NAME = '測試紀錄';
const HEADERS = ['時間', '姓名', '電話', 'Email', '國籍', '諮詢內容', '來源頁面', '寄信狀態'];
const MAX_LEN = 2000;
const MIN_FILL_MS = 3000; // 開啟網頁不到 3 秒就送出，視為機器人：記錄但不寄信
const DUP_SECONDS = 600; // 同樣的內容 10 分鐘內只算一次
const MAIL_PER_HOUR = 10; // 超過寄信上限：記錄但不寄信
const MAIL_PER_DAY = 30;
const ROWS_PER_HOUR = 60; // 超過就暫停收件，網頁會請客人直接來電

function doPost(e) {
  try {
    return json_(handle_(parse_(e), TEST_MODE));
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doGet() {
  return json_({ ok: true, service: 'hungchang-form', testMode: TEST_MODE, version: '2026-12-23' });
}

function handle_(data, test) {
  if (data._honey) return { ok: true }; // 機器人填了隱藏欄位
  const name = clean_(data.name);
  const phone = clean_(data.phone);
  if (!name || !phone) return { ok: false, error: 'missing name or phone' };

  const now = new Date();
  const row = {
    time: Utilities.formatDate(now, 'Asia/Taipei', 'yyyy-MM-dd HH:mm:ss'),
    name: name,
    phone: phone,
    email: clean_(data.email),
    country: clean_(data.country),
    message: clean_(data.message),
    page: clean_(data.page),
  };

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const cache = CacheService.getScriptCache();
    const ns = test ? 'test:' : '';
    const hour = Utilities.formatDate(now, 'Asia/Taipei', 'yyyyMMddHH');
    const rowsKey = ns + 'rows:' + hour;
    const mailKey = ns + 'mail:' + hour;
    const dupKey = ns + 'dup:' + digest_([row.phone.replace(/\D/g, '') || row.phone, row.name, row.email, row.country, row.message].join('|'));

    if (cache.get(dupKey)) return { ok: true, duplicate: true };
    const rows = Number(cache.get(rowsKey) || 0);
    if (rows >= ROWS_PER_HOUR) return { ok: false, error: 'busy' };

    const mails = Number(cache.get(mailKey) || 0);
    const today = mailsToday_(ns, hour.slice(0, 8));
    let status;
    if (!(Number(data._t) >= MIN_FILL_MS)) {
      status = '未寄信：填寫時間過短，疑似機器人';
    } else if (mails >= MAIL_PER_HOUR || today >= MAIL_PER_DAY) {
      status = '未寄信：超過寄信上限（每小時 ' + MAIL_PER_HOUR + ' 封、每天 ' + MAIL_PER_DAY + ' 封）';
    } else {
      try {
        const to = recipients_(test);
        // 先計數再寄信：就算寄信失敗，也不會無限重試
        cache.put(mailKey, String(mails + 1), 3700);
        PropertiesService.getScriptProperties().setProperty(ns + 'mailday', hour.slice(0, 8) + ':' + (today + 1));
        sendMail_(row, to, test, mails + 1 >= MAIL_PER_HOUR || today + 1 >= MAIL_PER_DAY);
        status = (test ? '已寄（測試）' : '已寄') + '：' + to.join(', ');
      } catch (err) {
        status = '寄信失敗：' + err;
      }
    }

    sheet_(test).appendRow([row.time, row.name, row.phone, row.email, row.country, row.message, row.page, status].map(safeCell_));
    cache.put(rowsKey, String(rows + 1), 3700);
    cache.put(dupKey, '1', DUP_SECONDS);
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

function mailsToday_(ns, day) {
  const v = (PropertiesService.getScriptProperties().getProperty(ns + 'mailday') || '').split(':');
  return v[0] === day ? Number(v[1]) || 0 : 0;
}

function recipients_(test) {
  const key = test ? 'TEST_RECIPIENTS' : 'LIVE_RECIPIENTS';
  const list = (PropertiesService.getScriptProperties().getProperty(key) || '')
    .split(/[,;\s]+/)
    .filter(function (s) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s); });
  if (!list.length) throw new Error('指令碼屬性 ' + key + ' 未設定');
  return list;
}

function sheet_(test) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!test) return ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  const found = ss.getSheetByName(TEST_SHEET_NAME);
  if (found) return found;
  const made = ss.insertSheet(TEST_SHEET_NAME, ss.getSheets().length); // 放在最後，不影響正式分頁
  made.appendRow(HEADERS);
  return made;
}

function sendMail_(r, to, test, last) {
  const rows = [
    ['時間', r.time], ['姓名', r.name], ['電話', r.phone], ['Email', r.email || '（未填）'],
    ['國籍', r.country || '（未選）'], ['諮詢內容', r.message || '（未填）'], ['來源頁面', r.page],
  ];
  const html =
    '<div style="font-family:Arial,\'Microsoft JhengHei\',sans-serif;font-size:14px">' +
    '<p style="color:#10285a;font-size:16px;font-weight:bold">弘昌官網收到一筆線上諮詢</p>' +
    '<table cellpadding="8" style="border-collapse:collapse;border:1px solid #dde3ee">' +
    rows.map(function (kv) {
      return '<tr><th align="left" style="background:#f4f6fb;border:1px solid #dde3ee;white-space:nowrap">' + esc_(kv[0]) +
        '</th><td style="border:1px solid #dde3ee;white-space:pre-wrap">' + esc_(kv[1]) + '</td></tr>';
    }).join('') +
    '</table>' +
    (last ? '<p style="color:#a12a2a">短時間內諮詢較多，已達寄信上限。接下來的諮詢暫時不會寄信，請直接查看試算表。</p>' : '') +
    '<p style="color:#888;font-size:12px">本信由 hungchangtw.com 表單自動寄出' + (test ? '（測試模式）' : '') + '，紀錄已寫入「弘昌官網線上諮詢紀錄」試算表。</p></div>';
  const text = rows.map(function (kv) { return kv[0] + '：' + kv[1]; }).join('\n');
  const opts = { name: '弘昌官網表單', htmlBody: html };
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(r.email)) opts.replyTo = r.email;
  MailApp.sendEmail(to.join(','), (test ? '【測試】' : '') + '弘昌官網線上諮詢：' + r.name, text, opts);
}

function parse_(e) {
  if (e && e.postData && e.postData.contents) {
    try { return JSON.parse(e.postData.contents) || {}; } catch (_) {}
  }
  return (e && e.parameter) || {};
}

function clean_(v) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, MAX_LEN);
}

// 一律存成文字：防公式注入，也保留電話開頭的 0
function safeCell_(v) {
  return /^[=+\-@\d]/.test(v) ? "'" + v : v;
}

function esc_(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function digest_(s) {
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8));
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** 在編輯器執行：檢查設定，不寄信、不寫入。 */
function checkConfig() {
  console.log('正式收件人 ' + recipients_(false).length + ' 位，測試收件人 ' + recipients_(true).length +
    ' 位，正式分頁「' + sheet_(false).getName() + '」，今天還能寄給 ' + MailApp.getRemainingDailyQuota() + ' 位收件人');
}

/** 在編輯器執行：走完整流程，只寄測試收件人、只寫「測試紀錄」分頁，次數與正式分開計算。 */
function selfTest() {
  const id = Utilities.formatDate(new Date(), 'Asia/Taipei', 'HH:mm:ss');
  const base = { name: '測試 ' + id, phone: '0900000000', country: '越南 Việt Nam', message: '表單自我測試', page: 'editor', _t: 5000 };
  const run = function (extra) { return JSON.stringify(handle_(Object.assign({}, base, extra), true)); };
  console.log([
    '正常送出 ' + run({}),
    '重複送出 ' + run({}),
    '隱藏欄位 ' + run({ _honey: 'x' }),
    '填寫過快 ' + run({ message: '填寫過快', _t: 500 }),
    '缺少電話 ' + run({ phone: '' }),
  ].join('\n'));
}
