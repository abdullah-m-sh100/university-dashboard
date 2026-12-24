import { LuTriangleAlert } from "react-icons/lu";
import { useLanguage } from "../../i18n/useLanguage";
import PageState from "./index";

export default function ErrorMessage() {
  const { t } = useLanguage();

  return (
    <PageState
      icon={<LuTriangleAlert />}
      tone="danger"
      role="alert"
      title={t("page.errorTitle")}
      message={t("page.errorMessage")}
    >
      <button
        type="button"
        className="btn btn--primary"
        onClick={() => window.location.reload()}
      >
        {t("page.reload")}
      </button>
    </PageState>
  );
}
