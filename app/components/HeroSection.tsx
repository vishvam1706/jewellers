'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import NJLogo from './NJLogo';

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // Gold and Amethyst Diamond Dust particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      life: number;
      maxLife: number;
      color: string;
    }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = [
      '212,175,55',   // Royal Gold
      '245,226,163',  // Champagne Gold
      '192,132,252',  // Amethyst Glow
      '168,85,247',   // Royal Purple
      '255,255,255',  // Pure Diamond
    ];

    for (let i = 0; i < 140; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -Math.random() * 0.45 - 0.1,
        size: Math.random() * 2.2 + 0.6,
        opacity: Math.random() * 0.65 + 0.15,
        life: Math.random() * 200,
        maxLife: 200 + Math.random() * 200,
        color,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        const fade =
          p.life < 30 ? p.life / 30 : p.life > p.maxLife - 30 ? (p.maxLife - p.life) / 30 : 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.opacity * fade})`;
        ctx.fill();

        if (p.life >= p.maxLife) {
          particles[i] = {
            x: Math.random() * canvas.width,
            y: canvas.height + 10,
            vx: (Math.random() - 0.5) * 0.35,
            vy: -Math.random() * 0.45 - 0.1,
            size: Math.random() * 2.2 + 0.6,
            opacity: Math.random() * 0.65 + 0.15,
            life: 0,
            maxLife: 200 + Math.random() * 200,
            color: colors[Math.floor(Math.random() * colors.length)],
          };
        }
      });
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Text entrance
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const items = el.querySelectorAll('.hero-reveal');
    items.forEach((item, i) => {
      (item as HTMLElement).style.opacity = '0';
      (item as HTMLElement).style.transform = 'translateY(30px)';
      setTimeout(() => {
        (item as HTMLElement).style.transition = 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
        (item as HTMLElement).style.opacity = '1';
        (item as HTMLElement).style.transform = 'translateY(0)';
      }, 300 + i * 180);
    });
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-bg">
      {/* Background photo */}
      <Image
        src="/hero-ring.jpg"
        alt="NJ Jewellers fine gold and diamond bridal jewellery"
        fill
        style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
        priority
        sizes="100vw"
        className="opacity-40 scale-105 transition-transform duration-[10000ms]"
      />

      {/* Royal Purple & Dark Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0614]/90 via-[#180a24]/70 to-[#0d0614]/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-royal/25 via-transparent to-transparent pointer-events-none" />

      {/* Gold & Amethyst Dust Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Decorative Royal Aura Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full pointer-events-none opacity-60"
        style={{ background: 'radial-gradient(circle, rgba(107,33,168,0.22) 0%, rgba(212,175,55,0.08) 45%, transparent 70%)' }}
      />

      {/* Decorative Rotating Ring Outline */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full border border-gold/20 pointer-events-none shadow-[0_0_50px_rgba(107,33,168,0.3)]"
        style={{ animation: 'spin 40s linear infinite' }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full border border-purple-glow/15 pointer-events-none border-dashed"
        style={{ animation: 'spin-reverse 60s linear infinite' }}
      />
      <style>{`
        @keyframes spin { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(360deg); } }
        @keyframes spin-reverse { from { transform: translate(-50%,-50%) rotate(360deg); } to { transform: translate(-50%,-50%) rotate(0deg); } }
      `}</style>

      {/* Hero Text Content */}
      <div ref={textRef} className="relative z-10 text-center px-6 max-w-[960px] pt-16">
        {/* Crest Motif */}
        <div className="hero-reveal mb-6 flex items-center justify-center gap-3">
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold/60" />
          <NJLogo size={58} variant="emblem" className="ring-2 ring-gold/40 shadow-[0_0_30px_rgba(212,175,55,0.35)]" />
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold/60" />
        </div>

        <p className="hero-reveal eyebrow mb-5 text-gold-light tracking-[0.3em]">
          Royal Gold &amp; Diamond House · Hyderabad
        </p>

        <h1
          className="hero-reveal font-serif font-light leading-[1.08] text-cream mb-6 tracking-[-0.01em]"
          style={{ fontSize: 'clamp(3.2rem, 8vw, 7.2rem)' }}
        >
          A Royal Legacy<br />
          <em className="shimmer-text italic font-normal">In Fine Gold.</em><br />
          Since 1990.
        </h1>

        <p
          className="hero-reveal font-sans text-cream-dim tracking-[0.1em] mb-10 max-w-[580px] mx-auto"
          style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.05rem)' }}
        >
          Mastercrafted heritage jewellery, bridal harams, and certified diamonds — worn with pride for generations.
        </p>

        <div className="hero-reveal flex items-center justify-center gap-6 flex-wrap">
          <a
            href="#collections"
            className="inline-flex items-center gap-3 font-sans text-[0.68rem] tracking-[0.22em] uppercase text-bg bg-gradient-to-r from-gold-light via-gold to-[#b38820] font-semibold px-8 py-3.5 no-underline hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] hover:scale-105 transition-all duration-300 rounded-sm"
          >
            Explore Collections <span className="text-base leading-none">→</span>
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 font-sans text-[0.68rem] tracking-[0.2em] uppercase text-cream-dim hover:text-gold-light no-underline border border-gold/30 hover:border-gold px-7 py-3.5 bg-purple-royal/20 backdrop-blur-sm transition-all duration-300 rounded-sm"
          >
            The Maison Story
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="font-sans text-[0.52rem] tracking-[0.3em] uppercase text-cream-dim/70">Scroll</span>
        <div
          className="w-px h-10 bg-gradient-to-b from-gold via-purple-glow to-transparent"
          style={{ animation: 'pulse-line 2s ease infinite' }}
        />
      </div>
    </section>
  );
}

