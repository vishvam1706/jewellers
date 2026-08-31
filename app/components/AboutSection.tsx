'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { CrownIcon, SparkleIcon } from './Icons';
import NJLogo from './NJLogo';

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add('visible');
      return;
    }
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('visible');
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="section-reveal grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center max-w-[1340px] mx-auto px-6 md:px-16 relative bg-white"
      style={{ padding: 'clamp(70px,10vw,140px) clamp(1.5rem,6vw,5rem)' }}
    >
      {/* Left Image panel (5 cols) */}
      <div className="md:col-span-5 relative">
        <div className="relative overflow-hidden rounded-sm min-h-[460px] md:min-h-[520px] border border-gold/35 shadow-[0_15px_40px_rgba(74,21,75,0.08)] group bg-[#faf6f0]">
          <Image
            src="/about-box.jpg"
            alt="Luxury NJ Jewellers royal bridal haram jewellery set in velvet presentation box"
            fill
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            sizes="(max-width: 768px) 100vw, 500px"
            className="group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-purple-royal/10" />
          
          {/* Subtle Atelier Stamp */}
          <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md p-3.5 border border-gold/40 rounded-sm flex items-center gap-3 shadow-md">
            <NJLogo size={38} variant="emblem" />
            <div>
              <p className="font-serif text-[0.88rem] text-[#2a0835] font-semibold leading-tight">Maison NJ Jewellers</p>
              <p className="font-sans text-[0.52rem] tracking-[0.2em] uppercase text-[#8c6510] font-semibold mt-0.5">Jubilee Hills · Est. 1990</p>
            </div>
          </div>
        </div>

        {/* Ornate Gold Corners */}
        <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-gold pointer-events-none hidden sm:block" />
        <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-gold pointer-events-none hidden sm:block" />
      </div>

      {/* Right Text panel (7 cols) */}
      <div className="md:col-span-7 text-left">
        <div className="inline-flex items-center gap-2 text-[#8c6510] mb-4">
          <CrownIcon size={16} color="#8c6510" />
          <span className="eyebrow">The Nizam goldsmithing heritage</span>
        </div>

        <h2
          className="font-serif font-light leading-[1.08] text-[#2a0835] mb-6"
          style={{ fontSize: 'clamp(2.4rem, 4.2vw, 4.4rem)' }}
        >
          Preserving Hyderabad’s <em className="italic text-[#8c6510] font-normal">Imperial Artistry</em> Since 1990.
        </h2>

        <div className="w-14 h-0.5 bg-gradient-to-r from-gold via-purple-royal to-transparent mb-6" />

        <p className="font-sans text-[0.92rem] md:text-[1rem] leading-[1.85] text-[#5a4860] mb-6">
          Founded in the historic goldsmith quarters of Hyderabad, <strong className="text-[#2a0835] font-semibold">NJ Jewellers</strong> has remained the trusted custodian of royal Deccani and Nizami jewellery traditions for over thirty-six years.
        </p>

        <p className="font-sans text-[0.88rem] leading-[1.85] text-[#5a4860] mb-8">
          Every bridal haram, jadau choker, and certified solitaire reflects generational Karigar discipline—uniting 100% BIS hallmarked 22K/18K gold purity with the brilliance of syndicate uncut polki diamonds and hand-carved Meenakari enamelling.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-gold/20 mb-8">
          <div>
            <span className="font-serif text-[1.9rem] text-[#8c6010] font-light block leading-none">36+</span>
            <span className="font-sans text-[0.58rem] tracking-[0.16em] uppercase text-[#6b5576] font-semibold mt-1.5 block">Years In Hyderabad</span>
          </div>
          <div>
            <span className="font-serif text-[1.9rem] text-[#8c6010] font-light block leading-none">100%</span>
            <span className="font-sans text-[0.58rem] tracking-[0.16em] uppercase text-[#6b5576] font-semibold mt-1.5 block">HUID Hallmarked</span>
          </div>
          <div>
            <span className="font-serif text-[1.9rem] text-[#8c6010] font-light block leading-none">12,000+</span>
            <span className="font-sans text-[0.58rem] tracking-[0.16em] uppercase text-[#6b5576] font-semibold mt-1.5 block">Patron Families</span>
          </div>
        </div>

        <a
          href="#craftsmanship"
          className="font-sans text-[0.68rem] tracking-[0.22em] uppercase font-semibold text-[#8c6510] hover:text-purple-royal no-underline inline-flex items-center gap-3 border-b-2 border-gold/50 pb-1 hover:gap-5 transition-all duration-300"
        >
          <span>Explore The Karigar Workshop</span>
          <span>→</span>
        </a>
      </div>
    </section>
  );
}



