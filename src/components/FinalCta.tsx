import { ArrowRight, ExternalLink } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import { siteCopy } from '../data/siteCopy';
import { RevealOnScroll } from './RevealOnScroll';

export function FinalCta() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-[24px] bg-[#162B4D] px-6 py-12 text-center text-white shadow-[0_12px_36px_rgba(22,43,77,0.16)] sm:px-10 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#A78BFA]/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#5B8DEF]/20 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <p className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1 text-[14px] font-semibold text-[#D8E5FF]">
                {siteCopy.finalCta.note}
              </p>
              <h2 className="mt-5 text-[28px] leading-[1.3] font-bold tracking-tight sm:text-[36px]">
                {siteCopy.finalCta.heading}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.75] text-[#DCE6F9] sm:text-[17px]">
                {siteCopy.finalCta.description}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3">
                <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
                  <a
                    href="#apply"
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[16px] font-bold text-[#162B4D] shadow-md transition-all hover:bg-[#EEF4FF] active:scale-[0.98] sm:w-auto sm:px-10"
                  >
                    <span>{siteCopy.finalCta.cta}</span>
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </a>
                  {eventConfig.contact.href && (
                    <a
                      href={eventConfig.contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-[15px] font-bold text-white transition-all hover:bg-white/20 active:scale-[0.98] sm:w-auto"
                    >
                      <span>ご相談はこちらから!!</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <p className="text-[14px] text-[#C7DAFF]">{eventConfig.form.providerNote}</p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
