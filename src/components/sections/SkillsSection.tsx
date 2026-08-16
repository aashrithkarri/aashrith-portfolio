import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Bot, Cloud, Code, Workflow, Layers, CheckCircle2 } from 'lucide-react';
import { resumeData } from '../../data/resumeData';

export const SkillsSection: React.FC = () => {
  const { skills } = resumeData;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'AI & GenAI',
    'LLM Platforms & APIs',
    'Vector DBs & Cloud',
    'Full Stack & Languages',
    'Automation & Tools'
  ];

  const filteredSkills = selectedCategory === 'All'
    ? skills
    : skills.filter(skill => skill.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI & GenAI':
        return <Bot className="w-4 h-4 text-cyan-400" />;
      case 'LLM Platforms & APIs':
        return <Cpu className="w-4 h-4 text-indigo-400" />;
      case 'Vector DBs & Cloud':
        return <Cloud className="w-4 h-4 text-sky-400" />;
      case 'Full Stack & Languages':
        return <Code className="w-4 h-4 text-emerald-400" />;
      case 'Automation & Tools':
        return <Workflow className="w-4 h-4 text-amber-400" />;
      default:
        return <Layers className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative bg-[#07090e]">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel-glow border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Categorized Technical <span className="text-cyan-400">Skills & Tooling</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Comprehensive tech stack spanning LLM agentic architectures, RAG vector pipelines, full-stack React & Spring Boot, and enterprise workflow automation.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none max-w-full px-1">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400 shadow-lg shadow-cyan-500/20 scale-105'
                    : 'glass-panel text-gray-400 hover:text-gray-200 hover:border-gray-700 border border-transparent'
                }`}
              >
                {getCategoryIcon(cat)}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`glass-panel p-4 rounded-2xl border transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between group ${
                  skill.featured
                    ? 'border-cyan-500/40 bg-gradient-to-b from-cyan-950/20 via-transparent to-transparent'
                    : 'border-white/5 hover:border-cyan-500/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-cyan-400/90 font-medium">
                      {skill.category}
                    </span>
                    {skill.featured && (
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                        Core
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </h3>
                </div>

                {/* Level Progress Bar */}
                <div className="mt-4 pt-2 border-t border-white/5">
                  <div className="flex justify-between items-center text-xs mb-1.5 font-mono">
                    <span className="text-gray-400">Proficiency</span>
                    <span className="text-cyan-400 font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden p-[1px]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-500 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
