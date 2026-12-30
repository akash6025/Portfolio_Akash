import { useEffect, useRef } from 'react';

function mixRgb(a, b, t) {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

export default function Scene3D({ mode = 'stack', compact = false, className = '' }) {
  const canvasRef = useRef(null);
  const modeRef = useRef(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId;
    let width = 0;
    let height = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 1.1;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 0.9;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    // Aurora palette
    const VIOLET = [139, 92, 246];
    const CYAN = [34, 211, 238];
    const WHITE = [245, 248, 255];

    // ---------- 1. 3D NEURAL NETWORK ----------
    const layerCounts = compact ? [3, 4, 3, 2] : [4, 6, 6, 3];
    const neuralNodes = [];
    const neuralEdges = [];
    const layerX = [-0.92, -0.32, 0.32, 0.92];

    layerCounts.forEach((count, lIdx) => {
      const layerIndices = [];
      for (let i = 0; i < count; i++) {
        const y = count === 1 ? 0 : ((i / (count - 1)) - 0.5) * (compact ? 1.1 : 1.35);
        const z = Math.sin(i * 1.7 + lIdx * 1.2) * 0.32;
        const idx = neuralNodes.length;
        neuralNodes.push({
          x: layerX[lIdx],
          y,
          z,
          layer: lIdx,
          phase: Math.random() * Math.PI * 2,
        });
        layerIndices.push(idx);
      }
      if (lIdx > 0) {
        const prevStart = neuralNodes.findIndex((n) => n.layer === lIdx - 1);
        const prevCount = layerCounts[lIdx - 1];
        for (let p = prevStart; p < prevStart + prevCount; p++) {
          for (const cur of layerIndices) {
            // Sparse-clean synapse connectivity for crisp readability
            if ((p + cur) % 2 === 0 || lIdx === layerCounts.length - 1) {
              neuralEdges.push({
                from: p,
                to: cur,
                speed: 0.35 + ((p * 7 + cur * 3) % 10) * 0.05,
                offset: ((p * 11 + cur * 5) % 10) * 0.1,
              });
            }
          }
        }
      }
    });

    // ---------- 2. 3D VECTOR EMBEDDING CLUSTERS ----------
    const clusterCenters = [
      { x: -0.58, y: -0.34, z: 0.28, mix: 0.05, name: 'RAG' },
      { x: 0.56, y: -0.22, z: -0.22, mix: 0.95, name: 'ML' },
      { x: 0.02, y: 0.5, z: 0.18, mix: 0.5, name: 'DATA' },
    ];
    const vectorPoints = [];
    const vectorEdges = [];
    clusterCenters.forEach((c, cIdx) => {
      const perCluster = compact ? 7 : 12;
      const start = vectorPoints.length;
      for (let i = 0; i < perCluster; i++) {
        const a = Math.random() * Math.PI * 2;
        const b = (Math.random() - 0.5) * Math.PI;
        const r = 0.12 + Math.random() * 0.26;
        vectorPoints.push({
          x: c.x + Math.cos(a) * Math.cos(b) * r,
          y: c.y + Math.sin(b) * r,
          z: c.z + Math.sin(a) * Math.cos(b) * r,
          mix: c.mix,
          cluster: cIdx,
        });
      }
      for (let i = start; i < start + perCluster; i++) {
        const next = start + ((i - start + 1) % perCluster);
        vectorEdges.push([i, next]);
        if (i - start < perCluster - 3) vectorEdges.push([i, i + 3]);
      }
    });

    let time = 0;

    const project = (pt, cx, cy, scale, rotY, rotX) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;

      const persp = 3.1 / (3.3 - z2);
      return {
        sx: cx + x1 * scale * persp,
        sy: cy + y2 * scale * persp,
        z: z2,
        persp,
      };
    };

    const drawNeural = (cx, cy, scale, rotY, rotX) => {
      const projected = neuralNodes.map((n) => ({
        ...project(n, cx, cy, scale, rotY, rotX),
        layer: n.layer,
        phase: n.phase,
      }));

      // Edges + animated forward-prop pulses
      for (const e of neuralEdges) {
        const a = projected[e.from];
        const b = projected[e.to];
        const mixT = (a.layer + b.layer) / 6;
        const rgb = mixRgb(VIOLET, CYAN, mixT);
        const depthAlpha = Math.max(0.12, Math.min(0.45, ((a.z + b.z) * 0.5 + 1.2) / 3.2));

        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${depthAlpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Data signal pulse racing across the synapse
        if (!prefersReduced) {
          const p = (time * e.speed + e.offset) % 1;
          const px = a.sx + (b.sx - a.sx) * p;
          const py = a.sy + (b.sy - a.sy) * p;
          ctx.beginPath();
          ctx.arc(px, py, compact ? 1.6 : 2.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${WHITE[0]}, ${WHITE[1]}, ${WHITE[2]}, ${0.88})`;
          ctx.shadowColor = `rgba(${CYAN[0]}, ${CYAN[1]}, ${CYAN[2]}, 0.9)`;
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Nodes sorted back-to-front
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      for (const n of sorted) {
        const rgb = mixRgb(VIOLET, CYAN, n.layer / 3);
        const pulse = 1 + Math.sin(time * 2.4 + n.phase) * 0.14;
        const r = (compact ? 4.2 : 5.8) * n.persp * pulse;

        ctx.beginPath();
        ctx.arc(n.sx, n.sy, r * 1.9, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.18)`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.sx, n.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
        ctx.shadowColor = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.9)`;
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.beginPath();
        ctx.arc(n.sx, n.sy, r * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${WHITE[0]}, ${WHITE[1]}, ${WHITE[2]}, 0.92)`;
        ctx.fill();
      }
    };

    const drawVectorSpace = (cx, cy, scale, rotY, rotX) => {
      // Rotating 3D coordinate axes
      const axes = [
        { from: { x: -0.95, y: 0, z: 0 }, to: { x: 0.95, y: 0, z: 0 }, label: 'X' },
        { from: { x: 0, y: -0.9, z: 0 }, to: { x: 0, y: 0.9, z: 0 }, label: 'Y' },
        { from: { x: 0, y: 0, z: -0.95 }, to: { x: 0, y: 0, z: 0.95 }, label: 'Z' },
      ];
      ctx.lineWidth = 1;
      axes.forEach((ax) => {
        const a = project(ax.from, cx, cy, scale, rotY, rotX);
        const b = project(ax.to, cx, cy, scale, rotY, rotX);
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = 'rgba(210, 220, 255, 0.22)';
        ctx.setLineDash([4, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
        if (!compact) {
          ctx.font = '500 10px "JetBrains Mono", monospace';
          ctx.fillStyle = 'rgba(206, 214, 236, 0.72)';
          ctx.fillText(ax.label, b.sx + 6, b.sy + 3);
        }
      });

      const projected = vectorPoints.map((pt) => ({
        ...project(pt, cx, cy, scale, rotY, rotX),
        mix: pt.mix,
      }));

      vectorEdges.forEach(([i, j]) => {
        const a = projected[i];
        const b = projected[j];
        const rgb = mixRgb(VIOLET, CYAN, a.mix);
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.26)`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      });

      // Cluster centroid labels
      if (!compact) {
        clusterCenters.forEach((c) => {
          const p = project(c, cx, cy, scale, rotY, rotX);
          const rgb = mixRgb(VIOLET, CYAN, c.mix);
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 18, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.35)`;
          ctx.stroke();
          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.fillStyle = `rgb(${WHITE[0]}, ${WHITE[1]}, ${WHITE[2]})`;
          ctx.textAlign = 'center';
          ctx.fillText(c.name, p.sx, p.sy - 24);
        });
        ctx.textAlign = 'start';
      }

      projected
        .sort((a, b) => a.z - b.z)
        .forEach((p) => {
          const rgb = mixRgb(VIOLET, CYAN, p.mix);
          const r = (compact ? 2.8 : 3.8) * p.persp;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
          ctx.shadowColor = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.85)`;
          ctx.shadowBlur = 9;
          ctx.fill();
          ctx.shadowBlur = 0;
        });
    };

    const drawSystemStack = (cx, cy, scale, rotY, rotX) => {
      const layers = [
        { y: -0.68, label: 'AI / RAG', mix: 1 },
        { y: -0.22, label: 'API / WS', mix: 0.68 },
        { y: 0.24, label: 'REACT UI', mix: 0.34 },
        { y: 0.7, label: 'POSTGRES', mix: 0 },
      ];
      const s = 0.66;
      const verticalCorners = [];

      layers.forEach((layer, idx) => {
        const floatY = layer.y + Math.sin(time * 1.5 + idx * 0.7) * 0.035;
        const corners = [
          { x: -s, y: floatY, z: -s },
          { x: s, y: floatY, z: -s },
          { x: s, y: floatY, z: s },
          { x: -s, y: floatY, z: s },
        ].map((c) => project(c, cx, cy, scale, rotY, rotX));

        verticalCorners.push(corners);
        const rgb = mixRgb(VIOLET, CYAN, layer.mix);

        ctx.beginPath();
        ctx.moveTo(corners[0].sx, corners[0].sy);
        for (let k = 1; k < 4; k++) ctx.lineTo(corners[k].sx, corners[k].sy);
        ctx.closePath();
        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.14)`;
        ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.78)`;
        ctx.lineWidth = 1.4;
        ctx.fill();
        ctx.stroke();

        // Layer label
        const center = project({ x: 0, y: floatY, z: 0 }, cx, cy, scale, rotY, rotX);
        ctx.font = `600 ${compact ? 9 : 11}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(250, 251, 255, 0.94)';
        ctx.fillText(layer.label, center.sx, center.sy + 4);
      });
      ctx.textAlign = 'start';

      // Vertical data-pipe beams connecting corners
      for (let c = 0; c < 4; c++) {
        const top = verticalCorners[0][c];
        const bot = verticalCorners[verticalCorners.length - 1][c];
        ctx.beginPath();
        ctx.moveTo(top.sx, top.sy);
        ctx.lineTo(bot.sx, bot.sy);
        ctx.strokeStyle = 'rgba(206, 214, 236, 0.22)';
        ctx.setLineDash([3, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        if (!prefersReduced) {
          const p = (time * 0.45 + c * 0.25) % 1;
          const px = top.sx + (bot.sx - top.sx) * p;
          const py = top.sy + (bot.sy - top.sy) * p;
          ctx.beginPath();
          ctx.arc(px, py, 2.4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(245, 248, 255, 0.95)';
          ctx.shadowColor = 'rgba(34, 211, 238, 0.9)';
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
    };

    const draw = () => {
      if (!prefersReduced) time += 0.012;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width, height) * (compact ? 0.42 : 0.37);

      // Soft inner Aurora glow
      const glow = ctx.createRadialGradient(cx, cy, scale * 0.05, cx, cy, scale * 1.4);
      glow.addColorStop(0, 'rgba(139, 92, 246, 0.22)');
      glow.addColorStop(0.5, 'rgba(34, 211, 238, 0.08)');
      glow.addColorStop(1, 'rgba(6, 7, 13, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const rotY = Math.sin(time * 0.42) * 0.55 + pointer.x * 0.95;
      const rotX = 0.24 + Math.cos(time * 0.3) * 0.14 + pointer.y * 0.65;

      const activeMode = modeRef.current;
      if (activeMode === 'vector') {
        drawVectorSpace(cx, cy, scale, time * 0.35 + pointer.x * 0.9, rotX + 0.12);
      } else {
        drawSystemStack(cx, cy, scale, time * 0.3 + pointer.x * 0.9, 0.46 + pointer.y * 0.35);
      }

      if (!prefersReduced) rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [compact]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
