/**
 * ラフニ（LaughNeed）公式サイト 公開用データ取得 API（読み取り専用）
 *
 * 運用方法：
 * 1. Google スプレッドシートに「INFO」「EVENT」シートを作成する
 * 2. スプレッドシートの「拡張機能」→「Apps Script」にこのコードを貼り付ける
 * 3. （任意）スタンドアロン運用する場合は、スクリプトプロパティに
 *    SPREADSHEET_ID を設定する（シートに紐づけた場合は設定不要）
 * 4. 「デプロイ」→「新しいデプロイ」→ 種類：「ウェブアプリ」
 *    - 次のユーザーとして実行：自分
 *    - アクセスできるユーザー：全員
 * 5. 発行されたウェブアプリ URL を Netlify の環境変数 VITE_ACTIVITY_API_URL
 *    または src/data/siteConfig.json の activityApi.endpoint に設定する
 *
 * 安全性：
 * - スプレッドシート本体は非公開（編集者のみアクセス可）のまま運用可能
 * - status 列が「公開」の行のみ返却し、下書き等は一切返さない
 * - 書き込み処理は持たず、doGet のみの読み取り専用 API
 */

var TIMEZONE = 'Asia/Tokyo';
var PUBLIC_STATUS = '公開';

/**
 * シート定義（将来的に DISCOGRAPHY / MEMBER / NOTE を追加しやすい構成）
 */
var SHEET_CONFIG = {
  INFO: {
    sheetName: 'INFO',
    columns: ['id', 'date', 'category', 'title', 'content', 'url', 'status', 'sortOrder'],
  },
  EVENT: {
    sheetName: 'EVENT',
    columns: ['id', 'eventDate', 'title', 'venue', 'space', 'description', 'url', 'status', 'sortOrder'],
  },
};

function doGet(e) {
  try {
    var type = (e && e.parameter && e.parameter.type ? String(e.parameter.type) : 'all').toLowerCase();
    var spreadsheet = getTargetSpreadsheet_();

    var response = {
      ok: true,
      updatedAt: new Date().toISOString(),
    };

    if (type === 'all' || type === 'info') {
      response.info = readPublicInfoRows_(spreadsheet);
    }

    if (type === 'all' || type === 'event') {
      response.events = readPublicEventRows_(spreadsheet);
    }

    return createJsonOutput_(response);
  } catch (error) {
    return createJsonOutput_({
      ok: false,
      error: error && error.message ? String(error.message) : 'データの取得に失敗しました。',
      info: [],
      events: [],
    });
  }
}

function getTargetSpreadsheet_() {
  var props = PropertiesService.getScriptProperties();
  var spreadsheetId = props.getProperty('SPREADSHEET_ID');
  if (spreadsheetId && spreadsheetId.trim()) {
    return SpreadsheetApp.openById(spreadsheetId.trim());
  }
  return SpreadsheetApp.getActiveSpreadsheet();
}

function readPublicSheetRows_(spreadsheet, sheetName) {
  var sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) {
    return [];
  }

  var values = sheet.getDataRange().getValues();
  if (!values || values.length < 2) {
    return [];
  }

  var headers = values[0].map(function (cell) {
    return String(cell || '').trim();
  });

  var rows = [];
  for (var r = 1; r < values.length; r++) {
    var rowValues = values[r];
    var obj = {};
    var hasAnyValue = false;

    for (var c = 0; c < headers.length; c++) {
      var key = headers[c];
      if (!key) continue;
      var value = rowValues[c];
      if (value !== '' && value !== null && value !== undefined) {
        hasAnyValue = true;
      }
      obj[key] = value;
    }

    if (!hasAnyValue) continue;

    // 公開状態が「公開」のデータのみ返却
    var status = String(obj.status || '').trim();
    if (status !== PUBLIC_STATUS) {
      continue;
    }

    rows.push(obj);
  }

  return rows;
}

function readPublicInfoRows_(spreadsheet) {
  var rows = readPublicSheetRows_(spreadsheet, SHEET_CONFIG.INFO.sheetName);
  return rows
    .map(function (row, idx) {
      var date = normalizeDate_(row.date);
      var title = cleanString_(row.title);
      if (!date || !title) return null;

      return {
        id: cleanString_(row.id) || 'info-' + date + '-' + (idx + 1),
        date: date,
        category: cleanString_(row.category) || 'INFO',
        title: title,
        content: cleanString_(row.content),
        url: sanitizeUrl_(row.url),
        status: PUBLIC_STATUS,
        sortOrder: normalizeNumber_(row.sortOrder),
      };
    })
    .filter(function (item) {
      return item !== null;
    });
}

function readPublicEventRows_(spreadsheet) {
  var rows = readPublicSheetRows_(spreadsheet, SHEET_CONFIG.EVENT.sheetName);
  return rows
    .map(function (row, idx) {
      var eventDate = normalizeDate_(row.eventDate);
      var title = cleanString_(row.title);
      if (!eventDate || !title) return null;

      return {
        id: cleanString_(row.id) || 'event-' + eventDate + '-' + (idx + 1),
        eventDate: eventDate,
        title: title,
        venue: cleanString_(row.venue),
        space: cleanString_(row.space),
        description: cleanString_(row.description),
        url: sanitizeUrl_(row.url),
        status: PUBLIC_STATUS,
        sortOrder: normalizeNumber_(row.sortOrder),
      };
    })
    .filter(function (item) {
      return item !== null;
    });
}

function normalizeDate_(value) {
  if (!value) return '';
  if (Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, TIMEZONE, 'yyyy-MM-dd');
  }
  var text = String(value).trim().replace(/\//g, '-').replace(/\./g, '-');
  var match = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (!match) return '';
  var y = match[1];
  var m = ('0' + match[2]).slice(-2);
  var d = ('0' + match[3]).slice(-2);
  return y + '-' + m + '-' + d;
}

function normalizeNumber_(value) {
  if (value === '' || value === null || value === undefined) return null;
  var num = Number(value);
  return isFinite(num) ? num : null;
}

function cleanString_(value) {
  if (value === null || value === undefined) return '';
  return String(value).trim();
}

function sanitizeUrl_(value) {
  var text = cleanString_(value);
  if (!text) return '';
  if (/^https?:\/\//i.test(text)) {
    return text;
  }
  return '';
}

function createJsonOutput_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
