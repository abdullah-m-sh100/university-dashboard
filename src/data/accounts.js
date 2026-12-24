import { createRandom, daysAgo } from "./random";
import { students } from "./students";

const random = createRandom(404);

export const accounts = students.map((student) => {
  const isNew = student.status === "Active" && random.next() < 0.03;
  const isSuspended = student.status === "Inactive";
  const days = isSuspended ? random.int(60, 240) : random.int(0, 14);
  // 0 = has never signed in
  const lastLoginAt = isNew ? 0 : daysAgo(days);

  return {
    id: student.id,
    name: student.name,
    avatar: student.avatar,
    username: student.email.split("@")[0],
    lastLoginAt,
    status: isNew ? "Pending" : isSuspended ? "Suspended" : "Active",
  };
});
