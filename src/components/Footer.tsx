import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#07080e] py-12 px-4 sm:px-6 lg:px-8 relative text-xs font-mono text-slate-400">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Brand & Identity */}
        <div className="flex flex-col items-center sm:items-start space-y-1">
          <div className="flex items-center gap-2 text-white font-display font-bold text-sm">
            <span>{PERSONAL_INFO.name}</span>
            <span className="text-slate-600">/</span>
            <span className="text-xs font-mono text-purple-400 font-normal">CS Undergraduate</span>
          </div>
          <p className="text-slate-500 text-[11px]">
            Built with curiosity, code, and a little chaos.
          </p>
        </div>

        {/* Social & Contact Channels */}
        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-purple-300 transition-colors flex items-center gap-1.5"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-cyan-300 transition-colors flex items-center gap-1.5"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-slate-400 hover:text-emerald-300 transition-colors flex items-center gap-1.5"
            aria-label="Direct Email"
          >
            <Mail className="w-4 h-4" />
            <span className="hidden sm:inline">Email</span>
          </a>
        </div>

        {/* Scroll to Top Button */}
        <div>
          <button
            type="button"
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors flex items-center gap-1.5 text-[11px]"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-3.5 h-3.5 text-purple-400" />
            <span>Top</span>
          </button>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-600 gap-2">
        <div>
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. All systems verified.
        </div>
        <div className="flex items-center gap-1.5">
          <span>Gujranwala, Pakistan</span>
          <span>•</span>
          <span>PUGC CS 2023–2027</span>
        </div>
      </div>
    </footer>
  );
};
