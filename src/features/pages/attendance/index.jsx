import { LuCircleCheck, LuCircleX, LuClock, LuMail } from "react-icons/lu";
import DataSection from "../../../components/DataSection";
import StatusBadge from "../../../components/StatusBadge";
import StudentAvatar from "../../../components/StudentAvatar";
import { attendance } from "../../../data/attendance";
import { countBy } from "../../../data/random";
import { useLanguage } from "../../../i18n/useLanguage";
import useLocalRows from "../../../i18n/useLocalRows";
import StatCards from "../components/StatCards";

const present = countBy(attendance, "Present");
const absent = countBy(attendance, "Absent");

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
  { header: "columns.department", accessor: "department", sortable: true },
  { header: "columns.level", accessor: "level", sortable: true },
  { header: "columns.checkIn", accessor: "checkIn", sortable: true },
  {
    header: "columns.status",
    accessor: "status",
    sortable: true,
    render: (row) => <StatusBadge status={row.status} />,
  },
];

const localize = (row, { translateName, translateTerm }) => ({
  name: translateName(row.name),
  department: translateTerm(row.department),
});

export default function AttendancePage() {
  const { t, formatNumber, formatPercent } = useLanguage();

  const share = (count) =>
    t("attendance.ofStudents", { percent: formatPercent(count / attendance.length) });

  const cards = [
    {
      title: t("attendance.present"),
      value: formatNumber(present),
      subtext: share(present),
      icon: <LuCircleCheck />,
      colorTheme: "green",
    },
    {
      title: t("attendance.late"),
      value: formatNumber(countBy(attendance, "Late")),
      subtext: t("attendance.lateNote"),
      icon: <LuClock />,
      colorTheme: "orange",
    },
    {
      title: t("attendance.excused"),
      value: formatNumber(countBy(attendance, "Excused")),
      subtext: t("attendance.excusedNote"),
      icon: <LuMail />,
      colorTheme: "blue",
    },
    {
      title: t("attendance.absent"),
      value: formatNumber(absent),
      subtext: share(absent),
      icon: <LuCircleX />,
      colorTheme: "rose",
    },
  ];

  return (
    <>
      <StatCards cards={cards} />
      <DataSection
        title={t("attendance.title")}
        rows={useLocalRows(attendance, localize)}
        columns={columns}
        searchKeys={["id", "name", "department"]}
        searchPlaceholder={t("students.search")}
        statuses={["Present", "Late", "Excused", "Absent"]}
      />
    </>
  );
}
