'use client';
import { useEffect, useRef } from 'react';
import { CrownIcon, HallmarkIcon, DiamondIcon, KarigarIcon, ExchangeIcon } from './Icons';

const usps = [
  {
    icon: CrownIcon,
    title: 'Private VIP Suites',
    desc: 'Dedicated private viewing lounges and bridal stylists at our Jubilee Hills flagship showroom.',
  },
  {
    icon: HallmarkIcon,
    title: '100% BIS 916 Hallmarked',
    desc: 'Every single gold creation carries verifiable government HUID laser hallmarking for purity.',
  },
  {
    icon: DiamondIcon,
    title: 'IGI & GIA Certified',
    desc: 'Independently certified natural diamonds with documented clarity, colour, and cut grades.',
  },
  {
    icon: KarigarIcon,
    title: 'Bespoke Karigar Guild',
    desc: 'Direct consultation with 3rd-generation Hyderabad Karigars to hand-craft custom family heirlooms.',
  },
  {
    icon: ExchangeIcon,
    title: 'Guaranteed Lifetime Value',
    desc: 'Transparent lifetime buyback and 100% gold-exchange guarantee at prevailing market rates.',
  },
];

export default function WhyUsSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cards = el.querySelectorAll('.usp-card');
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          cards.forEach((card, i) => {
            setTimeout(() => {
              (card as HTMLElement).style.opacity = '1';
              (card as HTMLElement).style.transform = 'translateY(0)';
            }, i * 80);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-[#ffffff] relative overflow-hidden" style={{ padding: 'clamp(70px,9vw,130px) clamp(1.5rem,6vw,6rem)' }}>
      {/* Background ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(ellipse, rgba(212,175,55,0.2) 0%, transparent 70%)' }}
      />

      <div className="max-w-[1300px] mx-auto relative z-10">
        <div className="text-center mb-14">
          <p className="eyebrow mb-3 text-[#8c6510]">The Maison Pillars</p>
          <h2 className="font-serif font-light text-[#2a0835]" style={{ fontSize: 'clamp(2.4rem,4.5vw,3.8rem)' }}>
            The <em className="italic text-[#8c6510] font-normal">NJ Jewellers</em> Promise
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4 mb-3" />
          <p className="font-sans text-[0.9rem] text-[#5a4860] max-w-[500px] mx-auto">
            Grounded in sovereign hallmarking, generational karigar mastery, and transparent valuation.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {usps.map((u, i) => {
            const IconComp = u.icon;
            return (
              <div
                key={i}
                className="usp-card group p-7 bg-[#faf6f0] border border-gold/25 rounded-sm cursor-default hover:border-gold hover:bg-white hover:shadow-[0_15px_35px_rgba(74,21,75,0.09)] transition-all duration-400 text-left"
                style={{
                  opacity: 0,
                  transform: 'translateY(20px)',
                  transition: 'opacity 0.6s ease, transform 0.6s ease, border-color 0.3s ease, background 0.3s ease, box-shadow 0.3s ease',
                }}
              >
                <div className="w-12 h-12 rounded-sm bg-white border border-gold/35 flex items-center justify-center mb-6 text-[#8c6510] group-hover:bg-[#2a0835] group-hover:text-gold-light group-hover:border-[#2a0835] transition-colors duration-300 shadow-xs">
                  <IconComp size={24} />
                </div>
                <h3 className="font-serif text-[1.2rem] font-medium text-[#2a0835] mb-2 group-hover:text-purple-royal transition-colors duration-300">
                  {u.title}
                </h3>
                <p className="font-sans text-[0.82rem] leading-[1.7] text-[#5a4860]">{u.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}



