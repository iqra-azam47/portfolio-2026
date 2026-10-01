import React, { useState, useEffect, useRef } from 'react';
import { Cpu, ShieldCheck, Sparkles, Terminal } from 'lucide-react';

export const HeroCharacter: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);
  const [speechBubble, setSpeechBubble] = useState<string | null>(null);
  const characterRef = useRef<HTMLDivElement>(null);
  const speechTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Smooth mouse tracking for eyes and gentle head tilt (disabled if reduced motion preferred)
  useEffect(() => {
    const mediaQuery = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery && mediaQuery.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!characterRef.current) return;
      const rect = characterRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const dx = (e.clientX - centerX) / (window.innerWidth / 2);
      const dy = (e.clientY - centerY) / (window.innerHeight / 2);

      // Clamp values between -1 and 1
      const clampedX = Math.max(-1, Math.min(1, dx));
      const clampedY = Math.max(-1, Math.min(1, dy));

      setMousePos({ x: clampedX, y: clampedY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleCharacterClick = () => {
    setIsInteracting(true);
    const messages = [
      "Building practical systems! 🚀",
      "Deterministic logic + AI tools ✨",
      "Zero-trust state enforcement 🛡️",
      "CS Undergrad • Building & Exploring 💻",
      "Real ML classifiers over prompt wrappers ⚡",
    ];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    setSpeechBubble(randomMsg);

    if (speechTimeoutRef.current) clearTimeout(speechTimeoutRef.current);
    speechTimeoutRef.current = setTimeout(() => {
      setSpeechBubble(null);
      setIsInteracting(false);
    }, 3200);
  };

  // Pupil offsets based on cursor
  const pupilOffsetX = mousePos.x * 3.5;
  const pupilOffsetY = mousePos.y * 2.5;
  const headTilt = mousePos.x * 3;

  return (
    <div 
      ref={characterRef}
      className="relative flex items-center justify-center select-none w-full max-w-[380px] sm:max-w-[430px] lg:max-w-[460px] mx-auto aspect-square"
      aria-label="Interactive animated illustrated character representing Iqra Azam"
    >
      {/* Background Soft Atmospheric Aura */}
      <div 
        className="absolute inset-4 rounded-full bg-gradient-to-tr from-purple-600/25 via-cyan-500/20 to-blue-600/20 blur-3xl pointer-events-none transition-all duration-700" 
        style={{ transform: isInteracting ? 'scale(1.15)' : 'scale(1)' }}
      />

      {/* Cyber Circuit Circular Ring */}
      <div className="absolute inset-6 rounded-full border border-purple-500/20 pointer-events-none animate-spin" style={{ animationDuration: '45s' }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
      </div>

      {/* Orbiting Holographic Badges */}
      {/* Badge 1: AI / ML */}
      <div className="absolute -top-1 left-2 sm:left-4 z-20 animate-orbit-badge">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0e121e]/85 border border-purple-500/40 backdrop-blur-md shadow-[0_4px_16px_rgba(168,85,247,0.25)] text-xs font-mono text-purple-200">
          <Cpu className="w-3.5 h-3.5 text-purple-400" />
          <span>AI / ML Node</span>
        </div>
      </div>

      {/* Badge 2: Defensive Security */}
      <div className="absolute -bottom-2 right-2 sm:right-4 z-20 animate-orbit-badge-delay">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0e121e]/85 border border-cyan-500/40 backdrop-blur-md shadow-[0_4px_16px_rgba(6,182,212,0.25)] text-xs font-mono text-cyan-200">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
          <span>Zero-Trust State</span>
        </div>
      </div>

      {/* Badge 3: Telemetry Stream Status */}
      <div className="absolute top-1/2 -right-3 -translate-y-1/2 z-20 hidden sm:flex">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#0b0e18]/85 border border-slate-700/50 backdrop-blur-md shadow-sm text-[10px] font-mono text-slate-300">
          <Terminal className="w-3 h-3 text-emerald-400" />
          <span>Telemetry : Active</span>
        </div>
      </div>

      {/* Interactive Speech Bubble */}
      {speechBubble && (
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 z-30 animate-bounce duration-300 w-max max-w-[calc(100vw-32px)] sm:max-w-md">
          <div className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-900/90 to-cyan-950/90 border border-purple-400/60 backdrop-blur-md shadow-xl text-xs sm:text-sm font-medium text-white flex items-center justify-center gap-2 text-center">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin shrink-0" />
            <span>{speechBubble}</span>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 border-solid border-t-purple-800 border-t-8 border-x-transparent border-x-8 border-b-0" />
          </div>
        </div>
      )}

      {/* Main Character SVG */}
      <button 
        type="button"
        onClick={handleCharacterClick}
        className="relative z-10 w-full h-full p-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-full transition-transform duration-300 group"
        title="Click to interact with Iqra's avatar"
        style={{
          transform: `translateY(${mousePos.y * -4}px) rotate(${headTilt}deg)`,
        }}
      >
        <svg 
          viewBox="0 0 400 400" 
          className="w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)] animate-character-float"
          aria-hidden="true"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffdfc9" />
              <stop offset="100%" stopColor="#f5cbb0" />
            </linearGradient>

            <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1a1528" />
              <stop offset="60%" stopColor="#241b35" />
              <stop offset="100%" stopColor="#3b2054" />
            </linearGradient>

            <linearGradient id="hairHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#c084fc" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0.1" />
            </linearGradient>

            <linearGradient id="jacketGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#141724" />
              <stop offset="50%" stopColor="#1b1f33" />
              <stop offset="100%" stopColor="#0f121d" />
            </linearGradient>

            <linearGradient id="headphoneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>

            <linearGradient id="eyesGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#311e47" />
              <stop offset="100%" stopColor="#1a0f26" />
            </linearGradient>

            <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Hair Volume */}
          <path 
            d="M 120 180 C 100 240, 105 310, 130 360 C 145 375, 170 380, 190 380 C 210 380, 235 375, 250 360 C 275 310, 280 240, 260 180 Z" 
            fill="url(#hairGrad)" 
          />

          {/* Shoulders & Futuristic Cyber Jacket */}
          <g id="jacket-body">
            {/* Base Jacket */}
            <path 
              d="M 100 370 C 110 300, 150 280, 200 280 C 250 280, 290 300, 300 370 C 302 385, 290 395, 270 395 L 130 395 C 110 395, 98 385, 100 370 Z" 
              fill="url(#jacketGrad)" 
              stroke="#2c334d" 
              strokeWidth="2" 
            />

            {/* Neon Cyber Trim on Collar */}
            <path 
              d="M 160 282 L 200 325 L 240 282" 
              fill="none" 
              stroke="#a855f7" 
              strokeWidth="3.5" 
              strokeLinecap="round" 
              filter="url(#neonGlow)" 
            />
            
            {/* Jacket Center Zip & Neon Light Line */}
            <line x1="200" y1="325" x2="200" y2="395" stroke="#06b6d4" strokeWidth="2.5" strokeDasharray="4 2" />

            {/* Neutral Technical Badge */}
            <rect x="142" y="325" width="28" height="12" rx="3" fill="#0f1322" stroke="#a855f7" strokeWidth="1" />
            <text x="156" y="334" fill="#38bdf8" fontSize="5.5" fontFamily="var(--font-mono)" textAnchor="middle" fontWeight="bold">SYS // 01</text>

            {/* Inner Shirt / Collar */}
            <path d="M 172 278 L 200 308 L 228 278 Z" fill="#0c0e18" />
          </g>

          {/* Neck */}
          <path d="M 180 235 L 180 285 L 220 285 L 220 235 Z" fill="url(#skinGrad)" />
          <path d="M 180 255 C 190 265, 210 265, 220 255 L 220 285 L 180 285 Z" fill="#e9ba9d" opacity="0.4" />

          {/* Face Base */}
          <path 
            d="M 140 180 C 140 250, 165 270, 200 270 C 235 270, 260 250, 260 180 C 260 130, 235 110, 200 110 C 165 110, 140 130, 140 180 Z" 
            fill="url(#skinGrad)" 
          />

          {/* Cute Soft Blush */}
          <ellipse cx="158" cy="208" rx="10" ry="5" fill="#f472b6" opacity="0.35" />
          <ellipse cx="242" cy="208" rx="10" ry="5" fill="#f472b6" opacity="0.35" />

          {/* Eyebrows */}
          <path d="M 152 165 Q 166 160 178 166" fill="none" stroke="#241b35" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 222 166 Q 234 160 248 165" fill="none" stroke="#241b35" strokeWidth="2.5" strokeLinecap="round" />

          {/* Eyes Group with Blinking and Mouse Tracking */}
          <g className="animate-character-blink">
            {/* Left Eye Sclera */}
            <ellipse cx="166" cy="182" rx="13" ry="14" fill="#ffffff" />
            {/* Left Iris */}
            <ellipse cx={166 + pupilOffsetX} cy={182 + pupilOffsetY} rx="9.5" ry="10.5" fill="url(#eyesGrad)" />
            {/* Left Pupil Highlight */}
            <circle cx={163 + pupilOffsetX * 0.8} cy={179 + pupilOffsetY * 0.8} r="3" fill="#ffffff" />
            <circle cx={169 + pupilOffsetX * 0.8} cy={185 + pupilOffsetY * 0.8} r="1.5" fill="#38bdf8" />
            {/* Left Eyelashes / Upper Lid */}
            <path d="M 152 181 Q 166 170 180 181" fill="none" stroke="#1d152a" strokeWidth="3" strokeLinecap="round" />

            {/* Right Eye Sclera */}
            <ellipse cx="234" cy="182" rx="13" ry="14" fill="#ffffff" />
            {/* Right Iris */}
            <ellipse cx={234 + pupilOffsetX} cy={182 + pupilOffsetY} rx="9.5" ry="10.5" fill="url(#eyesGrad)" />
            {/* Right Pupil Highlight */}
            <circle cx={231 + pupilOffsetX * 0.8} cy={179 + pupilOffsetY * 0.8} r="3" fill="#ffffff" />
            <circle cx={237 + pupilOffsetX * 0.8} cy={185 + pupilOffsetY * 0.8} r="1.5" fill="#38bdf8" />
            {/* Right Eyelashes / Upper Lid */}
            <path d="M 220 181 Q 234 170 248 181" fill="none" stroke="#1d152a" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Cute Petite Nose */}
          <path d="M 197 197 Q 200 203 203 197" fill="none" stroke="#dba387" strokeWidth="2" strokeLinecap="round" />

          {/* Friendly Confident Smile */}
          <path 
            d="M 190 220 Q 200 230 210 220" 
            fill="none" 
            stroke="#b45366" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
          />

          {/* Front Hair / Modern Bangs & Face Framing Cut */}
          <g id="front-hair">
            {/* Left Hair Strand Framing Face */}
            <path 
              d="M 140 160 C 130 190, 135 240, 150 260 C 152 245, 146 200, 154 170 Z" 
              fill="url(#hairGrad)" 
            />

            {/* Right Hair Strand Framing Face */}
            <path 
              d="M 260 160 C 270 190, 265 240, 250 260 C 248 245, 254 200, 246 170 Z" 
              fill="url(#hairGrad)" 
            />

            {/* Sleek Stylish Bangs */}
            <path 
              d="M 136 150 C 150 120, 190 100, 220 105 C 245 110, 265 135, 265 155 C 255 140, 240 148, 230 135 C 220 152, 205 142, 195 132 C 185 150, 170 145, 160 135 C 150 152, 140 148, 136 150 Z" 
              fill="url(#hairGrad)" 
            />

            {/* Violet Cyber Hair Streaks */}
            <path 
              d="M 155 125 Q 170 142 162 170" 
              fill="none" 
              stroke="url(#hairHighlight)" 
              strokeWidth="3.5" 
              strokeLinecap="round" 
            />
            <path 
              d="M 235 120 Q 248 145 240 175" 
              fill="none" 
              stroke="url(#hairHighlight)" 
              strokeWidth="3" 
              strokeLinecap="round" 
            />
          </g>

          {/* Futuristic Cyber Headset / Communication Earpiece */}
          <g id="cyber-headset">
            {/* Headset Arc Band */}
            <path 
              d="M 130 175 C 120 100, 280 100, 270 175" 
              fill="none" 
              stroke="#1f263d" 
              strokeWidth="6" 
              strokeLinecap="round" 
            />
            <path 
              d="M 135 170 C 130 110, 270 110, 265 170" 
              fill="none" 
              stroke="#06b6d4" 
              strokeWidth="1.5" 
              opacity="0.7" 
            />

            {/* Left Earpiece Cup */}
            <rect x="122" y="165" width="14" height="32" rx="7" fill="url(#jacketGrad)" stroke="#06b6d4" strokeWidth="2" />
            {/* Glowing Audio LED */}
            <circle cx="129" cy="181" r="3.5" fill="#06b6d4" className="animate-pulse-glow" />

            {/* Right Earpiece Cup */}
            <rect x="264" y="165" width="14" height="32" rx="7" fill="url(#jacketGrad)" stroke="#a855f7" strokeWidth="2" />
            {/* Glowing Status LED */}
            <circle cx="271" cy="181" r="3.5" fill="#a855f7" className="animate-pulse-glow" />

            {/* Micro Microphone Boom */}
            <path d="M 129 190 Q 135 220 160 225" fill="none" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="162" cy="225" r="2.5" fill="#06b6d4" />
          </g>
        </svg>
      </button>

      {/* Floating System Signal Particles */}
      <div className="absolute bottom-6 left-12 w-2 h-2 rounded-full bg-purple-500/70 animate-ping pointer-events-none" />
      <div className="absolute top-10 right-14 w-1.5 h-1.5 rounded-full bg-cyan-400/80 animate-ping pointer-events-none" style={{ animationDelay: '1.5s' }} />
    </div>
  );
};
