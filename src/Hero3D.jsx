
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

import { Float, Sparkles } from '@react-three/drei';



function FloatingObject() {
  const objectRef = useRef();

  useFrame((state, delta) => {
    if (objectRef.current) {

      // Automatic rotation
      objectRef.current.rotation.y += delta * 0.3;

      // Follow mouse movement smoothly
      const targetX = state.pointer.y * 0.4;
      const targetY = state.pointer.x * 0.6;

      objectRef.current.rotation.x +=
        (targetX - objectRef.current.rotation.x) * 0.04;

      objectRef.current.rotation.y +=
        (targetY - objectRef.current.rotation.y) * 0.04;
    }
  });

  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={1}
    >
      <mesh ref={objectRef}>
        <torusKnotGeometry args={[1, 0.3, 128, 24]} />

        <meshStandardMaterial
          color="#a78bfa"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

function Hero3D() {
  return (
    <div className="hero-3d">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1} />

        <directionalLight
          position={[3, 3, 3]}
          intensity={3}
        />

        <pointLight
          position={[-3, -2, 2]}
          intensity={2}
          color="#8b5cf6"
        />
        <Sparkles
  count={120}
  scale={[8, 6, 4]}
  size={3}
  speed={0.4}
  opacity={0.7}
  color="#a78bfa"
/>


        <FloatingObject />
      </Canvas>
    </div>
  );
}

export default Hero3D;
