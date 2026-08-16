import React from 'react';
import { Html, useProgress } from '@react-three/drei';

export const CanvasLoader: React.FC = () => {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="flex flex-col items-center justify-center p-6 rounded-2xl glass-panel border border-cyan-500/30 text-white min-w-[200px]">
        <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20 animate-ping" />
          <div className="w-12 h-12 rounded-full border-2 border-t-cyan-400 border-r-indigo-500 border-b-transparent border-l-transparent animate-spin" />
        </div>
        <p className="text-sm font-semibold tracking-wider text-cyan-400 uppercase mb-1">
          Loading 3D Core
        </p>
        <p className="text-xs font-mono text-cyan-200/80">
          {progress.toFixed(0)}%
        </p>
      </div>
    </Html>
  );
};
