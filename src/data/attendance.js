import { createRandom } from "./random";
import { students } from "./students";

// Present + Late = 1,890 of 2,350 students (80.4%)
const PRESENT = 1742;
const LATE = 148;
const EXCUSED = 96;

const clock = (minutes) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

const generateAttendance = () => {
  const random = createRandom(77);
  const shuffled = random.shuffle(students);
  // Inactive students go last, so they are always absent
  const ordered = [
    ...shuffled.filter((student) => student.status === "Active"),
    ...shuffled.filter((student) => student.status === "Inactive"),
  ];

  const records = new Map();
  ordered.forEach((student, index) => {
    let status = "Absent";
    let checkIn = "—";
    if (index < PRESENT) {
      status = "Present";
      checkIn = clock(random.int(7 * 60 + 30, 8 * 60));
    } else if (index < PRESENT + LATE) {
      status = "Late";
      checkIn = clock(random.int(8 * 60 + 5, 8 * 60 + 50));
    } else if (index < PRESENT + LATE + EXCUSED) {
      status = "Excused";
    }
    records.set(student.id, { status, checkIn });
  });

  return students.map((student) => ({ ...student, ...records.get(student.id) }));
};

export const attendance = generateAttendance();
export const attendedToday = PRESENT + LATE;
