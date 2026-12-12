import { Float, Sparkles } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Component, Suspense, useRef, type ReactNode } from 'react';
import type * as THREE from 'three';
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

function BotanicalSeedCluster() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.14;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh position={[0, 0.15, 0]} castShadow>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#477A45"
            roughness={0.55}
            metalness={0.08}
            wireframe={false}
          />
        </mesh>
        <mesh position={[0, 0.15, 0]} scale={1.18}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#DCE8CE"
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>
        <mesh position={[-1.4, -0.5, -0.6]}>
          <dodecahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial color="#C98A3C" roughness={0.4} />
        </mesh>
        <mesh position={[1.45, 0.65, -0.4]}>
          <octahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial color="#DCE8CE" roughness={0.5} />
        </mesh>
      </Float>
      <Sparkles
        count={42}
        scale={[6, 4, 4]}
        size={2.2}
        speed={0.3}
        opacity={0.55}
        color="#DCE8CE"
      />
    </group>
  );
}

export function Nature3DScene() {
  const reducedMotion = useReducedMotion();

  const staticFallback = (
    <div
      style={{
        width: '100%',
        height: '100%',
        minHeight: '320px',
        borderRadius: 'var(--radius-lg)',
        background:
          'radial-gradient(circle at 35% 35%, rgba(71, 122, 69, 0.35), rgba(18, 61, 43, 0.92))',
        display: 'grid',
        placeItems: 'center',
        color: 'var(--color-sage)',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <p style={{ maxWidth: '28ch', margin: 0, fontSize: '0.95rem' }}>
        Living soil ecosystems connect canopy, root networks, and watershed recharge.
      </p>
    </div>
  );

  if (reducedMotion) {
    return staticFallback;
  }

  return (
    <WebGLErrorBoundary fallback={staticFallback}>
      <div
        style={{
          width: '100%',
          height: '360px',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          background:
            'radial-gradient(circle at 50% 45%, rgba(71, 122, 69, 0.25), rgba(11, 31, 22, 0.96))',
        }}
        aria-label="Interactive 3D botanical ecosystem geometry"
      >
        <Suspense fallback={staticFallback}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5], fov: 42 }}
            gl={{ antialias: true, powerPreference: 'low-power' }}
          >
            <ambientLight intensity={0.7} />
            <directionalLight position={[4, 5, 4]} intensity={1.3} color="#FFF3D6" />
            <pointLight position={[-4, -2, 2]} intensity={0.6} color="#8AC485" />
            <BotanicalSeedCluster />
          </Canvas>
        </Suspense>
      </div>
    </WebGLErrorBoundary>
  );
}
