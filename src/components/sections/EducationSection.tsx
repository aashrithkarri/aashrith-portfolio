import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, CheckCircle2 } from 'lucide-react';
import { resumeData } from '../../data/resumeData';

export const EducationSection: React.FC = () => {
  const { education } = resumeData;

  return (
    <section className="py-20 relative bg-[#07090e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel-glow rounded-3xl p-8 sm:p-10 border border-cyan-500/30 relative overflow-hidden bg-gradient-to-r from-cyan-950/30 via-indigo-950/20 to-transparent"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1px] shadow-lg shadow-cyan-500/30 shrink-0">
                  <div className="w-full h-full bg-[#0d111e] rounded-[15px] flex items-center justify-center">
                    <GraduationCap className="w-7 h-7 text-cyan-400" />
                  </div>
                </div>
                <div>
                  <span className="text-xs font-mono text-cyan-400 font-semibold tracking-wider uppercase">
                    Education & Academic Profile
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {education.institution}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 flex items-center gap-1.5 shadow-md">
                  <Award className="w-4 h-4 text-cyan-400" />
                  CGPA: {education.cgpa}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-bold text-cyan-300">
                  {education.degree}
                </h4>
                <p className="text-xs font-mono text-gray-400">
                  {education.period}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                {education.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="glass-panel p-3.5 rounded-xl border border-white/5 flex items-start gap-2.5 text-xs text-gray-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
