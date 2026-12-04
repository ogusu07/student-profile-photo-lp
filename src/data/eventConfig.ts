import type { EventConfig } from '../types/event';

/**
 * 申込フォームURLは環境変数 VITE_FORM_URL またはここ1箇所で差し替えてください。
 * 注意: Googleフォームの編集用URLや回答スプレッドシートURLは絶対に指定しないでください。
 */
export const FORM_URL =
  import.meta.env.VITE_FORM_URL?.trim() ||
  'https://docs.google.com/forms/d/e/1FAIpQLSdrRMUjJ-GKcexuMM5Cp6BhRrDcWUuAs-97N6GhvAiWWgf0Qw/viewform';

const GOOGLE_FORM_VIEW_PATH_PATTERN = /^\/forms\/d\/(e\/)?[a-zA-Z0-9_-]+\/viewform\/?$/;
const FORMS_GLE_SHORT_PATH_PATTERN = /^\/[a-zA-Z0-9_-]+\/?$/;

/**
 * 仮値・編集用URL・スプレッドシートURL・不正URLなど、公開リンクやiframe出力を
 * 禁止すべきURLであれば true を返す。
 */
export function isUnsafeOrPlaceholderFormUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed || !trimmed.startsWith('https://')) {
    return true;
  }

  const lower = trimmed.toLowerCase();
  if (
    trimmed.includes('REPLACE_WITH_PUBLIC_FORM_ID') ||
    lower.includes('/edit') ||
    lower.includes('spreadsheets')
  ) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol !== 'https:';
  } catch {
    return true;
  }
}

/**
 * 安全な一般公開用GoogleフォームURLのみを返す。
 * 仮値・編集用URL・不正URLの場合は null を返し、外部リンクやiframe出力をブロックする。
 */
export function getSafePublicFormUrl(rawUrl: string): string | null {
  if (isUnsafeOrPlaceholderFormUrl(rawUrl)) {
    return null;
  }

  try {
    const parsed = new URL(rawUrl.trim());
    if (
      parsed.hostname === 'docs.google.com' &&
      GOOGLE_FORM_VIEW_PATH_PATTERN.test(parsed.pathname)
    ) {
      return parsed.toString();
    }

    if (parsed.hostname === 'forms.gle' && FORMS_GLE_SHORT_PATH_PATTERN.test(parsed.pathname)) {
      return parsed.toString();
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * iframe埋め込み可能な一般公開用GoogleフォームURL（?embedded=true付与）を返す。
 * 短縮URL（forms.gle）や未設定・不正URLの場合は null を返す。
 */
export function getEmbeddedGoogleFormUrl(rawUrl: string): string | null {
  const safeUrl = getSafePublicFormUrl(rawUrl);
  if (!safeUrl) {
    return null;
  }

  try {
    const parsed = new URL(safeUrl);
    if (
      parsed.hostname === 'docs.google.com' &&
      GOOGLE_FORM_VIEW_PATH_PATTERN.test(parsed.pathname)
    ) {
      parsed.searchParams.delete('usp');
      parsed.searchParams.set('embedded', 'true');
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

const safePublicFormUrl = getSafePublicFormUrl(FORM_URL);
const embeddedGoogleFormUrl = getEmbeddedGoogleFormUrl(FORM_URL);

export const eventConfig: EventConfig = {
  eventName: '学生宣材写真撮影会',
  organizerName: '小楠',
  cameraModel: 'Canon EOS 80D',
  date: {
    isoDate: '2026-12-27',
    display: '2026年12月27日（日）',
    shortDisplay: '12/27（日）',
    venueHours: '12:00〜16:00',
    receptionRange: '12:15〜15:40',
    startIso: '2026-12-27T12:15:00+09:00',
    endIso: '2026-12-27T15:40:00+09:00',
  },
  pricing: {
    amount: 2000,
    currency: 'JPY',
    display: '2,000円',
    taxNote: null,
    paymentMethods: 'PayPay前払い、または当日現金',
    paymentRecommendation:
      'スムーズな受付のためPayPay前払いを推奨します。当日現金でお支払いの場合は、お釣りが出ないようご協力をお願いします。',
  },
  delivery: {
    photoCount: 3,
    photoCountDisplay: '3枚',
    shootingDuration: '1人6分程度目安（確認込み）',
    slotDuration: '30分枠',
    capacity: '30名（各枠5名想定）',
    method: '後日、ギガファイル便の個別リンクで送付',
    estimatedDays: null,
  },
  timeSlots: [
    { id: 'slot-1', label: '第1回', startTime: '12:15', endTime: '12:45', statusText: '残り5枠（0/5名）' },
    { id: 'slot-2', label: '第2回', startTime: '12:50', endTime: '13:20', statusText: '残り5枠（0/5名）' },
    { id: 'slot-3', label: '第3回', startTime: '13:25', endTime: '13:55', statusText: '残り5枠（0/5名）' },
    { id: 'slot-4', label: '第4回', startTime: '14:00', endTime: '14:30', statusText: '残り4枠（1/5名）' },
    { id: 'slot-5', label: '第5回', startTime: '14:35', endTime: '15:05', statusText: '残り5枠（0/5名）' },
    { id: 'slot-6', label: '第6回', startTime: '15:10', endTime: '15:40', statusText: '残り5枠（0/5名）' },
  ],
  venue: {
    name: 'CROSS ONE OFFICE',
    postalCode: '〒102-0083',
    addressBase: '東京都千代田区麹町6丁目2-1 麹町サイトビル',
    floor: '3階',
    floorConfirmed: true,
    accessRoutes: [
      'JR・東京メトロ四ツ谷駅「麹町口」から徒歩2分',
      '東京メトロ有楽町線 麹町駅から徒歩4分',
    ],
    officialSiteUrl: 'https://crossoneoffice.com/',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=CROSS+ONE+OFFICE+%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%8D%83%E4%BB%A3%E7%94%B0%E5%8C%BA%E9%BA%B9%E7%94%BA6%E4%B8%81%E7%9B%AE2-1+%E9%BA%B9%E7%94%BA%E3%82%B5%E3%82%A4%E3%83%88%E3%83%93%E3%83%AB',
  },
  form: {
    url: FORM_URL,
    publicUrl: safePublicFormUrl,
    embedUrl: embeddedGoogleFormUrl,
    isPlaceholder: safePublicFormUrl === null,
    isEmbeddable: embeddedGoogleFormUrl !== null,
    openInNewTab: false,
    providerNote: '申込はGoogleフォームで受け付けます',
  },
  contact: {
    label: 'お打ち合わせ、ご相談はこちらから！',
    href: 'https://calendar.app.google/JuLqTruDACfB8pL58',
    note: '撮影イメージや服装の事前相談・お打ち合わせは、Googleカレンダーよりご希望の日時をご予約ください。',
  },
  images: {
    heroPortraits: [
      {
        id: 'main',
        src: './images/hero-portrait-main.jpg',
        alt: '白い背景の前でネイビージャケットを着て自然な笑顔を見せる大学生のプロフィール写真イメージ',
        width: 896,
        height: 1200,
        styleTag: 'ビジカジ',
        isSample: true,
      },
      {
        id: 'sub1',
        src: './images/hero-portrait-sub1.jpg',
        alt: '明るい壁を背景に白シャツのきれいめ私服で落ち着いた表情を見せる大学生のプロフィール写真イメージ',
        width: 896,
        height: 1200,
        styleTag: '私服・SNS向け',
        isSample: true,
      },
      {
        id: 'sub2',
        src: './images/hero-portrait-sub2.jpg',
        alt: '濃紺のジャケットを着用し誠実な印象で撮影された登壇・ビジコン向けプロフィール写真イメージ',
        width: 896,
        height: 1200,
        styleTag: '登壇・ビジコン',
        isSample: true,
      },
    ],
    ogImage: './og-image.svg',
  },
  seo: {
    title: '学生宣材写真撮影会｜12/27 四ツ谷',
    description:
      'SNSやビジコンに使える学生向けプロフィール写真撮影会。2026年12月27日（日）、四ツ谷駅徒歩2分。30分枠・3枚納品・2,000円。',
    ogTitle: 'SNS・ビジコンに使える、あなたらしいプロフィール写真を。',
  },
};

/**
 * 会場フロアが確定している場合のみ階数を含めた住所を返す。
 * 未確定（floorConfirmed: false）の間は階数を一切出力しない。
 */
export function getVenueAddressDisplay(venue: EventConfig['venue']): string {
  const base = `${venue.postalCode} ${venue.addressBase}`;
  if (venue.floorConfirmed && venue.floor) {
    return `${base} ${venue.floor}`;
  }
  return base;
}
