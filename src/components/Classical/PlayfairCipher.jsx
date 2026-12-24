import React, { useState } from 'react';
import { playfairEncrypt, playfairDecrypt } from '../../utils/classicalCiphers';
import { Copy, Check, Grid } from 'lucide-react';

const RULES = {
  row: { t: '1. Bir qatorda', enc: "har bir harf o'ng qo'shnisiga almashadi (qator oxiridan boshiga qaytadi)", dec: "har bir harf chap qo'shnisiga almashadi" },
  column: { t: '2. Bir ustunda', enc: "har bir harf pastki qo'shnisiga almashadi (ustun oxiridan boshiga qaytadi)", dec: "har bir harf yuqori qo'shnisiga almashadi" },
  rectangle: { t: "3. To'rtburchak", enc: "har bir harf o'z qatorida, ikkinchi harf ustunidagi harfga almashadi", dec: "xuddi shifrlashdagidek — bu qoida o'z-o'ziga teskari" },
};

export default function PlayfairCipher() {
  const [mode, setMode] = useState('encrypt');
  const [inputText, setInputText] = useState('HIDE THE GOLD');
  const [key, setKey] = useState('PLAYFAIR');
  const [copied, setCopied] = useState(false);
  const [sel, setSel] = useState(0);

  const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '') || 'CIPHER';
  const res = mode === 'encrypt' ? playfairEncrypt(inputText, cleanKey) : playfairDecrypt(inputText, cleanKey);
  const output = mode === 'encrypt' ? res.ciphertext : res.plaintext;
  const { matrix, steps } = res;
  const idx = Math.min(sel, Math.max(0, steps.length - 1));
  const step = steps[idx];

  const copy = () => {
    navigator.clipboard?.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const outChars = step ? step.out : '';

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <h3 className="text-lg font-bold text-white">Playfair shifri (bigramma shifrlash)</h3>
            <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono">5 × 5 jadval</span>
          </div>
          <div className="text-xs text-slate-400 font-mono">Charles Wheatstone, 1854</div>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Playfair bitta harfni emas, harflar juftligini (bigrammani) shifrlaydi, shuning uchun oddiy harf chastotasi yashirinadi.
          Jadval kalit so'zdan tuziladi: avval kalitdagi takrorlanmagan harflar, keyin alfavitning qolgan harflari. 25 katak bo'lgani uchun
          <strong> J harfi I bilan birlashtiriladi</strong>. Juftlikda ikki bir xil harf bo'lsa (masalan, LL), ular orasiga X qo'yiladi;
          oxirida yolg'iz harf qolsa, X qo'shiladi.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="pf-key" className="text-xs font-semibold text-slate-300">Kalit so'z:</label>
              <div className="flex flex-wrap gap-1.5">
                {['PLAYFAIR', 'MONARCHY', 'KRIPTOLAB'].map((k) => (
                  <button key={k} onClick={() => setKey(k)} className="px-2 py-0.5 text-[11px] rounded font-mono bg-slate-800 text-slate-400 hover:text-white">{k}</button>
                ))}
              </div>
            </div>
            <input
              id="pf-key"
              value={key}
              onChange={(e) => setKey(e.target.value.toUpperCase())}
              className="w-full p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-sm font-mono text-emerald-400 font-bold focus:outline-none focus:border-emerald-500/60"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="pf-in" className="text-xs font-semibold text-slate-300">{mode === 'encrypt' ? 'Ochiq matn' : 'Shifrmatn'}</label>
              <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800 text-[11px]">
                {[
                  ['encrypt', 'Shifrlash'],
                  ['decrypt', 'Deshifrlash'],
                ].map(([m, l]) => (
                  <button
                    key={m}
                    onClick={() => { if (m !== mode) { setInputText(output.replace(/ /g, '')); setMode(m); setSel(0); } }}
                    className={`px-2 py-0.5 rounded ${mode === m ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400'}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <input
              id="pf-in"
              value={inputText}
              onChange={(e) => { setInputText(e.target.value.toUpperCase()); setSel(0); }}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-sm font-mono text-slate-100 focus:outline-none focus:border-emerald-500/60"
            />
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <span className="text-xs font-semibold text-slate-400">Juftliklar — birini tanlang, jadvalda qanday shifrlanishini ko'ring:</span>
              <div className="flex flex-wrap gap-2">
                {steps.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setSel(i)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold ${
                      idx === i ? 'bg-emerald-500 text-slate-950 ring-2 ring-emerald-400' : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                    }`}
                  >
                    {s.pair}→{s.out}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">Natija:</span>
              <button onClick={copy} className="flex items-center gap-1 text-[11px] text-emerald-400 hover:text-emerald-300 font-medium">
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Nusxalandi!' : 'Nusxalash'}
              </button>
            </div>
            <div className="w-full p-3.5 rounded-xl bg-slate-950/80 border border-emerald-900/40 text-sm font-mono text-emerald-300 min-h-[50px] break-words">
              {output || <span className="text-slate-600">Natija bu yerda ko'rinadi…</span>}
            </div>
            {mode === 'decrypt' && (
              <p className="text-[11px] text-slate-500">
                Deshifrlangan matnda qo'shimcha X harflari qoladi (masalan, TREXESTUMP → TREE STUMP). Ularni o'quvchi ma'noga qarab olib tashlaydi.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] text-slate-400">
            {Object.entries(RULES).map(([k, r]) => (
              <div key={k} className={`p-2.5 rounded-lg border space-y-1 ${step?.rule === k ? 'bg-emerald-500/10 border-emerald-500/50' : 'bg-slate-900/40 border-slate-800'}`}>
                <span className="font-bold text-slate-200">{r.t}:</span>
                <p>{mode === 'encrypt' ? r.enc : r.dec}.</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 flex flex-col items-center">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <Grid className="w-4 h-4 text-emerald-400" /> 5 × 5 jadval
          </h4>
          <table className="border-collapse font-mono text-sm">
            <tbody>
              {matrix.map((row, r) => (
                <tr key={r}>
                  {row.map((ch, c) => {
                    const isIn = step && step.pair.includes(ch);
                    const isOut = step && outChars.includes(ch);
                    return (
                      <td
                        key={c}
                        className={`w-10 h-10 text-center font-bold border border-slate-800 ${
                          isIn && isOut ? 'bg-gradient-to-br from-cyan-500 to-emerald-500 text-slate-950'
                            : isIn ? 'bg-cyan-500 text-slate-950'
                              : isOut ? 'bg-emerald-500 text-slate-950'
                                : 'text-slate-300'
                        }`}
                      >
                        {ch === 'I' ? 'I/J' : ch}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          {step && (
            <div className="text-[11px] text-slate-400 text-center space-y-1">
              <div className="flex items-center justify-center gap-2">
                <span className="w-2.5 h-2.5 rounded bg-cyan-400" /> kirish: <strong className="text-cyan-300 font-mono">{step.pair}</strong>
                <span className="w-2.5 h-2.5 rounded bg-emerald-400 ml-2" /> chiqish: <strong className="text-emerald-300 font-mono">{step.out}</strong>
              </div>
              <p className="text-slate-500">Qoida: {RULES[step.rule].t.slice(3)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
