'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const collections = [
  {
    badge: '22K Gold · Polki',
    title: 'Bridal Sets',
    desc: 'Handcrafted Kundan and Polki bridal harams designed for timeless royal celebrations.',
    img: '/collection-bridal.jpg',
    accent: '#d4af37',
  },
  {
    badge: 'Antique 22K Gold',
    title: 'Temple Jewellery',
    desc: 'Sacred temple-inspired masterpieces honouring centuries of royal Deccan goldsmithing.',
    img: '/collection-temple.jpg',
    accent: '#e5b84c',
  },
  {
    badge: 'Diamond · Platinum',
    title: 'Diamond Rings',
    desc: 'Certified solitaire diamonds and crown pavé settings for eternal milestones.',
    img: '/collection-diamond.jpg',
    accent: '#c084fc',
  },
  {
    badge: '18K & 22K Gold',
    title: 'Royal Necklaces',
    desc: 'Everyday grace and ceremonial luxury in hallmarked gold chains and pendants.',
    img: '/collection-chain.jpg',
    accent: '#f5e2a3',
  },
];

function CollectionCard({ c }: { c: (typeof collections)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden cursor-pointer rounded-sm min-h-[400px] border transition-all duration-500 group"
      style={{
        borderColor: hovered ? `${c.accent}80` : 'rgba(212,175,55,0.15)',
        boxShadow: hovered ? `0 15px 40px -10px ${c.accent}30` : 'none',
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
          transform: hovered ? 'scale(1.08)' : 'scale(1)',
          transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      />

      {/* Royal Gradient overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'linear-gradient(to top, rgba(13,6,20,0.95) 0%, rgba(20,10,33,0.55) 50%, rgba(13,6,20,0.2) 100%)',
        }}
      />

      {/* Badge */}
      <div
        className="absolute top-6 left-6 z-10 font-sans text-[0.54rem] tracking-[0.22em] uppercase px-3.5 py-1.5 border backdrop-blur-md rounded-sm"
        style={{
          color: c.accent,
          background: 'rgba(13,6,20,0.75)',
          borderColor: `${c.accent}40`,
        }}
      >
        {c.badge}
      </div>

      {/* Corner accent */}
      <div
        className="absolute top-4 right-4 w-[24px] h-[24px] z-10 transition-transform duration-300"
        style={{
          borderTop: `1.5px solid ${c.accent}70`,
          borderRight: `1.5px solid ${c.accent}70`,
          transform: hovered ? 'scale(1.15)' : 'scale(1)',
        }}
      />

      {/* Bottom content */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 p-8"
        style={{
          transform: hovered ? 'translateY(0)' : 'translateY(6px)',
          transition: 'transform 0.4s ease',
        }}
      >
        <h3
          className="font-serif font-light leading-tight text-cream mb-2"
          style={{
            fontSize: 'clamp(1.7rem, 2.5vw, 2.3rem)',
            transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
            transition: 'transform 0.4s ease',
          }}
        >
          {c.title}
        </h3>
        <p
          className="font-sans text-[0.82rem] leading-[1.65] text-cream-dim max-w-[280px] mb-4"
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.35s ease, transform 0.35s ease',
          }}
        >
          {c.desc}
        </p>
        <div
          className="inline-flex items-center gap-2"
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(6px)',
            transition: 'opacity 0.35s ease 0.05s, transform 0.35s ease 0.05s',
          }}
        >
          <span className="font-sans text-[0.62rem] tracking-[0.22em] uppercase text-gold-light">
            Explore Collection
          </span>
          <span className="text-gold-light text-base">→</span>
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
      className="section-reveal relative overflow-hidden"
      style={{ padding: 'clamp(80px,10vw,140px) clamp(1.5rem,6vw,6rem)' }}
    >
      {/* Subtle purple background halo */}
      <div
        className="absolute bottom-0 left-1/3 w-[600px] h-[600px] rounded-full pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(107,33,168,0.35) 0%, transparent 70%)' }}
      />

      {/* Header */}
      <div className="mb-14 relative z-10">
        <p className="eyebrow mb-4 text-gold">The NJ Maison</p>
        <div className="flex items-end justify-between flex-wrap gap-4">
          <h2
            className="font-serif font-light leading-[1.05] text-cream"
            style={{ fontSize: 'clamp(2.5rem,5vw,4.5rem)' }}
          >
            Our Royal <em className="italic shimmer-gold font-normal">Collections</em>
          </h2>
          <p className="font-sans text-[0.88rem] text-cream-dim max-w-[360px] leading-[1.7]">
            Timeless masterworks for every milestone — crafted with imperial purity, made to last generations.
          </p>
        </div>
        <div className="w-14 h-0.5 bg-gradient-to-r from-gold via-purple-glow to-transparent mt-6" />
      </div>

      {/* 2×2 Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 relative z-10">
        {collections.map((c, i) => (
          <CollectionCard key={i} c={c} />
        ))}
      </div>
    </section>
  );
}

