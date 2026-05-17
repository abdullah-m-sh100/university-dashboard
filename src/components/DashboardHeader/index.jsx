// ===== DashboardHeader.jsx =====
import { useEffect, useState } from "react";
import "./style.css";
import { FaBars } from "react-icons/fa6";
import { IoMdNotificationsOutline } from "react-icons/io";
import { useLocation } from "react-router-dom";

export default function DashboardHeader({ onToggleSidebar, collapsed }) {
  const [hasNotifications] = useState(true);

  let { pathname } = useLocation();
  let [headerTitle, setHeaderTitle] = useState("Dashboard");

  useEffect(() => {
    pathname == "/dashboard"
      ? setHeaderTitle("Dashboard")
      : pathname == "/dashboard/interviews"
        ? setHeaderTitle("Interviews")
      : pathname == "/dashboard/review"
        ? setHeaderTitle("Resume Review")
        : setHeaderTitle("Dashboard");
  }, [pathname]);

  return (
    <header
      className={`dashboard-header${collapsed ? " dashboard-header--collapsed" : ""}`}
    >
      <div className="dashboard-header__left">
        <button
          className="dashboard-header__left-toggle"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <FaBars />
        </button>

        <h1 className="dashboard-header__left-title">{headerTitle}</h1>
      </div>

      {/* ── Right: Notifications + Profile ── */}
      <div className="dashboard-header__right">
        {/* Notifications */}
        <button
          className="dashboard-header__right-notifications"
          aria-label="Notifications"
        >
          <IoMdNotificationsOutline />

          {hasNotifications && (
            <span className="dashboard-header__right-notifications-badge" />
          )}
        </button>

        <div className="dashboard-header__right-divider" />

        {/* Profile */}
        <div className="dashboard-header__right-profile">
          <div className="dashboard-header__right-profile-avatar">AH</div>

          <div className="dashboard-header__right-profile-info">
            <span className="dashboard-header__right-profile-info-name">
              Abdullah
            </span>
            <span className="dashboard-header__right-profile-info-role">
              System Administrato
            </span>
          </div>

          <span className="dashboard-header__right-profile-chevron">▾</span>
        </div>
      </div>
    </header>
  );
}
