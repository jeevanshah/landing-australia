import { Preload } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense, useEffect, useState } from 'react';
import type { CitySlug } from '../../data/catalogue';
import SceneLoadingFallback from './SceneLoadingFallback';
import SydneyScene from './SydneyScene';
import type { JourneyStageId } from './scene-config';

function useMedia(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export default function JourneyCanvas({ city, stage, progress, completedStageIds, onStageChange }: {
  city: CitySlug;
  stage: JourneyStageId;
  progress: number;
  completedStageIds: JourneyStageId[];
  onStageChange: (stage: JourneyStageId) => void;
}) {
  const [ready, setReady] = useState(false);
  const reducedMotion = useMedia('(prefers-reduced-motion: reduce)');
  const compact = useMedia('(max-width: 620px)');

  if (city !== 'sydney') return <SceneLoadingFallback city="Your city" stage={stage} />;

  return (
    <div className={`journey-canvas ${ready ? 'is-ready' : ''}`}>
      <Canvas
        aria-label={`Interactive miniature Sydney journey. Current stage: ${stage.replace('_', ' ')}. Use the stage controls to change it.`}
        camera={{ position: [9.2, 9.4, 12.4], fov: compact ? 42 : 38, near: 0.1, far: 50 }}
        dpr={[1, 1.5]}
        shadows={!compact}
        frameloop={reducedMotion ? 'demand' : 'always'}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.25 : 1.5));
          window.requestAnimationFrame(() => setReady(true));
        }}
        fallback={<SceneLoadingFallback city="Sydney" stage={stage} />}
      >
        <Suspense fallback={null}>
          <SydneyScene
            stage={stage}
            progress={progress}
            completedStageIds={completedStageIds}
            onStageChange={onStageChange}
            reducedMotion={reducedMotion}
            shadows={!compact}
          />
          <Preload all />
        </Suspense>
      </Canvas>
      {!ready && <div className="journey-loading-layer"><SceneLoadingFallback city="Sydney" stage={stage} loading /></div>}
    </div>
  );
}
