'use client';
import { useEffect, useState } from 'react';

const testimonials = [
  { quote: 'The Bridal Set Made Our Day Unforgettable!', body: 'The kundan haram was even more radiant in person. Every guest asked where it was from — Demo Website made me feel like royalty.', name: 'Ananya P.', city: 'Hyderabad', emoji: '👰' },
  { quote: 'Three generations, one jeweller.', body: "My mother bought her wedding bangles here in 1995. I bought mine last year. Now we're choosing my daughter's engagement ring together at Demo Website.", name: 'Lakshmi R.', city: 'Secunderabad', emoji: '💛' },
  { quote: 'Bespoke service that truly listens.', body: "I brought a rough sketch of my grandmother's necklace. The karigar recreated it with such precision and love — it brought tears to my eyes.", name: 'Priya M.', city: 'Jubilee Hills', emoji: '🌸' },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setTimeout(() => { setActive(a => (a + 1) % testimonials.length); setFading(false); }, 400);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const t = testimonials[active];

  return (
    <section className="relative overflow-hidden bg-bg3 border-t border-gold/[0.08]"
      style={{ padding: 'clamp(80px,10vw,140px) clamp(1.5rem,6vw,6rem)' }}>
      {/* BG glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 70%)' }} />

      <div className="max-w-[800px] mx-auto text-center relative">
        <p className="eyebrow mb-12">Kind Words</p>

        {/* Large quote mark */}
        <div className="font-serif text-[8rem] leading-[0.5] text-gold opacity-[0.15] mb-4 select-none">"</div>

        <div className="transition-all duration-400" style={{ opacity: fading ? 0 : 1, transform: fading ? 'translateY(10px)' : 'translateY(0)' }}>
          <h2 className="font-serif font-normal italic text-cream leading-[1.3] mb-6"
            style={{ fontSize: 'clamp(1.6rem,3vw,2.5rem)' }}>
            {t.quote}
          </h2>
          <p className="font-sans text-[0.9rem] leading-[1.8] text-cream-dim max-w-[560px] mx-auto mb-10">
            {t.body}
          </p>

          <div className="flex items-center justify-center gap-4">
            <div className="w-9 h-9 rounded-full bg-stone border border-gold/20 flex items-center justify-center text-base">
              {t.emoji}
            </div>
            <div className="text-left">
              <div className="font-serif text-base font-medium text-cream">{t.name}</div>
              <div className="font-sans text-[0.6rem] tracking-[0.15em] uppercase text-cream-dim">{t.city}</div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex gap-2 justify-center mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setFading(true); setTimeout(() => { setActive(i); setFading(false); }, 300); }}
              className="h-1.5 rounded-[3px] border-none cursor-pointer transition-all duration-400"
              style={{ width: i === active ? '24px' : '6px', background: i === active ? 'var(--gold)' : 'rgba(201,168,76,0.2)' }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
