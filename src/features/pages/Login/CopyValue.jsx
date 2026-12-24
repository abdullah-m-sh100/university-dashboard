import { useEffect, useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";
import { useLanguage } from "../../../i18n/useLanguage";

/* A value that copies itself when clicked */
export default function CopyValue({ label, value }) {
  const { t } = useLanguage();
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <button
      type="button"
      className={`copy-value copy-value--${status}`}
      onClick={handleCopy}
      aria-label={`${label}: ${value}`}
    >
      <span className="copy-value__text">{value}</span>
      <span className="copy-value__status" role="status">
        {status === "copied" && t("login.copied")}
        {status === "failed" && t("login.notCopied")}
      </span>
      {status === "copied" ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
    </button>
  );
}
