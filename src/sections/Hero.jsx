import React, { useEffect, useRef } from 'react';
import { Button } from '../components/ui/Button';

export const Hero = ({ t, isRtl, onNavigate }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    const maxParticles = 65;

    const resizeCanvas = () => {
      if (canvas) {
        canvas.width = canvas.parentElement ? canvas.parentElement.offsetWidth : window.innerWidth;
        canvas.height = canvas.parentElement ? canvas.parentElement.offsetHeight : window.innerHeight;
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.radius = Math.random() * 1.5 + 1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 242, 254, 0.25)';
        ctx.fill();
      }
    }

    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 242, 254, ${0.08 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden py-16 md:py-24">
      {/* Interactive Background Engine */}
      <div className="absolute inset-0 z-0">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050B14]/40 to-[#050B14]" />
        
        {/* Soft Radial Ambient Blobs */}
        <div className="absolute top-1/4 left-1/4 w-[35rem] h-[35rem] bg-brand-tealGlow rounded-full blur-[140px] pointer-events-none animate-ambient-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] bg-brand-purpleGlow rounded-full blur-[140px] pointer-events-none animate-ambient-slow" style={{ animationDirection: 'reverse' }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center space-y-8">
        {/* Badge Indicator */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-slate-400 font-medium">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          <span className={isRtl ? "font-arabic" : "font-latin"}>
            {isRtl ? "خميس مليانة، الجزائر" : "Khemis Miliana, Algeria"}
          </span>
        </div>

        {/* Typographic Core */}
        <h1 className={`text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.1] ${isRtl ? 'font-arabic' : 'font-latin'}`}>
          {t.heroTitle}
        </h1>

        <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
          {t.heroSubtitle}
        </p>

        {/* CTA Stack */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Button variant="primary" onClick={() => onNavigate('contact')}>
            {t.ctaContract}
          </Button>
          <Button variant="secondary" onClick={() => onNavigate('portfolio')}>
            {t.ctaEcosystem}
          </Button>
        </div>
      </div>
    </section>
  );
};
