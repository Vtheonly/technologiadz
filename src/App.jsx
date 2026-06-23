import React, { useState, useEffect, useRef, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SYSTEM_CONFIG } from './core/constants';
import { TRANSLATIONS } from './core/localization';
import { CursorGlow } from './components/interactive/CursorGlow';
import { AmbientBackground } from './components/interactive/AmbientBackground';
import { ScrollStorytelling } from './components/interactive/ScrollStorytelling';
import { ThreeScene } from './components/interactive/ThreeScene';
import { PageTransition } from './components/interactive/PageTransition';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { Hero } from './sections/Hero';
import { Services } from './sections/Services';
import { AcademicDashboard } from './sections/AcademicDashboard';
import { MarketingSim } from './sections/MarketingSim';
import { Property3D } from './sections/Property3D';
import { Portfolio } from './sections/Portfolio';
import { ContactForm } from './sections/ContactForm';
import { InteractiveCalendar } from './components/interactive/InteractiveCalendar';
import { useContextMemory } from './hooks/useContextMemory';
import { EASE } from './utils/motion';

export default function App() {
  // ── Context Memory UI ─────────────────────────────────────────
  // The app remembers the user's last language, density, active
  // section, and scroll position across reloads. Falls back to
  // sensible defaults on first visit.
  const [lang, setLang] = useContextMemory('lang', 'ar');
  const [density, setDensity] = useContextMemory('density', 'balanced');
  const [activeSection, setActiveSection] = useState('hero');
  const [logs, setLogs] = useState([]);
  const [booted, setBooted] = useState(false);

  const isRtl = lang === 'ar';
  const t = TRANSLATIONS[lang] || TRANSLATIONS.ar;
  const spacing = SYSTEM_CONFIG.spacingScale[density] || SYSTEM_CONFIG.spacingScale.balanced;

  const refs = {
    hero: useRef(null),
    services: useRef(null),
    academic: useRef(null),
    property: useRef(null),
    portfolio: useRef(null),
    contact: useRef(null),
  };

  const appendSystemLog = (actionString) => {
    const timestamp = new Date().toLocaleTimeString();
    const entry = `[${timestamp}] ${actionString}`;
    setLogs((prev) => [entry, ...prev].slice(0, 15));
  };

  const handleNavigation = (target) => {
    setActiveSection(target);
    appendSystemLog(`Viewport routed to anchor node: ${target}`);
    const focalRef = refs[target];
    if (focalRef && focalRef.current) {
      focalRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Apply RTL/LTR direction.
  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    if (booted) appendSystemLog(`Language locale updated: ${lang.toUpperCase()}`);
  }, [lang, isRtl, booted]);

  useEffect(() => {
    if (booted) appendSystemLog(`UI Layout Spacing Density changed to: ${density.toUpperCase()}`);
  }, [density, booted]);

  // Track active section by IntersectionObserver — Focus-state UI.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id?.replace('node-', '');
            if (id) setActiveSection(id);
          }
        });
      },
      { threshold: 0.4 }
    );
    Object.values(refs).forEach((r) => r.current && observer.observe(r.current));
    setBooted(true);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll-storytelling chapters — used between Property3D and Portfolio.
  const storytellingChapters = [
    {
      id: 'precision',
      title: isRtl ? 'دقة هندسية في كل تفصيلة' : 'Precision in Every Pixel',
      body: isRtl
        ? 'كل مكون يحمل قصة هندسية مدروسة — من التباعد اللوني إلى الإيقاع الحركي.'
        : 'Every component carries an engineered story — from color spacing to motion rhythm.',
      accent: 'rgba(0,242,254,0.18)',
    },
    {
      id: 'flow',
      title: isRtl ? 'حركة تحمل معنى' : 'Motion That Encodes Meaning',
      body: isRtl
        ? 'الحركة ليست زخرفة — إنها لغة تشرح العلاقات بين المكونات.'
        : 'Motion is not decoration — it is a language that explains relationships between components.',
      accent: 'rgba(171,29,254,0.18)',
    },
    {
      id: 'restraint',
      title: isRtl ? 'القيد يصنع الوضوح' : 'Constraint Creates Clarity',
      body: isRtl
        ? 'لونان أساسيان، نظام تباعد واحد، ثلاثة أنماط حركة — هذا كل ما يحتاجه المشروع.'
        : 'Two primary colors, one spacing system, three motion patterns — that is all the project needs.',
      accent: 'rgba(0,242,254,0.18)',
    },
  ];

  return (
    <div
      className={`relative min-h-screen bg-[#050B14] text-slate-100 flex flex-col justify-between overflow-x-hidden ${
        isRtl ? 'font-arabic' : 'font-latin'
      }`}
    >
      {/* Top scroll-progress indicator */}
      <ScrollProgressBar />

      {/* Cursor-reactive ambient glow */}
      <CursorGlow />

      {/* Slow-drifting ambient gradient background */}
      <AmbientBackground />

      <Header
        isRtl={isRtl}
        setLanguage={setLang}
        onNavigate={handleNavigation}
        activeSection={activeSection}
        density={density}
        setDensity={setDensity}
      />

      <main className="flex-grow">
        <PageTransition k="hero">
          <div ref={refs.hero} id="node-hero">
            <Hero t={t} isRtl={isRtl} onNavigate={handleNavigation} spacing={spacing} />
          </div>
        </PageTransition>

        <PageTransition k="services" delay={0.05}>
          <div ref={refs.services} id="node-services">
            <Services t={t} isRtl={isRtl} onNavigate={handleNavigation} spacing={spacing} />
          </div>
        </PageTransition>

        {/* Mid-point Visual Break - Parametric Marketing Tools */}
        <div id="node-marketing-simulation">
          <MarketingSim t={t} isRtl={isRtl} spacing={spacing} logAction={appendSystemLog} />
        </div>

        <PageTransition k="academic" delay={0.05}>
          <div ref={refs.academic} id="node-academic">
            <AcademicDashboard t={t} isRtl={isRtl} spacing={spacing} logAction={appendSystemLog} />
          </div>
        </PageTransition>

        <PageTransition k="property" delay={0.05}>
          <div ref={refs.property} id="node-property">
            <Property3D t={t} isRtl={isRtl} spacing={spacing} logAction={appendSystemLog} />
          </div>
        </PageTransition>

        {/* Three.js micro-scene — sparingly used, between two dense sections */}
        <section className="relative z-10 border-t border-slate-900 py-32 md:py-40 bg-[#02050D] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 relative z-10">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-400 block font-mono">
                // Module: WebGL Micro-Scene
              </span>
              <h2
                className={`text-3xl md:text-5xl font-black text-white tracking-tight ${
                  isRtl ? 'font-arabic' : 'font-latin'
                }`}
              >
                {isRtl ? 'مجسم تفاعلي خفيف الوزن' : 'A Lightweight Interactive Form'}
              </h2>
              <p className="text-slate-400 text-sm md:text-base max-w-md leading-relaxed">
                {isRtl
                  ? 'مجسم ثلاثي الأبعاد بسيط يضيف عمقاً بصرياً دون إثقال الصفحة. يدور ببطء، يحترم تفضيل تقليل الحركة.'
                  : 'A minimal three-dimensional form that adds visual depth without weighing down the page. It rotates slowly and respects the reduced-motion preference.'}
              </p>
            </div>
            <div className="relative h-[360px] md:h-[440px]">
              <Suspense fallback={null}>
                <ThreeScene className="absolute inset-0 w-full h-full" />
              </Suspense>
            </div>
          </div>
        </section>

        {/* Scroll-based storytelling — high-impact narrative scene */}
        <ScrollStorytelling chapters={storytellingChapters} height={260} />

        {/* Embedded Interactive Calendar Schedule Section */}
        <section
          className={`relative z-10 border-t border-slate-900 ${spacing.sectionGap} bg-[#050B14]`}
        >
          <div className="max-w-4xl mx-auto px-6">
            <InteractiveCalendar t={t} isRtl={isRtl} logAction={appendSystemLog} />
          </div>
        </section>

        <PageTransition k="portfolio" delay={0.05}>
          <div ref={refs.portfolio} id="node-portfolio">
            <Portfolio t={t} isRtl={isRtl} spacing={spacing} logAction={appendSystemLog} />
          </div>
        </PageTransition>

        <PageTransition k="contact" delay={0.05}>
          <div ref={refs.contact} id="node-contact">
            <ContactForm t={t} isRtl={isRtl} spacing={spacing} logAction={appendSystemLog} />
          </div>
        </PageTransition>

        {/* System Logs HUD Interface */}
        <section
          className={`relative z-10 border-t border-slate-900/60 pb-16 bg-[#02050D] ${spacing.padding}`}
        >
          <div className="max-w-5xl mx-auto">
            <div className="rounded-xl border border-slate-900 bg-slate-950/80 p-4 font-mono text-[9px] text-slate-400 space-y-2">
              <div className="flex justify-between items-center border-b border-slate-900 pb-2 mb-2">
                <span className="font-bold text-teal-400 uppercase tracking-widest">
                  {t.telemetryTitle}
                </span>
                <button
                  onClick={() => {
                    setLogs([]);
                    appendSystemLog('Telemetry buffer reset executed.');
                  }}
                  className="px-2 py-1 rounded bg-slate-900 hover:text-white"
                >
                  {t.telemetryClear}
                </button>
              </div>
              <div className="max-h-[140px] overflow-y-auto space-y-1">
                {logs.length === 0 ? (
                  <span className="text-slate-600 block">// Listening for platform actions...</span>
                ) : (
                  logs.map((log, index) => (
                    <motion.div
                      key={`${log}-${index}`}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, ease: EASE.outExpo }}
                      className="leading-relaxed"
                    >
                      {log}
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer t={t} isRtl={isRtl} logAction={appendSystemLog} />
    </div>
  );
}
