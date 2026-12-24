import { useLanguage } from "../../i18n/useLanguage";
import "./style.css";

/* Shown while a page's code is loading */
export default function PageSkeleton() {
  const { t } = useLanguage();

  return (
    <div className="page-skeleton" role="status">
      <span className="sr-only">{t("page.loading")}</span>
      <div className="skeleton page-skeleton__title" />
      <div className="page-skeleton__row">
        <div className="skeleton page-skeleton__card" />
        <div className="skeleton page-skeleton__card" />
        <div className="skeleton page-skeleton__card" />
        <div className="skeleton page-skeleton__card" />
      </div>
      <div className="skeleton page-skeleton__panel" />
    </div>
  );
}
