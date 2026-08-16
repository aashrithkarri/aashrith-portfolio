import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Star, Zap, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { resumeData } from '../../data/resumeData';

export const AchievementsCertifications: React.FC = () => {
  const { achievements, certifications } = resumeData;

  const getAchievementIcon = (iconName: string) => {
    switch (iconName) {
      case 'Trophy':
        return <Trophy className="w-6 h-6 text-amber-400" />;
      case 'Award':
        return <Award className="w-6 h-6 text-cyan-400" />;
      case 'Star':
        return <Star className="w-6 h-6 text-indigo-400" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-emerald-400" />;
      default:
        return <Award className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="achievements" className="py-24 relative bg-[#090d16] bg-mesh-radial">
      {/* Glow Orbs */}
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel-glow border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Honors & Certifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Recognitions & <span className="text-cyan-400">Industry Credentials</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            National hackathon titles, teaching excellence accolades, and industry-validated cloud & full-stack credentials.
          </p>
        </div>

        {/* Dual Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Key Achievements */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2 font-mono">
              <Trophy className="w-5 h-5 text-amber-400" />
              Major Achievements & Hackathons
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {achievements.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-panel p-5 rounded-2xl border border-white/5 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between group hover:scale-[1.02]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        {getAchievementIcon(item.icon)}
                      </div>
                      {item.highlight && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          {item.highlight}
                        </span>
                      )}
                    </div>

                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs font-mono text-cyan-400 mt-0.5">
                        {item.organization}
                      </p>
                    </div>

                    <p className="text-gray-300 text-xs leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Verified Certifications */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2 font-mono">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              Verified Industry Certifications
            </h3>

            <div className="space-y-3">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-panel p-4 rounded-2xl border border-white/5 hover:border-emerald-500/40 transition-all duration-300 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                        {cert.title}
                      </h4>
                      <p className="text-xs font-mono text-gray-400">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 text-[10px] font-mono font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-lg shrink-0">
                    {cert.badge}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
