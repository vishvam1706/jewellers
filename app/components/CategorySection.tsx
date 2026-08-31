'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import ProductModal, { ProductItem } from './ProductModal';
import AppointmentModal from './AppointmentModal';
import { HallmarkIcon, SparkleIcon, CertificateIcon } from './Icons';

const categories: (ProductItem & { tab: string })[] = [
  {
    tab: 'Bridal Harams',
    category: 'Royal Bridal Trousseau',
    purity: '22K Gold (91.6% BIS Hallmark)',
    grossWeight: '124.80 g',
    netWeight: '112.50 g',
    certification: 'BIS Hallmark HUID & Lab Certified Uncut Polki',
    sku: 'NJ-BDL-902',
    name: 'Nizami Jadau & Polki Royal Bridal Haram',
    desc: 'An heirloom-grade masterpiece handcrafted by master Karigars in Hyderabad. Features syndicate uncut polki diamonds, hand-enamelled Meenakari back-work, and natural Colombian emerald bead tassels.',
    img: '/collection-bridal.jpg',
    karigarTime: '180 Karigar Hours',
  },
  {
    tab: 'Temple Gold',
    category: 'Deccan Temple Heritage',
    purity: 'Antique 22K Gold (91.6%)',
    grossWeight: '146.20 g',
    netWeight: '138.90 g',
    certification: 'BIS Hallmarked · Heritage Nakshi Certified',
    sku: 'NJ-TMP-401',
    name: 'Antique Lakshmi Sacred Nakshi Haram',
    desc: 'Deep Nakshi hand-carved depictions of Goddess Lakshmi flanked by celestial peacocks, finished in authentic 22K antique matte gold with Burmese ruby accents.',
    img: '/collection-temple.jpg',
    karigarTime: '220 Karigar Hours',
  },
  {
    tab: 'Certified Solitaires',
    category: 'Solitaire High Jewellery',
    purity: '18K Yellow Gold & Platinum 950',
    grossWeight: '9.40 g',
    netWeight: '7.80 g',
    certification: 'GIA & IGI Certified (Triple Excellent Cut)',
    sku: 'NJ-DIA-714',
    name: 'Crown Solitaire Brilliant-Cut Diamond Ring',
    desc: 'A magnificent brilliant-cut solitaire diamond set in an imperial 6-prong platinum crown head with hidden pavé diamond halo on a 18K yellow gold band.',
    img: '/collection-diamond.jpg',
    karigarTime: '65 Karigar Hours',
  },
  {
    tab: 'Royal Chains & Kadas',
    category: 'Imperial Everyday Gold',
    purity: '22K Hallmarked Gold (916)',
    grossWeight: '52.60 g',
    netWeight: '52.60 g',
    certification: '100% BIS HUID Hallmarked',
    sku: 'NJ-CHN-308',
    name: 'Rope-Twist Imperial Gold Chain & Kada Set',
    desc: 'Classic Nizam-inspired rope-twist gold chain paired with a solid handcrafted kada. Engineered with heavy-duty interlocking links for lifetime heirloom durability.',
    img: '/collection-chain.jpg',
    karigarTime: '90 Karigar Hours',
  },
];

export default function CategorySection() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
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
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const switchTab = (i: number) => {
    if (i === active || animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(i);
      setAnimating(false);
    }, 250);
  };

  const cat = categories[active];

  return (
    <>
      <section
        id="categories"
        ref={ref}
        className="section-reveal bg-[#faf6f0] border-y border-gold/25 relative overflow-hidden"
        style={{ padding: 'clamp(70px,9vw,130px) clamp(1.5rem,6vw,6rem)' }}
      >
        <div className="max-w-[1240px] mx-auto relative z-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="eyebrow mb-3 text-[#8c6510]">Curated Atelier Portfolio</p>
              <h2
                className="font-serif font-light leading-[1.06] text-[#2a0835]"
                style={{ fontSize: 'clamp(2.4rem,4.5vw,4.2rem)' }}
              >
                Signature <em className="italic text-[#8c6510] font-normal">Creations</em>
              </h2>
            </div>
            <p className="font-sans text-[0.88rem] text-[#5a4860] max-w-[420px] leading-relaxed">
              Explore our master-crafted bridal harams, solitaire diamond mounts, and antique temple treasures. Click any creation for certified hallmark details.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 mb-12 flex-wrap">
            {categories.map((c, i) => (
              <button
                key={i}
                onClick={() => switchTab(i)}
                className={`font-sans text-[0.66rem] tracking-[0.18em] uppercase px-6 py-3 rounded-sm cursor-pointer transition-all duration-300 ${
                  active === i
                    ? 'bg-gradient-to-r from-gold-light via-gold to-[#a17714] text-[#2a0835] font-semibold border border-gold shadow-[0_4px_15px_rgba(212,175,55,0.35)]'
                    : 'bg-white text-[#5a4860] border border-gold/30 hover:border-gold hover:text-[#2a0835]'
                }`}
              >
                {c.tab}
              </button>
            ))}
          </div>

          {/* Product Spotlight Card */}
          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center transition-all duration-300 bg-white p-6 md:p-10 border border-gold/30 shadow-[0_15px_40px_rgba(74,21,75,0.07)] rounded-sm"
            style={{ opacity: animating ? 0 : 1, transform: animating ? 'translateY(8px)' : 'translateY(0)' }}
          >
            {/* Visual (5 cols) */}
            <div className="lg:col-span-5 relative border border-gold/30 bg-[#faf6f0] overflow-hidden rounded-sm group cursor-pointer" onClick={() => setSelectedProduct(cat)} style={{ aspectRatio: '4/5' }}>
              <Image
                src={cat.img}
                alt={cat.name}
                fill
                style={{ objectFit: 'cover', objectPosition: 'center' }}
                sizes="50vw"
                className="group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 border border-gold/40 rounded-sm font-sans text-[0.55rem] tracking-[0.2em] uppercase font-semibold text-[#8c6510]">
                SKU: {cat.sku}
              </div>

              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3 border border-gold/40 rounded-sm flex items-center justify-between text-[0.66rem] text-[#2a0835] font-semibold">
                <span>{cat.purity}</span>
                <span className="text-[#8c6510] font-sans text-[0.58rem] tracking-[0.15em] uppercase">Click To Inspect ↗</span>
              </div>
            </div>

            {/* Specifications & Narrative (7 cols) */}
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2 text-[#8c6510] font-sans text-[0.62rem] tracking-[0.22em] uppercase font-semibold mb-2">
                <SparkleIcon size={12} color="#8c6510" />
                <span>{cat.category}</span>
              </div>

              <h3
                className="font-serif font-normal leading-[1.12] text-[#2a0835] mb-4"
                style={{ fontSize: 'clamp(1.9rem,3.2vw,2.7rem)' }}
              >
                {cat.name}
              </h3>
              
              <p className="font-sans text-[0.92rem] leading-[1.85] text-[#5a4860] mb-6">
                {cat.desc}
              </p>

              {/* Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[#faf6f0] border border-gold/25 rounded-sm mb-8 text-[0.76rem]">
                <div>
                  <span className="text-[#8c7a96] block text-[0.62rem] tracking-[0.1em] uppercase">Gross Weight</span>
                  <strong className="text-[#2a0835] font-semibold">{cat.grossWeight}</strong>
                </div>
                <div>
                  <span className="text-[#8c7a96] block text-[0.62rem] tracking-[0.1em] uppercase">Net Gold</span>
                  <strong className="text-[#2a0835] font-semibold">{cat.netWeight}</strong>
                </div>
                <div>
                  <span className="text-[#8c7a96] block text-[0.62rem] tracking-[0.1em] uppercase">Hallmark</span>
                  <strong className="text-[#2a0835] font-semibold">BIS 916 HUID</strong>
                </div>
                <div>
                  <span className="text-[#8c7a96] block text-[0.62rem] tracking-[0.1em] uppercase">Artisan Time</span>
                  <strong className="text-[#2a0835] font-semibold">{cat.karigarTime}</strong>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4 flex-wrap">
                <button
                  onClick={() => setSelectedProduct(cat)}
                  className="font-sans text-[0.68rem] tracking-[0.2em] uppercase text-[#2a0835] bg-gradient-to-r from-gold-light via-gold to-[#a17714] font-semibold px-7 py-3.5 border-0 cursor-pointer shadow-sm hover:scale-[1.02] transition-transform rounded-sm"
                >
                  View Full Specifications &amp; Price
                </button>
                <button
                  onClick={() => setAppointmentOpen(true)}
                  className="font-sans text-[0.68rem] tracking-[0.18em] uppercase text-purple-royal hover:text-white border border-purple-royal/40 hover:bg-purple-royal px-6 py-3.5 bg-white font-medium transition-colors rounded-sm cursor-pointer"
                >
                  Book Showroom Viewing
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOpenAppointment={() => setAppointmentOpen(true)}
      />

      {/* VIP Appointment Modal */}
      <AppointmentModal isOpen={appointmentOpen} onClose={() => setAppointmentOpen(false)} />
    </>
  );
}



