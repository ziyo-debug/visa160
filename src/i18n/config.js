import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en/common.json';
import uz from '../locales/uz/common.json';
import ru from '../locales/ru/common.json';

const supportedLanguages = ['en', 'uz', 'ru'];
const storedLanguage = localStorage.getItem('language');
const savedLanguage = supportedLanguages.includes(storedLanguage) ? storedLanguage : 'en';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    uz: { translation: uz },
    ru: { translation: ru },
  },
  lng: savedLanguage,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
