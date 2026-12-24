// Sample data: every person here is made up
import { createRandom } from "./random";

export const TOTAL_STUDENTS = 2350;

const departments = [
  "Computer Science",
  "Business Administration",
  "Engineering",
  "Information Technology",
  "Architecture",
  "Nursing",
];

const firstNames = [
  "Ahmed", "Sara", "Omar", "Lina", "Yousef", "Mariam", "Khaled", "Nour", "Hassan", "Rania",
  "Tariq", "Dina", "Ibrahim", "Salma", "Mahmoud", "Huda", "Karim", "Layla", "Samer", "Aya",
  "Fadi", "Reem", "Ali", "Yasmin", "Bilal", "Farah", "Ziad", "Hana", "Anas", "Jana",
  "Majed", "Rana", "Sami", "Tala", "Walid", "Noor", "Rami", "Dana", "Adel", "Malak",
];

const lastNames = [
  "Haddad", "Khalil", "Mansour", "Saleh", "Najjar", "Awad", "Hamdan", "Qasim", "Darwish", "Odeh",
  "Shaheen", "Barakat", "Masri", "Suleiman", "Jaber", "Nasser", "Zaidan", "Farhat", "Issa", "Rashid",
  "Khoury", "Taha", "Salameh", "Hijazi", "Younes", "Amer", "Badran", "Sabbagh", "Kanaan", "Ayyash",
];

const firstStudents = [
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

const generateStudents = () => {
  const random = createRandom(2026);
  const list = [...firstStudents];
  const usedNames = new Map();

  while (list.length < TOTAL_STUDENTS) {
    const first = random.pick(firstNames);
    const last = random.pick(lastNames);
    const name = `${first} ${last}`;
    const repeat = (usedNames.get(name) ?? 0) + 1;
    usedNames.set(name, repeat);

    list.push({
      id: `STU-${1001 + list.length}`,
      name,
      email: `${first}.${last}${repeat > 1 ? repeat : ""}@elite.edu`.toLowerCase(),
      department: random.pick(departments),
      level: random.int(1, 4),
      status: random.next() < 0.07 ? "Inactive" : "Active",
    });
  }
  return list;
};

export const students = generateStudents();
