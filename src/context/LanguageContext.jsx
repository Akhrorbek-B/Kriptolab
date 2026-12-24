import React from 'react';
import { translations } from '../utils/translations';
import { LanguageContext } from './languageStore';

/**
 * Interfeys matnlari. Kurs va laboratoriyalar o'zbek tilida yozilgan, shuning uchun
 * sayt bitta tilda ishlaydi (yarim tarjima qilingan sahifa o'quvchini chalg'itadi).
 * Yangi til qo'shish uchun avval kurs matnini (courseData.js) tarjima qilish kerak.
 */
const t = (key) => translations.uz[key] ?? key;
const value = { language: 'uz', t };

export function LanguageProvider({ children }) {
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
