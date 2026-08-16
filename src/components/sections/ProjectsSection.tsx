import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, Trophy, ArrowUpRight, Sparkles } from 'lucide-react';
import { resumeData } from '../../data/resumeData';
import type { Project } from '../../data/resumeData';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const { projects } = resumeData;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 relative bg-[#07090e]">
      {/* Dynamic Background Shader Blob */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel-glow border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Innovative GenAI & <span className="text-cyan-400">Full-Stack Projects</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            End-to-end applications built using LLM agents, RAG vector pipelines, computer vision robotics, and enterprise web stacks.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.12, type: 'spring', stiffness: 300, damping: 20 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 hover:border-cyan-500/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.25)] flex flex-col justify-between relative overflow-hidden"
            >
              {/* Card Gradient Background Accent */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none`} />

              <div className="relative z-10">
                {/* Category & Awards Header */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono font-medium text-cyan-400">
                    {project.category}
                  </span>
                  {project.award && (
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5 shadow-sm">
                      <Trophy className="w-3.5 h-3.5 text-amber-400" />
                      {project.award}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center justify-between gap-2 mb-3">
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0" />
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 max-w-[80%]">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[11px] font-mono text-cyan-300 rounded-lg bg-cyan-500/10 border border-cyan-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="px-2 py-1 text-[10px] font-mono text-gray-400">
                      +{project.tags.length - 4} more
                    </span>
                  )}
                </div>

                {/* Quick Details Trigger CTA */}
                <span className="text-xs font-mono text-cyan-400 font-semibold flex items-center gap-1 group-hover:underline">
                  Details <Sparkles className="w-3 h-3" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Interactive Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
