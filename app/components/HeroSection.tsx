'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // Gold dust particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number; life: number; maxLife: number }[] = [];

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.3, vy: -Math.random() * 0.5 - 0.1,
        size: Math.random() * 2 + 0.5, opacity: Math.random() * 0.6 + 0.1,
        life: Math.random() * 200, maxLife: 200 + Math.random() * 200,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy; p.life++;
        const fade = p.life < 30 ? p.life / 30 : p.life > p.maxLife - 30 ? (p.maxLife - p.life) / 30 : 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${p.opacity * fade})`;
        ctx.fill();
        if (p.life >= p.maxLife) {
          particles[i] = {
            x: Math.random() * canvas.width, y: canvas.height + 10,
            vx: (Math.random() - 0.5) * 0.3, vy: -Math.random() * 0.5 - 0.1,
            size: Math.random() * 2 + 0.5, opacity: Math.random() * 0.6 + 0.1,
            life: 0, maxLife: 200 + Math.random() * 200,
          };
        }
      });
      animId = requestAnimationFrame(animate);
    };
    animate();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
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
        (item as HTMLElement).style.transition = 'opacity 1.2s ease, transform 1.2s ease';
        (item as HTMLElement).style.opacity = '1';
        (item as HTMLElement).style.transform = 'translateY(0)';
      }, 300 + i * 200);
    });
  }, []);

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background photo */}
      <Image
        src="/hero-ring.jpg"
        alt="Diamond ring"
        fill
        style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
        priority
        sizes="100vw"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/55 to-bg/82" />

      {/* Gold dust canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Decorative ring glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(201,168,76,0.08) 0%, transparent 70%)' }} />

      {/* Decorative ring outline */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full border border-gold/12 pointer-events-none"
        style={{ animation: 'spin 30s linear infinite' }} />
      <style>{`@keyframes spin { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(360deg); } }`}</style>

      {/* Hero Text */}
      <div ref={textRef} className="relative z-10 text-center px-8 max-w-[900px] mt-[180px]">
        <p className="hero-reveal eyebrow mb-8">Gold &amp; Diamond House · Hyderabad</p>
        <h1 className="hero-reveal font-serif font-light leading-[1.1] text-cream mb-6 tracking-[-0.01em]"
          style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)' }}>
          A Legacy<br />
          <em className="shimmer-text italic">In Gold.</em><br />
          Since 1990.
        </h1>
        <p className="hero-reveal font-sans text-cream-dim tracking-[0.08em] mb-12"
          style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)' }}>
          Crafted in Hyderabad. Worn for generations.
        </p>
        <a
          href="#collections"
          className="hero-reveal inline-flex items-center gap-3 font-sans text-[0.65rem] tracking-[0.25em] uppercase text-gold no-underline border-b border-gold/40 pb-1.5 hover:gap-5 transition-all duration-300"
        >
          Discover More <span className="text-xl leading-none">→</span>
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-sans text-[0.5rem] tracking-[0.3em] uppercase text-cream-dim">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold to-transparent"
          style={{ animation: 'pulse-line 2s ease infinite' }} />
      </div>
    </section>
  );
}
