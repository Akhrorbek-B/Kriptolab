// KriptoLab algoritmlarini rasmiy test vektorlari bilan tekshirish.
// Ishga tushirish:  npm test   (yoki: node scripts/verify.mjs)
import { createHash, createHmac, createCipheriv } from 'node:crypto';
import * as C from '../src/utils/classicalCiphers.js';
import * as M from '../src/utils/modernCiphers.js';
import * as H from '../src/utils/hashingUtils.js';
import * as AS from '../src/utils/asymmetricCiphers.js';
import { ALL_LESSONS } from '../src/data/courseData.js';
import { QUIZ_QUESTIONS } from '../src/data/quizData.js';
import { GLOSSARY } from '../src/data/glossary.js';
import { CTF_CHALLENGES } from '../src/data/ctfData.js';
import { normalizeFlag } from '../src/data/ctfNormalize.js';

let pass = 0;
let fail = 0;
function eq(name, got, want) {
  const ser = (v) => JSON.stringify(v, (_, x) => (typeof x === "bigint" ? `${x}n` : x));
  const ok = ser(got) === ser(want);
  if (ok) pass++;
  else {
    fail++;
    console.error(`✗ ${name}\n   kutilgan: ${ser(want)}\n   olingan:  ${ser(got)}`);
  }
}

// ── Klassik ──
eq('Sezar k=3', C.caesarEncrypt('SALOM', 3), 'VDORP');
eq('Sezar decrypt', C.caesarDecrypt('KHOOR ZRUOG', 3), 'HELLO WORLD');
eq('Vigenere LEMON', C.vigenereEncrypt('ATTACKATDAWN', 'LEMON'), 'LXFOPVEFRNHR');
eq('Vigenere decrypt', C.vigenereDecrypt('LXFOPVEFRNHR', 'LEMON'), 'ATTACKATDAWN');
eq('Affin 5,8', C.affineEncrypt('AFFINE CIPHER', 5, 8).result, 'IHHWVC SWFRCP');
eq('Affin decrypt', C.affineDecrypt('IHHWVC SWFRCP', 5, 8).result, 'AFFINE CIPHER');
eq('Atbash', C.atbash('WIZARD'), 'DRAZIW');
eq('Playfair (Wikipedia)', C.playfairEncrypt('HIDE THE GOLD IN THE TREE STUMP', 'PLAYFAIR EXAMPLE').ciphertext.replace(/ /g, ''), 'BMODZBXDNABEKUDMUIXMMOUVIF');
eq('Playfair decrypt', C.playfairDecrypt('BMODZBXDNABEKUDMUIXMMOUVIF', 'PLAYFAIR EXAMPLE').plaintext.replace(/ /g, ''), 'HIDETHEGOLDINTHETREXESTUMP');
eq('Rail Fence 3', C.railFenceEncrypt('WEAREDISCOVEREDFLEEATONCE', 3).ciphertext, 'WECRLTEERDSOEEFEAOCAIVDEN');
eq('Rail Fence decrypt', C.railFenceDecrypt('WECRLTEERDSOEEFEAOCAIVDEN', 3), 'WEAREDISCOVEREDFLEEATONCE');
for (let r = 2; r <= 7; r++) {
  const t = 'KRIPTOGRAFIYA0DAN';
  eq(`Rail Fence round-trip r=${r}`, C.railFenceDecrypt(C.railFenceEncrypt(t, r).ciphertext, r), t);
}
eq('Caesar crack', C.caesarCrack('WKLV LV D VHFUHW PHVVDJH DERXW FUBSWRJUDSKB').best.shift, 3);

// Enigma I, rotorlar I-II-III, UKW-B, halqalar AAA, boshlanish AAA
const z = { left: 0, middle: 0, right: 0 };
eq('Enigma AAAAA', C.enigmaText('AAAAA', z).text, 'BDZGO');
// Double-step: ADU → ADV → AEW → BFX
let pos = { left: 0, middle: 3, right: 20 };
const seq = [];
for (let i = 0; i < 3; i++) {
  pos = C.enigmaStep(pos);
  seq.push(String.fromCharCode(65 + pos.left, 65 + pos.middle, 65 + pos.right));
}
eq('Enigma double-step', seq, ['ADV', 'AEW', 'BFX']);
const enc = C.enigmaText('KRIPTOLAB', z, C.parsePlugboard('AB CD')).text;
eq('Enigma reciprocity', C.enigmaText(enc, z, C.parsePlugboard('AB CD')).text, 'KRIPTOLAB');

// ── AES-128: FIPS-197 C.1 ilova ──
const key = M.parseHex('000102030405060708090a0b0c0d0e0f');
const pt = M.parseHex('00112233445566778899aabbccddeeff');
eq('AES-128 FIPS-197', M.bytesToHex(M.aesEncryptBlock(pt, key)).toLowerCase(), '69c4e0d86a7b0430d8cdb78070b4c55a');
// FIPS-197 A.1: kalit kengaytirish
const rk = M.expandKey128(M.parseHex('2b7e151628aed2a6abf7158809cf4f3c'));
eq('AES key expansion w[43]', M.bytesToHex(rk[10]).toLowerCase(), 'd014f9a8c9ee2589e13f0cc8b6630ca6');
// Node crypto bilan tasodifiy solishtirish
for (let t = 0; t < 20; t++) {
  const k = Array.from({ length: 16 }, () => Math.floor(Math.random() * 256));
  const p = Array.from({ length: 16 }, () => Math.floor(Math.random() * 256));
  const c = createCipheriv('aes-128-ecb', Buffer.from(k), null).setAutoPadding(false).update(Buffer.from(p));
  eq(`AES random #${t}`, M.bytesToHex(M.aesEncryptBlock(p, k)), c.toString('hex').toUpperCase());
}
eq('GF mul 57·83', M.gfMul(0x57, 0x83), 0xc1);

// ── SHA-256 ──
for (const s of ['', 'abc', 'Universitet', "O'zbekiston", 'Oʻzbekiston — ʼ’ unicode ✓', 'a'.repeat(1000)]) {
  eq(`SHA-256 "${s.slice(0, 16)}"`, H.sha256Sync(s), createHash('sha256').update(s, 'utf8').digest('hex'));
}

// ── RSA / imzo ──
eq('RSA 65^17 mod 3233', AS.modPow(65, 17, 3233), 2790n);
eq('RSA d', AS.calculateRsaKeys(61, 53, 17).d, 2753n);
const sig = H.rsaSign("Alisa Bobga 1000$ o'tkazmoqda");
eq('RSA imzo tekshiruvi', H.rsaVerify("Alisa Bobga 1000$ o'tkazmoqda", sig.signature).isValid, true);

// ── DH ──
eq('DH p=23 g=5 a=4 b=3', AS.simulateDiffieHellman(23, 5, 4, 3).sharedSecret, '18');

// ── ECC: y² = x³ + 2x + 2 (mod 17), G = (5, 1), tartib 19 ──
const mult = AS.ecMultiples({ x: 5, y: 1 }, 2, 17, 25);
eq('ECC 2G', mult[1].point, { x: 6, y: 3 });
eq('ECC 3G', mult[2].point, { x: 10, y: 6 });
eq('ECC order', mult.find((m) => m.point === null).k, 19);
eq('ECC points count (+∞)', AS.ecPointsMod(2, 2, 17).length + 1, 19);

// HMAC sanity (CTF uchun)
eq('HMAC node', createHmac('sha256', 'k').update('m').digest('hex').length, 64);

// ── Ma'lumotlar yaxlitligi ──
const lessonIds = new Set(ALL_LESSONS.map((l) => l.id));
const LAB = {
  classical: ['caesar', 'vigenere', 'affine', 'playfair', 'railfence', 'enigma'],
  modern: ['aes', 'modes'], asymmetric: ['rsa', 'dh', 'ecc'], hashing: ['avalanche', 'signature'],
  tools: ['frequency', 'converter'], ctf: [undefined], quiz: [undefined],
};
const labOk = (l) => !l || (LAB[l.tab] && LAB[l.tab].includes(l.sub));
eq('Dars ID noyob', lessonIds.size, ALL_LESSONS.length);
for (const l of ALL_LESSONS) {
  if (!labOk(l.practice)) eq(`Dars ${l.id} laboratoriya havolasi`, l.practice, 'mavjud bo\'lim');
  for (const [i, c] of (l.check || []).entries()) {
    if (!(c.answer >= 0 && c.answer < c.options.length)) eq(`Dars ${l.id} savol ${i}`, c.answer, 'variant indeksi');
  }
}
for (const q of QUIZ_QUESTIONS) {
  if (!lessonIds.has(q.lesson)) eq(`Viktorina #${q.id} darsi`, q.lesson, 'mavjud dars');
  if (!(q.answer >= 0 && q.answer < q.options.length)) eq(`Viktorina #${q.id} javobi`, q.answer, 'variant indeksi');
}
eq('Viktorina ID noyob', new Set(QUIZ_QUESTIONS.map((q) => q.id)).size, QUIZ_QUESTIONS.length);
for (const g of GLOSSARY) if (g.lesson && !lessonIds.has(g.lesson)) eq(`Lug'at "${g.term}"`, g.lesson, 'mavjud dars');
for (const c of CTF_CHALLENGES) if (!labOk(c.lab)) eq(`CTF #${c.id} laboratoriya`, c.lab, 'mavjud bo\'lim');
eq('CTF normalize', normalizeFlag(' kriptolab{Salom, dunyo!} '), 'SALOMDUNYO');
// Brauzerdagi tekshiruv yo'li: sha256Sync(normalizeFlag(javob)) === answerHash
eq('CTF brauzer tekshiruvi (to\'g\'ri)', H.sha256Sync(normalizeFlag('kriptolab{Kriptografiya qiziqarli}')) === CTF_CHALLENGES[0].answerHash, true);
eq('CTF brauzer tekshiruvi (xato)', H.sha256Sync(normalizeFlag("noto'g'ri")) === CTF_CHALLENGES[0].answerHash, false);
eq('CTF #1 javob xeshi', CTF_CHALLENGES[0].answerHash, createHash('sha256').update('KRIPTOGRAFIYAQIZIQARLI').digest('hex'));

console.log(`\n${fail === 0 ? '✓' : '✗'} ${pass} ta test o'tdi, ${fail} ta xato.`);
process.exit(fail ? 1 : 0);
