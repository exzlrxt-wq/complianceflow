import { useEffect, useRef } from 'react';

interface FloatingElement {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  type: 'cube' | 'sphere' | 'pyramid' | 'torus';
  pulse: number;
  pulseSpeed: number;
}

export default function FloatingElements() {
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

    function onMouseMove(e: MouseEvent) {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const colors = ['#ff6b9d', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'];
    const elements: FloatingElement[] = Array.from({ length: 25 }).map(() => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random() * 0.8 + 0.2,
      vx: (Math.random() - 0.5) * 0.001,
      vy: (Math.random() - 0.5) * 0.0008,
      vz: (Math.random() - 0.5) * 0.0005,
      size: 20 + Math.random() * 40,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      color: colors[Math.floor(Math.random() * colors.length)],
      type: ['cube', 'sphere', 'pyramid', 'torus'][Math.floor(Math.random() * 4)] as FloatingElement['type'],
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.02 + Math.random() * 0.03,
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

    function drawCube(x: number, y: number, size: number, rotation: number, color: string, alpha: number) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      
      // Create 3D effect with multiple faces
      const faceSize = size * 0.8;
      const depth = size * 0.3;
      
      // Back face (darker)
      ctx.fillStyle = `${color}${Math.round(alpha * 0.4 * 255).toString(16).padStart(2,'0')}`;
      ctx.fillRect(-faceSize/2 + depth, -faceSize/2 + depth, faceSize, faceSize);
      
      // Side face (medium)
      ctx.fillStyle = `${color}${Math.round(alpha * 0.6 * 255).toString(16).padStart(2,'0')}`;
      ctx.beginPath();
      ctx.moveTo(faceSize/2, -faceSize/2);
      ctx.lineTo(faceSize/2 + depth, -faceSize/2 + depth);
      ctx.lineTo(faceSize/2 + depth, faceSize/2 + depth);
      ctx.lineTo(faceSize/2, faceSize/2);
      ctx.closePath();
      ctx.fill();
      
      // Front face (brightest)
      ctx.fillStyle = `${color}${Math.round(alpha * 255).toString(16).padStart(2,'0')}`;
      ctx.fillRect(-faceSize/2, -faceSize/2, faceSize, faceSize);
      
      ctx.restore();
    }

    function drawSphere(x: number, y: number, size: number, color: string, alpha: number) {
      const grad = ctx.createRadialGradient(x - size*0.3, y - size*0.3, 0, x, y, size);
      grad.addColorStop(0, `${color}${Math.round(alpha * 255).toString(16).padStart(2,'0')}`);
      grad.addColorStop(0.7, `${color}${Math.round(alpha * 0.6 * 255).toString(16).padStart(2,'0')}`);
      grad.addColorStop(1, `${color}${Math.round(alpha * 0.2 * 255).toString(16).padStart(2,'0')}`);
      
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawPyramid(x: number, y: number, size: number, rotation: number, color: string, alpha: number) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      
      const height = size * 1.2;
      const base = size;
      
      // Base
      ctx.fillStyle = `${color}${Math.round(alpha * 0.6 * 255).toString(16).padStart(2,'0')}`;
      ctx.beginPath();
      ctx.moveTo(-base/2, height/2);
      ctx.lineTo(base/2, height/2);
      ctx.lineTo(0, -height/2);
      ctx.closePath();
      ctx.fill();
      
      // Side face
      ctx.fillStyle = `${color}${Math.round(alpha * 255).toString(16).padStart(2,'0')}`;
      ctx.beginPath();
      ctx.moveTo(0, -height/2);
      ctx.lineTo(base/2, height/2);
      ctx.lineTo(base/3, height/3);
      ctx.closePath();
      ctx.fill();
      
      ctx.restore();
    }

    function drawTorus(x: number, y: number, size: number, rotation: number, color: string, alpha: number) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      
      const outerRadius = size;
      const innerRadius = size * 0.4;
      const thickness = (outerRadius - innerRadius) / 2;
      
      // Create gradient for 3D effect
      const grad = ctx.createRadialGradient(x, y - thickness, 0, x, y, outerRadius);
      grad.addColorStop(0, `${color}${Math.round(alpha * 255).toString(16).padStart(2,'0')}`);
      grad.addColorStop(0.5, `${color}${Math.round(alpha * 0.8 * 255).toString(16).padStart(2,'0')}`);
      grad.addColorStop(1, `${color}${Math.round(alpha * 0.3 * 255).toString(16).padStart(2,'0')}`);
      
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, outerRadius, 0, Math.PI * 2);
      ctx.arc(0, 0, innerRadius, 0, Math.PI * 2, true);
      ctx.fill();
      
      ctx.restore();
    }

    function step(ts: number) {
      const t = ts * 0.001;
      const { innerWidth: w, innerHeight: h } = window;
      ctx.clearRect(0, 0, w, h);

      for (const el of elements) {
        // Mouse interaction
        const mouseInfluence = 0.03;
        const dx = mouseX - el.x;
        const dy = mouseY - el.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 0.3) {
          el.vx += dx * mouseInfluence * (0.3 - distance);
          el.vy += dy * mouseInfluence * (0.3 - distance);
        }

        // Update position
        el.x += el.vx;
        el.y += el.vy;
        el.z += el.vz;
        el.rotation += el.rotationSpeed;
        el.pulse += el.pulseSpeed;

        // Wrap around screen
        if (el.x < -0.1) el.x = 1.1;
        if (el.x > 1.1) el.x = -0.1;
        if (el.y < -0.1) el.y = 1.1;
        if (el.y > 1.1) el.y = -0.1;
        if (el.z < 0.1) el.z = 1.0;
        if (el.z > 1.0) el.z = 0.1;

        // Calculate screen position and depth effects
        const px = el.x * w;
        const py = el.y * h;
        const depthScale = 0.5 + el.z * 0.5;
        const size = el.size * depthScale * (0.9 + 0.1 * Math.sin(el.pulse));
        const alpha = 0.3 + 0.4 * el.z * (0.8 + 0.2 * Math.cos(el.pulse));

        // Draw based on type
        switch (el.type) {
          case 'cube':
            drawCube(px, py, size, el.rotation, el.color, alpha);
            break;
          case 'sphere':
            drawSphere(px, py, size, el.color, alpha);
            break;
          case 'pyramid':
            drawPyramid(px, py, size, el.rotation, el.color, alpha);
            break;
          case 'torus':
            drawTorus(px, py, size, el.rotation, el.color, alpha);
            break;
        }
      }

      raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-10" style={{ opacity: 0.25 }} />;
}
