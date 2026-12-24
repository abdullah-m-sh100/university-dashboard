import { LuCircleCheck, LuCircleX, LuClock } from "react-icons/lu";
import DataSection from "../../../components/DataSection";
import StatusBadge from "../../../components/StatusBadge";
import { countBy } from "../../../data/random";
import { registrations } from "../../../data/registrations";
import { useLanguage } from "../../../i18n/useLanguage";
import useLocalRows from "../../../i18n/useLocalRows";
import StatCards from "../components/StatCards";

const columns = [
  { header: "columns.request", accessor: "id", sortable: true },
  {
    header: "columns.applicant",
    accessor: "name",
    sortable: true,
    render: (row) => <span className="cell-strong">{row.name}</span>,
  },
  { header: "columns.department", accessor: "department", sortable: true },
  { header: "columns.submitted", accessor: "submitted", sortKey: "submittedAt", sortable: true },
  {
    header: "columns.status",
    accessor: "status",
    sortable: true,
    render: (row) => <StatusBadge status={row.status} />,
  },
];

const localize = (row, { translateName, translateTerm, formatDate }) => ({
  name: translateName(row.name),
  department: translateTerm(row.department),
  submitted: formatDate(row.submittedAt),
});

export default function RegistrationPage() {
  const { t, formatNumber } = useLanguage();

  const cards = [
    {
      title: t("registration.pending"),
      value: formatNumber(countBy(registrations, "Pending")),
      subtext: t("registration.pendingNote"),
      icon: <LuClock />,
      colorTheme: "orange",
    },
    {
      title: t("registration.approved"),
      value: formatNumber(countBy(registrations, "Approved")),
      subtext: t("registration.periodNote"),
      icon: <LuCircleCheck />,
      colorTheme: "green",
    },
    {
      title: t("registration.rejected"),
      value: formatNumber(countBy(registrations, "Rejected")),
      subtext: t("registration.periodNote"),
      icon: <LuCircleX />,
      colorTheme: "rose",
    },
  ];

  return (
    <>
      <StatCards cards={cards} />
      <DataSection
        title={t("registration.title")}
        rows={useLocalRows(registrations, localize)}
        columns={columns}
        searchKeys={["id", "name", "department"]}
        searchPlaceholder={t("registration.search")}
        statuses={["Pending", "Approved", "Rejected"]}
      />
    </>
  );
}
