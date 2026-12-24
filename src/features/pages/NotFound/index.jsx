import { LuSearchX } from "react-icons/lu";
import { Link } from "react-router-dom";
import PageState from "../../../components/PageState";
import { useLanguage } from "../../../i18n/useLanguage";

export default function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <PageState
      icon={<LuSearchX />}
      title={t("page.notFoundTitle")}
      message={t("page.notFoundMessage")}
    >
      <Link className="btn btn--primary" to="/">
        {t("page.back")}
      </Link>
    </PageState>
  );
}
