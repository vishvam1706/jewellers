'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const categories = [
  {
    tab: 'Bridal Sets',
    material: '22K Gold · Polki',
    name: 'Kundan & Polki Royal Bridal Haram',
    desc: 'An heirloom-quality bridal set with intricate meenakari work and hand-selected polki diamonds — crafted for your royal wedding day.',
    img: '/collection-bridal.jpg',
  },
  {
    tab: 'Temple Gold',
    material: 'Antique 22K Gold',
    name: 'Antique Lakshmi Sacred Haram',
    desc: 'Temple-inspired gold artistry featuring Goddess Lakshmi motifs and Nakshi carving, finished in rich 22K antique oxidised gold.',
    img: '/collection-temple.jpg',
  },
  {
    tab: 'Diamonds',
    material: 'IGI & GIA Certified Diamond',
    name: 'Solitaire Crown Diamond Ring',
    desc: 'A certified brilliant-cut diamond set in an exquisite six-prong platinum & yellow gold crown mount. Pure elegance.',
    img: '/collection-diamond.jpg',
  },
  {
    tab: 'Gold Chains',
    material: '18K & 22K Gold',
    name: 'Rope-Twist Imperial Gold Chain',
    desc: 'An 18K rope-twist chain in lustrous royal yellow gold — handcrafted for everyday grace and lasting brilliance.',
    img: '/collection-chain.jpg',
  },
];

export default function CategorySection() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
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
        if (e.isIntersecting) el.classList.add('visible');
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const switchTab = (i: number) => {
    if (i === active || animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(i);
      setAnimating(false);
    }, 300);
  };

  const cat = categories[active];

  return (
    <section
      ref={ref}
      className="section-reveal bg-[#faf6f0] border-y border-gold/25 relative overflow-hidden"
      style={{ padding: 'clamp(80px,10vw,140px) clamp(1.5rem,6vw,6rem)' }}
    >
      {/* Subtle ambient lighting */}
      <div
        className="absolute -top-40 right-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)' }}
      />

      <div className="max-w-[1200px] mx-auto relative z-10">
        {/* Header */}
        <div className="mb-14">
          <p className="eyebrow mb-3 text-[#8c6510]">Curated Portfolio</p>
          <h2
            className="font-serif font-light leading-[1.05] text-[#2a0835]"
            style={{ fontSize: 'clamp(2.5rem,5vw,4.5rem)' }}
          >
            Shop By<br />
            <em className="italic shimmer-gold font-normal">Category</em>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex gap-2.5 mb-16 flex-wrap">
          {categories.map((c, i) => (
            <button
              key={i}
              onClick={() => switchTab(i)}
              className={`font-sans text-[0.68rem] tracking-[0.18em] uppercase px-6 py-3 border rounded-sm cursor-pointer transition-all duration-300 ${
                active === i
                  ? 'bg-gradient-to-r from-gold-light via-gold to-[#a17714] text-[#2a0835] font-semibold border-gold shadow-[0_4px_15px_rgba(212,175,55,0.35)] scale-105'
                  : 'bg-white text-[#5a4860] border-gold/30 hover:border-gold hover:text-[#2a0835] hover:shadow-sm'
              }`}
            >
              {c.tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center transition-all duration-300"
          style={{ opacity: animating ? 0 : 1, transform: animating ? 'translateY(12px)' : 'translateY(0)' }}
        >
          {/* Visual */}
          <div className="relative border border-gold/30 bg-white overflow-hidden rounded-sm shadow-[0_12px_35px_rgba(74,21,75,0.09)]" style={{ aspectRatio: '3/4' }}>
            <Image
              src={cat.img}
              alt={cat.name}
              fill
              style={{ objectFit: 'cover', objectPosition: 'center' }}
              sizes="50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 font-sans text-[0.58rem] tracking-[0.22em] font-semibold uppercase text-[#8c6510] bg-white/95 backdrop-blur-md px-4 py-2 border border-gold/40 shadow-sm rounded-sm">
              {cat.material}
            </div>
          </div>

          {/* Text */}
          <div>
            <h3
              className="font-serif font-normal leading-[1.15] text-[#2a0835] mb-6"
              style={{ fontSize: 'clamp(2rem,3.5vw,3rem)' }}
            >
              {cat.name}
            </h3>
            <div className="w-14 h-0.5 bg-gradient-to-r from-gold via-purple-royal to-transparent mb-6" />
            <p className="font-sans text-[0.94rem] leading-[1.9] text-[#5a4860] mb-10">{cat.desc}</p>
            <a
              href="#contact"
              className="font-sans text-[0.68rem] tracking-[0.22em] uppercase text-[#2a0835] bg-gradient-to-r from-gold-light via-gold to-[#a17714] font-semibold px-8 py-3.5 no-underline inline-block hover:shadow-[0_6px_25px_rgba(212,175,55,0.4)] hover:scale-105 transition-all duration-300 rounded-sm"
            >
              Enquire For This Collection
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


