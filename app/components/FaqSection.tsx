'use client';
import { useEffect, useRef, useState } from 'react';

const faqs = [
  {
    q: 'Is all NJ Jewellers gold 100% BIS hallmarked?',
    a: 'Yes, without exception. Every gold creation carries the official BIS hallmark certifying its purity (22K / 18K), along with a transparent tax invoice documenting net weight, gross weight, and karatage. Trust is our foundation.',
  },
  {
    q: 'Can I customise bespoke bridal or heirloom jewellery?',
    a: "Absolutely. Bring your reference photos, sketches, or family heirlooms. Our master karigars will create detailed 3D CAD sketches and wax models, keeping you involved from initial draft to the final royal polish.",
  },
  {
    q: 'What is your exchange and buyback policy?',
    a: 'We offer guaranteed buyback and exchange for all gold and diamond jewellery at prevailing live market rates, ensuring utmost transparency and maximum value for your fine jewellery investments.',
  },
  {
    q: 'Are your diamonds certified by independent labs?',
    a: 'All our solitaires and high-jewellery diamond pieces come accompanied by internationally recognized grading certificates from GIA (Gemological Institute of America) and IGI (International Gemological Institute).',
  },
  {
    q: 'How do I schedule a private bridal consultation?',
    a: "You can book a private consultation at our Hyderabad showroom through the 'Book Consultation' button or by reaching out to us directly. We provide dedicated stylists and private suites for bridal families.",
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
        className="w-full flex justify-between items-center py-7 bg-transparent border-0 cursor-pointer text-left gap-6 group"
      >
        <span
          className="font-serif font-normal leading-[1.3] transition-colors duration-300 group-hover:text-purple-royal"
          style={{
            fontSize: 'clamp(1.05rem, 1.8vw, 1.3rem)',
            color: isOpen ? '#b8860b' : '#2a0835',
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
        className="overflow-hidden transition-all duration-500"
        style={{
          maxHeight: isOpen ? '320px' : '0',
          transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <p className="font-sans text-[0.92rem] leading-[1.85] text-[#5a4860] pb-7 max-w-[700px]">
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
      className="section-reveal max-w-[950px] mx-auto relative bg-white"
      style={{ padding: 'clamp(80px,10vw,140px) clamp(1.5rem,6vw,6rem)' }}
    >
      <div className="mb-14">
        <p className="eyebrow mb-3 text-[#8c6510]">Clarity &amp; Confidence</p>
        <h2
          className="font-serif font-light text-[#2a0835]"
          style={{ fontSize: 'clamp(2.5rem,4vw,3.8rem)' }}
        >
          Frequently Asked <em className="italic shimmer-gold font-normal">Questions</em>
        </h2>
        <div className="w-14 h-0.5 bg-gradient-to-r from-gold via-purple-royal to-transparent mt-5" />
      </div>

      <div className="divide-y-0">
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


