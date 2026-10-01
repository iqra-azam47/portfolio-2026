import React from 'react';
import { Terminal, GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';
import { TIMELINE, PERSONAL_INFO } from '../data/portfolioData';

export const Journey: React.FC = () => {
  return (
    <section id="journey" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative border-t border-slate-800/40">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/30 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <Terminal className="w-3.5 h-3.5" />
            <span>04 // ACADEMIC PROGRESSION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
            Education & Journey
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            Rigorous undergraduate foundation in computer science paired with continuous hands-on architecture development.
          </p>
        </div>

        {/* Education Highlight Card */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-purple-500/30 bg-gradient-to-r from-[#111425]/80 via-[#0e1220]/80 to-[#0c1322]/80 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6 mb-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-purple-500/20 text-purple-300">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <span className="text-xs font-mono text-purple-300 uppercase tracking-wider">
                  Degree in Progress
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white font-display">
                BS Computer Science
              </h3>
              <p className="text-slate-300 font-medium text-sm">
                {PERSONAL_INFO.education.university}
              </p>
            </div>

            <div className="flex flex-col md:items-end text-xs font-mono space-y-1.5 text-slate-400">
              <div className="flex items-center gap-1.5 text-cyan-300">
                <Calendar className="w-3.5 h-3.5" />
                <span>{PERSONAL_INFO.education.period} (Final Year)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>

          {/* Core Coursework Badges */}
          <div>
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>Core Academic Coursework</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {[
                'Data Structures & Algorithms',
                'Operating Systems',
                'Computer Networks',
                'Database Systems',
                'Artificial Intelligence',
                'Web Engineering',
                'Mobile Application Development',
                'Software Design & Architecture',
              ].map((course) => (
                <span
                  key={course}
                  className="px-3 py-1.5 rounded-xl bg-[#14182a] border border-slate-700/60 text-xs font-mono text-slate-300 hover:text-white hover:border-purple-400/50 transition-colors"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline Sequence */}
        <div className="relative pl-6 sm:pl-8 border-l border-slate-800 space-y-10">
          {TIMELINE.map((item, index) => (
            <div key={index} className="relative group">
              {/* Timeline Marker Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#0a0d18] border-2 border-purple-500 shadow-[0_0_8px_#a855f7] group-hover:scale-125 transition-transform" />

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="px-2.5 py-0.5 rounded bg-purple-950/50 border border-purple-500/30 text-purple-300">
                    {item.period}
                  </span>
                  <span className="text-slate-400 font-medium">
                    {item.organization}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white font-display">
                  {item.title}
                </h4>

                <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                  {item.description}
                </p>

                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#101424] border border-slate-800 text-slate-400">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
