import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import uz from '@/locales/uz/translation';
import ru from '@/locales/ru/translation';
import en from '@/locales/en/translation';
import { storage } from '@/utils/storage';

const saved = storage.get('language', 'uz');

i18n.use(initReactI18next).init({
  resources: {
    uz: { translation: uz },
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: saved,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

i18n.on('languageChanged', (lng) => storage.set('language', lng));

export default i18n;
