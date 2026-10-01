import React, { useState } from 'react';
import { Terminal, Mail, Send, CheckCircle2, AlertCircle, Copy, Check, MapPin, Clock } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Internship / Junior Role Inquiry',
    message: '',
    // Honeypot field for bot detection
    _honey: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic client validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    // Bot detection check
    if (formData._honey) {
      // Silently pretend success to bots
      setStatus('success');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject,
          message: formData.message.trim(),
          _honey: formData._honey,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          subject: 'Internship / Junior Role Inquiry',
          message: '',
          _honey: '',
        });
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to send message. Please try emailing directly.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Unable to reach server. Please email directly at iqra05.azam@gmail.com.');
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative border-t border-slate-800/40">
      
      {/* Background Atmosphere */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/30 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <Terminal className="w-3.5 h-3.5" />
            <span>07 // REACH OUT & COLLABORATE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
            Let's build something useful.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            I am currently open to internships, junior developer positions, research discussions, and graduate MS opportunities.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Communication Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl pointer-events-none" />

              <div>
                <h3 className="text-xl font-bold text-white font-display mb-2">
                  Direct Inquiries
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Prefer direct email or messaging? You can reach me via email or connect on LinkedIn and GitHub.
                </p>
              </div>

              {/* Email Copy Box */}
              <div className="p-4 rounded-2xl bg-[#090b14] border border-slate-800/90 space-y-2">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-purple-400" />
                  <span>Primary Email Address</span>
                </div>
                
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs sm:text-sm text-cyan-300 font-medium truncate select-all">
                    {PERSONAL_INFO.email}
                  </span>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 border border-purple-500/30 transition-all flex items-center gap-1 text-xs font-mono"
                    title="Copy Email to Clipboard"
                    aria-label="Copy Email"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span className="hidden sm:inline">{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Location & Response Signals */}
              <div className="space-y-3 text-xs font-mono">
                <div className="flex items-center gap-2 text-slate-300">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>

                <div className="flex items-center gap-2 text-slate-300">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span>PKT (Pakistan Standard Time, UTC+5)</span>
                </div>

                <div className="flex items-center gap-2 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Typical response time: within 24–48 hours</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#111425] hover:bg-[#161a30] border border-slate-700/60 text-xs font-mono text-slate-200 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <LinkedinIcon className="w-4 h-4 text-blue-400" />
                  <span>LinkedIn Profile</span>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#111425] hover:bg-[#161a30] border border-slate-700/60 text-xs font-mono text-slate-200 hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  <GithubIcon className="w-4 h-4 text-purple-400" />
                  <span>GitHub Profile</span>
                </a>
              </div>

            </div>
          </div>

          {/* Right Column: Secure Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl relative">
              
              <h3 className="text-xl font-bold text-white font-display mb-1">
                Send a Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-6">
                Your message is sent securely. No credentials or tokens are exposed to client-side code.
              </p>

              {status === 'success' ? (
                <div className="p-8 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white font-display">
                    Thank you! Message Sent Successfully.
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    I have received your note and will review it promptly. Looking forward to connecting with you!
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Honeypot hidden field for anti-spam */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="_honey">Do not fill this</label>
                    <input
                      type="text"
                      id="_honey"
                      name="_honey"
                      value={formData._honey}
                      onChange={(e) => setFormData({ ...formData, _honey: e.target.value })}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {/* Name Field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-xs font-mono text-slate-300">
                      Your Name <span className="text-purple-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      maxLength={100}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Sarah Chen or Dr. Alex Miller"
                      className="w-full px-4 py-3 rounded-xl bg-[#090b14] border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans"
                    />
                  </div>

                  {/* Email Field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-xs font-mono text-slate-300">
                      Your Email Address <span className="text-purple-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      maxLength={120}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g., reviewer@university.edu or recruiter@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#090b14] border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans"
                    />
                  </div>

                  {/* Subject Category Dropdown */}
                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="block text-xs font-mono text-slate-300">
                      Inquiry Category
                    </label>
                    <select
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#090b14] border border-slate-800 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans"
                    >
                      <option value="Internship / Junior Role Inquiry">Internship / Junior Role Hiring</option>
                      <option value="Graduate MS / Research Inquiry">Graduate MS / Research Opportunity</option>
                      <option value="Software Collaboration / Technical Discussion">Software Project Collaboration</option>
                      <option value="General Technical Inquiry">General Technical Inquiry</option>
                    </select>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label htmlFor="message" className="block text-xs font-mono text-slate-300">
                        Message <span className="text-purple-400">*</span>
                      </label>
                      <span className="text-[10px] font-mono text-slate-500">
                        {formData.message.length}/2000
                      </span>
                    </div>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      maxLength={2000}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details regarding your role, research direction, or inquiry..."
                      className="w-full px-4 py-3 rounded-xl bg-[#090b14] border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans resize-y"
                    />
                  </div>

                  {/* Error Notification */}
                  {status === 'error' && (
                    <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs text-rose-300 space-y-2 animate-in fade-in duration-200">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                        <span className="font-medium">{errorMessage}</span>
                      </div>
                      <div className="pt-2 border-t border-rose-500/20 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-slate-300 text-[11px]">{PERSONAL_INFO.email}</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="px-2.5 py-1 rounded-lg bg-rose-900/50 hover:bg-rose-900 text-rose-200 text-[11px] font-mono flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            {copiedEmail ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                          </button>
                          <a
                            href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(formData.message)}`}
                            className="px-2.5 py-1 rounded-lg bg-purple-600/30 hover:bg-purple-600/50 text-purple-200 text-[11px] font-mono flex items-center gap-1 transition-colors"
                          >
                            <Mail className="w-3 h-3" />
                            <span>Open Mail Client</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-medium text-sm shadow-lg shadow-purple-600/25 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {status === 'loading' ? (
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending Message...</span>
                      </div>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] font-mono text-slate-500 text-center pt-1">
                    Protected by client & server-side rate limiting and anti-spam validation.
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
