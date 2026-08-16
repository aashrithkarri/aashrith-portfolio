import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { AgenticSphere } from './AgenticSphere';
import { OrbitingBadges } from './OrbitingBadges';
import { BackgroundParticles } from './BackgroundParticles';
import { CanvasLoader } from './CanvasLoader';

interface NeuralCoreCanvasProps {
  domains: string[];
}

export const NeuralCoreCanvas: React.FC<NeuralCoreCanvasProps> = ({ domains }) => {
  return (
    <div className="w-full h-[380px] sm:h-[450px] md:h-[550px] relative select-none">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00f3ff" />
        <pointLight position={[-10, -10, -5]} intensity={1.2} color="#6366f1" />
        <spotLight position={[0, 10, 0]} intensity={1.0} color="#38bdf8" />

        <Suspense fallback={<CanvasLoader />}>
          <AgenticSphere />
          <OrbitingBadges domains={domains} />
          <BackgroundParticles count={250} />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.8}
          maxPolarAngle={Math.PI / 1.6}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>

      {/* Decorative Glow Ring around Canvas */}
      <div className="absolute inset-0 pointer-events-none bg-radial from-cyan-500/5 via-transparent to-transparent" />
    </div>
  );
};
