import React from 'react';
import { ArrowUp, Bot } from 'lucide-react';
import { resumeData } from '../../data/resumeData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05070a] border-t border-cyan-500/10 py-10 relative text-gray-400 text-xs font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <p className="text-white font-bold text-sm">
              {resumeData.personalInfo.name} • AI Developer
            </p>
            <p className="text-gray-500 text-[11px]">
              © {new Date().getFullYear()} All rights reserved. Built with React 19, R3F & Tailwind CSS.
            </p>
          </div>
        </div>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="p-3 rounded-xl glass-panel hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 transition-all flex items-center gap-2 hover:scale-105 group"
          title="Back to Top"
        >
          <span>Back to top</span>
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
        </button>

      </div>
    </footer>
  );
};
