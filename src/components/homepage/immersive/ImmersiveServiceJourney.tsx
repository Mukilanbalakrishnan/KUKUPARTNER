import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { SceneTransition } from './SceneTransition';
import { ServiceCanvas } from './ServiceCanvas';
import { ServiceSceneContent } from './ServiceSceneContent';
import { SERVICE_SCENES } from './serviceScenes';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ImmersiveServiceJourney() {
  const journeyRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const reducedMotion = useReducedMotion();
  const [webglActive, setWebglActive] = useState(true);
  const isStatic = reducedMotion || !webglActive;
  const chapterHeightSvh = isStatic ? 100 : 150;

  useGSAP(
    () => {
      if (!journeyRef.current || !stageRef.current) return;

      const trigger = ScrollTrigger.create({
        trigger: journeyRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: stageRef.current,
        pinSpacing: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: -1,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });

      return () => trigger.kill();
    },
    { scope: journeyRef, dependencies: [], revertOnUpdate: true }
  );

  return (
    <section
      ref={journeyRef}
      style={{ height: `${SERVICE_SCENES.length * chapterHeightSvh}svh` }}
      className="isj-journey relative w-full bg-[#142118] text-[#f7f5ef]"
      aria-label="Six immersive farm service experiences"
    >
      <div
        ref={stageRef}
        className="isj-sticky-stage relative z-0 h-[100svh] w-full overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <ServiceCanvas
            scenes={SERVICE_SCENES}
            progressRef={progressRef}
            reducedMotion={reducedMotion}
            onWebGLStatus={setWebglActive}
          />
        </div>

        <div
          className="isj-atmosphere pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#102b20]/45 via-[#102b20]/20 to-[#102b20]/80"
          aria-hidden="true"
        />

        <SceneTransition journeyRef={journeyRef} />
      </div>

      {SERVICE_SCENES.map((scene, index) => (
        <ServiceSceneContent
          key={scene.id}
          scene={scene}
          index={index}
          isStatic={isStatic}
          chapterHeightSvh={chapterHeightSvh}
        />
      ))}
    </section>
  );
}