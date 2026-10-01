import React, { useState } from 'react';
import { Terminal, Cpu, Server, ShieldCheck, Database, Layout, Wrench, Layers } from 'lucide-react';
import { SKILL_GROUPS, PROJECTS } from '../data/portfolioData';
import { SkillItem } from '../types/portfolio';

export const TechnicalDNA: React.FC = () => {
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // Helper to map icon names
  const getGroupIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className="w-5 h-5 text-purple-400" />;
      case 'Server': return <Server className="w-5 h-5 text-cyan-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-blue-400" />;
      case 'Database': return <Database className="w-5 h-5 text-purple-300" />;
      case 'Layout': return <Layout className="w-5 h-5 text-pink-400" />;
      default: return <Wrench className="w-5 h-5 text-emerald-400" />;
    }
  };

  // Get project title by ID
  const getProjectTitle = (id: string) => {
    const proj = PROJECTS.find((p) => p.id === id);
    return proj ? proj.title : id;
  };

  return (
    <section id="dna" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative border-t border-slate-800/40">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/30 border border-purple-500/30 text-purple-300 text-xs font-mono">
              <Terminal className="w-3.5 h-3.5" />
              <span>03 // EVIDENCE-BASED COMPETENCIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
              Technical DNA
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
              No generic skill claims. Every capability listed below is backed by verified repository implementations and working production code.
            </p>
          </div>

          {/* Project Highlighting Filter Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-400 mr-1 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-purple-400" />
              <span>Filter by System:</span>
            </span>
            <button
              type="button"
              onClick={() => { setSelectedProjectId(null); setActiveSkill(null); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                selectedProjectId === null
                  ? 'bg-purple-600 text-white font-semibold'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              All Skills
            </button>
            {PROJECTS.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => {
                  setSelectedProjectId(selectedProjectId === proj.id ? null : proj.id);
                  setActiveSkill(null);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all truncate max-w-[150px] ${
                  selectedProjectId === proj.id
                    ? 'bg-cyan-600 text-white font-semibold shadow-md shadow-cyan-600/30'
                    : 'bg-[#111526] text-slate-300 hover:text-white border border-slate-800'
                }`}
                title={proj.title}
              >
                {proj.title}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Skill / Relationship Live Insight Box */}
        {activeSkill && (
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-950/40 via-[#0e1220] to-cyan-950/40 border border-purple-500/40 shadow-xl animate-in fade-in duration-150">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono text-purple-300 uppercase tracking-wider block mb-1">
                  Demonstrated Implementation
                </span>
                <h4 className="text-base sm:text-lg font-bold text-white font-display flex items-center gap-2">
                  <span>{activeSkill.name}</span>
                  {activeSkill.detail && (
                    <span className="text-xs font-normal text-slate-300 font-mono">
                      — {activeSkill.detail}
                    </span>
                  )}
                </h4>
              </div>

              {/* Projects where used */}
              <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto">
                <span className="text-xs font-mono text-slate-400 mr-1">Proven in:</span>
                {activeSkill.associatedProjects.map((projId) => (
                  <a
                    key={projId}
                    href="#projects"
                    className="px-2.5 py-1 rounded-md bg-purple-900/40 border border-purple-500/40 text-xs font-mono text-purple-200 hover:bg-purple-800/60 transition-colors"
                  >
                    {getProjectTitle(projId)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Domain Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => {
            return (
              <div
                key={group.id}
                className="glass-panel rounded-2xl p-6 flex flex-col justify-between border border-slate-800 hover:border-slate-700/80 transition-colors"
              >
                <div>
                  {/* Group Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 shadow-inner">
                      {getGroupIcon(group.iconName)}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white font-display">
                        {group.title}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-2 pt-3">
                    {group.skills.map((skill) => {
                      const isHighlighted = selectedProjectId 
                        ? skill.associatedProjects.includes(selectedProjectId)
                        : true;
                      const isSelected = activeSkill?.name === skill.name;

                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => setActiveSkill(isSelected ? null : skill)}
                          className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all duration-150 flex flex-col gap-1 ${
                            isSelected
                              ? 'bg-purple-600/30 border-purple-400 text-white shadow-sm'
                              : isHighlighted
                                ? 'bg-slate-900/60 hover:bg-slate-850 border-slate-800 hover:border-slate-700 text-slate-200'
                                : 'opacity-35 bg-slate-950/40 border-transparent text-slate-500'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium font-mono">{skill.name}</span>
                            <span className="text-[10px] font-mono text-purple-400">
                              {skill.associatedProjects.length} {skill.associatedProjects.length === 1 ? 'proj' : 'projs'}
                            </span>
                          </div>
                          {skill.detail && (
                            <span className="text-[11px] text-slate-400 line-clamp-1">
                              {skill.detail}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 mt-2 border-t border-slate-800/80 text-[11px] font-mono text-slate-500 text-right">
                  Tap skill to view linked repositories
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
