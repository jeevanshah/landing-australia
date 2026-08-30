import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react';
import type { Group } from 'three';
import { SYDNEY_STAGE_CONFIG, type JourneyStageId } from './scene-config';

export default function StageZone({ id, label, active, completed, onSelect }: {
  id: JourneyStageId;
  label: string;
  active: boolean;
  completed: boolean;
  onSelect: (stage: JourneyStageId) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const group = useRef<Group>(null);
  const config = SYDNEY_STAGE_CONFIG[id];
  const emphasis = active || hovered;

  useFrame((_, delta) => {
    if (!group.current) return;
    const targetScale = emphasis ? 1.035 : 1;
    group.current.scale.x += (targetScale - group.current.scale.x) * Math.min(1, delta * 7);
    group.current.scale.z += (targetScale - group.current.scale.z) * Math.min(1, delta * 7);
  });

  return (
    <group ref={group} position={config.position}>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={(event) => { event.stopPropagation(); onSelect(id); }}
        onPointerOver={(event) => { event.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
      >
        <circleGeometry args={[1.15, 32]} />
        <meshBasicMaterial color={config.colour} transparent opacity={emphasis ? 0.22 : completed ? 0.14 : 0.055} depthWrite={false} />
      </mesh>
      {(active || hovered) && (
        <Html position={[0, 0.35, 0]} center distanceFactor={11} style={{ pointerEvents: 'none' }}>
          <span className="scene-zone-label">{label}</span>
        </Html>
      )}
    </group>
  );
}
