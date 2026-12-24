import { useRef, useState } from "react";
import { LiaUniversitySolid } from "react-icons/lia";
import { LuCircleAlert, LuEye, LuEyeOff } from "react-icons/lu";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { isSignedIn, signIn } from "../../../auth/session";
import LanguageSwitcher from "../../../components/LanguageSwitcher";
import { demoAccount } from "../../../data/demoAccount";
import { useLanguage } from "../../../i18n/useLanguage";
import CopyValue from "./CopyValue";
import "./style.css";

export default function LoginPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { t } = useLanguage();
  const emailRef = useRef(null);
  const submitRef = useRef(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const destination = state?.from ?? "/";

  if (isSignedIn()) return <Navigate to={destination} replace />;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (signIn(email, password)) {
      navigate(destination, { replace: true });
      return;
    }
    setError(
      email.trim() && password ? "login.errorWrong" : "login.errorEmpty",
    );
    emailRef.current?.focus();
  };

  const fillDemoAccount = () => {
    setEmail(demoAccount.email);
    setPassword(demoAccount.password);
    setError("");
    submitRef.current?.focus();
  };

  return (
    <div className="login">
      <div className="login__brand">
        <div className="login__logo">
          <span className="login__logo-mark">
            <LiaUniversitySolid aria-hidden="true" />
          </span>
          <span className="login__logo-name">{t("app.name")}</span>
        </div>
        <p className="login__tagline">{t("app.tagline")}</p>
        <LiaUniversitySolid className="login__watermark" aria-hidden="true" />
      </div>

      <main className="login__main">
        <form className="login__form" onSubmit={handleSubmit} noValidate>
          <div className="login__title">
            <h1>{t("login.title")}</h1>
            <LanguageSwitcher tone="light" />
          </div>
          <p className="login__hint">{t("login.hint")}</p>

          {error && (
            <p className="login__error" id="login-error" role="alert">
              <LuCircleAlert aria-hidden="true" />
              {t(error)}
            </p>
          )}

          <label htmlFor="login-email">{t("login.email")}</label>
          <input
            id="login-email"
            ref={emailRef}
            type="email"
            dir="ltr"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "login-error" : undefined}
          />

          <label htmlFor="login-password">{t("login.password")}</label>
          <div className="login__password" dir="ltr">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "login-error" : undefined}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={t(showPassword ? "login.hidePassword" : "login.showPassword")}
            >
              {showPassword ? <LuEyeOff /> : <LuEye />}
            </button>
          </div>

          <button ref={submitRef} type="submit" className="btn btn--primary login__submit">
            {t("login.submit")}
          </button>

          <section className="login__demo" aria-labelledby="demo-title">
            <h2 id="demo-title">{t("login.demoTitle")}</h2>
            <dl>
              <div>
                <dt>{t("login.email")}</dt>
                <dd>
                  <CopyValue label={t("login.copyEmail")} value={demoAccount.email} />
                </dd>
              </div>
              <div>
                <dt>{t("login.password")}</dt>
                <dd>
                  <CopyValue label={t("login.copyPassword")} value={demoAccount.password} />
                </dd>
              </div>
            </dl>
            <button type="button" className="btn btn--secondary" onClick={fillDemoAccount}>
              {t("login.fill")}
            </button>
          </section>
        </form>
      </main>
    </div>
  );
}
