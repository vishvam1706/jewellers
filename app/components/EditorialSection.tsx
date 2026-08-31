'use client';
import { useState } from 'react';

const cards = [
  {
    label: 'Just In',
    title: 'New Royal Arrivals',
    desc: 'Fresh from the master workshop — our newest bridal harams, polki chokers, and festive creations.',
    bg: 'linear-gradient(135deg, #fdf2f7 0%, #fae8f0 55%, #fff9f6 100%)',
    emoji: '👑',
  },
  {
    label: 'Explore',
    title: 'Imperial Collections',
    desc: 'Browse our complete catalogue of certified gold, solitaire diamonds, and temple jewellery.',
    bg: 'linear-gradient(135deg, #f6f0ff 0%, #eee2fc 55%, #fbf9ff 100%)',
    emoji: '💎',
  },
];

function EditorialCard({ c }: { c: (typeof cards)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href="#collections"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="block no-underline relative h-[360px] overflow-hidden cursor-pointer rounded-sm transition-all duration-500 group shadow-sm"
      style={{
        background: c.bg,
        border: `1px solid rgba(212,175,55,${hovered ? 0.6 : 0.25})`,
        boxShadow: hovered ? '0 20px 40px -10px rgba(74,21,75,0.14)' : '0 4px 20px rgba(0,0,0,0.04)',
      }}
    >
      {/* Background emoji/icon */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8rem] opacity-[0.18] pointer-events-none transition-transform duration-700 select-none"
        style={{ transform: `translate(-50%, -50%) scale(${hovered ? 1.2 : 1}) rotate(${hovered ? '6deg' : '0deg'})` }}
      >
        {c.emoji}
      </div>

      {/* Label */}
      <div className="absolute top-6 left-6 font-sans text-[0.55rem] tracking-[0.22em] font-semibold uppercase text-[#8c6510] bg-white/95 backdrop-blur-md px-3.5 py-1.5 border border-gold/40 shadow-sm rounded-sm">
        {c.label}
      </div>

      {/* Bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-white/95 via-white/85 to-transparent"
        style={{
          transform: hovered ? 'translateY(0)' : 'translateY(4px)',
          transition: 'transform 0.4s ease',
        }}
      >
        <h3 className="font-serif text-[2.1rem] font-light text-[#2a0835] mb-2 group-hover:text-purple-royal transition-colors duration-300">
          {c.title}
        </h3>
        <p
          className="font-sans text-[0.85rem] text-[#5a4860] leading-relaxed max-w-[400px]"
          style={{
            opacity: hovered ? 1 : 0.9,
            transform: hovered ? 'translateY(0)' : 'translateY(4px)',
            transition: 'opacity 0.4s ease, transform 0.4s ease',
          }}
        >
          {c.desc}
        </p>
      </div>

      {/* Arrow */}
      <div
        className="absolute bottom-8 right-8 text-[#8c6510] text-2xl group-hover:text-purple-royal"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translate(0,0)' : 'translate(-8px, 8px)',
          transition: 'opacity 0.4s ease, transform 0.4s ease',
        }}
      >
        →
      </div>
    </a>
  );
}

export default function EditorialSection() {
  return (
    <section style={{ padding: 'clamp(40px,6vw,80px) clamp(1.5rem,6vw,6rem)' }} className="bg-white">
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
        {cards.map((c, i) => (
          <EditorialCard key={i} c={c} />
        ))}
      </div>
    </section>
  );
}


