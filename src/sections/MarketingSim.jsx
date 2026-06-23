import React from 'react';
import { PricingCalculator } from '../components/interactive/PricingCalculator';

export const MarketingSim = ({ t, isRtl, spacing, logAction }) => {
  return (
    <section className={`relative z-10 border-t border-slate-900 ${spacing.sectionGap} bg-[#050B14]`}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-400 block font-mono">// Module: Campaign Simulator</span>
            <h2 className={`text-2xl md:text-4xl font-black text-white tracking-tight ${isRtl ? 'font-arabic' : 'font-latin'}`}>
              {isRtl ? "محاكي الميزانية والوصول الإعلاني" : "Parametric Funnel Forecasting"}
            </h2>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
              {isRtl 
                ? "حدد المتغيرات المالية ونسب التحويل لحساب مخرجات الأداء وحجم المبيعات المتوقعة لمشروعك المعزز بحلولنا التسويقية المتطورة."
                : "A custom operational simulator translating specific ad-spend targets into projected impressions, qualified merchant leads, and calculated bottom-line returns."}
            </p>
          </div>

          <div className="lg:col-span-7 w-full">
            <PricingCalculator t={t} isRtl={isRtl} logAction={logAction} />
          </div>

        </div>
      </div>
    </section>
  );
};
