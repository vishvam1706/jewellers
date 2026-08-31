'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { CrownIcon, SparkleIcon, HallmarkIcon, DiamondIcon } from './Icons';

const collections = [
  {
    badge: 'Nizami Jadau',
    title: 'Royal Bridal Harams',
    purity: '22K Gold · Natural Polki',
    desc: 'Grand multi-tiered bridal harams adorned with syndicate uncut polki diamonds, carved emerald drops, and Meenakari enamelwork.',
    img: '/collection-bridal.jpg',
    accent: '#8c6510',
    meta: 'Heirloom Trousseau',
  },
  {
    badge: 'Deccan Heritage',
    title: 'Nakshi Temple Treasures',
    purity: 'Antique 22K Gold',
    desc: 'Sacred hand-chiselled temple gold depicting Lakshmi and peacock motifs, finished in authentic Deccani antique patina.',
    img: '/collection-temple.jpg',
    accent: '#b8860b',
    meta: 'Ceremonial Gold',
  },
  {
    badge: 'High Jewellery',
    title: 'Certified Solitaire Crowns',
    purity: 'IGI / GIA Certified · Platinum 950',
    desc: 'Internationally certified triple-excellent solitaires in six-prong royal crown mounts with hidden pavé diamond accents.',
    img: '/collection-diamond.jpg',
    accent: '#7e22ce',
    meta: 'Milestone Diamonds',
  },
  {
    badge: 'Atelier Signature',
    title: 'Imperial Chains & Kadas',
    purity: '22K Hallmarked Gold (916)',
    desc: 'Solid hand-linked Nizam rope-twist gold chains and hand-hammered kadas crafted for lifelong daily grace.',
    img: '/collection-chain.jpg',
    accent: '#c59b27',
    meta: 'Daily Sovereignty',
  },
];

function CollectionCard({ c }: { c: (typeof collections)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden cursor-pointer rounded-sm min-h-[420px] md:min-h-[480px] border transition-all duration-500 group shadow-md"
      style={{
        borderColor: hovered ? 'rgba(184,134,11,0.8)' : 'rgba(184,134,11,0.25)',
        boxShadow: hovered ? '0 20px 45px -10px rgba(74,21,75,0.18)' : '0 4px 20px rgba(0,0,0,0.04)',
      }}
    >
      {/* Photo */}
      <Image
        src={c.img}
        alt={c.title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        style={{
          objectFit: 'cover',
          objectPosition: 'center',
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      />

      {/* Royal Gradient overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'linear-gradient(to top, rgba(30,8,38,0.94) 0%, rgba(30,8,38,0.45) 50%, rgba(0,0,0,0.1) 100%)',
        }}
      />

      {/* Top Badges */}
      <div className="absolute top-6 left-6 right-6 z-10 flex items-center justify-between">
        <div className="font-sans text-[0.55rem] tracking-[0.2em] font-semibold uppercase px-3 py-1.5 border border-gold/40 bg-white/95 backdrop-blur-md text-[#8c6510] rounded-sm shadow-xs">
          {c.badge}
        </div>
        <span className="font-sans text-[0.55rem] tracking-[0.16em] uppercase text-white/90 bg-[#2a0835]/70 backdrop-blur-md px-2.5 py-1 border border-white/20 rounded-xs">
          {c.meta}
        </span>
      </div>

      {/* Corner gold accent */}
      <div
        className="absolute top-4 right-4 w-[20px] h-[20px] z-10 transition-transform duration-300"
        style={{
          borderTop: '2px solid rgba(229,193,88,0.8)',
          borderRight: '2px solid rgba(229,193,88,0.8)',
          transform: hovered ? 'scale(1.1)' : 'scale(1)',
        }}
      />

      {/* Bottom content */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 p-7 md:p-8 text-left"
        style={{
          transform: hovered ? 'translateY(0)' : 'translateY(4px)',
          transition: 'transform 0.4s ease',
        }}
      >
        <p className="font-sans text-[0.62rem] tracking-[0.18em] uppercase text-gold-light font-medium mb-1">
          {c.purity}
        </p>
        <h3
          className="font-serif font-light leading-tight text-white mb-2 text-[1.8rem] md:text-[2.2rem]"
        >
          {c.title}
        </h3>
        <p
          className="font-sans text-[0.84rem] leading-[1.65] text-[#f4ebf8] max-w-[340px] mb-4"
          style={{
            opacity: hovered ? 1 : 0.9,
            transform: hovered ? 'translateY(0)' : 'translateY(4px)',
            transition: 'opacity 0.35s ease, transform 0.35s ease',
          }}
        >
          {c.desc}
        </p>
        <div className="inline-flex items-center gap-2 font-sans text-[0.64rem] tracking-[0.2em] font-semibold uppercase text-gold-light group-hover:text-white transition-colors">
          <span>Explore Collection Catalogue</span>
          <span className="text-base">→</span>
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
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="collections"
      ref={ref}
      className="section-reveal relative overflow-hidden bg-white"
      style={{ padding: 'clamp(70px,9vw,130px) clamp(1.5rem,6vw,6rem)' }}
    >
      {/* Header */}
      <div className="mb-14 relative z-10 text-left">
        <div className="inline-flex items-center gap-2 text-[#8c6510] mb-3">
          <CrownIcon size={16} color="#8c6510" />
          <span className="eyebrow">The Royal Collections</span>
        </div>

        <div className="flex items-end justify-between flex-wrap gap-6">
          <h2
            className="font-serif font-light leading-[1.06] text-[#2a0835]"
            style={{ fontSize: 'clamp(2.4rem,4.5vw,4.2rem)' }}
          >
            The Imperial <em className="italic text-[#8c6510] font-normal">Vaults</em>
          </h2>
          <p className="font-sans text-[0.9rem] text-[#5a4860] max-w-[420px] leading-relaxed">
            From the royal court jewellery of Old Hyderabad to modern certified solitaire engagement crowns.
          </p>
        </div>
        <div className="w-14 h-0.5 bg-gradient-to-r from-gold via-purple-royal to-transparent mt-5" />
      </div>

      {/* 2×2 Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        {collections.map((c, i) => (
          <CollectionCard key={i} c={c} />
        ))}
      </div>
    </section>
  );
}



