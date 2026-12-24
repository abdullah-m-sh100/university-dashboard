// src/pages/Students/StudentsPage.jsx
import { LuPlus } from "react-icons/lu";
import DataSection from "../../../components/DataSection";
import StatusBadge from "../../../components/StatusBadge";
import StudentAvatar from "../../../components/StudentAvatar";
import { students } from "../../../data/students";
import { useLanguage } from "../../../i18n/useLanguage";
import useLocalRows from "../../../i18n/useLocalRows";
import "./style.css";

const StudentActions = ({ name }) => {
  const { t } = useLanguage();

  return (
    <div className="actions-cell">
      <button
        type="button"
        className="action-btn view-btn"
        aria-label={t("students.view", { name })}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </button>
      <button
        type="button"
        className="action-btn menu-btn"
        aria-label={t("students.more", { name })}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="1" />
          <circle cx="12" cy="5" r="1" />
          <circle cx="12" cy="19" r="1" />
        </svg>
      </button>
    </div>
  );
};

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
  { header: "columns.email", accessor: "email", sortable: true },
  { header: "columns.department", accessor: "department", sortable: true },
  { header: "columns.level", accessor: "level", sortable: true },
  {
    header: "columns.status",
    accessor: "status",
    sortable: true,
    render: (row) => <StatusBadge status={row.status} />,
  },
  {
    header: "columns.actions",
    accessor: "actions",
    sortable: false,
    render: (row) => <StudentActions name={row.name} />,
  },
];

const localize = (row, { translateName, translateTerm }) => ({
  name: translateName(row.name),
  department: translateTerm(row.department),
});

const StudentsPage = () => {
  const { t } = useLanguage();

  return (
    <DataSection
      title={t("students.title")}
      rows={useLocalRows(students, localize)}
      columns={columns}
      searchKeys={["id", "name", "email", "department"]}
      searchPlaceholder={t("students.search")}
      statuses={["Active", "Inactive"]}
    >
      <button
        type="button"
        className="btn btn--primary"
        onClick={() => console.log("Add student clicked")}
      >
        <LuPlus aria-hidden="true" />
        {t("students.add")}
      </button>
    </DataSection>
  );
};

export default StudentsPage;
