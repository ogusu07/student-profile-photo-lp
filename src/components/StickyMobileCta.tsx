import { ArrowRight } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import { siteCopy } from '../data/siteCopy';

export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5EAF2] bg-white/95 px-4 py-3 shadow-[0_-4px_18px_rgba(22,43,77,0.08)] backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-[540px] items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[14px] font-bold text-[#162B4D]">
            {eventConfig.date.shortDisplay}・{eventConfig.pricing.display}
          </p>
          <p className="truncate text-[14px] text-[#4B5568]">
            {eventConfig.delivery.slotDuration}・{eventConfig.delivery.photoCountDisplay}納品
          </p>
        </div>
        <a
          href="#apply"
          className="btn-primary !min-h-[46px] shrink-0 !px-5 !py-2.5 text-[14px]"
        >
          <span>{siteCopy.hero.primaryCta}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
