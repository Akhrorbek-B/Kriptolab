"""
CTF topshiriqlari (AVTOMATIK GENERATSIYA: scripts/build-ctf.mjs).
Frontend javoblarni o'zi tekshiradi; bu fayl ixtiyoriy backend uchun.
"""

from __future__ import annotations

import re

CTF_CHALLENGES: list[dict] = [
    {
        "id": 1,
        "category": "Sezar",
        "difficulty": "Oson",
        "points": 10,
        "title": "Birinchi qadam",
        "flag": "KRIPTOGRAFIYA QIZIQARLI"
    },
    {
        "id": 2,
        "category": "Sezar",
        "difficulty": "Oson",
        "points": 10,
        "title": "Forumdagi sir",
        "flag": "SPOYLER YASHIRILGAN"
    },
    {
        "id": 3,
        "category": "Sezar",
        "difficulty": "Oson",
        "points": 15,
        "title": "Kalitsiz buzish",
        "flag": "BILIM KUCHDIR"
    },
    {
        "id": 4,
        "category": "Atbash",
        "difficulty": "Oson",
        "points": 10,
        "title": "Oyna alfavit",
        "flag": "OYNADAGI AKS"
    },
    {
        "id": 5,
        "category": "Affin",
        "difficulty": "Oson",
        "points": 15,
        "title": "Affin: shifrlash",
        "flag": "UILAQ"
    },
    {
        "id": 6,
        "category": "Affin",
        "difficulty": "O'rta",
        "points": 20,
        "title": "Affin: teskari element",
        "flag": "XAVFSIZLIK"
    },
    {
        "id": 7,
        "category": "Vigenère",
        "difficulty": "Oson",
        "points": 15,
        "title": "Kalit so'z bilan",
        "flag": "TOSHKENT BAHORDA GOZAL"
    },
    {
        "id": 8,
        "category": "Vigenère",
        "difficulty": "O'rta",
        "points": 25,
        "title": "Ma'lum ochiq matn hujumi",
        "flag": "BUGUN KECHA SOAT ONDA KOPRIK YONIDA"
    },
    {
        "id": 9,
        "category": "Playfair",
        "difficulty": "O'rta",
        "points": 20,
        "title": "Bigrammalar jadvali",
        "flag": "UCHRASHUVBEKOR"
    },
    {
        "id": 10,
        "category": "Transpozitsiya",
        "difficulty": "Oson",
        "points": 15,
        "title": "Temir yo'l to'sig'i",
        "flag": "HUJUMTONGDABOSHLANADI"
    },
    {
        "id": 11,
        "category": "Enigma",
        "difficulty": "O'rta",
        "points": 25,
        "title": "Bletchley Park",
        "flag": "ENIGMABUZILDI"
    },
    {
        "id": 12,
        "category": "Matematika",
        "difficulty": "Oson",
        "points": 10,
        "title": "XOR mashqi",
        "flag": "66"
    },
    {
        "id": 13,
        "category": "Matematika",
        "difficulty": "Oson",
        "points": 15,
        "title": "Modulli teskari",
        "flag": "19"
    },
    {
        "id": 14,
        "category": "Matematika",
        "difficulty": "Oson",
        "points": 10,
        "title": "Evklid algoritmi",
        "flag": "21"
    },
    {
        "id": 15,
        "category": "Matematika",
        "difficulty": "O'rta",
        "points": 20,
        "title": "Ferma yordam beradi",
        "flag": "9"
    },
    {
        "id": 16,
        "category": "AES",
        "difficulty": "Oson",
        "points": 10,
        "title": "S-Box jadvali",
        "flag": "ED"
    },
    {
        "id": 17,
        "category": "AES",
        "difficulty": "O'rta",
        "points": 20,
        "title": "Rasmiy test vektori",
        "flag": "69c4e0d86a7b0430d8cdb78070b4c55a"
    },
    {
        "id": 18,
        "category": "Padding",
        "difficulty": "Oson",
        "points": 15,
        "title": "PKCS#7 to'ldirish",
        "flag": "060606060606"
    },
    {
        "id": 19,
        "category": "Rejimlar",
        "difficulty": "O'rta",
        "points": 20,
        "title": "ECB ni toping",
        "flag": "3"
    },
    {
        "id": 20,
        "category": "XOR",
        "difficulty": "Qiyin",
        "points": 35,
        "title": "Ikki marta ishlatilgan bloknot",
        "flag": "PAROL: QORAQALPOQ7"
    },
    {
        "id": 21,
        "category": "XOR",
        "difficulty": "O'rta",
        "points": 25,
        "title": "Bir baytli XOR",
        "flag": "Kalit faqat bir bayt edi"
    },
    {
        "id": 22,
        "category": "Kodlash",
        "difficulty": "Oson",
        "points": 10,
        "title": "Base64 qatlamlari",
        "flag": "KODLASH SHIFRLASH EMAS"
    },
    {
        "id": 23,
        "category": "Xesh",
        "difficulty": "Oson",
        "points": 10,
        "title": "Raqamli barmoq izi",
        "flag": "c40aae05"
    },
    {
        "id": 24,
        "category": "Xesh",
        "difficulty": "O'rta",
        "points": 25,
        "title": "Sizib chiqqan PIN-kod",
        "flag": "7391"
    },
    {
        "id": 25,
        "category": "HMAC",
        "difficulty": "O'rta",
        "points": 20,
        "title": "Xabarni tasdiqlash kodi",
        "flag": "9bda740f"
    },
    {
        "id": 26,
        "category": "RSA",
        "difficulty": "O'rta",
        "points": 20,
        "title": "Darslik RSA",
        "flag": "1337"
    },
    {
        "id": 27,
        "category": "RSA",
        "difficulty": "O'rta",
        "points": 25,
        "title": "Kichik modulni faktorlash",
        "flag": "920"
    },
    {
        "id": 28,
        "category": "Diffie-Hellman",
        "difficulty": "O'rta",
        "points": 20,
        "title": "Momo tinglayapti",
        "flag": "2"
    },
    {
        "id": 29,
        "category": "RSA",
        "difficulty": "Qiyin",
        "points": 35,
        "title": "e = 3 va to'ldirishsiz xabar",
        "flag": "SIR"
    },
    {
        "id": 30,
        "category": "RSA",
        "difficulty": "Qiyin",
        "points": 40,
        "title": "Umumiy modul hujumi",
        "flag": "2024"
    },
    {
        "id": 31,
        "category": "ECC",
        "difficulty": "O'rta",
        "points": 25,
        "title": "Kichik egri chiziqda ECDLP",
        "flag": "13"
    },
    {
        "id": 32,
        "category": "Imzo",
        "difficulty": "O'rta",
        "points": 20,
        "title": "Qaysi imzo haqiqiy?",
        "flag": "2"
    }
]


def normalize_flag(value: str) -> str:
    """Frontend'dagi normalizeFlag bilan bir xil: KRIPTOLAB{...} qobig'i, bo'shliq va registr hisobga olinmaydi."""
    v = value.strip().upper()
    m = re.fullmatch(r"[A-Z0-9_]*\{(.*)\}", v)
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
