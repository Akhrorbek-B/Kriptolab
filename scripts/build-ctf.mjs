// CTF topshiriqlarini generatsiya qilish.
// =========================================
// Har bir shifrmatn shu yerda loyihaning o'z algoritmlari bilan hisoblanadi,
// javob esa mustaqil tekshiriladi — shuning uchun topshiriq va javob doim mos.
//
//   node scripts/build-ctf.mjs
//
// Natija:
//   src/data/ctfData.js               — frontend (javoblar faqat SHA-256 xesh ko'rinishida)
//   backend/app/services/ctf_data.py  — ixtiyoriy backend (javoblar ochiq, serverda)
import { createHash, createHmac } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import * as C from '../src/utils/classicalCiphers.js';
import * as M from '../src/utils/modernCiphers.js';
import * as AS from '../src/utils/asymmetricCiphers.js';
import { normalizeFlag } from '../src/data/ctfNormalize.js';

const sha256 = (s) => createHash('sha256').update(s, 'utf8').digest('hex');
const hex = (buf) => Buffer.from(buf).toString('hex');
const xorBytes = (a, b) => a.map((x, i) => x ^ b[i % b.length]);
const assert = (cond, msg) => {
  if (!cond) throw new Error('CTF tekshiruvi xato: ' + msg);
};

// Deterministik "tasodif" — har generatsiyada bir xil natija
let seed = 20261224;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31);

function isProbablePrime(n) {
  if (n < 2n) return false;
  for (const p of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) {
    if (n === p) return true;
    if (n % p === 0n) return false;
  }
  let d = n - 1n;
  let r = 0;
  while (d % 2n === 0n) {
    d /= 2n;
    r++;
  }
  for (const a of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) {
    let x = AS.modPow(a, d, n);
    if (x === 1n || x === n - 1n) continue;
    let comp = true;
    for (let i = 1; i < r; i++) {
      x = (x * x) % n;
      if (x === n - 1n) {
        comp = false;
        break;
      }
    }
    if (comp) return false;
  }
  return true;
}
function primeNear(start) {
  let p = start | 1n;
  while (!isProbablePrime(p)) p += 2n;
  return p;
}
function iroot3(n) {
  let lo = 0n;
  let hi = 1n << 200n;
  while (lo < hi) {
    const mid = (lo + hi + 1n) / 2n;
    if (mid ** 3n <= n) lo = mid;
    else hi = mid - 1n;
  }
  return lo;
}
const textToInt = (t) => BigInt('0x' + Buffer.from(t, 'utf8').toString('hex'));
const intToText = (n) => Buffer.from(n.toString(16).padStart(2, '0'), 'hex').toString('utf8');

const ch = [];
const add = (c) => ch.push({ id: ch.length + 1, ...c });

// ════════════════════════════ KLASSIK SHIFRLAR ════════════════════════════

{
  const plain = 'KRIPTOGRAFIYA QIZIQARLI';
  const ct = C.caesarEncrypt(plain, 7);
  add({
    category: 'Sezar', difficulty: 'Oson', points: 10, tool: "Qog'oz",
    title: 'Birinchi qadam',
    story: "Sinfdoshingiz sizga Sezar shifri bilan xabar yubordi va kalit k = 7 ekanini aytdi.",
    data: ct,
    task: "Xabarni deshifrlang.",
    answer: plain,
    format: 'Ochiq matn (masalan: SALOM DUNYO)',
    hints: [
      "Deshifrlash: har bir harfni alfavitda 7 pozitsiya ORQAGA suring: P = (C − 7) mod 26.",
      `Birinchi harf: ${ct[0]} → ${plain[0]}. Davom eting.`,
    ],
    solution: `Har bir harf 7 ta orqaga suriladi: ${ct.slice(0, 5)} → ${plain.slice(0, 5)}. To'liq javob: **${plain}**.`,
    lab: { tab: 'classical', sub: 'caesar' },
  });
}
{
  const plain = 'SPOYLER YASHIRILGAN';
  const ct = C.caesarEncrypt(plain, 13);
  add({
    category: 'Sezar', difficulty: 'Oson', points: 10, tool: "Qog'oz",
    title: 'Forumdagi sir',
    story: 'Forumda film haqidagi xabar ROT13 bilan yozilgan.',
    data: ct,
    task: 'Xabarni o\'qing.',
    answer: plain,
    format: 'Ochiq matn',
    hints: ['ROT13 — kaliti 13 bo\'lgan Sezar shifri.', "13 + 13 = 26, shuning uchun ROT13 ni yana bir marta qo'llash matnni qaytaradi."],
    solution: `ROT13 o'z-o'ziga teskari: shifrmatnni yana ROT13 qilsak **${plain}** chiqadi. Bu himoya emas — faqat tasodifan o'qib qo'ymaslik uchun.`,
    lab: { tab: 'classical', sub: 'caesar' },
  });
}
{
  const plain = 'BILIM KUCHDIR';
  const k = 11;
  const ct = C.caesarEncrypt(plain, k);
  add({
    category: 'Sezar', difficulty: 'Oson', points: 15, tool: 'Laboratoriya',
    title: "Kalitsiz buzish",
    story: "Bu safar kalit noma'lum. Ammo Sezar shifrida atigi 25 ta mumkin bo'lgan kalit bor.",
    data: ct,
    task: "Kalitni toping va xabarni o'qing.",
    answer: plain,
    format: 'Ochiq matn',
    hints: [
      "Barcha 25 siljishni ketma-ket sinab ko'ring (to'liq qidiruv, brute force).",
      "Laboratoriyadagi Sezar simulyatorida \"Brute force\" jadvali bor — ma'noli qatorni qidiring.",
    ],
    solution: `k = ${k} bo'lganda ma'noli matn chiqadi: **${plain}**. Saboq: kichik kalit maydoni = zaif shifr.`,
    lab: { tab: 'classical', sub: 'caesar' },
  });
}
{
  const plain = 'OYNADAGI AKS';
  const ct = C.atbash(plain);
  add({
    category: 'Atbash', difficulty: 'Oson', points: 10, tool: "Qog'oz",
    title: 'Oyna alfavit',
    story: "Qadimgi ibroniy shifri Atbash alfavitni teskari o'giradi: A↔Z, B↔Y, C↔X, …",
    data: ct,
    task: 'Xabarni deshifrlang.',
    answer: plain,
    format: 'Ochiq matn',
    hints: ['Formula: harf raqami x → 25 − x (A=0).', 'Atbash ham o\'z-o\'ziga teskari: shifrlash = deshifrlash.'],
    solution: `Har bir harfni oynadagi juftiga almashtiramiz: ${ct} → **${plain}**. Atbashda kalit umuman yo'q — algoritmni bilgan har kim o'qiydi (Kerkxoffs tamoyilining buzilishi).`,
  });
}
{
  const plain = 'SALOM';
  const ct = C.affineEncrypt(plain, 5, 8).result;
  add({
    category: 'Affin', difficulty: 'Oson', points: 15, tool: "Qog'oz",
    title: 'Affin: shifrlash',
    story: 'Affin shifri kaliti: a = 5, b = 8. Formula: C = (5·P + 8) mod 26, A = 0.',
    data: `Ochiq matn: ${plain}`,
    task: "So'zni shifrlang — natijaviy shifrmatn javob bo'ladi.",
    answer: ct,
    format: 'Shifrmatn (5 harf)',
    hints: ['S = 18 → (5·18 + 8) mod 26 = 98 mod 26 = 20 → U.', 'Qolgan harflar uchun ham xuddi shunday hisoblang.'],
    solution: `S→${ct[0]}, A→${ct[1]}, L→${ct[2]}, O→${ct[3]}, M→${ct[4]}. Javob: **${ct}**.`,
    lab: { tab: 'classical', sub: 'affine' },
  });
}
{
  const plain = 'XAVFSIZLIK';
  const ct = C.affineEncrypt(plain, 7, 3).result;
  assert(C.modInverse(7, 26) === 15, 'affin teskari');
  add({
    category: 'Affin', difficulty: "O'rta", points: 20, tool: "Qog'oz",
    title: 'Affin: teskari element',
    story: "Kalit a = 7, b = 3. Deshifrlash uchun 7 ning mod 26 bo'yicha teskarisi kerak.",
    data: ct,
    task: 'Xabarni deshifrlang.',
    answer: plain,
    format: 'Ochiq matn',
    hints: [
      "7⁻¹ mod 26 ni kengaytirilgan Evklid algoritmi bilan toping (tekshiruv: 7 · ? ≡ 1 mod 26).",
      '7⁻¹ = 15. Formula: P = 15 · (C − 3) mod 26.',
    ],
    solution: `7 · 15 = 105 = 4·26 + 1, demak 7⁻¹ = 15. ${ct[0]} = ${ct.charCodeAt(0) - 65}: 15·(${ct.charCodeAt(0) - 65} − 3) mod 26 = ${plain.charCodeAt(0) - 65} → ${plain[0]}. To'liq javob: **${plain}**.`,
    lab: { tab: 'classical', sub: 'affine' },
  });
}
{
  const plain = 'TOSHKENT BAHORDA GOZAL';
  const key = 'KALIT';
  const ct = C.vigenereEncrypt(plain, key);
  add({
    category: 'Vigenère', difficulty: 'Oson', points: 15, tool: 'Laboratoriya',
    title: 'Kalit so\'z bilan',
    story: `Xabar Vigenère shifri bilan yopilgan, kalit so'z — ${key}.`,
    data: ct,
    task: 'Xabarni deshifrlang.',
    answer: plain,
    format: 'Ochiq matn',
    hints: ["Kalit harflarini ochiq matn ostiga takrorlab yozing (bo'shliqlar o'tkazib yuboriladi).", 'P_i = (C_i − K_i) mod 26. K=10, A=0, L=11, I=8, T=19.'],
    solution: `Har bir harfdan mos kalit harfini ayiramiz. Javob: **${plain}**.`,
    lab: { tab: 'classical', sub: 'vigenere' },
  });
}
{
  const plain = 'BUGUN KECHA SOAT ONDA KOPRIK YONIDA';
  const key = 'AMIR';
  const ct = C.vigenereEncrypt(plain, key);
  add({
    category: 'Vigenère', difficulty: "O'rta", points: 25, tool: "Qog'oz",
    title: "Ma'lum ochiq matn hujumi",
    story: "Josus xabarlari doim \"BUGUN\" so'zi bilan boshlanishini bilamiz. Kalit uzunligi — 4 harf.",
    data: ct,
    task: "Kalitni tiklang va xabarni deshifrlang.",
    answer: plain,
    format: 'Ochiq matn',
    hints: [
      "Shifrmatnning birinchi 4 harfidan ochiq matnning birinchi 4 harfini ayiring: K = (C − P) mod 26.",
      `${ct.slice(0, 4)} − BUGU = ${key}. Endi shu kalit bilan butun matnni deshifrlang.`,
    ],
    solution: `K_i = C_i − P_i: ${ct.slice(0, 4)} − BUGU = **${key}**. Bu kalit bilan deshifrlasak: **${plain}**. Saboq: krib (ma'lum ochiq matn bo'lagi) Vigenère'ni darhol buzadi — Enigma ham xuddi shunday yiqilgan.`,
    lab: { tab: 'classical', sub: 'vigenere' },
  });
}
{
  const plain = 'UCHRASHUV BEKOR';
  const key = 'KRIPTOLAB';
  const { ciphertext } = C.playfairEncrypt(plain, key);
  const dec = C.playfairDecrypt(ciphertext, key).plaintext.replace(/ /g, '');
  assert(dec === 'UCHRASHUVBEKOR', 'playfair ' + dec);
  add({
    category: 'Playfair', difficulty: "O'rta", points: 20, tool: 'Laboratoriya',
    title: 'Bigrammalar jadvali',
    story: `Playfair kaliti: ${key}. 5×5 jadvalni tuzing (I va J birlashtiriladi).`,
    data: ciphertext,
    task: 'Xabarni deshifrlang.',
    answer: dec,
    format: "Ochiq matn (bo'shliqsiz)",
    hints: [
      'Jadval: K R I P T / O L A B C / D E F G H / M N Q S U / V W X Y Z.',
      "Deshifrlashda qoidalar teskari: bir qatorda — chapga, bir ustunda — yuqoriga, to'rtburchakda — ustunlar almashadi.",
    ],
    solution: `Juftma-juft deshifrlab **${dec}** (UCHRASHUV BEKOR) olamiz.`,
    lab: { tab: 'classical', sub: 'playfair' },
  });
}
{
  const plain = 'HUJUMTONGDABOSHLANADI';
  const ct = C.railFenceEncrypt(plain, 3).ciphertext;
  assert(C.railFenceDecrypt(ct, 3) === plain, 'rail');
  add({
    category: 'Transpozitsiya', difficulty: 'Oson', points: 15, tool: "Qog'oz",
    title: "Temir yo'l to'sig'i",
    story: 'Harflar o\'zgarmagan, faqat tartibi aralashgan. Rail Fence, 3 ta rels.',
    data: ct,
    task: 'Asl xabarni tiklang.',
    answer: plain,
    format: "Ochiq matn (bo'shliqsiz)",
    hints: [
      `${plain.length} harfli zigzagda 1-relsda ${Math.ceil(plain.length / 4)} ta, 3-relsda ${Math.floor((plain.length + 1) / 4)} ta, qolgani 2-relsda.`,
      'Shifrmatnni shu uzunlikdagi uch bo\'lakka bo\'ling va zigzag bo\'ylab (1-2-3-2-1-…) o\'qing.',
    ],
    solution: `Zigzag bo'ylab o'qisak: **${plain}** (HUJUM TONGDA BOSHLANADI).`,
    lab: { tab: 'classical', sub: 'railfence' },
  });
}
{
  const plain = 'ENIGMABUZILDI';
  const start = { left: 10, middle: 11, right: 1 }; // K L B
  const plug = 'AQ EP';
  const ct = C.enigmaText(plain, start, C.parsePlugboard(plug)).text;
  assert(C.enigmaText(ct, start, C.parsePlugboard(plug)).text === plain, 'enigma');
  add({
    category: 'Enigma', difficulty: "O'rta", points: 25, tool: 'Laboratoriya',
    title: 'Bletchley Park',
    story: `Qo'lga tushgan kunlik kalit varag'i: rotorlar I-II-III, boshlang'ich holat K-L-B, kommutatsiya paneli: ${plug}.`,
    data: ct,
    task: 'Xabarni deshifrlang.',
    answer: plain,
    format: "Ochiq matn (bo'shliqsiz)",
    hints: [
      "Enigmada deshifrlash = shifrlash. Mashinani xuddi o'sha holatga qo'yib, shifrmatnni yozing.",
      'Laboratoriyada boshlang\'ich holatni K, L, B ga, panelga "AQ EP" ni kiriting va shifrmatnni matn maydoniga yozing.',
    ],
    solution: `To'g'ri sozlamada shifrmatn **${plain}** ga aylanadi. Bu reflektorning natijasi: bir xil holatda A→X bo'lsa, X→A.`,
    lab: { tab: 'classical', sub: 'enigma' },
  });
}

// ════════════════════════════ MATEMATIKA ════════════════════════════

add({
  category: 'Matematika', difficulty: 'Oson', points: 10, tool: "Qog'oz",
  title: 'XOR mashqi',
  story: 'Ikki bayt: 0x5A va 0x3C.',
  data: '0x5A ⊕ 0x3C = ?',
  task: 'Natijani hex ko\'rinishida yozing.',
  answer: (0x5a ^ 0x3c).toString(16).toUpperCase(),
  format: 'Ikki hex belgi (masalan: 9F)',
  hints: ['Ikkilikka o\'tkazing: 0x5A = 0101 1010, 0x3C = 0011 1100.', "Bitlar har xil bo'lsa 1, bir xil bo'lsa 0."],
  solution: `0101 1010 ⊕ 0011 1100 = 0110 0110 = **0x${(0x5a ^ 0x3c).toString(16).toUpperCase()}**.`,
  lab: { tab: 'tools', sub: 'converter' },
});
{
  const inv = Number(AS.modInverseBigInt(11, 26));
  add({
    category: 'Matematika', difficulty: 'Oson', points: 15, tool: "Qog'oz",
    title: 'Modulli teskari',
    story: "Affin shifrida a = 11 tanlangan. Deshifrlash uchun uning teskarisi kerak.",
    data: '11⁻¹ mod 26 = ?',
    task: '11 · x ≡ 1 (mod 26) bo\'ladigan x ni toping (0 < x < 26).',
    answer: String(inv),
    format: 'Son',
    hints: ['Kengaytirilgan Evklid: 26 = 2·11 + 4, 11 = 2·4 + 3, 4 = 1·3 + 1.', "Orqaga qayting: 1 = 4 − 3 = … ; javobni 11 ga ko'paytirib tekshiring."],
    solution: `1 = 3·26 − 7·11, demak 11⁻¹ ≡ −7 ≡ **${inv}** (mod 26). Tekshiruv: 11 · ${inv} = ${11 * inv} = ${Math.floor((11 * inv) / 26)}·26 + 1 ✓.`,
  });
}
{
  const g = Number(AS.gcd(1071, 462));
  add({
    category: 'Matematika', difficulty: 'Oson', points: 10, tool: "Qog'oz",
    title: 'Evklid algoritmi',
    story: 'Miloddan avvalgi 300-yilgi algoritm bugun RSA kalitlarini yaratishda ishlatiladi.',
    data: 'EKUB(1071, 462) = ?',
    task: 'Eng katta umumiy bo\'luvchini toping.',
    answer: String(g),
    format: 'Son',
    hints: ['EKUB(a, b) = EKUB(b, a mod b).', '1071 = 2·462 + 147. Endi EKUB(462, 147).'],
    solution: `1071 = 2·462 + 147; 462 = 3·147 + 21; 147 = 7·21 + 0 → EKUB = **${g}**.`,
  });
}
{
  const r = Number(AS.modPow(3, 200, 13));
  add({
    category: 'Matematika', difficulty: "O'rta", points: 20, tool: "Qog'oz",
    title: 'Ferma yordam beradi',
    story: "3²⁰⁰ — 96 xonali son. Lekin uning 13 ga bo'lgandagi qoldig'ini qo'lda topish mumkin.",
    data: '3^200 mod 13 = ?',
    task: 'Qoldiqni toping.',
    answer: String(r),
    format: 'Son (0..12)',
    hints: ["13 tub, demak Fermaning kichik teoremasi: 3¹² ≡ 1 (mod 13).", '200 = 16·12 + 8, shuning uchun 3²⁰⁰ ≡ 3⁸ (mod 13).'],
    solution: `3²⁰⁰ = (3¹²)¹⁶ · 3⁸ ≡ 3⁸ (mod 13). 3² = 9, 3⁴ = 81 ≡ 3, 3⁸ ≡ 3² = 9. Javob: **${r}**.`,
  });
}

// ════════════════════════════ SIMMETRIK ════════════════════════════

add({
  category: 'AES', difficulty: 'Oson', points: 10, tool: 'Laboratoriya',
  title: 'S-Box jadvali',
  story: "AES ning SubBytes qadami har bir baytni S-Box jadvalidan almashtiradi.",
  data: 'S-Box[0x53] = ?',
  task: 'Natijani hex ko\'rinishida yozing.',
  answer: M.toHex(M.S_BOX[0x53]),
  format: 'Ikki hex belgi',
  hints: ['Birinchi hex raqam — qator (5), ikkinchisi — ustun (3).', 'FIPS-197 standartidagi misol ham aynan shu bayt haqida.'],
  solution: `S-Box jadvalining 5-qatori, 3-ustunida **${M.toHex(M.S_BOX[0x53])}** turadi.`,
  lab: { tab: 'modern', sub: 'aes' },
});
{
  const key = M.parseHex('000102030405060708090a0b0c0d0e0f');
  const pt = M.parseHex('00112233445566778899aabbccddeeff');
  const ct = M.bytesToHex(M.aesEncryptBlock(pt, key)).toLowerCase();
  assert(ct === '69c4e0d86a7b0430d8cdb78070b4c55a', 'aes fips');
  add({
    category: 'AES', difficulty: "O'rta", points: 20, tool: 'Laboratoriya',
    title: 'Rasmiy test vektori',
    story: 'Har bir AES implementatsiyasi FIPS-197 standartidagi test vektori bilan tekshiriladi.',
    data: 'Kalit:      000102030405060708090a0b0c0d0e0f\nOchiq blok: 00112233445566778899aabbccddeeff',
    task: 'AES-128 bilan shifrlangan blokni (32 hex belgi) toping.',
    answer: ct,
    format: '32 ta hex belgi',
    hints: ['AES laboratoriyasida "Hex" rejimini tanlang va qiymatlarni kiriting.', "10-raunddan keyingi holat — shifrmatn. Python: AES.new(key, AES.MODE_ECB).encrypt(pt)."],
    solution: `10 raunddan so'ng: **${ct}** — FIPS-197 C.1 ilovasidagi natija bilan aynan bir xil.`,
    lab: { tab: 'modern', sub: 'aes' },
  });
}
add({
  category: 'Padding', difficulty: 'Oson', points: 15, tool: "Qog'oz",
  title: 'PKCS#7 to\'ldirish',
  story: "AES 16 baytli bloklar bilan ishlaydi. 10 baytli xabarni to'liq blokka yetkazish kerak.",
  data: "Xabar: 10 bayt. Blok: 16 bayt. PKCS#7 qoidasi: N bayt yetishmasa, N ta qiymati N bo'lgan bayt qo'shiladi.",
  task: "Qo'shiladigan baytlarni hex ko'rinishida yozing.",
  answer: '060606060606',
  format: "Hex baytlar ketma-ket (masalan: 0303 03)",
  hints: ['16 − 10 = 6 bayt yetishmaydi.'],
  solution: "6 bayt yetishmaydi, shuning uchun qiymati 0x06 bo'lgan 6 ta bayt qo'shiladi: **06 06 06 06 06 06**. Xabar aynan 16 bayt bo'lsa ham to'ldirish qo'shiladi — 16 ta 0x10.",
});
{
  const key = Array.from({ length: 16 }, () => Math.floor(rnd() * 256));
  const block = (t) => M.utf8Bytes(t.padEnd(16, '.'));
  const enc = (blocks) => blocks.map((b) => M.bytesToHex(M.aesEncryptBlock(block(b), key)).toLowerCase());
  const ecbIdx = 3;
  const msgs = [];
  for (let i = 1; i <= 4; i++) {
    if (i === ecbIdx) msgs.push(enc(['TOLOV: 1000 USD', 'TOLOV: 1000 USD', 'QABUL QILUVCHI:', 'TOLOV: 1000 USD']));
    else {
      // CBC: har blok oldingi shifrmatn bilan XOR qilinadi — bir xil bloklar takrorlanmaydi
      let prev = Array.from({ length: 16 }, () => Math.floor(rnd() * 256));
      const out = [M.bytesToHex(prev).toLowerCase()];
      for (const t of ['TOLOV: 1000 USD', 'TOLOV: 1000 USD', 'QABUL QILUVCHI:']) {
        prev = M.aesEncryptBlock(xorBytes(block(t), prev), key);
        out.push(M.bytesToHex(prev).toLowerCase());
      }
      msgs.push(out);
    }
  }
  add({
    category: 'Rejimlar', difficulty: "O'rta", points: 20, tool: "Qog'oz",
    title: 'ECB ni toping',
    story: "To'rtta shifrmatn ushlandi. Ulardan bittasi ECB rejimida, qolganlari CBC da shifrlangan. Har qator — 16 baytli blok.",
    data: msgs.map((m, i) => `#${i + 1}\n` + m.join('\n')).join('\n\n'),
    task: 'Qaysi shifrmatn ECB rejimida shifrlangan? Raqamini yozing.',
    answer: String(ecbIdx),
    format: 'Son (1–4)',
    hints: ['ECB da bir xil ochiq bloklar bir xil shifr bloklarini beradi.', 'Takrorlanuvchi qatorni qidiring.'],
    solution: `#${ecbIdx} da bitta blok uch marta takrorlanadi — bu ECB belgisi (bir xil ochiq blok → bir xil shifr blok). CBC da IV va zanjirlash tufayli takrorlar yo'q. Javob: **${ecbIdx}**.`,
    lab: { tab: 'modern', sub: 'modes' },
  });
}
{
  const p1 = 'HISOBGA 500 DOLLAR';
  const p2 = 'PAROL: QORAQALPOQ7';
  assert(p1.length === p2.length, 'otp len');
  const k = Array.from({ length: p1.length }, () => Math.floor(rnd() * 256));
  const c1 = xorBytes(M.utf8Bytes(p1), k);
  const c2 = xorBytes(M.utf8Bytes(p2), k);
  add({
    category: 'XOR', difficulty: 'Qiyin', points: 35, tool: 'Skript',
    title: 'Ikki marta ishlatilgan bloknot',
    story: "Dasturchi bir martalik bloknot kalitini ikki xabar uchun ishlatib yubordi. Birinchi xabar ma'lum: \"" + p1 + '".',
    data: `C1 = ${hex(c1)}\nC2 = ${hex(c2)}`,
    task: 'Ikkinchi xabarni toping.',
    answer: p2,
    format: 'Ochiq matn',
    hints: ['C1 ⊕ C2 = P1 ⊕ P2 — kalit yo\'qoladi.', "P2 = C1 ⊕ C2 ⊕ P1. Python: bytes(a ^ b ^ c for a, b, c in zip(C1, C2, P1))."],
    solution: `Kalit qayta ishlatilgani uchun C1 ⊕ C2 ⊕ P1 = P2 = **${p2}**. Bir martalik bloknot faqat kalit HECH QACHON takrorlanmasa xavfsiz.`,
  });
}
{
  const plain = "Kalit faqat bir bayt edi";
  const key = 0x2a;
  const ct = xorBytes(M.utf8Bytes(plain), [key]);
  add({
    category: 'XOR', difficulty: "O'rta", points: 25, tool: 'Skript',
    title: 'Bir baytli XOR',
    story: 'Matn bitta bayt bilan XOR qilingan. 256 ta variant bor — kompyuter uchun bir zumda.',
    data: hex(ct),
    task: 'Ochiq matnni toping.',
    answer: plain,
    format: 'Ochiq matn',
    hints: ["Barcha 0..255 kalitlarni sinab, natijasi o'qiladigan matnga aylanganini tanlang.", "Python: for k in range(256): print(k, bytes(b ^ k for b in bytes.fromhex(ct)))"],
    solution: `Kalit 0x${key.toString(16)} (${key}): **${plain}**. 8 bitli kalit maydoni — 256 urinish, bu himoya emas.`,
    lab: { tab: 'tools', sub: 'converter' },
  });
}
{
  const plain = 'KODLASH SHIFRLASH EMAS';
  const once = Buffer.from(plain).toString('base64');
  const twice = Buffer.from(once).toString('base64');
  add({
    category: 'Kodlash', difficulty: 'Oson', points: 10, tool: 'Laboratoriya',
    title: 'Base64 qatlamlari',
    story: '"Maxfiy" fayl Base64 bilan ikki marta "himoyalangan".',
    data: twice,
    task: 'Asl matnni toping.',
    answer: plain,
    format: 'Ochiq matn',
    hints: ['Base64 — kodlash, kalit kerak emas.', "Ikki marta dekodlang: Python base64.b64decode(...) yoki CyberChef 'From Base64'."],
    solution: `1-dekodlash: ${once} → 2-dekodlash: **${plain}**. Base64 hech qanday maxfiylik bermaydi.`,
    lab: { tab: 'tools', sub: 'converter' },
  });
}

// ════════════════════════════ XESH ════════════════════════════
{
  const h = sha256('kriptolab').slice(0, 8);
  add({
    category: 'Xesh', difficulty: 'Oson', points: 10, tool: 'Laboratoriya',
    title: 'Raqamli barmoq izi',
    story: 'Fayl yaxlitligini tekshirish uchun uning SHA-256 xeshi e\'lon qilinadi.',
    data: 'SHA-256("kriptolab")',
    task: 'Xeshning dastlabki 8 ta hex belgisini yozing (kichik harflar bilan).',
    answer: h,
    format: '8 hex belgi',
    hints: ['Xesh va imzo → SHA-256 laboratoriyasiga "kriptolab" yozing.', "Python: hashlib.sha256(b'kriptolab').hexdigest()[:8]"],
    solution: `SHA-256("kriptolab") = ${sha256('kriptolab')}. Javob: **${h}**.`,
    lab: { tab: 'hashing', sub: 'avalanche' },
  });
}
{
  const pin = '7391';
  const h = sha256(pin);
  add({
    category: 'Xesh', difficulty: "O'rta", points: 25, tool: 'Skript',
    title: 'Sizib chiqqan PIN-kod',
    story: "Bazadan foydalanuvchining 4 xonali PIN-kodi xeshi sizib chiqdi. Tuz (salt) ishlatilmagan.",
    data: `SHA-256(PIN) = ${h}`,
    task: 'PIN-kodni toping.',
    answer: pin,
    format: '4 ta raqam',
    hints: ["Faqat 10 000 ta variant bor: 0000 dan 9999 gacha.", "Python: for i in range(10000): p = f'{i:04d}'; if sha256(p.encode()).hexdigest() == h: print(p)"],
    solution: `To'liq qidiruv bir soniyadan kam vaqtda **${pin}** ni topadi. Shuning uchun parollar Argon2id kabi sekin funksiya va tuz bilan saqlanadi.`,
  });
}
{
  const mac = createHmac('sha256', 'maxfiy').update('summa=1000').digest('hex').slice(0, 8);
  add({
    category: 'HMAC', difficulty: "O'rta", points: 20, tool: 'Skript',
    title: 'Xabarni tasdiqlash kodi',
    story: "Bank serveri har bir so'rovga HMAC-SHA256 teg qo'shadi.",
    data: 'Kalit: maxfiy\nXabar: summa=1000',
    task: "HMAC-SHA256 tegining dastlabki 8 hex belgisini yozing.",
    answer: mac,
    format: '8 hex belgi',
    hints: ["Python: hmac.new(b'maxfiy', b'summa=1000', hashlib.sha256).hexdigest()[:8]", 'Node.js: crypto.createHmac("sha256", "maxfiy").update("summa=1000").digest("hex")'],
    solution: `HMAC-SHA256 = ${createHmac('sha256', 'maxfiy').update('summa=1000').digest('hex')}. Javob: **${mac}**. Kalitni bilmagan hujumchi "summa=9000" uchun to'g'ri teg yasay olmaydi.`,
  });
}

// ════════════════════════════ ASIMMETRIK ════════════════════════════
{
  const n = 3233n;
  const m = 1337n;
  const c = AS.modPow(m, 17n, n);
  add({
    category: 'RSA', difficulty: "O'rta", points: 20, tool: 'Laboratoriya',
    title: 'Darslik RSA',
    story: 'Ochiq kalit: n = 3233, e = 17. Sizga maxfiy kalit ham ma\'lum: p = 61, q = 53.',
    data: `c = ${c}`,
    task: 'Ochiq xabar m ni (son) toping.',
    answer: String(m),
    format: 'Son',
    hints: ['φ(n) = (61 − 1)(53 − 1) = 3120; d = 17⁻¹ mod 3120.', `d = 2753. m = c^d mod n — Python: pow(${c}, 2753, 3233).`],
    solution: `d = 2753, m = ${c}^2753 mod 3233 = **${m}**. Tekshiruv: ${m}^17 mod 3233 = ${c} ✓.`,
    lab: { tab: 'asymmetric', sub: 'rsa' },
  });
}
{
  const p = 47n;
  const q = 59n;
  const n = p * q;
  const e = 17n;
  const m = 920n;
  const c = AS.modPow(m, e, n);
  const d = AS.modInverseBigInt(e, (p - 1n) * (q - 1n));
  add({
    category: 'RSA', difficulty: "O'rta", points: 25, tool: "Qog'oz",
    title: 'Kichik modulni faktorlash',
    story: "Kimdir RSA uchun juda kichik tub sonlar tanladi. Faqat ochiq kalit ma'lum.",
    data: `n = ${n}, e = ${e}\nc = ${c}`,
    task: 'Xabar m ni toping.',
    answer: String(m),
    format: 'Son',
    hints: [`√${n} ≈ ${Math.floor(Math.sqrt(Number(n)))}. Shu songacha tub sonlarga bo'lib ko'ring.`, `${n} = ${p} · ${q}. Endi φ(n) va d ni hisoblang.`],
    solution: `${n} = ${p}·${q}, φ = ${(p - 1n) * (q - 1n)}, d = ${d}, m = ${c}^${d} mod ${n} = **${m}**. Haqiqiy RSA'da n kamida 2048 bit — uni faktorlash amalda imkonsiz.`,
    lab: { tab: 'asymmetric', sub: 'rsa' },
  });
}
{
  const p = 23n;
  const g = 5n;
  const a = 6n;
  const b = 15n;
  const A = AS.modPow(g, a, p);
  const B = AS.modPow(g, b, p);
  const K = AS.modPow(B, a, p);
  add({
    category: 'Diffie-Hellman', difficulty: "O'rta", points: 20, tool: "Qog'oz",
    title: 'Momo tinglayapti',
    story: 'Momo ochiq kanaldagi hamma narsani yozib oldi. Sonlar kichik — diskret logarifm oson.',
    data: `p = ${p}, g = ${g}\nAlisa → Bob: A = ${A}\nBob → Alisa: B = ${B}`,
    task: 'Alisa va Bobning umumiy maxfiy kalitini toping.',
    answer: String(K),
    format: 'Son',
    hints: [`5^a mod 23 = ${A} bo'ladigan a ni toping (a = 1, 2, 3, … deb sinang).`, `a = ${a}. Endi K = B^a mod p = ${B}^${a} mod 23.`],
    solution: `5⁶ mod 23 = ${A}, demak a = ${a}. K = ${B}⁶ mod 23 = **${K}** (Bob tomonda: ${A}¹⁵ mod 23 = ${AS.modPow(A, b, p)} ✓). 2048 bitli p da a ni topish amalda imkonsiz.`,
    lab: { tab: 'asymmetric', sub: 'dh' },
  });
}
{
  const p = primeNear(0xe3c1a9f2b7d4c58bn);
  const q = primeNear(0xc7a1f3e9d2b5a6c1n);
  const n = p * q;
  const msg = 'SIR';
  const m = textToInt(msg);
  const c = AS.modPow(m, 3n, n);
  assert(m ** 3n < n && iroot3(c) === m && intToText(iroot3(c)) === msg, 'cube root');
  add({
    category: 'RSA', difficulty: 'Qiyin', points: 35, tool: 'Skript',
    title: "e = 3 va to'ldirishsiz xabar",
    story: "Server RSA bilan e = 3 va OAEP to'ldirishsiz qisqa xabar yubordi. n juda katta, uni faktorlay olmaysiz.",
    data: `n = ${n}\ne = 3\nc = ${c}`,
    task: "Xabarni toping. Son baytlarga (big-endian) aylantirilsa, ASCII matn chiqadi.",
    answer: msg,
    format: 'Matn (3 harf)',
    hints: ["Agar m³ < n bo'lsa, modul umuman ishlamaydi: c = m³ (oddiy butun son).", "Butun sonli kub ildiz oling. Python: gmpy2.iroot(c, 3) yoki ikkilik qidiruv; keyin m.to_bytes(3, 'big')."],
    solution: `m³ < n bo'lgani uchun c = m³. ∛c = ${m} = 0x${m.toString(16)} → **${msg}**. Shuning uchun RSA doim OAEP bilan ishlatiladi.`,
  });
}
{
  const n = 3233n;
  const e1 = 7n;
  const e2 = 11n;
  const m = 2024n;
  const c1 = AS.modPow(m, e1, n);
  const c2 = AS.modPow(m, e2, n);
  const { x, y } = AS.extendedGcd(e1, e2);
  const inv = (v) => AS.modInverseBigInt(v, n);
  const part = (c, s) => (s < 0n ? AS.modPow(inv(c), -s, n) : AS.modPow(c, s, n));
  assert((part(c1, x) * part(c2, y)) % n === m, 'common modulus');
  add({
    category: 'RSA', difficulty: 'Qiyin', points: 40, tool: 'Skript',
    title: 'Umumiy modul hujumi',
    story: "Bitta xabar bir xil n bilan, lekin ikki xil ochiq eksponent bilan shifrlangan. Maxfiy kalit kerak emas!",
    data: `n = ${n}\ne1 = ${e1}, c1 = ${c1}\ne2 = ${e2}, c2 = ${c2}`,
    task: 'Xabar m ni toping.',
    answer: String(m),
    format: 'Son',
    hints: [
      'EKUB(e1, e2) = 1, demak e1·s1 + e2·s2 = 1 bo\'ladigan s1, s2 mavjud (kengaytirilgan Evklid).',
      `s1 = ${x}, s2 = ${y}. m = c1^s1 · c2^s2 mod n (manfiy daraja → avval teskari element). Python 3.8+: pow(c, -k, n).`,
    ],
    solution: `7·(${x}) + 11·(${y}) = 1. m = c1^(${x}) · c2^(${y}) mod 3233 = **${m}**. Saboq: bir xil modulni turli foydalanuvchilarga bermang.`,
  });
}
{
  const G = { x: 5, y: 1 };
  const k = 13;
  const list = AS.ecMultiples(G, 2, 17, 25);
  const Q = list[k - 1].point;
  add({
    category: 'ECC', difficulty: "O'rta", points: 25, tool: 'Laboratoriya',
    title: 'Kichik egri chiziqda ECDLP',
    story: "Egri chiziq: y² ≡ x³ + 2x + 2 (mod 17), boshlang'ich nuqta G = (5, 1). Ochiq kalit Q = k·G.",
    data: `Q = (${Q.x}, ${Q.y})`,
    task: 'Maxfiy kalit k ni toping (1 ≤ k < 19).',
    answer: String(k),
    format: 'Son',
    hints: ["G, 2G, 3G, … ni ketma-ket hisoblang, Q ga yetguncha.", 'ECC laboratoriyasining "Chekli maydon" bo\'limida barcha karralilar jadvali bor.'],
    solution: `${k}·G = (${Q.x}, ${Q.y}), javob **${k}**. 19 ta nuqtada bu oson; 2²⁵⁶ ta nuqtali egri chiziqda esa imkonsiz.`,
    lab: { tab: 'asymmetric', sub: 'ecc' },
  });
}
{
  const n = 3233n;
  const h = 1234n;
  const s = AS.modPow(h, 2753n, n);
  const cands = [(s + 7n) % n, s, (s * 3n) % n];
  const idx = cands.indexOf(s) + 1;
  add({
    category: 'Imzo', difficulty: "O'rta", points: 20, tool: 'Laboratoriya',
    title: 'Qaysi imzo haqiqiy?',
    story: "Alisaning ochiq kaliti: e = 17, n = 3233. Hujjat xeshi h = 1234. Uchta imzo keldi, faqat bittasini Alisa qo'ygan.",
    data: cands.map((v, i) => `#${i + 1}: s = ${v}`).join('\n'),
    task: 'Haqiqiy imzo raqamini yozing.',
    answer: String(idx),
    format: 'Son (1–3)',
    hints: ["Tekshirish uchun faqat OCHIQ kalit kerak: s^e mod n = h bo'lishi kerak.", 'Python: [pow(s, 17, 3233) for s in (...)]'],
    solution: `${s}^17 mod 3233 = 1234 = h, qolganlari mos kelmaydi. Javob: **${idx}**.`,
    lab: { tab: 'hashing', sub: 'signature' },
  });
}

// ── Tekshiruv va yozish ──
for (const c of ch) {
  assert(normalizeFlag(c.answer).length > 0, 'bo\'sh javob ' + c.id);
}

const pub = ch.map(({ answer, ...rest }) => ({ ...rest, answerHash: sha256(normalizeFlag(answer)) }));
const header = `// AVTOMATIK GENERATSIYA QILINGAN — qo'lda tahrirlamang.
// Manba: scripts/build-ctf.mjs  (qayta yaratish: npm run build:ctf)
// Javoblar ochiq saqlanmaydi: faqat normalizeFlag(javob) ning SHA-256 xeshi.
`;
writeFileSync('src/data/ctfMeta.js', `${header}\nexport const CTF_COUNT = ${ch.length};\nexport const CTF_TOTAL_POINTS = ${ch.reduce((s, c) => s + c.points, 0)};\n`);
writeFileSync('src/data/ctfData.js', `${header}\nexport const CTF_CHALLENGES = ${JSON.stringify(pub, null, 2)};\n`);

const py = `"""
CTF topshiriqlari (AVTOMATIK GENERATSIYA: scripts/build-ctf.mjs).
Frontend javoblarni o'zi tekshiradi; bu fayl ixtiyoriy backend uchun.
"""

from __future__ import annotations

import re

CTF_CHALLENGES: list[dict] = ${JSON.stringify(
  ch.map((c) => ({ id: c.id, category: c.category, difficulty: c.difficulty, points: c.points, title: c.title, flag: c.answer })),
  null,
  4,
)}


def normalize_flag(value: str) -> str:
    """Frontend'dagi normalizeFlag bilan bir xil: KRIPTOLAB{...} qobig'i, bo'shliq va registr hisobga olinmaydi."""
    v = value.strip().upper()
    m = re.fullmatch(r"[A-Z0-9_]*\\{(.*)\\}", v)
    if m:
        v = m.group(1)
    return re.sub(r"[^A-Z0-9]", "", v)


def get_all_challenges() -> list[dict]:
    return [{k: v for k, v in ch.items() if k != "flag"} for ch in CTF_CHALLENGES]


def validate_flag(challenge_id: int, submitted_flag: str) -> dict:
    challenge = next((c for c in CTF_CHALLENGES if c["id"] == challenge_id), None)
    if challenge is None:
        return {"valid": False, "message": "Topshiriq topilmadi", "points": 0}
    if normalize_flag(submitted_flag) == normalize_flag(challenge["flag"]):
        return {"valid": True, "message": "To'g'ri!", "points": challenge["points"]}
    return {"valid": False, "message": "Noto'g'ri javob", "points": 0}
`;
writeFileSync('backend/app/services/ctf_data.py', py.replace(/: null/g, ': None'));
console.log(`✓ ${ch.length} ta CTF topshirig'i yaratildi, jami ${ch.reduce((s, c) => s + c.points, 0)} ball.`);
