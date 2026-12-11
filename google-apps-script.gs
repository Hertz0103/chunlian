/**
 * 春聯許願池 → Google 試算表
 *
 * 設定方式：
 * 1. 新建一個 Google 試算表
 * 2. 上方選單「擴充功能 → Apps Script」
 * 3. 把這整份程式碼貼上（取代原本的內容），按儲存 💾
 * 4. 右上角「部署 → 新增部署作業」
 *    - 齒輪選「網頁應用程式」
 *    - 執行身分：我
 *    - 誰可以存取：所有人
 * 5. 按「部署」並授權，複製「網頁應用程式網址」（結尾是 /exec）
 * 6. 把網址貼到 content.js 最上面的 sheetUrl 引號裡
 *
 * 欄位會依照網站上的題目自動產生；之後在 content.js 新增題目，
 * 試算表也會自動多一欄，不用改這裡。
 */

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    const data = JSON.parse(e.postData.contents);
    const fields = data.fields || [];

    // 讀取或建立標題列
    let headers = sheet.getLastRow() > 0
      ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String)
      : [];
    if (headers.length === 0) headers = ['填寫時間'];
    fields.forEach(f => { if (headers.indexOf(f.label) === -1) headers.push(f.label); });
    sheet.getRange(1, 1, 1, headers.length).setValues([headers])
      .setFontWeight('bold').setBackground('#f4cccc');
    sheet.setFrozenRows(1);

    // 寫入一列
    const clean = v => String(v || '').slice(0, 1000).replace(/^[=+\-@]/, "'$&"); // 避免被當成公式
    const row = headers.map(h => {
      if (h === '填寫時間') return new Date();
      const f = fields.find(x => x.label === h);
      return f ? clean(f.value) : '';
    });
    sheet.appendRow(row);

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('春聯許願池接收中 ✿');
}
