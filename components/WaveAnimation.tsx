"use client";
import { useEffect, useRef } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface Wave {
  amplitude: number;
  frequency: number;
  phase: number;
  speed: number;
  color: string;
  opacity: number;
  direction: number;
}

export default function WaveAnimation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { actualTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const DPR = Math.min(2, window.devicePixelRatio || 1);

    const waves: Wave[] = actualTheme === 'dark' 
      ? [
          { amplitude: 25, frequency: 0.015, phase: 0, speed: 0.02, color: '#4ecdc4', opacity: 0.2, direction: 1 },
          { amplitude: 20, frequency: 0.012, phase: Math.PI, speed: 0.015, color: '#45b7d1', opacity: 0.15, direction: -1 },
        ]
      : [
          { amplitude: 25, frequency: 0.015, phase: 0, speed: 0.02, color: '#1e40af', opacity: 0.3, direction: 1 },
          { amplitude: 20, frequency: 0.012, phase: Math.PI, speed: 0.015, color: '#059669', opacity: 0.25, direction: -1 },
        ];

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

    function drawWave(wave: Wave, time: number, width: number, height: number) {
      const points: { x: number; y: number }[] = [];
      const stepSize = 2;
      
      for (let x = -50; x <= width + 50; x += stepSize) {
        const normalizedX = x * wave.frequency;
        const y = height * 0.7 + 
                  Math.sin(normalizedX + wave.phase + time * wave.speed * wave.direction) * wave.amplitude +
                  Math.sin(normalizedX * 2.3 + wave.phase * 1.7 + time * wave.speed * 0.7 * wave.direction) * wave.amplitude * 0.4 +
                  Math.cos(normalizedX * 0.8 + wave.phase * 0.5 + time * wave.speed * 1.3 * wave.direction) * wave.amplitude * 0.6;
        points.push({ x, y });
      }

      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, `${wave.color}00`);
      gradient.addColorStop(0.3, `${wave.color}${Math.round(wave.opacity * 0.6 * 255).toString(16).padStart(2,'0')}`);
      gradient.addColorStop(0.7, `${wave.color}${Math.round(wave.opacity * 255).toString(16).padStart(2,'0')}`);
      gradient.addColorStop(1, `${wave.color}${Math.round(wave.opacity * 0.8 * 255).toString(16).padStart(2,'0')}`);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      
      for (let i = 1; i < points.length - 2; i++) {
        const cp1x = (points[i].x + points[i + 1].x) / 2;
        const cp1y = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, cp1x, cp1y);
      }
      
      ctx.lineTo(width + 50, height + 50);
      ctx.lineTo(-50, height + 50);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = `${wave.color}${Math.round(wave.opacity * 0.8 * 255).toString(16).padStart(2,'0')}`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length - 2; i++) {
        const cp1x = (points[i].x + points[i + 1].x) / 2;
        const cp1y = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, cp1x, cp1y);
      }
      ctx.stroke();
    }

    function step(ts: number) {
      const t = ts * 0.001;
      const { innerWidth: w, innerHeight: h } = window;
      
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'multiply';

      waves.forEach((wave, index) => {
        const waveTime = t + index * 0.5;
        drawWave(wave, waveTime, w, h);
      });

      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
    
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [actualTheme]);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-3" style={{ opacity: actualTheme === 'dark' ? 0.15 : 0.25 }} />;
}


