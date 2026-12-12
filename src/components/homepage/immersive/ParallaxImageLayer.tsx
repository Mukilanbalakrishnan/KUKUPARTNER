import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';

interface ParallaxImageLayerProps {
  sceneIndex: number;
  sceneCount: number;
  sceneX: number;
  sceneZ: number;
  layer: 'bg' | 'mid' | 'fg';
  src: string;
  zOffset: number;
  depthFactor: number;
  baseX: number;
  baseY: number;
  progressRef: MutableRefObject<number>;
  width: number;
  height: number;
}

// Shared 256x1 horizontal feather mask so left/right camera pans dissolve smoothly without hard edges
let sharedFeatherTexture: THREE.CanvasTexture | null = null;
function getHorizontalFeatherTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  if (sharedFeatherTexture) return sharedFeatherTexture;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, '#000000');
  grad.addColorStop(0.14, '#ffffff');
  grad.addColorStop(0.86, '#ffffff');
  grad.addColorStop(1, '#000000');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 1);

  sharedFeatherTexture = new THREE.CanvasTexture(canvas);
  sharedFeatherTexture.wrapS = THREE.ClampToEdgeWrapping;
  sharedFeatherTexture.wrapT = THREE.ClampToEdgeWrapping;
  return sharedFeatherTexture;
}

export function ParallaxImageLayer({
  sceneIndex,
  sceneCount,
  sceneX,
  sceneZ,
  layer,
  src,
  zOffset,
  depthFactor,
  baseX,
  baseY,
  progressRef,
  width,
  height,
}: ParallaxImageLayerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const opacityRef = useRef<number>(-1);
  const map = useTexture(src);

  useEffect(() => {
    map.colorSpace = THREE.SRGBColorSpace;
  }, [map]);

  const featherMap = useMemo(
    () => (layer === 'fg' ? null : getHorizontalFeatherTexture()),
    [layer]
  );

  const geometry = useMemo(
    () => new THREE.PlaneGeometry(width, height),
    [width, height]
  );

  useEffect(() => () => geometry.dispose(), [geometry]);

  const sceneCenter = sceneIndex / Math.max(1, sceneCount - 1);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const camX = state.camera.position.x;
    const camZ = state.camera.position.z;
    const distance = Math.hypot(camX - sceneX, camZ - sceneZ);
    const opacity = distance < 22 ? 1 : Math.max(0, 1 - (distance - 22) / 30);

    mesh.visible = opacity > 0.005;
    if (!mesh.visible) return;

    const p = Math.max(0, Math.min(1, progressRef.current));
    const damp = 1 - Math.exp(-8 * Math.min(delta, 0.05));
    const local = (p - sceneCenter) * (sceneCount - 1);
    const drift = local * depthFactor * 4.0;

    mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, baseX + drift, damp);
    mesh.position.y = THREE.MathUtils.lerp(
      mesh.position.y,
      baseY + Math.sin(p * Math.PI * 1.5 + sceneIndex) * 0.06 * depthFactor,
      damp
    );
    mesh.position.z = zOffset;

    const material = mesh.material as THREE.MeshStandardMaterial;
    if (opacityRef.current !== opacity) {
      material.opacity = opacity;
      opacityRef.current = opacity;
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={[baseX, baseY, zOffset]}
      renderOrder={layer === 'bg' ? 1 : layer === 'mid' ? 2 : 3}
    >
      <meshStandardMaterial
        map={map}
        alphaMap={featherMap ?? undefined}
        color="#ffffff"
        transparent
        depthWrite={false}
        alphaTest={layer === 'fg' ? 0.25 : 0}
        roughness={0.45}
        metalness={0.03}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}