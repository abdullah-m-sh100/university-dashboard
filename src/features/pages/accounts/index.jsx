import DataSection from "../../../components/DataSection";
import StatusBadge from "../../../components/StatusBadge";
import StudentAvatar from "../../../components/StudentAvatar";
import { accounts } from "../../../data/accounts";
import { useLanguage } from "../../../i18n/useLanguage";
import useLocalRows from "../../../i18n/useLocalRows";

const columns = [
  { header: "columns.id", accessor: "id", sortable: true },
  {
    header: "columns.name",
    accessor: "name",
    sortable: true,
    render: (row) => (
      <div className="student-profile-cell">
        <StudentAvatar key={row.id} name={row.name} src={row.avatar} />
        <span className="student-name">{row.name}</span>
      </div>
    ),
  },
  { header: "columns.username", accessor: "username", sortable: true },
  { header: "columns.lastLogin", accessor: "lastLogin", sortKey: "lastLoginAt", sortable: true },
  {
    header: "columns.status",
    accessor: "status",
    sortable: true,
    render: (row) => <StatusBadge status={row.status} />,
  },
];

const localize = (row, { t, translateName, formatDate }) => ({
  name: translateName(row.name),
  lastLogin: row.lastLoginAt ? formatDate(row.lastLoginAt) : t("accounts.never"),
});

export default function AccountsPage() {
  const { t } = useLanguage();

  return (
    <DataSection
      title={t("accounts.title")}
      rows={useLocalRows(accounts, localize)}
      columns={columns}
      searchKeys={["id", "name", "username"]}
      searchPlaceholder={t("accounts.search")}
      statuses={["Active", "Pending", "Suspended"]}
    />
  );
}
