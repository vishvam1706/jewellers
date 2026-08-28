'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) { el.classList.add('visible'); return; }
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); observer.disconnect(); }
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="section-reveal grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center max-w-[1400px] mx-auto px-6 md:px-24"
      style={{ padding: 'clamp(80px,12vw,160px) clamp(1.5rem,6vw,6rem)' }}
    >
      {/* Image panel */}
      <div className="relative overflow-hidden rounded-sm min-h-[500px]">
        <Image
          src="/about-box.jpg"
          alt="Luxury Indian gold kundan bridal jewellery set in a velvet box"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          sizes="50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent" />
        <div className="absolute top-6 left-6 w-10 h-10 border-t border-l border-gold/50" />
        <div className="absolute bottom-6 right-6 w-10 h-10 border-b border-r border-gold/50" />
      </div>

      {/* Text panel */}
      <div>
        <p className="eyebrow mb-6">Curated</p>
        <h2 className="font-serif font-light leading-[1.05] text-cream mb-8"
          style={{ fontSize: 'clamp(2.8rem, 5vw, 5rem)' }}>
          Thoughtfully<br />
          <em className="italic text-gold-light">Crafted</em><br />
          For You
        </h2>
        <div className="w-10 h-px bg-gold mb-8 opacity-60" />
        <p className="font-sans text-[0.9rem] leading-[1.85] text-cream-dim max-w-[380px] mb-10">
          Every piece is where brilliance meets craftsmanship — diamonds set by hand in the workshops
          that have defined Hyderabad's gold since 1990. Each creation carries the weight of three
          decades and the lightness of a master's touch.
        </p>
        <a
          href="#craftsmanship"
          className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-gold no-underline inline-flex items-center gap-3 border-b border-gold/40 pb-1 hover:gap-5 transition-all duration-300"
        >
          Learn More <span>→</span>
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}
