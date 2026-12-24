import { lazy } from "react";
import RequireAuth from "../auth/RequireAuth";
import Login from "../features/pages/Login";
import NotFound from "../features/pages/NotFound";
import DashboardLayout from "../layout/DashboardLayout";

const Dashboard = lazy(() => import("../features/pages/Dashboard"));
const Students = lazy(() => import("../features/pages/students"));
const Attendance = lazy(() => import("../features/pages/attendance"));
const Grades = lazy(() => import("../features/pages/grades"));
const Schedule = lazy(() => import("../features/pages/schedule"));
const Accounts = lazy(() => import("../features/pages/accounts"));
const Uploads = lazy(() => import("../features/pages/uploads"));
const Registration = lazy(() => import("../features/pages/registration"));

export const routes = [
  { path: "/login", element: <Login /> },
  {
    path: "/",
    element: (
      <RequireAuth>
        <DashboardLayout />
      </RequireAuth>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      { path: "/students", element: <Students /> },
      { path: "/attendance", element: <Attendance /> },
      { path: "/grades", element: <Grades /> },
      { path: "/schedule", element: <Schedule /> },
      { path: "/accounts", element: <Accounts /> },
      { path: "/uploads", element: <Uploads /> },
      { path: "/registration", element: <Registration /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
