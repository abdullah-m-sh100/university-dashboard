import { useLanguage } from "../../i18n/useLanguage";
import "./style.css";

const tones = {
  Active: "green",
  Present: "green",
  Published: "green",
  Approved: "green",
  Ready: "green",
  Late: "amber",
  Pending: "amber",
  "Needs review": "amber",
  Excused: "blue",
  Processing: "blue",
  Inactive: "rose",
  Absent: "rose",
  Suspended: "rose",
  Rejected: "rose",
  Failed: "rose",
};

export default function StatusBadge({ status }) {
  const { t } = useLanguage();

  return (
    <span className={`status-badge status-badge--${tones[status] ?? "blue"}`}>
      {t(`status.${status}`)}
    </span>
  );
}
