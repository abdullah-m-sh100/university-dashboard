// ===== DashboardSidebar.jsx =====
import { useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./style.css";
import { LiaUniversitySolid } from "react-icons/lia";
import { LuLogOut, LuX } from "react-icons/lu";
import { signOut } from "../../auth/session";
import { useLanguage } from "../../i18n/useLanguage";
import { menuItems } from "../../navigation";

export default function DashboardSidebar({ collapsed, open, onClose }) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const closeRef = useRef(null);

  // Move keyboard focus into the drawer when it opens
  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  const handleLogout = () => {
    signOut();
    onClose();
    navigate("/login");
  };

  return (
    <aside
      className={`dashboard-sidebar${collapsed ? " dashboard-sidebar--collapsed" : ""}${
        open ? " dashboard-sidebar--open" : ""
      }`}
    >
      {/* ── Logo ── */}
      <div className="dashboard-sidebar__logo">
        <div className="dashboard-sidebar__logo-mark">
          <LiaUniversitySolid />
        </div>

        <div className="dashboard-sidebar__logo-text">
          <span className="dashboard-sidebar__logo-text-title">
            {t("app.name")}
          </span>
          <span className="dashboard-sidebar__logo-text-subtitle">
            {t("app.tagline")}
          </span>
        </div>

        <button
          type="button"
          ref={closeRef}
          className="dashboard-sidebar__close"
          onClick={onClose}
          aria-label={t("nav.close")}
        >
          <LuX />
        </button>
      </div>

      {/* ── Navigation ── */}
      <nav className="dashboard-sidebar__nav" aria-label={t("nav.main")}>
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            title={collapsed ? t(`nav.${item.id}`) : undefined}
            aria-label={t(`nav.${item.id}`)}
            onClick={onClose}
            className={({ isActive }) =>
              `dashboard-sidebar__nav-item${isActive ? " dashboard-sidebar__nav-item--active" : ""}`
            }
            end={item.id === "dashboard"}
          >
            <span className="dashboard-sidebar__nav-item-icon">
              <item.Icon />
            </span>
            <span className="dashboard-sidebar__nav-item-label">
              {t(`nav.${item.id}`)}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* ── Logout ── */}
      <footer className="dashboard-sidebar__footer">
        <button
          type="button"
          className="dashboard-sidebar__nav-item"
          onClick={handleLogout}
          title={collapsed ? t("nav.logout") : undefined}
          aria-label={t("nav.logout")}
        >
          <span className="dashboard-sidebar__nav-item-icon">
            <LuLogOut className="flip-rtl" />
          </span>
          <span className="dashboard-sidebar__nav-item-label">{t("nav.logout")}</span>
        </button>
      </footer>
    </aside>
  );
}
