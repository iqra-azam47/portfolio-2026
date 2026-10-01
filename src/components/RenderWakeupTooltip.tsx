import React, { useState } from 'react';
import { Info, Clock } from 'lucide-react';

export const RenderWakeupTooltip: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-cyan-300 transition-colors focus:outline-none"
        aria-label="Note on Render instance wake-up times"
      >
        <Clock className="w-3 h-3 text-cyan-400" />
        <span className="underline decoration-dotted underline-offset-2">Render Spin-Up Note</span>
        <Info className="w-2.5 h-2.5 text-slate-500" />
      </button>

      {open && (
        <div 
          className="absolute bottom-full left-0 mb-2 z-40 w-72 p-3 rounded-xl bg-[#0e121e] border border-cyan-500/30 shadow-2xl backdrop-blur-xl text-[11px] text-slate-300 leading-relaxed font-sans animate-in fade-in zoom-in-95 duration-150"
          role="tooltip"
        >
          <div className="font-semibold text-white mb-1 flex items-center gap-1.5 font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Cloud Instance Sleep/Wake Cycle</span>
          </div>
          <p>
            This service is hosted on Render's free tier. If the service has been idle, the container may take <strong>30–50 seconds</strong> to spin up on your first click. Once initialized, requests respond with standard low latency.
          </p>
        </div>
      )}
    </div>
  );
};
