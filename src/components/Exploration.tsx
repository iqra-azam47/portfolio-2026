import React from 'react';
import { Network, ShieldAlert, Lock, Cpu, Lightbulb, Compass, ArrowUpRight } from 'lucide-react';
import { EXPLORATION_AREAS } from '../data/portfolioData';

export const Exploration: React.FC = () => {
  const getTopicIcon = (iconName: string) => {
    switch (iconName) {
      case 'Network': return <Network className="w-5 h-5 text-purple-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-cyan-400" />;
      case 'Lock': return <Lock className="w-5 h-5 text-blue-400" />;
      default: return <Cpu className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="exploration" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative border-t border-slate-800/40">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/30 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <Compass className="w-3.5 h-3.5" />
            <span>06 // TECHNICAL CURIOSITY & FUTURE DIRECTION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
            What I'm Exploring
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            Active areas of study, laboratory experimentation, and independent research inquiries as I prepare for graduate (MS) studies and advanced engineering roles.
          </p>
        </div>

        {/* Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPLORATION_AREAS.map((area) => (
            <div
              key={area.id}
              className="glass-panel rounded-2xl p-6 sm:p-7 border border-slate-800 hover:border-purple-500/40 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 shadow-inner group-hover:scale-105 transition-transform">
                    {getTopicIcon(area.iconName)}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700/60 text-[11px] font-mono text-purple-300">
                    {area.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors font-display">
                  {area.title}
                </h3>

                {/* Narrative */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {area.description}
                </p>

                {/* Key Questions / Inquiries */}
                <div className="space-y-2 pt-2">
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-yellow-400" />
                    <span>Inquiries & Investigative Goals</span>
                  </div>
                  <ul className="space-y-1.5">
                    {area.learningFocus.map((focus, idx) => (
                      <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                        <span className="text-cyan-400 font-mono mt-0.5">›</span>
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Practical Grounding Footer */}
              <div className="pt-4 mt-6 border-t border-slate-800/80">
                <div className="text-[11px] font-mono text-slate-400 mb-1">
                  Practical Connection:
                </div>
                <div className="text-xs font-mono text-cyan-300/90 leading-relaxed">
                  {area.practicalApplication}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Academic / Research Aspirations Note */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950/20 via-slate-900/60 to-cyan-950/20 border border-purple-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-white font-display">
              Interested in Research Collaboration or Graduate MS Opportunities?
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
              I am open to discussions with professors, research supervisors, and academic reviewers regarding potential graduate projects in applied machine learning, autonomous cyber defense, and high-assurance architectures.
            </p>
          </div>
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-medium whitespace-nowrap shadow-md shadow-purple-600/20 transition-all active:scale-95 flex items-center gap-2 self-start sm:self-auto"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
