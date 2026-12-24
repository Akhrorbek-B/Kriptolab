import React, { useState } from 'react';
import { simulateEnigmaChar, enigmaStep, enigmaText, parsePlugboard, ENIGMA_ROTORS } from '../../utils/classicalCiphers';
import { Cpu, RotateCcw, Lightbulb, Sparkles, Info, Plug } from 'lucide-react';

const L = (n) => String.fromCharCode(65 + n);
const ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Z', 'U', 'I', 'O'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K'],
  ['P', 'Y', 'X', 'C', 'V', 'B', 'N', 'M', 'L'],
];

export default function EnigmaMini() {
  const [start, setStart] = useState({ left: 0, middle: 0, right: 0 });
  const [pos, setPos] = useState({ left: 0, middle: 0, right: 0 });
  const [plugStr, setPlugStr] = useState('');
  const [activeLamp, setActiveLamp] = useState(null);
  const [lastTrace, setLastTrace] = useState([]);
  const [typedIn, setTypedIn] = useState('');
  const [typedOut, setTypedOut] = useState('');
  const [text, setText] = useState('SALOMDUNYO');

  const plugboard = parsePlugboard(plugStr);
  const textResult = enigmaText(text, start, plugboard);

  const resetMachine = (nextStart = start) => {
    setPos(nextStart);
    setActiveLamp(null);
    setLastTrace([]);
    setTypedIn('');
    setTypedOut('');
  };

  const setStartRotor = (which, delta) => {
    const next = { ...start, [which]: (start[which] + delta + 26) % 26 };
    setStart(next);
    resetMachine(next);
  };

  const press = (char) => {
    const nextPos = enigmaStep(pos);
    const { char: out, trace } = simulateEnigmaChar(char, nextPos, plugboard);
    setPos(nextPos);
    setActiveLamp(out);
    setLastTrace(trace);
    setTypedIn((s) => (s + char).slice(-60));
    setTypedOut((s) => (s + out).slice(-60));
  };

  const onKeyDown = (e) => {
    const k = e.key.toUpperCase();
    if (/^[A-Z]$/.test(k) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      press(k);
    }
  };

  const rotorCols = [
    { key: 'left', name: 'Chap (I)', notch: ENIGMA_ROTORS.I.notch },
    { key: 'middle', name: "O'rta (II)", notch: ENIGMA_ROTORS.II.notch },
    { key: 'right', name: "O'ng (III) — tez", notch: ENIGMA_ROTORS.III.notch },
  ];

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h3 className="text-lg font-bold text-white">Enigma I — elektromexanik rotorli shifr</h3>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 font-mono">1930–1945</span>
          </div>
          <div className="text-xs text-slate-400 font-mono">Rotorlar I-II-III · Reflektor B · tarixiy simlar</div>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Ikkinchi jahon urushida Germaniya qo'shinlari ishlatgan mashina. Har bir tugma bosilganda <strong>avval</strong> o'ng rotor bir qadam
          aylanadi, keyin elektr signali rotorlar orqali reflektorgacha borib, boshqa yo'l bilan qaytadi va chiroqni yoqadi.
          Shuning uchun bir xil harf har safar boshqa harfga aylanadi. Simulyator haqiqiy Enigma I simlarini ishlatadi:
          AAA holatida <span className="font-mono text-amber-300">AAAAA → BDZGO</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-5 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 space-y-5">
          {/* Rotorlar */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-amber-400" /> Boshlang'ich holat (kunlik kalit)
              </div>
              <button
                onClick={() => resetMachine()}
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs"
                title="Rotorlarni boshlang'ich holatga qaytarish"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Qaytarish
              </button>
            </div>
            <div className="flex flex-wrap items-end justify-center gap-5">
              {rotorCols.map((rot) => (
                <div key={rot.key} className="flex flex-col items-center gap-1">
                  <span className="text-[10px] text-slate-500 font-mono">{rot.name}</span>
                  <div className="flex items-center gap-1">
                    <button onClick={() => setStartRotor(rot.key, -1)} aria-label={`${rot.name} orqaga`} className="w-6 h-7 rounded bg-slate-800 hover:bg-slate-700 text-sm text-slate-300 font-bold">−</button>
                    <div className="w-10 h-10 rounded-lg bg-slate-900 border border-amber-500/40 text-amber-400 font-mono font-bold flex items-center justify-center glow-amber">
                      {L(pos[rot.key])}
                    </div>
                    <button onClick={() => setStartRotor(rot.key, 1)} aria-label={`${rot.name} oldinga`} className="w-6 h-7 rounded bg-slate-800 hover:bg-slate-700 text-sm text-slate-300 font-bold">+</button>
                  </div>
                  <span className="text-[10px] text-slate-600 font-mono">boshl.: {L(start[rot.key])} · notch {rot.notch}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 text-center leading-relaxed">
              O'ng rotor har bosishda suriladi. U o'z "notch" harfidan o'tganda o'rta rotor suriladi; o'rta rotor notch'ga yetganda
              keyingi bosishda u chap rotor bilan birga yana suriladi (tarixiy "ikki marta qadam" effekti).
            </p>
          </div>

          {/* Kommutatsiya paneli */}
          <label className="block p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Plug className="w-3.5 h-3.5 text-amber-400" /> Kommutatsiya paneli (Steckerbrett) — ixtiyoriy
            </span>
            <input
              value={plugStr}
              onChange={(e) => { setPlugStr(e.target.value.toUpperCase()); resetMachine(); }}
              placeholder="Masalan: AB CD EF (har juftlik o'zaro almashadi)"
              className="w-full p-2 rounded-lg bg-slate-900 border border-slate-800 text-sm font-mono text-amber-300 focus:outline-none focus:border-amber-500/60"
            />
            <span className="text-[11px] text-slate-500">Faol juftliklar: {Object.keys(plugboard).length / 2} ta (urushda odatda 10 ta ishlatilgan)</span>
          </label>

          {/* Chiroqlar */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-center">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Chiroqlar paneli
            </span>
            {ROWS.map((row, i) => (
              <div key={i} className="flex justify-center gap-1.5 sm:gap-2">
                {row.map((ch) => (
                  <div
                    key={ch}
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-200 ${
                      activeLamp === ch ? 'bg-amber-400 text-slate-950 shadow-[0_0_20px_4px_rgba(251,191,36,0.8)] scale-110' : 'bg-slate-900 border border-slate-800 text-slate-500'
                    }`}
                  >
                    {ch}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Klaviatura */}
          <div
            tabIndex={0}
            onKeyDown={onKeyDown}
            className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-center focus:outline-none focus:border-amber-500/50"
          >
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              Klaviatura — bosing yoki shu yerni tanlab kompyuter klaviaturasida yozing
            </span>
            {ROWS.map((row, i) => (
              <div key={i} className="flex justify-center gap-1.5 sm:gap-2">
                {row.map((ch) => (
                  <button
                    key={ch}
                    onClick={() => press(ch)}
                    className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-slate-800 hover:bg-amber-500/20 active:bg-amber-500 active:text-slate-950 border border-slate-700 text-slate-200 font-mono text-xs font-bold active:scale-95"
                  >
                    {ch}
                  </button>
                ))}
              </div>
            ))}
            {typedIn && (
              <div className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-left font-mono text-xs">
                <span className="text-slate-500">Kiritildi:</span>
                <span className="text-slate-300 break-all">{typedIn}</span>
                <span className="text-slate-500">Chiqdi:</span>
                <span className="text-amber-300 font-bold break-all">{typedOut}</span>
              </div>
            )}
          </div>
        </div>

        {/* Signal yo'li */}
        <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" /> Elektr signalining yo'li
          </h4>
          {lastTrace.length > 0 ? (
            <div className="space-y-2 font-mono text-xs">
              <div className="space-y-1 p-3 rounded-xl bg-slate-950 border border-slate-800">
                {lastTrace.map((step, idx) => (
                  <div key={idx} className="flex items-center justify-between py-1 border-b border-slate-900 last:border-0">
                    <span className="text-slate-400">{step.stage}</span>
                    <span className="font-bold px-2 py-0.5 rounded bg-slate-900 text-amber-300 border border-slate-800">{step.char}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-10 text-center text-slate-500 text-xs">Klaviaturadagi harfni bosing — signal qaysi yo'ldan o'tganini shu yerda ko'rasiz.</div>
          )}
          <div className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-800/30 text-[11px] text-amber-200/90 leading-relaxed">
            <strong>Muhim xossa:</strong> reflektor tufayli hech bir harf hech qachon o'z-o'ziga shifrlanmaydi. Bu kichik zaiflik
            Bletchley Park kriptotahlilchilariga kriblarni joylashtirishda katta yordam bergan.
          </div>
        </div>
      </div>

      {/* Matn rejimi */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Butun matnni shifrlash / deshifrlash</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm font-mono text-slate-100 focus:outline-none focus:border-amber-500/60"
            placeholder="Matn kiriting (faqat A–Z harflari ishlatiladi)"
          />
          <div className="p-3 rounded-xl bg-slate-950/80 border border-amber-900/40 text-sm font-mono text-amber-300 break-all min-h-[84px]">
            {textResult.text || <span className="text-slate-600">Natija…</span>}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setText(textResult.text)}
            disabled={!textResult.text}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 disabled:opacity-40"
          >
            Natijani kirishga qo'yish (deshifrlashni tekshirish)
          </button>
          <span className="text-[11px] text-slate-500">
            Boshlang'ich holat: {L(start.left)}{L(start.middle)}{L(start.right)}
          </span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed flex gap-1.5">
          <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-amber-400" />
          Enigmada shifrlash va deshifrlash — bitta amal. Bob xuddi shu boshlang'ich holat va panel sozlamasini o'rnatib,
          shifrmatnni yozsa, ochiq matn chiqadi. Tugmani bosib buni tekshiring: natija asl matnga qaytadi.
        </p>
      </div>
    </div>
  );
}
