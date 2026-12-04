import { useState } from 'react';
import { ArrowRight, Camera, ExternalLink, Menu, X } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import { siteCopy } from '../data/siteCopy';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5EAF2] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-5 md:h-[72px] md:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[15px] font-bold tracking-tight text-[#162B4D] md:text-base"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#162B4D] text-white">
            <Camera className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>{eventConfig.eventName}</span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-5 md:flex" aria-label="メインナビゲーション">
          {siteCopy.nav.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[15px] font-medium text-[#4B5568] transition-colors hover:text-[#162B4D]"
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-2.5">
            <a
              href="#apply"
              className="btn-primary !min-h-[44px] !px-5 !py-2.5 text-[14px]"
            >
              <span>{siteCopy.nav.ctaDesktop}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            {eventConfig.contact.href && (
              <a
                href={eventConfig.contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary hidden !min-h-[44px] !px-4 !py-2.5 text-[14px] lg:inline-flex"
              >
                <span>ご相談はこちらから!!</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </nav>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#apply"
            className="btn-primary !min-h-[44px] !px-4 !py-2 text-[14px]"
          >
            {siteCopy.nav.ctaMobile}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5EAF2] bg-white text-[#162B4D] transition-colors hover:bg-[#F3F6FB]"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible menu */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="モバイルナビゲーション"
          className="border-t border-[#E5EAF2] bg-white px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {siteCopy.nav.links.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-[15px] font-medium text-[#172033] hover:bg-[#F3F6FB]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            {eventConfig.contact.href && (
              <li className="pt-2">
                <a
                  href={eventConfig.contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="btn-secondary !min-h-[44px] w-full text-[14px]"
                >
                  <span>ご相談はこちらから!!</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
