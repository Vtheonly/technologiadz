import React, { useState } from 'react';
import { SYSTEM_CONFIG } from '../../core/constants';

export const Footer = ({ t, isRtl, logAction }) => {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    logAction(`Technical Briefing Subscription issued for vector: ${email}`);
    setSuccess(true);
    setEmail('');
  };

  return (
    <footer className="relative z-10 bg-[#02050D] border-t border-slate-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-slate-900 pb-12">
        
        {/* Brand metadata summary */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img 
              src="https://technologiadz.com/wp-content/uploads/2026/05/Logo-technologia-dz-scaled.png" 
              alt="Logo" 
              className="w-8 h-8 object-contain"
            />
            <span className="text-white font-bold text-sm tracking-wider font-latin">TECHNOLOGIA.DZ</span>
          </div>
          <p className="text-slate-500 text-xs leading-relaxed max-w-sm">
            {t.footerDesc}
          </p>
        </div>

        {/* Secure communication parameters */}
        <div className="space-y-4">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider">{isRtl ? "قنوات الاتصال" : "Secure Communication"}</h4>
          <p className="text-slate-400 text-xs font-mono space-y-1">
            <span className="block">{SYSTEM_CONFIG.contacts.email}</span>
            <span className="block">{SYSTEM_CONFIG.contacts.phone}</span>
          </p>
          <div className="flex gap-4 pt-1">
            {Object.entries(SYSTEM_CONFIG.contacts).map(([key, value]) => {
              if (key === 'email' || key === 'phone') return null;
              return (
                <a 
                  key={key}
                  href={value} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-xs text-slate-500 hover:text-teal-400 uppercase tracking-widest font-bold"
                >
                  {key}
                </a>
              );
            })}
          </div>
        </div>

        {/* Dynamic Newsletter Subscription */}
        <div className="space-y-4">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider">{t.footerNewsletter}</h4>
          {success ? (
            <p className="text-xs text-teal-400 font-bold">{isRtl ? "تمت التهيئة والإضافة." : "Operational briefs route configured."}</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder={t.footerPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#030712] border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-700 focus:outline-none focus:border-teal-400 flex-grow"
                required
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-teal-400 text-[#030712] font-black text-xs hover:bg-teal-300 transition-all uppercase tracking-wider"
              >
                {t.footerBtn}
              </button>
            </form>
          )}
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-600 text-[10px] tracking-wide">
          &copy; {new Date().getFullYear()} {t.footerRights}
        </p>
        <div className="text-slate-600 text-[10px] tracking-wide uppercase font-mono">
          System telemetry: stable // secure channel validated
        </div>
      </div>
    </footer>
  );
};
