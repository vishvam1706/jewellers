'use client';
import { useState } from 'react';
import NJLogo from './NJLogo';
import AppointmentModal from './AppointmentModal';
import { HallmarkIcon, CrownIcon, CertificateIcon, SparkleIcon } from './Icons';

const navLinks = [
  { name: 'Bridal Trousseau', href: '#categories' },
  { name: 'Heritage Collections', href: '#collections' },
  { name: 'The Karigar Atelier', href: '#craftsmanship' },
  { name: 'Nizam Heritage', href: '#about' },
  { name: 'Showroom Location', href: '#contact' },
];

const serviceLinks = [
  'BIS HUID Hallmark Verification',
  'Lifetime Buyback & Exchange Terms',
  'GIA & IGI Solitaire Grading Dossiers',
  'Bespoke Karigar Commission Protocol',
];

export default function Footer() {
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  return (
    <>
      <footer
        id="contact"
        className="bg-[#f8f4ed] border-t border-gold/35 relative overflow-hidden"
        style={{ padding: 'clamp(4rem,7vw,6.5rem) clamp(1.5rem,6vw,6rem) 2.5rem' }}
      >
        {/* Subtle ambient lighting */}
        <div
          className="absolute bottom-0 right-10 w-[500px] h-[350px] rounded-full pointer-events-none opacity-20"
          style={{ background: 'radial-gradient(ellipse, rgba(212,175,55,0.2) 0%, transparent 70%)' }}
        />

        <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-14 relative z-10 text-left">
          {/* Brand & Lineage Column (5 cols) */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4 mb-6">
              <NJLogo size={54} variant="emblem" className="ring-1 ring-gold/40 shadow-sm" />
              <div>
                <div className="font-serif text-[1.7rem] font-medium tracking-[0.16em] text-[#2a0835] uppercase leading-tight">
                  NJ <span className="font-light text-[#8c6510]">JEWELLERS</span>
                </div>
                <div className="font-sans text-[0.52rem] tracking-[0.24em] text-[#6b5576] font-semibold uppercase mt-1">
                  Royal Gold &amp; Diamonds · Hyderabad · Est 1990
                </div>
              </div>
            </div>

            <p className="font-sans text-[0.88rem] leading-[1.85] text-[#5a4860] max-w-[380px] mb-6">
              Custodian of sovereign Nizami and Deccani fine goldsmithing for over three decades. Certified 100% BIS 916 Hallmarked Gold, syndicate uncut Polki, and certified solitaire diamonds.
            </p>

            {/* Hallmarking Trust strip */}
            <div className="p-3.5 bg-white border border-gold/35 rounded-sm max-w-[380px] flex items-center justify-between shadow-xs mb-6 text-[0.72rem] text-[#2a0835]">
              <div className="flex items-center gap-2">
                <HallmarkIcon size={18} color="#8c6510" />
                <span className="font-semibold">BIS Hallmark Certified</span>
              </div>
              <span className="text-[#8c6510] font-sans text-[0.62rem] tracking-[0.1em] uppercase font-semibold">
                Govt Regd #916
              </span>
            </div>

            <div className="flex gap-2.5">
              {['Instagram', 'WhatsApp Concierge', 'YouTube Atelier', 'Facebook'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="font-sans text-[0.62rem] tracking-[0.14em] font-semibold text-purple-royal border border-gold/30 bg-white px-3 py-1.5 no-underline hover:text-white hover:border-purple-royal hover:bg-purple-royal hover:shadow-sm transition-all duration-300 rounded-sm"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation & Client Services (3 cols) */}
          <div className="md:col-span-3">
            <p className="font-sans text-[0.62rem] tracking-[0.22em] uppercase text-[#8c6510] font-semibold mb-5">
              Explore The Maison
            </p>
            <div className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <a
                  key={l.name}
                  href={l.href}
                  className="font-sans text-[0.84rem] text-[#5a4860] no-underline hover:text-purple-royal hover:translate-x-1 transition-all duration-300 inline-block font-medium"
                >
                  {l.name}
                </a>
              ))}
              <div className="h-2 border-t border-gold/20 my-1" />
              {serviceLinks.map((l) => (
                <span
                  key={l}
                  className="font-sans text-[0.76rem] text-[#8c7a96] block leading-relaxed"
                >
                  {l}
                </span>
              ))}
            </div>
          </div>

          {/* Flagship Showroom & Valet (4 cols) */}
          <div className="md:col-span-4">
            <p className="font-sans text-[0.62rem] tracking-[0.22em] uppercase text-[#8c6510] font-semibold mb-5">
              Jubilee Hills Flagship Atelier
            </p>
            <p className="font-sans text-[0.86rem] leading-[1.85] text-[#5a4860] mb-4">
              Road No. 36, Beside Metro Pillar 1680,<br />
              Jubilee Hills, Hyderabad, Telangana 500033,<br />
              India
            </p>
            
            <a
              href="tel:+917386125916"
              className="font-serif text-[1.3rem] text-[#8c6510] no-underline block mb-2 hover:text-purple-royal transition-colors duration-300 font-normal"
            >
              +91 73861 25916
            </a>

            <p className="font-sans text-[0.76rem] text-[#6b5576] leading-[1.7] mb-6">
              Monday–Saturday: 11:00 AM – 8:30 PM<br />
              Sunday: 2:30 PM – 8:30 PM · Private Valet Available
            </p>

            <button
              onClick={() => setAppointmentOpen(true)}
              className="w-full py-3 bg-gradient-to-r from-gold-light via-gold to-[#a17714] text-[#2a0835] font-sans text-[0.68rem] tracking-[0.18em] uppercase font-semibold rounded-sm border-0 cursor-pointer shadow-sm hover:scale-[1.01] transition-transform text-center"
            >
              Request Flagship Suite Viewing
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent mb-7" />

        {/* Bottom bar */}
        <div className="max-w-[1320px] mx-auto flex justify-between items-center flex-wrap gap-4 relative z-10 text-[0.74rem] text-[#8c7a96]">
          <p>
            © 2026 NJ Jewellers Pvt Ltd. All Rights Reserved. BIS 916 Sovereign Hallmark Purity Guaranteed.
          </p>
          <div className="flex items-center gap-4">
            <span>BIS Hallmarked</span>
            <span>·</span>
            <span>IGI / GIA Solitaires</span>
            <span>·</span>
            <span>Hyderabad, India</span>
          </div>
        </div>
      </footer>

      {/* Appointment Modal */}
      <AppointmentModal isOpen={appointmentOpen} onClose={() => setAppointmentOpen(false)} />
    </>
  );
}



