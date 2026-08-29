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
      className="section-reveal w-full grid grid-cols-1 md:grid-cols-2 min-h-[640px] border-y border-gold/15"
    >
      {/* Left — full-bleed photo */}
      <div className="relative overflow-hidden min-h-[420px] md:min-h-[640px]">
        <Image
          src="/craftsmanship.jpg"
          alt="Master karigar crafting fine gold jewellery at NJ Jewellers"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          sizes="50vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0d0614]/75 via-transparent to-purple-royal/30" />
        <div className="absolute top-8 left-8 w-10 h-10 border-t-2 border-l-2 border-gold/70" />
        <div className="absolute bottom-8 right-8 w-10 h-10 border-b-2 border-r-2 border-gold/70" />
      </div>

      {/* Right — Royal Luxury Panel */}
      <div
        className="bg-gradient-to-br from-[#fbf7fe] via-[#f7effc] to-[#efe2f7] flex items-center relative overflow-hidden"
        style={{ padding: 'clamp(3rem,7vw,6rem) clamp(2rem,5vw,5rem)' }}
      >
        {/* Subtle Watermark */}
        <div className="absolute right-0 bottom-0 text-[18rem] font-serif text-purple-royal/[0.04] select-none pointer-events-none leading-none -mb-16 -mr-16">
          NJ
        </div>

        <div className="max-w-[500px] relative z-10">
          <p className="eyebrow mb-5 text-[#8b5e14] font-semibold">The Atelier</p>
          <h2
            className="font-serif font-light leading-[0.95] tracking-[-0.02em] mb-6 text-[#240c30]"
            style={{ fontSize: 'clamp(2.8rem,5.5vw,5.5rem)' }}
          >
            Craftsman-<br />
            <em className="italic text-[#b38618]">ship</em>
          </h2>
          <p className="font-serif text-[1.15rem] italic mb-6 tracking-[0.05em] text-[#5e2373]">
            Heritage Hands &amp; Royal Standards
          </p>
          <div className="w-12 h-0.5 mb-8 bg-gradient-to-r from-[#b38618] via-[#8b2fc9] to-transparent" />
          <p className="font-sans text-[0.92rem] leading-[1.85] max-w-[420px] mb-12 text-[#463152]">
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
                <div className="font-sans text-[0.62rem] tracking-[0.18em] uppercase mt-2 text-[#684c75] font-medium">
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

