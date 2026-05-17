// ===== DashboardLayout.jsx =====
import { useState } from "react";
import { Outlet } from "react-router-dom";
import DashboardSidebar from "../components/DashboardSidebar";
import DashboardHeader from "../components/DashboardHeader";
import "./style.css";

export default function DashboardLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);

  return (
    <div className="dashboard-layout">
      <DashboardSidebar collapsed={sidebarCollapsed} />

      <main
        className={`dashboard-layout__main${
          sidebarCollapsed ? " dashboard-layout__main--collapsed" : ""
        }`}
      >
        <DashboardHeader
          onToggleSidebar={toggleSidebar}
          collapsed={sidebarCollapsed}
        />

        <div className="dashboard-layout__content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
