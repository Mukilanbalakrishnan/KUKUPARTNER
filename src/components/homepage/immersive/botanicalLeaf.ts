import * as THREE from 'three';

const LEAF_SIZE = 512;

let leafTextureCache: {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} | null = null;

/**
 * Generates realistic botanical color + bump CanvasTextures for 3D leaves.
 *
 * Shared, single-instance foreground foliage for the service journey. The
 * same technique is already used by the existing hero (Hero3DScene). These
 * are procedural leaf textures — they are never presented as photography.
 */
export function createLeafTextures(): {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  if (leafTextureCache) return leafTextureCache;

  const size = LEAF_SIZE;

  const cCanvas = document.createElement('canvas');
  cCanvas.width = size;
  cCanvas.height = size;
  const ctx = cCanvas.getContext('2d')!;

  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  ctx.clearRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  const traceLeafShape = (target: CanvasRenderingContext2D) => {
    target.beginPath();
    target.moveTo(size * 0.5, size * 0.94);
    target.lineTo(size * 0.492, size * 0.84);
    target.bezierCurveTo(
      size * 0.25,
      size * 0.72,
      size * 0.22,
      size * 0.36,
      size * 0.5,
      size * 0.06
    );
    target.bezierCurveTo(
      size * 0.78,
      size * 0.36,
      size * 0.75,
      size * 0.72,
      size * 0.508,
      size * 0.84
    );
    target.lineTo(size * 0.5, size * 0.94);
    target.closePath();
  };

  ctx.save();
  traceLeafShape(ctx);
  ctx.clip();

  const grad = ctx.createLinearGradient(
    size * 0.25,
    size * 0.1,
    size * 0.75,
    size * 0.88
  );
  grad.addColorStop(0, '#5B8E4A');
  grad.addColorStop(0.35, '#336536');
  grad.addColorStop(0.75, '#1D472A');
  grad.addColorStop(1, '#12301C');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const rimGrad = ctx.createRadialGradient(
    size * 0.5,
    size * 0.48,
    size * 0.1,
    size * 0.5,
    size * 0.48,
    size * 0.38
  );
  rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
  rimGrad.addColorStop(1, 'rgba(214, 198, 112, 0.24)');
  ctx.fillStyle = rimGrad;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 180; i++) {
    const rx = size * (0.25 + ((i * 73) % 50) / 100);
    const ry = size * (0.1 + ((i * 137) % 75) / 100);
    ctx.fillStyle =
      i % 2 === 0 ? 'rgba(130, 175, 95, 0.08)' : 'rgba(12, 34, 20, 0.09)';
    ctx.beginPath();
    ctx.arc(rx, ry, 2 + (i % 5), 0, Math.PI * 2);
    ctx.fill();
  }

  const drawVeins = (
    target: CanvasRenderingContext2D,
    color: string,
    bumpMode: boolean
  ) => {
    target.strokeStyle = color;
    target.lineCap = 'round';
    target.lineWidth = bumpMode ? 5 : 3.2;
    target.beginPath();
    target.moveTo(size * 0.5, size * 0.94);
    target.quadraticCurveTo(size * 0.495, size * 0.5, size * 0.5, size * 0.08);
    target.stroke();

    const pairs = 9;
    for (let i = 1; i <= pairs; i++) {
      const t = i / (pairs + 1);
      const yBase = size * (0.82 - t * 0.66);
      const span = Math.sin(t * Math.PI) * size * 0.22;
      target.lineWidth = bumpMode ? 2.4 - t * 0.8 : 1.6 - t * 0.5;

      target.beginPath();
      target.moveTo(size * 0.5, yBase);
      target.quadraticCurveTo(
        size * 0.5 - span * 0.55,
        yBase - size * 0.03,
        size * 0.5 - span,
        yBase - size * 0.09
      );
      target.stroke();

      target.beginPath();
      target.moveTo(size * 0.5, yBase - size * 0.015);
      target.quadraticCurveTo(
        size * 0.5 + span * 0.55,
        yBase - size * 0.045,
        size * 0.5 + span,
        yBase - size * 0.105
      );
      target.stroke();
    }
  };

  drawVeins(ctx, 'rgba(205, 224, 168, 0.45)', false);
  ctx.restore();

  bCtx.save();
  traceLeafShape(bCtx);
  bCtx.clip();
  drawVeins(bCtx, '#d8d8d8', true);
  bCtx.restore();

  const colorMap = new THREE.CanvasTexture(cCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bCanvas);
  bumpMap.anisotropy = 4;

  leafTextureCache = { colorMap, bumpMap };
  return leafTextureCache;
}
