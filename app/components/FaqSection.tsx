'use client';
import { useEffect, useRef, useState } from 'react';
import { CrownIcon } from './Icons';

const faqs = [
  {
    q: 'How is 100% BIS HUID gold purity verified on my purchase?',
    a: 'Every gold creation from NJ Jewellers carries the official 6-digit alphanumeric HUID (Hallmark Unique Identification) laser-etched by BIS-authorized testing centres. Your tax invoice clearly segregates net gold weight, gross weight, making charges, and stone weights, giving you sovereign purity guarantee verifiable on the official BIS Care app.',
  },
  {
    q: 'What distinguishes NJ Jewellers syndicate Polki from conventional Kundan?',
    a: 'We use only natural, uncut syndicate polki diamonds set in pure 24K gold foil (Jadau technique) backed with hand-painted vitreous Meenakari enamel. Unlike synthetic glass substitutes, authentic Polki retains natural diamond luster and lasting heirloom appraisal value.',
  },
  {
    q: 'Can I bring my family heirloom gold or gemstones for a bespoke redesign?',
    a: 'Yes. Our 3rd-generation Hyderabad Karigars specialize in heirloom remakes. During your private Jubilee Hills suite consultation, our senior designers will melt, refine, and recast your family gold while resetting gemstones into contemporary or classic Nizam bridal silhouettes.',
  },
  {
    q: 'What certifications accompany your solitaire diamond jewellery?',
    a: 'All our solitaires starting from 0.30 carats upwards are accompanied by independent grading dossiers from GIA (Gemological Institute of America) or IGI (International Gemological Institute), detailing cut excellence, laser-inscribed girdle numbers, color, and clarity.',
  },
  {
    q: 'What is included in the private VIP suite viewing in Jubilee Hills?',
    a: 'Our flagship VIP suites offer bridal families a secluded, luxurious salon experience with dedicated senior curators, bridal trousseau color-palette matching, high-res digital carat magnifiers, and private valet parking.',
  },
];

function FaqItem({
  q,
  a,
  isOpen,
  toggle,
}: {
  q: string;
  a: string;
  isOpen: boolean;
  toggle: () => void;
}) {
  return (
    <div className="border-b border-gold/25 transition-colors duration-300">
      <button
        onClick={toggle}
        className="w-full flex justify-between items-center py-6 bg-transparent border-0 cursor-pointer text-left gap-6 group"
      >
        <span
          className="font-serif font-normal leading-[1.3] transition-colors duration-300 group-hover:text-purple-royal"
          style={{
            fontSize: 'clamp(1.05rem, 1.8vw, 1.3rem)',
            color: isOpen ? '#8c6510' : '#2a0835',
          }}
        >
          {q}
        </span>
        <span
          className="text-[#8c6510] text-[1.4rem] font-light shrink-0 block leading-none font-mono transition-transform duration-400"
          style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0)' }}
        >
          +
        </span>
      </button>

      <div
        className="overflow-hidden transition-all duration-400"
        style={{
          maxHeight: isOpen ? '340px' : '0',
          transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <p className="font-sans text-[0.88rem] leading-[1.85] text-[#5a4860] pb-6 max-w-[760px]">
          {a}
        </p>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="section-reveal max-w-[980px] mx-auto relative bg-white"
      style={{ padding: 'clamp(70px,9vw,130px) clamp(1.5rem,6vw,6rem)' }}
    >
      <div className="mb-12 text-left">
        <div className="inline-flex items-center gap-2 text-[#8c6510] mb-3">
          <CrownIcon size={16} color="#8c6510" />
          <span className="eyebrow">Clarity, Purity &amp; Assurance</span>
        </div>
        <h2
          className="font-serif font-light text-[#2a0835]"
          style={{ fontSize: 'clamp(2.4rem,4.2vw,3.8rem)' }}
        >
          Frequently Asked <em className="italic text-[#8c6510] font-normal">Questions</em>
        </h2>
        <div className="w-14 h-0.5 bg-gradient-to-r from-gold via-purple-royal to-transparent mt-4" />
      </div>

      <div className="divide-y-0 text-left">
        {faqs.map((f, i) => (
          <FaqItem
            key={i}
            q={f.q}
            a={f.a}
            isOpen={open === i}
            toggle={() => setOpen(open === i ? null : i)}
          />
        ))}
      </div>
    </section>
  );
}



