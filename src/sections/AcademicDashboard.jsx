import React, { useState } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';

export const AcademicDashboard = ({ t, isRtl, spacing, logAction }) => {
  const [pages, setPages] = useState(150);
  const [standard, setStandard] = useState('apa');
  const [priority, setPriority] = useState(false);
  const [verifiedContent, setVerifiedContent] = useState('');

  // Static processing formula
  const allocatedTime = Math.ceil(pages * 0.08 + (priority ? -4 : 0));
  const rateContract = (pages * 160 * (priority ? 1.4 : 1)).toFixed(0);

  const triggerLiveVerification = () => {
    if (!verifiedContent) return;
    logAction(`Linguistic layout assessment executed. Word density length: ${verifiedContent.length}`);
  };

  return (
    <section className={`relative z-10 border-t border-slate-900 ${spacing.sectionGap} bg-[#050B14]`}>
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Instructions and contextual logs */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-400 block font-mono">// Module: Academic Processing</span>
            <h2 className={`text-2xl md:text-4xl font-black text-white tracking-tight ${isRtl ? 'font-arabic' : 'font-latin'}`}>
              {isRtl ? "مصفوفة المعالجة المنهجية والأكاديمية" : "Calibrated Academic Processing Engine"}
            </h2>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
              {isRtl 
                ? "قم بإدخال متغيرات الأطروحة أو البحث العلمي لحساب فترات معالجة البيانات، المراجعة والتدقيق المنهجي، وضبط معايير الفهرسة والتنسيق العام للمحتوى تلقائياً."
                : "A deterministic parametric calculation sandbox evaluating volume density metrics, strict stylistic compliance guides, and custom queue values to output a production contract proposal."}
            </p>
            <div className="border-l-2 border-teal-500 pl-4 py-2 text-[10px] text-slate-500 font-mono space-y-1">
              <span>ALGORITHM CONSTRAINT: STRICT PARSING</span>
              <span className="block">VERIFIER INDEX: ACTIVE</span>
            </div>
          </div>

          {/* Interactive Calculator Surface */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Tracker Panel */}
              <GlassCard glowColor="teal" className="space-y-4">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">{t.academicTrackerTitle}</span>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">{t.academicPageCount}</span>
                    <span className="text-teal-400 font-bold">{pages}</span>
                  </div>
                  <input 
                    type="range" 
                    min="30" 
                    max="500" 
                    step="5"
                    value={pages} 
                    onChange={(e) => setPages(Number(e.target.value))}
                    className="w-full accent-teal-400 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-slate-500 uppercase block font-bold">{t.academicStyleLabel}</label>
                  <select 
                    value={standard} 
                    onChange={(e) => {
                      setStandard(e.target.value);
                      logAction(`Formatting guideline modified: ${e.target.value}`);
                    }}
                    className="w-full bg-[#030712] border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-teal-400"
                  >
                    <option value="apa">APA 7th Edition</option>
                    <option value="ieee">IEEE Standard System</option>
                    <option value="chicago">Chicago Notes & Bibliography</option>
                    <option value="vancouver">Vancouver Numerical Standard</option>
                  </select>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">{t.academicUrgency}</span>
                  <button
                    onClick={() => {
                      setPriority(!priority);
                      logAction(`Priority scheduler state toggle: ${!priority}`);
                    }}
                    className={`px-4 py-2 rounded-xl text-[10px] font-bold border transition-all ${
                      priority 
                        ? 'bg-purple-500/20 border-purple-400 text-white' 
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {priority ? (isRtl ? "أولوية قصوى" : "Priority") : (isRtl ? "عادي" : "Standard")}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-800/80 text-center font-mono">
                  <div className="bg-[#03060E] rounded-xl p-3 border border-slate-800/60">
                    <span className="text-[9px] text-slate-500 block mb-1">{t.academicEstDays}</span>
                    <span className="text-sm font-bold text-white">{allocatedTime} {isRtl ? "يوم" : "Days"}</span>
                  </div>
                  <div className="bg-[#03060E] rounded-xl p-3 border border-slate-800/60">
                    <span className="text-[9px] text-slate-500 block mb-1">{t.academicCost}</span>
                    <span className="text-sm font-bold text-teal-400">{Number(rateContract).toLocaleString()} DA</span>
                  </div>
                </div>
              </GlassCard>

              {/* Live Edit Matrix Area */}
              <GlassCard glowColor="purple" className="flex flex-col justify-between space-y-4">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-bold">{t.academicLiveEdit}</span>
                
                <textarea
                  value={verifiedContent}
                  onChange={(e) => setVerifiedContent(e.target.value)}
                  placeholder={t.academicPlaceholder}
                  rows={5}
                  className="w-full bg-[#030712] border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-purple-400 transition-all resize-none placeholder-slate-700 flex-grow"
                />

                <Button variant="glow" onClick={triggerLiveVerification} disabled={!verifiedContent} className="w-full">
                  {isRtl ? "تحليل مسودة النص" : "Analyze Alignment"}
                </Button>
              </GlassCard>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
