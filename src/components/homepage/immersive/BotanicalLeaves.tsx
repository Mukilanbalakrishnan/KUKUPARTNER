import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createLeafTextures } from './botanicalLeaf';

const LEAF_OFFSETS: [number, number, number][] = [
  [-7.5, 2.4, 0],
  [7.2, 1.6, 1.2],
  [-5.8, -2.8, -0.8],
  [6.6, -2.0, 0.6],
  [-3.6, 3.2, -1.2],
  [4.4, 2.8, 1.6],
];

interface BotanicalLeavesProps {
  sceneIndex: number;
  sceneCount: number;
  sceneX: number;
  sceneZ: number;
  progressRef: { current: number };
  isMobile: boolean;
  zOffset: number;
  baseX: number;
  baseY: number;
}

function LeafMesh({
  index,
  textures,
  baseX,
  baseY,
  zOffset,
  sceneIndex,
  sceneCount,
  sceneX,
  sceneZ,
  progressRef,
}: {
  index: number;
  textures: { colorMap: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture };
  baseX: number;
  baseY: number;
  zOffset: number;
  sceneIndex: number;
  sceneCount: number;
  sceneX: number;
  sceneZ: number;
  progressRef: { current: number };
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const opacityRef = useRef<number>(-1);
  const [lx, ly, lz] = LEAF_OFFSETS[index];

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1.6, 2.4, 14, 18);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(i, -Math.pow(y, 2) * 0.16 + Math.pow(x, 2) * 0.12);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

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
    const sceneCenter = sceneIndex / Math.max(1, sceneCount - 1);
    const local = (p - sceneCenter) * (sceneCount - 1);

    const damp = 1 - Math.exp(-8 * Math.min(delta, 0.05));
    const targetX = baseX + lx + local * 0.95 * 2.4;
    mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, targetX, damp);
    mesh.position.y = baseY + ly;
    mesh.position.z = zOffset + lz;
    mesh.rotation.z = local * 0.18 + (index % 2 === 0 ? 0.15 : -0.15);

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
      position={[baseX + lx, baseY + ly, zOffset + lz]}
    >
      <meshStandardMaterial
        map={textures.colorMap}
        bumpMap={textures.bumpMap}
        bumpScale={0.035}
        transparent
        alphaTest={0.25}
        color="#ffffff"
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function BotanicalLeaves({
  sceneIndex,
  sceneCount,
  sceneX,
  sceneZ,
  progressRef,
  isMobile,
  zOffset,
  baseX,
  baseY,
}: BotanicalLeavesProps) {
  const textures = useMemo(() => createLeafTextures(), []);

  useEffect(() => {
    return () => {
      textures.colorMap.dispose();
      textures.bumpMap.dispose();
    };
  }, [textures]);

  const count = isMobile ? 3 : LEAF_OFFSETS.length;

  return (
    <>
      {LEAF_OFFSETS.slice(0, count).map((_offset, index) => (
        <LeafMesh
          key={index}
          index={index}
          textures={textures}
          baseX={baseX}
          baseY={baseY}
          zOffset={zOffset}
          sceneIndex={sceneIndex}
          sceneCount={sceneCount}
          sceneX={sceneX}
          sceneZ={sceneZ}
          progressRef={progressRef}
        />
      ))}
    </>
  );
}