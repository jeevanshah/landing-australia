import { ContactShadows } from '@react-three/drei';

export default function SceneEnvironment({ shadows }: { shadows: boolean }) {
  return (
    <>
      <color attach="background" args={['#dff2f7']} />
      <fog attach="fog" args={['#dff2f7', 14, 27]} />
      <hemisphereLight args={['#f5fbfd', '#789279', 2.1]} />
      <directionalLight castShadow={shadows} position={[7, 11, 6]} intensity={2.4} shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-bias={-0.0004} />
      {shadows && <ContactShadows position={[0, -0.32, 0]} opacity={0.22} scale={16} blur={2.4} far={4.5} />}
    </>
  );
}
