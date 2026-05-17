import Dashboard from "../features/pages/Dashboard";
import Students from "../features/pages/students";
import DashboardLayout from "../layout/DashboardLayout";

export const routes = [
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "/students",
        element: <Students  />,
      },
    ],
  },

  // {
  //   path: "*",
  //   element: <NotFound />,
  // },
];
