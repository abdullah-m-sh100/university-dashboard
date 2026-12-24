import { LuMapPin, LuUser } from "react-icons/lu";
import { courses } from "../../../data/courses";
import { useLanguage } from "../../../i18n/useLanguage";
import "./style.css";

// Sunday to Thursday
const week = [0, 1, 2, 3, 4].map((day) =>
  courses
    .filter((course) => course.day === day)
    .sort((a, b) => a.start.localeCompare(b.start)),
);

export default function SchedulePage() {
  const { t, translateName, translateTerm, translateRoom } = useLanguage();
  const today = new Date().getDay();

  return (
    <section className="schedule">
      <div className="schedule__intro">
        <h1>{t("schedule.title")}</h1>
        <p>{t("schedule.intro", { count: courses.length })}</p>
      </div>

      <div className="schedule__days">
        {week.map((classes, day) => (
          <section key={day} className="schedule__day">
            <h2 className={`schedule__day-name${day === today ? " schedule__day-name--today" : ""}`}>
              {t(`schedule.day${day}`)}
              {day === today && <span>{t("schedule.today")}</span>}
            </h2>
            <ul className="schedule__classes">
              {classes.map((item) => (
                <li key={item.id} className="schedule__class">
                  <p className="schedule__time">
                    {item.start} – {item.end}
                  </p>
                  <h3>{translateTerm(item.name)}</h3>
                  <p className="schedule__code">{item.id}</p>
                  <p className="schedule__meta">
                    <LuMapPin aria-hidden="true" />
                    {translateRoom(item.room)}
                  </p>
                  <p className="schedule__meta">
                    <LuUser aria-hidden="true" />
                    {translateName(item.instructor)}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
