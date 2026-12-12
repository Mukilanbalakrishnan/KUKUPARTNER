import { Canvas, useFrame } from '@react-three/fiber';
import { Component, Suspense, useEffect, useMemo, useState } from 'react';
import type { MutableRefObject, ReactNode } from 'react';
import * as THREE from 'three';
import { ServiceParallaxScene } from './ServiceParallaxScene';
import type { ServiceScene } from './serviceScenes';

const CAM_START_Z = 4;

// 3D station coordinates per chapter:
// Ch 1 & 2: straight inward zoom along -Z
// Ch 3: big move LEFT (-X)
// Ch 4: big move RIGHT (+X)
// Ch 5: big move LEFT (-X)
// Ch 6: settle centered
const SCENE_STATIONS: [number, number][] = [
  [0, 0],       // Ch 1: start
  [0, -48],     // Ch 2: inward zoom
  [-58, -82],   // Ch 3: big move LEFT
  [8, -116],    // Ch 4: big move RIGHT
  [-52, -150],  // Ch 5: big move LEFT
  [0, -195],    // Ch 6: settle centered
];

function getStation(index: number): [number, number] {
  if (index < SCENE_STATIONS.length) return SCENE_STATIONS[index];
  return [0, index * -50];
}

interface ServiceCanvasProps {
  scenes: readonly ServiceScene[];
  progressRef: MutableRefObject<number>;
  reducedMotion: boolean;
  onWebGLStatus?: (active: boolean) => void;
}

function CameraRig({
  progressRef,
  camStartZ,
  sceneCount,
}: {
  progressRef: MutableRefObject<number>;
  camStartZ: number;
  sceneCount: number;
}) {
  const { curve, targetVec } = useMemo(() => {
    const waypoints: THREE.Vector3[] = [];

    for (let i = 0; i < sceneCount; i++) {
      const [sx, sz] = getStation(i);
      const zOffset = i === 0 ? camStartZ + 8 : i === 1 ? camStartZ + 5 : camStartZ + 6;
      waypoints.push(new THREE.Vector3(sx, 0, sz + zOffset));
    }

    return {
      curve: new THREE.CatmullRomCurve3(waypoints, false, 'centripetal', 0.5),
      targetVec: new THREE.Vector3(),
    };
  }, [camStartZ, sceneCount]);

  useFrame((state, delta) => {
    const p = Math.max(0, Math.min(1, progressRef.current));
    curve.getPointAt(p, targetVec);

    const damp = 1 - Math.exp(-5.5 * Math.min(delta, 0.05));
    state.camera.position.lerp(targetVec, damp);

    // Gentle horizontal gaze without horizon roll tilt
    const deltaX = targetVec.x - state.camera.position.x;
    state.camera.rotation.y = THREE.MathUtils.lerp(
      state.camera.rotation.y,
      THREE.MathUtils.clamp(-deltaX * 0.006, -0.03, 0.03),
      damp
    );
    state.camera.rotation.z = 0;
  });

  return null;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode; onWebGLStatus?: (active: boolean) => void },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onWebGLStatus?.(false);
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function ServiceCanvas({
  scenes,
  progressRef,
  reducedMotion,
  onWebGLStatus,
}: ServiceCanvasProps) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (reducedMotion) {
    return null;
  }

  return (
    <WebGLErrorBoundary fallback={null} onWebGLStatus={onWebGLStatus}>
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Suspense fallback={null}>
          <Canvas
            camera={{
              position: [0, 0, CAM_START_Z + 8],
              fov: 50,
              near: 0.1,
              far: 500,
            }}
            dpr={isMobile ? 1 : [1, 1.5]}
            gl={{
              alpha: true,
              antialias: true,
              powerPreference: 'high-performance',
              preserveDrawingBuffer: false,
            }}
            onCreated={({ gl }) => {
              gl.setClearColor(0x070c09, 0);
              onWebGLStatus?.(true);

              gl.domElement.addEventListener(
                'webglcontextlost',
                (e) => {
                  e.preventDefault();
                  onWebGLStatus?.(false);
                },
                { once: true }
              );
            }}
            className="block h-full w-full bg-transparent"
          >
            <fog args={['#070c09', 15, 220]} attach="fog" />
            <CameraRig
              progressRef={progressRef}
              camStartZ={CAM_START_Z}
              sceneCount={scenes.length}
            />
            {scenes.map((scene, index) => {
              const [sceneX, sceneZ] = getStation(index);
              return (
                <ServiceParallaxScene
                  key={scene.id}
                  sceneIndex={index}
                  sceneCount={scenes.length}
                  progressRef={progressRef}
                  isMobile={isMobile}
                  camStartZ={CAM_START_Z}
                  sceneX={sceneX}
                  sceneZ={sceneZ}
                  bgImage={scene.bgImage}
                  midImage={scene.midImage}
                  midX={scene.midX}
                  midY={scene.midY}
                  fgImage={scene.fgImage}
                  fgX={scene.fgX}
                  fgY={scene.fgY}
                />
              );
            })}
          </Canvas>
        </Suspense>
      </div>
    </WebGLErrorBoundary>
  );
}