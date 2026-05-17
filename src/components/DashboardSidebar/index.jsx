// ===== DashboardSidebar.jsx =====
import { NavLink, useNavigate } from "react-router-dom";
import "./style.css";
import { FaUserAstronaut } from "react-icons/fa6";
import { LiaHomeSolid, LiaUniversitySolid } from "react-icons/lia";
import { MdOutlineRecordVoiceOver } from "react-icons/md";
import { BiLogOut } from "react-icons/bi";
import { CgCalendar, CgCalendarDates, CgFileDocument, CgRename, CgUser } from "react-icons/cg";
import { LuUsers } from "react-icons/lu";
import { FaFileUpload } from "react-icons/fa";

const menuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <LiaHomeSolid />,
    path: "/",
  },
  {
    id: "students",
    label: "Students",
    icon: <LuUsers />,
    path: "/students",
  },
  {
    id: "attendance",
    label: "Attendance",
    icon: <CgCalendarDates />,
    path: "/attendance",
  },
  {
    id: "grades",
    label: "Grades",
    icon: <CgFileDocument />,
    path: "/grades",
  },
  {
    id: "schedule",
    label: "Schedule",
    icon: <CgCalendar />,
    path: "/schedule",
  },
  {
    id: "accounts",
    label: "Student Accounts",
    icon: <CgUser />,
    path: "/accounts",
  },
  {
    id: "uploads",
    label: "File Uploads",
    icon: <FaFileUpload />,
    path: "/uploads",
  },
  {
    id: "registration",
    label: "Name Registration",
    icon: <CgRename />,
    path: "/registration",
  },
];
export default function DashboardSidebar({ collapsed }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Add your logout logic here
    navigate("/login");
  };

  return (
    <aside
      className={`dashboard-sidebar${collapsed ? " dashboard-sidebar--collapsed" : ""}`}
    >
      {/* ── Logo ── */}
      <div className="dashboard-sidebar__logo">
        <div className="dashboard-sidebar__logo-mark">
          <LiaUniversitySolid />
        </div>

        <div className="dashboard-sidebar__logo-text">
          <span className="dashboard-sidebar__logo-text-title">
            Elite University
          </span>
          <span className="dashboard-sidebar__logo-text-subtitle">
            Academic Management System
          </span>
        </div>
      </div>

      {/* ── Navigation ── */}
      <nav className="dashboard-sidebar__nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            data-label={item.label}
            className={({ isActive }) =>
              `dashboard-sidebar__nav-item${isActive ? " dashboard-sidebar__nav-item--active" : ""}`
            }
            end={item.id === "dashboard"}
          >
            <span className="dashboard-sidebar__nav-item-icon">
              {item.icon}
            </span>
            <span className="dashboard-sidebar__nav-item-label">
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* ── Logout ── */}
      <footer className="dashboard-sidebar__footer">
        <button
          className="dashboard-sidebar__footer-logout"
          onClick={handleLogout}
          data-label="Logout"
        >
          <span className="dashboard-sidebar__footer-logout-icon">
            <BiLogOut />
          </span>
          <span className="dashboard-sidebar__footer-logout-label">Logout</span>
        </button>
      </footer>
    </aside>
  );
}
