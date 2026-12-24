// ===== DashboardHeader.jsx =====
import { useState } from "react";
import "./style.css";
import { LuBell, LuChevronDown, LuMenu } from "react-icons/lu";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../../i18n/useLanguage";
import { findMenuItem } from "../../navigation";
import LanguageSwitcher from "../LanguageSwitcher";

export default function DashboardHeader({ onToggleSidebar, collapsed, toggleRef }) {
  const [hasNotifications] = useState(true);
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const menuItem = findMenuItem(pathname);
  const headerTitle = menuItem ? t(`nav.${menuItem.id}`) : t("app.name");

  return (
    <header
      className={`dashboard-header${collapsed ? " dashboard-header--collapsed" : ""}`}
    >
      <div className="dashboard-header__left">
        <button
          type="button"
          ref={toggleRef}
          className="dashboard-header__icon-btn"
          onClick={onToggleSidebar}
          aria-label={t("nav.toggle")}
        >
          <LuMenu />
        </button>

        <p className="dashboard-header__left-title">{headerTitle}</p>
      </div>

      {/* ── Right: Language + Notifications + Profile ── */}
      <div className="dashboard-header__right">
        <LanguageSwitcher />

        {/* Notifications */}
        <button
          type="button"
          className="dashboard-header__icon-btn"
          aria-label={t("nav.notifications")}
        >
          <LuBell />

          {hasNotifications && <span className="dashboard-header__badge" />}
        </button>

        <div className="dashboard-header__right-divider" />

        {/* Profile */}
        <div className="dashboard-header__right-profile">
          <div className="dashboard-header__right-profile-avatar">
            {t("user.initials")}
          </div>

          <div className="dashboard-header__right-profile-info">
            <span className="dashboard-header__right-profile-info-name">
              {t("user.name")}
            </span>
            <span className="dashboard-header__right-profile-info-role">
              {t("user.role")}
            </span>
          </div>

          <LuChevronDown className="dashboard-header__right-profile-chevron" />
        </div>
      </div>
    </header>
  );
}
