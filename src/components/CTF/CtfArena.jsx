import React, { useMemo, useState, useSyncExternalStore } from 'react';
import confetti from 'canvas-confetti';
import {
  Flag, CheckCircle2, Search, ChevronDown, Trophy, RotateCcw, Send, Lightbulb, BookOpen,
  FlaskConical, Terminal, PenLine, Copy, Check, Eye, XCircle,
} from 'lucide-react';
import { CTF_CHALLENGES } from '../../data/ctfData';
import { normalizeFlag } from '../../data/ctfNormalize';
import { sha256Sync } from '../../utils/hashingUtils';
import Markdown from '../Markdown';

// ── Progress (localStorage) ─────────────────────────────────────────────
const KEY = 'kriptolab.ctf.v2';
const EMPTY = { solved: [], revealed: [] };
let cache = null;
const listeners = new Set();
function read() {
  if (cache) return cache;
  try {
    const p = JSON.parse(localStorage.getItem(KEY) || 'null') || EMPTY;
    cache = { solved: p.solved || [], revealed: p.revealed || [] };
  } catch {
    cache = EMPTY;
  }
  return cache;
}
function write(next) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private rejim */
  }
  listeners.forEach((l) => l());
}
const subscribe = (cb) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

const DIFF = {
  Oson: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  "O'rta": 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  Qiyin: 'bg-red-500/10 text-red-400 border-red-500/30',
};
const TOOL = {
  "Qog'oz": { icon: PenLine, label: "Qog'oz va qalam", cls: 'text-amber-300' },
  Laboratoriya: { icon: FlaskConical, label: 'KriptoLab laboratoriyasi', cls: 'text-cyan-300' },
  Skript: { icon: Terminal, label: 'Python / skript', cls: 'text-purple-300' },
};

function ChallengeCard({ c, solved, revealed, onSolve, onReveal, navigate }) {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState('');
  const [hintsShown, setHintsShown] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [copied, setCopied] = useState(false);
  const Tool = TOOL[c.tool] || TOOL["Qog'oz"];

  const submit = (e) => {
    e.preventDefault();
    if (!answer.trim()) return;
    const ok = sha256Sync(normalizeFlag(answer)) === c.answerHash;
    if (ok) {
      setFeedback({ ok: true, msg: "To'g'ri! Bayroq qabul qilindi." });
      onSolve(c.id);
    } else {
      setFeedback({ ok: false, msg: "Noto'g'ri. Javob formatini tekshiring yoki maslahatdan foydalaning." });
    }
  };

  const copy = () => {
    navigator.clipboard?.writeText(c.data);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const done = solved || revealed;

  return (
    <div className={`rounded-2xl border overflow-hidden transition-colors ${solved ? 'bg-emerald-950/20 border-emerald-700/50' : revealed ? 'bg-slate-900/40 border-slate-700' : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'}`}>
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="w-full text-left p-4 flex items-start gap-3">
        <div className={`w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center ${solved ? 'bg-emerald-600' : 'bg-slate-800'}`}>
          {solved ? <CheckCircle2 className="w-4 h-4 text-white" /> : <Flag className="w-4 h-4 text-slate-300" />}
        </div>
        <div className="flex-1 min-w-0 space-y-1">
          <div className="text-sm font-bold text-white">
            #{c.id}. {c.title}
          </div>
          <div className="flex items-center gap-1.5 flex-wrap text-[10px]">
            <span className={`px-1.5 py-0.5 rounded border font-mono ${DIFF[c.difficulty]}`}>{c.difficulty}</span>
            <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">{c.category}</span>
            <span className={`flex items-center gap-1 ${Tool.cls}`}><Tool.icon className="w-3 h-3" />{Tool.label}</span>
            {solved && <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">✓ Yechildi</span>}
            {revealed && !solved && <span className="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">Yechim ko'rilgan</span>}
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 flex-shrink-0">
          <span className={`text-sm font-black font-mono ${solved ? 'text-emerald-400' : 'text-amber-400'}`}>{c.points}</span>
          <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-slate-800/60 pt-3">
          <p className="text-sm text-slate-300 leading-relaxed">{c.story}</p>
          <div className="relative">
            <pre className="p-3 pr-10 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300 whitespace-pre-wrap break-all">{c.data}</pre>
            <button onClick={copy} aria-label="Nusxalash" className="absolute top-2 right-2 p-1.5 rounded-md bg-slate-800 text-slate-400 hover:text-white">
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
          <div className="text-sm text-white font-semibold">🎯 {c.task}</div>
          <div className="text-[11px] text-slate-500">Javob formati: {c.format}. Bo'shliq va katta-kichik harf farqi yo'q; <span className="font-mono">KRIPTOLAB{'{...}'}</span> ko'rinishida yozish ham mumkin.</div>

          {!done && (
            <form onSubmit={submit} className="flex gap-2">
              <input
                value={answer}
                onChange={(e) => { setAnswer(e.target.value); setFeedback(null); }}
                placeholder="Javobingiz…"
                spellCheck={false}
                aria-label={`#${c.id} javobi`}
                className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm font-mono text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
              />
              <button type="submit" disabled={!answer.trim()} className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white text-sm font-bold flex items-center gap-1.5">
                <Send className="w-3.5 h-3.5" /> Tekshirish
              </button>
            </form>
          )}
          {feedback && (
            <div className={`text-xs p-2.5 rounded-lg border flex items-center gap-2 ${feedback.ok ? 'bg-emerald-950/40 border-emerald-700 text-emerald-300' : 'bg-red-950/40 border-red-800 text-red-300'}`}>
              {feedback.ok ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />} {feedback.msg}
            </div>
          )}

          {c.hints.slice(0, hintsShown).map((h, i) => (
            <div key={i} className="text-xs p-2.5 rounded-lg bg-amber-950/20 border border-amber-800/30 text-amber-200/90 flex gap-2">
              <Lightbulb className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-amber-400" />
              <span><strong>{i + 1}-maslahat:</strong> {h}</span>
            </div>
          ))}

          <div className="flex flex-wrap gap-2">
            {!done && hintsShown < c.hints.length && (
              <button onClick={() => setHintsShown(hintsShown + 1)} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5" /> {hintsShown === 0 ? 'Maslahat' : 'Yana maslahat'} ({hintsShown}/{c.hints.length})
              </button>
            )}
            {c.lab && (
              <button onClick={() => navigate(c.lab.tab, c.lab.sub)} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20 flex items-center gap-1.5">
                <FlaskConical className="w-3.5 h-3.5" /> Laboratoriyani ochish
              </button>
            )}
            {!done && hintsShown >= c.hints.length && (
              <button onClick={() => onReveal(c.id)} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700 hover:text-white flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" /> Yechimni ko'rsatish (ball berilmaydi)
              </button>
            )}
          </div>

          {done && (
            <div className="p-3 rounded-xl bg-slate-950 border border-emerald-900/40 space-y-1">
              <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> Yechim tahlili</div>
              <Markdown source={c.solution} className="!text-sm !leading-6" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function CtfArena({ navigate }) {
  const progress = useSyncExternalStore(subscribe, read, () => EMPTY);
  const solved = new Set(progress.solved);
  const revealed = new Set(progress.revealed);
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');
  const [diff, setDiff] = useState('all');
  const [hideSolved, setHideSolved] = useState(false);

  const categories = useMemo(() => [...new Set(CTF_CHALLENGES.map((c) => c.category))], []);
  const total = CTF_CHALLENGES.reduce((s, c) => s + c.points, 0);
  const score = CTF_CHALLENGES.filter((c) => solved.has(c.id)).reduce((s, c) => s + c.points, 0);

  const list = CTF_CHALLENGES.filter((c) => {
    if (cat !== 'all' && c.category !== cat) return false;
    if (diff !== 'all' && c.difficulty !== diff) return false;
    if (hideSolved && solved.has(c.id)) return false;
    if (query && !`${c.title} ${c.category} ${c.story}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  const onSolve = (id) => {
    const cur = read();
    if (cur.solved.includes(id)) return;
    write({ ...cur, solved: [...cur.solved, id] });
    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
    } catch {
      /* confetti ixtiyoriy */
    }
  };
  const onReveal = (id) => {
    const cur = read();
    if (!cur.revealed.includes(id)) write({ ...cur, revealed: [...cur.revealed, id] });
  };
  const reset = () => {
    if (window.confirm("CTF progressi (yechilgan topshiriqlar) o'chirilsinmi?")) write(EMPTY);
  };

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-red-950/20 border border-slate-800">
        <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
        <div className="relative flex flex-wrap items-start justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              <Trophy className="w-6 h-6 text-amber-400" /> CTF Arena
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              CTF (Capture The Flag) — shifrlangan ma'lumotdan yashirin javobni ("bayroqni") topish musobaqasi. Har bir topshiriq kursdagi
              bir mavzuga mos: avval darsni o'qing, keyin shu yerda kriptotahlilchi sifatida sinab ko'ring. Javoblar brauzeringizda tekshiriladi,
              progress shu qurilmada saqlanadi.
            </p>
            <div className="flex flex-wrap gap-3 text-[11px] text-slate-500">
              {Object.values(TOOL).map((t) => (
                <span key={t.label} className={`flex items-center gap-1 ${t.cls}`}><t.icon className="w-3 h-3" /> {t.label}</span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4 min-w-[220px] space-y-2">
            <div className="flex justify-between text-xs text-slate-400">
              <span>Ball</span>
              <span className="font-mono font-bold text-amber-300">{score} / {total}</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-amber-500 to-red-500 transition-all" style={{ width: `${(score / total) * 100}%` }} />
            </div>
            <div className="flex justify-between text-xs text-slate-400">
              <span>Yechildi: <strong className="text-emerald-400">{solved.size}</strong> / {CTF_CHALLENGES.length}</span>
              {(solved.size > 0 || revealed.size > 0) && (
                <button onClick={reset} className="flex items-center gap-1 text-slate-500 hover:text-white"><RotateCcw className="w-3 h-3" /> Tozalash</button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Qidirish…" aria-label="Topshiriqlarni qidirish" className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500" />
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Mavzu" className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-sm text-slate-200">
          <option value="all">Barcha mavzular</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={diff} onChange={(e) => setDiff(e.target.value)} aria-label="Qiyinlik" className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-sm text-slate-200">
          <option value="all">Har qanday qiyinlik</option>
          {Object.keys(DIFF).map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <label className="flex items-center gap-1.5 text-xs text-slate-400 px-2">
          <input type="checkbox" checked={hideSolved} onChange={(e) => setHideSolved(e.target.checked)} className="accent-cyan-500" /> Yechilganlarni yashirish
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
        {list.map((c) => (
          <ChallengeCard key={c.id} c={c} solved={solved.has(c.id)} revealed={revealed.has(c.id)} onSolve={onSolve} onReveal={onReveal} navigate={navigate} />
        ))}
      </div>
      {list.length === 0 && <div className="text-center text-sm text-slate-500 py-12">Filtrga mos topshiriq yo'q.</div>}
    </div>
  );
}
