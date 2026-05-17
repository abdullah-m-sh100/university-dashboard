import React from "react";
import "./style.css";
import { LuClipboardCheck, LuTrophy, LuUpload, LuUsers } from "react-icons/lu";
import { FaChartLine, FaRegFileAlt, FaSmileBeam } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { MdCalendarMonth, MdWavingHand } from "react-icons/md";
import DashboardCard from "../components/DashboardCard";
import { TbFileUpload } from "react-icons/tb";
import DashboardCards from "../components/ProgressDashboard";

export default function Dashboard() {
  const dashboardData = [
    {
      id: 1,
      icon: <LuUsers />,
      title: "Total Students",
      value: "2,350",
      trend: { percentage: "+5.2%", label: "from last month" },
      visualType: "icon",
      colorTheme: "purple",
    },
    {
      id: 2,
      icon: <LuClipboardCheck />,
      title: "Today's Attendance",
      value: "1,890",
      subtext: "80.4% present",
      visualType: "icon",
      colorTheme: "green",
    },
    {
      id: 3,
      icon: <FaRegFileAlt />,
      title: "Pending Grades",
      value: "128",
      trend: { percentage: "+12", label: "needs review" },
      visualType: "icon",
      colorTheme: "orange",
    },
    {
      id: 4,
      icon: <TbFileUpload />,
      title: "File Uploads",
      value: "32",
      subtext: "files this week",
      visualType: "icon",
      colorTheme: "blue",
    },
  ];

  return (
    <div className="dashboard-wrapper">
      <div className="harder-dashboard">
        <div className="left-harder-dashboard">
          <h1>
            Welcome back, Ahmed!
            <MdWavingHand />
          </h1>
          <p>Let's build your confidence and land your dream job. </p>
        </div>
     
      </div>
      <div className="cards-grid">
        {dashboardData.map((item) => (
          <DashboardCard ardCard key={item.id} card={item} />
        ))}
      </div>
     <DashboardCards/>
    </div>
  );
}
