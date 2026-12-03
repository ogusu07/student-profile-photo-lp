# 使用画像の出典・利用権メモ

| ファイルパス | 用途 | 出典 / ステータス | 公開前の対応 |
| :--- | :--- | :--- | :--- |
| `public/images/hero-portrait-main.jpg` | ヒーローメイン写真（896×1200） | AI生成サンプル（差し替え用プレースホルダー） | 主催者が撮影許諾を得た実写作例（WebP/AVIF推奨）へ差し替え可能 |
| `public/images/hero-portrait-sub1.jpg` | ヒーローサブ写真1（896×1200） | AI生成サンプル（差し替え用プレースホルダー） | 同上 |
| `public/images/hero-portrait-sub2.jpg` | ヒーローサブ写真2（896×1200） | AI生成サンプル（差し替え用プレースホルダー） | 同上 |
| `public/og-image.svg` | OGP画像（1200×630） | 本プロジェクト作成オリジナルSVG（2026年12月27日（日）／参加費2,500円／CROSS ONE OFFICE・階数非公開準拠） | LINE / SNS共有用にPNG版（1200×630）へ書き出して `index.html` の `og:image` に絶対URL設定を推奨 |
| `public/favicon.svg` | ファビコン（64×64） | 本プロジェクト作成オリジナルSVG | そのまま公開可能 |

## 実写画像への差し替え手順
1. 許諾済みの実写画像（推奨：WebPまたはAVIF、縦長3:4比率）を `public/images/` に配置します。
2. `src/data/eventConfig.ts` の `images.heroPortraits` の `src`・`alt`・`width`・`height`・`isSample: false` を更新します。
3. `isSample: false` へ変更すると、ヒーロー上のサンプル注記（「※ 写真は撮影イメージです」）は自動で非表示になります。コンポーネント側の変更は不要です。
