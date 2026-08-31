'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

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
      className="section-reveal grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center max-w-[1400px] mx-auto px-6 md:px-24 relative bg-white"
      style={{ padding: 'clamp(80px,12vw,160px) clamp(1.5rem,6vw,6rem)' }}
    >
      {/* Image panel with Royal Frame */}
      <div className="relative overflow-hidden rounded-sm min-h-[500px] border border-gold/30 shadow-[0_15px_40px_rgba(74,21,75,0.08)] group bg-[#faf6f0]">
        <Image
          src="/about-box.jpg"
          alt="Luxury NJ Jewellers gold kundan bridal jewellery set in royal velvet box"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          sizes="50vw"
          className="group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-purple-royal/10" />
        
        {/* Ornate Gold Corners */}
        <div className="absolute top-6 left-6 w-10 h-10 border-t-2 border-l-2 border-gold" />
        <div className="absolute top-6 right-6 w-10 h-10 border-t-2 border-r-2 border-gold" />
        <div className="absolute bottom-6 left-6 w-10 h-10 border-b-2 border-l-2 border-gold" />
        <div className="absolute bottom-6 right-6 w-10 h-10 border-b-2 border-r-2 border-gold" />
      </div>

      {/* Text panel */}
      <div>
        <p className="eyebrow mb-5 text-[#8c6510] flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-purple-royal animate-pulse" />
          The NJ Heritage
        </p>
        <h2
          className="font-serif font-light leading-[1.05] text-[#2a0835] mb-8"
          style={{ fontSize: 'clamp(2.8rem, 5vw, 5rem)' }}
        >
          Thoughtfully<br />
          <em className="italic shimmer-gold font-normal">Crafted</em><br />
          For Royalty
        </h2>
        <div className="w-14 h-0.5 bg-gradient-to-r from-gold via-purple-royal to-transparent mb-8" />
        <p className="font-sans text-[0.94rem] leading-[1.9] text-[#5a4860] max-w-[440px] mb-10">
          At <strong className="text-[#2a0835] font-semibold">NJ Jewellers</strong>, every creation is where royal brilliance meets ancestral craftsmanship — diamonds set by hand in the artisan workshops that have defined Hyderabad's jewellery tradition since 1990. Each piece carries the majesty of our heritage and the timeless grace of master hands.
        </p>
        <a
          href="#craftsmanship"
          className="font-sans text-[0.68rem] tracking-[0.22em] uppercase font-semibold text-[#8c6510] hover:text-purple-royal no-underline inline-flex items-center gap-3 border-b-2 border-gold/50 pb-1.5 hover:gap-5 transition-all duration-300"
        >
          Discover Our Craft <span>→</span>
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


