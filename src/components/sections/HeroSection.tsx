import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Download, Mail, Award, Users, Cpu, ShieldCheck } from 'lucide-react';
import { NeuralCoreCanvas } from '../3d/NeuralCoreCanvas';
import { resumeData } from '../../data/resumeData';

export const HeroSection: React.FC = () => {
  const { personalInfo } = resumeData;

  const statIcons = [
    <Users className="w-5 h-5 text-cyan-400" />,
    <Award className="w-5 h-5 text-amber-400" />,
    <Cpu className="w-5 h-5 text-indigo-400" />,
    <ShieldCheck className="w-5 h-5 text-emerald-400" />
  ];

  return (
    <section id="about" className="relative min-h-screen pt-28 pb-16 flex items-center bg-mesh-radial overflow-hidden">
      {/* Dynamic Background Glow Elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel-glow border border-cyan-500/30">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono font-medium text-cyan-300 tracking-wide uppercase">
                Available for GenAI & Full-Stack Roles
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Hi, I'm{' '}
                <span className="text-gradient-animated text-glow-cyan">
                  {personalInfo.name}
                </span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 font-mono flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
                {personalInfo.role} & Agentic Systems Architect
              </h2>
            </div>

            {/* Tagline / Bio Summary */}
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl leading-relaxed font-normal">
              {personalInfo.summary}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#contact"
                className="px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 flex items-center justify-center gap-2 group"
              >
                <Mail className="w-4 h-4" />
                Get in Touch
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#projects"
                className="px-6 py-3.5 text-sm font-semibold text-cyan-300 glass-panel hover:bg-cyan-500/10 border border-cyan-500/30 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:border-cyan-400"
              >
                View Projects
              </a>

              <a
                href="/Aashrith_Karri_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Aashrith_Karri_Resume.pdf"
                className="px-5 py-3.5 text-sm font-semibold text-gray-300 glass-panel hover:bg-cyan-500/10 border border-white/10 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 hover:border-cyan-400 hover:text-cyan-300"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                Download CV
              </a>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-cyan-500/15">
              {personalInfo.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05, translateY: -4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  className="glass-panel p-3.5 rounded-xl border border-cyan-500/20 flex flex-col items-start hover:border-cyan-400/60 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all cursor-pointer group"
                >
                  <div className="mb-1 transform group-hover:scale-110 transition-transform">{statIcons[idx]}</div>
                  <span className="text-xl sm:text-2xl font-bold font-mono text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                    {stat.value}
                  </span>
                  <span className="text-[11px] text-gray-400 font-medium">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: 3D Interactive Agentic Core Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative glass-panel rounded-3xl p-2 border border-cyan-500/30 shadow-2xl shadow-cyan-950/50 bg-gradient-to-b from-cyan-500/10 via-transparent to-indigo-500/10">
              <div className="absolute top-3 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
                <span className="text-[10px] font-mono text-cyan-400 tracking-wider uppercase flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  3D AI Core Canvas
                </span>
                <span className="text-[10px] font-mono text-gray-400">
                  Interactive R3F Scene
                </span>
              </div>
              
              <NeuralCoreCanvas domains={personalInfo.orbitDomains} />

              <div className="text-center pb-2">
                <p className="text-[11px] font-mono text-cyan-300/80">
                  💡 Drag to rotate • Hover for neural reactivity
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
