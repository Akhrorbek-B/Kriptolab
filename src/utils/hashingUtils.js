// Kriptografik xesh va raqamli imzo moduli.
//
// sha256 — FIPS 180-4 bo'yicha sof JS implementatsiya (sinxron, shuning uchun
// har bir klavish bosilganda darhol hisoblanadi). Matn avval UTF-8 baytlariga
// aylantiriladi — shu sababli natija `sha256sum`, Python hashlib va boshqa
// standart vositalar bilan bir xil chiqadi (o'zbekcha ʻ, ’ belgilari bilan ham).

const K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

const H0 = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];

const rotr = (x, n) => (x >>> n) | (x << (32 - n));

/** SHA-256 baytlar massivi ustida. Qaytaradi: 32 baytli massiv. */
export function sha256Bytes(input) {
  const bytes = Array.from(input);
  const bitLen = bytes.length * 8;

  // To'ldirish: 1 bit, keyin nollar, oxirida 64 bitli uzunlik.
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 2 ** 32);
  const lo = bitLen >>> 0;
  for (const v of [hi, lo]) bytes.push((v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255);

  const h = [...H0];
  const w = new Array(64);

  for (let off = 0; off < bytes.length; off += 64) {
    for (let i = 0; i < 16; i++) {
      const j = off + i * 4;
      w[i] = ((bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3]) | 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }

    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + K[i] + w[i]) | 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) | 0;
      hh = g;
      g = f;
      f = e;
      e = (d + t1) | 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) | 0;
    }
    h[0] = (h[0] + a) | 0;
    h[1] = (h[1] + b) | 0;
    h[2] = (h[2] + c) | 0;
    h[3] = (h[3] + d) | 0;
    h[4] = (h[4] + e) | 0;
    h[5] = (h[5] + f) | 0;
    h[6] = (h[6] + g) | 0;
    h[7] = (h[7] + hh) | 0;
  }

  const out = [];
  for (const v of h) out.push((v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255);
  return out;
}

const toHexStr = (bytes) => bytes.map((b) => b.toString(16).padStart(2, '0')).join('');

/** SHA-256(matn) → 64 belgili hex satr. Matn UTF-8 sifatida kodlanadi. */
export function sha256Sync(text) {
  return toHexStr(sha256Bytes(new TextEncoder().encode(text)));
}

/** Hex qiymatni ikkilik (binary) bit satriga aylantirish. */
export function hexToBinary(hexStr) {
  let bin = '';
  for (let i = 0; i < hexStr.length; i++) bin += parseInt(hexStr[i], 16).toString(2).padStart(4, '0');
  return bin;
}

/** Ko'chki effekti (avalanche effect) tahlili: ikki matn xeshlari nechta bitda farq qiladi. */
export function analyzeAvalanche(text1, text2) {
  const hash1 = sha256Sync(text1);
  const hash2 = sha256Sync(text2);
  const bin1 = hexToBinary(hash1);
  const bin2 = hexToBinary(hash2);

  let flippedCount = 0;
  const bitComparison = [];
  for (let i = 0; i < 256; i++) {
    const flipped = bin1[i] !== bin2[i];
    if (flipped) flippedCount++;
    bitComparison.push({ index: i, bit1: bin1[i], bit2: bin2[i], flipped });
  }

  // Kirish matnlari orasidagi bit farqi (solishtirish uchun)
  const b1 = new TextEncoder().encode(text1);
  const b2 = new TextEncoder().encode(text2);
  let inputBitDiff = 0;
  const maxLen = Math.max(b1.length, b2.length);
  for (let i = 0; i < maxLen; i++) {
    let x = (b1[i] ?? 0) ^ (b2[i] ?? 0);
    while (x) {
      inputBitDiff += x & 1;
      x >>= 1;
    }
  }

  return {
    hash1,
    hash2,
    bin1,
    bin2,
    flippedCount,
    inputBitDiff,
    sameLength: b1.length === b2.length,
    totalBits: 256,
    changePercentage: ((flippedCount / 256) * 100).toFixed(1),
    bitComparison,
  };
}

// ── Raqamli imzo (o'quv RSA: p = 61, q = 53) ───────────────────────────

function modPowNum(base, exp, mod) {
  let res = 1n;
  let b = BigInt(base) % BigInt(mod);
  let e = BigInt(exp);
  const m = BigInt(mod);
  while (e > 0n) {
    if (e & 1n) res = (res * b) % m;
    e >>= 1n;
    b = (b * b) % m;
  }
  return Number(res);
}

export const DEMO_RSA = { p: 61, q: 53, n: 3233, phi: 3120, e: 17, d: 2753 };

/**
 * O'quv xeshi: h = SHA-256(hujjat) mod n.
 * Haqiqiy tizimda butun 256 bitli xesh (va PSS to'ldirish) ishlatiladi;
 * bu yerda n juda kichik (3233), shuning uchun xeshni n ga "sig'diramiz".
 */
export function demoHash(text, n = DEMO_RSA.n) {
  const hex = sha256Sync(text);
  return Number(BigInt('0x' + hex) % BigInt(n));
}

/** Imzolash: s = h^d mod n (maxfiy kalit d bilan). */
export function rsaSign(text, key = DEMO_RSA) {
  const hash = demoHash(text, key.n);
  return { hash, signature: modPowNum(hash, key.d, key.n) };
}

/** Tekshirish: h' = s^e mod n (ochiq kalit e bilan) va h' == hash(hujjat). */
export function rsaVerify(text, signature, key = DEMO_RSA) {
  const expected = demoHash(text, key.n);
  const recovered = modPowNum(signature, key.e, key.n);
  return { expected, recovered, isValid: expected === recovered };
}
