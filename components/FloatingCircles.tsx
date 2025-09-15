import { useEffect, useRef } from 'react';

type Circle = {
	x: number;
	y: number;
	vx: number;
	vy: number;
	size: number;
	alpha: number;
	color: string;
	z: number;
	vz: number;
	rotation: number;
	rotationSpeed: number;
	scale: number;
	scaleSpeed: number;
	phase: number;
	phaseSpeed: number;
};

export default function FloatingCircles() {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let raf = 0;
		const DPR = Math.min(2, window.devicePixelRatio || 1);
		const palette = ['#00d28f', '#8b5cf6', '#f43f5e', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'];
		
		const circles: Circle[] = Array.from({ length: 60 }).map(() => ({
			x: Math.random(),
			y: Math.random(),
			vx: (Math.random() - 0.5) * 0.0008,
			vy: (Math.random() - 0.5) * 0.0006,
			size: 2 + Math.random() * 5,
			alpha: 0.06 + Math.random() * 0.12,
			color: palette[Math.floor(Math.random() * palette.length)],
			z: Math.random() * 0.6 + 0.2,
			vz: (Math.random() - 0.5) * 0.0002,
			rotation: Math.random() * Math.PI * 2,
			rotationSpeed: (Math.random() - 0.5) * 0.015,
			scale: 0.7 + Math.random() * 0.6,
			scaleSpeed: (Math.random() - 0.5) * 0.0008,
			phase: Math.random() * Math.PI * 2,
			phaseSpeed: 0.001 + Math.random() * 0.002,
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
			ctx.globalCompositeOperation = 'lighter';
			
			// Sort circles by z-depth for proper 3D rendering
			const sortedCircles = [...circles].sort((a, b) => a.z - b.z);
			
			for (const c of sortedCircles) {
				// Update position with wave motion
				c.x += c.vx + Math.sin(t * c.phaseSpeed + c.phase) * 0.0003;
				c.y += c.vy + Math.cos(t * c.phaseSpeed + c.phase) * 0.0002;
				c.z += c.vz;
				c.rotation += c.rotationSpeed;
				c.scale += c.scaleSpeed;
				c.phase += c.phaseSpeed;
				
				// Wrap around screen with smooth transitions
				if (c.x < -0.3) c.x = 1.3; 
				if (c.x > 1.3) c.x = -0.3;
				if (c.y < -0.3) c.y = 1.3; 
				if (c.y > 1.3) c.y = -0.3;
				if (c.z < 0.1) c.z = 0.8;
				if (c.z > 0.8) c.z = 0.1;
				
				// Scale oscillation
				if (c.scale < 0.5) c.scaleSpeed = Math.abs(c.scaleSpeed);
				if (c.scale > 1.3) c.scaleSpeed = -Math.abs(c.scaleSpeed);
				
				const px = c.x * w; 
				const py = c.y * h;
				const depthScale = 0.4 + c.z * 0.6; // Scale based on depth
				const r = c.size * depthScale * c.scale * 1.8;
				
				// Enhanced 3D effects
				const wave = 0.8 + 0.2 * Math.sin(t * c.phaseSpeed * 2 + c.phase);
				const pulse = 0.7 + 0.3 * Math.cos(t * c.phaseSpeed * 1.5 + c.rotation);
				const depthFade = c.z * 0.9 + 0.1; // Fade based on depth
				const twinkle = 0.6 + 0.4 * Math.sin(t * c.phaseSpeed * 3 + c.x * 25);
				
				// Create 3D circle with depth
				const g = ctx.createRadialGradient(px, py, 0, px, py, r * 4);
				const baseAlpha = c.alpha * wave * pulse * depthFade * twinkle;
				
				// Inner glow
				g.addColorStop(0, `${c.color}${Math.round(baseAlpha * 255).toString(16).padStart(2,'0')}`);
				g.addColorStop(0.2, `${c.color}${Math.round(baseAlpha * 0.8 * 255).toString(16).padStart(2,'0')}`);
				g.addColorStop(0.4, `${c.color}${Math.round(baseAlpha * 0.5 * 255).toString(16).padStart(2,'0')}`);
				g.addColorStop(0.6, `${c.color}${Math.round(baseAlpha * 0.2 * 255).toString(16).padStart(2,'0')}`);
				g.addColorStop(0.8, `${c.color}${Math.round(baseAlpha * 0.05 * 255).toString(16).padStart(2,'0')}`);
				g.addColorStop(1, 'rgba(255,255,255,0)');
				
				ctx.save();
				ctx.translate(px, py);
				ctx.rotate(c.rotation);
				ctx.scale(c.scale, c.scale);
				ctx.fillStyle = g;
				ctx.beginPath();
				ctx.arc(0, 0, r, 0, Math.PI * 2);
				ctx.fill();
				
				// Add subtle outline for 3D effect
				ctx.strokeStyle = `${c.color}${Math.round(baseAlpha * 0.3 * 255).toString(16).padStart(2,'0')}`;
				ctx.lineWidth = 1;
				ctx.stroke();
				ctx.restore();
			}
			raf = requestAnimationFrame(step);
		}
		raf = requestAnimationFrame(step);
		return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
	}, []);

	return (
		<canvas ref={canvasRef} className="pointer-events-none fixed inset-0" style={{ opacity: 0.8, zIndex: -1 }} />
	);
}
