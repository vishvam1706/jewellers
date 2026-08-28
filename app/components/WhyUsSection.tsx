'use client';
import { useEffect, useRef } from 'react';

const usps = [
  { icon: '◎', title: 'Personal Consultation', desc: 'One-on-one sessions for bridal and bespoke orders at our Jubilee Hills showroom.' },
  { icon: '◈', title: 'BIS Hallmarked Gold',   desc: 'Every gold piece carries the BIS hallmark certifying its caratage and purity.' },
  { icon: '◇', title: 'Certified Diamonds',    desc: 'GIA and IGI-certified diamonds in every diamond jewellery piece.' },
  { icon: '⬡', title: 'Bespoke Design',        desc: 'Bring a reference or heirloom — our karigars will sketch, quote and craft around it.' },
  { icon: '↺', title: 'Lifetime Exchange',     desc: 'Buy back at prevailing market rate on the day of exchange, with no deductions.' },
];

export default function WhyUsSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cards = el.querySelectorAll('.usp-card');
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        cards.forEach((card, i) => {
          setTimeout(() => {
            (card as HTMLElement).style.opacity = '1';
            (card as HTMLElement).style.transform = 'translateY(0)';
          }, i * 120);
        });
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-bg" style={{ padding: 'clamp(80px,10vw,140px) clamp(1.5rem,6vw,6rem)' }}>
      <div className="max-w-[1300px] mx-auto">
        <div className="text-center mb-20">
          <p className="eyebrow mb-4">Why Demo Website</p>
          <h2 className="font-serif font-light text-cream" style={{ fontSize: 'clamp(2.5rem,5vw,4rem)' }}>
            The Demo Website Experience
          </h2>
          <p className="mt-4 font-sans text-[0.85rem] text-cream-dim">
            From selection to setting, every service is designed around you.
          </p>
        </div>

        <div className="grid gap-[2px]" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          {usps.map((u, i) => (
            <div
              key={i}
              className="usp-card group p-10 bg-bg2 border border-gold/10 cursor-default hover:border-gold/40 hover:bg-bg3 transition-all duration-300"
              style={{ opacity: 0, transform: 'translateY(25px)', transition: 'opacity 0.7s ease, transform 0.7s ease, border-color 0.3s ease, background 0.3s ease' }}
            >
              <div className="font-mono text-[1.5rem] text-gold opacity-70 mb-6">{u.icon}</div>
              <h3 className="font-serif text-[1.2rem] font-medium text-cream mb-3">{u.title}</h3>
              <p className="font-sans text-[0.8rem] leading-[1.7] text-cream-dim">{u.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
