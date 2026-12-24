import { daysAgo } from "./random";

const rows = [
  ["Hiba Salameh", "Nursing", 0, "Pending"],
  ["Mazen Kanaan", "Computer Science", 0, "Pending"],
  ["Sawsan Issa", "Architecture", 0, "Pending"],
  ["Laith Barakat", "Engineering", 1, "Pending"],
  ["Ruba Najjar", "Business Administration", 1, "Pending"],
  ["Osama Farhat", "Information Technology", 1, "Approved"],
  ["Nada Hijazi", "Nursing", 2, "Pending"],
  ["Jad Khoury", "Computer Science", 2, "Approved"],
  ["Amal Zaidan", "Business Administration", 2, "Approved"],
  ["Murad Taha", "Engineering", 3, "Rejected"],
  ["Sireen Awad", "Architecture", 3, "Pending"],
  ["Basel Amer", "Information Technology", 3, "Approved"],
  ["Maysa Rashid", "Computer Science", 4, "Approved"],
  ["Tamer Odeh", "Engineering", 4, "Approved"],
  ["Lubna Qasim", "Nursing", 5, "Approved"],
  ["Fares Younes", "Business Administration", 5, "Pending"],
  ["Ghada Saleh", "Information Technology", 6, "Approved"],
  ["Nizar Badran", "Architecture", 6, "Rejected"],
  ["Wafa Hamdan", "Nursing", 7, "Approved"],
  ["Hadi Masri", "Computer Science", 8, "Approved"],
  ["Rasha Nasser", "Business Administration", 8, "Approved"],
  ["Saif Darwish", "Engineering", 9, "Approved"],
  ["Abeer Sabbagh", "Architecture", 10, "Approved"],
  ["Ihab Suleiman", "Information Technology", 11, "Rejected"],
  ["Rima Shaheen", "Nursing", 12, "Approved"],
  ["Nidal Jaber", "Computer Science", 13, "Approved"],
];

export const registrations = rows.map(([name, department, days, status], index) => ({
  id: `REG-${526 - index}`,
  name,
  department,
  submittedAt: daysAgo(days),
  status,
}));
