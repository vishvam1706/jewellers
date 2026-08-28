'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const categories = [
  { tab: 'Bridal Sets',  material: '22K Gold · Polki',    name: 'Kundan Bridal Haram',      desc: 'An heirloom-quality Kundan set with intricate meenakari work — worn from mandap to memories.', img: '/collection-bridal.jpg' },
  { tab: 'Temple Gold',  material: 'Antique Gold',         name: 'Antique Lakshmi Haram',    desc: 'Temple-inspired gold featuring Goddess Lakshmi motifs, crafted in oxidised 22K antique finish.', img: '/collection-temple.jpg' },
  { tab: 'Diamonds',     material: 'Diamond · Platinum',   name: 'Solitaire Eternity Ring',  desc: 'A GIA-certified solitaire diamond in a six-prong platinum setting. Classic. Timeless.', img: '/collection-diamond.jpg' },
  { tab: 'Gold Chains',  material: '18K Gold',             name: 'Rope-Twist Gold Chain',    desc: 'An 18K rope-twist chain in lustrous yellow gold — perfect for everyday elegance.', img: '/collection-chain.jpg' },
];

export default function CategorySection() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) { el.classList.add('visible'); return; }
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.classList.add('visible');
    }, { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const switchTab = (i: number) => {
    if (i === active || animating) return;
    setAnimating(true);
    setTimeout(() => { setActive(i); setAnimating(false); }, 350);
  };

  const cat = categories[active];

  return (
    <section ref={ref} className="section-reveal bg-bg2 border-y border-gold/[0.08]"
      style={{ padding: 'clamp(80px,10vw,140px) clamp(1.5rem,6vw,6rem)' }}>
      <div className="max-w-[1200px] mx-auto">

        {/* Header */}
        <h2 className="font-serif font-light leading-[1.05] text-cream mb-14"
          style={{ fontSize: 'clamp(2.5rem,5vw,4.5rem)' }}>
          Shop By<br />
          <em className="italic text-gold-light">Category</em>
        </h2>

        {/* Tabs */}
        <div className="flex gap-2 mb-16 flex-wrap">
          {categories.map((c, i) => (
            <button
              key={i}
              onClick={() => switchTab(i)}
              className={`font-sans text-[0.65rem] tracking-[0.15em] uppercase px-5 py-2.5 border rounded-sm cursor-pointer transition-all duration-300 ${
                active === i
                  ? 'bg-gold text-bg border-gold'
                  : 'bg-transparent text-cream-dim border-gold/20 hover:border-gold/40'
              }`}
            >
              {c.tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center transition-all duration-350"
          style={{ opacity: animating ? 0 : 1, transform: animating ? 'translateY(10px)' : 'translateY(0)' }}
        >
          {/* Visual */}
          <div className="relative border border-gold/15 overflow-hidden rounded-sm" style={{ aspectRatio: '3/4' }}>
            <Image src={cat.img} alt={cat.name} fill style={{ objectFit: 'cover', objectPosition: 'center' }} sizes="50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-bg/10 to-transparent" />
            <div className="absolute bottom-6 left-6 font-sans text-[0.55rem] tracking-[0.2em] uppercase text-gold bg-bg/80 px-3 py-1.5 border border-gold/20">
              {cat.material}
            </div>
          </div>

          {/* Text */}
          <div>
            <h3 className="font-serif font-normal leading-[1.2] text-cream mb-6"
              style={{ fontSize: 'clamp(2rem,3.5vw,3rem)' }}>
              {cat.name}
            </h3>
            <div className="w-10 h-px bg-gold mb-6 opacity-50" />
            <p className="font-sans text-[0.9rem] leading-[1.8] text-cream-dim mb-10">{cat.desc}</p>
            <a
              href="#contact"
              className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-bg bg-gold px-8 py-3.5 no-underline inline-block hover:bg-gold-light transition-colors duration-300"
            >
              View More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
