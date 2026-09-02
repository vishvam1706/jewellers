'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface Reel {
  id: string;
  title: string;
  views: string;
  likes: string;
  img: string;
  caption: string;
  tag: string;
  audio: string;
}

const reelsData: Reel[] = [
  {
    id: 'reel-1',
    title: 'Bridal Elegance ✨',
    views: '12.4K',
    likes: '1.8K',
    img: '/reel-bridal.jpg',
    caption: 'Handcrafted 22K Royal Kundan & Polki Haram. An heirloom masterpiece for your special day.',
    tag: '#BridalJewellery',
    audio: 'Original Audio · NJ Jewellers Atelier',
  },
  {
    id: 'reel-2',
    title: 'Festive Favorites ✨',
    views: '8.7K',
    likes: '1.2K',
    img: '/reel-jhumka.jpg',
    caption: 'Generational Nakshi carving in 22K pure gold. Peacock motif jhumkas with freshwater pearls.',
    tag: '#TempleJewellery',
    audio: 'Deccan Classical · Royal Ragas',
  },
  {
    id: 'reel-3',
    title: 'New Arrival 💎',
    views: '15.2K',
    likes: '2.4K',
    img: '/reel-diamond.jpg',
    caption: 'GIA certified brilliant solitaire mounted on a six-prong yellow gold crown setting.',
    tag: '#CertifiedDiamonds',
    audio: 'Luxury Sparkle · Atelier Beats',
  },
  {
    id: 'reel-4',
    title: 'Temple Artistry ⚜️',
    views: '19.8K',
    likes: '3.1K',
    img: '/reel-temple.jpg',
    caption: 'Antique Lakshmi Sacred Choker featuring uncut emeralds and rubies from the royal archives.',
    tag: '#AntiqueGold',
    audio: 'Sacred Chants · Hyderabad Heritage',
  },
  {
    id: 'reel-5',
    title: 'Imperial Kadas 👑',
    views: '11.5K',
    likes: '1.6K',
    img: '/reel-bangles.jpg',
    caption: 'Stack of royal hand-engraved 22K gold bangles and heritage kadas for festive celebrations.',
    tag: '#GoldBangles',
    audio: 'Festive Symphony · NJ Jewellers',
  },
  {
    id: 'reel-6',
    title: 'Royal Bride 👰',
    views: '28.3K',
    likes: '4.5K',
    img: '/reel-bride.jpg',
    caption: 'Our radiant bride adorned in bespoke NJ Jewellers Kundan bridal suite on her wedding day.',
    tag: '#NJBrides',
    audio: 'Wedding Shehnai · Royal Symphony',
  },
];

export default function ReelsSection() {
  const [selectedReel, setSelectedReel] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLiked, setIsLiked] = useState<Record<number, boolean>>({});
  const [likeCounts, setLikeCounts] = useState<Record<number, number>>({
    0: 1840,
    1: 1220,
    2: 2450,
    3: 3120,
    4: 1610,
    5: 4520,
  });
  const [progress, setProgress] = useState(0);

  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Section reveal observer
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add('visible');
      return;
    }
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('visible');
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-progress timer for active modal reel
  useEffect(() => {
    if (selectedReel === null || !isPlaying) return;
    setProgress(0);
    const step = 2; // progress step in %
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Go to next reel
          setSelectedReel((curr) => (curr !== null ? (curr + 1) % reelsData.length : 0));
          return 0;
        }
        return prev + step;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [selectedReel, isPlaying]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const toggleLike = (index: number) => {
    setIsLiked((prev) => {
      const currentlyLiked = prev[index];
      setLikeCounts((c) => ({
        ...c,
        [index]: currentlyLiked ? c[index] - 1 : c[index] + 1,
      }));
      return { ...prev, [index]: !currentlyLiked };
    });
  };

  return (
    <section
      id="reels"
      ref={sectionRef}
      className="section-reveal py-16 md:py-24 bg-white relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header matching user reference */}
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <div>
            <p className="eyebrow mb-2 text-[#8c6510]">Social Spotlight · @njjewellers</p>
            <h2 className="font-serif text-[2.4rem] md:text-[3.2rem] font-light text-[#2a0835] leading-tight">
              Reels
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Desktop Carousel Controls */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => scroll('left')}
                className="w-10 h-10 rounded-full border border-gold/40 bg-[#faf6f0] text-[#2a0835] hover:bg-purple-royal hover:text-white hover:border-purple-royal flex items-center justify-center transition-all duration-300 shadow-xs cursor-pointer"
                aria-label="Previous reel"
              >
                ←
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-10 h-10 rounded-full border border-gold/40 bg-[#faf6f0] text-[#2a0835] hover:bg-purple-royal hover:text-white hover:border-purple-royal flex items-center justify-center transition-all duration-300 shadow-xs cursor-pointer"
                aria-label="Next reel"
              >
                →
              </button>
            </div>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[0.84rem] md:text-[0.92rem] font-medium text-[#2a0835] hover:text-purple-royal flex items-center gap-1.5 no-underline transition-colors duration-300 group"
            >
              <span>View all</span>
              <span className="text-gold group-hover:translate-x-1 transition-transform duration-300">›</span>
            </a>
          </div>
        </div>

        {/* Reels Horizontal Scroll Track */}
        <div
          ref={scrollRef}
          className="flex gap-5 md:gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {reelsData.map((reel, index) => (
            <div
              key={reel.id}
              onClick={() => {
                setSelectedReel(index);
                setIsPlaying(true);
              }}
              className="flex-none w-[200px] sm:w-[240px] md:w-[270px] snap-start group cursor-pointer"
            >
              {/* Vertical Card with 9:16 Aspect Ratio */}
              <div className="relative aspect-[9/16] rounded-2xl overflow-hidden border border-gold/30 shadow-md group-hover:shadow-[0_15px_35px_rgba(74,21,75,0.18)] group-hover:border-gold group-hover:-translate-y-2 transition-all duration-400 bg-[#faf6f0]">
                {/* Visual Image */}
                <Image
                  src={reel.img}
                  alt={reel.title}
                  fill
                  sizes="(max-width: 768px) 220px, 280px"
                  style={{ objectFit: 'cover' }}
                  className="group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Dark Vignette Overlay for Crisp Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Top Instagram Reels Badge */}
                <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20 text-white text-[0.65rem] font-sans">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" />
                  </svg>
                  <span className="text-[0.6rem] font-medium tracking-wide">Reel</span>
                </div>

                {/* Center Glass Play Button */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/25 backdrop-blur-md border border-white/50 flex items-center justify-center text-white shadow-[0_4px_20px_rgba(0,0,0,0.3)] group-hover:scale-115 group-hover:bg-gradient-to-r group-hover:from-gold group-hover:to-gold-light group-hover:text-[#2a0835] group-hover:border-gold transition-all duration-300">
                  <svg className="w-5 h-5 fill-current translate-x-0.5" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>

                {/* Bottom Left Views Count Badge */}
                <div className="absolute bottom-3.5 left-3.5 z-10 flex items-center gap-1.5 text-white text-[0.72rem] font-sans font-medium tracking-wide bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/15">
                  <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span>{reel.views}</span>
                </div>
              </div>

              {/* Caption Title Below Card matching reference */}
              <div className="mt-3 text-left">
                <h3 className="font-serif text-[1.1rem] md:text-[1.18rem] font-normal text-[#2a0835] group-hover:text-purple-royal transition-colors duration-300">
                  {reel.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Interactive Instagram Reel Modal Viewer ──────────────────── */}
      {selectedReel !== null && (
        <div
          className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 md:p-6 transition-all duration-300"
          onClick={() => setSelectedReel(null)}
        >
          {/* Modal Container */}
          <div
            className="relative w-full max-w-[380px] md:max-w-[420px] aspect-[9/16] max-h-[85vh] bg-black rounded-3xl overflow-hidden border border-gold/40 shadow-[0_25px_60px_rgba(0,0,0,0.8)] flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Background Visual */}
            <Image
              src={reelsData[selectedReel].img}
              alt={reelsData[selectedReel].title}
              fill
              sizes="420px"
              style={{ objectFit: 'cover' }}
              className="pointer-events-none"
              priority
            />

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/90 pointer-events-none" />

            {/* Top Progress Bar */}
            <div className="relative z-20 pt-4 px-4">
              <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-gold to-gold-light transition-all duration-100 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Header inside Reel */}
              <div className="flex items-center justify-between mt-3 text-white">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-white ring-2 ring-gold/60 p-0.5 overflow-hidden">
                    <img src="/nj-logo.svg" alt="NJ Logo" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <div className="font-sans text-[0.8rem] font-semibold tracking-wide flex items-center gap-1.5">
                      njjewellers
                      <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
                      <button className="text-[0.7rem] text-gold-light border border-gold/50 px-2 py-0.5 rounded-full hover:bg-gold hover:text-[#2a0835] transition-all">
                        Follow
                      </button>
                    </div>
                    <div className="text-[0.62rem] text-white/75 font-sans">
                      {reelsData[selectedReel].audio}
                    </div>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setSelectedReel(null)}
                  className="w-8 h-8 rounded-full bg-black/50 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all cursor-pointer"
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Center Play/Pause tap area */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute inset-0 w-full h-full z-10 flex items-center justify-center bg-transparent border-0 cursor-pointer"
            >
              {!isPlaying && (
                <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-md border border-white/30 flex items-center justify-center text-white text-2xl shadow-xl">
                  ▶
                </div>
              )}
            </button>

            {/* Right Side Engagement Sidebar */}
            <div className="absolute right-3.5 bottom-24 z-20 flex flex-col items-center gap-4 text-white">
              {/* Like Button */}
              <button
                onClick={() => toggleLike(selectedReel)}
                className="flex flex-col items-center gap-1 group cursor-pointer"
              >
                <div
                  className={`w-11 h-11 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-300 ${
                    isLiked[selectedReel]
                      ? 'bg-red-500/80 border-red-400 text-white scale-110'
                      : 'bg-black/50 border-white/20 text-white hover:bg-white/20'
                  }`}
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
                <span className="font-sans text-[0.72rem] font-medium">
                  {likeCounts[selectedReel] || reelsData[selectedReel].likes}
                </span>
              </button>

              {/* Share Button */}
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: reelsData[selectedReel].title,
                      text: reelsData[selectedReel].caption,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Link copied to clipboard!');
                  }
                }}
                className="flex flex-col items-center gap-1 group cursor-pointer"
              >
                <div className="w-11 h-11 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92c0-1.61-1.31-2.92-2.92-2.92z" />
                  </svg>
                </div>
                <span className="font-sans text-[0.72rem] font-medium">Share</span>
              </button>
            </div>

            {/* Bottom Caption & WhatsApp Enquiry */}
            <div className="relative z-20 p-5 pr-16 text-white text-left">
              <h4 className="font-serif text-[1.4rem] font-light text-gold-light mb-1">
                {reelsData[selectedReel].title}
              </h4>
              <p className="font-sans text-[0.82rem] text-white/90 leading-snug line-clamp-2 mb-3">
                {reelsData[selectedReel].caption}
              </p>
              <span className="inline-block text-[0.72rem] font-mono text-gold-light/90 mb-4">
                {reelsData[selectedReel].tag} #NJJewellers
              </span>

              {/* Direct Enquiry CTA Button */}
              <a
                href={`https://wa.me/917386125916?text=${encodeURIComponent(
                  `Hello NJ Jewellers, I am inquiring about this reel: ${reelsData[selectedReel].title}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-gradient-to-r from-gold via-gold-light to-[#b8860b] text-[#2a0835] font-sans text-[0.74rem] font-semibold tracking-wider uppercase rounded-xl hover:shadow-[0_4px_20px_rgba(212,175,55,0.5)] transition-all no-underline"
              >
                <span>Enquire On WhatsApp</span>
                <span className="text-sm">→</span>
              </a>
            </div>

            {/* Modal Previous / Next Navigation Arrows */}
            <button
              onClick={() => setSelectedReel((curr) => (curr !== null ? (curr - 1 + reelsData.length) % reelsData.length : 0))}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-gold hover:text-black transition-all cursor-pointer"
              aria-label="Previous reel"
            >
              ‹
            </button>
            <button
              onClick={() => setSelectedReel((curr) => (curr !== null ? (curr + 1) % reelsData.length : 0))}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-gold hover:text-black transition-all cursor-pointer"
              aria-label="Next reel"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
