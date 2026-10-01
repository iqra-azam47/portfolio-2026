import React from 'react';
import { Terminal, BrainCircuit, Award, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative border-t border-slate-800/40">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/30 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <Terminal className="w-3.5 h-3.5" />
            <span>01 // BACKGROUND & PHILOSOPHY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
            Who is Iqra?
          </h2>
          <p className="text-slate-400 text-base max-w-2xl">
            A developer who values deterministic control as much as adaptive intelligence.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Narrative Columns */}
          <div className="lg:col-span-7 space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base">
            <p>
              I am a final-year <strong className="text-white">BS Computer Science</strong> undergraduate at the <strong className="text-white">University of the Punjab (Gujranwala Campus)</strong>. Rather than treating programming solely as academic exercises, my primary drive has been building complete, deployable software systems that solve real problems.
            </p>

            <p>
              My work converges across three core domains: <span className="text-purple-300 font-medium">Applied Machine Learning</span>, <span className="text-cyan-300 font-medium">Defensive Cybersecurity</span>, and <span className="text-blue-300 font-medium">Resilient Backend Engineering</span>. When building systems that leverage modern Large Language Models or ML classifiers, I reject simple prompt-wrappers. Instead, I enforce strict architectural separation: AI handles pattern interpretation and recommendations, while deterministic backend code controls business rules, state immutability, and transactional safety.
            </p>

            <p>
              Whether engineering an autonomous Security Operations Center platform with real trained Random Forest telemetry classifiers, designing clinical blood transfusion coordination backends with ASP.NET Core and role-based access control, or developing conversational commerce systems with zero price hallucination, I prioritize verifiable system behavior, clean schemas, and defensible security.
            </p>

            <p className="pt-2 text-slate-400">
              I am actively preparing for the next step in my journey — seeking software engineering opportunities, internships, and planning toward future graduate (MS) studies where I can delve deeper into high-assurance systems, intelligent computing, and defensive technologies.
            </p>

            {/* Quick Principles List */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Deterministic logic over LLM guesswork',
                'Zero credentials in source control',
                'RFC 1918 privacy & threat shielding',
                'Atomic transactional database commits',
                'Strict role domain privilege isolation',
                'Defensive XSS & injection neutralization',
              ].map((principle) => (
                <div key={principle} className="flex items-center gap-2 text-xs font-mono text-slate-300 bg-slate-900/60 border border-slate-800 p-2.5 rounded-lg">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>{principle}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Grounded System Profile Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-panel p-6 rounded-2xl relative overflow-hidden border border-slate-700/60 shadow-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl pointer-events-none" />

              <h3 className="text-xs font-mono text-purple-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <BrainCircuit className="w-4 h-4" />
                <span>Undergraduate Profile</span>
              </h3>

              <div className="space-y-4 text-xs font-mono">
                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">Identity</span>
                  <span className="text-white font-medium">BS CS Undergraduate (Final Year)</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">Institution</span>
                  <span className="text-white text-right font-medium">PUGC (Univ. of the Punjab)</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">Expected Degree</span>
                  <span className="text-cyan-300 font-medium">2023 – 2027</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">Location</span>
                  <span className="text-white font-medium">{PERSONAL_INFO.location}</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">Primary Focus</span>
                  <span className="text-purple-300 font-medium text-right">AI/ML × Security × Backend</span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-slate-800">
                  <span className="text-slate-400">Core Stacks</span>
                  <span className="text-white text-right">ASP.NET Core, FastAPI, Flask, React</span>
                </div>

                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-400">Future Direction</span>
                  <span className="text-emerald-300 font-medium text-right">Industry Dev & Future MS Study</span>
                </div>
              </div>

              {/* Verified Fellowship/Program Highlights */}
              <div className="mt-5 pt-4 border-t border-slate-800/80">
                <div className="text-[11px] font-mono text-slate-400 mb-2 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Selected Program Fellowships</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['Stanford Code in Place', 'Amal Academy Fellowship', 'Aspire Leaders Program', 'McKinsey Forward'].map((prog) => (
                    <span key={prog} className="text-[10px] font-mono px-2 py-1 rounded bg-[#131728] border border-slate-700/60 text-slate-300">
                      {prog}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Quote / Engineering Creed */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-purple-950/20 to-cyan-950/20 border border-slate-800 text-xs text-slate-300 italic leading-relaxed">
              "The test of a software engineer isn't whether they can prompt an AI to write a snippet, but whether they can architect the boundaries that keep the overall system robust, secure, and truthful."
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
