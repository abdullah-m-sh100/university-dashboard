import { useMemo } from "react";
import { useLanguage } from "./useLanguage";

/* Table rows with their text in the current language, so that search and sorting
   work on what the visitor sees. "localize" must be defined outside the component. */
export default function useLocalRows(rows, localize) {
  const language = useLanguage();
  return useMemo(
    () => rows.map((row) => ({ ...row, ...localize(row, language) })),
    [rows, localize, language],
  );
}
