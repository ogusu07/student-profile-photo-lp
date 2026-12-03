# 学生宣材写真撮影会｜参加募集ランディングページ

2026年12月27日（日）開催「学生宣材写真撮影会」の1ページ完結型・モバイルファースト参加募集ランディングページです。

## 技術スタック
- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4 + CSS Custom Properties (`src/styles/tokens.css`)
- `lucide-react`

---

## 起動方法・ビルド方法

> Windows PowerShell 環境でスクリプト実行ポリシーにより `npm` がブロックされる場合は、`npm.cmd` を使用してください。

```bash
# 依存関係のインストール
npm.cmd install

# 開発サーバー起動
npm.cmd run dev

# ESLint チェック
npm.cmd run lint

# TypeScript 型チェック
npm.cmd run typecheck

# 本番ビルド（dist/ に静的ファイルを生成）
npm.cmd run build

# 本番ビルドのローカルプレビュー
npm.cmd run preview
```

---

## 申込フォーム埋め込みセクション（`#apply`）と `FORM_URL` の設定方法

ページ内のすべての予約CTA（ヘッダー、ヒーロー、予約枠、最終CTA、スマホ下部固定CTA）は、ページ下部の申込フォームセクション（`#apply` / `src/components/ApplicationFormSection.tsx`）へスムーズスクロールする構成です。

`src/data/eventConfig.ts` の `FORM_URL` に設定されたURLの状態に応じて、表示が3パターンで安全に自動切替されます。

1. **一般公開 `/viewform` URL を設定した場合**: `?embedded=true` を自動付与して Google フォームを iframe 埋め込み表示し、別タブで開く補助リンクも併設します。
2. **`forms.gle` 短縮URLを設定した場合**: iframe は出力せず、直接 Google フォームを開く案内カードとボタンを表示します。
3. **未設定（仮値）・編集用URL（`/edit`）・スプレッドシートURL・不正URLの場合**: 安全ガードによりリンクや iframe の出力を**自動ブロック**し、公開準備中の案内カード（確認項目・`#slots` へ戻るボタン・問い合わせ案内）を表示します。JSON-LD の `offers.url` も自動的に省略されます。

### 一般公開用 `/viewform` URL の取得手順
1. Google フォームの管理画面右上にある **「送信」**（または「公開」後のリンクアイコン）を開く
2. **「リンク」** タブから一般公開用の `/viewform` URL（`https://docs.google.com/forms/d/e/.../viewform`）をコピーする
3. 以下のいずれかの方法で設定する

### 方法1: 環境変数で指定（Vercel / Netlify 等のデプロイ時推奨）
```bash
VITE_FORM_URL=https://docs.google.com/forms/d/e/YOUR_PUBLIC_FORM_ID/viewform
```

### 方法2: 設定ファイルを直接更新
`src/data/eventConfig.ts` の先頭にある `FORM_URL` を、取得した一般公開用 `/viewform` URL へ差し替えてください。設定後、コード改修なしで自動的に埋め込みフォーム表示へ切り替わります。

> **注意**: Google フォームの**編集用URL（`/edit`）**や**回答スプレッドシートURL**は公開設定に使用できません。万が一指定された場合も、`src/data/eventConfig.ts` の安全ガードにより自動的にブロックされます。

---

## イベント情報・会場フロア・実写画像の差し替え方法

すべての基本情報は `src/data/eventConfig.ts` に集約されています。

- **会場フロアの確定時**: `eventConfig.venue.floor` に確定した階数を設定し、`floorConfirmed: true` へ変更すると、アクセス欄と `Event` 構造化データに自動反映されます。
- **問い合わせ先の設定**: `eventConfig.contact.label` と `href`（例: `'mailto:...'`）を更新してください。
- **実写ポートレートへの差し替え**: 許諾済みの画像を `public/images/` に配置し、`eventConfig.images.heroPortraits` の `src` / `alt` / `width` / `height` / `isSample: false` を更新してください（すべて `isSample: false` にするとヒーローのサンプル注記が自動非表示になります）。詳細は `docs/IMAGE_CREDITS.md` を参照してください。

---

## 公開前チェックリスト

- [ ] 会場（CROSS ONE OFFICE）の正しい階数を確認し、`eventConfig.venue` を更新した
- [ ] 一般公開用の Google フォーム URL へ `FORM_URL` を差し替えた
- [ ] 問い合わせ先（`eventConfig.contact`）を設定した
- [ ] 税込表記の要否（`eventConfig.pricing.taxNote`）を確認した
- [ ] 納品目安日数を掲載するか確認した
- [ ] 実写作例の掲載許諾を確認し、必要に応じ `public/images/` を差し替えた
- [ ] フォーム内の価格（2,000円）・日時（2026年12月27日（日））・6つの予約枠・定員（30名・各枠5名想定）がLPと一致している
- [ ] OGP画像をLINE・X等で共有して表示確認した（LINE向けには1200×630 PNG＋絶対URL設定推奨）
- [ ] 会場公式リンク・フォーム・すべてのCTAを実機（Safari / Chrome / LINE内ブラウザ）で確認した
