import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { resumeData } from '../../data/resumeData';

export const ExperienceSection: React.FC = () => {
  const { experience } = resumeData;

  return (
    <section id="experience" className="py-24 relative bg-[#090d16] bg-mesh-radial">
      {/* Glow Effects */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel-glow border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Path</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work Experience & <span className="text-cyan-400">Roles</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Proven track record delivering enterprise GenAI solutions, training hundreds of engineers, and working in ML data pipelines.
          </p>
        </div>

        {/* Timeline Stem Container */}
        <div className="relative border-l-2 border-cyan-500/20 ml-4 sm:ml-8 md:ml-32 space-y-12">
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative pl-6 sm:pl-10"
            >
              {/* Timeline Node Point */}
              <div className={`absolute -left-[17px] top-1.5 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                exp.current
                  ? 'bg-cyan-500 border-cyan-300 text-black shadow-lg shadow-cyan-500/50'
                  : 'bg-[#0d111e] border-cyan-500/40 text-cyan-400'
              }`}>
                <Briefcase className="w-3.5 h-3.5" />
              </div>

              {/* Experience Card */}
              <div className={`glass-panel p-6 sm:p-8 rounded-3xl border transition-all duration-300 hover:border-cyan-500/40 ${
                exp.current ? 'border-cyan-500/40 bg-gradient-to-r from-cyan-950/20 via-transparent to-transparent' : 'border-white/5'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          Current Role
                        </span>
                      )}
                    </div>
                    <span className="text-lg font-semibold text-cyan-400 font-mono">
                      @ {exp.company}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-gray-400">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-white/10">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="hidden sm:flex items-center gap-1 text-gray-400">
                        <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-gray-300 text-sm sm:text-base mb-4 leading-relaxed">
                  {exp.description}
                </p>

                {/* Key Achievements Bullet Points */}
                <div className="space-y-2 mb-6">
                  {exp.highlights.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                      <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Chips */}
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/5">
                  <span className="text-[11px] font-mono text-gray-400 mr-2">Stack:</span>
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-[11px] font-mono font-medium text-cyan-300 rounded-lg bg-cyan-500/10 border border-cyan-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
