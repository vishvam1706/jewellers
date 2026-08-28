'use client';

const navLinks = ['Home', 'Collections', 'About', 'Craftsmanship', 'Contact'];
const serviceLinks = ['Privacy Policy', 'Return Policy', 'Shipping Policy'];

export default function Footer() {
  return (
    <footer id="contact" className="bg-bg2 border-t border-gold/15"
      style={{ padding: 'clamp(4rem,8vw,7rem) clamp(1.5rem,6vw,6rem) 2rem' }}>
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-16 mb-16">

        {/* Brand */}
        <div>
          <div className="mb-6">
            <div className="font-serif text-[2rem] font-light tracking-[0.15em] text-gold uppercase">DEMO</div>
            <div className="font-sans text-[0.55rem] tracking-[0.2em] text-cream-dim uppercase mt-1">
              Website · Est 1990
            </div>
          </div>
          <p className="font-sans text-[0.82rem] leading-[1.8] text-cream-dim max-w-[280px] mb-8">
            Three decades of goldsmithing in Hyderabad. Bridal sets, temple jewellery and diamond
            craftsmanship — made to be worn for generations.
          </p>
          <div className="flex gap-4">
            {['IG', 'FB', 'YT'].map(s => (
              <a key={s} href="#"
                className="font-sans text-[0.6rem] tracking-[0.1em] text-cream-dim border border-gold/20 px-3 py-1.5 no-underline hover:text-gold hover:border-gold transition-all duration-300">
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <p className="font-sans text-[0.55rem] tracking-[0.25em] uppercase text-gold mb-6">Navigate</p>
          <div className="flex flex-col gap-3.5">
            {navLinks.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`}
                className="font-sans text-[0.82rem] text-cream-dim no-underline hover:text-gold transition-colors duration-300">
                {l}
              </a>
            ))}
            <div className="h-2" />
            {serviceLinks.map(l => (
              <a key={l} href="#"
                className="font-sans text-[0.75rem] text-cream-dim/50 no-underline hover:text-cream-dim transition-colors duration-300">
                {l}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="font-sans text-[0.55rem] tracking-[0.25em] uppercase text-gold mb-6">Visit Us</p>
          <p className="font-sans text-[0.82rem] leading-[1.9] text-cream-dim mb-6">
            Road No. 36, Jubilee Hills,<br />
            Hyderabad, Telangana 500033,<br />
            India
          </p>
          <a href="tel:+917386125916"
            className="font-serif text-[1.1rem] text-gold no-underline block mb-2 hover:text-gold-light transition-colors duration-300">
            +91 73861 25916
          </a>
          <p className="font-sans text-[0.72rem] text-cream-dim leading-[1.7]">
            Mon–Sat: 11:00 AM – 8:30 PM<br />
            Sunday: 2:30 PM – 8:30 PM
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gold/10 mb-8" />

      {/* Bottom bar */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <p className="font-sans text-[0.7rem] text-cream-dim/40">© 2026 Demo Website. All Rights Reserved.</p>
        <p className="font-sans text-[0.7rem] text-cream-dim/30">Designed &amp; Developed with ♥</p>
      </div>
    </footer>
  );
}
