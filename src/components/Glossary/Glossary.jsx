import React, { useMemo, useState } from 'react';
import { BookA, Search, ArrowRight } from 'lucide-react';
import { GLOSSARY } from '../../data/glossary';
import { findLesson } from '../../data/courseData';

const collator = new Intl.Collator('uz', { sensitivity: 'base' });
const firstLetter = (t) => t.replace(/^[^A-Za-zʻ’']+/, '')[0]?.toUpperCase() || '#';

export default function Glossary({ navigate }) {
  const [q, setQ] = useState('');

  const sorted = useMemo(() => [...GLOSSARY].sort((a, b) => collator.compare(a.term, b.term)), []);
  const filtered = sorted.filter((g) => {
    if (!q) return true;
    const s = q.toLowerCase();
    return g.term.toLowerCase().includes(s) || g.en.toLowerCase().includes(s) || g.def.toLowerCase().includes(s);
  });
  const groups = filtered.reduce((acc, g) => {
    const l = firstLetter(g.term);
    (acc[l] ||= []).push(g);
    return acc;
  }, {});
  const letters = Object.keys(groups);

  return (
    <div className="space-y-6 section-enter">
      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/20 border border-slate-800 space-y-3">
        <h2 className="text-2xl font-black text-white flex items-center gap-2"><BookA className="w-6 h-6 text-cyan-400" /> Atamalar lug'ati</h2>
        <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
          Kursda uchraydigan {GLOSSARY.length} ta asosiy atama sodda tilda. Har bir atama yonida inglizcha nomi berilgan — internetda va
          kitoblarda qidirish uchun. "Batafsil" tugmasi atama to'liq tushuntiriladigan darsni ochadi.
        </p>
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Atamani qidiring: nonce, xesh, RSA…"
            aria-label="Atamani qidirish"
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {!q && (
        <nav aria-label="Harflar bo'yicha" className="flex flex-wrap gap-1">
          {letters.map((l) => (
            <a key={l} href={`#/glossary`} onClick={(e) => { e.preventDefault(); document.getElementById(`gl-${l}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 hover:text-cyan-300 hover:border-cyan-500/50 flex items-center justify-center">
              {l}
            </a>
          ))}
        </nav>
      )}

      {letters.map((l) => (
        <section key={l} id={`gl-${l}`} className="space-y-3 scroll-mt-24">
          <h3 className="text-lg font-black text-cyan-400 border-b border-slate-800 pb-1">{l}</h3>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {groups[l].map((g) => {
              const lesson = g.lesson ? findLesson(g.lesson)?.lesson : null;
              return (
                <div key={g.term} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
                  <dt>
                    <span className="text-sm font-bold text-white">{g.term}</span>
                    <span className="text-xs text-slate-500 ml-2 italic">{g.en}</span>
                  </dt>
                  <dd className="text-sm text-slate-300 leading-relaxed">{g.def}</dd>
                  {lesson && (
                    <dd>
                      <button onClick={() => navigate('course', lesson.id)} className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                        Batafsil: {lesson.title} <ArrowRight className="w-3 h-3" />
                      </button>
                    </dd>
                  )}
                </div>
              );
            })}
          </dl>
        </section>
      ))}
      {filtered.length === 0 && <p className="text-center text-sm text-slate-500 py-10">"{q}" bo'yicha atama topilmadi.</p>}
    </div>
  );
}
