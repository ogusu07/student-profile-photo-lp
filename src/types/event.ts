export interface TimeSlot {
  id: string;
  label: string;
  startTime: string;
  endTime: string;
  statusText: string;
}

export interface VenueConfig {
  name: string;
  postalCode: string;
  addressBase: string;
  /** 会場フロア確認完了まで null のままにする（推測記載しない） */
  floor: string | null;
  floorConfirmed: boolean;
  accessRoutes: string[];
  officialAccessUrl: string;
  officialSiteUrl: string;
  googleMapsUrl: string;
}

export interface PortraitAsset {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  styleTag: string;
  isSample: boolean;
}

export interface EventFormConfig {
  url: string;
  publicUrl: string | null;
  embedUrl: string | null;
  isPlaceholder: boolean;
  isEmbeddable: boolean;
  openInNewTab: boolean;
  providerNote: string;
}

export interface EventConfig {
  eventName: string;
  organizerName: string;
  cameraModel: string;
  date: {
    isoDate: string;
    display: string;
    shortDisplay: string;
    venueHours: string;
    receptionRange: string;
    startIso: string;
    endIso: string;
  };
  pricing: {
    amount: number;
    currency: 'JPY';
    display: string;
    taxNote: string | null;
    paymentMethods: string;
    paymentRecommendation: string;
  };
  delivery: {
    photoCount: number;
    photoCountDisplay: string;
    shootingDuration: string;
    slotDuration: string;
    capacity: string;
    method: string;
    estimatedDays: string | null;
  };
  timeSlots: TimeSlot[];
  venue: VenueConfig;
  form: EventFormConfig;
  contact: {
    label: string;
    href: string | null;
    note: string;
  };
  images: {
    heroPortraits: PortraitAsset[];
    ogImage: string;
  };
  seo: {
    title: string;
    description: string;
    ogTitle: string;
  };
}

export interface UseCaseItem {
  id: 'sns' | 'bizcon' | 'speaker' | 'intern' | 'portfolio';
  icon: 'user' | 'presentation' | 'mic' | 'briefcase' | 'idCard';
  title: string;
  description: string;
  previewImage: string;
  previewAlt: string;
  previewCaption: string;
  recommendedStyle: string;
  shootingTip: string;
}

export interface FeatureItem {
  id: string;
  icon: 'compass' | 'sparkles' | 'clock' | 'wallet';
  title: string;
  description: string;
}

export interface FlowStepItem {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface ApplicationFormCopy {
  eyebrow: string;
  heading: string;
  description: string;
  iframeTitle: string;
  externalLinkLead: string;
  externalLinkLabel: string;
  directLinkHeading: string;
  directLinkDescription: string;
  directLinkCta: string;
  pendingBadge: string;
  pendingHeading: string;
  pendingDescription: string;
  summaryTitle: string;
  summaryItems: readonly string[];
  fallbackSlotsCta: string;
  contactHeading: string;
}
