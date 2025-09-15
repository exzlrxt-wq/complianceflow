"use client";
import { useEffect, useRef } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface GradientBlob {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  hue: number;
  hueSpeed: number;
  intensity: number;
  rotation: number;
  rotationSpeed: number;
}

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { actualTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const DPR = Math.min(2, window.devicePixelRatio || 1);
    
    const blobs: GradientBlob[] = Array.from({ length: 8 }).map(() => ({
      x: Math.random(),
      y: Math.random(),
      vx: 0.0004 + (Math.random() - 0.5) * 0.0002,
      vy: 0.0003 + (Math.random() - 0.5) * 0.0002,
      size: 300 + Math.random() * 400,
      hue: Math.random() * 360,
      hueSpeed: 0.2 + Math.random() * 0.5,
      intensity: 0.6 + Math.random() * 0.4,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.002,
    }));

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

    function step(ts: number) {
      const t = ts * 0.001;
      const { innerWidth: w, innerHeight: h } = window;
      
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = 'rgba(250, 251, 252, 0.02)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';

      for (const blob of blobs) {
        blob.x += blob.vx;
        blob.y += blob.vy;
        blob.hue += blob.hueSpeed;
        blob.rotation += blob.rotationSpeed;

        if (blob.x <= 0 || blob.x >= 1) {
          blob.vx = 0.0004 + (Math.random() - 0.5) * 0.0002;
        }
        if (blob.y <= 0 || blob.y >= 1) {
          blob.vy = 0.0003 + (Math.random() - 0.5) * 0.0002;
        }

        blob.x = Math.max(0, Math.min(1, blob.x));
        blob.y = Math.max(0, Math.min(1, blob.y));

        const px = blob.x * w;
        const py = blob.y * h;
        const currentHue = (blob.hue + t * 10) % 360;
        const pulse = 0.8 + 0.2 * Math.sin(t * 0.8 + blob.x * 10);
        const currentSize = blob.size * pulse;

        const grad = ctx.createRadialGradient(px, py, 0, px, py, currentSize);
        const intensityMultiplier = actualTheme === 'dark' ? 0.6 : 0.7;
        const lightnessBase = actualTheme === 'dark' ? 60 : 65;
        
        grad.addColorStop(0, `hsla(${currentHue}, 85%, ${lightnessBase}%, ${blob.intensity * intensityMultiplier})`);
        grad.addColorStop(0.2, `hsla(${(currentHue + 30) % 360}, 90%, ${lightnessBase + 10}%, ${blob.intensity * intensityMultiplier * 0.8})`);
        grad.addColorStop(0.4, `hsla(${(currentHue + 60) % 360}, 85%, ${lightnessBase + 15}%, ${blob.intensity * intensityMultiplier * 0.6})`);
        grad.addColorStop(0.6, `hsla(${(currentHue + 90) % 360}, 75%, ${lightnessBase + 5}%, ${blob.intensity * intensityMultiplier * 0.4})`);
        grad.addColorStop(0.8, `hsla(${(currentHue + 120) % 360}, 70%, ${lightnessBase}%, ${blob.intensity * intensityMultiplier * 0.2})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = grad;
        ctx.globalCompositeOperation = 'multiply';
        ctx.beginPath();
        ctx.arc(px, py, currentSize, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'overlay';
      const overlayGrad = ctx.createLinearGradient(0, 0, w, h);
      overlayGrad.addColorStop(0, 'rgba(29, 233, 182, 0.03)');
      overlayGrad.addColorStop(0.5, 'rgba(41, 182, 246, 0.02)');
      overlayGrad.addColorStop(1, 'rgba(156, 39, 176, 0.03)');
      ctx.fillStyle = overlayGrad;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [actualTheme]);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 -z-10" style={{ opacity: actualTheme === 'dark' ? 0.2 : 0.3 }} />;
}


