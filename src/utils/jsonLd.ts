import type { EventConfig } from '../types/event';

/**
 * Schema.org Event 構造化データ（JSON-LD）を eventConfig から生成する。
 * 会場フロアが未確定（floorConfirmed: false）の間は階数を含めない。
 */
export function buildEventJsonLd(config: EventConfig): Record<string, unknown> {
  const streetAddress =
    config.venue.floorConfirmed && config.venue.floor
      ? `${config.venue.addressBase} ${config.venue.floor}`
      : config.venue.addressBase;

  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: config.eventName,
    description: config.seo.description,
    startDate: config.date.startIso,
    endDate: config.date.endIso,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: config.venue.name,
      address: {
        '@type': 'PostalAddress',
        postalCode: config.venue.postalCode.replace('〒', ''),
        addressCountry: 'JP',
        addressRegion: '東京都',
        addressLocality: '千代田区',
        streetAddress,
      },
    },
    organizer: {
      '@type': 'Person',
      name: config.organizerName,
    },
    offers: {
      '@type': 'Offer',
      price: String(config.pricing.amount),
      priceCurrency: config.pricing.currency,
      availability: 'https://schema.org/InStock',
      ...(config.form.publicUrl ? { url: config.form.publicUrl } : {}),
    },
  };
}
