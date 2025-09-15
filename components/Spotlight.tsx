import { useEffect, useRef } from 'react';

export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onMove(e: MouseEvent) {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
    }
    const el = ref.current;
    el?.addEventListener('mousemove', onMove);
    return () => el?.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0" style={{
      background: 'radial-gradient(200px 200px at var(--mx) var(--my), color-mix(in oklab, var(--color-accent) 20%, transparent), transparent 60%)',
      mixBlendMode: 'screen',
      opacity: 0.35,
    }} />
  );
}
