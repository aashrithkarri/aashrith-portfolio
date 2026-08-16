import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sparkles, Float } from '@react-three/drei';
import * as THREE from 'three';

export const AgenticSphere: React.FC = () => {
  const outerSphereRef = useRef<THREE.Mesh>(null!);
  const innerCoreRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Group>(null!);

  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const clock = state.clock.getElapsedTime();
    const mouseX = state.pointer.x * 0.5;
    const mouseY = state.pointer.y * 0.5;

    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.x = clock * 0.2 + mouseY * 0.2;
      outerSphereRef.current.rotation.y = clock * 0.3 + mouseX * 0.2;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.x = -clock * 0.4;
      innerCoreRef.current.rotation.y = -clock * 0.5;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = clock * 0.15;
      ringRef.current.rotation.x = clock * 0.1;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.8}>
      <group>
        {/* Outer Distorted Fluid Neural Sphere */}
        <mesh
          ref={outerSphereRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.75 : 1.6}
        >
          <sphereGeometry args={[1, 64, 64]} />
          <MeshDistortMaterial
            color={hovered ? '#00f3ff' : '#6366f1'}
            attach="material"
            distort={hovered ? 0.55 : 0.4}
            speed={hovered ? 4.5 : 2.5}
            roughness={0.1}
            metalness={0.8}
            wireframe={false}
            transparent={true}
            opacity={0.85}
          />
        </mesh>

        {/* Inner Glowing Wireframe Core */}
        <mesh ref={innerCoreRef} scale={1.2}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color="#06b6d4"
            wireframe={true}
            emissive="#06b6d4"
            emissiveIntensity={hovered ? 2.0 : 1.2}
            transparent={true}
            opacity={0.6}
          />
        </mesh>

        {/* Orbiting Orbital Ring 1 */}
        <group ref={ringRef}>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[2.2, 0.015, 16, 100]} />
            <meshStandardMaterial
              color="#00f3ff"
              emissive="#00f3ff"
              emissiveIntensity={1.5}
              transparent
              opacity={0.7}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
            <torusGeometry args={[2.5, 0.01, 16, 100]} />
            <meshStandardMaterial
              color="#a855f7"
              emissive="#a855f7"
              emissiveIntensity={1.2}
              transparent
              opacity={0.5}
            />
          </mesh>
        </group>

        {/* Glowing Sparkles Field */}
        <Sparkles
          count={120}
          scale={4.5}
          size={hovered ? 4 : 2.5}
          speed={0.8}
          color={hovered ? '#00f3ff' : '#818cf8'}
        />
      </group>
    </Float>
  );
};
