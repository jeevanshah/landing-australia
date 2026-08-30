import type { JourneyStageId } from './scene-config';
import { JOURNEY_STAGES } from './scene-config';

export default function SceneLoadingFallback({ city, stage, loading = false }: {
  city: string;
  stage: JourneyStageId;
  loading?: boolean;
}) {
  const activeStage = JOURNEY_STAGES.find((item) => item.id === stage);
  return (
    <div className="journey-scene-fallback" role="img" aria-label={`Illustrated ${city} journey, currently ${activeStage?.label ?? 'overview'}`}>
      <div className="fallback-skyline" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
      <div className="fallback-bridge" aria-hidden="true"><span /></div>
      <div className="fallback-water" aria-hidden="true" />
      <div className="fallback-plane" aria-hidden="true">✈</div>
      <div className="fallback-copy"><strong>{city} arrival map</strong><span>{loading ? 'Loading your interactive journey…' : 'Interactive scene unavailable — your journey is still ready below.'}</span></div>
    </div>
  );
}
