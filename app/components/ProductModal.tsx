'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { CloseIcon, HallmarkIcon, CertificateIcon, CheckIcon } from './Icons';

export interface ProductItem {
  name: string;
  category: string;
  purity: string;
  grossWeight: string;
  netWeight: string;
  certification: string;
  img: string;
  desc: string;
  sku: string;
  karigarTime: string;
}

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onOpenAppointment: () => void;
}

export default function ProductModal({ product, onClose, onOpenAppointment }: ProductModalProps) {
  const [inquirySent, setInquirySent] = useState(false);
  const [phone, setPhone] = useState('');

  if (!product) return null;

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#14051a]/80 backdrop-blur-md transition-opacity duration-300">
      <div className="relative w-full max-w-[840px] bg-[#ffffff] border border-gold/40 shadow-[0_25px_60px_rgba(42,8,53,0.3)] rounded-sm overflow-hidden p-6 md:p-10 max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#5a4860] hover:text-[#2a0835] bg-transparent border-0 cursor-pointer transition-colors z-20"
          aria-label="Close modal"
        >
          <CloseIcon size={22} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Visual Column */}
          <div className="relative rounded-sm overflow-hidden border border-gold/30 shadow-md bg-[#faf6f0]" style={{ aspectRatio: '1/1' }}>
            <Image
              src={product.img}
              alt={product.name}
              fill
              style={{ objectFit: 'cover', objectPosition: 'center' }}
              sizes="(max-width: 768px) 100vw, 400px"
              priority
            />
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 border border-gold/40 rounded-sm font-sans text-[0.55rem] tracking-[0.2em] uppercase font-semibold text-[#8c6510]">
              SKU: {product.sku}
            </div>
            <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md p-2.5 border border-gold/30 rounded-sm flex items-center justify-between text-[0.68rem] text-[#2a0835]">
              <span className="flex items-center gap-1.5 font-medium">
                <HallmarkIcon size={14} color="#8c6510" /> BIS 916 Hallmarked
              </span>
              <span className="text-[#8c6510] font-semibold">{product.purity}</span>
            </div>
          </div>

          {/* Details Column */}
          <div className="text-left">
            <p className="font-sans text-[0.62rem] tracking-[0.25em] uppercase text-[#8c6510] font-semibold mb-1">
              {product.category}
            </p>
            <h2 className="font-serif text-[1.8rem] md:text-[2.2rem] font-light leading-tight text-[#2a0835] mb-3">
              {product.name}
            </h2>
            <div className="w-12 h-0.5 bg-gradient-to-r from-gold via-purple-royal to-transparent mb-4" />
            
            <p className="font-sans text-[0.86rem] leading-relaxed text-[#5a4860] mb-6">
              {product.desc}
            </p>

            {/* Specifications Matrix */}
            <div className="grid grid-cols-2 gap-3 p-4 bg-[#faf6f0] border border-gold/25 rounded-sm mb-6 text-[0.78rem]">
              <div>
                <span className="text-[#8c7a96] block text-[0.65rem] tracking-[0.1em] uppercase">Purity Standard</span>
                <strong className="text-[#2a0835] font-semibold">{product.purity}</strong>
              </div>
              <div>
                <span className="text-[#8c7a96] block text-[0.65rem] tracking-[0.1em] uppercase">Gross Weight</span>
                <strong className="text-[#2a0835] font-semibold">{product.grossWeight}</strong>
              </div>
              <div>
                <span className="text-[#8c7a96] block text-[0.65rem] tracking-[0.1em] uppercase">Net Gold Weight</span>
                <strong className="text-[#2a0835] font-semibold">{product.netWeight}</strong>
              </div>
              <div>
                <span className="text-[#8c7a96] block text-[0.65rem] tracking-[0.1em] uppercase">Certification</span>
                <strong className="text-[#2a0835] font-semibold">{product.certification}</strong>
              </div>
            </div>

            {/* Actions */}
            {!inquirySent ? (
              <div className="space-y-3">
                <form onSubmit={handleInquiry} className="flex gap-2">
                  <input
                    type="tel"
                    required
                    placeholder="Enter WhatsApp/Phone for price estimate"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 px-3 py-2 bg-white border border-gold/30 rounded-sm font-sans text-[0.82rem] text-[#2a0835] focus:outline-none focus:border-gold"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 bg-purple-royal text-white font-sans text-[0.65rem] tracking-[0.18em] uppercase font-semibold rounded-sm border border-gold hover:bg-gold hover:text-[#2a0835] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Request Price
                  </button>
                </form>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAppointment();
                    }}
                    className="w-full py-2.5 bg-gradient-to-r from-gold-light via-gold to-[#a17714] text-[#2a0835] font-sans text-[0.68rem] tracking-[0.18em] uppercase font-semibold rounded-sm border-0 cursor-pointer shadow-sm hover:scale-[1.01] transition-transform text-center"
                  >
                    Book Private Viewing in Jubilee Hills
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-[#f3e8ff] border border-gold/40 rounded-sm text-center">
                <p className="font-serif text-lg text-[#2a0835] mb-1">Inquiry Sent to Atelier Concierge</p>
                <p className="font-sans text-[0.78rem] text-[#5a4860]">
                  Our master valuer will share live weight, diamond breakdown, and customized pricing to <strong>{phone}</strong> shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
