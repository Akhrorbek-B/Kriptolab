import React, { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, CheckCircle2, XCircle, ArrowRight, RotateCcw, BookOpen, ListChecks } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../../data/quizData';
import { findLesson } from '../../data/courseData';

const CATEGORIES = ['Hammasi', ...new Set(QUIZ_QUESTIONS.map((q) => q.category))];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildSet(category) {
  const pool = category === 'Hammasi' ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter((q) => q.category === category);
  // Variantlar tartibini ham aralashtiramiz — javobni joyidan yodlab bo'lmasin
  return shuffle(pool).map((q) => {
    const order = shuffle(q.options.map((_, i) => i));
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
  });
}

export default function QuizArena({ navigate }) {
  const [category, setCategory] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const start = (cat) => {
    setCategory(cat);
    setQuestions(buildSet(cat));
    setIndex(0);
    setAnswers({});
    setFinished(false);
  };

  const q = questions[index];
  const picked = q ? answers[q.id] : undefined;
  const score = questions.filter((x) => answers[x.id] === x.answer).length;
  const wrong = useMemo(() => questions.filter((x) => answers[x.id] !== undefined && answers[x.id] !== x.answer), [questions, answers]);

  const next = () => {
    if (index < questions.length - 1) setIndex(index + 1);
    else {
      setFinished(true);
      if (score / questions.length >= 0.8) {
        try {
          confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        } catch {
          /* ixtiyoriy */
        }
      }
    }
  };

  // ── Boshlang'ich ekran ──
  if (!category) {
    return (
      <div className="space-y-6">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/30 border border-slate-800 space-y-3">
          <h2 className="text-2xl font-black text-white flex items-center gap-2"><ListChecks className="w-6 h-6 text-cyan-400" /> Bilimni sinash</h2>
          <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
            {QUIZ_QUESTIONS.length} ta savol butun kurs bo'yicha. Savollar va variantlar har safar aralashtiriladi. Har javobdan keyin izoh
            ko'rsatiladi, oxirida esa xato qilgan mavzularingiz uchun tegishli darslarga havolalar beriladi.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CATEGORIES.map((c) => {
            const n = c === 'Hammasi' ? QUIZ_QUESTIONS.length : QUIZ_QUESTIONS.filter((x) => x.category === c).length;
            return (
              <button key={c} onClick={() => start(c)} className={`p-4 rounded-xl border text-left transition-colors ${c === 'Hammasi' ? 'bg-cyan-500/10 border-cyan-500/40 hover:bg-cyan-500/20' : 'bg-slate-900/60 border-slate-800 hover:border-slate-600'}`}>
                <div className="text-sm font-bold text-white">{c}</div>
                <div className="text-xs text-slate-500">{n} ta savol</div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Natija ──
  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const verdict = pct >= 90 ? "A'lo! Siz mavzuni chuqur tushunasiz." : pct >= 70 ? 'Yaxshi natija. Xatolaringizni ko\'rib chiqing.' : pct >= 50 ? "Qoniqarli. Quyidagi darslarni qayta o'qish tavsiya etiladi." : "Kursni boshidan ketma-ket o'qishni tavsiya qilamiz.";
    return (
      <div className="space-y-6">
        <div className="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-3">
          <Trophy className={`w-12 h-12 mx-auto ${pct >= 70 ? 'text-amber-400' : 'text-slate-500'}`} />
          <div className="text-4xl font-black text-white">{score} / {questions.length}</div>
          <div className="text-sm text-slate-400">{pct}% · {category}</div>
          <p className="text-slate-300">{verdict}</p>
          <div className="flex justify-center gap-2 pt-2">
            <button onClick={() => start(category)} className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold flex items-center gap-1.5"><RotateCcw className="w-4 h-4" /> Qayta urinish</button>
            <button onClick={() => setCategory(null)} className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold">Boshqa bo'lim</button>
          </div>
        </div>
        {wrong.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-300">Xato javoblar tahlili</h3>
            {wrong.map((x) => {
              const lesson = findLesson(x.lesson)?.lesson;
              return (
                <div key={x.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                  <div className="text-sm text-white font-semibold">{x.question}</div>
                  <div className="text-xs text-red-300 flex gap-1.5"><XCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" /> Sizning javobingiz: {x.options[answers[x.id]]}</div>
                  <div className="text-xs text-emerald-300 flex gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" /> To'g'ri javob: {x.options[x.answer]}</div>
                  <p className="text-xs text-slate-400">{x.explanation}</p>
                  {lesson && (
                    <button onClick={() => navigate('course', lesson.id)} className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" /> Darsni takrorlash: {lesson.title}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // ── Savol ──
  const lesson = findLesson(q.lesson)?.lesson;
  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <button onClick={() => setCategory(null)} className="hover:text-white">← Bo'limlar</button>
        <span>{category} · savol {index + 1} / {questions.length} · to'g'ri: <strong className="text-emerald-400">{score}</strong></span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all" style={{ width: `${((index + (picked !== undefined ? 1 : 0)) / questions.length) * 100}%` }} />
      </div>

      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5">
        <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">{q.category}</span>
        <h3 className="text-lg font-bold text-white leading-snug">{q.question}</h3>
        <div className="space-y-2" role="radiogroup" aria-label="Javob variantlari">
          {q.options.map((opt, i) => {
            const isPicked = picked === i;
            const isRight = i === q.answer;
            const state = picked === undefined ? 'idle' : isRight ? 'right' : isPicked ? 'wrong' : 'dim';
            return (
              <button
                key={i}
                role="radio"
                aria-checked={isPicked}
                disabled={picked !== undefined}
                onClick={() => setAnswers({ ...answers, [q.id]: i })}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm flex items-center gap-3 transition-colors ${
                  state === 'idle' ? 'bg-slate-950 border-slate-800 hover:border-cyan-500/60 text-slate-200'
                    : state === 'right' ? 'bg-emerald-950/40 border-emerald-600 text-emerald-200'
                      : state === 'wrong' ? 'bg-red-950/40 border-red-700 text-red-200'
                        : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                <span className="w-6 h-6 rounded-md bg-slate-800 text-xs font-bold flex items-center justify-center flex-shrink-0">{String.fromCharCode(65 + i)}</span>
                <span className="flex-1">{opt}</span>
                {state === 'right' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                {state === 'wrong' && <XCircle className="w-4 h-4 text-red-400" />}
              </button>
            );
          })}
        </div>

        {picked !== undefined && (
          <div className={`p-4 rounded-xl border text-sm space-y-2 ${picked === q.answer ? 'bg-emerald-950/20 border-emerald-800/50' : 'bg-amber-950/20 border-amber-800/40'}`}>
            <div className={`font-bold ${picked === q.answer ? 'text-emerald-300' : 'text-amber-300'}`}>{picked === q.answer ? "To'g'ri!" : "Noto'g'ri"}</div>
            <p className="text-slate-300">{q.explanation}</p>
            {lesson && picked !== q.answer && (
              <button onClick={() => navigate('course', lesson.id)} className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> Mavzu: {lesson.title}
              </button>
            )}
          </div>
        )}

        <div className="flex justify-end">
          <button onClick={next} disabled={picked === undefined} className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white text-sm font-bold flex items-center gap-1.5">
            {index < questions.length - 1 ? 'Keyingi savol' : 'Natijani ko\'rish'} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
