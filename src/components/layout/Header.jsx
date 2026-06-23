import React from 'react';

export const Header = ({ 
  isRtl, 
  setLanguage, 
  onNavigate, 
  activeSection, 
  density, 
  setDensity 
}) => {
  const routes = [
    { target: 'services', label: isRtl ? "الخدمات" : "Services" },
    { target: 'academic', label: isRtl ? "البوابة الأكاديمية" : "Academic Lab" },
    { target: 'property', label: isRtl ? "المجسم ثلاثي الأبعاد" : "3D Spatial" },
    { target: 'portfolio', label: isRtl ? "المعرض" : "Ecosystem" },
    { target: 'contact', label: isRtl ? "الطلب" : "Contract" }
  ];

  const densities = ['compact', 'balanced', 'spacious'];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#030712]/80 backdrop-blur-md border-b border-slate-900 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand core identifiers */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('hero')}>
          <img 
            src="https://technologiadz.com/wp-content/uploads/2026/05/Logo-technologia-dz-scaled.png" 
            alt="Technologia DZ Logo" 
            className="w-9 h-9 object-contain border border-slate-800/80 rounded-lg p-0.5 bg-slate-900"
          />
          <span className={`text-md font-black tracking-wider text-white hidden sm:block ${isRtl ? 'font-arabic' : 'font-latin'}`}>
            {isRtl ? "تكنولوجيـا دي زاد" : "TECHNOLOGIA.DZ"}
          </span>
        </div>

        {/* Links matrix navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {routes.map((rt) => (
            <button
              key={rt.target}
              onClick={() => onNavigate(rt.target)}
              className={`text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:text-white ${
                activeSection === rt.target ? 'text-teal-400' : 'text-slate-400'
              }`}
            >
              {rt.label}
            </button>
          ))}
        </nav>

        {/* Global toggles controls */}
        <div className="flex items-center gap-4">
          
          {/* Spacing density configuration controls */}
          <div className="hidden lg:flex items-center gap-1 bg-slate-950/80 border border-slate-800 rounded-full p-1">
            {densities.map((den) => (
              <button
                key={den}
                onClick={() => setDensity(den)}
                className={`px-2.5 py-1 rounded-full text-[9px] uppercase font-bold transition-all ${
                  density === den 
                    ? 'bg-teal-400 text-[#030712]' 
                    : 'text-slate-500 hover:text-white'
                }`}
              >
                {den[0]}
              </button>
            ))}
          </div>

          {/* Bilingual setting switches */}
          <button
            onClick={() => setLanguage(isRtl ? 'en' : 'ar')}
            className="px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-black text-slate-300 hover:text-white hover:border-slate-600 transition-all uppercase tracking-wider"
          >
            {isRtl ? "English" : "العربية"}
          </button>
        </div>

      </div>
    </header>
  );
};
