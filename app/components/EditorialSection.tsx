'use client';
import { useState } from 'react';
import Image from 'next/image';
import { CrownIcon, DiamondIcon, SparkleIcon } from './Icons';

const campaigns = [
  {
    badge: 'Seasonal Feature',
    title: 'The Nizami Royal Trousseau',
    subtitle: 'Heirloom Harams, Chokers & Vaddanam',
    desc: 'Bespoke bridal sets handcrafted in 22K gold with syndicate uncut polki diamonds and Colombian emerald bead drops.',
    img: '/collection-bridal.jpg',
    tag: 'Bridal 2026',
    icon: CrownIcon,
  },
  {
    badge: 'Solitaire Edition',
    title: 'Imperial Solitaire Collection',
    subtitle: 'Certified Diamond Rings & Crowns',
    desc: 'Internationally graded GIA & IGI diamond solitaires precision-mounted in platinum and yellow gold crown settings.',
    img: '/collection-diamond.jpg',
    tag: 'Certified Diamonds',
    icon: DiamondIcon,
  },
];

export default function EditorialSection() {
  return (
    <section className="bg-white py-12 md:py-16 px-6 md:px-12">
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {campaigns.map((c, i) => {
          const IconComp = c.icon;
          return (
            <div
              key={i}
              className="group relative h-[420px] md:h-[480px] rounded-sm overflow-hidden border border-gold/30 shadow-[0_15px_40px_rgba(74,21,75,0.08)] bg-[#faf6f0] cursor-pointer"
            >
              {/* Background Photo */}
              <Image
                src={c.img}
                alt={c.title}
                fill
                style={{ objectFit: 'cover', objectPosition: 'center' }}
                sizes="(max-width: 768px) 100vw, 600px"
                className="group-hover:scale-105 transition-transform duration-1000"
              />
              
              {/* Editorial Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a0835]/95 via-[#2a0835]/45 to-transparent transition-opacity duration-300" />

              {/* Top Badges */}
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
                <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md px-3.5 py-1.5 border border-gold/40 rounded-sm shadow-sm">
                  <IconComp size={14} color="#8c6510" />
                  <span className="font-sans text-[0.58rem] tracking-[0.2em] uppercase font-semibold text-[#8c6510]">
                    {c.badge}
                  </span>
                </div>
                <span className="font-sans text-[0.58rem] tracking-[0.18em] uppercase text-white/90 bg-[#2a0835]/70 backdrop-blur-md px-3 py-1 border border-white/20 rounded-sm">
                  {c.tag}
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 z-10 text-left">
                <p className="font-serif text-[1.1rem] italic text-gold-light mb-1">{c.subtitle}</p>
                <h3 className="font-serif text-[2.2rem] md:text-[2.6rem] font-light text-white leading-tight mb-3">
                  {c.title}
                </h3>
                <p className="font-sans text-[0.86rem] text-[#f4ebf8] leading-relaxed max-w-[460px] mb-6">
                  {c.desc}
                </p>
                <div className="inline-flex items-center gap-3 font-sans text-[0.66rem] tracking-[0.22em] font-semibold uppercase text-gold-light group-hover:text-white transition-colors">
                  <span>Explore Lookbook Catalogue</span>
                  <span className="text-base group-hover:translate-x-1.5 transition-transform">→</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}



