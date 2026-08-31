'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function CraftsmanshipSection() {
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
        if (e.isIntersecting) el.classList.add('visible');
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="craftsmanship"
      ref={ref}
      className="section-reveal w-full grid grid-cols-1 md:grid-cols-2 min-h-[640px] border-y border-gold/25"
    >
      {/* Left — full-bleed photo */}
      <div className="relative overflow-hidden min-h-[420px] md:min-h-[640px] bg-[#faf6f0]">
        <Image
          src="/craftsmanship.jpg"
          alt="Master karigar crafting fine gold jewellery at NJ Jewellers"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          sizes="50vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-purple-royal/15" />
        <div className="absolute top-8 left-8 w-10 h-10 border-t-2 border-l-2 border-gold" />
        <div className="absolute bottom-8 right-8 w-10 h-10 border-b-2 border-r-2 border-gold" />
      </div>

      {/* Right — White / Pearl Alabaster Panel */}
      <div
        className="bg-gradient-to-br from-[#ffffff] via-[#fbf8f3] to-[#f7f0e6] flex items-center relative overflow-hidden"
        style={{ padding: 'clamp(3rem,7vw,6rem) clamp(2rem,5vw,5rem)' }}
      >
        {/* Subtle Watermark */}
        <div className="absolute right-0 bottom-0 text-[18rem] font-serif text-[#4a154b]/[0.03] select-none pointer-events-none leading-none -mb-16 -mr-16">
          NJ
        </div>

        <div className="max-w-[500px] relative z-10">
          <p className="eyebrow mb-5 text-[#8c6510] font-semibold">The Atelier</p>
          <h2
            className="font-serif font-light leading-[0.95] tracking-[-0.02em] mb-6 text-[#2a0835]"
            style={{ fontSize: 'clamp(2.8rem,5.5vw,5.5rem)' }}
          >
            Craftsman-<br />
            <em className="italic text-[#b8860b]">ship</em>
          </h2>
          <p className="font-serif text-[1.15rem] italic mb-6 tracking-[0.05em] text-[#5e2373]">
            Heritage Hands &amp; Royal Standards
          </p>
          <div className="w-14 h-0.5 mb-8 bg-gradient-to-r from-gold via-purple-royal to-transparent" />
          <p className="font-sans text-[0.94rem] leading-[1.9] max-w-[420px] mb-12 text-[#5a4860]">
            Each piece is handcrafted by generational master karigars in our Hyderabad workshop. 
            From 100% BIS hallmarked gold to IGI/GIA certified diamond pavé settings, our creations 
            stand as enduring testaments to imperial artistry.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-8 max-w-[380px]">
            {[
              { num: '30+', label: 'Years of Legacy' },
              { num: '10K+', label: 'Creations Handcrafted' },
              { num: '100%', label: 'BIS Hallmarked Purity' },
              { num: '500+', label: 'Royal Brides Adorned' },
            ].map((s, i) => (
              <div key={i} className="group">
                <div className="font-serif font-light leading-none text-[2.6rem] text-[#8c6010]">
                  {s.num}
                </div>
                <div className="font-sans text-[0.62rem] tracking-[0.18em] uppercase mt-2 text-[#6b5576] font-semibold">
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


