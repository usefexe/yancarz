import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import LanguageMenu from "../components/LanguageMenu";

const linkBase =
  "text-sm font-medium text-slate-700 transition-colors hover:text-primary dark:text-slate-200 dark:hover:text-primary";

const navLink = ({ isActive }) =>
  isActive
    ? "text-sm font-medium text-primary"
    : linkBase;

function getInitials(name) {
  if (!name) return "P";
  const parts = name.trim().split(" ").filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export default function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { t, i18n } = useTranslation();

  const isRTL = i18n.language === "ar";

  function handleProfileClick() {
    if (isAuthenticated) {
      navigate("/profile?tab=profile");
    } else {
      navigate("/login");
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-background-dark/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid h-20 grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Left */}
          <div className={`flex min-w-0 ${isRTL ? "justify-end" : "justify-start"}`}>
            <NavLink
              to="/"
              className="inline-flex items-center text-primary"
            >
              <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                YanCarz
              </h2>
            </NavLink>
          </div>

          {/* Center */}
          <nav className="hidden md:flex items-center justify-center gap-8 whitespace-nowrap">
            <NavLink to="/" className={navLink}>
              {t("nav.home")}
            </NavLink>

            <NavLink to="/search" className={navLink}>
              {t("nav.book")}
            </NavLink>

            <NavLink to="/agences" className={navLink}>
              {t("nav.agencies")}
            </NavLink>

            {isAuthenticated && (
              <NavLink to="/profile?tab=reservations" className={navLink}>
                {t("nav.reservations")}
              </NavLink>
            )}
          </nav>

          {/* Right */}
          <div
            className={`flex min-w-0 items-center gap-3 ${
              isRTL ? "justify-start" : "justify-end"
            }`}
          >
            <LanguageMenu />

            <button
              type="button"
              onClick={handleProfileClick}
              className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-2 py-1.5 transition-all hover:border-primary hover:bg-primary/5 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-primary dark:hover:bg-slate-800"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {isAuthenticated ? getInitials(user?.name) : "P"}
              </div>

              <div className="hidden sm:flex min-w-0 flex-col items-start pr-2">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {isAuthenticated ? t("nav.account") : t("nav.clientArea")}
                </span>

                <span className="max-w-[120px] truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {isAuthenticated
                    ? user?.name || t("nav.profile")
                    : t("nav.profile")}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}