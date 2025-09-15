import { useEffect, useRef } from 'react';

export default function BackgroundHues() {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let raf = 0;
		const DPR = Math.min(2, window.devicePixelRatio || 1);
		let scrollY = 0;
		function onScroll() { scrollY = window.scrollY || 0; }
		window.addEventListener('scroll', onScroll, { passive: true });

		type Blob = { x: number; y: number; r: number; baseHue: number; speed: number; edgeBiasX: number; edgeBiasY: number; drift: number; z: number; vz: number; rotation: number; rotationSpeed: number; };
	const blobs: Blob[] = Array.from({ length: 6 }).map(() => ({
		x: Math.random(),
		y: Math.random(),
		r: 150 + Math.random() * 250,
		baseHue: Math.random() * 360, // Full color spectrum
		speed: 0.003 + Math.random() * 0.015,
		edgeBiasX: Math.random() < 0.5 ? -0.4 : 0.4,
		edgeBiasY: Math.random() < 0.5 ? -0.4 : 0.4,
		drift: Math.random() * 6,
		z: Math.random() * 0.3 + 0.1,
		vz: (Math.random() - 0.5) * 0.0001,
		rotation: Math.random() * Math.PI * 2,
		rotationSpeed: (Math.random() - 0.5) * 0.001,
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
			const scrollFactorX = (scrollY % h) / h;
			const scrollFactorY = ((scrollY * 0.5) % h) / h;
			
			// Sort blobs by z-depth for proper 3D rendering
			const sortedBlobs = [...blobs].sort((a, b) => a.z - b.z);
			
			for (const b of sortedBlobs) {
				// Update 3D position
				b.z += b.vz;
				b.rotation += b.rotationSpeed;
				
				// Wrap z-depth
				if (b.z < 0.05) b.z = 0.35;
				if (b.z > 0.35) b.z = 0.05;
				
				const fx = 0.5 + b.edgeBiasX * 0.4 * Math.sin(t * b.speed + b.drift) + (scrollFactorX - 0.5) * 0.12;
				const fy = 0.5 + b.edgeBiasY * 0.4 * Math.cos(t * b.speed * 0.85 + b.drift) + (scrollFactorY - 0.5) * 0.12;
				const px = (b.x * 0.3 + fx * 0.7) * w;
				const py = (b.y * 0.3 + fy * 0.7) * h;
				
				// 3D depth scaling
				const depthScale = 0.6 + b.z * 0.4;
				const r = b.r * depthScale * (0.8 + 0.2 * Math.sin(t * b.speed + b.drift));
				
				const hueShift = (b.baseHue + (Math.sin(t * 0.3 + b.drift) * 60) + (scrollY * 0.02) + b.rotation * 10) % 360;
				const depthFade = b.z * 0.8 + 0.2;
				
				const grad = ctx.createRadialGradient(px, py, 0, px, py, r);
				// More subtle and 3D-aware stops
				grad.addColorStop(0, `hsla(${hueShift}, 65%, 55%, ${0.06 * depthFade})`);
				grad.addColorStop(0.3, `hsla(${hueShift}, 70%, 50%, ${0.04 * depthFade})`);
				grad.addColorStop(0.6, `hsla(${(hueShift + 40) % 360}, 60%, 45%, ${0.03 * depthFade})`);
				grad.addColorStop(0.8, `hsla(${(hueShift + 80) % 360}, 55%, 40%, ${0.02 * depthFade})`);
				grad.addColorStop(1, `hsla(${(hueShift + 120) % 360}, 50%, 35%, ${0.01 * depthFade})`);
				
				ctx.save();
				ctx.translate(px, py);
				ctx.rotate(b.rotation * 0.1);
				ctx.fillStyle = grad;
				ctx.beginPath();
				ctx.arc(0, 0, r, 0, Math.PI * 2);
				ctx.fill();
				ctx.restore();
			}
			raf = requestAnimationFrame(step);
		}
		raf = requestAnimationFrame(step);
		return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('scroll', onScroll); };
	}, []);

	return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0" style={{ opacity: 0.2, zIndex: -3 }} />;
}
