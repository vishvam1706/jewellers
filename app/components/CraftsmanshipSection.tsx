'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function CraftsmanshipSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) { el.classList.add('visible'); return; }
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.classList.add('visible');
    }, { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="craftsmanship"
      ref={ref}
      className="section-reveal w-full grid grid-cols-1 md:grid-cols-2 min-h-[620px]"
    >
      {/* Left — full-bleed photo */}
      <div className="relative overflow-hidden min-h-[400px] md:min-h-[620px]">
        <Image
          src="/craftsmanship.jpg"
          alt="Master karigar crafting gold jewellery by hand"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          sizes="50vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/55 via-bg/10 to-transparent" />
        <div className="absolute top-8 left-8 w-8 h-8 border-t border-l border-gold/50" />
        <div className="absolute bottom-8 right-8 w-8 h-8 border-b border-r border-gold/50" />
      </div>

      {/* Right — cream text panel */}
      <div className="bg-[#f5ede0] flex items-center"
        style={{ padding: 'clamp(3rem,7vw,6rem) clamp(2rem,5vw,5rem)' }}>
        <div className="max-w-[480px]">
          <p className="eyebrow mb-6" style={{ color: '#9a7a2f' }}>The Workshop</p>
          <h2 className="font-serif font-light leading-[0.95] tracking-[-0.02em] mb-6"
            style={{ fontSize: 'clamp(2.8rem,5.5vw,5.5rem)', color: '#1a1208' }}>
            Craftsman-<br />
            <em className="italic" style={{ color: '#c9a84c' }}>ship</em>
          </h2>
          <p className="font-serif text-[1.1rem] italic mb-6 tracking-[0.05em]" style={{ color: '#9a7a2f' }}>
            Heritage Hands
          </p>
          <div className="w-10 h-px mb-8 opacity-60" style={{ background: '#c9a84c' }} />
          <p className="font-sans text-[0.9rem] leading-[1.85] max-w-[400px] mb-12" style={{ color: '#4a3f30' }}>
            Each piece is handcrafted by master karigars who have inherited their skill across generations.
            BIS hallmarked to certify purity, set with precision to catch every ray of light — our workshop
            in Hyderabad is where tradition meets perfection.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-8 max-w-[360px]">
            {[
              { num: '30+',  label: 'Years of Legacy' },
              { num: '10K+', label: 'Pieces Crafted' },
              { num: '100%', label: 'BIS Hallmarked' },
              { num: '500+', label: 'Happy Brides' },
            ].map((s, i) => (
              <div key={i}>
                <div className="font-serif font-light leading-none text-[2.5rem]" style={{ color: '#c9a84c' }}>
                  {s.num}
                </div>
                <div className="font-sans text-[0.6rem] tracking-[0.15em] uppercase mt-1" style={{ color: '#7a6a55' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
