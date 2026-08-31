'use client';
import NJLogo from './NJLogo';

const navLinks = ['Home', 'Collections', 'About', 'Craftsmanship', 'Contact'];
const serviceLinks = ['Privacy Policy', 'Return & Exchange Policy', 'Hallmark Verification'];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#f8f4ed] border-t border-gold/30 relative overflow-hidden"
      style={{ padding: 'clamp(4rem,8vw,7rem) clamp(1.5rem,6vw,6rem) 2.5rem' }}
    >
      {/* Ambient background glow */}
      <div
        className="absolute bottom-0 right-10 w-[500px] h-[350px] rounded-full pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(ellipse, rgba(212,175,55,0.2) 0%, transparent 70%)' }}
      />

      <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-16 mb-16 relative z-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-4 mb-6">
            <NJLogo size={56} variant="emblem" className="ring-1 ring-gold/40 shadow-sm" />
            <div>
              <div className="font-serif text-[1.8rem] font-medium tracking-[0.16em] text-[#2a0835] uppercase leading-tight">
                NJ <span className="font-light text-gold">JEWELLERS</span>
              </div>
              <div className="font-sans text-[0.54rem] tracking-[0.24em] text-[#6b5576] font-medium uppercase mt-1">
                Royal Gold &amp; Diamonds · Est 1990
              </div>
            </div>
          </div>
          <p className="font-sans text-[0.86rem] leading-[1.9] text-[#5a4860] max-w-[340px] mb-8">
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
                className="font-sans text-[0.62rem] tracking-[0.15em] font-semibold text-purple-royal border border-gold/30 bg-white px-3.5 py-2 no-underline hover:text-white hover:border-purple-royal hover:bg-purple-royal hover:shadow-md transition-all duration-300 rounded-sm shadow-xs"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <p className="font-sans text-[0.6rem] tracking-[0.25em] uppercase text-[#8c6510] font-semibold mb-6">
            Explore Maison
          </p>
          <div className="flex flex-col gap-3.5">
            {navLinks.map((l) => (
              <a
                key={l}
                href={l === 'Home' ? '#' : `#${l.toLowerCase()}`}
                className="font-sans text-[0.86rem] text-[#5a4860] no-underline hover:text-purple-royal hover:translate-x-1 transition-all duration-300 inline-block font-medium"
              >
                {l}
              </a>
            ))}
            <div className="h-2" />
            {serviceLinks.map((l) => (
              <a
                key={l}
                href="#"
                className="font-sans text-[0.78rem] text-[#8c7a96] no-underline hover:text-[#5a4860] transition-colors duration-300"
              >
                {l}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="font-sans text-[0.6rem] tracking-[0.25em] uppercase text-[#8c6510] font-semibold mb-6">
            Flagship Atelier
          </p>
          <p className="font-sans text-[0.86rem] leading-[1.9] text-[#5a4860] mb-6">
            Road No. 36, Jubilee Hills,<br />
            Hyderabad, Telangana 500033,<br />
            India
          </p>
          <a
            href="tel:+917386125916"
            className="font-serif text-[1.3rem] text-[#8c6510] no-underline block mb-2 hover:text-purple-royal transition-colors duration-300 font-normal"
          >
            +91 73861 25916
          </a>
          <p className="font-sans text-[0.76rem] text-[#6b5576] leading-[1.7]">
            Mon–Sat: 11:00 AM – 8:30 PM<br />
            Sunday: 2:30 PM – 8:30 PM
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent mb-8" />

      {/* Bottom bar */}
      <div className="max-w-[1300px] mx-auto flex justify-between items-center flex-wrap gap-4 relative z-10">
        <p className="font-sans text-[0.74rem] text-[#8c7a96]">
          © 2026 NJ Jewellers. All Rights Reserved. BIS Hallmarked Purity Guaranteed.
        </p>
        <p className="font-sans text-[0.74rem] text-[#8c7a96] flex items-center gap-1.5">
          Crafted with imperial perfection <span className="text-[#8c6510]">👑</span>
        </p>
      </div>
    </footer>
  );
}


