import { useMemo, type MutableRefObject } from 'react';
import { useThree } from '@react-three/fiber';
import { BotanicalLeaves } from './BotanicalLeaves';
import { ParallaxImageLayer } from './ParallaxImageLayer';

interface ServiceParallaxSceneProps {
  sceneIndex: number;
  sceneCount: number;
  progressRef: MutableRefObject<number>;
  isMobile: boolean;
  camStartZ: number;
  sceneX: number;
  sceneZ: number;
  bgImage: string;
  midImage: string;
  midX: number;
  midY: number;
  fgImage?: string;
  fgX: number;
  fgY: number;
}

const BG_Z = -40;
const MID_Z = -18;
const FG_Z = -6;

export function ServiceParallaxScene({
  sceneIndex,
  sceneCount,
  progressRef,
  isMobile,
  camStartZ,
  sceneX,
  sceneZ,
  bgImage,
  midImage,
  midX,
  midY,
  fgImage,
  fgX,
  fgY,
}: ServiceParallaxSceneProps) {
  const size = useThree((state) => state.size);
  const camera = useThree((state) => state.camera);

  const fov = 'fov' in camera ? camera.fov : 50;
  const aspect = size.height > 0 ? size.width / size.height : 16 / 9;

  const dimensions = useMemo(() => {
    const tanHalfFov = Math.tan((fov * Math.PI) / 360);

    const calcSize = (zOffset: number, pad: number) => {
      const distance = Math.abs(camStartZ - zOffset);
      const height = 2 * distance * tanHalfFov * pad;
      return {
        width: height * aspect,
        height,
      };
    };

    return {
      bg: calcSize(BG_Z, 1.28),
      mid: calcSize(MID_Z, 1.42),
      fg: calcSize(FG_Z, 1.48),
    };
  }, [fov, aspect, camStartZ]);

  return (
    <group position={[sceneX, 0, sceneZ]}>
      {sceneIndex === 0 && (
        <>
          <ambientLight intensity={0.65} />
          <directionalLight position={[8, 12, 6]} intensity={1.4} color="#fff3e0" />
        </>
      )}

      {bgImage && bgImage !== midImage && (
        <ParallaxImageLayer
          sceneIndex={sceneIndex}
          sceneCount={sceneCount}
          sceneX={sceneX}
          sceneZ={sceneZ}
          layer="bg"
          src={bgImage}
          zOffset={BG_Z}
          depthFactor={0.08}
          baseX={0}
          baseY={0}
          progressRef={progressRef}
          width={dimensions.bg.width}
          height={dimensions.bg.height}
        />
      )}

      <ParallaxImageLayer
        sceneIndex={sceneIndex}
        sceneCount={sceneCount}
        sceneX={sceneX}
        sceneZ={sceneZ}
        layer="mid"
        src={midImage}
        zOffset={MID_Z}
        depthFactor={0.42}
        baseX={midX}
        baseY={midY}
        progressRef={progressRef}
        width={dimensions.mid.width}
        height={dimensions.mid.height}
      />

      {fgImage ? (
        <ParallaxImageLayer
          sceneIndex={sceneIndex}
          sceneCount={sceneCount}
          sceneX={sceneX}
          sceneZ={sceneZ}
          layer="fg"
          src={fgImage}
          zOffset={FG_Z}
          depthFactor={0.85}
          baseX={fgX}
          baseY={fgY}
          progressRef={progressRef}
          width={dimensions.fg.width}
          height={dimensions.fg.height}
        />
      ) : (
        <BotanicalLeaves
          sceneIndex={sceneIndex}
          sceneCount={sceneCount}
          sceneX={sceneX}
          sceneZ={sceneZ}
          progressRef={progressRef}
          isMobile={isMobile}
          zOffset={FG_Z}
          baseX={fgX}
          baseY={fgY}
        />
      )}
    </group>
  );
}