import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface OrbitingBadgesProps {
  domains: string[];
}

export const OrbitingBadges: React.FC<OrbitingBadgesProps> = ({ domains }) => {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const clock = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = clock * 0.25;
    }
  });

  const radius = 2.8;

  return (
    <group ref={groupRef}>
      {domains.map((domain, index) => {
        const angle = (index / domains.length) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(angle * 2) * 0.4;

        return (
          <group key={domain} position={[x, y, z]}>
            <Html center distanceFactor={10}>
              <div className="px-3 py-1.5 rounded-full glass-panel-glow border border-cyan-400/40 text-cyan-300 text-xs font-mono font-bold tracking-wider whitespace-nowrap shadow-lg select-none hover:scale-110 transition-transform duration-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                {domain}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
