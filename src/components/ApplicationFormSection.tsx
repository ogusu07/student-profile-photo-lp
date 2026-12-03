import { ArrowUp, CheckCircle2, Clock, ExternalLink, Mail } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import { siteCopy } from '../data/siteCopy';
import { RevealOnScroll } from './RevealOnScroll';

export function ApplicationFormSection() {
  const { form, contact } = eventConfig;
  const copy = siteCopy.applicationForm;

  const isEmbedMode = form.isEmbeddable && Boolean(form.embedUrl);
  const isDirectLinkMode = !isEmbedMode && !form.isPlaceholder && Boolean(form.publicUrl);

  return (
    <section id="apply" className="scroll-mt-20 bg-[#F8FAFC] pt-4 pb-16 md:pt-6 md:pb-24">
      <div className="mx-auto max-w-[920px] px-5 md:px-8">
        <RevealOnScroll>
          <div className="text-center">
            <p className="text-[14px] font-bold tracking-wider text-[#5B8DEF]">{copy.eyebrow}</p>
            <h2 className="mt-2 text-[26px] font-bold tracking-tight text-[#162B4D] md:text-[36px]">
              {copy.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[16px] leading-[1.75] text-[#4B5568]">
              {copy.description}
            </p>
          </div>

          <div className="mt-8">
            {isEmbedMode && form.embedUrl ? (
              /* モードA: 一般公開 /viewform URL 設定時（安全な iframe 埋め込み） */
              <div className="form-embed-shell">
                <div className="form-embed-header">
                  <p className="text-[14px] font-medium text-[#4B5568]">{form.providerNote}</p>
                  {form.publicUrl && (
                    <a
                      href={form.publicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="form-embed-external-link"
                    >
                      <span>{copy.externalLinkLabel}</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="form-embed-frame-wrap">
                  <iframe
                    src={form.embedUrl}
                    title={copy.iframeTitle}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="form-embed-frame"
                  />
                </div>

                {form.publicUrl && (
                  <div className="form-embed-footer">
                    <p className="text-[14px] text-[#4B5568]">{copy.externalLinkLead}</p>
                    <a
                      href={form.publicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="form-embed-external-link"
                    >
                      <span>{copy.externalLinkLabel}</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            ) : isDirectLinkMode && form.publicUrl ? (
              /* モードB: forms.gle 短縮URL等（埋め込み不可・安全な外部リンクのみ） */
              <div className="form-fallback-card">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-[20px] font-bold tracking-tight text-[#162B4D] sm:text-[24px]">
                      {copy.directLinkHeading}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.75] text-[#4B5568] sm:text-[16px]">
                      {copy.directLinkDescription}
                    </p>
                  </div>

                  <div className="form-fallback-summary">
                    <p className="text-[14px] font-bold text-[#162B4D]">{copy.summaryTitle}</p>
                    <ul className="mt-3 space-y-2.5">
                      {copy.summaryItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#172033] sm:text-[15px]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#5B8DEF]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="form-fallback-actions">
                    <a
                      href={form.publicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full sm:w-auto sm:px-8"
                    >
                      <span>{copy.directLinkCta}</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                    <a href="#slots" className="btn-secondary w-full sm:w-auto">
                      <ArrowUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{copy.fallbackSlotsCta}</span>
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              /* モードC: 仮値・未公開・不正URL時（iframe・仮URLリンクは一切出力しない） */
              <div className="form-fallback-card" role="status" aria-live="polite">
                <div className="space-y-6">
                  <div>
                    <span className="form-fallback-badge">
                      <Clock className="h-4 w-4 shrink-0 text-[#5B8DEF]" aria-hidden="true" />
                      <span>{copy.pendingBadge}</span>
                    </span>
                    <h3 className="mt-4 text-[20px] font-bold tracking-tight text-[#162B4D] sm:text-[24px]">
                      {copy.pendingHeading}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.75] text-[#4B5568] sm:text-[16px]">
                      {copy.pendingDescription}
                    </p>
                  </div>

                  <div className="form-fallback-summary">
                    <p className="text-[14px] font-bold text-[#162B4D]">{copy.summaryTitle}</p>
                    <ul className="mt-3 space-y-2.5">
                      {copy.summaryItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#172033] sm:text-[15px]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#5B8DEF]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="form-fallback-actions">
                    <a href="#slots" className="btn-secondary w-full sm:w-auto">
                      <ArrowUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{copy.fallbackSlotsCta}</span>
                    </a>
                  </div>

                  <div className="border-t border-[#E5EAF2] pt-5">
                    <p className="flex items-center gap-2 text-[14px] font-bold text-[#162B4D]">
                      <Mail className="h-4 w-4 shrink-0 text-[#5B8DEF]" aria-hidden="true" />
                      <span>{copy.contactHeading}</span>
                    </p>
                    <p className="mt-1.5 text-[14px] text-[#4B5568]">
                      {contact.href ? (
                        <a
                          href={contact.href}
                          className="font-semibold text-[#162B4D] underline underline-offset-4 hover:text-[#5B8DEF]"
                        >
                          {contact.label}
                        </a>
                      ) : (
                        <span>{contact.label}</span>
                      )}
                    </p>
                    <p className="mt-1 text-[14px] leading-[1.65] text-[#4B5568]">{contact.note}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
