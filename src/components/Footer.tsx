import { eventConfig } from '../data/eventConfig';
import { siteCopy } from '../data/siteCopy';

export function Footer() {
  return (
    <footer className="border-t border-[#E5EAF2] bg-white pt-12 pb-28 md:pb-12">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[18px] font-bold text-[#162B4D]">{eventConfig.eventName}</p>
            <dl className="mt-3 space-y-1.5 text-[14px] text-[#4B5568]">
              <div className="flex gap-2">
                <dt className="font-semibold text-[#172033]">開催日：</dt>
                <dd>{eventConfig.date.display}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold text-[#172033]">会場：</dt>
                <dd>
                  {eventConfig.venue.name}（麹町サイトビル
                  {eventConfig.venue.floorConfirmed && eventConfig.venue.floor ? eventConfig.venue.floor : ''}）
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold text-[#172033]">主催・撮影：</dt>
                <dd>{eventConfig.organizerName}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold text-[#172033]">撮影機材：</dt>
                <dd>{eventConfig.cameraModel}</dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-7">
            <p className="text-[14px] font-bold text-[#162B4D]">お問い合わせ</p>
            <p className="mt-2 text-[14px] text-[#4B5568]">
              {eventConfig.contact.href ? (
                <a
                  href={eventConfig.contact.href}
                  target={eventConfig.contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={eventConfig.contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="font-semibold text-[#162B4D] underline underline-offset-4 hover:text-[#5B8DEF]"
                >
                  {eventConfig.contact.label}
                </a>
              ) : (
                <span>{eventConfig.contact.label}</span>
              )}
            </p>
            <p className="mt-1.5 text-[14px] leading-[1.65] text-[#4B5568]">{eventConfig.contact.note}</p>
            <p className="mt-4 text-[14px] leading-[1.65] text-[#4B5568]">{siteCopy.footer.privacyNote}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-[#E5EAF2] pt-6 text-[14px] text-[#4B5568]">
          <p>{siteCopy.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
