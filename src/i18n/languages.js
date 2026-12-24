// Arabic keeps Western digits, so IDs, times and totals match across the page
export const languages = [
  { code: "en", name: "English", short: "En", locale: "en-GB", dir: "ltr" },
  { code: "fr", name: "Français", short: "Fr", locale: "fr-FR", dir: "ltr" },
  { code: "ar", name: "العربية", short: "ع", locale: "ar-u-nu-latn", dir: "rtl" },
];

const KEY = "university-dashboard:language";
const isSupported = (code) => languages.some((language) => language.code === code);

// The visitor's own choice first, then the browser's language, then English
export const getInitialLanguage = () => {
  const saved = localStorage.getItem(KEY);
  if (isSupported(saved)) return saved;
  const browser = navigator.language.slice(0, 2).toLowerCase();
  return isSupported(browser) ? browser : "en";
};

export const saveLanguage = (code) => localStorage.setItem(KEY, code);
