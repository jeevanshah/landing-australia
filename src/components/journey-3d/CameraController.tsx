import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { Vector3 } from 'three';
import { OVERVIEW_CAMERA, SYDNEY_STAGE_CONFIG, type JourneyStageId } from './scene-config';

export default function CameraController({ stage, reducedMotion }: { stage: JourneyStageId; reducedMotion: boolean }) {
  const { camera } = useThree();
  const target = useRef(new Vector3(...OVERVIEW_CAMERA.target));
  const desiredPosition = useRef(new Vector3(...OVERVIEW_CAMERA.camera));
  const desiredTarget = useRef(new Vector3(...OVERVIEW_CAMERA.target));

  useEffect(() => {
    const state = SYDNEY_STAGE_CONFIG[stage];
    desiredPosition.current.set(...state.camera);
    desiredTarget.current.set(...state.target);
    if (reducedMotion) {
      camera.position.copy(desiredPosition.current);
      target.current.copy(desiredTarget.current);
      camera.lookAt(target.current);
    }
  }, [camera, reducedMotion, stage]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const easing = 1 - Math.exp(-delta * 3.25);
    camera.position.lerp(desiredPosition.current, easing);
    target.current.lerp(desiredTarget.current, easing);
    camera.lookAt(target.current);
  });

  return null;
}
