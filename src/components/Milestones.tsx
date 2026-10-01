import React from 'react';
import { Award, Sparkles, Compass } from 'lucide-react';
import { MILESTONES } from '../data/portfolioData';

export const Milestones: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative border-t border-slate-800/40">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/30 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <Compass className="w-3.5 h-3.5" />
            <span>05 // GROWTH BEYOND CODE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">
            Selected Milestones & Fellowships
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl leading-relaxed">
            Competitive global programs reinforcing ethical leadership, disciplined problem solving, and social impact.
          </p>
        </div>

        {/* Milestones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {MILESTONES.map((item) => (
            <div
              key={item.title}
              className="glass-panel rounded-2xl p-5 border border-slate-800 hover:border-slate-700/80 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 shadow-inner group-hover:scale-105 transition-transform">
                    <Award className="w-4 h-4 text-purple-400" />
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">
                    Fellowship
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors font-display mb-1">
                    {item.title}
                  </h3>
                  <div className="text-xs font-mono text-slate-400">
                    {item.issuer}
                  </div>
                </div>

                <div className="text-[11px] font-mono text-purple-300/90 font-medium">
                  Focus: {item.focus}
                </div>

                <p className="text-xs text-slate-300/90 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Verified Engagement</span>
                <Sparkles className="w-3 h-3 text-yellow-400/70" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
