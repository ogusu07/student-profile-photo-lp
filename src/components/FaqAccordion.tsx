import { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { siteCopy } from '../data/siteCopy';
import { RevealOnScroll } from './RevealOnScroll';

export function FaqAccordion() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'faq-1': true,
  });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="faq" className="scroll-mt-20 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <RevealOnScroll>
          <div className="mx-auto max-w-3xl">
            <p className="text-[14px] font-bold tracking-wider text-[#5B8DEF]">{siteCopy.faq.eyebrow}</p>
            <h2 className="mt-2 text-[26px] font-bold tracking-tight text-[#162B4D] md:text-[36px]">
              {siteCopy.faq.heading}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.75] text-[#4B5568]">{siteCopy.faq.description}</p>

            <div className="mt-8 space-y-3">
              {siteCopy.faq.items.map((item) => {
                const isOpen = Boolean(openIds[item.id]);
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-button`;

                return (
                  <div key={item.id} className="surface-card overflow-hidden">
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-[16px] font-bold text-[#162B4D] transition-colors hover:bg-[#F8FAFC] sm:px-6"
                      >
                        <span className="flex items-start gap-3">
                          <span className="mt-0.5 text-[15px] font-bold text-[#5B8DEF]" aria-hidden="true">
                            Q.
                          </span>
                          <span>{item.question}</span>
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#4B5568] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#162B4D]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="border-t border-[#E5EAF2] bg-[#FAFBFD] px-5 py-4 sm:px-6"
                    >
                      <div className="flex items-start gap-3 text-[15px] leading-[1.75] text-[#172033]">
                        <span className="mt-0.5 text-[15px] font-bold text-[#A78BFA]" aria-hidden="true">
                          A.
                        </span>
                        <div className="space-y-3">
                          <p>{item.answer}</p>
                          {item.linkHref && item.linkLabel && (
                            <a
                              href={item.linkHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-secondary !min-h-[42px] !px-4 !py-2 text-[14px]"
                            >
                              <span>{item.linkLabel}</span>
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
