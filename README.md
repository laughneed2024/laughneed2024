# ラフニ（LaughNeed）公式Webサイト

音楽サークル「ラフニ」の公式サイトです。  
活動理念：**「浸れるひとときを、求める人たちへ」**

- 技術構成：React / TypeScript / Vite / CSS / React Router
- コンテンツ管理：`src/data/*.json`
- 公開先：Netlify（SPAリダイレクト設定済み）

## ローカル開発

```bash
npm install
npm run dev
```

ビルドと型チェック：

```bash
npm run typecheck
npm run build
npm run preview
```

## データの追加・更新方法

各データは `src/data/` 配下の JSON ファイルを編集するだけで反映されます。  
未登録の項目は自動的に非表示となり、架空のコンテンツは表示されません。

### 1. サイト基本設定（`src/data/siteConfig.json`）

ロゴ画像・キービジュアル・公式X・お問い合わせ先（メールやその他リンク）を設定します。

- ロゴ画像を差し替える場合：`public/images/logo/` に画像を配置し、`logo.image` に `/images/logo/ファイル名` を設定
- キービジュアル画像を差し替える場合：`public/images/keyvisual/` に画像を配置し、`keyvisual.image` に `/images/keyvisual/ファイル名` を設定
- メールアドレスを追加する場合：`contact.email` に記入

### 2. 作品（`src/data/releases.json`）

TOPページの「最新作品」は、発売日（`releaseDate`）が最も新しい1作品が自動で表示されます（同日の場合は `sortOrder` が小さい順）。  
各作品は `/discography/<slug>` の固有URLを持ちます。

```json
[
  {
    "slug": "example-ep",
    "title": "作品タイトル",
    "releaseDate": "2026-10-25",
    "event": "頒布イベント名",
    "jacket": "/images/releases/example.jpg",
    "description": "作品の概要・紹介文",
    "tracks": [
      { "number": 1, "title": "トラック名", "youtube": "" }
    ],
    "credits": [
      { "role": "Compose", "name": "担当者名" }
    ],
    "youtube": "",
    "booth": "",
    "sortOrder": 1
  }
]
```

### 3. お知らせ（`src/data/info.json`）

`sortOrder`（昇順）と `date`（降順）で並び替わります。`category` を指定すると一覧ページで絞り込みボタンが自動生成されます。

```json
[
  {
    "title": "お知らせタイトル",
    "date": "2026-12-20",
    "category": "NEWS",
    "body": "本文",
    "link": "",
    "linkLabel": "",
    "sortOrder": 1
  }
]
```

### 4. イベント（`src/data/events.json`）

`date` と現在日付を比較して「開催予定（upcoming）」と「過去の参加イベント（past）」を自動分類します（`status` に `"upcoming"` / `"past"` を明示指定することも可能です）。

```json
[
  {
    "name": "イベント名",
    "date": "2027-04-25",
    "venue": "会場名",
    "space": "スペース番号",
    "content": "参加内容",
    "relatedReleaseSlug": "",
    "relatedReleaseTitle": "",
    "link": "",
    "linkLabel": "公式サイト",
    "image": "",
    "sortOrder": 1
  }
]
```

### 5. メンバー（`src/data/members.json`）

`sortOrder` の昇順で表示されます。

```json
[
  {
    "name": "活動名",
    "image": "/images/members/name.jpg",
    "role": "担当・役割",
    "bio": "自己紹介",
    "links": [
      { "label": "X", "url": "https://x.com/..." }
    ],
    "sortOrder": 1
  }
]
```

### 6. ブログ / note（`src/data/blog.json`）

`noteUrl` に note アカウント URL、`posts` に公開記事情報を追加できます。

```json
{
  "description": "ラフニの活動レポートや制作にまつわる記録を、noteにて発信していきます。",
  "noteUrl": "https://note.com/...",
  "noteLabel": "note",
  "posts": [
    {
      "title": "記事タイトル",
      "date": "2026-12-20",
      "summary": "記事の概要",
      "thumbnail": "",
      "url": "https://note.com/.../n/...",
      "sortOrder": 1
    }
  ]
}
```

### 7. グッズ（`src/data/goods.json`）

`shopUrl` にショップURL、`items` に商品情報を追加できます。

```json
{
  "shopUrl": "",
  "shopLabel": "BOOTH",
  "items": [
    {
      "name": "商品名",
      "description": "商品説明",
      "price": "¥1,000",
      "image": "/images/goods/item.jpg",
      "url": "",
      "linkLabel": "BOOTHで見る",
      "sortOrder": 1
    }
  ]
}
```

## 配色・デザインの変更方法

`src/styles/variables.css` の `:root` にある CSS 変数を変更するだけで、サイト全体の配色を一括変更できます。

## GitHub / Netlify 公開手順

1. `laughneed` フォルダを Git リポジトリとして初期化し、GitHub の新規リポジトリへ push します。
2. Netlify で「Add new site」→「Import an existing project」から対象リポジトリを選択します。
3. Build command：`npm run build` / Publish directory：`dist`（`netlify.toml` に設定済み）。
4. SPA ルーティング（`/discography/xxx` などの直接アクセス）は `public/_redirects` および `netlify.toml` で対応済みです。
