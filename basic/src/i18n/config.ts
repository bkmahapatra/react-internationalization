import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import enTranslations from "./locales/en/translation.json";
import frTranslations from "./locales/fr/translation.json";

console.log(enTranslations);

i18next.use(initReactI18next).init({
  lng: "en",
  fallbackLng: "en",
  resources: {
    en: {
      translation: enTranslations,
    },
    fr: {
      translation: frTranslations,
    },
  },
  interpolation: {
    escapeValue: false,
  },
  debug: true,
});

export default i18next;
