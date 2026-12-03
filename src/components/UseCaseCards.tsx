import { Briefcase, IdCard, Mic, Presentation, User } from 'lucide-react';
import { siteCopy } from '../data/siteCopy';
import type { UseCaseItem } from '../types/event';
import { RevealOnScroll } from './RevealOnScroll';

const iconMap: Record<UseCaseItem['icon'], typeof User> = {
  user: User,
  presentation: Presentation,
  mic: Mic,
  briefcase: Briefcase,
  idCard: IdCard,
};

export function UseCaseCards() {
  return (
    <section id="use-cases" className="scroll-mt-20 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="text-[14px] font-bold tracking-wider text-[#5B8DEF]">{siteCopy.useCases.eyebrow}</p>
            <h2 className="mt-2 text-[26px] font-bold tracking-tight text-[#162B4D] md:text-[36px]">
              {siteCopy.useCases.heading}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.75] text-[#4B5568]">{siteCopy.useCases.description}</p>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {siteCopy.useCases.items.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <li key={item.id} className="surface-card surface-card-interactive p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5F3FF] text-[#162B4D]">
                    <Icon className="h-5 w-5 text-[#5B8DEF]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold text-[#162B4D]">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-[#4B5568]">{item.description}</p>
                </li>
              );
            })}
          </ul>
        </RevealOnScroll>
      </div>
    </section>
  );
}
