// src/pages/Students/StudentsPage.jsx
import React from "react";
import Table from "../../../components/Table";
import TableHeader from "./components/TableHeader";
import Pagination from "./components/Pagination";
import "./style.css";

const StudentsPage = () => {
  // بيانات الطلاب الافتراضية كما في الصورة
  const studentsData = [
    {
      id: "STU-1001",
      name: "Ahmed Al Hassan",
      avatar: "https://i.pravatar.cc/150?img=11",
      email: "ahmed.hassan@elite.edu",
      department: "Computer Science",
      level: 3,
      status: "Active",
    },
    {
      id: "STU-1002",
      name: "Sara Mahmoud",
      avatar: "https://i.pravatar.cc/150?img=26",
      email: "sara.mahmoud@elite.edu",
      department: "Business Administration",
      level: 2,
      status: "Active",
    },
    {
      id: "STU-1003",
      name: "Omar Khaled",
      avatar: "https://i.pravatar.cc/150?img=12",
      email: "omar.khaled@elite.edu",
      department: "Engineering",
      level: 4,
      status: "Active",
    },
    {
      id: "STU-1004",
      name: "Lina Mohammed",
      avatar: "https://i.pravatar.cc/150?img=47",
      email: "lina.mohammed@elite.edu",
      department: "Information Technology",
      level: 1,
      status: "Active",
    },
    {
      id: "STU-1005",
      name: "Yousef Ali",
      avatar: "https://i.pravatar.cc/150?img=13",
      email: "yousef.ali@elite.edu",
      department: "Computer Science",
      level: 3,
      status: "Inactive",
    },
  ];

  // إعدادات الأعمدة وطريقة رندرة الخلايا الخاصة مثل الـ Avatar والـ Status والأزرار
  const columns = [
    { header: "ID", accessor: "id", sortable: true },
    {
      header: "Full Name",
      accessor: "name",
      sortable: true,
      render: (row) => (
        <div className="student-profile-cell">
          <img src={row.avatar} alt={row.name} className="student-avatar" />
          <span className="student-name">{row.name}</span>
        </div>
      ),
    },
    { header: "Email", accessor: "email", sortable: true },
    { header: "Department", accessor: "department", sortable: true },
    { header: "Level", accessor: "level", sortable: true },
    {
      header: "Status",
      accessor: "status",
      sortable: true,
      render: (row) => (
        <span className={`status-badge ${row.status.toLowerCase()}`}>
          {row.status}
        </span>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      sortable: false,
      render: () => (
        <div className="actions-cell">
          <button className="action-btn view-btn">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#4f46e5"
              strokeWidth="2"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
          <button className="action-btn menu-btn">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="1" />
              <circle cx="12" cy="5" r="1" />
              <circle cx="12" cy="19" r="1" />
            </svg>
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="page-wrapper">
      <div className="card-panel">
        <TableHeader
          title="Student List"
          onSearch={(val) => console.log(val)}
          onFilter={() => console.log("Filter clicked")}
          onAdd={() => console.log("Add student clicked")}
        />
        <Table columns={columns} data={studentsData} />
        <Pagination
          startEntry={1}
          endEntry={5}
          totalEntries={1248}
          currentPage={1}
          totalPages={50}
        />
      </div>
    </div>
  );
};

export default StudentsPage;
