import { useEffect, useRef } from 'react';

interface QuantumParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  quantum: boolean;
  entangled?: number;
}

interface DataCube {
  x: number;
  y: number;
  z: number;
  size: number;
  rotation: { x: number; y: number; z: number };
  rotationSpeed: { x: number; y: number; z: number };
  color: string;
  connections: number[];
  energy: number;
  type: 'data' | 'processor' | 'security' | 'network';
}

export default function QuantumCube() {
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
    let time = 0;

    function onMouseMove(e: MouseEvent) {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const colors = {
      primary: '#00e5ff',
      secondary: '#3f51b5',
      accent: '#00bcd4',
      success: '#00e676',
      warning: '#ff6b35',
      quantum: '#8e24aa'
    };

    // Quantum particles
    const particles: QuantumParticle[] = Array.from({ length: 100 }).map((_, i) => ({
      x: Math.random() - 0.5,
      y: Math.random() - 0.5,
      z: Math.random() - 0.5,
      vx: (Math.random() - 0.5) * 0.002,
      vy: (Math.random() - 0.5) * 0.002,
      vz: (Math.random() - 0.5) * 0.002,
      life: Math.random() * 1000,
      maxLife: 500 + Math.random() * 500,
      size: 1 + Math.random() * 3,
      color: Object.values(colors)[Math.floor(Math.random() * Object.values(colors).length)],
      quantum: Math.random() < 0.3,
      entangled: Math.random() < 0.1 ? Math.floor(Math.random() * 100) : undefined
    }));

    // Data cubes
    const cubes: DataCube[] = Array.from({ length: 8 }).map((_, i) => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: Math.random() * 0.8 + 0.2,
      size: 30 + Math.random() * 40,
      rotation: { x: 0, y: 0, z: 0 },
      rotationSpeed: {
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02,
        z: (Math.random() - 0.5) * 0.02
      },
      color: Object.values(colors)[Math.floor(Math.random() * Object.values(colors).length)],
      connections: [],
      energy: Math.random(),
      type: ['data', 'processor', 'security', 'network'][Math.floor(Math.random() * 4)] as DataCube['type']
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

    function project3D(x: number, y: number, z: number, w: number, h: number) {
      const perspective = 400;
      const scale = perspective / (perspective + z * 200);
      return {
        x: (x * scale + mouseX * 50) * w * 0.3 + w * 0.5,
        y: (y * scale + mouseY * 50) * h * 0.3 + h * 0.5,
        scale: scale
      };
    }

    function drawCube(cube: DataCube, w: number, h: number) {
      const pos = project3D(cube.x, cube.y, cube.z, w, h);
      const size = cube.size * pos.scale;
      
      if (size < 1) return;

      ctx.save();
      ctx.translate(pos.x, pos.y);
      
      // Draw cube faces with 3D effect
      const depth = size * 0.3;
      
      // Back face (darker)
      ctx.fillStyle = `${cube.color}40`;
      ctx.fillRect(-size/2 + depth, -size/2 + depth, size, size);
      
      // Side face (medium)
      ctx.fillStyle = `${cube.color}60`;
      ctx.beginPath();
      ctx.moveTo(size/2, -size/2);
      ctx.lineTo(size/2 + depth, -size/2 + depth);
      ctx.lineTo(size/2 + depth, size/2 + depth);
      ctx.lineTo(size/2, size/2);
      ctx.closePath();
      ctx.fill();
      
      // Top face
      ctx.fillStyle = `${cube.color}80`;
      ctx.beginPath();
      ctx.moveTo(-size/2, -size/2);
      ctx.lineTo(-size/2 + depth, -size/2 + depth);
      ctx.lineTo(size/2 + depth, -size/2 + depth);
      ctx.lineTo(size/2, -size/2);
      ctx.closePath();
      ctx.fill();
      
      // Front face (brightest)
      const alpha = 0.6 + cube.energy * 0.4;
      ctx.fillStyle = `${cube.color}${Math.round(alpha * 255).toString(16).padStart(2,'0')}`;
      ctx.fillRect(-size/2, -size/2, size, size);
      
      // Energy pulse overlay
      if (cube.energy > 0.7) {
        const pulseAlpha = 0.3 * Math.sin(time * 0.01 + cube.x * 10);
        ctx.fillStyle = `rgba(255, 255, 255, ${pulseAlpha})`;
        ctx.fillRect(-size/2, -size/2, size, size);
      }

      // Type indicator
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.font = `${Math.max(8, size * 0.3)}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const typeSymbols = { data: '📊', processor: '⚡', security: '🛡️', network: '🌐' };
      ctx.fillText(typeSymbols[cube.type], 0, 0);
      
      // Glow effect
      if (cube.energy > 0.5) {
        const glowGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 2);
        glowGrad.addColorStop(0, `${cube.color}30`);
        glowGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = glowGrad;
        ctx.fillRect(-size * 2, -size * 2, size * 4, size * 4);
      }
      
      ctx.restore();
    }

    function drawQuantumParticle(particle: QuantumParticle, w: number, h: number) {
      const pos = project3D(particle.x, particle.y, particle.z, w, h);
      const size = particle.size * pos.scale;
      
      if (size < 0.5) return;

      const alpha = particle.life / particle.maxLife;
      
      if (particle.quantum) {
        // Quantum particle with uncertainty principle visualization
        const uncertainty = 3 + 2 * Math.sin(time * 0.02 + particle.x * 20);
        const quantumGrad = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, size * uncertainty);
        quantumGrad.addColorStop(0, `${particle.color}${Math.round(alpha * 150).toString(16).padStart(2,'0')}`);
        quantumGrad.addColorStop(0.5, `${particle.color}${Math.round(alpha * 80).toString(16).padStart(2,'0')}`);
        quantumGrad.addColorStop(1, 'transparent');
        
        ctx.fillStyle = quantumGrad;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, size * uncertainty, 0, Math.PI * 2);
        ctx.fill();
        
        // Quantum wave interference pattern
        for (let i = 0; i < 3; i++) {
          const waveRadius = size * (2 + i) * (1 + 0.3 * Math.sin(time * 0.03 + i));
          ctx.strokeStyle = `${particle.color}${Math.round(alpha * 30).toString(16).padStart(2,'0')}`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, waveRadius, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        // Regular particle
        const grad = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, size * 2);
        grad.addColorStop(0, `${particle.color}${Math.round(alpha * 255).toString(16).padStart(2,'0')}`);
        grad.addColorStop(1, 'transparent');
        
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawQuantumConnections(w: number, h: number) {
      // Draw entangled particle connections
      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i];
        if (particle.entangled !== undefined && particle.entangled < particles.length) {
          const entangled = particles[particle.entangled];
          const pos1 = project3D(particle.x, particle.y, particle.z, w, h);
          const pos2 = project3D(entangled.x, entangled.y, entangled.z, w, h);
          
          const distance = Math.sqrt((pos2.x - pos1.x) ** 2 + (pos2.y - pos1.y) ** 2);
          if (distance < 200) {
            const alpha = 1 - distance / 200;
            const grad = ctx.createLinearGradient(pos1.x, pos1.y, pos2.x, pos2.y);
            grad.addColorStop(0, `${particle.color}${Math.round(alpha * 100).toString(16).padStart(2,'0')}`);
            grad.addColorStop(0.5, `${colors.quantum}${Math.round(alpha * 150).toString(16).padStart(2,'0')}`);
            grad.addColorStop(1, `${entangled.color}${Math.round(alpha * 100).toString(16).padStart(2,'0')}`);
            
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2 * alpha;
            ctx.setLineDash([5, 5]);
            ctx.lineDashOffset = time * 0.1;
            ctx.beginPath();
            ctx.moveTo(pos1.x, pos1.y);
            ctx.lineTo(pos2.x, pos2.y);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
      }
    }

    function step(ts: number) {
      time = ts;
      const { innerWidth: w, innerHeight: h } = window;
      
      // Clear with fade effect
      ctx.fillStyle = 'rgba(10, 11, 15, 0.05)';
      ctx.fillRect(0, 0, w, h);

      // Update cubes
      for (const cube of cubes) {
        cube.rotation.x += cube.rotationSpeed.x;
        cube.rotation.y += cube.rotationSpeed.y;
        cube.rotation.z += cube.rotationSpeed.z;
        
        // Energy fluctuation
        cube.energy += (Math.random() - 0.5) * 0.02;
        cube.energy = Math.max(0, Math.min(1, cube.energy));
        
        // Mouse interaction
        const distance = Math.sqrt(cube.x * cube.x + cube.y * cube.y);
        if (distance < 0.5) {
          cube.energy = Math.min(1, cube.energy + 0.05);
        }
      }

      // Update particles
      for (const particle of particles) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.z += particle.vz;
        particle.life--;
        
        // Quantum tunneling effect
        if (particle.quantum && Math.random() < 0.001) {
          particle.x = (Math.random() - 0.5) * 2;
          particle.y = (Math.random() - 0.5) * 2;
          particle.z = (Math.random() - 0.5) * 2;
        }
        
        // Boundary wrapping
        if (Math.abs(particle.x) > 1) particle.vx *= -1;
        if (Math.abs(particle.y) > 1) particle.vy *= -1;
        if (Math.abs(particle.z) > 1) particle.vz *= -1;
        
        // Respawn dead particles
        if (particle.life <= 0) {
          particle.x = (Math.random() - 0.5) * 2;
          particle.y = (Math.random() - 0.5) * 2;
          particle.z = (Math.random() - 0.5) * 2;
          particle.life = particle.maxLife;
        }
      }

      // Draw quantum connections first (background layer)
      drawQuantumConnections(w, h);

      // Draw particles
      particles.sort((a, b) => b.z - a.z); // Sort by depth
      for (const particle of particles) {
        drawQuantumParticle(particle, w, h);
      }

      // Draw cubes
      cubes.sort((a, b) => b.z - a.z); // Sort by depth
      for (const cube of cubes) {
        drawCube(cube, w, h);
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

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-5" style={{ opacity: 0.6 }} />;
}
