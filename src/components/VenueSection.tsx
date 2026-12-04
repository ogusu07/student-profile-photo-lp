import { ExternalLink, MapPin, Train } from 'lucide-react';
import { eventConfig, getVenueAddressDisplay } from '../data/eventConfig';
import { siteCopy } from '../data/siteCopy';
import { RevealOnScroll } from './RevealOnScroll';

export function VenueSection() {
  const fullAddress = getVenueAddressDisplay(eventConfig.venue);

  return (
    <section id="venue" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="text-[14px] font-bold tracking-wider text-[#5B8DEF]">{siteCopy.venue.eyebrow}</p>
            <h2 className="mt-2 text-[26px] font-bold tracking-tight text-[#162B4D] md:text-[36px]">
              {siteCopy.venue.heading}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.75] text-[#4B5568]">{siteCopy.venue.description}</p>
          </div>

          <div className="surface-card mt-8 grid grid-cols-1 gap-6 p-6 md:grid-cols-12 md:p-8">
            <div className="md:col-span-7">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EEF4FF] text-[#162B4D]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[22px] font-bold text-[#162B4D]">{eventConfig.venue.name}</h3>
                  <p className="mt-1.5 text-[15px] text-[#172033]">{fullAddress}</p>
                  {!eventConfig.venue.floorConfirmed && (
                    <p className="mt-1.5 text-[14px] text-[#4B5568]">{siteCopy.venue.floorPendingNote}</p>
                  )}
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {eventConfig.venue.accessRoutes.map((route) => (
                  <li key={route} className="flex items-center gap-2.5 text-[15px] font-medium text-[#172033]">
                    <Train className="h-4 w-4 shrink-0 text-[#5B8DEF]" aria-hidden="true" />
                    <span>{route}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={eventConfig.venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-[15px] sm:w-auto"
                >
                  <span>{siteCopy.venue.googleMapsLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={eventConfig.venue.officialSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full text-[15px] sm:w-auto"
                >
                  <span>当日の会場（公式サイト）</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Lightweight station-distance visual card (avoids heavy third-party map JS on mobile) */}
            <div className="flex flex-col justify-between rounded-[18px] border border-[#E5EAF2] bg-[#F8FAFC] p-5 md:col-span-5">
              <div>
                <p className="text-[14px] font-bold text-[#162B4D]">最寄り駅からの目安</p>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between rounded-xl border border-[#E5EAF2] bg-white px-4 py-3">
                    <div>
                      <p className="text-[15px] font-bold text-[#162B4D]">四ツ谷駅（麹町口）</p>
                      <p className="text-[14px] text-[#4B5568]">JR中央線・総武線 / 東京メトロ</p>
                    </div>
                    <span className="rounded-full bg-[#EEF4FF] px-3 py-1 text-[14px] font-bold text-[#162B4D]">
                      徒歩2分
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#E5EAF2] bg-white px-4 py-3">
                    <div>
                      <p className="text-[15px] font-bold text-[#162B4D]">麹町駅</p>
                      <p className="text-[14px] text-[#4B5568]">東京メトロ有楽町線</p>
                    </div>
                    <span className="rounded-full bg-[#F5F3FF] px-3 py-1 text-[14px] font-bold text-[#162B4D]">
                      徒歩4分
                    </span>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[14px] text-[#4B5568]">
                ※ 詳しい道順は「{siteCopy.venue.googleMapsLabel}」よりご確認ください。
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
