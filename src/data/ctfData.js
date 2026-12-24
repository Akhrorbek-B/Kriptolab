// AVTOMATIK GENERATSIYA QILINGAN — qo'lda tahrirlamang.
// Manba: scripts/build-ctf.mjs  (qayta yaratish: npm run build:ctf)
// Javoblar ochiq saqlanmaydi: faqat normalizeFlag(javob) ning SHA-256 xeshi.

export const CTF_CHALLENGES = [
  {
    "id": 1,
    "category": "Sezar",
    "difficulty": "Oson",
    "points": 10,
    "tool": "Qog'oz",
    "title": "Birinchi qadam",
    "story": "Sinfdoshingiz sizga Sezar shifri bilan xabar yubordi va kalit k = 7 ekanini aytdi.",
    "data": "RYPWAVNYHMPFH XPGPXHYSP",
    "task": "Xabarni deshifrlang.",
    "format": "Ochiq matn (masalan: SALOM DUNYO)",
    "hints": [
      "Deshifrlash: har bir harfni alfavitda 7 pozitsiya ORQAGA suring: P = (C − 7) mod 26.",
      "Birinchi harf: R → K. Davom eting."
    ],
    "solution": "Har bir harf 7 ta orqaga suriladi: RYPWA → KRIPT. To'liq javob: **KRIPTOGRAFIYA QIZIQARLI**.",
    "lab": {
      "tab": "classical",
      "sub": "caesar"
    },
    "answerHash": "80e86a3201e2c7b7f60af11a6eafc521ffe22605fa1406759f27c0f854e9a5cb"
  },
  {
    "id": 2,
    "category": "Sezar",
    "difficulty": "Oson",
    "points": 10,
    "tool": "Qog'oz",
    "title": "Forumdagi sir",
    "story": "Forumda film haqidagi xabar ROT13 bilan yozilgan.",
    "data": "FCBLYRE LNFUVEVYTNA",
    "task": "Xabarni o'qing.",
    "format": "Ochiq matn",
    "hints": [
      "ROT13 — kaliti 13 bo'lgan Sezar shifri.",
      "13 + 13 = 26, shuning uchun ROT13 ni yana bir marta qo'llash matnni qaytaradi."
    ],
    "solution": "ROT13 o'z-o'ziga teskari: shifrmatnni yana ROT13 qilsak **SPOYLER YASHIRILGAN** chiqadi. Bu himoya emas — faqat tasodifan o'qib qo'ymaslik uchun.",
    "lab": {
      "tab": "classical",
      "sub": "caesar"
    },
    "answerHash": "b6dd5edee9f338abe2e094bb587ceefcc260a775b6550d204ac5f1e6a64ad479"
  },
  {
    "id": 3,
    "category": "Sezar",
    "difficulty": "Oson",
    "points": 15,
    "tool": "Laboratoriya",
    "title": "Kalitsiz buzish",
    "story": "Bu safar kalit noma'lum. Ammo Sezar shifrida atigi 25 ta mumkin bo'lgan kalit bor.",
    "data": "MTWTX VFNSOTC",
    "task": "Kalitni toping va xabarni o'qing.",
    "format": "Ochiq matn",
    "hints": [
      "Barcha 25 siljishni ketma-ket sinab ko'ring (to'liq qidiruv, brute force).",
      "Laboratoriyadagi Sezar simulyatorida \"Brute force\" jadvali bor — ma'noli qatorni qidiring."
    ],
    "solution": "k = 11 bo'lganda ma'noli matn chiqadi: **BILIM KUCHDIR**. Saboq: kichik kalit maydoni = zaif shifr.",
    "lab": {
      "tab": "classical",
      "sub": "caesar"
    },
    "answerHash": "0d47a23538466bf5ca9b5df10031a0690f5dc9c084b0eddb2cc434d23fda76a3"
  },
  {
    "id": 4,
    "category": "Atbash",
    "difficulty": "Oson",
    "points": 10,
    "tool": "Qog'oz",
    "title": "Oyna alfavit",
    "story": "Qadimgi ibroniy shifri Atbash alfavitni teskari o'giradi: A↔Z, B↔Y, C↔X, …",
    "data": "LBMZWZTR ZPH",
    "task": "Xabarni deshifrlang.",
    "format": "Ochiq matn",
    "hints": [
      "Formula: harf raqami x → 25 − x (A=0).",
      "Atbash ham o'z-o'ziga teskari: shifrlash = deshifrlash."
    ],
    "solution": "Har bir harfni oynadagi juftiga almashtiramiz: LBMZWZTR ZPH → **OYNADAGI AKS**. Atbashda kalit umuman yo'q — algoritmni bilgan har kim o'qiydi (Kerkxoffs tamoyilining buzilishi).",
    "answerHash": "684a864325744f1f168e0191d7462e1bca4f1e722785bf28ab6f00a218542421"
  },
  {
    "id": 5,
    "category": "Affin",
    "difficulty": "Oson",
    "points": 15,
    "tool": "Qog'oz",
    "title": "Affin: shifrlash",
    "story": "Affin shifri kaliti: a = 5, b = 8. Formula: C = (5·P + 8) mod 26, A = 0.",
    "data": "Ochiq matn: SALOM",
    "task": "So'zni shifrlang — natijaviy shifrmatn javob bo'ladi.",
    "format": "Shifrmatn (5 harf)",
    "hints": [
      "S = 18 → (5·18 + 8) mod 26 = 98 mod 26 = 20 → U.",
      "Qolgan harflar uchun ham xuddi shunday hisoblang."
    ],
    "solution": "S→U, A→I, L→L, O→A, M→Q. Javob: **UILAQ**.",
    "lab": {
      "tab": "classical",
      "sub": "affine"
    },
    "answerHash": "648e65a1a1def7a64bf389d7d87bfa4667ef1410c878e3fb4c6e251ebe8cac9e"
  },
  {
    "id": 6,
    "category": "Affin",
    "difficulty": "O'rta",
    "points": 20,
    "tool": "Qog'oz",
    "title": "Affin: teskari element",
    "story": "Kalit a = 7, b = 3. Deshifrlash uchun 7 ning mod 26 bo'yicha teskarisi kerak.",
    "data": "IDUMZHWCHV",
    "task": "Xabarni deshifrlang.",
    "format": "Ochiq matn",
    "hints": [
      "7⁻¹ mod 26 ni kengaytirilgan Evklid algoritmi bilan toping (tekshiruv: 7 · ? ≡ 1 mod 26).",
      "7⁻¹ = 15. Formula: P = 15 · (C − 3) mod 26."
    ],
    "solution": "7 · 15 = 105 = 4·26 + 1, demak 7⁻¹ = 15. I = 8: 15·(8 − 3) mod 26 = 23 → X. To'liq javob: **XAVFSIZLIK**.",
    "lab": {
      "tab": "classical",
      "sub": "affine"
    },
    "answerHash": "21bdfb9c0460d917a233c893ff2d97a1cedcad7f13e7e6d84eddd0cdf1eb4e29"
  },
  {
    "id": 7,
    "category": "Vigenère",
    "difficulty": "Oson",
    "points": 15,
    "tool": "Laboratoriya",
    "title": "Kalit so'z bilan",
    "story": "Xabar Vigenère shifri bilan yopilgan, kalit so'z — KALIT.",
    "data": "DODPDONE JTROCLT QOKIE",
    "task": "Xabarni deshifrlang.",
    "format": "Ochiq matn",
    "hints": [
      "Kalit harflarini ochiq matn ostiga takrorlab yozing (bo'shliqlar o'tkazib yuboriladi).",
      "P_i = (C_i − K_i) mod 26. K=10, A=0, L=11, I=8, T=19."
    ],
    "solution": "Har bir harfdan mos kalit harfini ayiramiz. Javob: **TOSHKENT BAHORDA GOZAL**.",
    "lab": {
      "tab": "classical",
      "sub": "vigenere"
    },
    "answerHash": "7c43cc6caa3e1eebe835b5ad9d449954c6101d354fdca62cc46c01999859cf94"
  },
  {
    "id": 8,
    "category": "Vigenère",
    "difficulty": "O'rta",
    "points": 25,
    "tool": "Qog'oz",
    "title": "Ma'lum ochiq matn hujumi",
    "story": "Josus xabarlari doim \"BUGUN\" so'zi bilan boshlanishini bilamiz. Kalit uzunligi — 4 harf.",
    "data": "BGOLN WMTHM AFAF WEDM SFPDQB YAVZDM",
    "task": "Kalitni tiklang va xabarni deshifrlang.",
    "format": "Ochiq matn",
    "hints": [
      "Shifrmatnning birinchi 4 harfidan ochiq matnning birinchi 4 harfini ayiring: K = (C − P) mod 26.",
      "BGOL − BUGU = AMIR. Endi shu kalit bilan butun matnni deshifrlang."
    ],
    "solution": "K_i = C_i − P_i: BGOL − BUGU = **AMIR**. Bu kalit bilan deshifrlasak: **BUGUN KECHA SOAT ONDA KOPRIK YONIDA**. Saboq: krib (ma'lum ochiq matn bo'lagi) Vigenère'ni darhol buzadi — Enigma ham xuddi shunday yiqilgan.",
    "lab": {
      "tab": "classical",
      "sub": "vigenere"
    },
    "answerHash": "dc2c3c63a6b83ef33051bc570980a5d22dcc9df8b4c86c9d8652f9b0a2ac4e3b"
  },
  {
    "id": 9,
    "category": "Playfair",
    "difficulty": "O'rta",
    "points": 20,
    "tool": "Laboratoriya",
    "title": "Bigrammalar jadvali",
    "story": "Playfair kaliti: KRIPTOLAB. 5×5 jadvalni tuzing (I va J birlashtiriladi).",
    "data": "ZH ET BQ UZ YO DR LK",
    "task": "Xabarni deshifrlang.",
    "format": "Ochiq matn (bo'shliqsiz)",
    "hints": [
      "Jadval: K R I P T / O L A B C / D E F G H / M N Q S U / V W X Y Z.",
      "Deshifrlashda qoidalar teskari: bir qatorda — chapga, bir ustunda — yuqoriga, to'rtburchakda — ustunlar almashadi."
    ],
    "solution": "Juftma-juft deshifrlab **UCHRASHUVBEKOR** (UCHRASHUV BEKOR) olamiz.",
    "lab": {
      "tab": "classical",
      "sub": "playfair"
    },
    "answerHash": "eccef06c3f49407403408b6d5f0042152ced74ec4ee33fcbe8dcff9f44679172"
  },
  {
    "id": 10,
    "category": "Transpozitsiya",
    "difficulty": "Oson",
    "points": 15,
    "tool": "Qog'oz",
    "title": "Temir yo'l to'sig'i",
    "story": "Harflar o'zgarmagan, faqat tartibi aralashgan. Rail Fence, 3 ta rels.",
    "data": "HMGOAIUUTNDBSLNDJOAHA",
    "task": "Asl xabarni tiklang.",
    "format": "Ochiq matn (bo'shliqsiz)",
    "hints": [
      "21 harfli zigzagda 1-relsda 6 ta, 3-relsda 5 ta, qolgani 2-relsda.",
      "Shifrmatnni shu uzunlikdagi uch bo'lakka bo'ling va zigzag bo'ylab (1-2-3-2-1-…) o'qing."
    ],
    "solution": "Zigzag bo'ylab o'qisak: **HUJUMTONGDABOSHLANADI** (HUJUM TONGDA BOSHLANADI).",
    "lab": {
      "tab": "classical",
      "sub": "railfence"
    },
    "answerHash": "3d7c0d7c4ffd53a385fdd1ddb3cfdfe4525a92fd707d1b39850f35a06f07360c"
  },
  {
    "id": 11,
    "category": "Enigma",
    "difficulty": "O'rta",
    "points": 25,
    "tool": "Laboratoriya",
    "title": "Bletchley Park",
    "story": "Qo'lga tushgan kunlik kalit varag'i: rotorlar I-II-III, boshlang'ich holat K-L-B, kommutatsiya paneli: AQ EP.",
    "data": "VEGHFIUKQUHFS",
    "task": "Xabarni deshifrlang.",
    "format": "Ochiq matn (bo'shliqsiz)",
    "hints": [
      "Enigmada deshifrlash = shifrlash. Mashinani xuddi o'sha holatga qo'yib, shifrmatnni yozing.",
      "Laboratoriyada boshlang'ich holatni K, L, B ga, panelga \"AQ EP\" ni kiriting va shifrmatnni matn maydoniga yozing."
    ],
    "solution": "To'g'ri sozlamada shifrmatn **ENIGMABUZILDI** ga aylanadi. Bu reflektorning natijasi: bir xil holatda A→X bo'lsa, X→A.",
    "lab": {
      "tab": "classical",
      "sub": "enigma"
    },
    "answerHash": "6736f23e95ca61fbf3045d63799776277ee61fd5dd0258c7f9a4b00c392109f8"
  },
  {
    "id": 12,
    "category": "Matematika",
    "difficulty": "Oson",
    "points": 10,
    "tool": "Qog'oz",
    "title": "XOR mashqi",
    "story": "Ikki bayt: 0x5A va 0x3C.",
    "data": "0x5A ⊕ 0x3C = ?",
    "task": "Natijani hex ko'rinishida yozing.",
    "format": "Ikki hex belgi (masalan: 9F)",
    "hints": [
      "Ikkilikka o'tkazing: 0x5A = 0101 1010, 0x3C = 0011 1100.",
      "Bitlar har xil bo'lsa 1, bir xil bo'lsa 0."
    ],
    "solution": "0101 1010 ⊕ 0011 1100 = 0110 0110 = **0x66**.",
    "lab": {
      "tab": "tools",
      "sub": "converter"
    },
    "answerHash": "3ada92f28b4ceda38562ebf047c6ff05400d4c572352a1142eedfef67d21e662"
  },
  {
    "id": 13,
    "category": "Matematika",
    "difficulty": "Oson",
    "points": 15,
    "tool": "Qog'oz",
    "title": "Modulli teskari",
    "story": "Affin shifrida a = 11 tanlangan. Deshifrlash uchun uning teskarisi kerak.",
    "data": "11⁻¹ mod 26 = ?",
    "task": "11 · x ≡ 1 (mod 26) bo'ladigan x ni toping (0 < x < 26).",
    "format": "Son",
    "hints": [
      "Kengaytirilgan Evklid: 26 = 2·11 + 4, 11 = 2·4 + 3, 4 = 1·3 + 1.",
      "Orqaga qayting: 1 = 4 − 3 = … ; javobni 11 ga ko'paytirib tekshiring."
    ],
    "solution": "1 = 3·26 − 7·11, demak 11⁻¹ ≡ −7 ≡ **19** (mod 26). Tekshiruv: 11 · 19 = 209 = 8·26 + 1 ✓.",
    "answerHash": "9400f1b21cb527d7fa3d3eabba93557a18ebe7a2ca4e471cfe5e4c5b4ca7f767"
  },
  {
    "id": 14,
    "category": "Matematika",
    "difficulty": "Oson",
    "points": 10,
    "tool": "Qog'oz",
    "title": "Evklid algoritmi",
    "story": "Miloddan avvalgi 300-yilgi algoritm bugun RSA kalitlarini yaratishda ishlatiladi.",
    "data": "EKUB(1071, 462) = ?",
    "task": "Eng katta umumiy bo'luvchini toping.",
    "format": "Son",
    "hints": [
      "EKUB(a, b) = EKUB(b, a mod b).",
      "1071 = 2·462 + 147. Endi EKUB(462, 147)."
    ],
    "solution": "1071 = 2·462 + 147; 462 = 3·147 + 21; 147 = 7·21 + 0 → EKUB = **21**.",
    "answerHash": "6f4b6612125fb3a0daecd2799dfd6c9c299424fd920f9b308110a2c1fbd8f443"
  },
  {
    "id": 15,
    "category": "Matematika",
    "difficulty": "O'rta",
    "points": 20,
    "tool": "Qog'oz",
    "title": "Ferma yordam beradi",
    "story": "3²⁰⁰ — 96 xonali son. Lekin uning 13 ga bo'lgandagi qoldig'ini qo'lda topish mumkin.",
    "data": "3^200 mod 13 = ?",
    "task": "Qoldiqni toping.",
    "format": "Son (0..12)",
    "hints": [
      "13 tub, demak Fermaning kichik teoremasi: 3¹² ≡ 1 (mod 13).",
      "200 = 16·12 + 8, shuning uchun 3²⁰⁰ ≡ 3⁸ (mod 13)."
    ],
    "solution": "3²⁰⁰ = (3¹²)¹⁶ · 3⁸ ≡ 3⁸ (mod 13). 3² = 9, 3⁴ = 81 ≡ 3, 3⁸ ≡ 3² = 9. Javob: **9**.",
    "answerHash": "19581e27de7ced00ff1ce50b2047e7a567c76b1cbaebabe5ef03f7c3017bb5b7"
  },
  {
    "id": 16,
    "category": "AES",
    "difficulty": "Oson",
    "points": 10,
    "tool": "Laboratoriya",
    "title": "S-Box jadvali",
    "story": "AES ning SubBytes qadami har bir baytni S-Box jadvalidan almashtiradi.",
    "data": "S-Box[0x53] = ?",
    "task": "Natijani hex ko'rinishida yozing.",
    "format": "Ikki hex belgi",
    "hints": [
      "Birinchi hex raqam — qator (5), ikkinchisi — ustun (3).",
      "FIPS-197 standartidagi misol ham aynan shu bayt haqida."
    ],
    "solution": "S-Box jadvalining 5-qatori, 3-ustunida **ED** turadi.",
    "lab": {
      "tab": "modern",
      "sub": "aes"
    },
    "answerHash": "4ef203daf77cede7ee8bed0027c39a3edd824d4568ce007df04c4dc33ef02537"
  },
  {
    "id": 17,
    "category": "AES",
    "difficulty": "O'rta",
    "points": 20,
    "tool": "Laboratoriya",
    "title": "Rasmiy test vektori",
    "story": "Har bir AES implementatsiyasi FIPS-197 standartidagi test vektori bilan tekshiriladi.",
    "data": "Kalit:      000102030405060708090a0b0c0d0e0f\nOchiq blok: 00112233445566778899aabbccddeeff",
    "task": "AES-128 bilan shifrlangan blokni (32 hex belgi) toping.",
    "format": "32 ta hex belgi",
    "hints": [
      "AES laboratoriyasida \"Hex\" rejimini tanlang va qiymatlarni kiriting.",
      "10-raunddan keyingi holat — shifrmatn. Python: AES.new(key, AES.MODE_ECB).encrypt(pt)."
    ],
    "solution": "10 raunddan so'ng: **69c4e0d86a7b0430d8cdb78070b4c55a** — FIPS-197 C.1 ilovasidagi natija bilan aynan bir xil.",
    "lab": {
      "tab": "modern",
      "sub": "aes"
    },
    "answerHash": "f630696849d813ea8dd1c6e7921a559ad049c87ab73a6d5cb74c095d618cacfa"
  },
  {
    "id": 18,
    "category": "Padding",
    "difficulty": "Oson",
    "points": 15,
    "tool": "Qog'oz",
    "title": "PKCS#7 to'ldirish",
    "story": "AES 16 baytli bloklar bilan ishlaydi. 10 baytli xabarni to'liq blokka yetkazish kerak.",
    "data": "Xabar: 10 bayt. Blok: 16 bayt. PKCS#7 qoidasi: N bayt yetishmasa, N ta qiymati N bo'lgan bayt qo'shiladi.",
    "task": "Qo'shiladigan baytlarni hex ko'rinishida yozing.",
    "format": "Hex baytlar ketma-ket (masalan: 0303 03)",
    "hints": [
      "16 − 10 = 6 bayt yetishmaydi."
    ],
    "solution": "6 bayt yetishmaydi, shuning uchun qiymati 0x06 bo'lgan 6 ta bayt qo'shiladi: **06 06 06 06 06 06**. Xabar aynan 16 bayt bo'lsa ham to'ldirish qo'shiladi — 16 ta 0x10.",
    "answerHash": "51a0ffb6a32b46e767c8f957c82ab9fe79996e4b494931d44e7db05a15ab2f02"
  },
  {
    "id": 19,
    "category": "Rejimlar",
    "difficulty": "O'rta",
    "points": 20,
    "tool": "Qog'oz",
    "title": "ECB ni toping",
    "story": "To'rtta shifrmatn ushlandi. Ulardan bittasi ECB rejimida, qolganlari CBC da shifrlangan. Har qator — 16 baytli blok.",
    "data": "#1\nacfb4a35dee745a473d2d69370351b85\n05fccd6e9ba98aef5c885fa5e9bd5b00\nfce8def6bd0511ccb8089730b2e95862\n8bb8f7cf4055e9644f8bb536cb76f7b1\n\n#2\n9a6104d7bf43e975eeeb961c76e3dcc7\ncb3053f48109998b7db00089ab28a0de\n4370d7ae2b507514626cdb607a858d68\nbc7b32c0ff5937a6e35c10b229c7b1c4\n\n#3\nd38c46a1babf40f7b8d57b78c8296e9d\nd38c46a1babf40f7b8d57b78c8296e9d\n9a50976095f0fa59da3bfcae0d680f3c\nd38c46a1babf40f7b8d57b78c8296e9d\n\n#4\n48b03a85d4e5e01f99fb81d9458b78b2\n2cbb1bbdc542d33c90436a13318f172b\ncaba9b56293bca8ed3369dc445afbfff\n86eb9d261275455773b7e0a6f5640a45",
    "task": "Qaysi shifrmatn ECB rejimida shifrlangan? Raqamini yozing.",
    "format": "Son (1–4)",
    "hints": [
      "ECB da bir xil ochiq bloklar bir xil shifr bloklarini beradi.",
      "Takrorlanuvchi qatorni qidiring."
    ],
    "solution": "#3 da bitta blok uch marta takrorlanadi — bu ECB belgisi (bir xil ochiq blok → bir xil shifr blok). CBC da IV va zanjirlash tufayli takrorlar yo'q. Javob: **3**.",
    "lab": {
      "tab": "modern",
      "sub": "modes"
    },
    "answerHash": "4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce"
  },
  {
    "id": 20,
    "category": "XOR",
    "difficulty": "Qiyin",
    "points": 35,
    "tool": "Skript",
    "title": "Ikki marta ishlatilgan bloknot",
    "story": "Dasturchi bir martalik bloknot kalitini ikki xabar uchun ishlatib yubordi. Birinchi xabar ma'lum: \"HISOBGA 500 DOLLAR\".",
    "data": "C1 = 02393356fecdbba91c7c3468e5c6a628ef57\nC2 = 1a313256f0b0dad8661e4519e0c5ba2bff32",
    "task": "Ikkinchi xabarni toping.",
    "format": "Ochiq matn",
    "hints": [
      "C1 ⊕ C2 = P1 ⊕ P2 — kalit yo'qoladi.",
      "P2 = C1 ⊕ C2 ⊕ P1. Python: bytes(a ^ b ^ c for a, b, c in zip(C1, C2, P1))."
    ],
    "solution": "Kalit qayta ishlatilgani uchun C1 ⊕ C2 ⊕ P1 = P2 = **PAROL: QORAQALPOQ7**. Bir martalik bloknot faqat kalit HECH QACHON takrorlanmasa xavfsiz.",
    "answerHash": "c234b69bd197d8552c6ef26b5f72ab6f872c953565cf45acb65686cbc9cfc609"
  },
  {
    "id": 21,
    "category": "XOR",
    "difficulty": "O'rta",
    "points": 25,
    "tool": "Skript",
    "title": "Bir baytli XOR",
    "story": "Matn bitta bayt bilan XOR qilingan. 256 ta variant bor — kompyuter uchun bir zumda.",
    "data": "614b46435e0a4c4b5b4b5e0a4843580a484b535e0a4f4e43",
    "task": "Ochiq matnni toping.",
    "format": "Ochiq matn",
    "hints": [
      "Barcha 0..255 kalitlarni sinab, natijasi o'qiladigan matnga aylanganini tanlang.",
      "Python: for k in range(256): print(k, bytes(b ^ k for b in bytes.fromhex(ct)))"
    ],
    "solution": "Kalit 0x2a (42): **Kalit faqat bir bayt edi**. 8 bitli kalit maydoni — 256 urinish, bu himoya emas.",
    "lab": {
      "tab": "tools",
      "sub": "converter"
    },
    "answerHash": "27f89dc5795f7a0e919e32f9b7c0714e3a1ffbe8b7082bfc2ef20586386a7c27"
  },
  {
    "id": 22,
    "category": "Kodlash",
    "difficulty": "Oson",
    "points": 10,
    "tool": "Laboratoriya",
    "title": "Base64 qatlamlari",
    "story": "\"Maxfiy\" fayl Base64 bilan ikki marta \"himoyalangan\".",
    "data": "UzA5RVRFRlRTQ0JUU0VsR1VreEJVMGdnUlUxQlV3PT0=",
    "task": "Asl matnni toping.",
    "format": "Ochiq matn",
    "hints": [
      "Base64 — kodlash, kalit kerak emas.",
      "Ikki marta dekodlang: Python base64.b64decode(...) yoki CyberChef 'From Base64'."
    ],
    "solution": "1-dekodlash: S09ETEFTSCBTSElGUkxBU0ggRU1BUw== → 2-dekodlash: **KODLASH SHIFRLASH EMAS**. Base64 hech qanday maxfiylik bermaydi.",
    "lab": {
      "tab": "tools",
      "sub": "converter"
    },
    "answerHash": "32372da6ca632869696e5f3b61ea9da3bdbd66c9767c6092d65d9b4d313a0880"
  },
  {
    "id": 23,
    "category": "Xesh",
    "difficulty": "Oson",
    "points": 10,
    "tool": "Laboratoriya",
    "title": "Raqamli barmoq izi",
    "story": "Fayl yaxlitligini tekshirish uchun uning SHA-256 xeshi e'lon qilinadi.",
    "data": "SHA-256(\"kriptolab\")",
    "task": "Xeshning dastlabki 8 ta hex belgisini yozing (kichik harflar bilan).",
    "format": "8 hex belgi",
    "hints": [
      "Xesh va imzo → SHA-256 laboratoriyasiga \"kriptolab\" yozing.",
      "Python: hashlib.sha256(b'kriptolab').hexdigest()[:8]"
    ],
    "solution": "SHA-256(\"kriptolab\") = c40aae053411a74c99fcb564782a385963f10d1135f171110d8fbceec16a9785. Javob: **c40aae05**.",
    "lab": {
      "tab": "hashing",
      "sub": "avalanche"
    },
    "answerHash": "66aba1dfe7b3583dcf8925b535c0b34fe50a48d8ddb70923315628cb5ebbf6a6"
  },
  {
    "id": 24,
    "category": "Xesh",
    "difficulty": "O'rta",
    "points": 25,
    "tool": "Skript",
    "title": "Sizib chiqqan PIN-kod",
    "story": "Bazadan foydalanuvchining 4 xonali PIN-kodi xeshi sizib chiqdi. Tuz (salt) ishlatilmagan.",
    "data": "SHA-256(PIN) = e25f201f9014599e00073db598a2603a9c05766965336d9b9c68c3d4081ee9a3",
    "task": "PIN-kodni toping.",
    "format": "4 ta raqam",
    "hints": [
      "Faqat 10 000 ta variant bor: 0000 dan 9999 gacha.",
      "Python: for i in range(10000): p = f'{i:04d}'; if sha256(p.encode()).hexdigest() == h: print(p)"
    ],
    "solution": "To'liq qidiruv bir soniyadan kam vaqtda **7391** ni topadi. Shuning uchun parollar Argon2id kabi sekin funksiya va tuz bilan saqlanadi.",
    "answerHash": "e25f201f9014599e00073db598a2603a9c05766965336d9b9c68c3d4081ee9a3"
  },
  {
    "id": 25,
    "category": "HMAC",
    "difficulty": "O'rta",
    "points": 20,
    "tool": "Skript",
    "title": "Xabarni tasdiqlash kodi",
    "story": "Bank serveri har bir so'rovga HMAC-SHA256 teg qo'shadi.",
    "data": "Kalit: maxfiy\nXabar: summa=1000",
    "task": "HMAC-SHA256 tegining dastlabki 8 hex belgisini yozing.",
    "format": "8 hex belgi",
    "hints": [
      "Python: hmac.new(b'maxfiy', b'summa=1000', hashlib.sha256).hexdigest()[:8]",
      "Node.js: crypto.createHmac(\"sha256\", \"maxfiy\").update(\"summa=1000\").digest(\"hex\")"
    ],
    "solution": "HMAC-SHA256 = 9bda740fa60dbc171461d0e3999174e4786c9d0d4c621f2339a2fa714136657a. Javob: **9bda740f**. Kalitni bilmagan hujumchi \"summa=9000\" uchun to'g'ri teg yasay olmaydi.",
    "answerHash": "043c36cba41b7cffb1907a395064b77f7258807b9f7f7a6fcfc6d9a1018df41f"
  },
  {
    "id": 26,
    "category": "RSA",
    "difficulty": "O'rta",
    "points": 20,
    "tool": "Laboratoriya",
    "title": "Darslik RSA",
    "story": "Ochiq kalit: n = 3233, e = 17. Sizga maxfiy kalit ham ma'lum: p = 61, q = 53.",
    "data": "c = 1306",
    "task": "Ochiq xabar m ni (son) toping.",
    "format": "Son",
    "hints": [
      "φ(n) = (61 − 1)(53 − 1) = 3120; d = 17⁻¹ mod 3120.",
      "d = 2753. m = c^d mod n — Python: pow(1306, 2753, 3233)."
    ],
    "solution": "d = 2753, m = 1306^2753 mod 3233 = **1337**. Tekshiruv: 1337^17 mod 3233 = 1306 ✓.",
    "lab": {
      "tab": "asymmetric",
      "sub": "rsa"
    },
    "answerHash": "5db1fee4b5703808c48078a76768b155b421b210c0761cd6a5d223f4d99f1eaa"
  },
  {
    "id": 27,
    "category": "RSA",
    "difficulty": "O'rta",
    "points": 25,
    "tool": "Qog'oz",
    "title": "Kichik modulni faktorlash",
    "story": "Kimdir RSA uchun juda kichik tub sonlar tanladi. Faqat ochiq kalit ma'lum.",
    "data": "n = 2773, e = 17\nc = 948",
    "task": "Xabar m ni toping.",
    "format": "Son",
    "hints": [
      "√2773 ≈ 52. Shu songacha tub sonlarga bo'lib ko'ring.",
      "2773 = 47 · 59. Endi φ(n) va d ni hisoblang."
    ],
    "solution": "2773 = 47·59, φ = 2668, d = 157, m = 948^157 mod 2773 = **920**. Haqiqiy RSA'da n kamida 2048 bit — uni faktorlash amalda imkonsiz.",
    "lab": {
      "tab": "asymmetric",
      "sub": "rsa"
    },
    "answerHash": "728bf33aab1d32d4dca8fcc6a020d8baeb6b9910104541aa68c2d408154734fc"
  },
  {
    "id": 28,
    "category": "Diffie-Hellman",
    "difficulty": "O'rta",
    "points": 20,
    "tool": "Qog'oz",
    "title": "Momo tinglayapti",
    "story": "Momo ochiq kanaldagi hamma narsani yozib oldi. Sonlar kichik — diskret logarifm oson.",
    "data": "p = 23, g = 5\nAlisa → Bob: A = 8\nBob → Alisa: B = 19",
    "task": "Alisa va Bobning umumiy maxfiy kalitini toping.",
    "format": "Son",
    "hints": [
      "5^a mod 23 = 8 bo'ladigan a ni toping (a = 1, 2, 3, … deb sinang).",
      "a = 6. Endi K = B^a mod p = 19^6 mod 23."
    ],
    "solution": "5⁶ mod 23 = 8, demak a = 6. K = 19⁶ mod 23 = **2** (Bob tomonda: 8¹⁵ mod 23 = 2 ✓). 2048 bitli p da a ni topish amalda imkonsiz.",
    "lab": {
      "tab": "asymmetric",
      "sub": "dh"
    },
    "answerHash": "d4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35"
  },
  {
    "id": 29,
    "category": "RSA",
    "difficulty": "Qiyin",
    "points": 35,
    "tool": "Skript",
    "title": "e = 3 va to'ldirishsiz xabar",
    "story": "Server RSA bilan e = 3 va OAEP to'ldirishsiz qisqa xabar yubordi. n juda katta, uni faktorlay olmaysiz.",
    "data": "n = 236081424866152442504118157656258728099\ne = 3\nc = 162615590279272109512",
    "task": "Xabarni toping. Son baytlarga (big-endian) aylantirilsa, ASCII matn chiqadi.",
    "format": "Matn (3 harf)",
    "hints": [
      "Agar m³ < n bo'lsa, modul umuman ishlamaydi: c = m³ (oddiy butun son).",
      "Butun sonli kub ildiz oling. Python: gmpy2.iroot(c, 3) yoki ikkilik qidiruv; keyin m.to_bytes(3, 'big')."
    ],
    "solution": "m³ < n bo'lgani uchun c = m³. ∛c = 5458258 = 0x534952 → **SIR**. Shuning uchun RSA doim OAEP bilan ishlatiladi.",
    "answerHash": "d0792d4515205ad834215138d68713cc51ec71b79ef2175cf0108f30f4d0c08c"
  },
  {
    "id": 30,
    "category": "RSA",
    "difficulty": "Qiyin",
    "points": 40,
    "tool": "Skript",
    "title": "Umumiy modul hujumi",
    "story": "Bitta xabar bir xil n bilan, lekin ikki xil ochiq eksponent bilan shifrlangan. Maxfiy kalit kerak emas!",
    "data": "n = 3233\ne1 = 7, c1 = 172\ne2 = 11, c2 = 2429",
    "task": "Xabar m ni toping.",
    "format": "Son",
    "hints": [
      "EKUB(e1, e2) = 1, demak e1·s1 + e2·s2 = 1 bo'ladigan s1, s2 mavjud (kengaytirilgan Evklid).",
      "s1 = -3, s2 = 2. m = c1^s1 · c2^s2 mod n (manfiy daraja → avval teskari element). Python 3.8+: pow(c, -k, n)."
    ],
    "solution": "7·(-3) + 11·(2) = 1. m = c1^(-3) · c2^(2) mod 3233 = **2024**. Saboq: bir xil modulni turli foydalanuvchilarga bermang.",
    "answerHash": "6557739a67283a8de383fc5c0997fbec7c5721a46f28f3235fc9607598d9016b"
  },
  {
    "id": 31,
    "category": "ECC",
    "difficulty": "O'rta",
    "points": 25,
    "tool": "Laboratoriya",
    "title": "Kichik egri chiziqda ECDLP",
    "story": "Egri chiziq: y² ≡ x³ + 2x + 2 (mod 17), boshlang'ich nuqta G = (5, 1). Ochiq kalit Q = k·G.",
    "data": "Q = (16, 4)",
    "task": "Maxfiy kalit k ni toping (1 ≤ k < 19).",
    "format": "Son",
    "hints": [
      "G, 2G, 3G, … ni ketma-ket hisoblang, Q ga yetguncha.",
      "ECC laboratoriyasining \"Chekli maydon\" bo'limida barcha karralilar jadvali bor."
    ],
    "solution": "13·G = (16, 4), javob **13**. 19 ta nuqtada bu oson; 2²⁵⁶ ta nuqtali egri chiziqda esa imkonsiz.",
    "lab": {
      "tab": "asymmetric",
      "sub": "ecc"
    },
    "answerHash": "3fdba35f04dc8c462986c992bcf875546257113072a909c162f7e470e581e278"
  },
  {
    "id": 32,
    "category": "Imzo",
    "difficulty": "O'rta",
    "points": 20,
    "tool": "Laboratoriya",
    "title": "Qaysi imzo haqiqiy?",
    "story": "Alisaning ochiq kaliti: e = 17, n = 3233. Hujjat xeshi h = 1234. Uchta imzo keldi, faqat bittasini Alisa qo'ygan.",
    "data": "#1: s = 1519\n#2: s = 1512\n#3: s = 1303",
    "task": "Haqiqiy imzo raqamini yozing.",
    "format": "Son (1–3)",
    "hints": [
      "Tekshirish uchun faqat OCHIQ kalit kerak: s^e mod n = h bo'lishi kerak.",
      "Python: [pow(s, 17, 3233) for s in (...)]"
    ],
    "solution": "1512^17 mod 3233 = 1234 = h, qolganlari mos kelmaydi. Javob: **2**.",
    "lab": {
      "tab": "hashing",
      "sub": "signature"
    },
    "answerHash": "d4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35"
  }
];
