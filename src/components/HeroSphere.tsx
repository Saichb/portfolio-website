import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const WireframeSphere = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
      meshRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1.5}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.2, 3]} />
        <meshBasicMaterial
          color="#14B8A6"
          wireframe
          transparent
          opacity={0.25}
        />
      </mesh>
      {/* Inner sphere for depth */}
      <mesh ref={(el) => { if (el) el.rotation.z = Math.PI / 4; }}>
        <icosahedronGeometry args={[1.6, 2]} />
        <meshBasicMaterial
          color="#14B8A6"
          wireframe
          transparent
          opacity={0.1}
        />
      </mesh>
    </Float>
  );
};

const HeroSphere = () => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <WireframeSphere />
      </Canvas>
    </div>
  );
};

export default HeroSphere;

