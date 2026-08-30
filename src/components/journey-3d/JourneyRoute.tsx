import { Line } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { CatmullRomCurve3, Vector3, type Mesh } from 'three';
import { STAGE_INDEX, SYDNEY_STAGE_CONFIG, type JourneyStageId } from './scene-config';

const routePoints = (Object.keys(SYDNEY_STAGE_CONFIG) as JourneyStageId[])
  .map((stage) => new Vector3(...SYDNEY_STAGE_CONFIG[stage].position).add(new Vector3(0, 0.07, 0)));

export default function JourneyRoute({ stage, completedStageIds, reducedMotion }: {
  stage: JourneyStageId;
  completedStageIds: JourneyStageId[];
  reducedMotion: boolean;
}) {
  const marker = useRef<Mesh>(null);
  const curve = useMemo(() => new CatmullRomCurve3(routePoints, false, 'catmullrom', 0.18), []);
  const currentIndex = STAGE_INDEX[stage];
  const completeIndex = Math.max(currentIndex, ...completedStageIds.map((item) => STAGE_INDEX[item]));
  const points = useMemo(() => curve.getPoints(72), [curve]);

  useFrame(({ clock }) => {
    if (!marker.current) return;
    const base = currentIndex / 3;
    const drift = reducedMotion ? 0 : Math.sin(clock.getElapsedTime() * 1.15) * 0.022;
    const point = curve.getPointAt(Math.max(0, Math.min(1, base + drift)));
    marker.current.position.copy(point).add(new Vector3(0, 0.18, 0));
  });

  return (
    <group>
      <Line points={points} color="#2563eb" lineWidth={1.1} transparent opacity={0.14} />
      {[0, 1, 2].map((segment) => {
        const start = Math.floor(segment * 24);
        const segmentPoints = points.slice(start, start + 26);
        const isCurrent = segment === currentIndex || (currentIndex === 3 && segment === 2);
        const isComplete = segment < completeIndex;
        return (
          <Line
            key={segment}
            points={segmentPoints}
            color={isCurrent || isComplete ? '#2563eb' : '#99a8ad'}
            lineWidth={isCurrent ? 2.5 : 1.35}
            transparent
            opacity={isCurrent ? 0.95 : isComplete ? 0.7 : 0.27}
          />
        );
      })}
      <mesh ref={marker} castShadow>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#2563eb" roughness={0.36} />
      </mesh>
    </group>
  );
}
