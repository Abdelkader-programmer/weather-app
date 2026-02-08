import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const savedLanguage = localStorage.getItem('language') || 'ar';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          egypt: "Egypt",
          max: "Max",
          min: "Min"
        }
      },
      ar: {
        translation: {
          egypt: "مصر",
          max: "الأعلى",
          min: "الأدنى"
        }
      }
    },
    lng: savedLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    }
  });

export default i18n;