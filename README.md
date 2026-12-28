# ラフニ（LaughNeed）公式Webサイト

音楽サークル「ラフニ」の公式サイトです。  
活動理念：**「浸れるひとときを、求める人たちへ」**

- 技術構成：React / TypeScript / Vite / CSS / React Router
- 公開先：Netlify（SPAリダイレクト設定済み）
- コンテンツ管理：Google スプレッドシート + Google Apps Script（ACTIVITY: INFO / EVENT）、および `src/data/*.json`

## サイト構成

- **TOP**（`/`）：メインビジュアル、活動理念、最新作品、最新 ACTIVITY、MEMBER・ラフニノオト導線、公式X
- **DISCOGRAPHY**（`/discography`, `/discography/:slug`）：作品一覧・固有URLの詳細ページ
- **ACTIVITY**（`/activity`, `/activity/:id`）：INFO と EVENT を統合した活動情報一覧・詳細（カテゴリー絞り込み対応）
- **MEMBER**（`/member`）：カードクリックで同ページ内にプロフィール詳細・SNS・紹介動画が展開
- **ラフニノオト**（`/note`）：note 記事・活動レポートのご案内
- **CONTACT / SNS**（`/contact`）：公式X・SNS・ショップ・連絡先のご案内
- ※独立した GOODS ページは廃止し、`siteConfig.json` の `boothUrl` 設定時にヘッダー・フッター・CONTACT へ BOOTH 外部リンクを表示します。

## ローカル開発

```bash
npm install
npm run dev
```

型チェック・ビルド：

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Google スプレッドシート連携（ACTIVITY：INFO / EVENT）

メンバーが GitHub や Netlify を操作せず、スプレッドシートを編集するだけでサイト上の **ACTIVITY（INFO / EVENT）** が更新される構成です。

### 方式の比較と選定理由

- **採用：Google Apps Script（Webアプリ・読み取り専用JSON API）**
  - スプレッドシート本体を非公開のまま運用でき、`status` が「公開」の行だけ返却するため安全。
  - フロント側に認証情報や編集権限を一切露出しない。
  - 将来的に `DISCOGRAPHY` / `MEMBER` / `ラフニノオト` シートも同じ仕組みで拡張可能。
- 不採用：CSV Web公開（下書き行まで公開されてしまう）／Sheets API 直接利用（APIキー露出と設定の煩雑さ）

### 1. スプレッドシートの作成

Google スプレッドシートを新規作成（**非公開・編集者のみ共有**）し、以下の2つのシートを作成してください。

#### シート名：`INFO`（1行目のヘッダー）

| id | date | category | title | content | url | status | sortOrder |
| --- | --- | --- | --- | --- | --- | --- | --- |
| info-2026-001 | 2026-12-27 | NEWS | タイトル例 | 本文（改行可） | https://... | 公開 | 1 |

- `category` 例：`INFO` / `NEWS` / `REPORT`（任意文字列もそのままフィルター化されます）
- `date`：`YYYY-MM-DD` 形式
- `url`：任意（空欄の場合はリンク非表示）
- `status`：`公開` と入力された行のみサイトに表示されます（`下書き` や空欄は非表示）
- `sortOrder`：数値が小さい順に表示（空欄または同値は日付の新しい順）

#### シート名：`EVENT`（1行目のヘッダー）

| id | eventDate | title | venue | space | description | url | status | sortOrder |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| event-2027-001 | 2027-04-25 | イベント名 | 会場名 | スペース番号 | 参加内容 | https://... | 公開 | 1 |

- `eventDate`：`YYYY-MM-DD` 形式（当日以降なら「開催予定」、過去日なら「終了」と自動表示）
- `EVENT` シートの行は ACTIVITY 上で自動的にカテゴリー `EVENT` として表示されます。

### 2. Google Apps Script（API）のデプロイ

1. スプレッドシート上部メニュー **「拡張機能」→「Apps Script」** を開きます。
2. [gas/Code.gs](gas/Code.gs) の内容をエディタに貼り付けて保存します。
   - スプレッドシートに紐づけて作成した場合、ID の設定は不要です。
   - 別プロジェクトとして作成する場合は、「プロジェクトの設定」→「スクリプトプロパティ」に `SPREADSHEET_ID` を追加してください。
3. 右上 **「デプロイ」→「新しいデプロイ」** をクリックします。
4. 種類の選択で **「ウェブアプリ」** を選び、以下のように設定します。
   - **次のユーザーとして実行**：`自分`
   - **アクセスできるユーザー**：`全員`
5. 発行された **ウェブアプリ URL**（`https://script.google.com/macros/s/.../exec`）をコピーします。
   - ※GAS のコードを修正した後は「デプロイを管理」→「新バージョン」で再デプロイしてください。

### 3. Webサイト側への URL 設定

- **推奨（Netlify）**：Netlify の **Site settings → Environment variables** に以下を追加して再デプロイします。
  - Key: `VITE_ACTIVITY_API_URL`
  - Value: 発行したウェブアプリ URL
- **ローカル開発**：[.env.example](.env.example) を `.env.local` にコピーして `VITE_ACTIVITY_API_URL` を設定します。
- もしくは `src/data/siteConfig.json` の `activityApi.endpoint` に設定することも可能です（環境変数が優先されます）。

### 4. キャッシュとエラー時の挙動

- ブラウザ側（メモリ + `sessionStorage`）でデフォルト **5分間** キャッシュします（`siteConfig.json` の `activityApi.cacheTtlMinutes` で変更可）。
- API URL 未設定時は `src/data/info.json` / `src/data/events.json` の内容を表示します。
- API 取得に失敗した場合もサイト全体は落ちず、控えめなエラー案内と「再試行」ボタンを表示します（ローカルデータがある場合はフォールバック表示します）。

### 5. 今後の拡張（DISCOGRAPHY / MEMBER / ラフニノオト）

運用が安定したら、`gas/Code.gs` の `SHEET_CONFIG` と `readPublicSheetRows_` ヘルパーを流用し、同じ形式で `DISCOGRAPHY`・`MEMBER`・`NOTE` シートを追加して段階的に移行できます。

---

## JSON データの編集・画像の差し替え方法

### `src/data/siteConfig.json`
- `logo.image`：`public/images/logo/` に配置した画像パス（例：`/images/logo/logo.png`）
- `keyvisual.image`：`public/images/keyvisual/` に配置した画像パス（例：`/images/keyvisual/Key_3.0.png`）
- `boothUrl`：BOOTH ショップ URL（設定するとヘッダー・フッター・CONTACT に外部リンクが表示）
- `socialLinks`：X / YouTube / Instagram / note などの配列（URLやラベルに応じてSVGアイコンを自動選択）
- `contact.email`：メールアドレス（空欄時は非表示）

### `src/data/releases.json`
- `number`：作品ナンバリング（例：`"4th"`, `"3rd"`, `"1st EP"`）
- `booth`：BOOTH 購入URL（未登録時は非表示）
- `artworkDownloadUrl`：アートワークのダウンロードURL（未登録時は非表示）
- `artworkDownloadLabel`：ダウンロードボタン表記（任意）
- TOPの「最新作品」は `releaseDate` が最新の1作品を自動表示します。

### `src/data/members.json`
- `videoUrl`：メンバー紹介動画 URL（未登録時は非表示。YouTube URL は展開パネル内で自動埋め込み＋外部リンク表示）
- `videoLabel`：動画リンク表記（任意）
- `sortOrder`：表示順（昇順）

### ファビコンの差し替え
- SVG の場合：`public/favicon.svg` を上書き差し替え
- ICO / PNG の場合：`public/` に配置し、`index.html` の `<link rel="icon" ...>` を変更

### 配色の変更
- `src/styles/variables.css` の `:root` にある CSS 変数を変更するだけでサイト全体へ反映されます。

## GitHub / Netlify 公開

1. GitHub リポジトリへ push
2. Netlify でリポジトリを接続（Build command: `npm run build` / Publish directory: `dist`）
3. 必要に応じて環境変数 `VITE_ACTIVITY_API_URL` を設定
