'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import NJLogo from './NJLogo';
import AppointmentModal from './AppointmentModal';
import { CrownIcon, HallmarkIcon, CertificateIcon, SparkleIcon } from './Icons';

export default function HeroSection() {
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  return (
    <>
      <section className="relative w-full min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#ffffff] pt-8 pb-16 px-6 md:px-12">
        {/* Subtle Pearl Ivory Glow & Background Framing */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#fdfbf7] via-[#ffffff] to-[#faf6f0] pointer-events-none" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[550px] rounded-full pointer-events-none opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.2) 0%, rgba(147,51,234,0.06) 45%, transparent 70%)' }}
        />

        {/* Fine Editorial Gold Borders */}
        <div className="absolute top-6 left-6 w-8 h-8 border-t border-l border-gold/40 pointer-events-none hidden md:block" />
        <div className="absolute top-6 right-6 w-8 h-8 border-t border-r border-gold/40 pointer-events-none hidden md:block" />
        <div className="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-gold/40 pointer-events-none hidden md:block" />
        <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-gold/40 pointer-events-none hidden md:block" />

        {/* Content Container */}
        <div className="max-w-[1280px] w-full mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Text Column (7 cols) */}
          <div className="lg:col-span-7 text-left">
            {/* Campaign Eyebrow */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#faf6f0] border border-gold/35 rounded-full mb-6 shadow-xs">
              <CrownIcon size={14} color="#8c6510" />
              <span className="font-sans text-[0.62rem] md:text-[0.68rem] tracking-[0.22em] uppercase font-semibold text-[#8c6510]">
                Festive &amp; Bridal Lookbook · Autumn 2026
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif font-light text-[#2a0835] leading-[1.04] tracking-[-0.01em] mb-6 text-[2.9rem] sm:text-[3.8rem] md:text-[4.6rem] xl:text-[5.2rem]">
              Where Nizami Splendour Meets <em className="italic font-normal text-[#8c6510]">Imperial Gold.</em>
            </h1>

            {/* Editorial Narrative */}
            <p className="font-sans text-[0.94rem] md:text-[1.05rem] leading-[1.8] text-[#5a4860] max-w-[580px] mb-8">
              Three decades of master goldsmithing in Hyderabad. We hand-craft heirloom bridal sets, certified diamond solitaires, and antique temple treasures for the discerning connoisseur.
            </p>

            {/* Actions */}
            <div className="flex items-center gap-4 flex-wrap mb-10">
              <a
                href="#categories"
                className="inline-flex items-center gap-2.5 font-sans text-[0.7rem] tracking-[0.2em] font-semibold uppercase text-[#2a0835] bg-gradient-to-r from-gold-light via-gold to-[#a17714] px-8 py-3.5 no-underline hover:shadow-[0_6px_25px_rgba(212,175,55,0.4)] hover:scale-[1.02] transition-all duration-300 rounded-sm"
              >
                <span>Explore The Royal Edit</span>
                <span className="text-base leading-none">→</span>
              </a>

              <button
                onClick={() => setAppointmentOpen(true)}
                className="inline-flex items-center gap-2 font-sans text-[0.7rem] tracking-[0.18em] font-semibold uppercase text-purple-royal hover:text-white border border-purple-royal/40 hover:bg-purple-royal px-7 py-3.5 bg-white transition-all duration-300 rounded-sm cursor-pointer shadow-xs"
              >
                <SparkleIcon size={14} color="#8c6510" />
                <span>Reserve VIP Suite</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-gold/20 grid grid-cols-3 gap-3 max-w-[540px]">
              <div className="flex items-center gap-2">
                <HallmarkIcon size={18} color="#8c6510" />
                <span className="font-sans text-[0.62rem] tracking-[0.1em] uppercase font-semibold text-[#2a0835] leading-tight">
                  100% BIS 916 Hallmarked
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CertificateIcon size={18} color="#8c6510" />
                <span className="font-sans text-[0.62rem] tracking-[0.1em] uppercase font-semibold text-[#2a0835] leading-tight">
                  IGI &amp; GIA Certified
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CrownIcon size={18} color="#8c6510" />
                <span className="font-sans text-[0.62rem] tracking-[0.1em] uppercase font-semibold text-[#2a0835] leading-tight">
                  36-Yr Karigar Lineage
                </span>
              </div>
            </div>
          </div>

          {/* Right Image Column (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[440px] rounded-sm overflow-hidden border border-gold/35 shadow-[0_20px_50px_rgba(42,8,53,0.12)] bg-[#faf6f0] p-2.5">
              <div className="relative w-full aspect-[4/5] rounded-xs overflow-hidden">
                <Image
                  src="/hero-ring.jpg"
                  alt="NJ Jewellers mastercrafted royal gold and diamond bridal haram"
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'center 35%' }}
                  priority
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2a0835]/60 via-transparent to-transparent pointer-events-none" />
                
                {/* Floating Emblem Tag */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 border border-gold/30 rounded-sm flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-3">
                    <NJLogo size={36} variant="emblem" />
                    <div>
                      <p className="font-serif text-[0.92rem] text-[#2a0835] font-medium leading-none">The Nizami Jadau Choker</p>
                      <p className="font-sans text-[0.55rem] tracking-[0.15em] uppercase text-[#8c6510] font-semibold mt-1">22K Gold · Handcrafted Polki</p>
                    </div>
                  </div>
                  <span className="font-sans text-[0.58rem] tracking-[0.15em] uppercase px-2.5 py-1 bg-purple-soft text-purple-royal font-semibold border border-purple-royal/20 rounded-xs">
                    Limited
                  </span>
                </div>
              </div>
            </div>

            {/* Ornate corner frame */}
            <div className="absolute -top-3 -right-3 w-12 h-12 border-t-2 border-r-2 border-gold pointer-events-none hidden sm:block" />
            <div className="absolute -bottom-3 -left-3 w-12 h-12 border-b-2 border-l-2 border-gold pointer-events-none hidden sm:block" />
          </div>
        </div>
      </section>

      {/* Appointment Modal */}
      <AppointmentModal isOpen={appointmentOpen} onClose={() => setAppointmentOpen(false)} />
    </>
  );
}



