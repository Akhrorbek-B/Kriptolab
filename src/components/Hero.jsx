import React, { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { ALL_LESSONS } from '../data/courseData';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { CTF_COUNT, CTF_TOTAL_POINTS } from '../data/ctfMeta';
import { GLOSSARY } from '../data/glossary';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SAMPLE = 'SALOM DUNYO';
const SAMPLE_LETTERS = new Set(SAMPLE.replace(/ /g, '').split(''));
const shiftText = (s, k) => s.replace(/[A-Z]/g, (ch) => ALPHABET[(ALPHABET.indexOf(ch) + k) % 26]);

// Bosh sahifadagi laboratoriya jadvali: har bir katak bitta simulyatorga olib boradi
const LABS = [
  { group: 'Klassik', name: 'Sezar', what: "Siljish va 25 urinishda buzish", tab: 'classical', sub: 'caesar' },
  { group: 'Klassik', name: 'Vigenère', what: "Kalit so'z bilan ko'p alifboli shifr", tab: 'classical', sub: 'vigenere' },
  { group: 'Klassik', name: 'Affin', what: '(a·P + b) mod 26 va teskari element', tab: 'classical', sub: 'affine' },
  { group: 'Klassik', name: 'Playfair', what: '5×5 jadval, bigramma qoidalari', tab: 'classical', sub: 'playfair' },
  { group: 'Klassik', name: 'Rail Fence', what: "Zigzag bo'yicha o'rin almashtirish", tab: 'classical', sub: 'railfence' },
  { group: 'Klassik', name: 'Enigma I', what: 'Rotorlar, double-step, kommutatsiya paneli', tab: 'classical', sub: 'enigma' },
  { group: 'Simmetrik', name: 'AES-128', what: 'Raundma-raund, FIPS-197 bilan mos', tab: 'modern', sub: 'aes' },
  { group: 'Simmetrik', name: 'ECB va CBC', what: 'Nega ECB naqshni yashirmaydi', tab: 'modern', sub: 'modes' },
  { group: 'Ochiq kalit', name: 'RSA', what: "p, q dan kalit juftigacha qo'lda", tab: 'asymmetric', sub: 'rsa' },
  { group: 'Ochiq kalit', name: 'Diffie-Hellman', what: 'Ochiq kanalda umumiy sir', tab: 'asymmetric', sub: 'dh' },
  { group: 'Ochiq kalit', name: 'ECC', what: "Nuqtalarni qo'shish va k·G", tab: 'asymmetric', sub: 'ecc' },
  { group: 'Xesh', name: "Ko'chki effekti", what: "1 bit → ≈128 bit o'zgaradi", tab: 'hashing', sub: 'avalanche' },
  { group: 'Xesh', name: 'Raqamli imzo', what: 'SHA-256 + RSA, soxtani aniqlash', tab: 'hashing', sub: 'signature' },
  { group: 'Qurol', name: 'Chastota tahlili', what: 'χ² bilan avtomatik buzish', tab: 'tools', sub: 'frequency' },
  { group: 'Qurol', name: 'Konverter', what: 'Matn ⇄ bin, hex, Base64', tab: 'tools', sub: 'converter' },
];

function CaesarStrip() {
  const [k, setK] = useState(3);
  return (
    <div className="border border-slate-50 bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-slate-50">
        <div className="font-mono text-sm font-bold">SEZAR SHIFRI · siljish k = {k}</div>
        <div className="flex gap-2">
          <button
            onClick={() => setK((x) => (x + 25) % 26)}
            aria-label="Siljishni kamaytirish"
            className="w-11 h-11 flex items-center justify-center border border-slate-50 bg-slate-950 hover:bg-slate-800"
          >
            <Minus className="w-4 h-4" aria-hidden />
          </button>
          <button
            onClick={() => setK((x) => (x + 1) % 26)}
            aria-label="Siljishni oshirish"
            className="w-11 h-11 flex items-center justify-center border border-slate-50 bg-slate-50 text-[#f1f0ea] hover:bg-slate-300"
          >
            <Plus className="w-4 h-4" aria-hidden />
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[760px] p-5 font-mono text-[15px] text-center grid grid-cols-[64px_repeat(26,minmax(0,1fr))]" aria-label={`Alifbo ${k} ta siljitilgan`}>
          <div className="text-left text-[11px] text-slate-500 self-center">OCHIQ</div>
          {ALPHABET.split('').map((ch) => (
            <div key={`p${ch}`} className="py-2 border-b border-slate-800">{ch}</div>
          ))}
          <div className="text-left text-[11px] text-slate-500 self-center">SHIFR</div>
          {ALPHABET.split('').map((ch, i) => (
            <div key={`c${ch}`} className={`py-2 font-extrabold ${SAMPLE_LETTERS.has(ch) ? 'bg-cyan-500' : ''}`}>
              {ALPHABET[(i + k) % 26]}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 px-5 py-4 border-t border-slate-50">
        <div className="font-mono text-[15px]">
          <span className="text-slate-500">{SAMPLE}</span> → <strong>{shiftText(SAMPLE, k)}</strong>
        </div>
        <div className="text-sm text-slate-500">
          Har bir harf alifboda k ta o'ngga suriladi. Atigi 25 ta urinishda buziladi — kursning 3-bosqichida nega shundayligini ko'rasiz.
        </div>
      </div>
    </div>
  );
}

export default function Hero({ navigate, children }) {
  const stats = [
    { value: ALL_LESSONS.length, label: 'dars' },
    { value: LABS.length, label: 'simulyator' },
    { value: QUIZ_QUESTIONS.length, label: 'izohli savol' },
    { value: CTF_COUNT, label: "CTF topshirig'i" },
    { value: GLOSSARY.length, label: "atama lug'atda" },
  ];

  return (
    <div>
      <section className="pt-10 pb-14 flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
          <h1 className="m-0 flex-[1_1_560px] text-[clamp(40px,6vw,84px)] leading-[1.02] tracking-[-0.045em] font-extrabold">
            Kriptografiyani<br />0 dan o'rganing.
          </h1>
          <div className="flex-[1_1_320px] max-w-md flex flex-col gap-5">
            <p className="m-0 text-lg text-slate-300">
              O'zbek tilidagi bepul qo'llanma: {ALL_LESSONS.length} ta ketma-ket dars, har birida qo'lda yechilgan misol va shu zahoti
              sinab ko'radigan simulyator.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate('course')}
                className="inline-flex items-center gap-2 px-5 py-3 font-mono text-sm font-bold bg-cyan-500 hover:bg-cyan-600 text-slate-950 border border-slate-50"
              >
                Kursni boshlash <ArrowRight className="w-4 h-4" aria-hidden />
              </button>
              <button
                onClick={() => navigate('classical', 'caesar')}
                className="inline-flex items-center gap-2 px-5 py-3 font-mono text-sm font-bold border border-slate-50 hover:bg-slate-800"
              >
                Laboratoriyani ochish
              </button>
            </div>
          </div>
        </div>

        <CaesarStrip />

        <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] border-t border-l border-slate-50 font-mono">
          {stats.map((s) => (
            <div key={s.label} className="px-5 py-4 border-r border-b border-slate-50">
              <dt className="text-xs text-slate-500">{s.label}</dt>
              <dd className="m-0 stat-value text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {children}

      <section id="lab" className="border-t border-slate-50 py-16 flex flex-col gap-7">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
          <div className="flex flex-col gap-3">
            <div className="font-mono text-xs font-bold text-cyan-300">02 / LABORATORIYA</div>
            <h2 className="m-0 text-4xl leading-tight font-extrabold">{LABS.length} ta simulyator</h2>
          </div>
          <p className="m-0 max-w-md text-slate-300">
            Har bir algoritm rasmiy test vektorlari bilan tekshirilgan: AES — FIPS-197, Enigma — AAAAA → BDZGO.
          </p>
        </div>
        <ul className="m-0 p-0 list-none grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] border-t border-l border-slate-50">
          {LABS.map((l) => (
            <li key={l.name} className="border-r border-b border-slate-50">
              <button onClick={() => navigate(l.tab, l.sub)} className="lab-cell w-full h-full min-h-28 flex flex-col gap-1.5 px-4 py-4 text-left">
                <span className="lab-cell-muted font-mono text-[11px] uppercase text-slate-500">{l.group}</span>
                <span className="font-mono text-[17px] font-bold tracking-tight">{l.name}</span>
                <span className="lab-cell-muted text-[13px] text-slate-400">{l.what}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#121212] text-[#f1f0ea] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-wrap items-center gap-x-16 gap-y-10">
          <div className="flex-[1_1_340px] flex flex-col gap-3.5">
            <div className="font-mono text-xs font-bold text-[#e8480c]">03 / CTF ARENA</div>
            <h2 className="m-0 text-4xl leading-tight font-extrabold">Endi o'zingiz buzing.</h2>
            <p className="m-0 max-w-md text-[#c9c7be]">
              {CTF_COUNT} ta topshiriq, jami {CTF_TOTAL_POINTS} ball. Qog'oz-qalam, laboratoriya va skript darajalari; har birida bosqichli
              maslahat va yechim tahlili.
            </p>
            <button
              onClick={() => navigate('ctf')}
              className="self-start mt-2 inline-flex items-center gap-2 px-5 py-3.5 font-mono text-sm font-bold bg-[#e8480c] hover:bg-[#ff5a1f] text-[#121212]"
            >
              Arenaga kirish <ArrowRight className="w-4 h-4" aria-hidden />
            </button>
          </div>
          <div className="flex-[1_1_440px] min-w-0 border border-[#4a4a46] font-mono">
            <div className="flex justify-between px-4 py-3 border-b border-[#4a4a46] text-xs text-[#c9c7be]">
              <span>Namuna · Sezar</span><span>Oson</span>
            </div>
            <div className="px-4 py-5 text-[clamp(18px,2.4vw,26px)] font-bold tracking-wider break-all">NULSWRJUDILBD TLCLTDUOL</div>
            <p className="m-0 px-4 pb-4 text-xs text-[#c9c7be]">
              Yuqoridagi tasmadan foydalanib ochiq matnni toping. Haqiqiy topshiriqlar Arenada.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
