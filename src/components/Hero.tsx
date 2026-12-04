import { ArrowRight, ChevronDown, ExternalLink } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import { siteCopy } from '../data/siteCopy';

export function Hero() {
  const [mainPortrait, subPortrait1, subPortrait2] = eventConfig.images.heroPortraits;
  const hasSamplePortrait = eventConfig.images.heroPortraits.some((portrait) => portrait.isSample);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-[#F8FAFC] pt-8 pb-16 md:pt-14 md:pb-24"
    >
      {/* Subtle soft ambient accents (no neon / AI gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#A78BFA]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#5B8DEF]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1160px] px-5 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait showcase: first on mobile (写真→コピー→CTA), right (~45%) on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="mx-auto max-w-[420px] lg:max-w-none">
              <div className="grid grid-cols-12 items-end gap-3 sm:gap-4">
                {mainPortrait && (
                  <figure className="col-span-7 overflow-hidden rounded-[22px] border border-[#E5EAF2] bg-white shadow-[0_8px_28px_rgba(22,43,77,0.08)]">
                    <img
                      src={mainPortrait.src}
                      alt={mainPortrait.alt}
                      width={mainPortrait.width}
                      height={mainPortrait.height}
                      fetchPriority="high"
                      className="aspect-[3/4] w-full object-cover object-top"
                    />
                  </figure>
                )}

                <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                  {subPortrait1 && (
                    <figure className="overflow-hidden rounded-[18px] border border-[#E5EAF2] bg-white shadow-[0_6px_20px_rgba(22,43,77,0.06)]">
                      <img
                        src={subPortrait1.src}
                        alt={subPortrait1.alt}
                        width={subPortrait1.width}
                        height={subPortrait1.height}
                        loading="eager"
                        className="aspect-[3/4] w-full object-cover object-top"
                      />
                    </figure>
                  )}
                  {subPortrait2 && (
                    <figure className="overflow-hidden rounded-[18px] border border-[#E5EAF2] bg-white shadow-[0_6px_20px_rgba(22,43,77,0.06)]">
                      <img
                        src={subPortrait2.src}
                        alt={subPortrait2.alt}
                        width={subPortrait2.width}
                        height={subPortrait2.height}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </figure>
                  )}
                </div>
              </div>
              <p className="mt-3 text-right text-[14px] text-[#4B5568]">
                スーツ・ビジカジ・私服まで、用途に合わせて撮影します
              </p>
              {hasSamplePortrait && (
                <p className="mt-1 text-right text-[13px] text-[#4B5568]">
                  {siteCopy.hero.sampleNote}
                </p>
              )}
            </div>
          </div>

          {/* Copy & CTAs: second on mobile, left (~55%) on desktop */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8E3F8] bg-[#EEF4FF] px-4 py-1.5 text-[14px] font-bold text-[#162B4D]">
              <span className="h-2 w-2 rounded-full bg-[#5B8DEF]" aria-hidden="true" />
              <span>{siteCopy.hero.badge}</span>
            </div>

            <h1 className="mt-5 text-[34px] leading-[1.24] font-bold tracking-tight text-[#162B4D] sm:text-[42px] lg:text-[52px] lg:leading-[1.18]">
              {siteCopy.hero.heading}
            </h1>

            <p className="mt-5 max-w-[36rem] text-[16px] leading-[1.75] text-[#4B5568] sm:text-[18px]">
              {siteCopy.hero.description}
            </p>

            {/* Quick summary chips */}
            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="イベント要点">
              {siteCopy.hero.chips.map((chip) => (
                <li
                  key={chip}
                  className="inline-flex items-center rounded-full border border-[#E5EAF2] bg-white px-3.5 py-1.5 text-[14px] font-semibold text-[#162B4D]"
                >
                  {chip}
                </li>
              ))}
            </ul>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#apply"
                className="btn-primary w-full text-[16px] sm:w-auto sm:px-8"
              >
                <span>{siteCopy.hero.primaryCta}</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
              {eventConfig.contact.href && (
                <a
                  href={eventConfig.contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full text-[15px] sm:w-auto"
                >
                  <span>ご相談はこちらから!!</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a href="#overview" className="btn-secondary w-full text-[15px] sm:w-auto">
                <span>{siteCopy.hero.secondaryCta}</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-3 text-[14px] text-[#4B5568]">
              {eventConfig.form.providerNote}・定員{eventConfig.delivery.capacity}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
