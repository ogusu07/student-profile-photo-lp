import { CheckCircle2 } from 'lucide-react';
import { siteCopy } from '../data/siteCopy';
import { RevealOnScroll } from './RevealOnScroll';

export function FlowSteps() {
  return (
    <section id="flow" className="scroll-mt-20 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="text-[14px] font-bold tracking-wider text-[#5B8DEF]">{siteCopy.flow.eyebrow}</p>
            <h2 className="mt-2 text-[26px] font-bold tracking-tight text-[#162B4D] md:text-[36px]">
              {siteCopy.flow.heading}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.75] text-[#4B5568]">{siteCopy.flow.description}</p>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-5 md:gap-4">
            {siteCopy.flow.steps.map((item) => (
              <li key={item.step} className="surface-card flex flex-col p-5">
                <span className="inline-flex w-fit items-center rounded-full bg-[#EEF4FF] px-3 py-1 text-[14px] font-bold text-[#162B4D]">
                  STEP {item.step}
                </span>
                <h3 className="mt-3.5 text-[17px] font-bold text-[#162B4D]">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-[#4B5568]">{item.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex items-start gap-3 rounded-[18px] border border-[#D8E3F8] bg-[#F5F8FF] p-4 sm:p-5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2F855A]" aria-hidden="true" />
            <p className="text-[15px] font-medium text-[#162B4D]">{siteCopy.flow.note}</p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
