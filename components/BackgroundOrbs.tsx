import { useEffect, useRef } from 'react';

type Orb = {
	x: number;
	y: number;
	vx: number;
	vy: number;
	size: number;
	alpha: number;
	color: string;
	twinkleSpeed: number;
	z: number;
	vz: number;
	rotation: number;
	rotationSpeed: number;
	scale: number;
	scaleSpeed: number;
};

export default function BackgroundOrbs() {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let raf = 0;
		const DPR = Math.min(2, window.devicePixelRatio || 1);
		const palette = ['#ff6b9d', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#ff9f43'];
		const orbs: Orb[] = Array.from({ length: 80 }).map(() => ({
			x: Math.random(),
			y: Math.random(),
			vx: (Math.random() - 0.5) * 0.0012,
			vy: (Math.random() - 0.5) * 0.001,
			size: 1.5 + Math.random() * 4.0,
			alpha: 0.12 + Math.random() * 0.18,
			color: palette[Math.floor(Math.random() * palette.length)],
			twinkleSpeed: 0.1 + Math.random() * 0.6,
			z: Math.random() * 0.5 + 0.3,
			vz: (Math.random() - 0.5) * 0.0003,
			rotation: Math.random() * Math.PI * 2,
			rotationSpeed: (Math.random() - 0.5) * 0.02,
			scale: 0.8 + Math.random() * 0.4,
			scaleSpeed: (Math.random() - 0.5) * 0.001,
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
			
			// Sort orbs by z-depth for proper 3D rendering
			const sortedOrbs = [...orbs].sort((a, b) => a.z - b.z);
			
			for (const o of sortedOrbs) {
				// Update position
				o.x += o.vx; 
				o.y += o.vy; 
				o.z += o.vz;
				o.rotation += o.rotationSpeed;
				o.scale += o.scaleSpeed;
				
				// Wrap around screen
				if (o.x < -0.2) o.x = 1.2; 
				if (o.x > 1.2) o.x = -0.2;
				if (o.y < -0.2) o.y = 1.2; 
				if (o.y > 1.2) o.y = -0.2;
				if (o.z < 0.1) o.z = 0.9;
				if (o.z > 0.9) o.z = 0.1;
				
				// Scale oscillation
				if (o.scale < 0.6) o.scaleSpeed = Math.abs(o.scaleSpeed);
				if (o.scale > 1.2) o.scaleSpeed = -Math.abs(o.scaleSpeed);
				
				const px = o.x * w; 
				const py = o.y * h;
				const depthScale = 0.5 + o.z * 0.5; // Scale based on depth
				const r = o.size * depthScale * o.scale * 2.5;
				
				// Enhanced twinkling and pulsating
				const twinkle = 0.6 + 0.4 * Math.sin(t * o.twinkleSpeed + o.x * 20 + o.z * 10);
				const pulsate = 0.7 + 0.3 * Math.cos(t * o.twinkleSpeed * 0.8 + o.y * 15 + o.rotation);
				const depthFade = o.z * 0.8 + 0.2; // Fade based on depth
				
				// Create 3D gradient with depth
				const g = ctx.createRadialGradient(px, py, 0, px, py, r * 6);
				const baseAlpha = o.alpha * twinkle * pulsate * depthFade;
				
				g.addColorStop(0, `${o.color}${Math.round(baseAlpha * 255).toString(16).padStart(2,'0')}`);
				g.addColorStop(0.3, `${o.color}${Math.round(baseAlpha * 0.7 * 255).toString(16).padStart(2,'0')}`);
				g.addColorStop(0.6, `${o.color}${Math.round(baseAlpha * 0.4 * 255).toString(16).padStart(2,'0')}`);
				g.addColorStop(0.8, `${o.color}${Math.round(baseAlpha * 0.1 * 255).toString(16).padStart(2,'0')}`);
				g.addColorStop(1, 'rgba(255,255,255,0)');
				
				ctx.save();
				ctx.translate(px, py);
				ctx.rotate(o.rotation);
				ctx.scale(o.scale, o.scale);
				ctx.fillStyle = g;
				ctx.beginPath();
				ctx.arc(0, 0, r, 0, Math.PI * 2);
				ctx.fill();
				ctx.restore();
			}
			raf = requestAnimationFrame(step);
		}
		raf = requestAnimationFrame(step);
		return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
	}, []);

	return (
		<canvas ref={canvasRef} className="pointer-events-none fixed inset-0" style={{ opacity: 0.4, zIndex: -1 }} />
	);
}
