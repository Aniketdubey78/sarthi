import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation files import karein
import enTranslation from './src/locales/en/translation.json';
import hiTranslation from './src/locales/hi/translation.json';

const resources = {
  en: { translation: enTranslation },
  hi: { translation: hiTranslation }
};

i18n
  .use(LanguageDetector) // Browser language detect karne ke liye
  .use(initReactI18next) // react-i18next ko i18n pass karne ke liye
  .init({
    resources,
    fallbackLng: 'en', // AGAR user ki language nahi milti toh English dikhao
    debug: false,
    interpolation: {
      escapeValue: false // React already xss se protect karta hai
    },
    detection: {
      order: ['localStorage', 'cookie', 'htmlTag', 'navigator'],
      caches: ['localStorage'] // User ki choice local storage mein save hogi
    }
  });

export default i18n;
