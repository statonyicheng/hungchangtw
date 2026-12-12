/**
 * 弘昌官網（hungchangtw.com）線上諮詢表單後端
 * 綁定試算表：弘昌官網線上諮詢紀錄（yicheng.zeng@staton.com.tw 的雲端硬碟）
 *
 * 每筆諮詢：1) 寫一列到「工作表1」 2) 用部署者的 Gmail 寄通知信
 *
 * TEST_MODE = true  → 只寄 yicheng.zeng@staton.com.tw（測試期間）
 * TEST_MODE = false → 寄給三個正式收件人
 * 改完後要「部署 → 管理部署作業 → 編輯 → 版本：新版本 → 部署」才會生效（網址不變）。
 */
const TEST_MODE = false;
const TEST_RECIPIENTS = ['yicheng.zeng@staton.com.tw'];
const LIVE_RECIPIENTS = ['dixonyeh@gmail.com', 'yicheng.zeng@staton.com.tw', 'dixon@hanqiaotw.com'];
const SHEET_NAME = ''; // 空白 = 第一個工作表
const MAX_LEN = 2000;

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const data = parse_(e);
    if (data._honey) return json_({ ok: true }); // 機器人
    const name = clean_(data.name);
    const phone = clean_(data.phone);
    if (!name || !phone) return json_({ ok: false, error: 'missing name or phone' });

    const row = {
      time: Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy-MM-dd HH:mm:ss'),
      name: name,
      phone: phone,
      email: clean_(data.email),
      country: clean_(data.country),
      message: clean_(data.message),
      page: clean_(data.page),
    };

    let mailStatus = '';
    try {
      sendMail_(row);
      mailStatus = (TEST_MODE ? '已寄（測試）' : '已寄') + '：' + recipients_().join(', ');
    } catch (err) {
      mailStatus = '寄信失敗：' + err;
    }

    lock.waitLock(10000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = SHEET_NAME ? ss.getSheetByName(SHEET_NAME) : ss.getSheets()[0];
    sh.appendRow([row.time, row.name, row.phone, row.email, row.country, row.message, row.page, mailStatus].map(safeCell_));

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function doGet() {
  return json_({ ok: true, service: 'hungchang-form', testMode: TEST_MODE });
}

function recipients_() {
  return TEST_MODE ? TEST_RECIPIENTS : LIVE_RECIPIENTS;
}

function sendMail_(r) {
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
    '<p style="color:#888;font-size:12px">本信由 hungchangtw.com 表單自動寄出' + (TEST_MODE ? '（測試模式）' : '') + '，紀錄已寫入「弘昌官網線上諮詢紀錄」試算表。</p></div>';
  const text = rows.map(function (kv) { return kv[0] + '：' + kv[1]; }).join('\n');
  const opts = { name: '弘昌官網表單', htmlBody: html };
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(r.email)) opts.replyTo = r.email;
  MailApp.sendEmail(recipients_().join(','), (TEST_MODE ? '【測試】' : '') + '弘昌官網線上諮詢：' + r.name, text, opts);
}

function parse_(e) {
  if (e && e.postData && e.postData.contents) {
    try { return JSON.parse(e.postData.contents); } catch (_) {}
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

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** 在編輯器裡手動執行一次，確認授權與寄信（只寄測試收件人）。 */
function testSend() {
  doPost({ postData: { contents: JSON.stringify({ name: '測試', phone: '0900000000', country: '越南 Việt Nam', message: 'Apps Script 編輯器測試', page: 'editor' }) } });
}
