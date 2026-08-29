'use client';
import NJLogo from './NJLogo';

const navLinks = ['Home', 'Collections', 'About', 'Craftsmanship', 'Contact'];
const serviceLinks = ['Privacy Policy', 'Return & Exchange Policy', 'Hallmark Verification'];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#0a0410] border-t border-gold/20 relative overflow-hidden"
      style={{ padding: 'clamp(4rem,8vw,7rem) clamp(1.5rem,6vw,6rem) 2.5rem' }}
    >
      {/* Ambient background glow */}
      <div
        className="absolute bottom-0 right-10 w-[500px] h-[350px] rounded-full pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(ellipse, rgba(107,33,168,0.5) 0%, transparent 70%)' }}
      />

      <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-16 mb-16 relative z-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-4 mb-6">
            <NJLogo size={56} variant="emblem" className="ring-1 ring-gold/40 shadow-[0_0_20px_rgba(212,175,55,0.25)]" />
            <div>
              <div className="font-serif text-[1.8rem] font-medium tracking-[0.16em] text-cream uppercase leading-tight">
                NJ <span className="font-light text-gold">JEWELLERS</span>
              </div>
              <div className="font-sans text-[0.54rem] tracking-[0.24em] text-cream-dim/80 uppercase mt-1">
                Royal Gold &amp; Diamonds · Est 1990
              </div>
            </div>
          </div>
          <p className="font-sans text-[0.84rem] leading-[1.85] text-cream-dim max-w-[320px] mb-8">
            Three decades of royal goldsmithing in Hyderabad. Heirloom bridal sets, antique temple jewellery, and certified diamond craftsmanship — made to be treasured for generations.
          </p>
          <div className="flex gap-3">
            {[
              { name: 'Instagram', label: 'IG' },
              { name: 'Facebook', label: 'FB' },
              { name: 'YouTube', label: 'YT' },
              { name: 'WhatsApp', label: 'WA' },
            ].map((s) => (
              <a
                key={s.label}
                href="#"
                title={s.name}
                className="font-sans text-[0.62rem] tracking-[0.15em] text-cream-dim border border-gold/25 bg-purple-royal/20 px-3.5 py-2 no-underline hover:text-gold-light hover:border-gold hover:bg-purple-royal/50 hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all duration-300 rounded-sm"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <p className="font-sans text-[0.6rem] tracking-[0.25em] uppercase text-gold font-medium mb-6">
            Explore Maison
          </p>
          <div className="flex flex-col gap-3.5">
            {navLinks.map((l) => (
              <a
                key={l}
                href={l === 'Home' ? '#' : `#${l.toLowerCase()}`}
                className="font-sans text-[0.84rem] text-cream-dim no-underline hover:text-gold-light hover:translate-x-1 transition-all duration-300 inline-block"
              >
                {l}
              </a>
            ))}
            <div className="h-2" />
            {serviceLinks.map((l) => (
              <a
                key={l}
                href="#"
                className="font-sans text-[0.76rem] text-cream-dim/60 no-underline hover:text-cream-dim transition-colors duration-300"
              >
                {l}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="font-sans text-[0.6rem] tracking-[0.25em] uppercase text-gold font-medium mb-6">
            Flagship Atelier
          </p>
          <p className="font-sans text-[0.84rem] leading-[1.9] text-cream-dim mb-6">
            Road No. 36, Jubilee Hills,<br />
            Hyderabad, Telangana 500033,<br />
            India
          </p>
          <a
            href="tel:+917386125916"
            className="font-serif text-[1.2rem] text-gold-light no-underline block mb-2 hover:text-gold transition-colors duration-300"
          >
            +91 73861 25916
          </a>
          <p className="font-sans text-[0.74rem] text-cream-dim/80 leading-[1.7]">
            Mon–Sat: 11:00 AM – 8:30 PM<br />
            Sunday: 2:30 PM – 8:30 PM
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent mb-8" />

      {/* Bottom bar */}
      <div className="max-w-[1300px] mx-auto flex justify-between items-center flex-wrap gap-4 relative z-10">
        <p className="font-sans text-[0.72rem] text-cream-dim/50">
          © 2026 NJ Jewellers. All Rights Reserved. BIS Hallmarked Purity Guaranteed.
        </p>
        <p className="font-sans text-[0.72rem] text-cream-dim/40 flex items-center gap-1.5">
          Crafted with imperial perfection <span className="text-gold">👑</span>
        </p>
      </div>
    </footer>
  );
}

