export const SUPPORTED_LANGS = ["en", "es"];

const STORAGE_KEY = "lang";
const DEFAULT_LANG = "en";

const readStored = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage can be blocked
  }
};

export const storeLanguage = (lang) => {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* the choice still applies to this visit */
  }
};

// The visitor's saved choice wins; otherwise the first browser language we support.
export const detectLanguage = () => {
  const preferred = [readStored(), ...(navigator.languages ?? [navigator.language])];
  return (
    preferred
      .map((tag) => tag?.toLowerCase().split("-")[0])
      .find((lang) => SUPPORTED_LANGS.includes(lang)) ?? DEFAULT_LANG
  );
};
