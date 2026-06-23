import React, { useState } from 'react';
import { GlassCard } from '../components/ui/GlassCard';

export const Property3D = ({ t, isRtl, spacing, logAction }) => {
  const [selectedBlock, setSelectedBlock] = useState('residential');
  const [elevated, setElevated] = useState(false);

  const blocks = [
    { id: 'residential', label: t.propertyModuleA, coverage: "65%", height: "18m", scale: "z-[20px]" },
    { id: 'commercial', label: t.propertyModuleB, coverage: "88%", height: "34m", scale: "z-[40px]" },
    { id: 'civic', label: t.propertyModuleC, coverage: "30%", height: "12m", scale: "z-[10px]" }
  ];

  const handleSelection = (id) => {
    setSelectedBlock(id);
    logAction(`Isometric block selector focal shift: ${id}`);
  };

  return (
    <section className={`relative z-10 border-t border-slate-900 ${spacing.sectionGap} bg-[#050B14]`}>
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Spatial Metrics Selection Panel */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-400 block font-mono">// Module: Spatial CGI 3D</span>
            <h2 className={`text-2xl md:text-4xl font-black text-white tracking-tight ${isRtl ? 'font-arabic' : 'font-latin'}`}>
              {t.propertyTitle}
            </h2>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
              {t.propertySub}
            </p>

            <div className="space-y-2">
              {blocks.map((b) => (
                <button
                  key={b.id}
                  onClick={() => handleSelection(b.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border text-xs transition-all ${
                    selectedBlock === b.id 
                      ? 'bg-slate-900 border-teal-400 text-teal-300 font-bold' 
                      : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span>{b.label}</span>
                  <span className="font-mono text-slate-500">{b.coverage}</span>
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-[10px] text-slate-500 uppercase font-bold">{isRtl ? "محاكاة الرفع الهندسي" : "Extrude Heights"}</span>
              <button
                onClick={() => {
                  setElevated(!elevated);
                  logAction(`Extrusion simulator state updated: ${!elevated}`);
                }}
                className={`px-4 py-2 rounded-xl text-[10px] font-bold border transition-all ${
                  elevated 
                    ? 'bg-purple-500/20 border-purple-400 text-white' 
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                {elevated ? (isRtl ? "مفعل" : "Active") : (isRtl ? "غير نشط" : "Inactive")}
              </button>
            </div>
          </div>

          {/* Right: Immersive Isometric Model Sandbox */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-full max-w-md aspect-square bg-[#03060E] border border-slate-800 rounded-3xl overflow-hidden p-8 flex items-center justify-center">
              
              {/* Grid Mapping */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px]" />
              
              {/* Perspective Transformation Surface */}
              <div 
                className="relative w-64 h-64 transform rotate-x-[60deg] rotate-z-[45deg] transform-style-3d transition-transform duration-700"
                style={{
                  transform: `rotateX(60deg) rotateZ(${elevated ? '225deg' : '45deg'})`
                }}
              >
                {blocks.map((b, idx) => {
                  const isActive = selectedBlock === b.id;
                  
                  return (
                    <div
                      key={b.id}
                      onClick={() => handleSelection(b.id)}
                      className={`absolute w-16 h-16 rounded-md border transition-all duration-500 cursor-pointer ${
                        isActive ? 'border-teal-400 shadow-[0_0_20px_rgba(0,242,254,0.2)]' : 'border-slate-800/80'
                      }`}
                      style={{
                        left: `${idx * 60 + 10}px`,
                        top: `${idx * 50 + 20}px`,
                        transform: `translateZ(${isActive ? (elevated ? '45px' : '20px') : '5px'})`,
                        backgroundColor: isActive ? 'rgba(0, 242, 254, 0.15)' : 'rgba(30, 41, 59, 0.1)'
                      }}
                    >
                      {/* Top extrusion face */}
                      <div className={`absolute -inset-px rounded-md bg-gradient-to-br from-teal-400/40 to-blue-500/40 transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-25'
                      }`} />
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Information HUD */}
              <div className="absolute bottom-4 inset-x-4 p-4 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-800/80 flex justify-between items-center text-xs font-mono">
                <div>
                  <span className="text-[9px] text-slate-500 block mb-0.5">{t.propertyPhases}</span>
                  <span className="text-white font-bold">
                    {blocks.find(b => b.id === selectedBlock)?.label}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-slate-500 block mb-0.5">{t.propertyMetrics}</span>
                  <span className="text-teal-400 font-bold">
                    {blocks.find(b => b.id === selectedBlock)?.height}
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
