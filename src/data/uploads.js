import { courses } from "./courses";
import { createRandom, daysAgo } from "./random";

const random = createRandom(32);
const TOTAL_UPLOADS = 32;

const kinds = [
  { file: "Syllabus.pdf", type: "PDF", min: 180, max: 900 },
  { file: "Lecture-Notes.pdf", type: "PDF", min: 900, max: 6400 },
  { file: "Slides.pptx", type: "Slides", min: 2400, max: 18000 },
  { file: "Midterm-Grades.xlsx", type: "Sheet", min: 40, max: 320 },
  { file: "Assignment.docx", type: "Document", min: 60, max: 700 },
];

export const uploads = Array.from({ length: TOTAL_UPLOADS }, (_, index) => {
  const course = courses[index % courses.length];
  const kind = kinds[(index + Math.floor(index / courses.length)) % kinds.length];

  return {
    id: `FILE-${301 + index}`,
    name: `${course.id}-${kind.file}`,
    uploadedBy: course.instructor,
    type: kind.type,
    sizeKb: random.int(kind.min, kind.max),
    // Newest first, all within the last week
    uploadedAt: daysAgo(Math.floor(index / 5)),
    status: index < 3 ? "Processing" : index === 11 || index === 24 ? "Failed" : "Ready",
  };
});
