import { useEffect, useRef } from 'react';

interface PulseBeam {
  axis: 'h' | 'v';
  index: number;
  progress: number;
  speed: number;
  length: number;
  direction: 1 | -1;
}

/**
 * Full-viewport animated dark architectural grid background.
 * Renders smoothly oscillating horizontal/vertical lines, counter-drifting
 * depth mesh lines, and subtle gold light pulses across all pages.
 */
export function KineticGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const pointer = { x: width * 0.5, y: height * 0.4, tx: width * 0.5, ty: height * 0.4 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
    };

    const beams: PulseBeam[] = Array.from({ length: 10 }, (_, idx) => ({
      axis: idx % 2 === 0 ? 'h' : 'v',
      index: idx * 2 + 1,
      progress: (idx * 0.17) % 1,
      speed: 0.08 + (idx % 4) * 0.035,
      length: 140 + (idx % 3) * 70,
      direction: idx % 3 === 0 ? -1 : 1,
    }));

    let animationId = 0;
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;

      // Smooth pointer interpolation
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Subtle ambient radial glow anchored top-right and gently breathing
      const glowShiftX = Math.sin(elapsed * 0.35) * 60;
      const glowShiftY = Math.cos(elapsed * 0.28) * 40;
      const ambientGrad = ctx.createRadialGradient(
        width * 0.78 + glowShiftX,
        height * 0.18 + glowShiftY,
        20,
        width * 0.78 + glowShiftX,
        height * 0.18 + glowShiftY,
        Math.max(width, height) * 0.65
      );
      ambientGrad.addColorStop(0, 'rgba(217, 167, 74, 0.085)');
      ambientGrad.addColorStop(0.45, 'rgba(217, 167, 74, 0.025)');
      ambientGrad.addColorStop(1, 'rgba(6, 6, 8, 0)');
      ctx.fillStyle = ambientGrad;
      ctx.fillRect(0, 0, width, height);

      // Layer 1: Secondary counter-drifting subtle grid (depth parallax)
      const backSpacing = width < 768 ? 84 : 116;
      const backOffsetX = Math.sin(elapsed * 0.42) * 32 - (pointer.x / width - 0.5) * 18;
      const backOffsetY = Math.cos(elapsed * 0.34) * 24 - (pointer.y / height - 0.5) * 14;

      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.028)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = (backOffsetX % backSpacing) - backSpacing; x <= width + backSpacing; x += backSpacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = (backOffsetY % backSpacing) - backSpacing; y <= height + backSpacing; y += backSpacing) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
      ctx.restore();

      // Layer 2: Primary floating grid with smooth to-and-fro harmonic drift and organic line sway
      const spacing = width < 768 ? 56 : 74;
      const driftX = Math.sin(elapsed * 0.58) * 46 + (pointer.x / width - 0.5) * 26;
      const driftY = Math.cos(elapsed * 0.46) * 34 + (pointer.y / height - 0.5) * 20;

      const startX = (driftX % spacing) - spacing;
      const startY = (driftY % spacing) - spacing;

      // Vertical floating lines
      ctx.save();
      ctx.lineWidth = 1;
      let colIdx = 0;
      for (let baseX = startX; baseX <= width + spacing; baseX += spacing) {
        const waveAmp = 7 * Math.sin(elapsed * 0.7 + colIdx * 0.55);
        const isAccentLine = colIdx % 4 === 0;
        ctx.strokeStyle = isAccentLine
          ? 'rgba(217, 167, 74, 0.10)'
          : 'rgba(245, 244, 240, 0.048)';

        ctx.beginPath();
        ctx.moveTo(baseX + waveAmp, 0);
        ctx.bezierCurveTo(
          baseX - waveAmp * 1.4,
          height * 0.33,
          baseX + waveAmp * 1.4,
          height * 0.66,
          baseX - waveAmp,
          height
        );
        ctx.stroke();
        colIdx += 1;
      }

      // Horizontal floating lines
      let rowIdx = 0;
      for (let baseY = startY; baseY <= height + spacing; baseY += spacing) {
        const waveAmp = 6 * Math.cos(elapsed * 0.65 + rowIdx * 0.5);
        const isAccentLine = rowIdx % 4 === 0;
        ctx.strokeStyle = isAccentLine
          ? 'rgba(217, 167, 74, 0.095)'
          : 'rgba(245, 244, 240, 0.045)';

        ctx.beginPath();
        ctx.moveTo(0, baseY + waveAmp);
        ctx.bezierCurveTo(
          width * 0.33,
          baseY - waveAmp * 1.3,
          width * 0.66,
          baseY + waveAmp * 1.3,
          width,
          baseY - waveAmp
        );
        ctx.stroke();
        rowIdx += 1;
      }
      ctx.restore();

      // Layer 3: Subtle floating diagonal architectural hairlines drifting to and fro
      ctx.save();
      ctx.strokeStyle = 'rgba(217, 167, 74, 0.042)';
      ctx.lineWidth = 1;
      const diagGap = 240;
      const diagShift = Math.sin(elapsed * 0.38) * 90;
      ctx.beginPath();
      for (let offset = -height - diagGap; offset < width + height; offset += diagGap) {
        ctx.moveTo(offset + diagShift, 0);
        ctx.lineTo(offset + diagShift - height * 0.55, height);
      }
      ctx.stroke();
      ctx.restore();

      // Layer 4: Luminous gold hairline pulses gliding smoothly along the drifting grid
      if (!prefersReducedMotion) {
        const cols = Math.max(1, Math.ceil(width / spacing));
        const rows = Math.max(1, Math.ceil(height / spacing));

        beams.forEach((beam) => {
          beam.progress += beam.speed * 0.016 * beam.direction;
          if (beam.progress > 1.2) beam.progress = -0.2;
          if (beam.progress < -0.2) beam.progress = 1.2;

          if (beam.axis === 'h') {
            const r = beam.index % rows;
            const y = startY + (r + 1) * spacing;
            const xHead = beam.progress * (width + beam.length * 2) - beam.length;
            const xTail = xHead - beam.length * beam.direction;

            const grad = ctx.createLinearGradient(xTail, y, xHead, y);
            grad.addColorStop(0, 'rgba(217, 167, 74, 0)');
            grad.addColorStop(0.75, 'rgba(217, 167, 74, 0.22)');
            grad.addColorStop(1, 'rgba(236, 194, 110, 0.45)');

            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(xTail, y);
            ctx.lineTo(xHead, y);
            ctx.stroke();
          } else {
            const c = beam.index % cols;
            const x = startX + (c + 1) * spacing;
            const yHead = beam.progress * (height + beam.length * 2) - beam.length;
            const yTail = yHead - beam.length * beam.direction;

            const grad = ctx.createLinearGradient(x, yTail, x, yHead);
            grad.addColorStop(0, 'rgba(217, 167, 74, 0)');
            grad.addColorStop(0.75, 'rgba(217, 167, 74, 0.2)');
            grad.addColorStop(1, 'rgba(236, 194, 110, 0.42)');

            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(x, yTail);
            ctx.lineTo(x, yHead);
            ctx.stroke();
          }
        });
      }

      // Layer 5: Subtle intersection highlights near pointer
      ctx.save();
      for (let x = startX; x <= width + spacing; x += spacing) {
        for (let y = startY; y <= height + spacing; y += spacing) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180) {
            const alpha = (1 - dist / 180) * 0.35;
            ctx.fillStyle = `rgba(236, 194, 110, ${alpha.toFixed(3)})`;
            ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
          }
        }
      }
      ctx.restore();

      if (!prefersReducedMotion && !document.hidden) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      window.cancelAnimationFrame(animationId);
      animationId = window.requestAnimationFrame(drawFrame);
    };

    const handleVisibilityChange = () => {
      window.cancelAnimationFrame(animationId);
      if (!document.hidden && !prefersReducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    animationId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
