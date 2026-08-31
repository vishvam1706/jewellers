'use client';
import { useEffect, useRef } from 'react';

const usps = [
  {
    icon: '👑',
    title: 'Royal Consultation',
    desc: 'Private one-on-one bridal and bespoke consultations at our Hyderabad showroom.',
  },
  {
    icon: '◈',
    title: '100% BIS Hallmarked',
    desc: 'Every single gold creation carries the official BIS hallmark certifying purity and caratage.',
  },
  {
    icon: '💎',
    title: 'Certified Solitaires',
    desc: 'GIA & IGI certified diamonds selected for maximum brilliance and flawless fire.',
  },
  {
    icon: '⚜',
    title: 'Bespoke Karigar Craft',
    desc: 'Bring a family heirloom or dream design — our master karigars bring it to life.',
  },
  {
    icon: '↺',
    title: 'Guaranteed Exchange',
    desc: 'Transparent lifetime buyback and exchange at prevailing market rates.',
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
            }, i * 100);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-white relative overflow-hidden" style={{ padding: 'clamp(80px,10vw,140px) clamp(1.5rem,6vw,6rem)' }}>
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(ellipse, rgba(212,175,55,0.2) 0%, transparent 70%)' }}
      />

      <div className="max-w-[1300px] mx-auto relative z-10">
        <div className="text-center mb-16">
          <p className="eyebrow mb-3 text-[#8c6510]">The NJ Distinction</p>
          <h2 className="font-serif font-light text-[#2a0835]" style={{ fontSize: 'clamp(2.5rem,5vw,4rem)' }}>
            The <em className="italic shimmer-gold font-normal">NJ Jewellers</em> Experience
          </h2>
          <p className="mt-4 font-sans text-[0.92rem] text-[#5a4860] max-w-[500px] mx-auto">
            From gemstone selection to precision setting, every service is tailored to imperial perfection.
          </p>
        </div>

        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {usps.map((u, i) => (
            <div
              key={i}
              className="usp-card group p-8 md:p-9 bg-[#faf6f0] border border-gold/25 rounded-sm cursor-default hover:border-gold hover:bg-white hover:shadow-[0_15px_35px_rgba(74,21,75,0.09)] transition-all duration-400"
              style={{
                opacity: 0,
                transform: 'translateY(25px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease, border-color 0.3s ease, background 0.3s ease, box-shadow 0.3s ease',
              }}
            >
              <div className="text-[1.8rem] mb-6 filter drop-shadow-[0_2px_6px_rgba(212,175,55,0.3)]">{u.icon}</div>
              <h3 className="font-serif text-[1.25rem] font-medium text-[#2a0835] mb-3 group-hover:text-purple-royal transition-colors duration-300">
                {u.title}
              </h3>
              <p className="font-sans text-[0.84rem] leading-[1.75] text-[#5a4860]">{u.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


