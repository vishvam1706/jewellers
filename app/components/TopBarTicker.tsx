'use client';
import React, { useState, useEffect } from 'react';
import { HallmarkIcon, SparkleIcon } from './Icons';

export default function TopBarTicker() {
  const [rates] = useState({
    gold22k: '₹6,840',
    gold24k: '₹7,460',
    silver: '₹92.50',
  });

  return (
    <aside aria-label="Live bullion rates and showroom announcement" className="w-full bg-[#2a0835] text-[#f4ece1] border-b border-gold/30 text-[0.62rem] md:text-[0.68rem] tracking-[0.18em] uppercase py-2 px-4 md:px-8 relative z-[110] flex items-center justify-between flex-wrap gap-2">
      <div className="flex items-center gap-4 md:gap-6 overflow-x-auto no-scrollbar whitespace-nowrap">
        <div className="flex items-center gap-1.5 text-gold-light font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Hyderabad Live Rate:</span>
        </div>
        <div className="flex items-center gap-4 text-cream-dim">
          <span>22K Gold (916): <strong className="text-white font-medium">{rates.gold22k}/g</strong></span>
          <span className="text-gold/40">|</span>
          <span>24K Pure Gold: <strong className="text-white font-medium">{rates.gold24k}/g</strong></span>
          <span className="text-gold/40">|</span>
          <span>Silver: <strong className="text-white font-medium">{rates.silver}/g</strong></span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-4 text-[#e5c158]">
        <div className="flex items-center gap-1.5">
          <HallmarkIcon size={13} color="#e5c158" />
          <span>100% BIS HUID Certified Purity</span>
        </div>
        <span className="text-gold/40">·</span>
        <span>Jubilee Hills Flagship Atelier</span>
      </div>
    </aside>
  );
}
