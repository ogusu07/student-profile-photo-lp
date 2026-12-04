import type {
  ApplicationFormCopy,
  FaqItem,
  FeatureItem,
  FlowStepItem,
  UseCaseItem,
} from '../types/event';

export const siteCopy = {
  nav: {
    links: [
      { label: '概要', href: '#overview' },
      { label: '撮影内容', href: '#features' },
      { label: 'アクセス', href: '#venue' },
      { label: 'FAQ', href: '#faq' },
    ],
    ctaDesktop: '撮影枠を予約する',
    ctaMobile: '予約する',
  },
  hero: {
    badge: '学生限定・予約制',
    heading: 'SNS・ビジコンに使える、あなたらしいプロフィール写真を。',
    description:
      'スタジオ撮影より気軽に、自撮りよりきちんと。用途に合わせて、表情やポーズも一緒に考えます。30分枠で来場でき、写真は3枚お渡しします。',
    primaryCta: '撮影枠を予約する',
    secondaryCta: '内容を詳しく見る',
    chips: ['12/27（日）', '四ツ谷駅2分', '2,000円', '3枚納品'],
    sampleNote: '※ 写真は撮影イメージです',
  },
  overview: {
    eyebrow: 'EVENT OVERVIEW',
    heading: '開催概要',
    description: '短時間で必要な情報を確認できます。まずは日時・会場・参加費をチェックしてください。',
  },
  useCases: {
    eyebrow: 'USE CASES',
    heading: '一枚あると、挑戦の入口で困らない。',
    description:
      '活動を始めるたびに必要になるプロフィール写真。今の自分に合う一枚を、使う場面から逆算して撮影します。',
    items: [
      {
        id: 'sns',
        icon: 'user',
        title: 'SNSのプロフィールアイコン',
        description: 'XやInstagram、LinkedInなどで第一印象をすっきり整えたいときに。',
        previewImage: './images/hero-portrait-sub1.jpg',
        previewAlt: 'SNSプロフィールアイコンとして丸くトリミングされた大学生のポートレートイメージ',
        previewCaption: 'X / Instagram / LinkedIn アイコン活用イメージ',
        recommendedStyle: '白シャツ・きれいめ私服・やわらかい笑顔',
        shootingTip: '丸型アイコンにトリミングしても顔が明るく映るよう、上半身を中心に余白を意識して撮影します。',
      },
      {
        id: 'bizcon',
        icon: 'presentation',
        title: 'ビジネスコンテストの自己紹介スライド',
        description: '審査員やチームメンバーに信頼感が伝わる、清潔感のある一枚に。',
        previewImage: './images/hero-portrait-sub2.jpg',
        previewAlt: 'ビジネスコンテストの自己紹介スライドに配置された大学生のプロフィール写真イメージ',
        previewCaption: 'ピッチ資料・チーム紹介スライド活用イメージ',
        recommendedStyle: 'ジャケット・スーツ・落ち着いた自信のある表情',
        shootingTip: '白〜薄グレーの背景なので、プレゼン資料の白背景・濃色背景どちらにも自然に馴染みます。',
      },
      {
        id: 'speaker',
        icon: 'mic',
        title: '登壇者・学生団体メンバー紹介',
        description: 'イベント告知バナーや団体Webサイトのプロフィール掲載にそのまま使えます。',
        previewImage: './images/hero-portrait-main.jpg',
        previewAlt: 'イベント登壇者紹介バナーに掲載された大学生のプロフィール写真イメージ',
        previewCaption: 'イベント登壇バナー・団体Web紹介イメージ',
        recommendedStyle: 'ビジカジ・ジャケット＋白トップス・親しみやすい笑顔',
        shootingTip: '告知画像で文字を横に重ねやすい構図や、少し斜めを向いた自然な抜け感もその場で調整します。',
      },
      {
        id: 'intern',
        icon: 'briefcase',
        title: 'インターン・プロジェクト応募時のプロフィール',
        description: '自撮りでは出しにくい落ち着きと、あなたらしい自然さを両立します。',
        previewImage: './images/hero-portrait-main.jpg',
        previewAlt: 'インターン応募用プロフィールシートに配置された清潔感のある学生ポートレートイメージ',
        previewCaption: 'Wantedly・応募プロフィール活用イメージ',
        recommendedStyle: 'ビジネスカジュアル・スーツ・誠実で明るい印象',
        shootingTip: '証明写真ほど硬すぎず、自撮りよりきちんと見える「ちょうどよい信頼感」を引き出します。',
      },
      {
        id: 'portfolio',
        icon: 'idCard',
        title: '名刺、ポートフォリオ、個人サイト',
        description: '自分の活動をまとめる場所の顔として、長く使える写真を残せます。',
        previewImage: './images/hero-portrait-sub1.jpg',
        previewAlt: '学生の名刺やポートフォリオサイトのヘッダーに使われたプロフィール写真イメージ',
        previewCaption: '学生名刺・Notion / ポートフォリオ活用イメージ',
        recommendedStyle: '私服・ビジカジ・自分らしい自然な佇まい',
        shootingTip: '縦長・横長・正方形のどれに切り抜いても使いやすいよう、3枚のバリエーションでお渡しします。',
      },
    ] satisfies UseCaseItem[],
  },
  features: {
    eyebrow: 'WHY THIS SESSION',
    heading: '撮影の特徴',
    description: '撮影に慣れていない学生でも、気負わず申し込める仕組みにしています。',
    items: [
      {
        id: 'purpose',
        icon: 'compass',
        title: '用途から一緒に相談可能です。',
        description:
          'SNSのアイコンなのか、ビジコンや登壇の自己紹介なのか、写真を使う場面を聞いたうえで服装・構図・表情の方向性を一緒に決めていきます。',
      },
      {
        id: 'guidance',
        icon: 'sparkles',
        title: '写真が苦手でも大丈夫。',
        description:
          '撮られ慣れていなくても安心できるよう、立ち方・顔の角度・視線・手の位置まで撮影中にその場で案内します。',
      },
      {
        id: 'compact',
        icon: 'clock',
        title: '30分枠で完結。',
        description:
          '受付から希望確認、撮影、簡単な写真確認までを予約した30分枠の中で進めるため、授業や予定の前後にも参加しやすい流れです。',
      },
      {
        id: 'price',
        icon: 'wallet',
        title: '撮影と写真3枚の納品込みで2,000円。',
        description:
          '高額なスタジオ撮影はハードルが高いと感じていた学生でも、気軽にきちんとしたプロフィール写真を手に入れられる価格にしています。',
      },
    ] satisfies FeatureItem[],
  },
  flow: {
    eyebrow: 'FLOW',
    heading: '当日の流れ',
    description: '予約した30分枠の中で完結するため、予定の前後にも参加しやすい流れです。',
    steps: [
      {
        step: '01',
        title: '来場・受付',
        description: '予約時間に来場し、受付をします。',
      },
      {
        step: '02',
        title: '用途・雰囲気の確認',
        description: '写真の用途、希望する雰囲気、服装を確認します。',
      },
      {
        step: '03',
        title: '撮影（1人6分程度目安）',
        description: '撮影と写真確認を含め、1人6分程度を目安に順番に撮影します。',
      },
      {
        step: '04',
        title: '写真の簡単確認',
        description: '撮影した写真を本人と確認します。確認が終わった方から退出できます。',
      },
      {
        step: '05',
        title: '後日データ受け取り',
        description: '後日、3枚をギガファイル便の個別リンクで受け取ります。',
      },
    ] satisfies FlowStepItem[],
    note: '撮影と確認が終わった方から退出できます。長時間の滞在はありません。',
  },
  pricing: {
    eyebrow: 'PLAN & PRICE',
    heading: 'プラン・料金',
    cardTitle: '学生プロフィール撮影プラン',
    inclusions: [
      '撮影・確認あわせて6分程度目安',
      '予約枠30分（各枠5名想定）',
      '用途・雰囲気のヒアリング',
      'ポーズ提案',
      '写真3枚納品',
      '後日、ギガファイル便の個別リンクで受け取り',
    ],
    cta: '空いている枠を確認する',
  },
  slots: {
    eyebrow: 'TIME SLOTS',
    heading: '予約時間',
    description: 'ご希望の30分枠を1つ選んでお申し込みください。空き状況の選択は申込フォーム上で行います。',
    cta: '撮影枠を予約する',
  },
  venue: {
    eyebrow: 'ACCESS',
    heading: '四ツ谷駅から徒歩2分。授業や予定の前後にも。',
    description: 'JR・東京メトロ四ツ谷駅と麹町駅の2駅からアクセスしやすい会場です。',
    officialLinkLabel: '会場への詳しい行き方を見る',
    googleMapsLabel: 'Googleマップで開く',
    floorPendingNote: '※ 会場フロアは確定次第、申込後のご案内と本ページにてお知らせします。',
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'よくある質問',
    description: '服装・所要時間・お支払い・写真の利用範囲など、申込前によくある疑問をまとめました。',
    items: [
      {
        id: 'faq-1',
        question: '写真に慣れていなくても大丈夫ですか？',
        answer: '大丈夫です。使いたい場面を聞きながら、表情やポーズを提案します。',
      },
      {
        id: 'faq-2',
        question: 'どんな服装で行けばよいですか？',
        answer:
          'スーツ、ジャケット、私服のいずれでも撮影できます。使いたい場面に合う服装でお越しください。迷う場合は申込時に相談できます。',
      },
      {
        id: 'faq-3',
        question: '当日は何分くらいかかりますか？',
        answer:
          '予約した30分枠（各枠5名想定）の中で、受付、希望確認、撮影、簡単な確認を行います。撮影と写真確認は1人平均6分以内が目安です。',
      },
      {
        id: 'faq-4',
        question: '写真は何枚もらえますか？',
        answer: '3枚を後日、ギガファイル便の個別リンクでお送りします。',
      },
      {
        id: 'faq-5',
        question: '支払い方法は？',
        answer:
          'PayPayでの前払い、または当日に現金でお支払いください。受付をスムーズにするためPayPay前払いを推奨しています。当日現金の場合は、できるだけお釣りが出ないようご協力をお願いします。',
      },
      {
        id: 'faq-7',
        question: '遅刻や欠席をする場合は？',
        answer:
          '分かった時点で主催者へご連絡ください。遅刻した場合、当日の進行状況によって撮影時間が短くなることがあります。',
      },
      {
        id: 'faq-8',
        question: '撮影した写真は主催者のSNSに掲載されますか？',
        answer:
          '申込時に「SNS掲載・商談等での提示に同意」「商談等での非公開提示のみ同意」「どちらも同意しない」の3択から選べます。同意なく公開掲載することはありません。',
      },
      {
        id: 'faq-9',
        question: '12/27以外の日や場所で撮影したいのですが、可能ですか？',
        answer:
          'はい。別日・別場所での撮影も承っています。15分の事前相談に「要件：別日での撮影希望」とご記入のうえ、ご登録をお願いいたします。',
        linkLabel: '15分の事前相談はこちらから予約する',
        linkHref: 'https://calendar.app.google/JuLqTruDACfB8pL58',
      },
    ] satisfies FaqItem[],
  },
  finalCta: {
    heading: '次にプロフィール写真が必要になる前に。',
    description: 'SNS、登壇、ビジコン、応募。挑戦の入口で迷わない一枚を、12月27日に撮りませんか。',
    cta: '撮影枠を予約する',
    note: '定員30名（各枠5名想定）・事前予約制',
  },
  applicationForm: {
    eyebrow: 'APPLICATION FORM',
    heading: '参加申込フォーム',
    description:
      'ご希望の30分枠を選んでお申し込みください。申込後は案内に沿って参加者用LINEグループへご参加いただき、当日の詳細とリマインドをお送りします。',
    iframeTitle: '学生宣材写真撮影会 参加申込フォーム',
    externalLinkLead: 'フォームが表示されにくい場合は、別タブから開いてお申し込みください。',
    externalLinkLabel: 'Googleフォームを別タブで開く',
    directLinkHeading: 'Googleフォームからお申し込みください',
    directLinkDescription:
      '下のボタンから参加申込フォームを開き、希望枠と必要事項を入力してください。',
    directLinkCta: '申込フォームを開く',
    pendingBadge: '申込フォーム準備中（公開用URL設定後に自動表示されます）',
    pendingHeading: 'ただいま申込フォームの公開準備を進めています',
    pendingDescription:
      '一般公開用フォームURLの設定が完了次第、この場所に申込フォームが自動で表示されます。',
    summaryTitle: '申込時に確認する内容',
    summaryItems: [
      '希望の撮影枠（全6枠・30分枠から1つ選択）',
      '参加費：2,000円（PayPay前払い推奨／当日現金可・お釣りなしにご協力ください）',
      '撮影時間：1人6分程度目安（30分枠内で完結）',
      '写真利用の同意範囲（申込時に3択から選択・同意なく公開しません）',
    ],
    fallbackSlotsCta: '予約枠をもう一度確認する',
    contactHeading: 'お問い合わせ・事前相談',
  } satisfies ApplicationFormCopy,
  footer: {
    privacyNote:
      'お申し込み情報はGoogleフォームにて収集し、当日の連絡および写真納品にのみ使用します。撮影写真の作例利用は申込時の同意範囲（3択）に従い、同意なく公開することはありません。',
    copyright: '© 2026 学生宣材写真撮影会',
  },
} as const;
