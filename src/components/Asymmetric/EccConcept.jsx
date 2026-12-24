import React, { useMemo, useState } from 'react';
import { Activity, Zap, AlertTriangle, Grid3x3 } from 'lucide-react';
import { ecAddReal, ecMultiples, ecPointsMod } from '../../utils/asymmetricCiphers';

const W = 380;
const H = 300;
const X_MIN = -4;
const X_MAX = 5;
const Y_MAX = 8;
const sx = (x) => ((x - X_MIN) / (X_MAX - X_MIN)) * W;
const sy = (y) => H / 2 - (y / Y_MAX) * (H / 2);
const fmt = (v) => (Math.abs(v) < 1e-9 ? '0' : v.toFixed(2));

function RealCurve() {
  const [a, setA] = useState(-3);
  const [b, setB] = useState(5);
  const [pi, setPi] = useState(0.2);
  const [qi, setQi] = useState(0.65);
  const [pNeg, setPNeg] = useState(false);
  const [qNeg, setQNeg] = useState(false);
  const [same, setSame] = useState(false);

  const disc = 4 * a ** 3 + 27 * b ** 2;
  const singular = disc === 0;

  // Egri chiziq x bo'yicha qaysi oraliqlarda mavjud (x³+ax+b ≥ 0)
  const { paths, validX } = useMemo(() => {
    const f = (x) => x ** 3 + a * x + b;
    const xs = [];
    const segs = [];
    let cur = null;
    for (let x = X_MIN; x <= X_MAX + 1e-9; x += 0.01) {
      const v = f(x);
      if (v >= 0) {
        xs.push(x);
        if (!cur) cur = [];
        cur.push(x);
      } else if (cur) {
        segs.push(cur);
        cur = null;
      }
    }
    if (cur) segs.push(cur);
    // Ildizni (f(x) = 0) aniq topish — egri chiziq uchlari uzilmasdan tutashadi
    const root = (lo, hi) => {
      for (let i = 0; i < 40; i++) {
        const mid = (lo + hi) / 2;
        if ((f(lo) >= 0) === (f(mid) >= 0)) lo = mid;
        else hi = mid;
      }
      return f(lo) >= 0 ? lo : hi;
    };
    const ps = segs.map((seg) => {
      const pts = [...seg];
      const leftRoot = pts[0] > X_MIN + 0.005;
      const rightRoot = pts[pts.length - 1] < X_MAX - 0.005;
      if (leftRoot) pts.unshift(root(pts[0], pts[0] - 0.01));
      if (rightRoot) pts.push(root(pts[pts.length - 1], pts[pts.length - 1] + 0.01));
      const yOf = (x) => Math.sqrt(Math.max(0, f(x)));
      const top = pts.map((x) => `${sx(x).toFixed(1)},${sy(yOf(x)).toFixed(1)}`);
      const bot = [...pts].reverse().map((x) => `${sx(x).toFixed(1)},${sy(-yOf(x)).toFixed(1)}`);
      // Chap uchi ildiz bo'lsa: pastki yarmini o'ngdan chapga, so'ng ildiz orqali yuqori yarmini
      // chapdan o'ngga — bitta uzluksiz chiziq. (Z faqat ikki uchi ham ildiz bo'lsa — yopiq "tuxum".)
      if (leftRoot) return `M ${bot.join(' L ')} L ${top.join(' L ')}${rightRoot ? ' Z' : ''}`;
      return `M ${top.join(' L ')} M ${bot.join(' L ')}`;
    });
    return { paths: ps, validX: xs };
  }, [a, b]);

  const pointAt = (frac, neg) => {
    if (!validX.length) return null;
    const x = validX[Math.min(validX.length - 1, Math.round(frac * (validX.length - 1)))];
    const y = Math.sqrt(Math.max(0, x ** 3 + a * x + b));
    return { x, y: neg ? -y : y };
  };

  const P = pointAt(pi, pNeg);
  const Q = same ? P : pointAt(qi, qNeg);
  const R = P && Q && !singular ? ecAddReal(P, Q, a) : null;
  const infinity = P && Q && !R && !singular;

  // Kesuvchi/urinma chiziqni ekran chegarasigacha cho'zish
  let line = null;
  if (R) {
    const m = R.slope;
    const x1 = X_MIN;
    const x2 = X_MAX;
    line = { x1: sx(x1), y1: sy(P.y + m * (x1 - P.x)), x2: sx(x2), y2: sy(P.y + m * (x2 - P.x)) };
  }
  const visible = (pt) => pt && Math.abs(pt.y) <= Y_MAX && pt.x >= X_MIN && pt.x <= X_MAX;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-pink-400" /> Egri chiziq va nuqtalar
        </h4>
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-center text-sm text-pink-300 font-bold">
          y² = x³ {a < 0 ? '−' : '+'} {Math.abs(a)}x {b < 0 ? '−' : '+'} {Math.abs(b)}
        </div>
        {[
          { l: 'a', v: a, set: setA, min: -5, max: 3 },
          { l: 'b', v: b, set: setB, min: -3, max: 10 },
        ].map((s) => (
          <label key={s.l} className="block">
            <div className="flex justify-between text-xs mb-1 text-slate-300">
              <span>Koeffitsient {s.l}</span>
              <span className="font-mono text-pink-300">{s.v}</span>
            </div>
            <input type="range" min={s.min} max={s.max} value={s.v} onChange={(e) => s.set(parseInt(e.target.value))} className="w-full accent-pink-400" />
          </label>
        ))}
        <div className={`p-2.5 rounded-lg border text-[11px] font-mono ${singular ? 'bg-red-950/30 border-red-800/50 text-red-300' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
          4a³ + 27b² = {disc} {singular ? '= 0 → egri chiziq "singulyar" (o\'tkir uchli), kriptografiyada ishlatib bo\'lmaydi!' : '≠ 0 ✓ silliq egri chiziq'}
        </div>

        <div className="space-y-3 pt-1">
          <label className="block">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-cyan-300 font-bold">P nuqta</span>
              <button onClick={() => setPNeg(!pNeg)} className="text-[11px] text-slate-400 hover:text-white">y belgisini almashtirish</button>
            </div>
            <input type="range" min="0" max="1" step="0.005" value={pi} onChange={(e) => setPi(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input type="checkbox" checked={same} onChange={(e) => setSame(e.target.checked)} className="accent-pink-400" />
            Q = P (nuqtani ikkilantirish: 2P)
          </label>
          {!same && (
            <label className="block">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-blue-300 font-bold">Q nuqta</span>
                <button onClick={() => setQNeg(!qNeg)} className="text-[11px] text-slate-400 hover:text-white">y belgisini almashtirish</button>
              </div>
              <input type="range" min="0" max="1" step="0.005" value={qi} onChange={(e) => setQi(parseFloat(e.target.value))} className="w-full accent-blue-400" />
            </label>
          )}
        </div>

        {P && Q && (
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] space-y-1 text-slate-400">
            <div><span className="text-cyan-300">P</span> = ({fmt(P.x)}, {fmt(P.y)})</div>
            <div><span className="text-blue-300">Q</span> = ({fmt(Q.x)}, {fmt(Q.y)})</div>
            {R && (
              <>
                <div className="pt-1 border-t border-slate-800">
                  {same ? 'urinma' : 'kesuvchi'} qiyaligi m = {same ? '(3x²+a)/(2y)' : '(y₂−y₁)/(x₂−x₁)'} = {fmt(R.slope)}
                </div>
                <div>x₃ = m² − x₁ − x₂ = {fmt(R.x)}</div>
                <div>y₃ = m(x₁ − x₃) − y₁ = {fmt(R.y)}</div>
                <div className="text-emerald-300 font-bold">{same ? '2P' : 'P + Q'} = ({fmt(R.x)}, {fmt(R.y)})</div>
              </>
            )}
            {infinity && <div className="text-amber-300">Chiziq vertikal: P + Q = ∞ (nol nuqta, "O")</div>}
          </div>
        )}
      </div>

      <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col items-center gap-4">
        <div className="w-full flex justify-between text-xs">
          <span className="font-bold text-slate-300 uppercase tracking-wider">Geometrik qo'shish</span>
          <span className="font-mono text-pink-400">{same ? '2P' : 'P + Q = R'}</span>
        </div>
        <div className="w-full max-w-xl rounded-2xl bg-slate-950 border border-pink-900/40 p-2">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto font-mono" role="img" aria-label="Elliptik egri chiziq grafigi">
            <defs>
              <clipPath id="ecc-clip"><rect x="0" y="0" width={W} height={H} /></clipPath>
            </defs>
            {Array.from({ length: X_MAX - X_MIN + 1 }, (_, i) => X_MIN + i).map((x) => (
              <line key={`gx${x}`} x1={sx(x)} y1="0" x2={sx(x)} y2={H} stroke="#1e293b" strokeWidth="0.5" />
            ))}
            <line x1="0" y1={sy(0)} x2={W} y2={sy(0)} stroke="#475569" strokeWidth="1" />
            <line x1={sx(0)} y1="0" x2={sx(0)} y2={H} stroke="#475569" strokeWidth="1" />
            <text x={W - 12} y={sy(0) - 5} fill="#64748b" fontSize="10">x</text>
            <text x={sx(0) + 5} y={12} fill="#64748b" fontSize="10">y</text>
            <g clipPath="url(#ecc-clip)">
              {paths.map((d, i) => <path key={i} d={d} fill="none" stroke="#ec4899" strokeWidth="2.5" />)}
              {line && <line {...line} stroke="#38bdf8" strokeWidth="1.3" strokeDasharray="5 3" />}
              {infinity && <line x1={sx(P.x)} y1="0" x2={sx(P.x)} y2={H} stroke="#fbbf24" strokeWidth="1.3" strokeDasharray="5 3" />}
              {R && visible(R) && visible(R.third) && (
                <line x1={sx(R.x)} y1={sy(R.third.y)} x2={sx(R.x)} y2={sy(R.y)} stroke="#a855f7" strokeWidth="1.3" strokeDasharray="2 2" />
              )}
              {R && visible(R.third) && (
                <>
                  <circle cx={sx(R.third.x)} cy={sy(R.third.y)} r="4" fill="#64748b" />
                  <text x={sx(R.third.x) + 7} y={sy(R.third.y) + 4} fill="#94a3b8" fontSize="10">−R</text>
                </>
              )}
              {P && <circle cx={sx(P.x)} cy={sy(P.y)} r="5" fill="#06b6d4" />}
              {P && <text x={sx(P.x) - 14} y={sy(P.y) - 8} fill="#22d3ee" fontSize="11" fontWeight="bold">P</text>}
              {Q && !same && <circle cx={sx(Q.x)} cy={sy(Q.y)} r="5" fill="#3b82f6" />}
              {Q && !same && <text x={sx(Q.x) + 8} y={sy(Q.y) - 8} fill="#60a5fa" fontSize="11" fontWeight="bold">Q</text>}
              {R && visible(R) && (
                <>
                  <circle cx={sx(R.x)} cy={sy(R.y)} r="6" fill="#10b981" />
                  <text x={sx(R.x) + 8} y={sy(R.y) + (R.y > 0 ? -8 : 14)} fill="#34d399" fontSize="11" fontWeight="bold">R</text>
                </>
              )}
            </g>
          </svg>
        </div>
        {R && !visible(R) && <p className="text-[11px] text-amber-300">Natija nuqta grafik chegarasidan tashqarida — P yoki Q ni suring.</p>}
        <ol className="w-full max-w-xl text-[11px] text-slate-400 space-y-1 list-decimal pl-5">
          <li>P va Q orqali to'g'ri chiziq o'tkaziladi (P = Q bo'lsa — urinma).</li>
          <li>Chiziq egri chiziqni yana bitta nuqtada kesadi — bu <span className="text-slate-300">−R</span>.</li>
          <li>−R ni x o'qiga nisbatan aks ettirsak, <span className="text-emerald-300">R = P + Q</span> hosil bo'ladi.</li>
          <li>Chiziq vertikal bo'lsa (Q = −P), uchinchi nuqta "cheksizlikda" — bu nol element: P + (−P) = ∞.</li>
        </ol>
      </div>
    </div>
  );
}

const G = { x: 5, y: 1 };

function FiniteCurve() {
  const p = 17;
  const a = 2;
  const b = 2;
  const [k, setK] = useState(7);
  const points = useMemo(() => ecPointsMod(a, b, p), []);
  const multiples = useMemo(() => ecMultiples(G, a, p, 25), []);
  const order = multiples.find((m) => m.point === null)?.k ?? '?';
  const kG = multiples[k - 1]?.point;
  const cell = 18;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Grid3x3 className="w-4 h-4 text-pink-400" /> Chekli maydondagi egri chiziq
        </h4>
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-center text-sm text-pink-300 font-bold">
          y² ≡ x³ + 2x + 2 (mod 17)
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Kriptografiyada egri chiziq silliq chiziq emas — bu tenglamani mod p bo'yicha qanoatlantiruvchi butun sonli nuqtalar
          to'plami. Bu yerda {points.length} ta nuqta + ∞ (jami {points.length + 1}). Boshlang'ich nuqta <span className="font-mono text-cyan-300">G = (5, 1)</span>,
          uning tartibi <span className="font-mono text-pink-300">{order}</span>: {order}·G = ∞.
        </p>
        <label className="block">
          <div className="flex justify-between text-xs mb-1 text-slate-300">
            <span>Maxfiy kalit k</span>
            <span className="font-mono text-pink-300 font-bold">{k}</span>
          </div>
          <input type="range" min="1" max={Number(order) || 19} value={k} onChange={(e) => setK(parseInt(e.target.value))} className="w-full accent-pink-400" />
        </label>
        <div className="p-3 rounded-xl bg-slate-950 border border-emerald-900/40 font-mono text-xs space-y-1">
          <div className="text-slate-400">Ochiq kalit Q = k·G</div>
          <div className="text-emerald-300 font-bold text-base">{kG ? `(${kG.x}, ${kG.y})` : '∞'}</div>
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed">
          k dan Q ni hisoblash oson (ikkilantirish va qo'shish). Teskari masala — Q dan k ni topish (ECDLP) — 256 bitli egri
          chiziqda amalda imkonsiz. Bu yerda nuqtalar bor-yo'g'i 19 ta, shuning uchun jadvaldan qarab "buzish" mumkin.
        </p>
      </div>

      <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex justify-center">
          <svg viewBox={`0 0 ${cell * (p + 1) + 10} ${cell * (p + 1) + 10}`} className="w-full max-w-sm h-auto font-mono" role="img" aria-label="Chekli maydondagi nuqtalar">
            {Array.from({ length: p }, (_, i) => (
              <g key={i}>
                <text x={cell * (i + 1) + 2} y={cell * (p + 1) + 6} fill="#475569" fontSize="7" textAnchor="middle">{i}</text>
                <text x={6} y={cell * (p - i) + 3} fill="#475569" fontSize="7" textAnchor="middle">{i}</text>
              </g>
            ))}
            {points.map((pt) => {
              const isG = pt.x === G.x && pt.y === G.y;
              const isK = kG && pt.x === kG.x && pt.y === kG.y;
              return (
                <circle
                  key={`${pt.x}-${pt.y}`}
                  cx={cell * (pt.x + 1) + 2}
                  cy={cell * (p - pt.y)}
                  r={isK || isG ? 6 : 4}
                  fill={isK ? '#10b981' : isG ? '#06b6d4' : '#ec4899'}
                  opacity={isK || isG ? 1 : 0.7}
                >
                  <title>({pt.x}, {pt.y})</title>
                </circle>
              );
            })}
          </svg>
        </div>
        <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
          {multiples.map((m) => (
            <button
              key={m.k}
              onClick={() => setK(m.k)}
              className={`px-2 py-1 rounded border ${m.k === k ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'}`}
            >
              {m.k}G = {m.point ? `(${m.point.x},${m.point.y})` : '∞'}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-slate-500">
          E'tibor bering: karralilar tartibsiz "sakraydi" — k·G ning joylashuvidan k ni taxmin qilib bo'lmaydi. ECC xavfsizligi shunga tayanadi.
        </p>
      </div>
    </div>
  );
}

export default function EccConcept() {
  const [view, setView] = useState('real');
  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-pink-400 animate-pulse" />
            <h3 className="text-lg font-bold text-white">Elliptik egri chiziqlar kriptografiyasi (ECC)</h3>
          </div>
          <div className="text-xs text-slate-400 font-mono">y² = x³ + ax + b</div>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          ECC TLS 1.3 (X25519, P-256), Signal, SSH (Ed25519), Bitcoin va Ethereum (secp256k1) da ishlatiladi. 256 bitli ECC kaliti
          taxminan 3072 bitli RSA kaliti bilan bir xil xavfsizlik (≈128 bit) beradi. Avval nuqtalarni qo'shish g'oyasini
          haqiqiy sonlarda ko'ring, keyin kriptografiyada ishlatiladigan chekli maydon variantiga o'ting.
        </p>
        <div className="flex gap-1 bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-xs w-fit">
          {[
            ['real', '1. Geometriya (haqiqiy sonlar)'],
            ['finite', '2. Chekli maydon (mod p)'],
          ].map(([id, l]) => (
            <button key={id} onClick={() => setView(id)} className={`px-3 py-1.5 rounded-md font-semibold ${view === id ? 'bg-pink-500 text-white' : 'text-slate-400 hover:text-white'}`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {view === 'real' ? <RealCurve /> : <FiniteCurve />}

      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" />
          <span className="text-slate-300">128 bit xavfsizlik uchun kalit uzunligi:</span>
        </div>
        <div className="flex gap-4 font-mono">
          <span className="text-slate-400">RSA: <strong className="text-red-400">3072 bit</strong></span>
          <span className="text-slate-400">ECC: <strong className="text-emerald-400">256 bit</strong></span>
        </div>
      </div>
      <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-800/30 text-[11px] text-amber-200/90 flex gap-2">
        <AlertTriangle className="w-4 h-4 flex-shrink-0" />
        <span>O'quv egri chiziqlaridagi kichik sonlar faqat tushunish uchun. Amalda faqat standart egri chiziqlardan (Curve25519, P-256) foydalaning — o'z egri chizig'ingizni tanlamang.</span>
      </div>
    </div>
  );
}
