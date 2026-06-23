import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../core/constants';
import { GlassCard } from '../components/ui/GlassCard';

export const Portfolio = ({ t, isRtl, spacing, logAction }) => {
  const [filter, setFilter] = useState('all');

  const filterMatrix = [
    { id: 'all', label: t.portfolioFilterAll },
    { id: 'academic', label: t.portfolioFilterAcademic },
    { id: 'marketing', label: t.portfolioFilterMarketing },
    { id: 'multimedia', label: t.portfolioFilter3D }
  ];

  const processedEntries = filter === 'all' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === filter);

  return (
    <section className={`relative z-10 border-t border-slate-900 ${spacing.sectionGap} bg-[#050B14]`}>
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Alignment Segment Headings */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-400 block font-mono">// Sandbox Portfolio Modules</span>
            <h2 className={`text-3xl md:text-5xl font-black text-white tracking-tight ${isRtl ? 'font-arabic' : 'font-latin'}`}>
              {t.portfolioTitle}
            </h2>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-1 p-1 rounded-full bg-slate-950/80 border border-slate-800 self-start">
            {filterMatrix.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setFilter(item.id);
                  logAction(`Portfolio interface filter update: ${item.id}`);
                }}
                className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                  filter === item.id 
                    ? 'bg-teal-400 text-[#030712]' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Map Rendering Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {processedEntries.map((entry) => (
            <GlassCard 
              key={entry.id} 
              glowColor={entry.category === 'marketing' ? 'purple' : 'teal'}
              className="p-0 overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
                <img 
                  src={entry.img} 
                  alt={entry.title[isRtl ? 'ar' : 'en']}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/10 to-transparent" />
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[9px] text-teal-400 font-bold uppercase tracking-widest">
                  {entry.category}
                </span>
              </div>

              <div className="p-6 md:p-8 space-y-4">
                <h3 className={`text-lg font-bold text-white ${isRtl ? 'font-arabic' : 'font-latin'}`}>
                  {isRtl ? entry.title.ar : entry.title.en}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {isRtl ? entry.desc.ar : entry.desc.en}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>

      </div>
    </section>
  );
};
