/**
 * CTF javobini solishtirish uchun bir xil ko'rinishga keltirish:
 *  - katta-kichik harf farqi yo'q;
 *  - KRIPTOLAB{...} (yoki boshqa PREFIKS{...}) qobig'i olib tashlanadi;
 *  - bo'shliq, tire, apostrof va boshqa belgilar e'tiborga olinmaydi.
 * Masalan: "kriptolab{Salom dunyo}" == "SALOM_DUNYO" == "salomdunyo".
 */
export function normalizeFlag(value) {
  let v = String(value).trim().toUpperCase();
  const m = /^[A-Z0-9_]*\{(.*)\}$/.exec(v);
  if (m) v = m[1];
  return v.replace(/[^A-Z0-9]/g, '');
}
