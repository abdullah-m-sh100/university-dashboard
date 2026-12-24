import {
  LuCalendarCheck,
  LuCalendarDays,
  LuCircleUser,
  LuFileUp,
  LuGraduationCap,
  LuHouse,
  LuUserPlus,
  LuUsers,
} from "react-icons/lu";

// Single source for the sidebar items and the page title in the header.
// Labels come from the messages in src/i18n, under "nav.<id>".
export const menuItems = [
  { id: "dashboard", Icon: LuHouse, path: "/" },
  { id: "students", Icon: LuUsers, path: "/students" },
  { id: "attendance", Icon: LuCalendarCheck, path: "/attendance" },
  { id: "grades", Icon: LuGraduationCap, path: "/grades" },
  { id: "schedule", Icon: LuCalendarDays, path: "/schedule" },
  { id: "accounts", Icon: LuCircleUser, path: "/accounts" },
  { id: "uploads", Icon: LuFileUp, path: "/uploads" },
  { id: "registration", Icon: LuUserPlus, path: "/registration" },
];

export const findMenuItem = (pathname) => {
  const path = pathname.replace(/\/+$/, "") || "/";
  return menuItems.find((item) => item.path === path);
};
