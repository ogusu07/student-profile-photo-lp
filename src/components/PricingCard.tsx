import { ArrowDown, Check, CreditCard } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import { siteCopy } from '../data/siteCopy';
import { RevealOnScroll } from './RevealOnScroll';

export function PricingCard() {
  return (
    <section id="pricing" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-3xl">
            <div className="text-left sm:text-center">
              <p className="text-[14px] font-bold tracking-wider text-[#5B8DEF]">{siteCopy.pricing.eyebrow}</p>
              <h2 className="mt-2 text-[26px] font-bold tracking-tight text-[#162B4D] md:text-[36px]">
                {siteCopy.pricing.heading}
              </h2>
            </div>

            <div className="surface-card mt-8 overflow-hidden border-[#C9DAFA]">
              <div className="border-b border-[#E5EAF2] bg-gradient-to-r from-[#162B4D] to-[#223F6F] px-6 py-7 text-white sm:px-8">
                <p className="text-[14px] font-semibold text-[#C7DAFF]">{siteCopy.pricing.cardTitle}</p>
                <div className="mt-2 flex flex-wrap items-baseline gap-2">
                  <p className="text-[40px] leading-none font-bold tracking-tight sm:text-[48px]">
                    {eventConfig.pricing.display}
                  </p>
                  {eventConfig.pricing.taxNote && (
                    <span className="text-[15px] text-[#D8E5FF]">（{eventConfig.pricing.taxNote}）</span>
                  )}
                  <span className="text-[15px] text-[#D8E5FF]">／1名・追加費用なし</span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-[15px] font-bold text-[#162B4D]">料金に含まれる内容</h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {siteCopy.pricing.inclusions.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[15px] text-[#172033]">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#162B4D]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#E5EAF2] bg-[#F8FAFC] p-4">
                  <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-[#5B8DEF]" aria-hidden="true" />
                  <div className="text-[14px] leading-[1.65] text-[#4B5568]">
                    <p className="font-semibold text-[#162B4D]">
                      お支払い：{eventConfig.pricing.paymentMethods}
                    </p>
                    <p className="mt-0.5">{eventConfig.pricing.paymentRecommendation}</p>
                  </div>
                </div>

                <div className="mt-7 flex flex-col items-stretch sm:items-center">
                  <a href="#slots" className="btn-primary w-full sm:w-auto sm:px-10">
                    <span>{siteCopy.pricing.cta}</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
