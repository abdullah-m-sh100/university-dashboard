// day: 0 = Sunday ... 4 = Thursday. pending = grades not entered yet (128 in total)
const rows = [
  ["CS-101", "Introduction to Programming", "Computer Science", "Dr. Samir Haddad", 0, "08:30", "10:00", "Lab 2", 64, 0, 78],
  ["CS-214", "Data Structures", "Computer Science", "Dr. Rula Mansour", 1, "10:30", "12:00", "Room 204", 48, 18, 74],
  ["CS-330", "Database Systems", "Computer Science", "Dr. Nabil Awad", 2, "08:30", "10:00", "Lab 1", 42, 0, 81],
  ["CS-412", "Machine Learning", "Computer Science", "Dr. Rula Mansour", 3, "12:30", "14:00", "Lab 3", 31, 0, 83],
  ["IT-120", "Computer Networks", "Information Technology", "Dr. Hani Saleh", 0, "10:30", "12:00", "Lab 1", 55, 24, 72],
  ["IT-235", "Web Development", "Information Technology", "Dr. Lamia Odeh", 1, "08:30", "10:00", "Lab 3", 58, 0, 85],
  ["IT-340", "Information Security", "Information Technology", "Dr. Hani Saleh", 4, "10:30", "12:00", "Room 118", 37, 0, 76],
  ["BA-105", "Principles of Management", "Business Administration", "Dr. Mona Khalil", 0, "12:30", "14:00", "Hall A", 92, 0, 79],
  ["BA-220", "Financial Accounting", "Business Administration", "Dr. Jamal Qasim", 2, "10:30", "12:00", "Room 302", 74, 31, 70],
  ["BA-318", "Marketing Strategy", "Business Administration", "Dr. Mona Khalil", 3, "08:30", "10:00", "Room 305", 61, 0, 82],
  ["EN-110", "Engineering Mathematics", "Engineering", "Dr. Osama Najjar", 1, "12:30", "14:00", "Hall B", 88, 22, 68],
  ["EN-225", "Thermodynamics", "Engineering", "Dr. Widad Shaheen", 2, "12:30", "14:00", "Room 210", 46, 0, 71],
  ["EN-342", "Structural Analysis", "Engineering", "Dr. Osama Najjar", 4, "08:30", "10:00", "Room 212", 39, 0, 75],
  ["AR-130", "Architectural Drawing", "Architecture", "Dr. Ghada Barakat", 0, "14:30", "16:00", "Studio 1", 34, 0, 86],
  ["AR-245", "History of Architecture", "Architecture", "Dr. Ghada Barakat", 3, "10:30", "12:00", "Hall A", 40, 14, 77],
  ["AR-350", "Urban Planning", "Architecture", "Dr. Imad Hamdan", 4, "12:30", "14:00", "Studio 2", 28, 0, 80],
  ["NU-115", "Human Anatomy", "Nursing", "Dr. Suha Darwish", 1, "14:30", "16:00", "Hall B", 81, 19, 73],
  ["NU-230", "Patient Care", "Nursing", "Dr. Suha Darwish", 2, "14:30", "16:00", "Clinic 1", 67, 0, 84],
  ["NU-312", "Pharmacology", "Nursing", "Dr. Yazan Jaber", 3, "14:30", "16:00", "Room 118", 52, 0, 74],
  ["NU-405", "Community Health", "Nursing", "Dr. Yazan Jaber", 4, "14:30", "16:00", "Room 204", 44, 0, 81],
];

export const courses = rows.map(
  ([id, name, department, instructor, day, start, end, room, enrolled, pending, average]) => ({
    id,
    name,
    department,
    instructor,
    day,
    start,
    end,
    room,
    enrolled,
    pending,
    average,
    status: pending > 0 ? "Needs review" : "Published",
  }),
);

export const pendingGrades = courses.reduce((sum, course) => sum + course.pending, 0);
