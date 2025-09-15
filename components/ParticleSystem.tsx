import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  hue: number;
  trail: { x: number; y: number; life: number }[];
}

export default function ParticleSystem() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const DPR = Math.min(2, window.devicePixelRatio || 1);
    let mouseX = 0;
    let mouseY = 0;
    let isMouseMoving = false;
    let mouseTimeout: NodeJS.Timeout;

    const particles: Particle[] = [];
    const colors = [280, 320, 200, 160, 60, 40]; // Hue values for variety

    function onMouseMove(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isMouseMoving = true;
      
      clearTimeout(mouseTimeout);
      mouseTimeout = setTimeout(() => {
        isMouseMoving = false;
      }, 150);

      // Create particles on mouse movement
      if (Math.random() < 0.7) {
        createParticle(mouseX, mouseY);
      }
    }

    function onScroll() {
      // Create particles on scroll
      if (Math.random() < 0.3) {
        createParticle(
          Math.random() * window.innerWidth,
          Math.random() * window.innerHeight
        );
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    function createParticle(x: number, y: number) {
      const hue = colors[Math.floor(Math.random() * colors.length)];
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4 - 1,
        life: 1,
        maxLife: 60 + Math.random() * 120,
        size: 2 + Math.random() * 6,
        color: `hsl(${hue}, 70%, 60%)`,
        hue,
        trail: []
      });
    }

    function resize() {
      const { innerWidth: w, innerHeight: h } = window;
      canvas.width = Math.floor(w * DPR);
      canvas.height = Math.floor(h * DPR);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(DPR, DPR);
    }
    resize();
    window.addEventListener('resize', resize);

    // Ambient particle creation
    function createAmbientParticles() {
      if (particles.length < 150 && Math.random() < 0.1) {
        createParticle(
          Math.random() * window.innerWidth,
          window.innerHeight + 10
        );
      }
    }

    function step(ts: number) {
      const t = ts * 0.001;
      const { innerWidth: w, innerHeight: h } = window;
      
      // Fade previous frame instead of clearing completely for trail effect
      ctx.fillStyle = 'rgba(11, 15, 16, 0.05)';
      ctx.fillRect(0, 0, w, h);

      // Create ambient particles
      createAmbientParticles();

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        
        // Update position
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.1; // Gravity
        p.vx *= 0.99; // Air resistance
        p.life--;

        // Add to trail
        p.trail.push({ x: p.x, y: p.y, life: 10 });
        if (p.trail.length > 15) {
          p.trail.shift();
        }

        // Update trail
        for (let j = p.trail.length - 1; j >= 0; j--) {
          p.trail[j].life--;
          if (p.trail[j].life <= 0) {
            p.trail.splice(j, 1);
          }
        }

        // Remove dead particles
        if (p.life <= 0 || p.y > h + 50) {
          particles.splice(i, 1);
          continue;
        }

        // Calculate alpha based on life
        const alpha = Math.min(1, p.life / p.maxLife);
        const intensity = 0.6 + 0.4 * Math.sin(t * 3 + p.x * 0.01);

        // Draw trail
        ctx.globalCompositeOperation = 'lighter';
        for (let j = 0; j < p.trail.length; j++) {
          const trail = p.trail[j];
          const trailAlpha = (trail.life / 10) * alpha * 0.3;
          const trailSize = p.size * (j / p.trail.length) * 0.5;
          
          if (trailAlpha > 0.01) {
            const grad = ctx.createRadialGradient(trail.x, trail.y, 0, trail.x, trail.y, trailSize * 2);
            grad.addColorStop(0, `hsla(${p.hue}, 80%, 70%, ${trailAlpha})`);
            grad.addColorStop(1, `hsla(${p.hue}, 60%, 50%, 0)`);
            
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(trail.x, trail.y, trailSize, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Draw main particle
        const currentSize = p.size * (0.8 + 0.2 * intensity);
        const grad = ctx.createRadialGradient(
          p.x - currentSize * 0.3, 
          p.y - currentSize * 0.3, 
          0, 
          p.x, 
          p.y, 
          currentSize * 2
        );
        
        grad.addColorStop(0, `hsla(${p.hue}, 90%, 80%, ${alpha * intensity})`);
        grad.addColorStop(0.4, `hsla(${(p.hue + 20) % 360}, 85%, 70%, ${alpha * intensity * 0.8})`);
        grad.addColorStop(0.8, `hsla(${(p.hue + 40) % 360}, 70%, 60%, ${alpha * 0.4})`);
        grad.addColorStop(1, `hsla(${p.hue}, 60%, 50%, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentSize, 0, Math.PI * 2);
        ctx.fill();

        // Add sparkle effect for active particles
        if (alpha > 0.7 && Math.random() < 0.1) {
          const sparkleSize = currentSize * 0.3;
          ctx.fillStyle = `hsla(${p.hue}, 100%, 90%, ${alpha * 0.8})`;
          ctx.beginPath();
          ctx.arc(
            p.x + (Math.random() - 0.5) * currentSize,
            p.y + (Math.random() - 0.5) * currentSize,
            sparkleSize,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }

      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      clearTimeout(mouseTimeout);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-5" style={{ opacity: 0.8 }} />;
}
