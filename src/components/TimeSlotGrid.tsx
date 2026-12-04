import { ArrowRight, Clock, ExternalLink } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import { siteCopy } from '../data/siteCopy';
import { RevealOnScroll } from './RevealOnScroll';

export function TimeSlotGrid() {
  return (
    <section id="slots" className="scroll-mt-20 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="text-[14px] font-bold tracking-wider text-[#5B8DEF]">{siteCopy.slots.eyebrow}</p>
            <h2 className="mt-2 text-[26px] font-bold tracking-tight text-[#162B4D] md:text-[36px]">
              {siteCopy.slots.heading}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.75] text-[#4B5568]">
              {eventConfig.date.display}｜{siteCopy.slots.description}
            </p>
          </div>

          {/* 2 columns on small/tablet, 3 columns on desktop; no horizontal scroll */}
          <ul className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {eventConfig.timeSlots.map((slot) => (
              <li key={slot.id} className="surface-card surface-card-interactive p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#F5F3FF] px-3 py-1 text-[14px] font-bold text-[#162B4D]">
                    {slot.label}
                  </span>
                  <span className="text-[14px] font-medium text-[#2F855A]">{slot.statusText}</span>
                </div>
                <p className="mt-3.5 flex items-center gap-2 text-[22px] font-bold tracking-tight text-[#162B4D]">
                  <Clock className="h-5 w-5 text-[#5B8DEF]" aria-hidden="true" />
                  <span>
                    {slot.startTime}〜{slot.endTime}
                  </span>
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#apply"
              className="btn-primary w-full sm:w-auto sm:px-8"
            >
              <span>{siteCopy.slots.cta}</span>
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
            <p className="text-[14px] text-[#4B5568]">{eventConfig.form.providerNote}</p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
