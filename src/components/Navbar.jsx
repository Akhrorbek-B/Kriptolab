import React, { useState, useEffect } from 'react';
import {
  ShieldCheck, Lock, KeyRound, Binary, Fingerprint, SlidersHorizontal, Trophy, BookOpen,
  Sparkles, Menu, X, Flag, GraduationCap, BookA,
} from 'lucide-react';
import useCourseProgress from '../hooks/useCourseProgress';

const NAV_ITEMS = [
  { id: 'home', label: 'Bosh sahifa', icon: Sparkles, color: 'cyan' },
  { id: 'course', label: "O'quv kursi", icon: GraduationCap, color: 'indigo' },
  { id: 'classical', label: 'Klassik shifrlar', icon: Lock, color: 'amber' },
  { id: 'modern', label: 'AES va rejimlar', icon: Binary, color: 'cyan' },
  { id: 'asymmetric', label: 'Ochiq kalit', icon: KeyRound, color: 'purple' },
  { id: 'hashing', label: 'Xesh va imzo', icon: Fingerprint, color: 'emerald' },
  { id: 'tools', label: 'Qurollar', icon: SlidersHorizontal, color: 'sky' },
  { id: 'quiz', label: 'Viktorina', icon: Trophy, color: 'yellow' },
  { id: 'ctf', label: 'CTF Arena', icon: Flag, color: 'red' },
  { id: 'glossary', label: "Lug'at", icon: BookA, color: 'cyan' },
];

const COLORS = {
  cyan: { active: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40', dot: 'bg-cyan-400', icon: 'text-cyan-400' },
  amber: { active: 'bg-amber-500/15 text-amber-300 border-amber-500/40', dot: 'bg-amber-400', icon: 'text-amber-400' },
  purple: { active: 'bg-purple-500/15 text-purple-300 border-purple-500/40', dot: 'bg-purple-400', icon: 'text-purple-400' },
  emerald: { active: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40', dot: 'bg-emerald-400', icon: 'text-emerald-400' },
  sky: { active: 'bg-sky-500/15 text-sky-300 border-sky-500/40', dot: 'bg-sky-400', icon: 'text-sky-400' },
  indigo: { active: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/40', dot: 'bg-indigo-400', icon: 'text-indigo-400' },
  yellow: { active: 'bg-yellow-500/15 text-yellow-300 border-yellow-500/40', dot: 'bg-yellow-400', icon: 'text-yellow-400' },
  red: { active: 'bg-red-500/15 text-red-300 border-red-500/40', dot: 'bg-red-400', icon: 'text-red-400' },
};

export default function Navbar({ activeTab, setActiveTab, onOpenTheory }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useCourseProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const go = (id) => {
    setMobileOpen(false);
    setActiveTab(id);
  };

  return (
    <>
      {/* Hash-router ishlatilgani uchun havola emas, tugma: fokusni asosiy mazmunga o'tkazadi */}
      <button
        onClick={() => document.getElementById('main')?.focus()}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-3 focus:py-2 focus:rounded-lg focus:bg-cyan-500 focus:text-slate-950 focus:font-bold"
      >
        Asosiy mazmunga o'tish
      </button>
      <header className={`sticky top-0 z-50 transition-all duration-300 border-b ${scrolled ? 'bg-slate-950/95 backdrop-blur-2xl border-slate-800/80 shadow-2xl shadow-black/20' : 'bg-slate-950/80 backdrop-blur-xl border-slate-800/50'}`}>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button onClick={() => go('home')} className="flex items-center gap-3 group text-left flex-shrink-0" aria-label="KriptoLab — bosh sahifa">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-[1.5px] group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-shadow">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <ShieldCheck className="w-4.5 h-4.5 text-cyan-400" />
                </div>
              </div>
              <div className="hidden sm:block">
                <span className="font-black text-lg tracking-tight bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">KriptoLab</span>
                <p className="text-[10px] text-slate-500 leading-none mt-0.5">Kriptografiyani 0 dan o'rganing</p>
              </div>
            </button>

            <div className="flex items-center gap-2">
              {progress.doneCount > 0 && (
                <button
                  onClick={() => go('course')}
                  className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700"
                  title="Kursdagi progressingiz"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="font-mono">{progress.doneCount}/{progress.total}</span>
                  <span className="w-16 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <span className="block h-full bg-gradient-to-r from-cyan-500 to-indigo-500" style={{ width: `${progress.percent}%` }} />
                  </span>
                </button>
              )}
              <button
                onClick={onOpenTheory}
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-indigo-600/80 to-purple-600/80 hover:from-indigo-500 hover:to-purple-500 text-white border border-indigo-500/30 transition-all"
              >
                <BookOpen className="w-3.5 h-3.5" /> Qo'llanma
              </button>
              <button
                aria-label={mobileOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-xl border border-slate-700/50 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <nav aria-label="Asosiy bo'limlar" className="hidden lg:flex items-center gap-1 py-2 overflow-x-auto no-scrollbar border-t border-slate-800/50">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const c = COLORS[item.color];
              return (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${isActive ? c.active : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800 border-transparent'}`}
                >
                  <Icon className={`w-3 h-3 flex-shrink-0 ${isActive ? c.icon : ''}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {mobileOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} aria-hidden />
          <div role="dialog" aria-modal="true" aria-label="Menyu" className="fixed top-0 right-0 h-full w-72 z-50 bg-slate-950 border-l border-slate-800 shadow-2xl lg:hidden flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                <span className="font-bold text-white text-sm">KriptoLab</span>
              </div>
              <button onClick={() => setMobileOpen(false)} aria-label="Yopish" className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav className="flex flex-col gap-1 p-3 flex-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const c = COLORS[item.color];
                return (
                  <button
                    key={item.id}
                    onClick={() => go(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-left border ${isActive ? c.active : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border-transparent'}`}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? c.icon : 'text-slate-500'}`} />
                    <span>{item.label}</span>
                    {isActive && <span className={`ml-auto w-2 h-2 rounded-full ${c.dot}`} />}
                  </button>
                );
              })}
            </nav>
            <div className="p-3 border-t border-slate-800">
              <button onClick={() => { setMobileOpen(false); onOpenTheory(); }} className="w-full flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                <BookOpen className="w-4 h-4" /> Qo'llanma
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
