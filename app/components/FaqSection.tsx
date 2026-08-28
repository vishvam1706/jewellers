'use client';
import { useEffect, useRef, useState } from 'react';

const faqs = [
  { q: 'Is all your gold BIS hallmarked?',            a: 'Yes. Every gold piece we sell carries the BIS hallmark certifying its purity, along with a detailed invoice stating caratage and net weight. This is our promise — not just a compliance.' },
  { q: 'Can I customise or make bespoke jewellery?',  a: "Absolutely. Bring a reference or a family heirloom and our karigars will sketch, quote and craft a bespoke piece around it. We'll keep you involved at every stage — from wax model to final polish." },
  { q: 'What is your exchange or buyback policy?',    a: 'We buy back gold at the prevailing market rate on the day of exchange, with no deductions beyond standard wastage on the original purchase. Transparency is a cornerstone of how we work.' },
  { q: 'Do you charge making charges on old gold exchange?', a: "No making charges apply to the gold value being exchanged — they're only levied on the new piece you choose to take home. What you bring in is always honoured in full." },
  { q: 'Can I book a private consultation?',          a: "Yes, our Jubilee Hills showroom offers by-appointment consultations for bridal and bespoke orders. Call or write in to reserve a slot — we'd love to understand your vision before you arrive." },
];

function FaqItem({ q, a, isOpen, toggle }: { q: string; a: string; isOpen: boolean; toggle: () => void }) {
  return (
    <div className="border-b border-gold/12">
      <button
        onClick={toggle}
        className="w-full flex justify-between items-center py-7 bg-transparent border-0 cursor-pointer text-left gap-6"
      >
        <span
          className="font-serif font-normal leading-[1.3] transition-colors duration-300"
          style={{ fontSize: 'clamp(1rem,1.8vw,1.25rem)', color: isOpen ? 'var(--gold-light)' : 'var(--cream)' }}
        >
          {q}
        </span>
        <span
          className="text-gold text-[1.2rem] font-light shrink-0 block leading-none font-mono transition-transform duration-400"
          style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0)' }}
        >
          +
        </span>
      </button>

      <div
        className="overflow-hidden transition-all duration-500"
        style={{ maxHeight: isOpen ? '300px' : '0', transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)' }}
      >
        <p className="font-sans text-[0.88rem] leading-[1.85] text-cream-dim pb-7 max-w-[680px]">{a}</p>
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
    if (rect.top < window.innerHeight * 0.95) { el.classList.add('visible'); return; }
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.classList.add('visible');
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="section-reveal max-w-[900px] mx-auto"
      style={{ padding: 'clamp(80px,10vw,140px) clamp(1.5rem,6vw,6rem)' }}>
      <div className="mb-16">
        <p className="eyebrow mb-4">Answers</p>
        <h2 className="font-serif font-light text-cream" style={{ fontSize: 'clamp(2.5rem,4vw,3.5rem)' }}>
          Popular Questions
        </h2>
      </div>

      <div>
        {faqs.map((f, i) => (
          <FaqItem key={i} q={f.q} a={f.a} isOpen={open === i} toggle={() => setOpen(open === i ? null : i)} />
        ))}
      </div>
    </section>
  );
}
