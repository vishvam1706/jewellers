'use client';
import { useEffect, useState } from 'react';
import NJLogo from './NJLogo';
import AppointmentModal from './AppointmentModal';
import { SparkleIcon } from './Icons';

const navLinks = [
  { name: 'Bridal Trousseau', href: '#categories' },
  { name: 'Heritage Collections', href: '#collections' },
  { name: 'The Atelier Craft', href: '#craftsmanship' },
  { name: 'Nizam Legacy', href: '#about' },
  { name: 'Showroom & Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        aria-label="Main Navigation"
        className={`sticky top-0 left-0 right-0 z-[100] flex items-center justify-between px-5 md:px-12 py-3.5 md:py-4 transition-all duration-400 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-xl border-b border-gold/30 shadow-[0_4px_25px_rgba(74,21,75,0.06)]'
            : 'bg-white/90 backdrop-blur-md border-b border-gold/15'
        }`}
      >
        {/* Brand Logo & Crest */}
        <a href="#" className="flex items-center gap-3.5 group no-underline">
          <NJLogo size={46} variant="emblem" className="group-hover:scale-105 transition-transform duration-300 ring-1 ring-gold/40 shadow-xs" />
          <div className="flex flex-col">
            <span className="font-serif text-[1.35rem] md:text-[1.55rem] font-medium tracking-[0.16em] text-[#2a0835] group-hover:text-purple-royal transition-colors duration-300 uppercase leading-none">
              NJ <span className="font-light text-[#8c6510]">JEWELLERS</span>
            </span>
            <span className="font-sans text-[0.52rem] tracking-[0.24em] text-[#6b5576] font-medium uppercase mt-1">
              Royal Gold &amp; Diamonds · Hyderabad · Est 1990
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-sans text-[0.66rem] tracking-[0.18em] font-medium uppercase text-[#5a4860] hover:text-[#4a154b] transition-all duration-300 no-underline relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gradient-to-r after:from-gold after:to-purple-royal hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => setAppointmentOpen(true)}
            className="flex items-center gap-2 font-sans text-[0.64rem] tracking-[0.18em] font-semibold uppercase text-white bg-purple-royal border border-gold/60 px-4.5 py-2.5 no-underline hover:border-gold hover:bg-gradient-to-r hover:from-gold hover:to-gold-light hover:text-[#2a0835] hover:shadow-[0_4px_20px_rgba(212,175,55,0.4)] transition-all duration-300 rounded-sm cursor-pointer"
          >
            <SparkleIcon size={14} color="#e5c158" />
            <span>Book VIP Suite</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden flex flex-col gap-[5px] p-2 bg-transparent border-0 cursor-pointer z-[101]"
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-[24px] h-[1.5px] bg-[#2a0835] block transition-all duration-300"
              style={{
                transform: menuOpen
                  ? i === 0
                    ? 'rotate(45deg) translate(5px, 5px)'
                    : i === 2
                    ? 'rotate(-45deg) translate(5px, -5px)'
                    : ''
                  : '',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-6 bg-white/98 backdrop-blur-2xl transition-all duration-500 p-6"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'all' : 'none',
          transform: menuOpen ? 'scale(1)' : 'scale(0.97)',
        }}
      >
        <div className="mb-2 flex flex-col items-center gap-2 text-center">
          <NJLogo size={64} variant="emblem" />
          <span className="font-serif text-[1.7rem] tracking-[0.15em] text-[#2a0835] uppercase">
            NJ <span className="text-gold">JEWELLERS</span>
          </span>
          <span className="font-sans text-[0.58rem] tracking-[0.25em] text-[#6b5576] font-medium uppercase">
            Jubilee Hills, Hyderabad · Est. 1990
          </span>
        </div>

        <div className="w-12 h-px bg-gradient-to-r from-transparent via-gold to-transparent mb-2" />

        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="font-serif text-[1.6rem] font-light tracking-[0.08em] text-[#2a0835] no-underline hover:text-purple-royal transition-colors duration-300"
          >
            {link.name}
          </a>
        ))}
        
        <button
          onClick={() => {
            setMenuOpen(false);
            setAppointmentOpen(true);
          }}
          className="mt-4 font-sans text-[0.68rem] tracking-[0.2em] uppercase font-semibold text-white bg-purple-royal border border-gold px-8 py-3.5 no-underline hover:bg-gold hover:text-[#2a0835] transition-all duration-300 rounded-sm cursor-pointer shadow-md"
        >
          Book VIP Suite Consultation
        </button>
      </div>

      {/* VIP Appointment Modal */}
      <AppointmentModal isOpen={appointmentOpen} onClose={() => setAppointmentOpen(false)} />
    </>
  );
}



