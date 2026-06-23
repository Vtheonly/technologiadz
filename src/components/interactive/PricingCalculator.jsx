import React, { useState, useEffect } from 'react';
import { GlassCard } from '../ui/GlassCard';

export const PricingCalculator = ({ t, isRtl, logAction }) => {
  const [spend, setSpend] = useState(40000);
  const [conversionRate, setConversionRate] = useState(2.5);

  const projectedReach = Math.floor(spend * 1.65);
  const estimatedLeads = Math.floor(projectedReach * (conversionRate / 100));
  const estimatedReturn = (estimatedLeads * 1400); 
  const computedROI = spend > 0 ? (estimatedReturn / spend).toFixed(1) : "0.0";

  useEffect(() => {
    logAction(`Parametric run: Spend=${spend}DA, ConversionRate=${conversionRate}%`);
  }, [spend, conversionRate]);

  return (
    <GlassCard glowColor="teal" className="w-full">
      <div className="border-b border-slate-800/80 pb-4 mb-6">
        <h3 className="text-xl font-bold text-white mb-1">{t.calcTitle}</h3>
        <p className="text-slate-400 text-xs">{isRtl ? "مخرجات تقديرية مبنية على معطيات أداء حقيقية" : "Estimate high-yield performance before allocating operational budgets."}</p>
      </div>

      <div className="space-y-6">
        {/* Sliders */}
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-300 font-medium">{t.calcBudget}</span>
              <span className="text-teal-400 font-bold">{spend.toLocaleString()} DA</span>
            </div>
            <input 
              type="range" 
              min="10000" 
              max="250000" 
              step="5000"
              value={spend} 
              onChange={(e) => setSpend(Number(e.target.value))}
              className="w-full accent-teal-400 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-300 font-medium">{isRtl ? "معدل التحويل الافتراضي" : "Target Conversion Scale"}</span>
              <span className="text-purple-400 font-bold">{conversionRate}%</span>
            </div>
            <input 
              type="range" 
              min="0.5" 
              max="8.0" 
              step="0.1"
              value={conversionRate} 
              onChange={(e) => setConversionRate(Number(e.target.value))}
              className="w-full accent-purple-400 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>

        {/* Output Metrics Column */}
        <div className="bg-[#03060E] border border-slate-800/60 rounded-xl p-4 space-y-3 font-mono text-xs">
          <div className="flex justify-between items-center text-slate-400">
            <span>{t.calcReach}</span>
            <span className="text-white font-bold">{projectedReach.toLocaleString()}</span>
          </div>

          <div className="flex justify-between items-center text-slate-400">
            <span>{t.calcConversions}</span>
            <span className="text-teal-400 font-bold">{estimatedLeads.toLocaleString()}</span>
          </div>

          <div className="flex justify-between items-center border-t border-slate-800/80 pt-3 text-sm">
            <span className="text-slate-300 font-bold">{t.calcRoi}</span>
            <span className="bg-gradient-to-r from-teal-400 to-purple-400 bg-clip-text text-transparent font-black">
              +{computedROI}x
            </span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};
