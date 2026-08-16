import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Mic, Volume2 } from 'lucide-react';

type AvatarState = 'idle' | 'listening' | 'thinking' | 'speaking';

interface AvatarOrbProps {
  state: AvatarState;
  amplitude: number;
}

export const AvatarOrb: React.FC<AvatarOrbProps> = ({ state, amplitude }) => {
  const getGlowColor = () => {
    switch (state) {
      case 'listening': return 'rgba(16, 185, 129, 0.7)'; // emerald
      case 'thinking':  return 'rgba(245, 158, 11, 0.7)'; // amber
      case 'speaking':  return 'rgba(0, 243, 255, 0.9)';  // electric cyan
      default:          return 'rgba(99, 102, 241, 0.6)'; // indigo
    }
  };

  const getBorderColor = () => {
    switch (state) {
      case 'listening': return 'border-emerald-400 shadow-[0_0_35px_rgba(16,185,129,0.5)]';
      case 'thinking':  return 'border-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.5)]';
      case 'speaking':  return 'border-cyan-400 shadow-[0_0_45px_rgba(0,243,255,0.8)]';
      default:          return 'border-indigo-500/60 shadow-[0_0_25px_rgba(99,102,241,0.3)]';
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      
      {/* Dynamic Radial Ambient Halo */}
      <motion.div
        animate={{
          scale: state === 'speaking' ? [1, 1.2 + amplitude * 0.3, 1] : state === 'listening' ? [1, 1.12, 1] : [1, 1.05, 1],
          opacity: state === 'speaking' ? [0.7, 1, 0.7] : [0.4, 0.7, 0.4]
        }}
        transition={{
          repeat: Infinity,
          duration: state === 'speaking' ? 0.4 : state === 'listening' ? 1.0 : 2.5,
          ease: 'easeInOut'
        }}
        className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${getGlowColor()} 0%, transparent 70%)`,
          filter: 'blur(25px)'
        }}
      />

      {/* Outer Rotating Cyber Tech Ring 1 */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: state === 'speaking' ? 5 : 16, ease: 'linear' }}
        className={`absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full border border-dashed ${
          state === 'speaking' ? 'border-cyan-400 shadow-[0_0_25px_rgba(0,243,255,0.6)]' : 'border-cyan-500/30'
        }`}
      />

      {/* Reverse Rotating Cyber Tech Ring 2 */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: state === 'speaking' ? 7 : 22, ease: 'linear' }}
        className={`absolute w-60 h-60 sm:w-68 sm:h-68 rounded-full border ${
          state === 'speaking' ? 'border-indigo-400/90 shadow-[0_0_20px_rgba(99,102,241,0.5)]' : 'border-indigo-500/20'
        }`}
      />

      {/* Orbiting Tech Particles */}
      {[0, 90, 180, 270].map((angle, i) => (
        <motion.div
          key={i}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 12 + i * 2, ease: 'linear' }}
          className="absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full pointer-events-none"
        >
          <div
            className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#00f3ff] absolute"
            style={{
              top: `${50 + 48 * Math.sin((angle * Math.PI) / 180)}%`,
              left: `${50 + 48 * Math.cos((angle * Math.PI) / 180)}%`
            }}
          />
        </motion.div>
      ))}

      {/* Main Avatar Portrait Container */}
      <div className="relative z-10">
        <motion.div
          animate={{
            scale: state === 'speaking' ? 1 + amplitude * 0.1 : 1,
            y: state === 'speaking' ? [-1, 1, -1] : [0, -3, 0]
          }}
          transition={{
            y: { repeat: Infinity, duration: state === 'speaking' ? 0.35 : 3.5, ease: 'easeInOut' },
            scale: { duration: 0.08 }
          }}
          className={`w-44 h-44 sm:w-52 sm:h-52 rounded-full p-1.5 glass-panel-glow border-2 ${getBorderColor()} shadow-2xl overflow-hidden relative group cursor-pointer`}
        >
          {/* Illustrated Vector Portrait */}
          <img
            src="/avatar.jpg"
            alt="Aashrith Karri AI Avatar"
            className="w-full h-full object-cover rounded-full select-none transform group-hover:scale-105 transition-transform duration-500"
          />

          {/* Holographic Scanline Overlay */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent pointer-events-none animate-pulse" />
        </motion.div>

        {/* Animated Glowing Speech Bubble ("talk") */}
        <motion.div
          animate={{
            scale: state === 'speaking' ? [1, 1.15, 1] : [1, 1.05, 1],
            y: state === 'speaking' ? [-2, 2, -2] : [0, -2, 0]
          }}
          transition={{ repeat: Infinity, duration: state === 'speaking' ? 0.5 : 2.5 }}
          className={`absolute -top-3 -right-3 px-3 py-1 rounded-full glass-panel-glow border text-xs font-mono font-bold flex items-center gap-1.5 shadow-xl backdrop-blur-md ${
            state === 'speaking' ? 'border-cyan-400 text-cyan-300 bg-cyan-950/80 shadow-[0_0_20px_rgba(0,243,255,0.4)]' :
            state === 'listening' ? 'border-emerald-400 text-emerald-300 bg-emerald-950/80' :
            state === 'thinking' ? 'border-amber-400 text-amber-300 bg-amber-950/80' :
            'border-indigo-400/60 text-indigo-300 bg-indigo-950/80'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
          <span>{state === 'speaking' ? 'Talking' : state === 'listening' ? 'Listening' : state === 'thinking' ? 'Thinking' : 'Talk AI'}</span>
        </motion.div>

        {/* Live Audio Equalizer Waveform Bars (shown when avatar is speaking) */}
        {state === 'speaking' && (
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-end gap-1 px-4 py-1.5 rounded-full glass-panel-glow border border-cyan-400/60 shadow-xl bg-[#0d111e]/95 backdrop-blur-md">
            <Volume2 className="w-3.5 h-3.5 text-cyan-400 mr-1 animate-pulse" />
            {[0.4, 0.8, 0.5, 0.9, 0.6, 1.0, 0.4].map((heightFactor, i) => (
              <motion.div
                key={i}
                animate={{
                  height: [8, 22 * heightFactor * (1 + amplitude), 8]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 0.25 + i * 0.05,
                  ease: 'easeInOut'
                }}
                className="w-1 bg-gradient-to-t from-cyan-500 via-sky-400 to-indigo-400 rounded-full shadow-[0_0_8px_#00f3ff]"
              />
            ))}
          </div>
        )}

        {/* Listening Indicator Wave */}
        {state === 'listening' && (
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full glass-panel-glow border border-emerald-400/60 text-emerald-300 text-[11px] font-mono font-bold flex items-center gap-1.5 animate-pulse shadow-xl bg-[#0d111e]/95 backdrop-blur-md">
            <Mic className="w-3.5 h-3.5 text-emerald-400 animate-bounce" />
            <span>Listening to voice...</span>
          </div>
        )}

        {/* Thinking Indicator */}
        {state === 'thinking' && (
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full glass-panel-glow border border-amber-400/60 text-amber-300 text-[11px] font-mono font-bold flex items-center gap-1.5 shadow-xl bg-[#0d111e]/95 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            <span>Searching Gemini RAG...</span>
          </div>
        )}
      </div>

    </div>
  );
};
