import { siteCopy } from '../data/siteCopy';
import { RevealOnScroll } from './RevealOnScroll';

export function FeatureCards() {
  return (
    <section id="features" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <RevealOnScroll>
          <div className="max-w-3xl">
            <p className="text-[14px] font-bold tracking-wider text-[#5B8DEF]">
              {siteCopy.features.eyebrow}
            </p>
            <h2 className="mt-2 text-[26px] font-bold tracking-tight text-[#162B4D] md:text-[36px]">
              {siteCopy.features.heading}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.75] text-[#4B5568]">
              {siteCopy.features.description}
            </p>
          </div>

          <div className="mt-10 max-w-4xl divide-y divide-[#E5EAF2] border-y border-[#E5EAF2]">
            {siteCopy.features.items.map((item) => (
              <div key={item.id} className="py-7 first:pt-8 last:pb-8 md:py-9">
                <p className="text-[16px] leading-[1.9] text-[#4B5568] sm:text-[17px] md:text-[18px]">
                  <strong className="mr-1.5 inline text-[22px] leading-[1.45] font-bold tracking-tight text-[#162B4D] sm:text-[26px] md:text-[28px]">
                    {item.title}
                  </strong>
                  <span>{item.description}</span>
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
