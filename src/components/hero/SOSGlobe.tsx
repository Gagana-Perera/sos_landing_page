import { useRef, useMemo, Fragment } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Float, Stars, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const PulseNode = ({ position }: { position: [number, number, number] }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(({ clock }) => {
    if (meshRef.current) {
      const s = 1 + Math.sin(clock.getElapsedTime() * 5) * 0.2;
      meshRef.current.scale.set(s, s, s);
    }
  });

  return (
    <mesh position={position} ref={meshRef}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshBasicMaterial color="#00E0FF" transparent opacity={0.8} />
      <pointLight color="#00E0FF" intensity={2} distance={1} />
    </mesh>
  );
};

const ConnectionArc = ({ start, end }: { start: [number, number, number], end: [number, number, number] }) => {
  const curve = useMemo(() => {
    const mid = [
      (start[0] + end[0]) / 2 * 1.5,
      (start[1] + end[1]) / 2 * 1.5,
      (start[2] + end[2]) / 2 * 1.5,
    ] as [number, number, number];
    return new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...start),
      new THREE.Vector3(...mid),
      new THREE.Vector3(...end)
    );
  }, [start, end]);

  const points = curve.getPoints(50);
  
  return (
    <line>
      <bufferGeometry attach="geometry" setFromPoints={points} />
      <lineBasicMaterial attach="material" color="#00E0FF" transparent opacity={0.3} />
    </line>
  );
};

const Globe = () => {
  const globeRef = useRef<THREE.Group>(null);
  
  useFrame(({ clock }) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = clock.getElapsedTime() * 0.1;
    }
  });

  const nodes = useMemo(() => [
    [1.5, 0.5, 0.5],
    [-1.2, 0.8, -0.5],
    [0.5, -1.2, 0.8],
    [-0.5, -0.5, 1.5],
    [0.8, -0.8, -1.2],
  ] as [number, number, number][], []);

  return (
    <group ref={globeRef}>
      <Sphere args={[2, 64, 64]}>
        <meshStandardMaterial 
          color="#001B30" 
          wireframe 
          transparent 
          opacity={0.15} 
          emissive="#00E0FF"
          emissiveIntensity={0.1}
        />
      </Sphere>
      
      {nodes.map((pos, i) => (
        <Fragment key={i}>
          <PulseNode position={pos} />
          {i > 0 && <ConnectionArc start={nodes[0]} end={pos} />}
        </Fragment>
      ))}

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.9, 2, 64]} />
        <meshBasicMaterial color="#00E0FF" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

export const SOSGlobe = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <Globe />
        </Float>
        
        <mesh position={[0, 0, -5]}>
          <sphereGeometry args={[10, 32, 32]} />
          <meshBasicMaterial color="#000000" side={THREE.BackSide} />
        </mesh>
      </Canvas>
    </div>
  );
};
