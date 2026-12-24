import React, { useState, useEffect } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';
import useCourseProgress from '../hooks/useCourseProgress';

const NAV_ITEMS = [
  { id: 'home', label: 'Bosh sahifa' },
  { id: 'course', label: "O'quv kursi", short: "Kurs" },
  { id: 'classical', label: 'Klassik shifrlar', short: "Klassik" },
  { id: 'modern', label: 'AES va rejimlar', short: "AES" },
  { id: 'asymmetric', label: 'Ochiq kalit', short: "Ochiq kalit" },
  { id: 'hashing', label: 'Xesh va imzo', short: "Xesh" },
  { id: 'tools', label: 'Qurollar', short: "Qurollar" },
  { id: 'quiz', label: 'Viktorina', short: "Viktorina" },
  { id: 'ctf', label: 'CTF Arena', short: "CTF" },
  { id: 'glossary', label: "Lug'at", short: "Lug'at" },
];


export default function Navbar({ activeTab, setActiveTab, onOpenTheory }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progress = useCourseProgress();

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
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-3 focus:py-2 focus:bg-cyan-500 focus:text-slate-950 focus:font-bold"
      >
        Asosiy mazmunga o'tish
      </button>
      <header className="sticky top-0 z-50 bg-slate-950 border-b border-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 h-16">
            <button onClick={() => go('home')} className="flex items-center gap-2.5 font-mono font-extrabold text-lg tracking-tight" aria-label="KriptoLab — bosh sahifa">
              <span aria-hidden className="inline-flex items-center justify-center h-7 px-1.5 bg-slate-50 text-[#f1f0ea] text-[12px]">K→N</span>
              KriptoLab
            </button>

            <nav aria-label="Asosiy bo'limlar" className="hidden lg:flex items-center gap-1 font-mono text-[13px]">
              {NAV_ITEMS.filter((i) => i.id !== 'home').map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => go(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-2.5 py-2 whitespace-nowrap border-b-2 ${isActive ? 'border-cyan-500 font-bold' : 'border-transparent text-slate-400 hover:text-white'}`}
                  >
                    {item.short}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              {progress.doneCount > 0 && (
                <button
                  onClick={() => go('course')}
                  className="hidden md:flex items-center gap-2 px-2 py-2 font-mono text-xs text-slate-500 hover:text-white"
                  title="Kursdagi progressingiz"
                >
                  {progress.doneCount}/{progress.total}
                  <span className="w-14 h-1.5 bg-slate-800 overflow-hidden" aria-hidden>
                    <span className="block h-full bg-cyan-500" style={{ width: `${progress.percent}%` }} />
                  </span>
                </button>
              )}
              <button
                onClick={onOpenTheory}
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 font-mono text-xs font-bold border border-slate-50 hover:bg-slate-50 hover:text-[#f1f0ea]"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden /> Qo'llanma
              </button>
              <button
                aria-label={mobileOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-11 h-11 flex items-center justify-center border border-slate-50"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-[#121212]/40 lg:hidden" onClick={() => setMobileOpen(false)} aria-hidden />
          <div role="dialog" aria-modal="true" aria-label="Menyu" className="fixed top-0 right-0 h-full w-72 z-50 bg-slate-950 border-l border-slate-50 lg:hidden flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between px-4 h-16 border-b border-slate-50">
              <span className="font-mono font-extrabold">KriptoLab</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Yopish" className="w-11 h-11 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav className="flex flex-col flex-1 font-mono text-sm">
              {NAV_ITEMS.map((item, i) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => go(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center gap-3 px-4 py-3.5 text-left border-b border-slate-800 ${isActive ? 'bg-cyan-500 text-slate-950 font-bold' : 'hover:bg-slate-800'}`}
                  >
                    <span className="text-xs text-slate-500 w-5">{String(i).padStart(2, '0')}</span>
                    {item.label}
                  </button>
                );
              })}
            </nav>
            <div className="p-4">
              <button onClick={() => { setMobileOpen(false); onOpenTheory(); }} className="w-full flex items-center justify-center gap-2 py-3 font-mono text-sm font-bold border border-slate-50">
                <BookOpen className="w-4 h-4" aria-hidden /> Qo'llanma
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
