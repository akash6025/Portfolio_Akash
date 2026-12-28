import { useEffect, useRef } from 'react';

export default function AmbientBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const pointer = { x: -1000, y: -1000 };
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointer = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const count = Math.min(58, Math.floor((width * height) / 26000));
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      r: 1.1 + Math.random() * 1.4,
      accent: Math.random() < 0.25,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');
      const accentRaw = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent-rgb')
        .trim();
      const [ar, ag, ab] = accentRaw
        ? accentRaw.split(',').map((n) => parseInt(n.trim(), 10))
        : [255, 107, 74];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        // Subtle pointer repulsion/attraction line
        const pdx = pointer.x - n.x;
        const pdy = pointer.y - n.y;
        const pdist = Math.hypot(pdx, pdy);
        if (pdist < 165) {
          const alpha = (1 - pdist / 165) * (isDark ? 0.35 : 0.22);
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        // Connect close neighbor nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 125) {
            const alpha = (1 - dist / 125) * (isDark ? 0.14 : 0.08);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = isDark
              ? `rgba(246, 247, 250, ${alpha})`
              : `rgba(15, 16, 21, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.accent
          ? `rgba(${ar}, ${ag}, ${ab}, ${isDark ? 0.72 : 0.45})`
          : isDark
          ? 'rgba(246, 247, 250, 0.32)'
          : 'rgba(15, 16, 21, 0.22)';
        ctx.fill();
      }

      if (!prefersReduced) rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Animated Ambient Aurora Blobs */}
      <div
        className="absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full blur-[120px] opacity-[0.22] dark:opacity-[0.26] animate-aurora-1"
        style={{ backgroundColor: 'rgb(var(--accent))' }}
      />
      <div
        className="absolute top-[28%] -right-40 h-[520px] w-[520px] rounded-full blur-[130px] opacity-[0.14] dark:opacity-[0.18] animate-aurora-2"
        style={{ backgroundColor: 'rgb(var(--accent-2))' }}
      />
      <div
        className="absolute -bottom-48 left-[28%] h-[480px] w-[480px] rounded-full blur-[130px] opacity-[0.12] dark:opacity-[0.15] animate-aurora-3"
        style={{ backgroundColor: 'rgb(var(--accent))' }}
      />

      {/* Interactive Constellation Field */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Ultra-fine film grain */}
      <div className="grain-overlay absolute inset-0" />
    </div>
  );
}
