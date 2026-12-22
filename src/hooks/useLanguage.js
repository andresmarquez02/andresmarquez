import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { detectLanguage, storeLanguage, SUPPORTED_LANGS } from "../config/language";

const LANGUAGE_LABELS = {
  en: "english",
  es: "spanish",
};

export function useLanguage() {
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState(detectLanguage);

  useEffect(() => {
    if (i18n.language !== language) i18n.changeLanguage(language);
    document.documentElement.lang = language; // screen readers pick the right voice
  }, [language, i18n]);

  const changeLanguage = (next) => {
    if (!SUPPORTED_LANGS.includes(next)) return;
    storeLanguage(next); // only an explicit choice is saved, never the detected language
    setLanguage(next);
  };

  return {
    language,
    changeLanguage,
    supported: SUPPORTED_LANGS,
    labels: LANGUAGE_LABELS,
  };
}
