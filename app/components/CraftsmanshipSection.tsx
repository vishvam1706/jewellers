'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { KarigarIcon, HallmarkIcon, SparkleIcon, CertificateIcon } from './Icons';

const steps = [
  {
    step: '01',
    title: 'Chitrai & Nakshi Carving',
    desc: 'Intricate relief hand-chivelling by hereditary master goldsmiths into solid 22K gold sheets.',
  },
  {
    step: '02',
    title: 'Jadau Setting',
    desc: 'Syndicate uncut polki diamonds set delicately using pure 24K gold foil (kundan) without heat.',
  },
  {
    step: '03',
    title: 'Meenakari Enamelling',
    desc: 'Vibrant mineral enamel melted into reverse cavities to ensure royal skin comfort and heirloom beauty.',
  },
  {
    step: '04',
    title: 'BIS Laser Hallmarking',
    desc: 'Every finished creation receives sovereign HUID laser engraving verifying exact karat purity.',
  },
];

export default function CraftsmanshipSection() {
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

  return (
    <section
      id="craftsmanship"
      ref={ref}
      className="section-reveal w-full grid grid-cols-1 lg:grid-cols-12 min-h-[640px] border-y border-gold/25 bg-white"
    >
      {/* Left — full-bleed photo with workshop label (5 cols) */}
      <div className="lg:col-span-5 relative overflow-hidden min-h-[440px] lg:min-h-[680px] bg-[#faf6f0]">
        <Image
          src="/craftsmanship.jpg"
          alt="Master karigar hand-setting uncut diamonds into 22K gold bridal jewellery at NJ Jewellers"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          sizes="(max-width: 1024px) 100vw, 45vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-purple-royal/15" />
        
        <div className="absolute top-8 left-8 w-10 h-10 border-t-2 border-l-2 border-gold" />
        <div className="absolute bottom-8 right-8 w-10 h-10 border-b-2 border-r-2 border-gold" />

        <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md p-4 border border-gold/40 rounded-sm max-w-[280px] shadow-md">
          <div className="flex items-center gap-2 text-[#8c6510] mb-1">
            <KarigarIcon size={16} color="#8c6510" />
            <span className="font-sans text-[0.58rem] tracking-[0.2em] uppercase font-semibold">The Karigar Guild</span>
          </div>
          <p className="font-serif text-[1rem] text-[#2a0835] font-medium leading-tight">Master Craftsmen of Old Hyderabad</p>
        </div>
      </div>

      {/* Right — Atelier Process & Step Breakdown (7 cols) */}
      <div
        className="lg:col-span-7 bg-gradient-to-br from-[#ffffff] via-[#fbf8f3] to-[#f7f0e6] flex items-center relative overflow-hidden"
        style={{ padding: 'clamp(3rem,6vw,5.5rem) clamp(1.5rem,5vw,4.5rem)' }}
      >
        <div className="max-w-[580px] relative z-10 text-left">
          <div className="inline-flex items-center gap-2 text-[#8c6510] mb-4">
            <KarigarIcon size={16} color="#8c6510" />
            <span className="eyebrow">The Atelier Methodology</span>
          </div>

          <h2
            className="font-serif font-light leading-[1.04] mb-4 text-[#2a0835]"
            style={{ fontSize: 'clamp(2.4rem,4.5vw,4.4rem)' }}
          >
            The Four Pillars Of <em className="italic text-[#8c6510]">Royal Goldsmithing.</em>
          </h2>

          <div className="w-14 h-0.5 mb-8 bg-gradient-to-r from-gold via-purple-royal to-transparent" />

          {/* 4 Process Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            {steps.map((s) => (
              <div key={s.step} className="p-4 bg-white/90 border border-gold/25 rounded-sm shadow-xs hover:border-gold transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-serif text-[1.4rem] text-[#8c6510] font-light leading-none">{s.step}</span>
                  <div className="w-2 h-2 rounded-full bg-[#8c6510]/30" />
                </div>
                <h3 className="font-serif text-[1.1rem] text-[#2a0835] font-medium mb-1.5">{s.title}</h3>
                <p className="font-sans text-[0.8rem] leading-[1.65] text-[#5a4860]">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Live Karigar metrics */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gold/20">
            <div>
              <div className="font-serif text-[1.8rem] text-[#8c6010] font-light leading-none">180+</div>
              <div className="font-sans text-[0.56rem] tracking-[0.16em] uppercase mt-1 text-[#6b5576] font-semibold">Hours Per Haram</div>
            </div>
            <div>
              <div className="font-serif text-[1.8rem] text-[#8c6010] font-light leading-none">100%</div>
              <div className="font-sans text-[0.56rem] tracking-[0.16em] uppercase mt-1 text-[#6b5576] font-semibold">Hand-Set Stones</div>
            </div>
            <div>
              <div className="font-serif text-[1.8rem] text-[#8c6010] font-light leading-none">0%</div>
              <div className="font-sans text-[0.56rem] tracking-[0.16em] uppercase mt-1 text-[#6b5576] font-semibold">Machine Solder</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



