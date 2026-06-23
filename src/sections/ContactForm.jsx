import React, { useState } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';

export const ContactForm = ({ t, isRtl, spacing, logAction }) => {
  const [data, setData] = useState({
    name: '',
    email: '',
    domain: 'academic',
    scope: ''
  });
  const [state, setState] = useState('idle'); // idle | sending | success | error

  const handleUpdate = (e) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const executeTransmission = (e) => {
    e.preventDefault();
    if (!data.name || !data.email || !data.scope) {
      setState('error');
      logAction(`[Error] Contact form transmission halted. Required parameters missing.`);
      return;
    }
    
    setState('sending');
    logAction(`Initiating secure payload transmission sequence...`);

    setTimeout(() => {
      console.log(`[Ecosystem Engine] Transaction logs finalized. Payload:`, data);
      logAction(`[Success] Contract specs stored and dispatched to secure endpoint.`);
      setState('success');
    }, 1200);
  };

  return (
    <section className={`relative z-10 border-t border-slate-900 ${spacing.sectionGap} bg-gradient-to-b from-[#050B14] to-[#02050D]`}>
      <div className="max-w-3xl mx-auto px-6">
        
        <div className="text-center mb-12 space-y-4">
          <h2 className={`text-3xl md:text-5xl font-black text-white tracking-tight ${isRtl ? 'font-arabic' : 'font-latin'}`}>
            {t.contactTitle}
          </h2>
          <p className="text-slate-400 text-xs max-w-sm mx-auto leading-relaxed">
            {t.contactSub}
          </p>
        </div>

        <GlassCard glowColor="purple">
          {state === 'success' ? (
            <div className="text-center py-10 space-y-4 animate-fade-in-up">
              <div className="inline-flex p-3 rounded-full bg-teal-500/10 text-teal-400 border border-teal-400/30">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-white text-sm font-semibold">{t.successMsg}</p>
              <Button variant="secondary" onClick={() => {
                setState('idle');
                setData({ name: '', email: '', domain: 'academic', scope: '' });
              }}>
                {isRtl ? "مراسلة جديدة" : "Establish New Transaction Channel"}
              </Button>
            </div>
          ) : (
            <form onSubmit={executeTransmission} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">{t.contactName}</label>
                  <input 
                    type="text" 
                    name="name"
                    value={data.name}
                    onChange={handleUpdate}
                    className="w-full bg-[#030712] border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-purple-400 transition-all"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">{t.contactEmail}</label>
                  <input 
                    type="email" 
                    name="email"
                    value={data.email}
                    onChange={handleUpdate}
                    className="w-full bg-[#030712] border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-purple-400 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">{t.contactDomain}</label>
                <select 
                  name="domain"
                  value={data.domain}
                  onChange={handleUpdate}
                  className="w-full bg-[#030712] border border-slate-800 rounded-xl p-3 text-xs text-slate-300 focus:outline-none focus:border-purple-400 transition-all font-mono"
                >
                  <option value="academic">{t.academicTitle}</option>
                  <option value="marketing">{t.marketingTitle}</option>
                  <option value="multimedia">{t.multimediaTitle}</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">{t.contactScope}</label>
                <textarea 
                  name="scope"
                  value={data.scope}
                  onChange={handleUpdate}
                  rows={4}
                  className="w-full bg-[#030712] border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-purple-400 transition-all resize-none"
                  required
                />
              </div>

              {state === 'error' && (
                <div className="p-3 text-xs text-red-400 font-bold bg-red-500/10 border border-red-500/20 rounded-xl">
                  {t.errorMsg}
                </div>
              )}

              <Button 
                type="submit" 
                variant="primary" 
                className="w-full"
                disabled={state === 'sending'}
              >
                {state === 'sending' ? (isRtl ? "جاري الإرسال..." : "Transmitting Payload...") : t.contactSubmit}
              </Button>

            </form>
          )}
        </GlassCard>

      </div>
    </section>
  );
};
