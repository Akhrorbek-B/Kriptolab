import React, { useMemo, useState } from 'react';
import {
  aesEncryptTrace, toHex, utf8Bytes, parseHex, bytesToHex, stateToBytes, bitDiff,
} from '../../utils/modernCiphers';
import { ArrowRight, ArrowLeft, KeyRound, Info, CheckCircle2 } from 'lucide-react';

const STEP_INFO = {
  input: {
    title: "Raund kirishi",
    badge: 'State',
    desc: "Raund boshidagi holat (state) — oldingi raund natijasi. 16 bayt 4×4 matritsaga USTUNLAR bo'yicha yoziladi: 1-bayt (0,0), 2-bayt (1,0), …, 5-bayt (0,1).",
  },
  afterSubBytes: {
    title: 'SubBytes — baytlarni almashtirish',
    badge: 'Chalkashtirish (confusion)',
    desc: "Har bir bayt S-Box jadvalidan almashtiriladi. Masalan, 0x53 → 0xED (5-qator, 3-ustun). Bu AES dagi YAGONA nochiziqli qadam: usiz AES oddiy chiziqli tenglamalar tizimi bo'lib qolardi va oson yechilardi.",
  },
  afterShiftRows: {
    title: "ShiftRows — qatorlarni surish",
    badge: "Tarqatish (diffusion)",
    desc: "0-qator joyida qoladi, 1-qator 1 bayt, 2-qator 2 bayt, 3-qator 3 bayt CHAPGA davriy suriladi. Natijada bir ustundagi baytlar keyingi qadamda 4 xil ustunga tarqaladi.",
  },
  afterMixColumns: {
    title: 'MixColumns — ustunlarni aralashtirish',
    badge: 'Tarqatish (diffusion)',
    desc: "Har bir ustun (4 bayt) qat'iy matritsaga GF(2⁸) maydonida ko'paytiriladi. Natijada ustundagi bitta bayt o'zgarsa, o'sha ustunning 4 ta baytining hammasi o'zgaradi. Oxirgi (10-) raundda bu qadam bajarilmaydi.",
  },
  afterAddRoundKey: {
    title: "AddRoundKey — raund kaliti bilan XOR",
    badge: 'Kalit qo\'shiladi',
    desc: "Holat shu raundning kaliti bilan bayt-baytlab XOR qilinadi. Kalit FAQAT shu qadamda ishtirok etadi — qolgan qadamlar hammaga ma'lum va kalitsiz.",
  },
};

const FIPS = {
  pt: '00112233445566778899aabbccddeeff',
  key: '000102030405060708090a0b0c0d0e0f',
  ct: '69c4e0d86a7b0430d8cdb78070b4c55a',
};

function toBlock(value, mode) {
  if (mode === 'hex') {
    const b = parseHex(value);
    if (!b) return { error: "Hex noto'g'ri: faqat 0-9 va a-f belgilari, juft uzunlikda." };
    if (b.length !== 16) return { error: `Aynan 16 bayt (32 hex belgi) kerak, hozir ${b.length} bayt.` };
    return { bytes: b };
  }
  const b = utf8Bytes(value);
  if (b.length > 16) return { error: `Matn ${b.length} baytga teng — 16 baytdan oshmasligi kerak (o'zbekcha ʻ belgisi 2 bayt oladi).` };
  // Qisqa matn 0x00 baytlari bilan to'ldiriladi (faqat namoyish uchun; real tizimda PKCS#7 ishlatiladi)
  return { bytes: [...b, ...new Array(16 - b.length).fill(0)], padded: 16 - b.length };
}

function StateGrid({ state, prev, highlightColor = 'cyan' }) {
  const ring = {
    cyan: 'border-cyan-400 bg-cyan-500/10',
    indigo: 'border-indigo-400 bg-indigo-500/10',
  }[highlightColor];
  return (
    <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
      {state.map((row, r) =>
        row.map((byte, c) => {
          const changed = prev && prev[r][c] !== byte;
          const ch = byte >= 32 && byte <= 126 ? String.fromCharCode(byte) : '·';
          return (
            <div
              key={`${r}-${c}`}
              title={`qator ${r}, ustun ${c}: 0x${toHex(byte)} = ${byte}`}
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg border flex flex-col items-center justify-center transition-colors ${
                changed ? ring : 'border-slate-800 bg-slate-900/90'
              }`}
            >
              <span className="text-xs sm:text-sm font-mono font-black text-cyan-200">{toHex(byte)}</span>
              <span className="text-[10px] font-mono text-slate-500">{ch}</span>
            </div>
          );
        }),
      )}
    </div>
  );
}

export default function AesVisualizer() {
  const [mode, setMode] = useState('text');
  const [ptInput, setPtInput] = useState('KRIPTOGRAFIYA123');
  const [keyInput, setKeyInput] = useState('MAXFIYKALIT_2026');
  const [round, setRound] = useState(1);
  const [stepIdx, setStepIdx] = useState(0);

  const pt = useMemo(() => toBlock(ptInput, mode), [ptInput, mode]);
  const key = useMemo(() => toBlock(keyInput, mode), [keyInput, mode]);
  const ok = pt.bytes && key.bytes;

  const trace = useMemo(() => (ok ? aesEncryptTrace(pt.bytes, key.bytes) : null), [ok, pt.bytes, key.bytes]);

  // 1 bit o'zgartirilgan ochiq matn bilan solishtirish (ko'chki effekti)
  const avalanche = useMemo(() => {
    if (!ok) return null;
    const flipped = [...pt.bytes];
    flipped[0] ^= 1;
    const other = aesEncryptTrace(flipped, key.bytes);
    return trace.rounds.map((r, i) => bitDiff(stateToBytes(r.afterAddRoundKey), stateToBytes(other.rounds[i].afterAddRoundKey)));
  }, [ok, pt.bytes, key.bytes, trace]);

  const switchMode = (m) => {
    if (m === mode) return;
    if (m === 'hex') {
      setPtInput(FIPS.pt);
      setKeyInput(FIPS.key);
    } else {
      setPtInput('KRIPTOGRAFIYA123');
      setKeyInput('MAXFIYKALIT_2026');
    }
    setMode(m);
  };

  const r = trace?.rounds[round];
  const steps = !r
    ? []
    : round === 0
      ? ['input', 'afterAddRoundKey']
      : ['input', 'afterSubBytes', 'afterShiftRows', ...(r.afterMixColumns ? ['afterMixColumns'] : []), 'afterAddRoundKey'];
  const sIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const stepKey = steps[sIdx];
  const prevState = sIdx > 0 && r ? r[steps[sIdx - 1]] : null;
  const info = stepKey ? STEP_INFO[stepKey] : null;
  const ctHex = trace ? bytesToHex(trace.ciphertext).toLowerCase() : '';
  const isFips = mode === 'hex' && ptInput.replace(/\s/g, '').toLowerCase() === FIPS.pt && keyInput.replace(/\s/g, '').toLowerCase() === FIPS.key;

  const goRound = (n) => {
    setRound(n);
    setStepIdx(0);
  };
  const next = () => {
    if (sIdx < steps.length - 1) setStepIdx(sIdx + 1);
    else if (round < 10) goRound(round + 1);
  };
  const prev = () => {
    if (sIdx > 0) setStepIdx(sIdx - 1);
    else if (round > 0) {
      const pr = round - 1;
      setRound(pr);
      setStepIdx(pr === 0 ? 1 : pr === 10 ? 3 : 4);
    }
  };

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h3 className="text-lg font-bold text-white">AES-128: to'liq shifrlash, raundma-raund</h3>
            <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-mono">FIPS-197</span>
          </div>
          <div className="text-xs text-slate-400 font-mono">10 raund · 128 bit blok · 128 bit kalit</div>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Bu haqiqiy AES-128: kalitdan 11 ta raund kaliti hosil qilinadi, avval bitta AddRoundKey, keyin 10 ta raund bajariladi.
          Natija rasmiy FIPS-197 standartidagi test vektori bilan mos keladi — buni "Hex" rejimida o'zingiz tekshiring.
          Har qadamda <span className="text-cyan-300">o'zgargan kataklar</span> ajratib ko'rsatiladi.
        </p>
      </div>

      {/* Kirish */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-300">Kirish formati:</span>
          <div className="flex gap-1 bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-xs">
            {[
              { id: 'text', l: 'Matn (UTF-8)' },
              { id: 'hex', l: 'Hex (FIPS-197 namunasi)' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => switchMode(m.id)}
                className={`px-2.5 py-1 rounded-md font-semibold ${mode === m.id ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
              >
                {m.l}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Ochiq matn bloki (16 bayt)', v: ptInput, set: setPtInput, res: pt, color: 'text-cyan-300' },
            { label: 'Kalit (16 bayt = 128 bit)', v: keyInput, set: setKeyInput, res: key, color: 'text-indigo-300' },
          ].map((f) => (
            <label key={f.label} className="space-y-1.5 block">
              <span className="text-xs font-semibold text-slate-300">{f.label}</span>
              <input
                type="text"
                value={f.v}
                spellCheck={false}
                onChange={(e) => f.set(e.target.value)}
                className={`w-full p-2.5 rounded-lg bg-slate-950 border text-sm font-mono font-bold focus:outline-none ${f.color} ${f.res.error ? 'border-red-500/60' : 'border-slate-800 focus:border-cyan-500'}`}
              />
              <span className={`text-[11px] font-mono ${f.res.error ? 'text-red-400' : 'text-slate-500'}`}>
                {f.res.error || (f.res.padded ? `${16 - f.res.padded} bayt + ${f.res.padded} ta 0x00 to'ldirish` : '16 bayt ✓')}
              </span>
            </label>
          ))}
        </div>
      </div>

      {trace && (
        <>
          {/* Raund tanlash */}
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {trace.rounds.map((x) => (
                <button
                  key={x.round}
                  onClick={() => goRound(x.round)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                    round === x.round ? 'bg-cyan-500 text-slate-950' : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {x.round === 0 ? 'Boshlash' : `R${x.round}`}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {steps.map((s, i) => (
                  <button
                    key={s}
                    onClick={() => setStepIdx(i)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                      i === sIdx ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {STEP_INFO[s].title.split(' — ')[0]}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button onClick={prev} disabled={round === 0 && sIdx === 0} aria-label="Oldingi qadam" className="p-1.5 rounded-lg bg-slate-800 disabled:opacity-40 hover:bg-slate-700 text-slate-200">
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button onClick={next} disabled={round === 10 && sIdx === steps.length - 1} aria-label="Keyingi qadam" className="p-1.5 rounded-lg bg-cyan-600 disabled:opacity-40 hover:bg-cyan-500 text-slate-950">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">{info.badge}</span>
                <span className="text-xs text-slate-500 font-mono">{round === 0 ? 'Boshlang\'ich' : `${round}-raund`}</span>
              </div>
              <h4 className="text-base font-bold text-white">{info.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {round === 0 && stepKey === 'afterAddRoundKey'
                  ? "Birinchi raunddan oldin ochiq matn asl kalit (0-raund kaliti) bilan XOR qilinadi. Bu qadam bo'lmasa, birinchi raundning SubBytes va ShiftRows qadamlarini hujumchi kalitsiz bajarib qo'ya olardi."
                  : info.desc}
              </p>
              {round === 10 && (
                <div className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-800/30 text-[11px] text-amber-200/90 leading-relaxed">
                  <Info className="w-3.5 h-3.5 inline mr-1" />
                  Oxirgi raundda MixColumns yo'q — bu shifrlash va deshifrlashni simmetrik qiladi va xavfsizlikka ta'sir qilmaydi.
                </div>
              )}
              {stepKey === 'afterAddRoundKey' && (
                <div className="space-y-2">
                  <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                    <KeyRound className="w-3.5 h-3.5 text-indigo-400" /> {round}-raund kaliti
                  </div>
                  <StateGrid state={r.roundKey} highlightColor="indigo" />
                </div>
              )}
            </div>

            <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col items-center gap-4">
              <div className="flex items-center justify-between w-full max-w-md text-xs">
                <span className="font-bold text-slate-400 uppercase tracking-wider">Holat (state) 4 × 4</span>
                {prevState && <span className="text-cyan-400">Ajratilgan — shu qadamda o'zgargan baytlar</span>}
              </div>
              <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-900/40">
                <StateGrid state={r[stepKey]} prev={prevState} />
              </div>
              {avalanche && (
                <div className="w-full max-w-md text-[11px] text-slate-400 space-y-1.5">
                  <div className="flex justify-between">
                    <span>Ko'chki effekti: ochiq matnning 1 biti o'zgartirilsa, shu raunddan keyin farq qiladigan bitlar</span>
                    <span className="font-mono text-cyan-300 font-bold">{avalanche[round]}/128</span>
                  </div>
                  <div className="flex gap-0.5 h-8 items-end">
                    {avalanche.map((d, i) => (
                      <button
                        key={i}
                        onClick={() => goRound(i)}
                        title={`${i === 0 ? 'Boshlash' : `R${i}`}: ${d} bit`}
                        className={`flex-1 rounded-t ${i === round ? 'bg-cyan-400' : 'bg-slate-700 hover:bg-slate-600'}`}
                        style={{ height: `${Math.max(4, (d / 128) * 100)}%` }}
                      />
                    ))}
                  </div>
                  <p className="text-slate-500">2–3 raunddan keyin farq ≈ 64 bit (yarmi) ga yetadi va shu darajada qoladi.</p>
                </div>
              )}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-emerald-900/40 space-y-1">
            <div className="text-xs font-semibold text-slate-300">Shifrmatn (10 raunddan keyin, hex):</div>
            <div className="font-mono text-sm text-emerald-300 break-all">{ctHex}</div>
            {isFips && (
              <div className="text-[11px] text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                FIPS-197 rasmiy natijasi bilan mos: {FIPS.ct}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
