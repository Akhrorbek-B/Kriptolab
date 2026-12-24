// Klassik shifrlash algoritmlari moduli

// --- SEZAR SHIFRI ---
export function caesarEncrypt(text, shift) {
  const s = ((shift % 26) + 26) % 26;
  return text.split('').map(char => {
    const code = char.charCodeAt(0);
    // Katta harflar (A-Z)
    if (code >= 65 && code <= 90) {
      return String.fromCharCode(((code - 65 + s) % 26) + 65);
    }
    // Kichik harflar (a-z)
    if (code >= 97 && code <= 122) {
      return String.fromCharCode(((code - 97 + s) % 26) + 97);
    }
    return char;
  }).join('');
}

export function caesarDecrypt(text, shift) {
  return caesarEncrypt(text, -shift);
}

export function caesarBruteForce(text) {
  const results = [];
  for (let k = 0; k < 26; k++) {
    results.push({
      shift: k,
      text: caesarDecrypt(text, k)
    });
  }
  return results;
}

// --- VIGENÈRE SHIFRI ---
export function vigenereEncrypt(text, key) {
  const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '');
  if (!cleanKey) return text;
  
  let keyIndex = 0;
  return text.split('').map(char => {
    const code = char.charCodeAt(0);
    const isUpper = code >= 65 && code <= 90;
    const isLower = code >= 97 && code <= 122;
    
    if (isUpper || isLower) {
      const base = isUpper ? 65 : 97;
      const shift = cleanKey.charCodeAt(keyIndex % cleanKey.length) - 65;
      keyIndex++;
      return String.fromCharCode(((code - base + shift) % 26) + base);
    }
    return char;
  }).join('');
}

export function vigenereDecrypt(text, key) {
  const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '');
  if (!cleanKey) return text;
  
  let keyIndex = 0;
  return text.split('').map(char => {
    const code = char.charCodeAt(0);
    const isUpper = code >= 65 && code <= 90;
    const isLower = code >= 97 && code <= 122;
    
    if (isUpper || isLower) {
      const base = isUpper ? 65 : 97;
      const shift = cleanKey.charCodeAt(keyIndex % cleanKey.length) - 65;
      keyIndex++;
      return String.fromCharCode(((code - base - shift + 26) % 26) + base);
    }
    return char;
  }).join('');
}

// --- AFFIN SHIFRI (E(x) = (a*x + b) mod 26) ---
export function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

export function modInverse(a, m = 26) {
  a = ((a % m) + m) % m;
  for (let x = 1; x < m; x++) {
    if ((a * x) % m === 1) return x;
  }
  return null;
}

export function affineEncrypt(text, a, b) {
  if (gcd(a, 26) !== 1) return { error: "a va 26 o'zaro tub bo'lishi kerak! (gcd(a, 26) = 1)" };
  const res = text.split('').map(char => {
    const code = char.charCodeAt(0);
    if (code >= 65 && code <= 90) {
      const x = code - 65;
      return String.fromCharCode(((a * x + b) % 26 + 26) % 26 + 65);
    }
    if (code >= 97 && code <= 122) {
      const x = code - 97;
      return String.fromCharCode(((a * x + b) % 26 + 26) % 26 + 97);
    }
    return char;
  }).join('');
  return { result: res, error: null };
}

export function affineDecrypt(text, a, b) {
  const aInv = modInverse(a, 26);
  if (!aInv) return { error: "a ning teskarisi mavjud emas!" };
  const res = text.split('').map(char => {
    const code = char.charCodeAt(0);
    if (code >= 65 && code <= 90) {
      const y = code - 65;
      return String.fromCharCode(((aInv * (y - b)) % 26 + 26) % 26 + 65);
    }
    if (code >= 97 && code <= 122) {
      const y = code - 97;
      return String.fromCharCode(((aInv * (y - b)) % 26 + 26) % 26 + 97);
    }
    return char;
  }).join('');
  return { result: res, error: null };
}


// --- ATBASH (oyna alfavit: A↔Z, B↔Y, ...) ---
export function atbash(text) {
  return text.replace(/[A-Za-z]/g, (ch) => {
    const base = ch <= 'Z' ? 65 : 97;
    return String.fromCharCode(base + 25 - (ch.charCodeAt(0) - base));
  });
}

// --- CHASTOTAVIY TAHLIL YORDAMCHILARI ---

/** Ingliz tili harflari chastotasi (%), A..Z tartibida. */
export const ENGLISH_FREQ_ARRAY = [
  8.17, 1.49, 2.78, 4.25, 12.7, 2.23, 2.02, 6.09, 6.97, 0.15, 0.77, 4.03, 2.41,
  6.75, 7.51, 1.93, 0.1, 5.99, 6.33, 9.06, 2.76, 0.98, 2.36, 0.15, 1.97, 0.07,
];

/** Matndagi A..Z harflar sonini sanash (boshqa belgilar e'tiborga olinmaydi). */
export function letterCounts(text) {
  const counts = new Array(26).fill(0);
  for (const ch of text.toUpperCase()) {
    const c = ch.charCodeAt(0) - 65;
    if (c >= 0 && c < 26) counts[c]++;
  }
  return counts;
}

/**
 * Xi-kvadrat (χ²) statistikasi: matn harflar taqsimoti kutilgan til
 * taqsimotidan qanchalik uzoq. Qanchalik KICHIK bo'lsa, shuncha "tabiiy".
 */
export function chiSquared(text, expectedPercent = ENGLISH_FREQ_ARRAY) {
  const counts = letterCounts(text);
  const total = counts.reduce((a, b) => a + b, 0);
  if (!total) return Infinity;
  let chi = 0;
  for (let i = 0; i < 26; i++) {
    const exp = (expectedPercent[i] / 100) * total;
    if (exp > 0) chi += (counts[i] - exp) ** 2 / exp;
  }
  return chi;
}

/** Moslik indeksi (Index of Coincidence). Ingliz matni ≈ 0.066, tasodifiy ≈ 0.038. */
export function indexOfCoincidence(text) {
  const counts = letterCounts(text);
  const n = counts.reduce((a, b) => a + b, 0);
  if (n < 2) return 0;
  return counts.reduce((s, f) => s + f * (f - 1), 0) / (n * (n - 1));
}

/** Sezarni avtomatik buzish: 26 ta siljishning har biri uchun χ² hisoblab, eng yaxshisini tanlaydi. */
export function caesarCrack(text, expectedPercent = ENGLISH_FREQ_ARRAY) {
  const ranked = [];
  for (let k = 0; k < 26; k++) {
    const plain = caesarDecrypt(text, k);
    ranked.push({ shift: k, text: plain, score: chiSquared(plain, expectedPercent) });
  }
  ranked.sort((a, b) => a.score - b.score);
  return { best: ranked[0], ranked };
}

// --- PLAYFAIR SHIFRI ---
const PLAYFAIR_ALPHABET = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'; // J yo'q — I bilan birlashtiriladi

export function generatePlayfairMatrix(key) {
  const cleanKey = (key.toUpperCase().replace(/J/g, 'I') + PLAYFAIR_ALPHABET).replace(/[^A-Z]/g, '');
  const unique = [];
  for (const c of cleanKey) if (!unique.includes(c)) unique.push(c);
  const matrix = [];
  for (let i = 0; i < 5; i++) matrix.push(unique.slice(i * 5, i * 5 + 5));
  return matrix;
}

/**
 * Ochiq matnni bigrammalarga bo'lish:
 *  - J → I, faqat A-Z qoldiriladi;
 *  - juftlikda ikki bir xil harf bo'lsa (LL), orasiga X qo'yiladi;
 *  - oxirida bitta harf qolsa, X qo'shiladi. (XX holatida Q ishlatiladi.)
 */
export function playfairPrepare(text) {
  const clean = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
  const pairs = [];
  let i = 0;
  while (i < clean.length) {
    const first = clean[i];
    let second = clean[i + 1];
    if (second === undefined) {
      second = first === 'X' ? 'Q' : 'X';
      i += 1;
    } else if (first === second) {
      second = first === 'X' ? 'Q' : 'X';
      i += 1; // ikkinchi harf keyingi juftlikka o'tadi
    } else {
      i += 2;
    }
    pairs.push(first + second);
  }
  return pairs;
}

function findPosition(matrix, char) {
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) if (matrix[r][c] === char) return { r, c };
  }
  return { r: 0, c: 0 };
}

/** Bitta bigrammani shifrlash (dir = +1) yoki deshifrlash (dir = −1); qaysi qoida ishlatilganini ham qaytaradi. */
export function playfairPair(matrix, pair, dir = 1) {
  const p1 = findPosition(matrix, pair[0]);
  const p2 = findPosition(matrix, pair[1]);
  const m = (x) => (x + 5) % 5;
  if (p1.r === p2.r) {
    return { rule: 'row', out: matrix[p1.r][m(p1.c + dir)] + matrix[p2.r][m(p2.c + dir)], p1, p2 };
  }
  if (p1.c === p2.c) {
    return { rule: 'column', out: matrix[m(p1.r + dir)][p1.c] + matrix[m(p2.r + dir)][p2.c], p1, p2 };
  }
  return { rule: 'rectangle', out: matrix[p1.r][p2.c] + matrix[p2.r][p1.c], p1, p2 };
}

export function playfairEncrypt(text, key) {
  const matrix = generatePlayfairMatrix(key);
  const pairs = playfairPrepare(text);
  const steps = pairs.map((pair) => ({ pair, ...playfairPair(matrix, pair, 1) }));
  return { matrix, pairs, steps, ciphertext: steps.map((s) => s.out).join(' ') };
}

export function playfairDecrypt(text, key) {
  const matrix = generatePlayfairMatrix(key);
  const clean = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
  const pairs = [];
  for (let i = 0; i < clean.length; i += 2) pairs.push(clean[i] + (clean[i + 1] || 'X'));
  const steps = pairs.map((pair) => ({ pair, ...playfairPair(matrix, pair, -1) }));
  return { matrix, pairs, steps, plaintext: steps.map((s) => s.out).join(' ') };
}

// --- RAIL FENCE (TEMIR YO'L TO'SIG'I) ---

/** Har bir belgi qaysi relsga tushishini hisoblash (zigzag yo'li). */
export function railPattern(len, rails) {
  const pattern = [];
  if (rails < 2) return new Array(len).fill(0);
  let rail = 0;
  let dir = 1;
  for (let i = 0; i < len; i++) {
    pattern.push(rail);
    if (rail === 0) dir = 1;
    else if (rail === rails - 1) dir = -1;
    rail += dir;
  }
  return pattern;
}

export function railFenceEncrypt(text, rails) {
  const chars = [...(text || '')];
  if (rails < 2 || chars.length === 0) return { ciphertext: chars.join(''), fence: [chars] };
  const pattern = railPattern(chars.length, rails);
  const fence = Array.from({ length: rails }, () => []);
  chars.forEach((ch, i) => fence[pattern[i]].push(ch));
  return { ciphertext: fence.flat().join(''), fence };
}

export function railFenceDecrypt(ciphertext, rails) {
  const chars = [...(ciphertext || '')];
  if (rails < 2 || chars.length === 0) return chars.join('');
  const pattern = railPattern(chars.length, rails);
  // Har bir relsda nechta belgi borligini aniqlaymiz va shifrmatnni bo'laklarga bo'lamiz
  const counts = new Array(rails).fill(0);
  pattern.forEach((r) => counts[r]++);
  const railsData = [];
  let idx = 0;
  for (let r = 0; r < rails; r++) {
    railsData.push(chars.slice(idx, idx + counts[r]));
    idx += counts[r];
  }
  // Zigzag bo'yicha qayta o'qiymiz
  const pos = new Array(rails).fill(0);
  return pattern.map((r) => railsData[r][pos[r]++]).join('');
}

// --- ENIGMA I (Wehrmacht) SIMULYATORI ---
// Rotorlar I, II, III (chapdan o'ngga), Reflektor B, halqa sozlamalari (Ringstellung) = A.
// Tarixiy simlar va o'tish nuqtalari (notch) ishlatilgan, shuning uchun natija
// haqiqiy Enigma I bilan bir xil: AAA holatida "AAAAA" → "BDZGO".

export const ENIGMA_ROTORS = {
  I: { wiring: 'EKMFLGDQVZNTOWYHXUSPAIBRCJ', notch: 'Q' },
  II: { wiring: 'AJDKSIRUXBLHWTMCQGZNPYFVOE', notch: 'E' },
  III: { wiring: 'BDFHJLCPRTXVZNYEIWGAKMUSQO', notch: 'V' },
};
export const ENIGMA_REFLECTOR_B = 'YRUHQSLDPXNGOKMIEBFZCWVJAT';

const A = 65;
const letter = (n) => String.fromCharCode(((n % 26) + 26) % 26 + A);

/**
 * Tugma bosilganda rotorlar qadami (harf shifrlanishidan OLDIN bajariladi).
 * pos = { left, middle, right } — har biri 0..25.
 * "Ikki marta qadam" (double-stepping): o'rta rotor o'z notch'ida bo'lsa,
 * u keyingi bosishda chap rotor bilan birga yana bir qadam suriladi.
 */
export function enigmaStep(pos, order = ['I', 'II', 'III']) {
  const M = ENIGMA_ROTORS[order[1]];
  const R = ENIGMA_ROTORS[order[2]];
  let { left, middle, right } = pos;
  const middleAtNotch = letter(middle) === M.notch;
  const rightAtNotch = letter(right) === R.notch;
  if (middleAtNotch) {
    middle = (middle + 1) % 26;
    left = (left + 1) % 26;
  } else if (rightAtNotch) {
    middle = (middle + 1) % 26;
  }
  right = (right + 1) % 26;
  return { left, middle, right };
}

function passForward(c, rotor, offset) {
  const out = rotor.wiring.charCodeAt((c + offset) % 26) - A;
  return (out - offset + 26) % 26;
}

function passBackward(c, rotor, offset) {
  const out = rotor.wiring.indexOf(letter(c + offset));
  return (out - offset + 26) % 26;
}

/** Kommutatsiya paneli: "AB CD" → {A:B, B:A, C:D, D:C}. */
export function parsePlugboard(str) {
  const map = {};
  for (const pair of (str || '').toUpperCase().split(/[\s,]+/)) {
    if (/^[A-Z]{2}$/.test(pair) && pair[0] !== pair[1] && !map[pair[0]] && !map[pair[1]]) {
      map[pair[0]] = pair[1];
      map[pair[1]] = pair[0];
    }
  }
  return map;
}

/**
 * Bitta harfni joriy rotor holatida shifrlash (qadamsiz). Signal yo'lini (trace) qaytaradi.
 * Signal: panel → o'ng rotor → o'rta → chap → reflektor → chap → o'rta → o'ng → panel.
 */
export function simulateEnigmaChar(char, pos, plugboard = {}, order = ['I', 'II', 'III']) {
  const up = char.toUpperCase();
  const code = up.charCodeAt(0);
  if (code < A || code > A + 25) return { char, trace: [] };
  const [L, M, R] = order.map((n) => ENIGMA_ROTORS[n]);
  const trace = [{ stage: 'Klaviatura', char: up }];

  let v = code - A;
  const plugIn = plugboard[up];
  if (plugIn) {
    v = plugIn.charCodeAt(0) - A;
    trace.push({ stage: 'Kommutatsiya paneli', char: letter(v) });
  }
  v = passForward(v, R, pos.right);
  trace.push({ stage: `O'ng rotor (${order[2]})`, char: letter(v) });
  v = passForward(v, M, pos.middle);
  trace.push({ stage: `O'rta rotor (${order[1]})`, char: letter(v) });
  v = passForward(v, L, pos.left);
  trace.push({ stage: `Chap rotor (${order[0]})`, char: letter(v) });
  v = ENIGMA_REFLECTOR_B.charCodeAt(v) - A;
  trace.push({ stage: 'Reflektor B', char: letter(v) });
  v = passBackward(v, L, pos.left);
  trace.push({ stage: `Chap rotor (${order[0]}) ← qaytish`, char: letter(v) });
  v = passBackward(v, M, pos.middle);
  trace.push({ stage: `O'rta rotor (${order[1]}) ← qaytish`, char: letter(v) });
  v = passBackward(v, R, pos.right);
  trace.push({ stage: `O'ng rotor (${order[2]}) ← qaytish`, char: letter(v) });
  let out = letter(v);
  if (plugboard[out]) {
    out = plugboard[out];
    trace.push({ stage: 'Kommutatsiya paneli', char: out });
  }
  trace.push({ stage: 'Chiroq (Lampboard)', char: out });
  return { char: out, trace };
}

/** Butun matnni shifrlash/deshifrlash (Enigmada bu bir xil amal). */
export function enigmaText(text, startPos, plugboard = {}, order = ['I', 'II', 'III']) {
  let pos = { ...startPos };
  let out = '';
  for (const ch of text.toUpperCase()) {
    if (ch < 'A' || ch > 'Z') continue;
    pos = enigmaStep(pos, order);
    out += simulateEnigmaChar(ch, pos, plugboard, order).char;
  }
  return { text: out, endPos: pos };
}
