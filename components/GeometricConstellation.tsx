import { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  connections: number[];
  energy: number;
  pulsePhase: number;
}

interface Connection {
  from: number;
  to: number;
  strength: number;
  color: string;
  animated: boolean;
  animationPhase: number;
}

export default function GeometricConstellation() {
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
    let isMouseActive = false;

    function onMouseMove(e: MouseEvent) {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
      isMouseActive = true;
    }

    function onMouseLeave() {
      isMouseActive = false;
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    const colors = ['#00d28f', '#8b5cf6', '#f43f5e', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b'];
    const nodes: Node[] = Array.from({ length: 25 }).map((_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0008,
      vy: (Math.random() - 0.5) * 0.0006,
      size: 3 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      connections: [],
      energy: Math.random(),
      pulsePhase: Math.random() * Math.PI * 2,
    }));

    const connections: Connection[] = [];

    // Create initial connections
    function createConnections() {
      connections.length = 0;
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].connections = [];
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 0.25 && Math.random() < 0.4) {
            connections.push({
              from: i,
              to: j,
              strength: 1 - distance * 2,
              color: Math.random() < 0.5 ? nodes[i].color : nodes[j].color,
              animated: Math.random() < 0.3,
              animationPhase: Math.random() * Math.PI * 2,
            });
            nodes[i].connections.push(j);
            nodes[j].connections.push(i);
          }
        }
      }
    }

    createConnections();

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

    function hexToRgb(hex: string): { r: number; g: number; b: number } {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 0, g: 0, b: 0 };
    }

    function step(ts: number) {
      const t = ts * 0.001;
      const { innerWidth: w, innerHeight: h } = window;
      ctx.clearRect(0, 0, w, h);

      // Update nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        
        // Mouse interaction
        if (isMouseActive) {
          const dx = mouseX - node.x;
          const dy = mouseY - node.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 0.2) {
            const force = (0.2 - distance) * 0.000005;
            node.vx += dx * force;
            node.vy += dy * force;
            node.energy = Math.min(1, node.energy + 0.02);
          }
        }

        // Update position
        node.x += node.vx;
        node.y += node.vy;
        node.pulsePhase += 0.02;
        node.energy *= 0.995; // Gradual energy decay

        // Boundary conditions with gentle bounce
        if (node.x <= 0 || node.x >= 1) {
          node.vx *= -0.8;
          node.x = Math.max(0, Math.min(1, node.x));
        }
        if (node.y <= 0 || node.y >= 1) {
          node.vy *= -0.8;
          node.y = Math.max(0, Math.min(1, node.y));
        }

        // Apply friction
        node.vx *= 0.998;
        node.vy *= 0.998;
      }

      // Rebuild connections periodically
      if (Math.floor(t) % 3 === 0 && Math.floor(t * 10) % 10 === 0) {
        createConnections();
      }

      // Draw connections
      for (const conn of connections) {
        const nodeA = nodes[conn.from];
        const nodeB = nodes[conn.to];
        
        const px1 = nodeA.x * w;
        const py1 = nodeA.y * h;
        const px2 = nodeB.x * w;
        const py2 = nodeB.y * h;

        // Calculate connection opacity based on energy and distance
        const avgEnergy = (nodeA.energy + nodeB.energy) / 2;
        const distance = Math.sqrt((px2 - px1) ** 2 + (py2 - py1) ** 2) / Math.sqrt(w * w + h * h);
        let alpha = conn.strength * (0.2 + avgEnergy * 0.6) * (1 - distance);

        if (conn.animated) {
          conn.animationPhase += 0.05;
          alpha *= 0.7 + 0.3 * Math.sin(conn.animationPhase);
        }

        if (alpha > 0.05) {
          const rgb = hexToRgb(conn.color);
          
          // Draw animated connection
          if (conn.animated && alpha > 0.3) {
            const progress = (Math.sin(conn.animationPhase) + 1) / 2;
            const midX = px1 + (px2 - px1) * progress;
            const midY = py1 + (py2 - py1) * progress;
            
            const grad = ctx.createLinearGradient(px1, py1, px2, py2);
            grad.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
            grad.addColorStop(progress - 0.1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
            grad.addColorStop(progress, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`);
            grad.addColorStop(progress + 0.1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
            grad.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
            
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2 + alpha * 3;
          } else {
            ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
            ctx.lineWidth = 1 + alpha * 2;
          }
          
          ctx.beginPath();
          ctx.moveTo(px1, py1);
          ctx.lineTo(px2, py2);
          ctx.stroke();

          // Add glow effect for high-energy connections
          if (alpha > 0.5) {
            ctx.strokeStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha * 0.3})`;
            ctx.lineWidth = 6;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const node of nodes) {
        const px = node.x * w;
        const py = node.y * h;
        const pulse = 0.8 + 0.2 * Math.sin(node.pulsePhase);
        const energyBoost = 1 + node.energy * 0.5;
        const currentSize = node.size * pulse * energyBoost;
        
        const rgb = hexToRgb(node.color);
        const alpha = 0.4 + node.energy * 0.6;

        // Node glow
        const glowGrad = ctx.createRadialGradient(px, py, 0, px, py, currentSize * 3);
        glowGrad.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha * 0.6})`);
        glowGrad.addColorStop(0.5, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha * 0.3})`);
        glowGrad.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
        
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(px, py, currentSize * 3, 0, Math.PI * 2);
        ctx.fill();

        // Main node
        const nodeGrad = ctx.createRadialGradient(
          px - currentSize * 0.3, 
          py - currentSize * 0.3, 
          0, 
          px, 
          py, 
          currentSize
        );
        nodeGrad.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`);
        nodeGrad.addColorStop(0.7, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha * 0.8})`);
        nodeGrad.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha * 0.4})`);
        
        ctx.fillStyle = nodeGrad;
        ctx.beginPath();
        ctx.arc(px, py, currentSize, 0, Math.PI * 2);
        ctx.fill();

        // High-energy sparkle effect
        if (node.energy > 0.7) {
          for (let i = 0; i < 3; i++) {
            const sparkleAngle = (node.pulsePhase + i * Math.PI * 2 / 3) % (Math.PI * 2);
            const sparkleX = px + Math.cos(sparkleAngle) * currentSize * 1.5;
            const sparkleY = py + Math.sin(sparkleAngle) * currentSize * 1.5;
            
            ctx.fillStyle = `rgba(255, 255, 255, ${node.energy * 0.5})`;
            ctx.beginPath();
            ctx.arc(sparkleX, sparkleY, 1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-5" style={{ opacity: 0.7 }} />;
}
