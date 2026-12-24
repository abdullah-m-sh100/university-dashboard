import { useLayoutEffect, useMemo, useState } from "react";
import { getInitialLanguage, saveLanguage } from "./languages";
import { translators } from "./translator";
import { LanguageContext } from "./useLanguage";

export default function LanguageProvider({ children }) {
  const [code, setCode] = useState(getInitialLanguage);

  const value = useMemo(
    () => ({
      ...translators[code],
      setLanguage: (next) => {
        saveLanguage(next);
        setCode(next);
      },
    }),
    [code],
  );

  // Before the first paint, so the page never flashes in the wrong direction
  useLayoutEffect(() => {
    document.documentElement.lang = value.language;
    document.documentElement.dir = value.dir;
    document.title = value.t("app.title");
  }, [value]);

  return <LanguageContext value={value}>{children}</LanguageContext>;
}
