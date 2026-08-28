'use client';
import { useState } from 'react';

const cards = [
  { label: 'Just In',  title: 'New Arrivals', desc: 'Fresh from the workshop — our latest bridal and festive pieces.',      bg: 'linear-gradient(145deg, #1a0d0d 0%, #2d1a08 60%, #0d0a05 100%)', emoji: '✨' },
  { label: 'Explore',  title: 'Collections',  desc: 'Browse our complete range of gold, diamond and temple jewellery.',       bg: 'linear-gradient(145deg, #0d1a0d 0%, #081a15 60%, #050d0a 100%)', emoji: '💎' },
];

export default function EditorialSection() {
  return (
    <section style={{ padding: 'clamp(40px,6vw,80px) clamp(1.5rem,6vw,6rem)' }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {cards.map((c, i) => {
          const [hovered, setHovered] = useState(false);
          return (
            <a key={i} href="#collections"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="block no-underline relative h-[340px] overflow-hidden cursor-pointer transition-colors duration-400"
              style={{
                background: c.bg,
                border: `1px solid rgba(201,168,76,${hovered ? 0.35 : 0.1})`,
                transition: 'border-color 0.4s ease',
              }}
            >
              {/* Background emoji */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8rem] opacity-[0.12] pointer-events-none"
                style={{ transform: `translate(-50%, -50%) scale(${hovered ? 1.15 : 1})`, transition: 'transform 0.6s ease' }}>
                {c.emoji}
              </div>

              {/* Label */}
              <div className="absolute top-6 left-6 font-sans text-[0.55rem] tracking-[0.2em] uppercase text-gold bg-bg/70 px-3 py-1.5 border border-gold/20">
                {c.label}
              </div>

              {/* Bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-bg/95 to-transparent"
                style={{ transform: hovered ? 'translateY(0)' : 'translateY(4px)', transition: 'transform 0.4s ease' }}>
                <h3 className="font-serif text-[2rem] font-light text-cream mb-2">{c.title}</h3>
                <p className="font-sans text-[0.75rem] text-cream-dim"
                  style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(6px)', transition: 'opacity 0.4s ease, transform 0.4s ease' }}>
                  {c.desc}
                </p>
              </div>

              {/* Arrow */}
              <div className="absolute bottom-6 right-6 text-gold text-2xl"
                style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translate(0,0)' : 'translate(-8px, 8px)', transition: 'opacity 0.4s ease, transform 0.4s ease' }}>
                →
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
