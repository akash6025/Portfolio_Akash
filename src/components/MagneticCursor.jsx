import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';

export default function MagneticCursor() {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState([]);
  const trailCanvasRef = useRef(null);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 320, damping: 28, mass: 0.35 });
  const ringY = useSpring(dotY, { stiffness: 320, damping: 28, mass: 0.35 });

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!hasFinePointer) return;

    const canvas = trailCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    const particles = [];
    let lastPos = { x: -100, y: -100 };
    let rafId;

    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      setVisible(true);

      // Spawn subtle Aurora micro-trail when moving quickly
      if (!prefersReduced) {
        const dist = Math.hypot(e.clientX - lastPos.x, e.clientY - lastPos.y);
        if (dist > 7) {
          particles.push({
            x: e.clientX,
            y: e.clientY,
            life: 1,
            size: 1.5 + Math.random() * 2,
            cyan: particles.length % 2 === 0,
          });
          if (particles.length > 26) particles.shift();
          lastPos = { x: e.clientX, y: e.clientY };
        }
      }

      const target = e.target;
      const labelled = target?.closest?.('[data-cursor]');
      if (labelled) {
        setLabel(labelled.getAttribute('data-cursor') || '');
        setActive(true);
        return;
      }

      const clickable = target?.closest?.('a, button, input, textarea');
      if (clickable) {
        setLabel('');
        setActive(true);
        return;
      }

      setLabel('');
      setActive(false);
    };

    const onDown = (e) => {
      setPressed(true);
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
    };

    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    const renderTrail = () => {
      if (ctx && canvas) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life -= 0.045;
          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fillStyle = p.cyan
            ? `rgba(34, 211, 238, ${p.life * 0.55})`
            : `rgba(139, 92, 246, ${p.life * 0.55})`;
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(renderTrail);
    };
    if (!prefersReduced) renderTrail();

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [dotX, dotY]);

  const ringSize = label ? 68 : pressed ? 18 : active ? 46 : 26;

  return (
    <div className="hidden lg:block pointer-events-none" aria-hidden="true">
      {/* Subtle Aurora particle trail */}
      <canvas
        ref={trailCanvasRef}
        className="fixed inset-0 z-[88] w-full h-full pointer-events-none"
      />

      {/* Click Ripple Bursts */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ scale: 0.25, opacity: 0.85 }}
            animate={{ scale: 2.6, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: r.x,
              top: r.y,
              translateX: '-50%',
              translateY: '-50%',
              borderColor: 'rgb(var(--accent-2))',
            }}
            className="fixed z-[89] h-8 w-8 rounded-full border-2 pointer-events-none shadow-[0_0_20px_rgba(34,211,238,0.5)]"
          />
        ))}
      </AnimatePresence>

      {visible && (
        <>
          {/* Exact-Position Glowing Core Dot */}
          <motion.div
            style={{
              x: dotX,
              y: dotY,
              translateX: '-50%',
              translateY: '-50%',
            }}
            animate={{ scale: label ? 0 : pressed ? 1.5 : 1 }}
            transition={{ duration: 0.14 }}
            className="fixed top-0 left-0 z-[92] h-2 w-2 rounded-full bg-signal-2 shadow-[0_0_12px_rgba(34,211,238,0.95)] pointer-events-none"
          />

          {/* Smooth Spring-Trailing Outer Ring / Action Pill */}
          <motion.div
            style={{
              x: ringX,
              y: ringY,
              translateX: '-50%',
              translateY: '-50%',
            }}
            animate={{ width: ringSize, height: ringSize }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="fixed top-0 left-0 z-[91] flex items-center justify-center rounded-full pointer-events-none"
          >
            <div
              className={`w-full h-full rounded-full flex items-center justify-center transition-all duration-200 ${
                label
                  ? 'bg-chalk text-void border border-chalk shadow-[0_0_26px_rgba(34,211,238,0.55)]'
                  : active
                  ? 'border border-signal-2 bg-signal/15 shadow-[0_0_20px_rgba(139,92,246,0.35)]'
                  : 'border border-signal/70 bg-transparent'
              }`}
            >
              {label && (
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em]">
                  {label}
                </span>
              )}
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
}
