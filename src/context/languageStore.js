import { createContext, useContext } from 'react';

export const LanguageContext = createContext({ language: 'uz', t: (k) => k });
export const useLanguage = () => useContext(LanguageContext);
