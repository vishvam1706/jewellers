'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const collections = [
  {
    badge: '22K Gold · Polki',
    title: 'Bridal Sets',
    desc: 'Handcrafted Kundan and Polki bridal harams designed for timeless royal celebrations.',
    img: '/collection-bridal.jpg',
    accent: '#b8860b',
  },
  {
    badge: 'Antique 22K Gold',
    title: 'Temple Jewellery',
    desc: 'Sacred temple-inspired masterpieces honouring centuries of royal Deccan goldsmithing.',
    img: '/collection-temple.jpg',
    accent: '#c59b27',
  },
  {
    badge: 'Diamond · Platinum',
    title: 'Diamond Rings',
    desc: 'Certified solitaire diamonds and crown pavé settings for eternal milestones.',
    img: '/collection-diamond.jpg',
    accent: '#9333ea',
  },
  {
    badge: '18K & 22K Gold',
    title: 'Royal Necklaces',
    desc: 'Everyday grace and ceremonial luxury in hallmarked gold chains and pendants.',
    img: '/collection-chain.jpg',
    accent: '#d4af37',
  },
];

function CollectionCard({ c }: { c: (typeof collections)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden cursor-pointer rounded-sm min-h-[400px] border transition-all duration-500 group shadow-md"
      style={{
        borderColor: hovered ? `${c.accent}` : 'rgba(212,175,55,0.3)',
        boxShadow: hovered ? '0 20px 45px -10px rgba(74,21,75,0.2)' : '0 4px 20px rgba(0,0,0,0.06)',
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
            'linear-gradient(to top, rgba(26,6,35,0.92) 0%, rgba(26,6,35,0.45) 50%, rgba(255,255,255,0.05) 100%)',
        }}
      />

      {/* Badge */}
      <div
        className="absolute top-6 left-6 z-10 font-sans text-[0.54rem] tracking-[0.22em] font-semibold uppercase px-3.5 py-1.5 border backdrop-blur-md rounded-sm"
        style={{
          color: '#ffffff',
          background: 'rgba(42,8,53,0.85)',
          borderColor: 'rgba(212,175,55,0.6)',
        }}
      >
        {c.badge}
      </div>

      {/* Corner accent */}
      <div
        className="absolute top-4 right-4 w-[24px] h-[24px] z-10 transition-transform duration-300"
        style={{
          borderTop: `2px solid ${c.accent}`,
          borderRight: `2px solid ${c.accent}`,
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
          className="font-serif font-light leading-tight text-white mb-2"
          style={{
            fontSize: 'clamp(1.7rem, 2.5vw, 2.3rem)',
            transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
            transition: 'transform 0.4s ease',
          }}
        >
          {c.title}
        </h3>
        <p
          className="font-sans text-[0.84rem] leading-[1.65] text-[#f0e6f6] max-w-[280px] mb-4"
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
          <span className="font-sans text-[0.64rem] tracking-[0.22em] font-semibold uppercase text-gold-light">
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
      className="section-reveal relative overflow-hidden bg-white"
      style={{ padding: 'clamp(80px,10vw,140px) clamp(1.5rem,6vw,6rem)' }}
    >
      {/* Header */}
      <div className="mb-14 relative z-10">
        <p className="eyebrow mb-4 text-[#8c6510]">The NJ Maison</p>
        <div className="flex items-end justify-between flex-wrap gap-4">
          <h2
            className="font-serif font-light leading-[1.05] text-[#2a0835]"
            style={{ fontSize: 'clamp(2.5rem,5vw,4.5rem)' }}
          >
            Our Royal <em className="italic shimmer-gold font-normal">Collections</em>
          </h2>
          <p className="font-sans text-[0.9rem] text-[#5a4860] max-w-[360px] leading-[1.7]">
            Timeless masterworks for every milestone — crafted with imperial purity, made to last generations.
          </p>
        </div>
        <div className="w-14 h-0.5 bg-gradient-to-r from-gold via-purple-royal to-transparent mt-6" />
      </div>

      {/* 2×2 Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
        {collections.map((c, i) => (
          <CollectionCard key={i} c={c} />
        ))}
      </div>
    </section>
  );
}


