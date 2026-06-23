import React, { useState } from 'react';
import { GlassCard } from '../components/ui/GlassCard';

export const Services = ({ t, isRtl, onNavigate, spacing }) => {
  const [focusedId, setFocusedId] = useState(null);

  const capacities = [
    {
      id: 'academic',
      title: t.academicTitle,
      desc: t.academicDesc,
      iconPath: "M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 12.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.083 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20",
      target: "academic"
    },
    {
      id: 'marketing',
      title: t.marketingTitle,
      desc: t.marketingDesc,
      iconPath: "M13 10V3L4 14h7v7l9-11h-7z",
      target: "marketing"
    },
    {
      id: 'multimedia',
      title: t.multimediaTitle,
      desc: t.multimediaDesc,
      iconPath: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
      target: "property"
    }
  ];

  return (
    <section className={`relative z-10 border-t border-slate-900 ${spacing.sectionGap} bg-gradient-to-b from-[#050B14] via-[#060D1A] to-[#050B14]`}>
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Typographic Core */}
        <div className="text-center mb-16 space-y-4">
          <h2 className={`text-3xl md:text-5xl font-black text-white tracking-tight ${isRtl ? 'font-arabic' : 'font-latin'}`}>
            {t.servicesTitle}
          </h2>
          <p className="text-slate-400 text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
            {t.servicesSub}
          </p>
        </div>

        {/* Columns adapting density on hover focus */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {capacities.map((cap) => {
            const isDimmed = focusedId !== null && focusedId !== cap.id;
            return (
              <div
                key={cap.id}
                onMouseEnter={() => setFocusedId(cap.id)}
                onMouseLeave={() => setFocusedId(null)}
                onClick={() => onNavigate(cap.target)}
                style={{ opacity: isDimmed ? 0.35 : 1 }}
                className="transition-all duration-300 transform"
              >
                <GlassCard 
                  glowColor={cap.id === 'marketing' ? 'purple' : 'teal'} 
                  className="h-full flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="inline-flex p-3 rounded-xl bg-slate-900 border border-slate-800 text-teal-400">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={cap.iconPath} />
                      </svg>
                    </div>
                    <h3 className={`text-lg font-bold text-white ${isRtl ? 'font-arabic' : 'font-latin'}`}>
                      {cap.title}
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-1 text-[10px] font-bold text-teal-400 uppercase tracking-widest">
                    <span>{isRtl ? "تهيئة المكون" : "Initialize Model"}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4.5 w-4.5 transform ${isRtl ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
