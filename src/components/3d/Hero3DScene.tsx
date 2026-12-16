import { Float, Sparkles } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/** Generates realistic botanical color + bump CanvasTextures for 3D leaves. */
function createBotanicalLeafTextures(): {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;

  // Color + Alpha Canvas
  const cCanvas = document.createElement('canvas');
  cCanvas.width = size;
  cCanvas.height = size;
  const ctx = cCanvas.getContext('2d')!;

  // Bump Canvas
  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  ctx.clearRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  const traceLeafShape = (target: CanvasRenderingContext2D) => {
    target.beginPath();
    // Stem base
    target.moveTo(size * 0.5, size * 0.94);
    target.lineTo(size * 0.492, size * 0.84);
    // Left organic undulating margin
    target.bezierCurveTo(
      size * 0.25,
      size * 0.72,
      size * 0.22,
      size * 0.36,
      size * 0.5,
      size * 0.06
    );
    // Right organic margin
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

  // Fill leaf body with rich natural chlorophyll gradient
  ctx.save();
  traceLeafShape(ctx);
  ctx.clip();

  const grad = ctx.createLinearGradient(size * 0.25, size * 0.1, size * 0.75, size * 0.88);
  grad.addColorStop(0, '#5B8E4A');
  grad.addColorStop(0.35, '#336536');
  grad.addColorStop(0.75, '#1D472A');
  grad.addColorStop(1, '#12301C');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Warm sunlit edge translucency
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

  // Subtle organic mottling speckles
  for (let i = 0; i < 180; i++) {
    const rx = size * (0.25 + ((i * 73) % 50) / 100);
    const ry = size * (0.1 + ((i * 137) % 75) / 100);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 175, 95, 0.08)' : 'rgba(12, 34, 20, 0.09)';
    ctx.beginPath();
    ctx.arc(rx, ry, 2 + (i % 5), 0, Math.PI * 2);
    ctx.fill();
  }

  // Central midrib vein (color + bump)
  const drawVeins = (target: CanvasRenderingContext2D, color: string, bumpMode: boolean) => {
    target.strokeStyle = color;
    target.lineCap = 'round';
    target.lineWidth = bumpMode ? 5 : 3.2;
    target.beginPath();
    target.moveTo(size * 0.5, size * 0.94);
    target.quadraticCurveTo(size * 0.495, size * 0.5, size * 0.5, size * 0.08);
    target.stroke();

    // Branching secondary veins
    const pairs = 9;
    for (let i = 1; i <= pairs; i++) {
      const t = i / (pairs + 1);
      const yBase = size * (0.82 - t * 0.66);
      const span = Math.sin(t * Math.PI) * size * 0.22;
      target.lineWidth = bumpMode ? 2.4 - t * 0.8 : 1.6 - t * 0.5;

      // Left vein
      target.beginPath();
      target.moveTo(size * 0.5, yBase);
      target.quadraticCurveTo(
        size * 0.5 - span * 0.55,
        yBase - size * 0.03,
        size * 0.5 - span,
        yBase - size * 0.09
      );
      target.stroke();

      // Right vein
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

  return { colorMap, bumpMap };
}

/** Curved 3D botanical leaf with real vein texture and natural sunlight sheen. */
function NaturalLeaf({
  position,
  rotation,
  scale,
  speed,
  colorMap,
  bumpMap,
  tint,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  speed: number;
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  tint: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  const curvedGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1.1, 1.5, 16, 20);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // Natural arch along the midrib + gentle lateral cup + slight twist
      const archZ = -Math.pow(y, 2) * 0.18 + Math.pow(x, 2) * 0.14;
      const twistZ = x * y * 0.12;
      pos.setZ(i, archZ + twistZ);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => {
    return () => curvedGeo.dispose();
  }, [curvedGeo]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed;
    meshRef.current.rotation.z = rotation[2] + Math.sin(t) * 0.12;
    meshRef.current.rotation.x = rotation[0] + Math.cos(t * 0.8) * 0.08;
  });

  return (
    <Float speed={speed * 1.25} rotationIntensity={0.35} floatIntensity={0.55}>
      <mesh
        ref={meshRef}
        geometry={curvedGeo}
        position={position}
        rotation={rotation}
        scale={scale}
      >
        <meshStandardMaterial
          map={colorMap}
          bumpMap={bumpMap}
          bumpScale={0.035}
          color={tint}
          transparent
          alphaTest={0.2}
          roughness={0.44}
          metalness={0.04}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  );
}

function CameraRig({
  scrollProgressRef,
}: {
  scrollProgressRef: MutableRefObject<number>;
}) {
  const pointerTarget = useRef({ x: 0, y: 0 });
  const lookTarget = useMemo(() => new THREE.Vector3(0, 0.6, -6), []);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerTarget.current = { x: nx, y: ny };
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useFrame((state, delta) => {
    const p = scrollProgressRef.current;
    const damp = Math.min(1, delta * 3.5);
    const cam = state.camera;

    const targetX = pointerTarget.current.x * 0.75;
    const targetY = 0.6 - pointerTarget.current.y * 0.3 + p * 0.85;
    const targetZ = 8.5 - p * 4.5;

    cam.position.x = THREE.MathUtils.lerp(cam.position.x, targetX, damp);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, targetY, damp);
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, targetZ, damp);

    lookTarget.set(pointerTarget.current.x * 0.28, 0.4 + p * 0.45, -6);
    cam.lookAt(lookTarget);
  });

  return null;
}

function TransparentNatureOverlay({
  scrollProgressRef,
  isMobile,
}: {
  scrollProgressRef: MutableRefObject<number>;
  isMobile: boolean;
}) {
  const textures = useMemo(() => createBotanicalLeafTextures(), []);

  useEffect(() => {
    return () => {
      textures.colorMap.dispose();
      textures.bumpMap.dispose();
    };
  }, [textures]);

  const leaves = useMemo(
    () => [
      { pos: [-5.6, 2.3, 2.4] as [number, number, number], rot: [0.35, 0.45, -0.5] as [number, number, number], scale: 0.92, speed: 0.8, tint: '#ffffff' },
      { pos: [5.4, 2.5, 2.0] as [number, number, number], rot: [-0.25, -0.55, 0.55] as [number, number, number], scale: 0.98, speed: 0.72, tint: '#f4f8e8' },
      { pos: [-4.2, -1.6, 3.3] as [number, number, number], rot: [0.45, 0.25, -0.75] as [number, number, number], scale: 0.78, speed: 0.95, tint: '#d9ead0' },
      { pos: [4.3, -1.3, 3.1] as [number, number, number], rot: [0.22, -0.35, 0.65] as [number, number, number], scale: 0.75, speed: 0.88, tint: '#eef5df' },
    ],
    []
  );

  const visibleLeaves = isMobile ? leaves.slice(0, 2) : leaves;

  return (
    <>
      <ambientLight intensity={0.95} color="#FFF4DC" />
      <directionalLight position={[8, 10, 5]} intensity={1.75} color="#FFE0A6" />
      <hemisphereLight args={['#FFE6BA', '#143826', 0.7]} />

      {visibleLeaves.map((leaf, i) => (
        <NaturalLeaf
          key={i}
          position={leaf.pos}
          rotation={leaf.rot}
          scale={leaf.scale}
          speed={leaf.speed}
          colorMap={textures.colorMap}
          bumpMap={textures.bumpMap}
          tint={leaf.tint}
        />
      ))}

      <Sparkles
        count={isMobile ? 24 : 55}
        scale={[18, 8, 10]}
        position={[0, 1.2, 0]}
        size={2.6}
        speed={0.28}
        opacity={0.7}
        color="#FFF0C2"
      />

      <CameraRig scrollProgressRef={scrollProgressRef} />
    </>
  );
}

export function Hero3DScene({
  scrollProgressRef,
}: {
  scrollProgressRef: MutableRefObject<number>;
}) {
  const reducedMotion = useReducedMotion();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (reducedMotion) {
    return null;
  }

  return (
    <WebGLErrorBoundary fallback={null}>
      <div
        ref={containerRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      >
        <Suspense fallback={null}>
          <Canvas
            frameloop={inView ? 'always' : 'demand'}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.6, 8.5], fov: 46, near: 0.1, far: 60 }}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0);
            }}
            style={{ background: 'transparent' }}
          >
            <TransparentNatureOverlay
              scrollProgressRef={scrollProgressRef}
              isMobile={isMobile}
            />
          </Canvas>
        </Suspense>
      </div>
    </WebGLErrorBoundary>
  );
}
