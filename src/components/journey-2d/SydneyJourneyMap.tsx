import { useRef } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import type { CitySlug } from '../../data/catalogue';
import { JOURNEY_STAGES, STAGE_INDEX, type JourneyStageId } from '../journey-3d/scene-config';

const ZONES: Record<JourneyStageId, { left: string; top: string; width: string; height: string }> = {
  before_arrival: { left: '5%', top: '25%', width: '25%', height: '35%' },
  first_day: { left: '27%', top: '43%', width: '23%', height: '27%' },
  first_week: { left: '51%', top: '42%', width: '20%', height: '27%' },
  when_needed: { left: '68%', top: '48%', width: '28%', height: '38%' },
};

export default function SydneyJourneyMap({ city, stage, progress, completedStageIds, onStageChange }: {
  city: CitySlug;
  stage: JourneyStageId;
  progress: number;
  completedStageIds: JourneyStageId[];
  onStageChange: (stage: JourneyStageId) => void;
}) {
  const mapRef = useRef<HTMLDivElement>(null);
  const currentIndex = STAGE_INDEX[stage];
  const completeIndex = Math.max(currentIndex, ...completedStageIds.map((item) => STAGE_INDEX[item]));
  const displayedProgress = Math.max(progress, completeIndex / 3);
  const markerPosition = { left: `${19.6 + displayedProgress * 57.2}%`, top: `${41 + displayedProgress * 30.5}%` };

  const updateParallax = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || !mapRef.current) return;
    const box = mapRef.current.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width - 0.5) * 2;
    const y = ((event.clientY - box.top) / box.height - 0.5) * 2;
    mapRef.current.style.setProperty('--parallax-x', `${Math.round(x * -4)}px`);
    mapRef.current.style.setProperty('--parallax-y', `${Math.round(y * -3)}px`);
  };

  return (
    <div
      ref={mapRef}
      className="sydney-journey-map"
      data-stage={stage}
      onPointerMove={updateParallax}
      onPointerLeave={() => {
        mapRef.current?.style.setProperty('--parallax-x', '0px');
        mapRef.current?.style.setProperty('--parallax-y', '0px');
      }}
      role="group"
      aria-label={`Interactive Sydney arrival map. ${JOURNEY_STAGES.find((item) => item.id === stage)?.label} is selected.`}
    >
      {city === 'sydney' ? (
        <>
          <div className="sydney-map-world">
            <div className="sydney-map-art"><img src="/journey/sydney-harbour-background.webp" alt="" /></div>
            <img className="map-plane" src="/journey/sydney-plane-replacement.png" alt="" aria-hidden="true" />
            <img className="map-ferry map-ferry-one" src="/journey/sydney-ferry-trimmed.webp" alt="" aria-hidden="true" />
            <img className="map-ferry map-ferry-two" src="/journey/sydney-yacht-trimmed.webp" alt="" aria-hidden="true" />
            <img className="map-water-taxi" src="/journey/sydney-water-taxi-trimmed.webp" alt="" aria-hidden="true" />
            <svg className="sydney-map-route" viewBox="0 0 1600 900" aria-hidden="true">
              <path d="M 314 367 C 415 396, 478 474, 596 515 S 764 581, 892 543 S 1088 593, 1228 678" pathLength="100" className="map-route-base" />
              <path d="M 314 367 C 415 396, 478 474, 596 515 S 764 581, 892 543 S 1088 593, 1228 678" pathLength="100" className="map-route-active" style={{ strokeDashoffset: 100 - displayedProgress * 100 }} />
            </svg>
            {JOURNEY_STAGES.map((item, index) => {
              const zone = ZONES[item.id];
              const current = item.id === stage;
              const complete = completedStageIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  className={`map-zone ${current ? 'is-current' : ''} ${complete ? 'is-complete' : ''}`}
                  style={{ left: zone.left, top: zone.top, width: zone.width, height: zone.height }}
                  onClick={() => onStageChange(item.id)}
                  aria-pressed={current}
                  aria-label={`${item.label}: ${item.note}`}
                >
                  <span className="map-zone-pin">{complete ? '✓' : index + 1}</span>
                  <span className="map-zone-label"><strong>{item.label}</strong><small>{item.note}</small></span>
                </button>
              );
            })}
            <span className="map-route-marker" style={markerPosition as CSSProperties} aria-hidden="true" />
          </div>
        </>
      ) : (
        <div className="sydney-map-unavailable"><strong>{city.replace(/(^\w)/, (match) => match.toUpperCase())} is coming next.</strong><span>The interactive map is currently available for Sydney.</span></div>
      )}
    </div>
  );
}
