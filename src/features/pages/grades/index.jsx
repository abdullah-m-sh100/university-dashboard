import { LuChartNoAxesColumn, LuCircleCheck, LuFileText } from "react-icons/lu";
import DataSection from "../../../components/DataSection";
import StatusBadge from "../../../components/StatusBadge";
import { courses, pendingGrades } from "../../../data/courses";
import { countBy } from "../../../data/random";
import { useLanguage } from "../../../i18n/useLanguage";
import useLocalRows from "../../../i18n/useLocalRows";
import StatCards from "../components/StatCards";

const averageGrade = courses.reduce((sum, course) => sum + course.average, 0) / courses.length;

const columns = [
  { header: "columns.code", accessor: "id", sortable: true },
  {
    header: "columns.course",
    accessor: "name",
    sortable: true,
    render: (row) => <span className="cell-strong">{row.name}</span>,
  },
  { header: "columns.instructor", accessor: "instructor", sortable: true },
  { header: "columns.students", accessor: "enrolled", sortable: true },
  { header: "columns.pending", accessor: "pending", sortable: true },
  { header: "columns.average", accessor: "averageText", sortKey: "average", sortable: true },
  {
    header: "columns.status",
    accessor: "status",
    sortable: true,
    render: (row) => <StatusBadge status={row.status} />,
  },
];

const localize = (row, { translateName, translateTerm, formatPercent }) => ({
  name: translateTerm(row.name),
  department: translateTerm(row.department),
  instructor: translateName(row.instructor),
  averageText: formatPercent(row.average / 100, 0),
});

export default function GradesPage() {
  const { t, formatNumber, formatPercent } = useLanguage();

  const cards = [
    {
      title: t("grades.pending"),
      value: formatNumber(pendingGrades),
      subtext: t("grades.pendingNote", { count: countBy(courses, "Needs review") }),
      icon: <LuFileText />,
      colorTheme: "orange",
    },
    {
      title: t("grades.published"),
      value: formatNumber(countBy(courses, "Published")),
      subtext: t("grades.publishedNote", { count: courses.length }),
      icon: <LuCircleCheck />,
      colorTheme: "green",
    },
    {
      title: t("grades.average"),
      value: formatPercent(averageGrade / 100, 0),
      subtext: t("grades.averageNote"),
      icon: <LuChartNoAxesColumn />,
      colorTheme: "purple",
    },
  ];

  return (
    <>
      <StatCards cards={cards} />
      <DataSection
        title={t("grades.title")}
        rows={useLocalRows(courses, localize)}
        columns={columns}
        searchKeys={["id", "name", "instructor", "department"]}
        searchPlaceholder={t("grades.search")}
        statuses={["Needs review", "Published"]}
      />
    </>
  );
}
