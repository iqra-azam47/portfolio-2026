import React from 'react';
import { ArrowDown, ArrowUpRight, Cpu, ShieldCheck, Server, Sparkles, MapPin, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { HeroCharacter } from './HeroCharacter';

export const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden cyber-grid-bg"
    >
      {/* Subtle Atmospheric Light Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Identity Statement, Copy & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          
          {/* Status Badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/40 border border-purple-500/30 backdrop-blur-md shadow-sm">
              <GraduationCap className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-mono font-medium text-purple-200">
                Final-Year BS Computer Science
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          {/* Main Hero Headline */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-slate-400 text-sm font-mono">
              <span className="text-purple-400">~/iqra-azam</span>
              <span className="text-slate-600">/</span>
              <span>portfolio.sys</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Engineering{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-300">
                Practical AI
              </span>
              , Secure & Modern Software.
            </h1>
          </div>

          {/* Subtitle / Identity Statement */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
            Hi, I'm <strong className="text-white font-semibold">{PERSONAL_INFO.name}</strong> — a CS undergraduate at{' '}
            <span className="text-slate-200 font-medium">University of the Punjab (PUGC)</span>. I specialize in turning complex problems into controlled, working systems — combining machine learning models and defensive security with resilient backend architectures.
          </p>

          {/* Technical Direction Signal Panels (Not a raw skills list) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl pt-2">
            
            {/* Signal 1: AI / ML */}
            <div className="p-3.5 rounded-xl bg-slate-900/50 border border-purple-500/20 hover:border-purple-500/40 transition-colors backdrop-blur-sm group">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="p-1 rounded-md bg-purple-500/20 text-purple-400 group-hover:scale-105 transition-transform">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-white">Applied AI / ML</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-tight">
                Gemini tool calling, multimodal document decoding, deterministic logic guardrails.
              </p>
            </div>

            {/* Signal 2: Cybersecurity */}
            <div className="p-3.5 rounded-xl bg-slate-900/50 border border-cyan-500/20 hover:border-cyan-500/40 transition-colors backdrop-blur-sm group">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="p-1 rounded-md bg-cyan-500/20 text-cyan-400 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-white">Cybersecurity</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-tight">
                Autonomous SOC, RFC 1918 shielding, MITRE ATT&CK alignment, strict RBAC.
              </p>
            </div>

            {/* Signal 3: Backend */}
            <div className="p-3.5 rounded-xl bg-slate-900/50 border border-blue-500/20 hover:border-blue-500/40 transition-colors backdrop-blur-sm group">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="p-1 rounded-md bg-blue-500/20 text-blue-400 group-hover:scale-105 transition-transform">
                  <Server className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-white">Backend Systems</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-tight">
                ASP.NET Core Web API, FastAPI, Flask, PostgreSQL, Docker containers.
              </p>
            </div>

          </div>

          {/* CTAs and Direct Links */}
          <div className="flex flex-wrap items-center gap-4 pt-3 w-full">
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-medium text-sm shadow-lg shadow-purple-600/25 hover:shadow-purple-600/40 transition-all duration-200 active:scale-95 flex items-center gap-2 group"
            >
              <span>Explore My Work</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <a
              href="#contact"
              className="px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/80 hover:border-purple-400/50 text-slate-200 hover:text-white font-medium text-sm transition-all duration-200 active:scale-95 flex items-center gap-2"
            >
              <span>Let's Connect</span>
              <ArrowUpRight className="w-4 h-4 text-purple-400" />
            </a>

            <div className="flex items-center gap-2 ml-auto sm:ml-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-slate-400 hover:text-purple-300 underline decoration-slate-700 underline-offset-4 transition-colors"
              >
                github.com/iqra-azam47
              </a>
            </div>
          </div>

        </div>

        {/* Right Column: Hero Character Visual */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          <div className="w-full relative">
            {/* Visual Micro-Badge at Top of Character */}
            <div className="text-center mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#121626]/80 border border-slate-700/50 text-[11px] font-mono text-slate-300 shadow-sm">
                <Sparkles className="w-3 h-3 text-purple-400" />
                <span>Hover or tap avatar to interact</span>
              </span>
            </div>

            {/* Character Component */}
            <HeroCharacter />
          </div>
        </div>

      </div>
    </section>
  );
};
