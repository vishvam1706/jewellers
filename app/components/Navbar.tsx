'use client';
import { useEffect, useState } from 'react';
import NJLogo from './NJLogo';

const navLinks = ['Collections', 'Reels', 'Craftsmanship', 'About', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-12 py-4 md:py-5 transition-all duration-500 ${
          scrolled
            ? 'bg-white/92 backdrop-blur-xl border-b border-gold/25 shadow-[0_6px_30px_rgba(74,21,75,0.07)]'
            : 'bg-gradient-to-b from-white/95 via-white/80 to-transparent border-b border-transparent'
        }`}
      >
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-3.5 group no-underline">
          <NJLogo size={48} variant="emblem" className="group-hover:scale-105 transition-transform duration-300 ring-1 ring-gold/40 shadow-sm" />
          <div className="flex flex-col">
            <span className="font-serif text-[1.4rem] md:text-[1.6rem] font-medium tracking-[0.18em] text-[#2a0835] group-hover:text-purple-royal transition-colors duration-300 uppercase leading-none">
              NJ <span className="font-light text-gold">JEWELLERS</span>
            </span>
            <span className="font-sans text-[0.52rem] tracking-[0.25em] text-[#6b5576] font-medium uppercase mt-1">
              Royal Gold &amp; Diamonds · Est 1990
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-sans text-[0.68rem] tracking-[0.2em] font-medium uppercase text-[#5a4860] hover:text-purple-royal transition-all duration-300 no-underline relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gradient-to-r after:from-gold after:to-purple-glow hover:after:w-full after:transition-all after:duration-300"
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="font-sans text-[0.65rem] tracking-[0.18em] font-semibold uppercase text-white bg-purple-royal border border-gold/60 px-5 py-2.5 no-underline hover:border-gold hover:bg-gradient-to-r hover:from-gold hover:to-gold-light hover:text-[#2a0835] hover:shadow-[0_4px_20px_rgba(212,175,55,0.4)] transition-all duration-400 rounded-sm"
          >
            Book Consultation
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] p-2 bg-transparent border-0 cursor-pointer z-[101]"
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
        className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-8 bg-white/98 backdrop-blur-2xl transition-all duration-500"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'all' : 'none',
          transform: menuOpen ? 'scale(1)' : 'scale(0.97)',
        }}
      >
        <div className="mb-2 flex flex-col items-center gap-3">
          <NJLogo size={70} variant="emblem" />
          <span className="font-serif text-[1.8rem] tracking-[0.15em] text-[#2a0835] uppercase">
            NJ <span className="text-gold">JEWELLERS</span>
          </span>
          <span className="font-sans text-[0.6rem] tracking-[0.25em] text-[#6b5576] font-medium uppercase">
            Est. 1990 · Hyderabad
          </span>
        </div>

        <div className="w-12 h-px bg-gradient-to-r from-transparent via-gold to-transparent mb-2" />

        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
            className="font-serif text-[2.2rem] font-light tracking-[0.12em] text-[#2a0835] no-underline hover:text-purple-royal transition-colors duration-300"
          >
            {link}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-4 font-sans text-[0.68rem] tracking-[0.2em] uppercase text-white bg-purple-royal border border-gold px-9 py-3.5 no-underline hover:bg-gold hover:text-[#2a0835] transition-all duration-300 rounded-sm"
        >
          Book Consultation
        </a>
      </div>
    </>
  );
}


