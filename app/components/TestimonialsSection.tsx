'use client';
import { useEffect, useState } from 'react';

const testimonials = [
  {
    quote: 'The Bridal Haram Made Our Wedding Majestic!',
    body: 'The Kundan Polki set was breathtaking in person. Every single guest complimented the royal craftsmanship — NJ Jewellers made me feel like royalty.',
    name: 'Ananya P.',
    city: 'Hyderabad',
    emoji: '👰',
  },
  {
    quote: 'Three generations, one trusted jeweller.',
    body: "My grandmother got her heirloom jewellery crafted here in the 1990s. My mother bought hers, and last month I chose my bespoke diamond ring at NJ Jewellers.",
    name: 'Lakshmi R.',
    city: 'Secunderabad',
    emoji: '👑',
  },
  {
    quote: 'Bespoke karigar service that truly listens.',
    body: "I brought an old sketch of an antique temple necklace. The master karigars recreated it with such love and precision — it exceeded all my expectations.",
    name: 'Priya M.',
    city: 'Jubilee Hills',
    emoji: '💎',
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
      }, 400);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const t = testimonials[active];

  return (
    <section
      className="relative overflow-hidden bg-[#150a22] border-t border-gold/15"
      style={{ padding: 'clamp(80px,10vw,140px) clamp(1.5rem,6vw,6rem)' }}
    >
      {/* Royal Purple BG glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full pointer-events-none opacity-25"
        style={{ background: 'radial-gradient(ellipse, rgba(168,85,247,0.3) 0%, rgba(212,175,55,0.1) 40%, transparent 70%)' }}
      />

      <div className="max-w-[850px] mx-auto text-center relative z-10">
        <p className="eyebrow mb-8 text-gold">Patron Stories</p>

        {/* Large quote mark */}
        <div className="font-serif text-[7rem] md:text-[9rem] leading-[0.3] text-gold/20 mb-6 select-none font-light">
          “
        </div>

        <div
          className="transition-all duration-400"
          style={{ opacity: fading ? 0 : 1, transform: fading ? 'translateY(10px)' : 'translateY(0)' }}
        >
          <h2
            className="font-serif font-normal italic text-cream leading-[1.3] mb-6"
            style={{ fontSize: 'clamp(1.7rem,3vw,2.6rem)' }}
          >
            &ldquo;{t.quote}&rdquo;
          </h2>
          <p className="font-sans text-[0.92rem] leading-[1.85] text-cream-dim max-w-[600px] mx-auto mb-10">
            {t.body}
          </p>

          <div className="flex items-center justify-center gap-4">
            <div className="w-10 h-10 rounded-full bg-purple-royal/40 border border-gold/30 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(212,175,55,0.2)]">
              {t.emoji}
            </div>
            <div className="text-left">
              <div className="font-serif text-lg font-medium text-cream">{t.name}</div>
              <div className="font-sans text-[0.62rem] tracking-[0.18em] uppercase text-gold-light">{t.city}</div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex gap-2.5 justify-center mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setFading(true);
                setTimeout(() => {
                  setActive(i);
                  setFading(false);
                }, 300);
              }}
              className="h-1.5 rounded-full border-none cursor-pointer transition-all duration-400"
              style={{
                width: i === active ? '28px' : '7px',
                background:
                  i === active
                    ? 'linear-gradient(90deg, #d4af37, #f5e2a3)'
                    : 'rgba(212,175,55,0.25)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

