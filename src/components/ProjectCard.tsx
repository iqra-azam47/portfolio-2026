import React from 'react';
import { ExternalLink, Layers } from 'lucide-react';
import { Project } from '../types/portfolio';
import { RenderWakeupTooltip } from './RenderWakeupTooltip';
import { GithubIcon } from './Icons';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenCaseStudy }) => {
  return (
    <article className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between h-full relative group">
      
      {/* Top Meta Bar */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-[#161a2b] border border-slate-700/60 text-[11px] font-mono text-purple-300 font-medium">
              {project.role}
            </span>
            {project.isDeployed ? (
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono text-emerald-300 bg-emerald-950/40 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live</span>
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded text-[10px] font-mono text-amber-300 bg-amber-950/40 border border-amber-500/30">
                Not Deployed
              </span>
            )}
          </div>

          {project.isDeployed && <RenderWakeupTooltip />}
        </div>

        {/* Title & Tagline */}
        <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors font-display mb-2">
          {project.title}
        </h3>
        
        <p className="text-xs font-medium text-cyan-300/90 font-mono mb-3">
          {project.tagline}
        </p>

        {/* Description */}
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5 line-clamp-3">
          {project.description}
        </p>

        {/* Architecture Highlight Snippet */}
        <div className="p-3 rounded-xl bg-[#090b14]/80 border border-slate-800/80 mb-5">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
            <Layers className="w-3 h-3 text-purple-400" />
            <span>Architecture Differentiator</span>
          </div>
          <p className="text-xs text-slate-300 line-clamp-2 font-mono">
            {project.architectureSummary}
          </p>
        </div>

        {/* Technology Badges */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech.name}
              className="px-2.5 py-1 rounded-md bg-[#111526] border border-slate-700/50 text-[11px] font-mono text-slate-300"
            >
              {tech.name}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="px-2 py-1 rounded-md bg-[#111526] border border-slate-700/40 text-[10px] font-mono text-slate-400">
              +{project.technologies.length - 5} more
            </span>
          )}
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {project.isDeployed && project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white text-xs font-medium shadow-md shadow-purple-600/20 flex items-center gap-1.5 transition-all active:scale-95"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ) : (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium shadow-md shadow-purple-600/20 flex items-center gap-1.5 transition-all active:scale-95"
            >
              <span>View Code</span>
              <GithubIcon className="w-3 h-3" />
            </a>
          )}

          {project.isDeployed && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-colors"
              title="View Source on GitHub"
              aria-label={`View ${project.title} source code on GitHub`}
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          className="text-xs font-mono text-purple-400 hover:text-purple-300 underline decoration-purple-500/40 hover:decoration-purple-300 underline-offset-4 transition-colors focus:outline-none"
        >
          Deep Dive →
        </button>
      </div>

    </article>
  );
};
