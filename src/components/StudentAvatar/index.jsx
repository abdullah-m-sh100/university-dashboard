import { useState } from "react";
import "./style.css";

const getInitials = (name) => {
  const parts = name.trim().split(/\s+/);
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  const initials = `${parts[0]?.[0] ?? ""}${last}`.toUpperCase();
  // Arabic letters would join into a word without a space between them
  return /[\u0600-\u06ff]/.test(initials) ? [...initials].join(" ") : initials;
};

/* Initials show while the photo loads, and stay if it fails */
export default function StudentAvatar({ name, src }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="student-avatar" aria-hidden="true">
      {getInitials(name)}
      {src && !failed && (
        <img src={src} alt="" onError={() => setFailed(true)} />
      )}
    </span>
  );
}
