import { useEffect, useId, useRef, useState } from "react";
import { LuCheck, LuChevronDown, LuGlobe } from "react-icons/lu";
import { languages } from "../../i18n/languages";
import { useLanguage } from "../../i18n/useLanguage";
import "./style.css";

export default function LanguageSwitcher({ tone = "dark" }) {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const menuId = useId();
  const current = languages.find((item) => item.code === language);

  // Start on the current language, and close on a click anywhere else
  useEffect(() => {
    if (!open) return;
    menuRef.current.querySelector('[aria-checked="true"]').focus();

    const onPointerDown = (event) => {
      if (!rootRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    buttonRef.current.focus();
  };

  const handleSelect = (code) => {
    setLanguage(code);
    close();
  };

  const handleMenuKeyDown = (event) => {
    if (event.key === "Escape") {
      close();
      return;
    }
    if (event.key === "Tab") {
      setOpen(false);
      return;
    }

    const items = [...menuRef.current.children];
    const index = items.indexOf(document.activeElement);
    const target = {
      ArrowDown: (index + 1) % items.length,
      ArrowUp: (index - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    items[target].focus();
  };

  return (
    <div ref={rootRef} className={`language-switcher language-switcher--${tone}`}>
      <button
        ref={buttonRef}
        type="button"
        className="language-switcher__button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`${t("language.label")}: ${current.name}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <LuGlobe className="language-switcher__globe" aria-hidden="true" />
        <span className="language-switcher__name">{current.name}</span>
        <LuChevronDown className="language-switcher__chevron" aria-hidden="true" />
      </button>

      {open && (
        <div
          ref={menuRef}
          id={menuId}
          className="language-switcher__menu"
          role="menu"
          aria-label={t("language.label")}
          onKeyDown={handleMenuKeyDown}
        >
          {languages.map((item) => (
            <button
              key={item.code}
              type="button"
              role="menuitemradio"
              aria-checked={item.code === language}
              tabIndex={-1}
              lang={item.code}
              className="language-switcher__item"
              onClick={() => handleSelect(item.code)}
            >
              <span className="language-switcher__code" aria-hidden="true">
                {item.short}
              </span>
              <span className="language-switcher__item-name">{item.name}</span>
              {item.code === language && <LuCheck aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
