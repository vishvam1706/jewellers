'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const collections = [
  { badge: '22K Gold · Polki', title: 'Bridal Sets',      desc: 'Handcrafted Kundan and Polki bridal sets for your most cherished day.', img: '/collection-bridal.jpg',  accent: '#c9a84c' },
  { badge: 'Antique Gold',     title: 'Temple Jewellery', desc: 'Sacred temple-inspired pieces honouring centuries of South Indian craft.',  img: '/collection-temple.jpg',  accent: '#b8903c' },
  { badge: 'Diamond · Platinum', title: 'Diamond Rings',  desc: 'GIA-certified diamonds in solitaire and cluster settings.',                 img: '/collection-diamond.jpg', accent: '#9fd4ff' },
  { badge: '18K Gold',         title: 'Gold Necklaces',   desc: 'Everyday elegance in 18K and 22K gold chains and pendants.',               img: '/collection-chain.jpg',   accent: '#e2c97e' },
];

function CollectionCard({ c }: { c: typeof collections[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden cursor-pointer rounded-sm min-h-[380px] border transition-colors duration-400"
      style={{ borderColor: hovered ? `${c.accent}72` : `${c.accent}1a` }}
    >
      {/* Photo */}
      <Image
        src={c.img} alt={c.title} fill sizes="(max-width: 768px) 100vw, 50vw"
        style={{
          objectFit: 'cover', objectPosition: 'center',
          transform: hovered ? 'scale(1.07)' : 'scale(1)',
          transition: 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94)',
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(5,4,3,0.92) 0%, rgba(5,4,3,0.4) 50%, rgba(5,4,3,0.15) 100%)' }} />

      {/* Badge */}
      <div className="absolute top-6 left-6 z-10 font-sans text-[0.52rem] tracking-[0.2em] uppercase px-3 py-1.5 border backdrop-blur-sm"
        style={{ color: c.accent, background: 'rgba(5,4,3,0.65)', borderColor: `${c.accent}35` }}>
        {c.badge}
      </div>

      {/* Corner accent */}
      <div className="absolute top-4 right-4 w-[22px] h-[22px] z-10"
        style={{ borderTop: `1px solid ${c.accent}50`, borderRight: `1px solid ${c.accent}50` }} />

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-7"
        style={{ transform: hovered ? 'translateY(0)' : 'translateY(6px)', transition: 'transform 0.4s ease' }}>
        <h3 className="font-serif font-light leading-tight text-cream mb-2"
          style={{
            fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
            transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
            transition: 'transform 0.4s ease',
          }}>
          {c.title}
        </h3>
        <p className="font-sans text-[0.78rem] leading-[1.65] text-cream-dim max-w-[260px] mb-4"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(8px)', transition: 'opacity 0.35s ease, transform 0.35s ease' }}>
          {c.desc}
        </p>
        <div className="inline-flex items-center gap-2"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(6px)', transition: 'opacity 0.35s ease 0.05s, transform 0.35s ease 0.05s' }}>
          <span className="font-sans text-[0.6rem] tracking-[0.2em] uppercase text-gold">Explore</span>
          <span className="text-gold text-base">→</span>
        </div>
      </div>
    </div>
  );
}

export default function CollectionsSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) { el.classList.add('visible'); return; }
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); observer.disconnect(); }
    }, { threshold: 0.08 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="collections" ref={ref} className="section-reveal"
      style={{ padding: 'clamp(80px,10vw,140px) clamp(1.5rem,6vw,6rem)' }}>
      {/* Header */}
      <div className="mb-14">
        <p className="eyebrow mb-4">The Maison</p>
        <div className="flex items-end justify-between flex-wrap gap-4">
          <h2 className="font-serif font-light leading-[1.05] text-cream"
            style={{ fontSize: 'clamp(2.5rem,5vw,4.5rem)' }}>
            Our <em className="italic text-gold-light">Collections</em>
          </h2>
          <p className="font-sans text-[0.85rem] text-cream-dim max-w-[340px] leading-[1.7]">
            Timeless pieces for every occasion — crafted to shine, made to last.
          </p>
        </div>
        <div className="w-10 h-px bg-gold mt-6 opacity-40" />
      </div>

      {/* 2×2 Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {collections.map((c, i) => <CollectionCard key={i} c={c} />)}
      </div>
    </section>
  );
}
