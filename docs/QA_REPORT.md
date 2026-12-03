# 学生宣材写真撮影会 LP 検証レポート（QA_REPORT）

検証日：2026年12月3日（`/swarm` 最終統合検証）  
対象：`src/`、`public/`、`index.html`、`README.md`、および本番ビルド成果物 `dist/`  
最終判定：**合格（条件付きリリース準備完了）** — コード品質・ビルド・確定情報整合性・フォームURL安全ガードはすべて合格。公開前に人間による最終設定（一般公開用 `/viewform` URL 差し替え等）および実ブラウザ目視確認を実施のうえ公開可能。

---

## 1. 自動チェック実行結果

実行環境：Windows PowerShell（`Set-Location -LiteralPath 'c:\Users\genta\Projects\[学生宣材写真撮影会]'`）

| チェック項目 | コマンド | 結果 | 備考 |
| :--- | :--- | :--- | :--- |
| ESLint | `npm.cmd run lint` | **合格**（exit code 0） | エラー 0 / 警告 0 |
| TypeScript 型チェック | `npm.cmd run typecheck` | **合格**（exit code 0） | エラー 0（`tsc --noEmit`） |
| 本番ビルド | `npm.cmd run build` | **合格**（exit code 0） | `dist/index.html` 2.16 kB / CSS 35.74 kB / JS 281.74 kB、ポートレート画像3点・SVG2点出力確認済 |

---

## 2. 確定情報・禁止事項・セキュリティ検証結果

| 検証項目 | 結果 | 根拠 |
| :--- | :--- | :--- |
| 開催日が「2026年12月27日（日）」で統一（「土曜日」表記なし） | **合格** | `src/data/eventConfig.ts`・`src/data/siteCopy.ts`・`index.html`・`public/og-image.svg`・`dist/` 検証済み（「土曜」検出 0件） |
| 参加費がすべて「2,500円」（旧価格2,000円なし） | **合格** | `src/`・`public/`・`dist/` 全文スキャンで `2,000円` 検出 0件 |
| 6つの予約枠が正確な時刻で表示（12:15〜12:45 〜 15:10〜15:40） | **合格** | `eventConfig.timeSlots` 6件すべて完全一致、各枠「申込フォームで選択」表記 |
| 交流会実施表記なし（「交流会はありません」の明記のみ） | **合格** | `FlowSteps` 補足・`FaqAccordion` Q6 にて不実施を明記（実施表記 0件） |
| 会場階数（3F / 6F）を推測公開していない | **合格** | `venue.floor: null`, `floorConfirmed: false` で UI・`jsonLd.ts`・`og-image.svg`・`README.md` ともに非出力 |
| 主催者（小楠）・撮影機材（Canon EOS 80D）・納品枚数（3枚）・主CTA（「撮影枠を予約する」） | **合格** | `Footer` に `Canon EOS 80D` を表示、確定情報と完全一致 |
| 編集用フォームURL（`/edit`、`17JaQleRDDczBpiK46sY9g2Cz_AfyVUx7c7dmOBYtrk0`）・回答スプレッドシートURL・個人情報・秘密情報の非混入 | **合格** | `src/`・`public/`・`index.html`・`dist/`・`README.md` で実URL・ID検出 0件（`/edit`・`spreadsheets` 文字列は `eventConfig.ts` のブロック判定条件および `README.md` の注意文言のみ） |
| 申込フォームURLの一元集約と全CTAの安全遷移 | **合格** | `FORM_URL`（仮値 `REPLACE_WITH_PUBLIC_FORM_ID/viewform`）に一元集約。全予約CTA計6箇所（`Header` PC/SP、`Hero`、`TimeSlotGrid`、`FinalCta`、`StickyMobileCta`）を `#apply` へ統一し、仮値での404遷移を防止 |
| 架空のレビュー・参加実績・自動残席数なし | **合格** | 未実装・記載 0件（`Hero` の撮影イメージ注記も `isSample` フラグ連動で制御） |

---

## 3. 安全なフォーム埋め込み（`#apply`）・URL安全ガード検証結果

### 3.1 `ApplicationFormSection.tsx`（`#apply`）3パターン安全レンダリング
- **モードA（`isEmbeddable && embedUrl`）**: 一般公開 `/viewform` URL 設定時、`?embedded=true` 付きレスポンシブ `<iframe>`（`loading="lazy"`, `referrerPolicy="no-referrer-when-downgrade"`）と上下の別タブ外部リンク（`publicUrl`）を表示。
- **モードB（`!isPlaceholder && publicUrl`）**: `forms.gle` 短縮URLなど埋め込み非対応の公開URL時、直接Googleフォームを開く案内カード＋外部リンクボタンを表示。
- **モードC（`isPlaceholder || !publicUrl`）**: 現在の仮値・未公開・不正URL時、公開準備中カード（`.form-fallback-card`）のみを描画し、確認項目4点・`#slots` 戻りボタン・問い合わせ案内を表示（`<iframe>` および仮URL・`/edit` リンクは一切出力しない）。

### 3.2 URL安全ガード 12ケース実測検証（Node + esbuild）
`src/data/eventConfig.ts` の `isUnsafeOrPlaceholderFormUrl` / `getSafePublicFormUrl` / `getEmbeddedGoogleFormUrl` および `src/utils/jsonLd.ts` の `buildEventJsonLd` に対し、独立検証で12ケースを実測確認済み：
- **ブロック確認（`publicUrl: null`, `embedUrl: null`）**: 仮値（`REPLACE_WITH_PUBLIC_FORM_ID`）、編集用URL（`/edit` 大文字・小文字）、回答スプレッドシートURL（`spreadsheets`）、`http://` 非HTTPS URL、許可外外部ドメイン、空文字・不正URL。
- **許可・変換確認**:
  - 有効な `docs.google.com/forms/d/.../viewform` → `publicUrl` 返却＋`?embedded=true` 付き `embedUrl` 自動生成。
  - 有効な `forms.gle/...` 短縮URL → `publicUrl` のみ返却、`embedUrl: null`。
- **JSON-LD ガード確認**: 仮値・`publicUrl: null` 時は `offers.url` を出力せず、`floorConfirmed: false` 時は `floor` 値があっても `streetAddress` に階数を含めないことを実測確認。

---

## 4. UI・アクセシビリティ・レスポンシブ構造検証結果（静的コード検証）

- **見出し階層**: `h1`（Hero）→ `h2`（各セクション）→ `h3`（カード・FAQ・フォーム案内）の順序を維持。
- **画像属性**: ヒーロー用ポートレート3点すべてに `width="896"` / `height="1200"`・日本語内容説明 `alt`・適切な `fetchPriority` / `loading="lazy"` を設定し、`public/images/` および `dist/images/` の実ファイル配置を確認。
- **操作性・アクセシビリティ**:
  - FAQアコーディオン（8件）は `<button aria-expanded aria-controls>` と `role="region"` / `aria-labelledby` / `hidden` でキーボード操作対応。
  - モバイルメニュー開閉ボタンに `aria-expanded` / `aria-controls` / `aria-label`、先頭にスキップリンクを実装。
  - 全主要ボタン・CTA・フォーム補助リンク・FAQ・モバイルメニューで 44px 以上のタップ領域と明確な `:focus-visible` リングを確保。
  - `prefers-reduced-motion: reduce` 時は CSS アニメーションおよび `RevealOnScroll` のトランジションを無効化。
- **レスポンシブ設計（`src/styles/tokens.css`・`src/styles/form-embed.css`・Tailwind）**:
  - `html` / `body` に `overflow-x: clip` を適用し、`max-w`・`min-width: 0`・レスポンシブグリッドで横スクロールを防止。
  - `375px`: Heroは縦積み、フォーム枠は SP 最小高さ `760px`・横溢れゼロ、フッターに `pb-28` を確保して下部固定CTAとの重なりを防止。
  - `768px` / `1440px`: `max-w-[1160px]` コンテナ、フォーム枠は PC 最小高さ `820px`・最大幅 `920px`。

---

## 5. 重大度別問題サマリー

- **重大（Critical）**: 0件
- **高（High）**: 0件
- **中（Medium）**: 0件
- **低（Low / 任意改善）**: 1件
  - `src/data/eventConfig.ts` L139 の住所表記 `東京都千代田区麴町6丁目2-1 麹町サイトビル` にて異体字「麴」と「麹」が混在（機能・安全上の支障なし。必要に応じ表記統一可）。

---

## 6. 未検証項目（環境制約・公開前運用確認）

1. **実ブラウザ / ヘッドレスブラウザ描画検証（375px / 768px / 1440px）**:
   - サンドボックス環境制約によりローカル `chrome.exe --headless=new` がタイムアウトしたため、実画面でのレイアウト目視・実スクロール挙動・実機タップ操作（iOS Safari / Android Chrome / LINE内ブラウザ）は未検証です。
2. **実Googleフォーム埋め込み疎通確認**:
   - 現在は安全な仮値（モードC）でビルドしているため、一般公開用 `/viewform` URL 差し替え後の実 `<iframe>` 表示・高さ・モバイルでの入力性・送信完了挙動は公開時確認が必要です。

---

## 7. 公開前に人間が確認する項目（公開前チェックリスト）

1. **一般公開用 Google フォーム `/viewform` URL の取得と差し替え（必須）**:
   - Googleフォームの「送信」→「リンク」から回答者向け `/viewform` URL を取得し、環境変数 `VITE_FORM_URL` または `src/data/eventConfig.ts` の `FORM_URL` に設定する（共有された編集用 `/edit` URL は絶対に使用しない）。
   - 差し替え後、`#apply` にフォームが埋め込み表示され、テスト送信および別タブ外部リンクが正常動作することを確認する。
2. **会場フロアの確定（必須）**:
   - CROSS ONE OFFICE の正しい階数（3F / 6F）を主催者確認のうえ、`src/data/eventConfig.ts` の `venue.floor` と `floorConfirmed: true` を更新する。
3. **主催者問い合わせ先の設定（必須）**:
   - `src/data/eventConfig.ts` の `contact.label` / `contact.href` を実際の連絡先（メール・LINE・フォーム等）へ更新する。
4. **実ブラウザ・実機での表示確認（必須）**:
   - `npm run preview` またはステージング環境にて、375px / 768px / 1440px（およびスマートフォン実機・LINE内ブラウザ）で横スクロールなし・CTA視認性・FAQ開閉・フォーム入力性を目視確認する。
5. **任意・推奨アップデート**:
   - 税込表記の要否（`pricing.taxNote`）、納品目安日数の要否（`delivery.estimatedDays`）の確認。
   - ヒーロー写真の撮影イメージから実写作例（被写体許諾取得済み）への差し替えと `isSample: false` への更新。
   - `public/og-image.svg` の PNG（1200×630）書き出しと `index.html` / `eventConfig.images.ogImage` の更新（SNSシェア互換性向上のため）。
   - 住所の異体字統一（`麴町` → `麹町`、`src/data/eventConfig.ts` L139）。
