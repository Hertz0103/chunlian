/**
 * 春聯表單 → Google 試算表
 *
 * 設定方式：
 * 1. 新建一個 Google 試算表
 * 2. 上方選單「擴充功能 → Apps Script」
 * 3. 把這整份程式碼貼上（取代原本的內容），按儲存
 * 4. 右上角「部署 → 新增部署作業」
 *    - 類型：網頁應用程式
 *    - 執行身分：我
 *    - 誰可以存取：所有人
 * 5. 按部署、授權，複製拿到的「網頁應用程式網址」（結尾是 /exec）
 * 6. 把網址交給 Claude，或貼到 index.html 的 SHEET_URL
 */

const HEADERS = ['填寫時間', '名字', '需要春聯', '對聯', '斗方', '客製字句', '聯絡方式', '方便時間', '想說的話'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#f4cccc');
      sheet.setFrozenRows(1);
    }
    const d = JSON.parse(e.postData.contents);
    const clean = v => String(v || '').slice(0, 500).replace(/^[=+\-@]/, "'$&"); // 防止被當成公式
    sheet.appendRow([
      new Date(),
      clean(d.name), clean(d.need), clean(d.couplet), clean(d.doufang),
      clean(d.custom), clean(d.contact), clean(d.pickup), clean(d.message)
    ]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('春聯表單接收中 ✿');
}
