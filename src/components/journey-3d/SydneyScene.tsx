import { Line } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { CatmullRomCurve3, Object3D, Vector3, type Group, type InstancedMesh } from 'three';
import CameraController from './CameraController';
import JourneyRoute from './JourneyRoute';
import SceneEnvironment from './SceneEnvironment';
import { JOURNEY_STAGES, SYDNEY_STAGE_CONFIG, type JourneyStageId, type Vec3 } from './scene-config';
import StageZone from './StageZone';

function Building({ position, size, colour = '#f4f0e8', roof = '#d5d8d7' }: {
  position: Vec3;
  size: Vec3;
  colour?: string;
  roof?: string;
}) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow position={[0, size[1] / 2, 0]}>
        <boxGeometry args={size} />
        <meshStandardMaterial color={colour} roughness={0.82} />
      </mesh>
      <mesh castShadow position={[0, size[1] + 0.04, 0]}>
        <boxGeometry args={[size[0] + 0.06, 0.08, size[2] + 0.06]} />
        <meshStandardMaterial color={roof} roughness={0.9} />
      </mesh>
    </group>
  );
}

function Tree({ position, scale = 1 }: { position: Vec3; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow position={[0, 0.28, 0]}><cylinderGeometry args={[0.07, 0.1, 0.56, 7]} /><meshStandardMaterial color="#7a5638" roughness={1} /></mesh>
      <mesh castShadow position={[0, 0.74, 0]}><coneGeometry args={[0.34, 0.72, 7]} /><meshStandardMaterial color="#4f8060" roughness={0.93} /></mesh>
    </group>
  );
}

const TREE_POSITIONS: Vec3[] = [
  [-4.25, 0, 0.72], [-3.85, 0, 0.4], [-3.28, 0, 0.66], [-2.82, 0, 1.22], [-2.46, 0, 1.55], [-2.12, 0, 0.83],
  [-1.86, 0, 2.17], [-1.38, 0, 1.86], [-0.92, 0, 2.54], [-0.35, 0, 2.3], [0.34, 0, 2.66], [0.88, 0, 2.34],
  [1.32, 0, 2.93], [1.77, 0, 2.43], [2.12, 0, 3.26], [2.72, 0, 3.04], [3.28, 0, 3.34], [3.93, 0, 2.96],
  [4.15, 0, 2.08], [4.24, 0, 1.36], [3.87, 0, 0.68], [3.58, 0, 0.15], [3.93, 0, -0.47], [3.22, 0, -1.46],
  [2.55, 0, -1.86], [1.72, 0, -2.54], [1.06, 0, -2.26], [-1.95, 0, -2.94], [-2.55, 0, -2.48], [-3.28, 0, -1.78],
];

function TreeField({ progress }: { progress: number }) {
  const trunks = useRef<InstancedMesh>(null);
  const crowns = useRef<InstancedMesh>(null);
  const visibleTrees = Math.max(11, Math.min(TREE_POSITIONS.length, 11 + Math.round(progress * 19)));
  const dummy = useMemo(() => new Object3D(), []);
  useLayoutEffect(() => {
    [trunks.current, crowns.current].forEach((mesh, meshIndex) => {
      if (!mesh) return;
      TREE_POSITIONS.forEach((position, index) => {
        const scale = 0.58 + (index % 4) * 0.1;
        dummy.position.set(...position);
        dummy.position.y = meshIndex ? 0.63 * scale : 0.25 * scale;
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        mesh.setMatrixAt(index, dummy.matrix);
      });
      mesh.count = visibleTrees;
      mesh.instanceMatrix.needsUpdate = true;
    });
  }, [dummy, visibleTrees]);
  return (
    <group>
      <instancedMesh ref={trunks} args={[undefined, undefined, TREE_POSITIONS.length]} castShadow>
        <cylinderGeometry args={[0.07, 0.1, 0.56, 7]} />
        <meshStandardMaterial color="#785638" roughness={1} />
      </instancedMesh>
      <instancedMesh ref={crowns} args={[undefined, undefined, TREE_POSITIONS.length]} castShadow>
        <coneGeometry args={[0.34, 0.72, 7]} />
        <meshStandardMaterial color="#4c8060" roughness={0.93} />
      </instancedMesh>
    </group>
  );
}

function IslandTerrain() {
  const rocks: Array<{ position: Vec3; scale: Vec3 }> = [
    { position: [-4.85, -0.16, 0.75], scale: [0.42, 0.24, 0.48] }, { position: [-4.46, -0.18, -1.8], scale: [0.48, 0.28, 0.36] },
    { position: [-3.25, -0.17, -3.62], scale: [0.5, 0.23, 0.38] }, { position: [-1.25, -0.16, -4.02], scale: [0.56, 0.26, 0.42] },
    { position: [1.15, -0.17, -3.92], scale: [0.46, 0.24, 0.5] }, { position: [3.56, -0.17, -3.05], scale: [0.5, 0.27, 0.4] },
    { position: [4.86, -0.17, -0.82], scale: [0.43, 0.26, 0.46] }, { position: [4.65, -0.17, 1.86], scale: [0.52, 0.25, 0.38] },
    { position: [3.36, -0.16, 3.75], scale: [0.55, 0.26, 0.41] }, { position: [0.72, -0.16, 4.08], scale: [0.46, 0.27, 0.48] },
    { position: [-2.12, -0.16, 3.72], scale: [0.58, 0.25, 0.4] },
  ];
  return (
    <group>
      <mesh receiveShadow position={[0, -0.5, 0]}><cylinderGeometry args={[5.75, 6.15, 0.42, 64]} /><meshStandardMaterial color="#86c2cf" roughness={0.72} /></mesh>
      <mesh receiveShadow position={[0, -0.29, 0]}><cylinderGeometry args={[5.14, 5.52, 0.27, 64]} /><meshStandardMaterial color="#b8d49a" roughness={0.98} /></mesh>
      <mesh receiveShadow position={[0.15, -0.15, 0.18]} scale={[4.55, 0.23, 4.84]}><sphereGeometry args={[1, 40, 20]} /><meshStandardMaterial color="#c5dca8" roughness={1} /></mesh>
      {rocks.map((rock, index) => <mesh key={index} castShadow receiveShadow position={rock.position} scale={rock.scale}><dodecahedronGeometry args={[1, 0]} /><meshStandardMaterial color={index % 2 ? '#9da8a0' : '#aeb6aa'} roughness={0.96} /></mesh>)}
    </group>
  );
}

function OperaHouse() {
  return (
    <group position={[-0.05, 0.05, -2.55]} rotation={[0, -0.25, 0]}>
      <mesh receiveShadow><boxGeometry args={[1.55, 0.2, 0.85]} /><meshStandardMaterial color="#e7e4dc" roughness={0.85} /></mesh>
      {[[-0.48, 0.27, 0], [0, 0.34, 0], [0.48, 0.27, 0]].map((position, index) => (
        <mesh key={index} castShadow position={position as Vec3} rotation={[0, 0, Math.PI / 2.6]} scale={[0.32, 0.6 + index * 0.08, 0.52]}>
          <sphereGeometry args={[1, 18, 12, 0, Math.PI]} />
          <meshStandardMaterial color="#faf9f3" roughness={0.72} />
        </mesh>
      ))}
    </group>
  );
}

function HarbourBridge() {
  const arch = useMemo(() => new CatmullRomCurve3([
    new Vector3(-2.15, 0.25, -1.72), new Vector3(-1.25, 1.38, -1.72), new Vector3(0, 1.7, -1.72), new Vector3(1.22, 1.38, -1.72), new Vector3(2.15, 0.25, -1.72),
  ]), []);
  const geometry = useMemo(() => arch, [arch]);
  return (
    <group>
      <mesh castShadow><tubeGeometry args={[geometry, 40, 0.08, 8, false]} /><meshStandardMaterial color="#58666b" roughness={0.75} /></mesh>
      {[-2.15, 2.15].map((x) => <mesh key={x} castShadow position={[x, 0.32, -1.72]}><boxGeometry args={[0.18, 0.7, 0.34]} /><meshStandardMaterial color="#607176" roughness={0.8} /></mesh>)}
      <mesh receiveShadow position={[0, 0.2, -1.72]}><boxGeometry args={[4.55, 0.12, 0.48]} /><meshStandardMaterial color="#49545a" roughness={0.9} /></mesh>
    </group>
  );
}

function Airport() {
  const plane = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!plane.current) return;
    plane.current.position.x = -4.05 + Math.sin(clock.getElapsedTime() * 0.45) * 0.26;
    plane.current.position.y = 0.95 + Math.sin(clock.getElapsedTime() * 0.9) * 0.07;
    plane.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.45) * 0.035;
  });
  return (
    <group position={[-3.8, 0, 1.9]}>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0.1, 0]}><planeGeometry args={[2.25, 0.7]} /><meshStandardMaterial color="#68747a" roughness={0.85} /></mesh>
      <mesh position={[0, 0.018, 0]} rotation={[-Math.PI / 2, 0.1, 0]}><planeGeometry args={[1.85, 0.025]} /><meshBasicMaterial color="#f9f9f5" /></mesh>
      <Building position={[-0.62, 0.04, -0.38]} size={[0.7, 0.32, 0.42]} colour="#d5ddd9" roof="#94a7a2" />
      <group ref={plane} position={[-4.05, 0.95, 2.08]} rotation={[0, 0.6, 0.02]}>
        <mesh castShadow scale={[0.47, 0.1, 0.12]}><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color="#f7f5ee" roughness={0.55} /></mesh>
        <mesh castShadow position={[0.04, 0, 0]} scale={[0.12, 0.025, 0.7]}><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#f7f5ee" /></mesh>
        <mesh castShadow position={[-0.4, 0.11, 0]} rotation={[0, 0, 0.2]}><coneGeometry args={[0.14, 0.34, 3]} /><meshStandardMaterial color="#d86745" /></mesh>
      </group>
    </group>
  );
}

function TransportHub() {
  const bus = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!bus.current) return;
    bus.current.position.z = -0.88 + Math.sin(clock.getElapsedTime() * 0.8) * 0.28;
  });
  return (
    <group position={[-0.65, 0, -0.62]}>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2.1, 1.12]} /><meshStandardMaterial color="#59656a" roughness={0.92} /></mesh>
      <Building position={[0.1, 0.02, 0.12]} size={[0.82, 0.58, 0.46]} colour="#e5e8e4" roof="#618c91" />
      <group ref={bus} position={[-0.64, 0.16, -0.88]}><mesh castShadow><boxGeometry args={[0.54, 0.24, 0.2]} /><meshStandardMaterial color="#e5b32b" roughness={0.7} /></mesh><mesh position={[0, -0.15, 0.11]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.06, 0.06, 0.04, 10]} /><meshStandardMaterial color="#263238" /></mesh></group>
    </group>
  );
}

function CentralStation() {
  return (
    <group position={[-1.45, 0, 0.82]} rotation={[0, 0.12, 0]}>
      <mesh castShadow receiveShadow position={[0, 0.26, 0]}><boxGeometry args={[1.72, 0.52, 0.78]} /><meshStandardMaterial color="#b67445" roughness={0.88} /></mesh>
      <mesh castShadow position={[0, 0.68, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1.2, 0.36, 0.58]}><cylinderGeometry args={[0.5, 0.5, 1.42, 12, 1, false, 0, Math.PI]} /><meshStandardMaterial color="#c98652" roughness={0.84} /></mesh>
      <mesh castShadow position={[-0.55, 0.79, 0]}><cylinderGeometry args={[0.08, 0.11, 0.94, 9]} /><meshStandardMaterial color="#aa744b" /></mesh>
      <mesh castShadow position={[-0.55, 1.32, 0]}><coneGeometry args={[0.18, 0.36, 8]} /><meshStandardMaterial color="#6f6f68" /></mesh>
      <mesh receiveShadow position={[0, 0.02, -0.66]}><boxGeometry args={[2.22, 0.06, 0.42]} /><meshStandardMaterial color="#46525a" roughness={0.94} /></mesh>
      <mesh castShadow position={[0.26, 0.18, -0.66]}><boxGeometry args={[0.66, 0.22, 0.2]} /><meshStandardMaterial color="#e1b431" roughness={0.7} /></mesh>
    </group>
  );
}

function HarbourActivity({ reducedMotion }: { reducedMotion: boolean }) {
  const ferry = useRef<Group>(null);
  const sailboat = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const time = clock.getElapsedTime();
    if (ferry.current) {
      ferry.current.position.x = 1.25 + Math.sin(time * 0.35) * 1.15;
      ferry.current.position.z = -2.02 + Math.cos(time * 0.35) * 0.18;
      ferry.current.rotation.y = Math.sin(time * 0.35) * 0.16;
    }
    if (sailboat.current) {
      sailboat.current.position.x = 3.5 + Math.sin(time * 0.25) * 0.32;
      sailboat.current.position.z = -0.45 + Math.cos(time * 0.25) * 0.42;
    }
  });
  return (
    <group>
      <group ref={ferry} position={[1.25, -0.12, -2.02]}><mesh castShadow><boxGeometry args={[0.58, 0.14, 0.22]} /><meshStandardMaterial color="#f4f2e9" /></mesh><mesh castShadow position={[0, 0.12, 0]}><boxGeometry args={[0.33, 0.12, 0.18]} /><meshStandardMaterial color="#e1b431" /></mesh></group>
      <group ref={sailboat} position={[3.5, -0.11, -0.45]}><mesh castShadow><boxGeometry args={[0.34, 0.09, 0.16]} /><meshStandardMaterial color="#f4f2e9" /></mesh><mesh position={[0, 0.34, 0]} rotation={[0, 0, 0.18]}><coneGeometry args={[0.27, 0.62, 3]} /><meshStandardMaterial color="#f7f7f3" side={2} /></mesh></group>
      <group position={[-3.05, -0.12, 2.88]}><mesh castShadow><boxGeometry args={[0.42, 0.09, 0.17]} /><meshStandardMaterial color="#f4f2e9" /></mesh><mesh position={[0, 0.31, 0]} rotation={[0, 0, -0.15]}><coneGeometry args={[0.24, 0.55, 3]} /><meshStandardMaterial color="#f7f7f3" side={2} /></mesh></group>
    </group>
  );
}

function GovernmentQuarter() {
  return (
    <group position={[2.7, 0, -0.8]}>
      <Building position={[0, 0.03, 0]} size={[1.34, 0.74, 0.72]} colour="#f1eee5" roof="#b7c3c0" />
      <mesh castShadow position={[0, 0.45, 0.39]}><boxGeometry args={[0.72, 0.38, 0.08]} /><meshStandardMaterial color="#d3a638" roughness={0.78} /></mesh>
      {[-0.43, -0.14, 0.14, 0.43].map((x) => <mesh key={x} position={[x, 0.42, 0.43]}><boxGeometry args={[0.1, 0.33, 0.04]} /><meshStandardMaterial color="#536a75" /></mesh>)}
      <Tree position={[-0.86, 0, -0.32]} scale={0.82} /><Tree position={[0.88, 0, -0.26]} scale={0.72} />
    </group>
  );
}

function Suburbs({ progress }: { progress: number }) {
  const homes: Array<{ position: Vec3; colour: string }> = [
    { position: [1.88, 0.04, 1.62], colour: '#e5b083' }, { position: [2.57, 0.04, 1.48], colour: '#c9d7cb' }, { position: [3.25, 0.04, 1.7], colour: '#e7d5aa' },
    { position: [3.85, 0.04, 1.38], colour: '#d7d8dc' }, { position: [2.1, 0.04, 2.37], colour: '#d0b487' }, { position: [2.78, 0.04, 2.35], colour: '#b8d0c2' },
    { position: [3.45, 0.04, 2.53], colour: '#d7c8b6' }, { position: [3.92, 0.04, 2.78], colour: '#c8d4da' }, { position: [1.5, 0.04, 2.84], colour: '#e5d6a7' },
    { position: [2.26, 0.04, 3.15], colour: '#d7d8dc' }, { position: [2.93, 0.04, 3.26], colour: '#e2bb9e' }, { position: [3.55, 0.04, 3.31], colour: '#c6d8cc' },
  ];
  return (
    <group>
      {homes.map((home, index) => (
        <group key={index} visible={index < 4 || progress >= 0.3 || index > 8 && progress >= 0.65}>
          <Building position={home.position} size={[0.48 + (index % 3) * 0.08, 0.38 + (index % 2) * 0.08, 0.48 + (index % 2) * 0.08]} colour={home.colour} roof={index % 3 ? '#8c6251' : '#556876'} />
          <mesh castShadow position={[home.position[0], 0.5 + (index % 2) * 0.04, home.position[2]]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.42, 0.34, 4]} /><meshStandardMaterial color={index % 3 ? '#a45b45' : '#53636a'} roughness={0.9} /></mesh>
        </group>
      ))}
    </group>
  );
}

function Newcomer({ stage, reducedMotion }: { stage: JourneyStageId; reducedMotion: boolean }) {
  const character = useRef<Group>(null);
  const target = useRef(new Vector3(...SYDNEY_STAGE_CONFIG[stage].character));
  useEffect(() => { target.current.set(...SYDNEY_STAGE_CONFIG[stage].character); }, [stage]);
  useFrame(({ clock }, delta) => {
    if (!character.current) return;
    character.current.position.lerp(target.current, reducedMotion ? 1 : 1 - Math.exp(-delta * 2.5));
    character.current.position.y = 0.05 + (reducedMotion ? 0 : Math.sin(clock.getElapsedTime() * 1.8) * 0.025);
    character.current.rotation.y += (0.25 - character.current.rotation.y) * Math.min(1, delta * 2);
  });
  return (
    <group ref={character} position={SYDNEY_STAGE_CONFIG[stage].character}>
      <mesh castShadow position={[0, 0.52, 0]}><sphereGeometry args={[0.16, 14, 12]} /><meshStandardMaterial color="#c88e6d" roughness={0.8} /></mesh>
      <mesh castShadow position={[0, 0.28, 0]}><capsuleGeometry args={[0.13, 0.25, 6, 10]} /><meshStandardMaterial color="#285674" roughness={0.8} /></mesh>
      <mesh castShadow position={[0.16, 0.28, 0.05]}><boxGeometry args={[0.12, 0.21, 0.1]} /><meshStandardMaterial color="#e0ac38" roughness={0.8} /></mesh>
    </group>
  );
}

export default function SydneyScene({ stage, progress, completedStageIds, onStageChange, reducedMotion, shadows }: {
  stage: JourneyStageId;
  progress: number;
  completedStageIds: JourneyStageId[];
  onStageChange: (stage: JourneyStageId) => void;
  reducedMotion: boolean;
  shadows: boolean;
}) {
  const routeRoad = useMemo(() => [
    new Vector3(-4.1, -0.17, 1.85), new Vector3(-2.4, -0.16, 0.9), new Vector3(-0.7, -0.16, -0.55), new Vector3(1.15, -0.16, -0.75), new Vector3(2.7, -0.16, 1.2), new Vector3(3.3, -0.16, 2.65),
  ], []);
  const crossRoad = useMemo(() => [new Vector3(-2.2, -0.155, -2.15), new Vector3(-1.35, -0.15, -0.6), new Vector3(-0.45, -0.15, 0.25), new Vector3(0.6, -0.15, 0.4), new Vector3(1.95, -0.15, 0.1), new Vector3(3.8, -0.15, -0.75)], []);
  const neighbourhoodRoad = useMemo(() => [new Vector3(1.45, -0.15, 1.1), new Vector3(2.1, -0.15, 1.92), new Vector3(3.55, -0.15, 1.8), new Vector3(3.78, -0.15, 2.92), new Vector3(2.45, -0.15, 3.32), new Vector3(1.65, -0.15, 2.65)], []);
  const skyline = useMemo(() => [
    { position: [-2.0, 0.02, -2.48] as Vec3, size: [0.38, 1.06, 0.42] as Vec3 }, { position: [-1.63, 0.02, -2.92] as Vec3, size: [0.46, 1.62, 0.48] as Vec3 }, { position: [-1.18, 0.02, -2.6] as Vec3, size: [0.34, 1.12, 0.4] as Vec3 },
    { position: [-0.75, 0.02, -3.12] as Vec3, size: [0.43, 1.94, 0.45] as Vec3 }, { position: [-0.27, 0.02, -2.84] as Vec3, size: [0.32, 1.32, 0.36] as Vec3 }, { position: [0.19, 0.02, -3.14] as Vec3, size: [0.42, 1.7, 0.42] as Vec3 },
    { position: [0.64, 0.02, -2.72] as Vec3, size: [0.37, 1.15, 0.42] as Vec3 }, { position: [1.08, 0.02, -3.08] as Vec3, size: [0.46, 1.8, 0.46] as Vec3 }, { position: [1.54, 0.02, -2.66] as Vec3, size: [0.3, 1.08, 0.35] as Vec3 },
    { position: [1.85, 0.02, -2.98] as Vec3, size: [0.38, 1.44, 0.4] as Vec3 }, { position: [-2.4, 0.02, -2.1] as Vec3, size: [0.3, 0.76, 0.36] as Vec3 }, { position: [2.22, 0.02, -2.4] as Vec3, size: [0.34, 0.96, 0.38] as Vec3 },
  ], []);
  return (
    <group rotation={[0, -0.13, 0]}>
      <SceneEnvironment shadows={shadows} />
      <CameraController stage={stage} reducedMotion={reducedMotion} />
      <IslandTerrain />
      <Line points={routeRoad} color="#687176" lineWidth={6} />
      <Line points={routeRoad} color="#dce1dd" lineWidth={0.75} dashed dashScale={8} dashSize={0.24} gapSize={0.18} />
      <Line points={crossRoad} color="#727b7e" lineWidth={4.5} />
      <Line points={crossRoad} color="#e7e9e3" lineWidth={0.5} dashed dashScale={7} dashSize={0.2} gapSize={0.16} />
      <Line points={neighbourhoodRoad} color="#727b7e" lineWidth={4.2} />
      <Line points={neighbourhoodRoad} color="#e7e9e3" lineWidth={0.5} dashed dashScale={7} dashSize={0.2} gapSize={0.16} />

      <group onClick={() => onStageChange('before_arrival')}><Airport /></group>
      <group onClick={() => onStageChange('first_day')}><TransportHub /><CentralStation /><OperaHouse />{skyline.map((building, index) => <Building key={index} {...building} colour={index % 3 === 0 ? '#d2e0e0' : index % 2 ? '#dce4e2' : '#eae6de'} roof="#a7b5ba" />)}<mesh castShadow position={[-0.75, 1.8, -3.12]}><cylinderGeometry args={[0.1, 0.1, 1.42, 12]} /><meshStandardMaterial color="#e5dfd2" /></mesh><mesh castShadow position={[-0.75, 2.58, -3.12]}><coneGeometry args={[0.08, 0.34, 10]} /><meshStandardMaterial color="#c78d23" /></mesh><HarbourBridge /></group>
      <group onClick={() => onStageChange('first_week')}><GovernmentQuarter /></group>
      <group onClick={() => onStageChange('when_needed')}><Suburbs progress={progress} /></group>

      {JOURNEY_STAGES.map((item) => <StageZone key={item.id} id={item.id} label={item.label} active={stage === item.id} completed={completedStageIds.includes(item.id)} onSelect={onStageChange} />)}
      <JourneyRoute stage={stage} completedStageIds={completedStageIds} reducedMotion={reducedMotion} />
      <Newcomer stage={stage} reducedMotion={reducedMotion} />
      <HarbourActivity reducedMotion={reducedMotion} />
      <TreeField progress={progress} />
    </group>
  );
}
