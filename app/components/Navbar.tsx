'use client';
import { useEffect, useState } from 'react';

const navLinks = ['Collections', 'Craftsmanship', 'About', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-12 py-6 transition-all duration-500 ${
        scrolled
          ? 'bg-bg/85 backdrop-blur-xl border-b border-gold/15'
          : 'bg-transparent border-b border-transparent'
      }`}>
        {/* Logo */}
        <div className="flex items-baseline gap-2">
          <span className="font-serif text-[1.6rem] font-light tracking-[0.15em] text-gold uppercase">
            DEMO
          </span>
          <span className="font-sans text-[0.55rem] tracking-[0.2em] text-cream-dim uppercase">
            Website · Est 1990
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-sans text-[0.7rem] tracking-[0.18em] uppercase text-cream-dim hover:text-gold transition-colors duration-300 no-underline"
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="font-sans text-[0.65rem] tracking-[0.15em] uppercase text-gold border border-gold px-5 py-2.5 no-underline hover:bg-gold hover:text-bg transition-all duration-300"
          >
            Book Consultation
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] p-1 bg-transparent border-0 cursor-pointer"
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="w-[22px] h-px bg-gold block transition-all duration-300"
              style={{
                transform: menuOpen
                  ? i === 0 ? 'rotate(45deg) translate(4px, 4px)'
                  : i === 2 ? 'rotate(-45deg) translate(4px, -4px)'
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
        className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-10 bg-bg/97 transition-all duration-400"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'all' : 'none',
          transform: menuOpen ? 'translateY(0)' : 'translateY(-20px)',
        }}
      >
        {navLinks.map(link => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
            className="font-serif text-[2.5rem] font-light tracking-[0.1em] text-cream no-underline hover:text-gold transition-colors duration-300"
          >
            {link}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-4 font-sans text-[0.65rem] tracking-[0.2em] uppercase text-gold border border-gold px-8 py-3 no-underline"
        >
          Book Consultation
        </a>
      </div>
    </>
  );
}
