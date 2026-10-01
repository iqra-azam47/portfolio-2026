import React, { useState } from 'react';
import { Terminal, Shield, Cpu, Server, ExternalLink, Sparkles, Layers, ShieldCheck } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';
import { RenderWakeupTooltip } from './RenderWakeupTooltip';
import { GithubIcon } from './Icons';

export const ProjectShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const featuredProject = PROJECTS.find((p) => p.id === 'ai-autonomous-soc') || PROJECTS[0];
  const regularProjects = PROJECTS.filter((p) => p.id !== 'ai-autonomous-soc');

  const filteredProjects = selectedCategory === 'all'
    ? regularProjects
    : regularProjects.filter((p) => p.categories.includes(selectedCategory));

  const filterTabs: { label: string; value: ProjectCategory; count: number }[] = [
    { label: 'All Projects', value: 'all', count: PROJECTS.length },
    { label: 'Cybersecurity', value: 'cybersecurity', count: PROJECTS.filter((p) => p.categories.includes('cybersecurity')).length },
    { label: 'AI & ML', value: 'ai-ml', count: PROJECTS.filter((p) => p.categories.includes('ai-ml')).length },
    { label: 'Backend & APIs', value: 'backend', count: PROJECTS.filter((p) => p.categories.includes('backend')).length },
    { label: 'Social Impact', value: 'social-impact', count: PROJECTS.filter((p) => p.categories.includes('social-impact')).length },
  ];

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative border-t border-slate-800/40">
      
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/30 border border-purple-500/30 text-purple-300 text-xs font-mono">
              <Terminal className="w-3.5 h-3.5" />
              <span>02 // CURATED CASE STUDIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
              Selected Systems & Projects
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
              Every system demonstrates verified engineering: strict schemas, real machine learning, deterministic business logic, and defensible security.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0e1220]/80 border border-slate-800 rounded-xl backdrop-blur-md self-start sm:self-auto">
            {filterTabs.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setSelectedCategory(tab.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  selectedCategory === tab.value
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/25'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] font-mono px-1 rounded ${selectedCategory === tab.value ? 'bg-purple-800 text-purple-200' : 'bg-slate-800 text-slate-400'}`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* FEATURED ASYMMETRIC SHOWCASE: AI Autonomous SOC */}
        {/* ========================================================================= */}
        {(selectedCategory === 'all' || selectedCategory === 'cybersecurity' || selectedCategory === 'ai-ml') && (
          <div className="glass-panel rounded-3xl p-6 sm:p-10 relative overflow-hidden border border-purple-500/30 shadow-2xl bg-gradient-to-b from-[#111425]/90 to-[#0a0d18]/90">
            {/* Top Atmospheric Ambient Glow */}
            <div className="absolute top-0 right-0 w-[450px] h-[300px] bg-gradient-to-bl from-purple-600/15 via-cyan-500/10 to-transparent rounded-bl-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              
              {/* Left Column: Featured Project Deep Narrative */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Meta Header */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-mono font-medium flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                    <span>Featured Flagship Architecture</span>
                  </span>

                  <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300">
                    Solo Project
                  </span>

                  <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-mono text-emerald-300 bg-emerald-950/40 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Live on Render</span>
                  </span>

                  <div className="ml-auto">
                    <RenderWakeupTooltip />
                  </div>
                </div>

                {/* Title & Tagline */}
                <div>
                  <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-display tracking-tight mb-2">
                    {featuredProject.title}
                  </h3>
                  <p className="text-sm sm:text-base font-mono text-cyan-300">
                    {featuredProject.tagline}
                  </p>
                </div>

                {/* Core Description */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Bridging the gap between <strong>Machine Learning</strong>, <strong>Defensive Cybersecurity</strong>, and <strong>Enterprise API Architecture</strong>. An autonomous Security Operations Center platform that ingests live telemetry, normalizes network events, detects attacks using real trained ML models, correlates sliding-window kill chains, and calculates deterministic multi-factor risk scores (0–100) before agentic AI triage.
                </p>

                {/* Key Technical Highlights Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-[#090b14]/70 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span><strong>Deterministic 0–100 Risk Engine:</strong> LLM never fabricates severity. Risk is computed mathematically by backend logic.</span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#090b14]/70 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
                    <Cpu className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span><strong>Real Scikit-Learn Pipeline:</strong> Random Forest + Isolation Forest serialized via joblib classifying 11 flow dimensions.</span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#090b14]/70 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
                    <Shield className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span><strong>RFC 1918 Privacy Shield:</strong> Intranet subnets are strictly blocked from leaking to external threat intelligence APIs.</span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#090b14]/70 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
                    <Server className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>6 Attack Simulation Scenarios:</strong> Brute force, port scan, SQL injection/web attack, Tor login, privilege escalation, data exfiltration.</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={featuredProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-medium text-xs sm:text-sm shadow-lg shadow-purple-600/30 flex items-center gap-2 transition-all active:scale-95"
                  >
                    <span>Launch Live SOC Console</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <a
                    href={featuredProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-medium text-xs sm:text-sm flex items-center gap-2 transition-all active:scale-95"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View GitHub Repository</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setActiveModalProject(featuredProject)}
                    className="px-4 py-3 text-xs sm:text-sm font-mono text-purple-300 hover:text-white underline decoration-purple-500/50 underline-offset-4 transition-colors"
                  >
                    Architecture Specs →
                  </button>
                </div>

              </div>

              {/* Right Column: Architectural Flow Diagram Mockup */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-5 rounded-2xl bg-[#090b14] border border-slate-800 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                      <Layers className="w-4 h-4 text-purple-400" />
                      <span>Telemetry Pipeline Topology</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30">
                      RFC 3164 / 5424 Ready
                    </span>
                  </div>

                  {/* Flow Steps */}
                  <div className="space-y-2 text-xs font-mono">
                    <div className="p-2.5 rounded-lg bg-[#121626] border border-slate-700/60 flex items-center justify-between">
                      <span className="text-slate-400">1. Ingestion Engine</span>
                      <span className="text-purple-300">Syslog / JSON / CSV</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[#121626] border border-slate-700/60 flex items-center justify-between">
                      <span className="text-slate-400">2. Feature Extractor</span>
                      <span className="text-cyan-300">11-D Numerical Flows</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[#121626] border border-slate-700/60 flex items-center justify-between">
                      <span className="text-slate-400">3. Hybrid ML Analysis</span>
                      <span className="text-blue-300">Random Forest + Isolation Forest</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[#121626] border border-slate-700/60 flex items-center justify-between">
                      <span className="text-slate-400">4. Correlation Engine</span>
                      <span className="text-yellow-300">15-Min Sliding Window</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[#121626] border border-slate-700/60 flex items-center justify-between">
                      <span className="text-slate-400">5. Multi-Factor Risk</span>
                      <span className="text-rose-400">Score: 0 to 100 (Deterministic)</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-[#121626] border border-slate-700/60 flex items-center justify-between">
                      <span className="text-slate-400">6. Agentic SOC Analyst</span>
                      <span className="text-emerald-400">Gemini (Simulated Containment)</span>
                    </div>
                  </div>

                  {/* Technology Badges in Featured Card */}
                  <div className="pt-2 border-t border-slate-800 flex flex-wrap gap-1.5">
                    {featuredProject.technologies.map((t) => (
                      <span key={t.name} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                        {t.name}
                      </span>
                    ))}
                  </div>

                </div>
              </div>

            </div>

          </div>
        )}

        {/* ========================================================================= */}
        {/* OTHER SELECTED PROJECTS GRID */}
        {/* ========================================================================= */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white font-display">
              {selectedCategory === 'all' ? 'Additional Production Systems' : `Category: ${selectedCategory.toUpperCase()}`}
            </h3>
            <span className="text-xs font-mono text-slate-400">
              Showing {filteredProjects.length} Projects
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={(proj) => setActiveModalProject(proj)}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Deep-Dive Case Study Modal */}
      <ProjectCaseStudyModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
