import { useEffect, useRef } from 'react';

function ParticleCanvas({ density = 72 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    let animationFrame;
    let width = 0;
    let height = 0;
    let particles = [];

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: density }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.8 + 0.3,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        alpha: Math.random() * 0.45 + 0.2,
        hue: 205 + Math.random() * 95,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      const glow = context.createRadialGradient(width * 0.5, height * 0.16, 0, width * 0.5, height * 0.48, height * 0.9);
      glow.addColorStop(0, 'rgba(139, 92, 246, 0.18)');
      glow.addColorStop(0.48, 'rgba(6, 182, 212, 0.08)');
      glow.addColorStop(1, 'rgba(2, 6, 23, 0)');
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 128) {
            context.beginPath();
            context.moveTo(particles[i].x, particles[i].y);
            context.lineTo(particles[j].x, particles[j].y);
            context.strokeStyle = `hsla(${particles[i].hue}, 88%, 76%, ${(1 - distance / 128) * 0.16})`;
            context.lineWidth = 0.55;
            context.stroke();
          }
        }
      }

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0) particle.x = width;
        if (particle.x > width) particle.x = 0;
        if (particle.y < 0) particle.y = height;
        if (particle.y > height) particle.y = 0;

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `hsla(${particle.hue}, 90%, 82%, ${particle.alpha})`;
        context.shadowBlur = 12;
        context.shadowColor = 'rgba(125, 211, 252, 0.7)';
        context.fill();
      });
      animationFrame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
    };
  }, [density]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-70" aria-hidden="true" />;
}

export function CinematicBackdrop({ variant = 'hero' }) {
  const isBuilder = variant === 'builder';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className={`cinematic-base ${isBuilder ? 'cinematic-base-builder' : ''}`} />
      <ParticleCanvas density={isBuilder ? 64 : 92} />
      <div className="cinematic-beam cinematic-beam-one" />
      <div className="cinematic-beam cinematic-beam-two" />
      <div className="cinematic-ring" />
      <div className="cinematic-glass-world">
        <div className="cinematic-glass-shine" />
        <div className="cinematic-grid-card card-a" />
        <div className="cinematic-grid-card card-b" />
        <div className="cinematic-grid-card card-c" />
      </div>
      <div className="cinematic-noise" />
    </div>
  );
}
