'use client';
import { useEffect, useState } from 'react';
import { HallmarkIcon, SparkleIcon, CrownIcon } from './Icons';

const testimonials = [
  {
    quote: 'The Nizami Polki Haram was the crowning glory of my wedding day.',
    body: 'The uncut polki diamonds and deep Meenakari back-work were breathtaking in every wedding photograph. The private styling suite at Jubilee Hills made our entire family feel cherished. Truly the royal jeweller of Hyderabad.',
    name: 'Dr. Radhika Rao & Aditya V.',
    occasion: 'Taj Falaknuma Palace Wedding',
    city: 'Hyderabad',
    initials: 'RR',
  },
  {
    quote: 'Three generations of our family trust only NJ Jewellers for bridal gold.',
    body: 'My grandmother had her bridal jewellery crafted here in the 1990s. Last month, when choosing my diamond solitaire engagement ring and wedding haram, the purity transparency and certified HUID paperwork were immaculate.',
    name: 'Lakshmi Ramachandran',
    occasion: 'Family Heirloom Trousseau',
    city: 'Secunderabad',
    initials: 'LR',
  },
  {
    quote: 'Bespoke karigar artistry that brought my grandmother’s heirloom back to life.',
    body: 'I brought an antique Deccani necklace design that had been in our family for decades. The master karigars rendered 3D CAD models, kept me updated at every stage, and delivered a flawless 22K temple gold masterpiece.',
    name: 'Priya Mukherjee Reddy',
    occasion: 'Bespoke Karigar Commission',
    city: 'Jubilee Hills, Hyderabad',
    initials: 'PR',
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setActive((a) => (a + 1) % testimonials.length);
        setFading(false);
      }, 350);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const t = testimonials[active];

  return (
    <section
      className="relative overflow-hidden bg-[#faf6f0] border-t border-gold/25"
      style={{ padding: 'clamp(70px,9vw,130px) clamp(1.5rem,6vw,6rem)' }}
    >
      <div className="max-w-[920px] mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 text-[#8c6510] mb-6">
          <CrownIcon size={16} color="#8c6510" />
          <span className="eyebrow">Patron Testimonials &amp; Weddings</span>
        </div>

        {/* Subtle quotation mark */}
        <div className="font-serif text-[6rem] md:text-[8rem] leading-[0.25] text-gold/30 mb-6 select-none font-light">
          “
        </div>

        <div
          className="transition-all duration-350"
          style={{ opacity: fading ? 0 : 1, transform: fading ? 'translateY(8px)' : 'translateY(0)' }}
        >
          <h2
            className="font-serif font-light text-[#2a0835] leading-[1.25] mb-6 text-[1.8rem] sm:text-[2.2rem] md:text-[2.6rem]"
          >
            &ldquo;{t.quote}&rdquo;
          </h2>
          
          <p className="font-sans text-[0.94rem] leading-[1.9] text-[#5a4860] max-w-[680px] mx-auto mb-10">
            {t.body}
          </p>

          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#2a0835] border border-gold/50 flex items-center justify-center font-serif text-[1.1rem] text-gold-light shadow-sm">
              {t.initials}
            </div>
            <div className="text-left">
              <div className="font-serif text-[1.15rem] font-medium text-[#2a0835]">{t.name}</div>
              <div className="font-sans text-[0.62rem] tracking-[0.16em] uppercase font-semibold text-[#8c6510] mt-0.5">
                {t.occasion} · {t.city}
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex gap-2 justify-center mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setFading(true);
                setTimeout(() => {
                  setActive(i);
                  setFading(false);
                }, 250);
              }}
              className="h-1.5 rounded-full border-none cursor-pointer transition-all duration-300"
              style={{
                width: i === active ? '32px' : '8px',
                background:
                  i === active
                    ? '#8c6510'
                    : 'rgba(140,101,16,0.25)',
              }}
            />
          ))}
        </div>

        {/* Press mentions */}
        <div className="mt-16 pt-8 border-t border-gold/20 flex items-center justify-center gap-8 md:gap-14 flex-wrap opacity-70">
          <span className="font-serif text-[0.95rem] tracking-[0.18em] uppercase text-[#5a4860]">Vogue Wedding Showcase</span>
          <span className="text-gold/40">·</span>
          <span className="font-serif text-[0.95rem] tracking-[0.18em] uppercase text-[#5a4860]">Harper&apos;s Bazaar Bride</span>
          <span className="text-gold/40">·</span>
          <span className="font-serif text-[0.95rem] tracking-[0.18em] uppercase text-[#5a4860]">All India Gem &amp; Jewellery Council</span>
        </div>
      </div>
    </section>
  );
}



