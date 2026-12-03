# 学生宣材写真撮影会 LP 実装設計書（IMPLEMENTATION_PLAN）

更新日：2026年12月3日  
基準仕様：`docs/SPECIFICATION.md`（更新日：2026年12月2日）、`Drive資料/企画書_原文.txt`、`docs/AGENT_ROSTER.md`

---

## 1. 既存リポジトリ・環境調査結果

### 1.1 現状と技術スタック
- **現状**: 初期実装済みの Vite + React + TypeScript LP（12セクション＋補助2コンポーネント、`public/images/`、`public/favicon.svg`、`public/og-image.svg`、`README.md` が存在）。
- **技術スタック**:
  - **Framework**: React 19 (`19.1.0`) + TypeScript (`~5.8.3`)
  - **Build Tool**: Vite 6 (`6.3.5`)
  - **Styling**: Tailwind CSS v4 (`@tailwindcss/vite` + `src/styles/tokens.css` による CSS Custom Properties 管理)
  - **Icons**: `lucide-react`（絵文字不使用）
  - **Fonts**: Google Fonts（`Inter` + `Noto Sans JP`）
- **Windows PowerShell 実行上の注意**:
  - プロジェクトディレクトリ名に角括弧 `[学生宣材写真撮影会]` が含まれるため、PowerShell でコマンド実行する際は必ず `Set-Location -LiteralPath 'c:\Users\genta\Projects\[学生宣材写真撮影会]'` で移動してから `npm.cmd` / `npx.cmd` を実行する。

### 1.2 保護すべき既存ファイル・ディレクトリ
- `Drive資料/`, `flyer-reference/`, `create-photo-signup-form.js`, `引き継ぎメモ.txt`, `.codex/`, `.agents/`, `docs/SPECIFICATION.md`, `docs/AGENT_ROSTER.md`
- 上記は一切変更・削除しない。
- **機密・禁止情報の絶対非混入**:
  - 共有された Google フォームの**編集用URL**（`/forms/d/.../edit`）および回答スプレッドシートURLは、公開コード・設定・ドキュメントのサンプル値・JSON-LD を含め一切埋め込まない。
  - 旧価格（2,000円）、誤曜日（土曜日）、交流会実施の記載、会場階数の推測（3F / 6F）、架空の残席数・口コミ・実績を含めない。

---

## 2. 確定情報と既存実装のギャップ・改善点

### 2.1 確定情報チェック結果（既存実装で適合済み）
- イベント名：`学生宣材写真撮影会`
- 開催日：`2026年12月27日（日）`（曜日「土」表記なし）
- 参加費：`2,500円`（旧価格2,000円なし）、当日 PayPay または現金（PayPay推奨）
- 会場：`CROSS ONE OFFICE`、`〒102-0083 東京都千代田区麴町6丁目2-1 麹町サイトビル`、階数非公開制御（`floor: null, floorConfirmed: false`）
- 交流会：実施しない（撮影と確認が終わった方から退出可能）
- 予約枠：30分×6枠（第1回 12:15〜12:45 〜 第6回 15:10〜15:40）、各枠「申込フォームで選択」
- 主催・撮影：`小楠`、使用カメラ：`Canon EOS 80D`

### 2.2 今回解消するギャップ・改善点
1. **【最重要】申込フォーム埋め込みセクションが未実装＆仮URLへの直接遷移リスク**
   - 現状は全CTAが `eventConfig.form.url`（仮値 `REPLACE_WITH_PUBLIC_FORM_ID/viewform`）へ直接リンクしており、未設定状態でクリックすると Google の404ページへ遷移する。
   - 対策：安全な「申込フォーム埋め込みセクション（`#apply` / `ApplicationFormSection.tsx`）」を新設し、ページ内の全「撮影枠を予約する」「予約する」CTA の遷移先を `#apply` へ統一する。
2. **編集用URL混入防止のランタイムガード追加**
   - `FORM_URL` は安全な仮値 `https://docs.google.com/forms/d/e/REPLACE_WITH_PUBLIC_FORM_ID/viewform` を維持する。
   - `eventConfig.ts` に URL 検証ヘルパーを追加し、`VITE_FORM_URL` 等に万が一 `/edit` URL やスプレッドシートURL、仮値が設定された場合でも、`href` / `iframe src` への出力を自動ブロックしてフォールバック表示にする。
3. **確定情報 `Canon EOS 80D` の画面表示反映**
   - `eventConfig.cameraModel` に `'Canon EOS 80D'` が定義済みだが、画面上に未表示。
   - 対策：`Footer` の開催基本情報または `FeatureCards` / `FlowSteps` の撮影案内に「撮影機材：Canon EOS 80D」を簡潔に表示し、企画書の安心材料を活かす。
4. **企画書（`Drive資料/企画書_原文.txt`）の運用詳細との整合補強**
   - 現金払い時のお釣り配慮、申込後の確定枠連絡、写真利用同意の3択（「SNS掲載・商談提示に同意」「商談等の非公開提示のみ同意」「どちらも同意しない」）を、`PricingCard` / `FaqAccordion` の簡潔な文量を保ったまま反映する。
5. **SEO `description` の曜日表記統一**
   - `index.html` の `meta[name="description"]` および `eventConfig.seo.description` に曜日 `（日）` が抜けているため、`2026年12月27日（日）` へ統一する。
6. **JSON-LD `offers.url` の安全ガード**
   - `src/utils/jsonLd.ts` で、公開フォームURLが有効な場合のみ `offers.url` を出力し、仮値・不正URL時は `url` プロパティを省略する。
7. **ヒーロー画像のサンプル注記制御**
   - `eventConfig.images.heroPortraits` の `isSample` フラグを活用し、サンプル表示中のみ控えめな注記（例：「※ 写真は撮影イメージです」）を出し、実写差し替え時（`isSample: false`）に自動で消えるようにする。

---

## 3. 安全な申込フォーム埋め込みセクション設計

### 3.1 `FORM_URL` 検証・変換ロジック（`src/data/eventConfig.ts`）
`FORM_URL`（`import.meta.env.VITE_FORM_URL?.trim()` または安全な仮値 `https://docs.google.com/forms/d/e/REPLACE_WITH_PUBLIC_FORM_ID/viewform`）に対し、以下の純粋関数を定義する。

1. **`isUnsafeOrPlaceholderFormUrl(rawUrl: string): boolean`**
   - 以下のいずれかに該当する場合は `true`（公開リンク・iframe埋め込み禁止）：
     - 空文字または `https://` で始まらない
     - `REPLACE_WITH_PUBLIC_FORM_ID` を含む
     - `/edit`（大文字小文字問わず）を含む
     - `spreadsheets` を含む
2. **`getSafePublicFormUrl(rawUrl: string): string | null`**
   - `isUnsafeOrPlaceholderFormUrl(rawUrl)` が `true` なら `null`。
   - `docs.google.com/forms/d/.../viewform` または `forms.gle/...` の `https://` URL であれば正規化URLを返す。それ以外は `null`。
3. **`getEmbeddedGoogleFormUrl(rawUrl: string): string | null`**
   - `getSafePublicFormUrl(rawUrl)` が非 `null` かつ `hostname === 'docs.google.com'`、pathname が `/^\/forms\/d\/(e\/)?[a-zA-Z0-9_-]+\/viewform\/?$/` に一致する場合のみ、`URL` API で `searchParams.set('embedded', 'true')` を付与した埋め込み用URLを返す。
   - `forms.gle` 短縮URLや未設定・不正URL時は `null` を返す（iframe を出さない）。

### 3.2 `eventConfig.form` の拡張構造（`src/types/event.ts`）
```ts
form: {
  url: string;                  // FORM_URL 原値（安全な仮値または公開用URL）
  publicUrl: string | null;     // 安全検証済み公開URL（未設定・不正時は null）
  embedUrl: string | null;      // ?embedded=true 付きURL（埋め込み可能時のみ非 null）
  isPlaceholder: boolean;       // 仮値または未公開状態
  isEmbeddable: boolean;        // iframe 埋め込み有効フラグ
  openInNewTab: boolean;        // 外部リンク併設時の挙動（デフォルト false / 補助外部リンクは true 可）
  providerNote: string;         // '申込はGoogleフォームで受け付けます'
}
```

### 3.3 `ApplicationFormSection`（`id="apply"`）の表示モード
配置位置：`FaqAccordion` と `FinalCta` の間（または `FinalCta` の直下）。本設計では **11. `FinalCta`（後押しメッセージ）→ 11b. `ApplicationFormSection`（`#apply` 申込フォーム埋め込み）→ 12. `Footer`** の順とし、全CTA（`Header`, `Hero`, `TimeSlotGrid`, `FinalCta`, `StickyMobileCta`）から `#apply` へスムーズスクロールする構成とする。

- **モードA：公開用 `/viewform` URL 設定時（`isEmbeddable === true`）**
  - `<iframe src={eventConfig.form.embedUrl} title="学生宣材写真撮影会 参加申込フォーム" loading="lazy" referrerPolicy="no-referrer-when-downgrade" ...>` をカード内に自動表示。
  - レスポンシブ高さ（SP: `min-h-[760px]` / PC: `min-h-[820px]`、角丸16〜24px、薄い境界線 `#E5EAF2`、背景 `#FFFFFF`）。
  - iframe 上部または下部に「フォームが表示されにくい場合はこちら」として `publicUrl` を開く補助リンク（`target="_blank" rel="noopener noreferrer"`）を併設（LINE内ブラウザ等のフォールバック）。
- **モードB：短縮URL等で外部遷移のみ可能時（`publicUrl !== null && !isEmbeddable`）**
  - iframe は出さず、申込案内カード＋`publicUrl` へのメインCTAボタンを表示。
- **モードC：未設定（仮値）または不正URL時（`publicUrl === null`）**
  - **iframe および壊れた/編集用リンクは一切出力しない**。
  - 申込案内カードを表示：
    - ステータスバッジ：「申込フォーム準備中（公開用URL設定後に自動表示されます）」
    - 申込時に確認する内容の要約（希望枠6枠から選択、参加費2,500円・当日PayPay推奨/現金可、撮影5〜10分・30分枠、交流会なし）
    - フォールバックCTA：「予約枠をもう一度確認する（`#slots`）」および問い合わせ案内（`eventConfig.contact`）を表示。
  - 公開用 `/viewform` URL を `FORM_URL`（または `VITE_FORM_URL`）へ差し替えた瞬間に、コード改修なしで自動的にモードA（iframe埋め込み）へ切り替わる。

---

## 4. ページ構成およびコンポーネント一覧

全12セクション＋申込フォーム埋め込みセクション＋補助2コンポーネント（計15コンポーネント）：

1. `Header`（固定ヘッダー：PCナビ＋主CTA `#apply`、SPイベント名＋予約ボタン `#apply`＋メニュー）
2. `Hero`（ラベル、h1、本文、主CTA `#apply`・サブCTA `#overview`、補足チップ4点、ポートレート3枚＋`isSample`注記）
3. `OverviewGrid`（2列×3項目、日時・料金2,500円・納品3枚を強調）
4. `UseCaseCards`（利用場面5件）
5. `FeatureCards`（撮影の特徴4件）
6. `FlowSteps`（当日の流れ5段階＋交流会なし・随時退出の補足）
7. `PricingCard`（2,500円、含まれる内容6項目、PayPay推奨・現金お釣り配慮、CTA `#slots`）
8. `TimeSlotGrid`（6枠・各枠「申込フォームで選択」、CTA `#apply`）
9. `VenueSection`（CROSS ONE OFFICE、住所※階数非公開制御、最寄り駅2路線、公式アクセス＋Googleマップリンク）
10. `FaqAccordion`（8件、キーボード・aria対応、同意3択・お釣り配慮を簡潔反映）
11. `FinalCta`（後押し見出し・本文・主CTA `#apply`・「申込はGoogleフォームで受け付けます」・定員補足）
12. `ApplicationFormSection`（**新規**：`#apply` 安全なGoogleフォーム埋め込み＋未設定時フォールバック案内カード）
13. `Footer`（基本情報・主催者小楠・使用カメラ `Canon EOS 80D`・問い合わせ先・写真利用/個人情報注記・コピーライト）
14. `StickyMobileCta`（SP下部固定CTA `#apply`、タップ領域44px以上、本文・フッターを隠さない）
15. `RevealOnScroll`（スクロールフェード、`prefers-reduced-motion` 対応）

---

## 5. ファイル所有権表（同時編集の完全防止）

各ワーカーは自分の担当ファイル**のみ**を編集し、他担当のファイルには一切触れない。

| ワーカー名 | 実行フェーズ | 編集可能ファイル（排他所有） | 編集禁止 |
| :--- | :--- | :--- | :--- |
| **`site-architect`** | Phase 1（完了） | `docs/IMPLEMENTATION_PLAN.md` | 左記以外のすべて |
| **`content-ux-editor`** | Phase 2（並列可） | `src/types/event.ts`<br>`src/data/eventConfig.ts`<br>`src/data/siteCopy.ts` | `src/styles/**`, `src/components/**`, `src/App.tsx`, `src/index.css`, `index.html`, `docs/**`, `public/**` |
| **`visual-ui-designer`** | Phase 2（並列可） | `src/styles/tokens.css`<br>`src/styles/form-embed.css`（新規）<br>`docs/IMAGE_CREDITS.md`<br>`public/favicon.svg`<br>`public/og-image.svg` | `src/types/**`, `src/data/**`, `src/components/**`, `src/App.tsx`, `src/index.css`, `index.html`, `docs/IMPLEMENTATION_PLAN.md` |
| **`frontend-builder`** | Phase 3（Phase 2完了後） | `src/index.css`<br>`src/App.tsx`<br>`src/components/ApplicationFormSection.tsx`（新規）<br>`src/components/Header.tsx`<br>`src/components/Hero.tsx`<br>`src/components/TimeSlotGrid.tsx`<br>`src/components/FinalCta.tsx`<br>`src/components/StickyMobileCta.tsx`<br>`src/components/Footer.tsx`<br>`src/utils/jsonLd.ts`<br>`index.html`<br>`README.md` | `src/types/**`, `src/data/**`, `src/styles/**`, `docs/IMPLEMENTATION_PLAN.md`, `package.json`（不要な依存追加禁止） |
| **`qa-verifier`** | Phase 4（Phase 3完了後） | **なし（読み取り・検証専任）** | 全ファイルの直接編集 |

### インターフェース契約（Phase 2 → Phase 3 の整合ポイント）
- **`content-ux-editor` → `frontend-builder`**:
  - `eventConfig.form` は `{ url, publicUrl, embedUrl, isPlaceholder, isEmbeddable, openInNewTab, providerNote }` を提供する。
  - `siteCopy.applicationForm` にセクション見出し・説明・準備中案内カード文言・確認項目リスト・フォールバックCTAラベル・外部リンクラベルを提供する。
- **`visual-ui-designer` → `frontend-builder`**:
  - `src/styles/form-embed.css` に以下のクラスを提供する：
    - `.form-embed-shell`（カード枠・角丸・背景・境界線）
    - `.form-embed-frame`（レスポンシブ iframe スタイル：幅100%、枠線なし、SP/PC高さ、背景白）
    - `.form-fallback-card`（未設定時の案内カード装飾・余白・ステータスバッジ領域）
  - `frontend-builder` は `src/index.css` に `@import './styles/form-embed.css';` を追加して読み込む。

---

## 6. 検証コマンドとチェック観点（Windows PowerShell）

```powershell
Set-Location -LiteralPath 'c:\Users\genta\Projects\[学生宣材写真撮影会]'
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
```

### `qa-verifier` 必須チェック項目
1. **禁止文字列スキャン（`src/`, `public/`, `index.html`, `README.md`, `dist/`）**:
   - 編集用フォームID / `/edit` URL、回答スプレッドシートURL、`2,000円` / `2000円`、`土曜日`、`交流会を開催`、階数（`3F` / `6F` / `3階` / `6階`）が公開コードに混入していないこと。
2. **フォーム埋め込みの安全動作確認**:
   - デフォルト仮値状態で `ApplicationFormSection` に iframe が出ず、案内カード＋フォールバックCTAが表示されること。
   - すべての主要CTAが `#apply` へ遷移し、404外部URLへ飛ばないこと。
   - `/edit` URL を渡しても `getSafePublicFormUrl` / `getEmbeddedGoogleFormUrl` が `null` を返すロジックになっていること。
   - 公開用 `/viewform` URL を設定した場合に `?embedded=true` が付与され iframe 表示へ切り替わること。
3. **確定情報・レスポンシブ・アクセシビリティ確認**:
   - 2026年12月27日（日）、2,500円、CROSS ONE OFFICE、6予約枠、Canon EOS 80D、小楠主催、交流会なしの表示一致。
   - 375px / 768px / 1440px で横スクロールなし、タップ領域44px以上、FAQキーボード開閉、`prefers-reduced-motion` 対応。

---

## 7. 公開前の未確定TODO（主催者確認事項）

1. **一般公開用 Google フォーム URL の取得と差し替え（最優先）**:
   - Google フォームの「送信」→「リンク」から取得した一般公開用 `/viewform` URL を `VITE_FORM_URL` または `src/data/eventConfig.ts` の `FORM_URL` に設定する（設定するだけで埋め込みiframeが自動有効化される）。
   - ※ 共有済みの `/edit` URL は編集用であり、公開設定には使用不可。
2. **会場フロア（3F / 6F）の確定**:
   - CROSS ONE OFFICE へ確認後、`eventConfig.venue.floor` と `floorConfirmed: true` を更新する。
3. **問い合わせ先の設定**:
   - `eventConfig.contact.label` / `href`（メールアドレスまたは公式LINE等）を設定する。
4. **税込表記の要否**:
   - 必要に応じて `eventConfig.pricing.taxNote` を設定する。
5. **納品目安日数の記載要否**:
   - 必要に応じて `eventConfig.delivery.estimatedDays` を設定する。
6. **実写作例の掲載許諾確認と画像差し替え**:
   - 許諾済み画像を `public/images/` に配置し、`eventConfig.images.heroPortraits` の `src` / `alt` / `isSample: false` を更新する。
7. **OGP画像のPNG書き出し（推奨）**:
   - LINE / X 共有向けに `public/og-image.svg` を 1200×630 PNG 化して絶対URL設定することを推奨。
