import { Calendar, Clock, Image, MapPin, Users, Wallet } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import { siteCopy } from '../data/siteCopy';
import { RevealOnScroll } from './RevealOnScroll';

export function OverviewGrid() {
  const items = [
    {
      label: '日時',
      value: eventConfig.date.display,
      sub: eventConfig.date.receptionRange,
      icon: Calendar,
      featured: true,
    },
    {
      label: '料金',
      value: eventConfig.pricing.display,
      sub: eventConfig.pricing.paymentMethods,
      icon: Wallet,
      featured: true,
    },
    {
      label: '納品',
      value: eventConfig.delivery.photoCountDisplay,
      sub: eventConfig.delivery.method,
      icon: Image,
      featured: true,
    },
    {
      label: '会場',
      value: eventConfig.venue.name,
      sub: '麹町サイトビル3階（四ツ谷駅徒歩2分）',
      icon: MapPin,
      featured: false,
    },
    {
      label: '所要',
      value: `予約した${eventConfig.delivery.slotDuration}`,
      sub: `撮影は${eventConfig.delivery.shootingDuration}`,
      icon: Clock,
      featured: false,
    },
    {
      label: '定員',
      value: eventConfig.delivery.capacity,
      sub: '事前予約制',
      icon: Users,
      featured: false,
    },
  ];

  return (
    <section id="overview" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="text-[14px] font-bold tracking-wider text-[#5B8DEF]">{siteCopy.overview.eyebrow}</p>
            <h2 className="mt-2 text-[26px] font-bold tracking-tight text-[#162B4D] md:text-[36px]">
              {siteCopy.overview.heading}
            </h2>
            <p className="mt-3 text-[16px] text-[#4B5568]">{siteCopy.overview.description}</p>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`surface-card p-5 sm:p-6 ${
                    item.featured ? 'border-[#C9DAFA] bg-gradient-to-br from-white to-[#F4F8FF]' : ''
                  }`}
                >
                  <dt className="flex items-center gap-2 text-[14px] font-semibold text-[#4B5568]">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                        item.featured ? 'bg-[#162B4D] text-white' : 'bg-[#EEF4FF] text-[#162B4D]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{item.label}</span>
                  </dt>
                  <dd className="mt-3">
                    <p
                      className={`font-bold tracking-tight text-[#162B4D] ${
                        item.featured ? 'text-[22px] sm:text-[24px]' : 'text-[19px] sm:text-[20px]'
                      }`}
                    >
                      {item.value}
                    </p>
                    <p className="mt-1 text-[14px] text-[#4B5568]">{item.sub}</p>
                  </dd>
                </div>
              );
            })}
          </dl>
        </RevealOnScroll>
      </div>
    </section>
  );
}
