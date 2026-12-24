import "./style.css";

/* Shared full-page message: empty sections, unknown URLs and errors */
export default function PageState({ icon, title, message, tone = "brand", role, children }) {
  return (
    <section className={`page-state page-state--${tone}`} role={role}>
      <div className="page-state__icon" aria-hidden="true">
        {icon}
      </div>
      <h1 className="page-state__title">{title}</h1>
      <p className="page-state__message">{message}</p>
      {children && <div className="page-state__actions">{children}</div>}
    </section>
  );
}
