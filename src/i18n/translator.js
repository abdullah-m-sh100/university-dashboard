import { arNames, arTerms } from "./data/ar";
import { frTerms } from "./data/fr";
import { languages } from "./languages";
import ar from "./messages/ar";
import en from "./messages/en";
import fr from "./messages/fr";

const messages = { en, fr, ar };
const terms = { en: {}, fr: frTerms, ar: arTerms };

const createTranslator = ({ code, locale, dir }) => {
  const plural = new Intl.PluralRules(locale);
  const collator = new Intl.Collator(locale, { numeric: true });
  const date = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const month = new Intl.DateTimeFormat(locale, { month: "short" });

  const formatNumber = (value, options) => value.toLocaleString(locale, options);

  // Messages with plural forms are objects, chosen by the "count" value
  const t = (key, values = {}) => {
    const message = messages[code][key] ?? en[key] ?? key;
    const text =
      typeof message === "string"
        ? message
        : (message[plural.select(values.count)] ?? message.other);
    return text.replace(/\{(\w+)\}/g, (_, name) => {
      const value = values[name];
      return typeof value === "number" ? formatNumber(value) : value;
    });
  };

  const translateTerm = (text) => terms[code][text] ?? text;

  const translateName = (name) => {
    if (code === "fr") return name.replace("Dr. ", "Dr ");
    if (code !== "ar") return name;
    return arNames[name] ?? name.split(" ").map((part) => arNames[part] ?? part).join(" ");
  };

  return {
    language: code,
    dir,
    t,
    // Values that live in the sample data: departments, courses, file types
    translateTerm,
    translateName,
    // "Room 204": only the first word is translated
    translateRoom: (room) => {
      const [kind, number] = room.split(" ");
      return `${translateTerm(kind)} ${number}`;
    },
    compare: collator.compare,
    formatNumber,
    formatPercent: (ratio, digits = 1, options) =>
      formatNumber(ratio, {
        style: "percent",
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
        ...options,
      }),
    formatDate: (timestamp) => date.format(timestamp),
    formatMonth: (index) => month.format(new Date(2026, index, 1)),
    formatSize: (kb) =>
      kb < 1000
        ? formatNumber(kb, { style: "unit", unit: "kilobyte" })
        : formatNumber(kb / 1000, {
            style: "unit",
            unit: "megabyte",
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          }),
  };
};

export const translators = Object.fromEntries(
  languages.map((language) => [language.code, createTranslator(language)]),
);
