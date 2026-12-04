import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  IdCard,
  Mic,
  Presentation,
  User,
  X,
} from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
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

function UseCasePreviewVisual({ item }: { item: UseCaseItem }) {
  if (item.id === 'sns') {
    return (
      <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white shadow-[0_12px_32px_rgba(22,43,77,0.1)]">
        <div className="h-20 bg-gradient-to-r from-[#162B4D] via-[#254476] to-[#5B8DEF]" />
        <div className="px-5 pb-5">
          <div className="-mt-11 h-22 w-22 overflow-hidden rounded-full border-4 border-white bg-white shadow-sm">
            <img
              src={item.previewImage}
              alt={item.previewAlt}
              width={896}
              height={1200}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <p className="mt-3 text-[16px] font-bold text-[#162B4D]">Taro Yamada</p>
          <p className="text-[13px] text-[#4B5568]">@taro_student_dev</p>
          <p className="mt-2 text-[13px] leading-[1.6] text-[#4B5568]">
            大学3年 / 学生団体・プロダクト開発。ビジコン挑戦中。
          </p>
        </div>
      </div>
    );
  }

  if (item.id === 'bizcon') {
    return (
      <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white shadow-[0_12px_32px_rgba(22,43,77,0.1)]">
        <div className="flex items-center justify-between border-b border-[#E5EAF2] bg-[#162B4D] px-4 py-2.5 text-[12px] font-semibold text-[#DCE6F9]">
          <span>BUSINESS CONTEST 2026</span>
          <span>TEAM PROFILE</span>
        </div>
        <div className="grid grid-cols-12 items-center gap-4 p-5">
          <div className="col-span-5 overflow-hidden rounded-xl border border-[#E5EAF2]">
            <img
              src={item.previewImage}
              alt={item.previewAlt}
              width={896}
              height={1200}
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </div>
          <div className="col-span-7">
            <span className="inline-block rounded-full bg-[#EEF4FF] px-2.5 py-0.5 text-[11px] font-bold text-[#162B4D]">
              代表 / 企画担当
            </span>
            <p className="mt-2 text-[16px] font-bold text-[#162B4D]">佐藤 健太</p>
            <p className="mt-1 text-[12px] leading-[1.6] text-[#4B5568]">
              〇〇大学 経済学部3年。課題検証・サービス設計を担当。
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (item.id === 'speaker') {
    return (
      <div className="mx-auto w-full max-w-[350px] overflow-hidden rounded-2xl border border-[#E5EAF2] bg-[#162B4D] text-white shadow-[0_14px_34px_rgba(22,43,77,0.18)]">
        <div className="grid grid-cols-12 items-stretch">
          <div className="col-span-6 p-5 flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#DCE6F9]">
                SPEAKER
              </span>
              <p className="mt-3 text-[15px] leading-[1.45] font-bold">
                学生スタートアップ
                <br />
                LT登壇イベント
              </p>
            </div>
            <div className="mt-4 border-t border-white/20 pt-3">
              <p className="text-[14px] font-bold">鈴木 結衣</p>
              <p className="text-[12px] text-[#C7DAFF]">学生団体 共同代表</p>
            </div>
          </div>
          <div className="col-span-6">
            <img
              src={item.previewImage}
              alt={item.previewAlt}
              width={896}
              height={1200}
              className="h-full min-h-[220px] w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  if (item.id === 'intern') {
    return (
      <div className="mx-auto w-full max-w-[330px] overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white p-5 shadow-[0_12px_32px_rgba(22,43,77,0.1)]">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#E5EAF2]">
            <img
              src={item.previewImage}
              alt={item.previewAlt}
              width={896}
              height={1200}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div>
            <span className="inline-block rounded-full bg-[#F5F3FF] px-2.5 py-0.5 text-[11px] font-bold text-[#162B4D]">
              INTERN PROFILE
            </span>
            <p className="mt-1.5 text-[16px] font-bold text-[#162B4D]">高橋 美咲</p>
            <p className="text-[12px] text-[#4B5568]">〇〇大学 3年 / マーケティング志望</p>
          </div>
        </div>
        <div className="mt-4 space-y-2 border-t border-[#E5EAF2] pt-3.5">
          <div className="h-2.5 w-4/5 rounded-full bg-[#EEF2F7]" />
          <div className="h-2.5 w-full rounded-full bg-[#EEF2F7]" />
          <div className="h-2.5 w-2/3 rounded-full bg-[#EEF2F7]" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[360px] py-2">
      <div className="relative">
        {/* Subtle back card for tactile physical business-card depth */}
        <div
          aria-hidden="true"
          className="absolute inset-x-3 -bottom-2.5 h-full rounded-[14px] bg-[#162B4D]/90 shadow-md"
        />
        {/* Front 91x55mm proportioned business card */}
        <div className="relative w-full overflow-hidden rounded-[14px] border border-[#DCE4F0] bg-white p-5 shadow-[0_14px_34px_rgba(22,43,77,0.16)]">
          <div className="flex items-stretch justify-between gap-4">
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold tracking-[0.16em] text-[#5B8DEF]">
                  STUDENT CREATOR
                </p>
                <p className="mt-1 text-[18px] leading-tight font-bold tracking-tight text-[#162B4D]">
                  田中 健斗
                </p>
                <p className="mt-0.5 text-[11px] font-medium tracking-wider text-[#64748B]">
                  Kento Tanaka
                </p>
                <p className="mt-1.5 text-[11px] text-[#4B5568]">〇〇大学 3年 / 学生団体 代表</p>
              </div>
              <div className="space-y-0.5 border-t border-[#E5EAF2] pt-2 text-[10px] text-[#4B5568]">
                <p className="truncate">kento.tanaka@example.jp</p>
                <p className="truncate text-[#5B8DEF]">portfolio.example.jp/kento</p>
              </div>
            </div>

            <div className="flex w-[92px] shrink-0 flex-col items-end justify-between gap-1.5 sm:w-[100px]">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[10px] border border-[#E5EAF2] bg-[#F8FAFC]">
                <img
                  src={item.previewImage}
                  alt={item.previewAlt}
                  width={896}
                  height={1200}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="text-[9px] font-semibold tracking-widest text-[#94A3B8]">91 × 55 mm</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function UseCaseCards() {
  const items = siteCopy.useCases.items;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  };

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
            <p className="mt-2 text-[14px] font-medium text-[#5B8DEF]">
              各カードをタップすると、活用イメージをプレビューできます。
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {items.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="surface-card surface-card-interactive group flex h-full w-full cursor-pointer flex-col p-6 text-left"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5F3FF] text-[#162B4D]">
                      <Icon className="h-5 w-5 text-[#5B8DEF]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-[18px] font-bold text-[#162B4D]">{item.title}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-[1.7] text-[#4B5568]">{item.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5B8DEF] transition-transform group-hover:translate-x-0.5">
                      <span>活用イメージを見る</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </RevealOnScroll>
      </div>

      {/* Editorial 2-column split modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="usecase-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/65 p-3 backdrop-blur-[2px] sm:p-5"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative grid max-h-[92vh] w-full max-w-[900px] grid-cols-1 overflow-y-auto rounded-[24px] bg-white shadow-[0_24px_64px_rgba(15,23,42,0.32)] md:grid-cols-2"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Left visual stage */}
            <div className="flex flex-col items-center justify-center bg-[#EEF2F7] px-5 py-7 sm:px-7 sm:py-8">
              <UseCasePreviewVisual item={activeItem} />
              <p className="mt-4 text-center text-[13px] font-medium text-[#4B5568]">
                {activeItem.previewCaption}
              </p>
            </div>

            {/* Right editorial details */}
            <div className="flex flex-col justify-between bg-white p-5 sm:p-6 md:p-7">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[12px] font-bold tracking-[0.14em] text-[#5B8DEF]">
                    USE CASE 0{activeIndex + 1} / 0{items.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="モーダルを閉じる"
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-full px-3 text-[13px] font-semibold tracking-wider text-[#4B5568] transition-colors hover:bg-[#F3F6FB] hover:text-[#162B4D]"
                  >
                    <span>CLOSE</span>
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Previous / Next editorial switcher */}
                <div className="mt-3.5 flex items-center justify-between border-y border-[#E5EAF2] py-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex min-h-[34px] items-center gap-1 text-[12px] font-semibold tracking-wider text-[#4B5568] transition-colors hover:text-[#162B4D]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>PREVIOUS</span>
                  </button>
                  <span className="text-[12px] text-[#94A3B8]">
                    {activeIndex + 1} / {items.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex min-h-[34px] items-center gap-1 text-[12px] font-semibold tracking-wider text-[#4B5568] transition-colors hover:text-[#162B4D]"
                  >
                    <span>NEXT</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <h3
                  id="usecase-modal-title"
                  className="mt-4 text-[20px] leading-[1.35] font-bold tracking-tight text-[#162B4D] sm:text-[22px]"
                >
                  {activeItem.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.7] text-[#4B5568] sm:text-[15px]">
                  {activeItem.description}
                </p>

                <dl className="mt-4 space-y-2.5 rounded-2xl border border-[#E5EAF2] bg-[#F8FAFC] p-3.5 text-[14px]">
                  <div>
                    <dt className="font-bold text-[#162B4D]">おすすめの服装・雰囲気</dt>
                    <dd className="mt-0.5 text-[#4B5568]">{activeItem.recommendedStyle}</dd>
                  </div>
                  <div className="border-t border-[#E5EAF2] pt-2.5">
                    <dt className="font-bold text-[#162B4D]">撮影時のポイント</dt>
                    <dd className="mt-0.5 leading-[1.6] text-[#4B5568]">{activeItem.shootingTip}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <a
                  href="#apply"
                  onClick={() => setActiveIndex(null)}
                  className="btn-primary !min-h-[44px] w-full !py-2.5 text-[14px]"
                >
                  <span>この用途で撮影枠を予約する</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {eventConfig.contact.href && (
                  <a
                    href={eventConfig.contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !min-h-[44px] w-full !py-2.5 text-[14px]"
                  >
                    <span>ご相談はこちらから!!</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
