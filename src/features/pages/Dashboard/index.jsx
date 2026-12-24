import "./style.css";
import { LuClipboardCheck, LuFileText, LuFileUp, LuUsers } from "react-icons/lu";
import { MdWavingHand } from "react-icons/md";
import DashboardCards from "../components/ProgressDashboard";
import StatCards from "../components/StatCards";
import { attendedToday } from "../../../data/attendance";
import { pendingGrades } from "../../../data/courses";
import { students } from "../../../data/students";
import { uploads } from "../../../data/uploads";
import { useLanguage } from "../../../i18n/useLanguage";

export default function Dashboard() {
  const { t, formatNumber, formatPercent } = useLanguage();
  const signed = { signDisplay: "always" };

  const dashboardData = [
    {
      id: 1,
      icon: <LuUsers />,
      title: t("dashboard.totalStudents"),
      value: formatNumber(students.length),
      trend: {
        percentage: formatPercent(0.052, 1, signed),
        label: t("dashboard.fromLastMonth"),
      },
      colorTheme: "purple",
    },
    {
      id: 2,
      icon: <LuClipboardCheck />,
      title: t("dashboard.todayAttendance"),
      value: formatNumber(attendedToday),
      subtext: t("dashboard.present", {
        percent: formatPercent(attendedToday / students.length),
      }),
      colorTheme: "green",
    },
    {
      id: 3,
      icon: <LuFileText />,
      title: t("dashboard.pendingGrades"),
      value: formatNumber(pendingGrades),
      trend: {
        percentage: formatNumber(12, signed),
        label: t("dashboard.needsReview"),
      },
      colorTheme: "orange",
    },
    {
      id: 4,
      icon: <LuFileUp />,
      title: t("dashboard.fileUploads"),
      value: formatNumber(uploads.length),
      subtext: t("dashboard.filesThisWeek"),
      colorTheme: "blue",
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-intro">
        <h1>
          {t("dashboard.welcome", { name: t("user.name") })}
          <MdWavingHand aria-hidden="true" />
        </h1>
        <p>{t("dashboard.intro")}</p>
      </div>
      <StatCards cards={dashboardData} />
      <DashboardCards />
    </div>
  );
}
