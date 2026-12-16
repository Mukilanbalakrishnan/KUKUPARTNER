import { useEffect, useRef, type MutableRefObject } from 'react';

export interface HeroSceneFrame {
  src: string;
  focalX?: number;
  focalY?: number;
}

interface CinematicHeroCanvasProps {
  scenes: HeroSceneFrame[];
  progressRef: MutableRefObject<number>;
}

/**
 * Renders a 60fps damped-inertia cinematic camera fly-through across layered
 * landscape scenes, with continuous forward zoom, radial mist-parting reveals,
 * and drifting golden morning light shafts.
 */
export function CinematicHeroCanvas({ scenes, progressRef }: CinematicHeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let rafId = 0;
    let isDisposed = false;
    let smoothedProgress = progressRef.current;

    const loadedImages: (HTMLImageElement | null)[] = scenes.map(() => null);

    scenes.forEach((scene, index) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = scene.src;
      img.onload = () => {
        if (!isDisposed) {
          loadedImages[index] = img;
        }
      };
    });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
    };

    resize();
    window.addEventListener('resize', resize);

    const drawCoverImage = (
      img: HTMLImageElement,
      zoom: number,
      panY: number,
      alpha: number,
      cw: number,
      ch: number
    ) => {
      if (alpha <= 0.002 || !img.naturalWidth || !img.naturalHeight) return;

      ctx.save();
      ctx.globalAlpha = alpha;

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = cw / ch;

      let drawW = cw;
      let drawH = ch;
      if (canvasAspect > imgAspect) {
        drawW = cw * zoom;
        drawH = (cw / imgAspect) * zoom;
      } else {
        drawH = ch * zoom;
        drawW = ch * imgAspect * zoom;
      }

      const dx = (cw - drawW) * 0.5;
      const dy = (ch - drawH) * 0.45 + panY * ch;

      ctx.drawImage(img, dx, dy, drawW, drawH);
      ctx.restore();
    };

    let isVisible = true;
    const render = (timeMs: number) => {
      if (isDisposed) return;
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      // Damped inertia for silky-smooth frame scrubbing regardless of wheel step size
      const target = progressRef.current;
      smoothedProgress += (target - smoothedProgress) * 0.095;
      const p = Math.max(0, Math.min(1, smoothedProgress));

      const cw = canvas.width;
      const ch = canvas.height;

      ctx.fillStyle = '#0a1c14';
      ctx.fillRect(0, 0, cw, ch);

      // 5 continuous camera chapters mapped across 0..1 scroll progress:
      // 0.00-0.22: Forest Sunrise (scenes[0])
      // 0.22-0.46: Farm Village (scenes[1])
      // 0.46-0.70: Farm Stay (scenes[2])
      // 0.70-0.88: Workshop & Learning (scenes[3])
      // 0.88-1.00: Return to Forest Sunrise (scenes[0])
      const chapters = [
        { imgIdx: 0, start: 0.0, end: 0.24 },
        { imgIdx: 1, start: 0.18, end: 0.48 },
        { imgIdx: 2, start: 0.42, end: 0.72 },
        { imgIdx: 3, start: 0.66, end: 0.88 },
        { imgIdx: 0, start: 0.80, end: 1.05 },
      ];

      chapters.forEach((chap, idx) => {
        const img = loadedImages[chap.imgIdx];
        if (!img) return;

        const span = chap.end - chap.start;
        const local = (p - chap.start) / span;

        if (local < -0.05 || local > 1.05) return;

        const clamped = Math.max(0, Math.min(1, local));

        // Fade in during first 25% of chapter, fade out during last 22% (except first start & final end)
        let alpha = 1;
        if (idx > 0 && clamped < 0.26) {
          alpha = clamped / 0.26;
        } else if (idx < chapters.length - 1 && clamped > 0.76) {
          alpha = Math.max(0, 1 - (clamped - 0.76) / 0.24);
        }

        // Smoothstep easing for cinema-grade transitions
        alpha = alpha * alpha * (3 - 2 * alpha);

        // Continuous forward camera zoom through every scene
        const zoom = 1.0 + clamped * 0.24;
        const panY = (clamped - 0.5) * -0.04;

        drawCoverImage(img, zoom, panY, alpha, cw, ch);
      });

      // Subtle drifting morning mist & warm sunlight bloom
      const mistDrift = Math.sin(timeMs * 0.0004) * 0.04;
      const grad = ctx.createRadialGradient(
        cw * (0.72 + mistDrift),
        ch * 0.24,
        cw * 0.04,
        cw * 0.65,
        ch * 0.3,
        cw * 0.65
      );
      grad.addColorStop(0, 'rgba(255, 224, 158, 0.14)');
      grad.addColorStop(0.5, 'rgba(246, 243, 233, 0.04)');
      grad.addColorStop(1, 'rgba(10, 28, 20, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);

      rafId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (!isDisposed && isVisible && !document.hidden && rafId === 0) {
        rafId = requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const handleVisibility = () => {
      if (!document.hidden && isVisible) startLoop();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    startLoop();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('resize', resize);
    };
  }, [scenes, progressRef]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
      }}
      aria-hidden="true"
    />
  );
}
