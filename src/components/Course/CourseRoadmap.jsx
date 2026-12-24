import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { COURSE_MODULES, ALL_LESSONS, TOTAL_MINUTES } from '../../data/courseData';
import useCourseProgress from '../../hooks/useCourseProgress';

/** Bosh sahifadagi "O'quv yo'li": modullar daftar qatorlari ko'rinishida, progress bilan. */
export default function CourseRoadmap({ navigate }) {
  const progress = useCourseProgress();
  const next = progress.nextLesson;
  const started = progress.doneCount > 0;

  return (
    <section id="kurs" className="border-t border-slate-50">
      <div className="py-16 flex flex-wrap gap-x-16 gap-y-8">
        <div className="flex-[1_1_280px] max-w-sm flex flex-col gap-3">
          <div className="font-mono text-xs font-bold text-cyan-300">01 / KURS</div>
          <h2 className="m-0 text-4xl leading-tight font-extrabold">Bir yo'l, {COURSE_MODULES.length} bosqich</h2>
          <p className="m-0 text-slate-300">
            {ALL_LESSONS.length} dars, taxminan {Math.round(TOTAL_MINUTES / 60)} soat. Tartib bilan o'qing: har bir bosqich oldingisiga
            tayanadi. Progress brauzeringizda saqlanadi, ro'yxatdan o'tish shart emas.
          </p>
          <button
            onClick={() => navigate('course', started && next ? next.id : null)}
            className="self-start mt-2 inline-flex items-center gap-2 px-5 py-3 font-mono text-sm font-bold bg-cyan-500 hover:bg-cyan-600 text-slate-950 border border-slate-50"
          >
            {started ? `Davom ettirish · ${progress.percent}%` : 'Kursni boshlash'}
            <ArrowRight className="w-4 h-4" aria-hidden />
          </button>
        </div>

        <ol className="flex-[999_1_560px] min-w-0 m-0 p-0 list-none border-t border-slate-50">
          {COURSE_MODULES.map((mod, i) => {
            const done = mod.lessons.filter((l) => progress.completed.has(l.id)).length;
            const complete = done === mod.lessons.length;
            return (
              <li key={mod.id} className="border-b border-slate-50">
                <button
                  onClick={() => navigate('course', mod.lessons[0].id)}
                  className="ledger-row w-full grid grid-cols-[48px_minmax(0,1fr)_auto] gap-4 items-baseline px-2 py-4 text-left"
                >
                  <span className="font-mono text-sm text-slate-500">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block text-lg font-semibold">{mod.title}</span>
                    <span className="block text-sm text-slate-500">{mod.lessons.map((l) => l.title.split(':')[0]).join(' · ')}</span>
                  </span>
                  <span className="font-mono text-xs text-slate-500 flex items-center gap-1.5 whitespace-nowrap">
                    {complete ? <><Check className="w-4 h-4 text-emerald-400" aria-hidden /> tugadi</> : `${done}/${mod.lessons.length}`}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
