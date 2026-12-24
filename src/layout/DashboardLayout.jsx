// ===== DashboardLayout.jsx =====
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import DashboardSidebar from "../components/DashboardSidebar";
import DashboardHeader from "../components/DashboardHeader";
import ErrorBoundary from "../components/PageState/ErrorBoundary";
import PageSkeleton from "../components/PageState/PageSkeleton";
import "./style.css";

// Keep in sync with the 768px breakpoint in the CSS files
const MOBILE_QUERY = "(max-width: 768px)";

export default function DashboardLayout() {
  const { pathname } = useLocation();
  const toggleRef = useRef(null);
  // Narrow laptops and tablets start with the icon rail
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    () => window.innerWidth < 1200,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleSidebar = () => {
    if (window.matchMedia(MOBILE_QUERY).matches) {
      setDrawerOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  useEffect(() => {
    if (!drawerOpen) return;

    const toggle = toggleRef.current;
    const media = window.matchMedia(MOBILE_QUERY);
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeDrawer();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    media.addEventListener("change", closeDrawer);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", closeDrawer);
      toggle?.focus();
    };
  }, [drawerOpen, closeDrawer]);

  return (
    <div className="dashboard-layout">
      <DashboardSidebar
        collapsed={sidebarCollapsed}
        open={drawerOpen}
        onClose={closeDrawer}
      />
      <div
        className={`dashboard-layout__backdrop${
          drawerOpen ? " dashboard-layout__backdrop--visible" : ""
        }`}
        onClick={closeDrawer}
      />

      <div
        className={`dashboard-layout__main${
          sidebarCollapsed ? " dashboard-layout__main--collapsed" : ""
        }`}
        inert={drawerOpen}
      >
        <DashboardHeader
          onToggleSidebar={toggleSidebar}
          collapsed={sidebarCollapsed}
          toggleRef={toggleRef}
        />

        <main className="dashboard-layout__content">
          <ErrorBoundary key={pathname}>
            <Suspense fallback={<PageSkeleton />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
