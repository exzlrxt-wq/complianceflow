import { useEffect, useRef } from 'react';

export default function BackgroundRays() {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let raf = 0;
		const DPR = Math.min(2, window.devicePixelRatio || 1);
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

		const NUM_RAYS = 8;
		type Ray = { baseX: number; speed: number; width: number; alpha: number; tilt: number; offsetY: number; hue: number; colorShift: number };
		const rays: Ray[] = Array.from({ length: NUM_RAYS }).map(() => ({
			baseX: Math.random(),
			speed: 0.005 + Math.random() * 0.025,
			width: 120 + Math.random() * 200,
			alpha: 0.03 + Math.random() * 0.05,
			tilt: -15 + Math.random() * 30,
			offsetY: -0.2 + Math.random() * 0.4,
			hue: Math.random() * 360,
			colorShift: 0.2 + Math.random() * 0.8,
		}));

		function drawRay(ray: Ray, t: number, w: number, h: number) {
			const x = ((ray.baseX + t * ray.speed) % 1) * w;
			const y = (0.3 + Math.sin((t + ray.baseX) * 0.4) * 0.25 + ray.offsetY) * h;
			const currentHue = (ray.hue + t * ray.colorShift * 10) % 360;
			const intensity = 0.8 + 0.2 * Math.sin(t * ray.colorShift + ray.baseX * 10);
			
			ctx.save();
			ctx.translate(x, y);
			ctx.rotate(((-35 + ray.tilt) * Math.PI) / 180);
			const grad = ctx.createLinearGradient(-ray.width, 0, ray.width, 0);
			grad.addColorStop(0, `hsla(${currentHue}, 70%, 60%, 0)`);
			grad.addColorStop(0.3, `hsla(${currentHue}, 80%, 65%, ${ray.alpha * intensity * 0.6})`);
			grad.addColorStop(0.5, `hsla(${(currentHue + 30) % 360}, 85%, 70%, ${ray.alpha * intensity})`);
			grad.addColorStop(0.7, `hsla(${(currentHue + 60) % 360}, 80%, 65%, ${ray.alpha * intensity * 0.6})`);
			grad.addColorStop(1, `hsla(${(currentHue + 90) % 360}, 70%, 60%, 0)`);
			ctx.fillStyle = grad;
			ctx.globalCompositeOperation = 'lighter';
			ctx.fillRect(-ray.width, -h, ray.width * 2, h * 2);
			ctx.restore();
		}

		function step(ts: number) {
			const t = ts * 0.001;
			const { innerWidth: w, innerHeight: h } = window;
			ctx.clearRect(0, 0, w, h);
			for (const ray of rays) drawRay(ray, t, w, h);
			raf = requestAnimationFrame(step);
		}
		raf = requestAnimationFrame(step);
		return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
	}, []);

	return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0" style={{ opacity: 0.15, zIndex: -2 }} />;
}
