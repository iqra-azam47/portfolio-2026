import React, { useEffect, useRef } from 'react';
import { X, ExternalLink, ShieldAlert, Cpu, Server, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import { Project } from '../types/portfolio';
import { RenderWakeupTooltip } from './RenderWakeupTooltip';
import { GithubIcon } from './Icons';

interface ProjectCaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({ project, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#04060a]/80 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div 
        ref={modalRef}
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#0c0f1c] border border-slate-700/80 rounded-2xl shadow-2xl overflow-y-auto flex flex-col focus:outline-none"
      >
        {/* Top Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#0d1122]/95 backdrop-blur-md border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-md bg-purple-500/20 text-purple-300 text-xs font-mono font-medium">
              {project.role}
            </span>
            {project.isDeployed ? (
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono text-emerald-300 bg-emerald-950/40 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live Deployed</span>
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded text-[11px] font-mono text-amber-300 bg-amber-950/40 border border-amber-500/30">
                Code Repository (Not Deployed)
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            aria-label="Close Case Study Dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Title & Tagline */}
          <div className="space-y-2">
            <h3 id="case-study-title" className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              {project.title}
            </h3>
            <p className="text-base text-slate-300 font-medium leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1 border-b border-slate-800/80 pb-6">
            {project.isDeployed && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-medium text-xs sm:text-sm shadow-md shadow-purple-600/25 flex items-center gap-2 transition-all active:scale-95"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center gap-2 transition-all active:scale-95 ${
                !project.isDeployed
                  ? 'bg-purple-600 hover:bg-purple-500 text-white border-purple-400 shadow-lg shadow-purple-600/25'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-200 border-slate-700'
              }`}
            >
              <GithubIcon className="w-4 h-4" />
              <span>{project.isDeployed ? 'View Source Code' : 'View Code on GitHub'}</span>
            </a>

            {project.isDeployed && (
              <div className="ml-auto">
                <RenderWakeupTooltip />
              </div>
            )}
          </div>

          {/* Medical Disclaimer if applicable */}
          {project.disclaimer && (
            <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/40 text-xs text-amber-200/90 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <strong className="block font-semibold text-amber-300 mb-0.5">Medical & Academic Notice</strong>
                {project.disclaimer}
              </div>
            </div>
          )}

          {/* Architecture Summary & System Flow */}
          <div className="space-y-3">
            <h4 className="text-sm font-mono text-purple-400 uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>Architecture & Data Flow</span>
            </h4>
            <div className="p-4 sm:p-5 rounded-xl bg-[#090b14] border border-slate-800 font-mono text-xs sm:text-sm text-slate-300 leading-relaxed shadow-inner">
              {project.architectureSummary}
            </div>
          </div>

          {/* Core Engineering Differentiators */}
          <div className="space-y-3">
            <h4 className="text-sm font-mono text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              <span>Key Technical Highlights</span>
            </h4>
            <div className="grid grid-cols-1 gap-3">
              {project.keyHighlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-300 leading-relaxed">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Security & Defensive Controls */}
          <div className="space-y-3">
            <h4 className="text-sm font-mono text-blue-400 uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              <span>Security & Defensive Engineering</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.securityEngineering.map((sec, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/80 text-xs text-slate-300 leading-relaxed flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                  <span>{sec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Technologies Implemented */}
          <div className="space-y-3">
            <h4 className="text-sm font-mono text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Server className="w-4 h-4" />
              <span>Verified Technologies Implemented</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech.name}
                  className="px-3 py-1 rounded-lg bg-[#141828] border border-slate-700/60 text-xs font-mono text-slate-200"
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
