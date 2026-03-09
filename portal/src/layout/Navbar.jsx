import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const linkBase = "text-sm font-medium hover:text-primary transition-colors";

const navLink = ({ isActive }) =>
  isActive ? "text-sm font-medium text-primary" : linkBase;

function getInitials(name) {
  if (!name) return "P";
  const parts = name.trim().split(" ").filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export default function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  function handleProfileClick() {
    if (isAuthenticated) {
      navigate("/profile?tab=profile");
    } else {
      navigate("/login");
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-background-dark/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-2 text-primary">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            YanCarz
          </h2>
        </NavLink>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={navLink}>
            Accueil
          </NavLink>

          <NavLink to="/search" className={navLink}>
            Réserver
          </NavLink>

          <NavLink to="/agences" className={navLink}>
            Agences
          </NavLink>

          {isAuthenticated && (
            <NavLink to="/profile?tab=reservations" className={navLink}>
              Mes Réservations
            </NavLink>
          )}
        </nav>

        <button
          type="button"
          onClick={handleProfileClick}
          className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-2 py-1.5 transition-all hover:border-primary hover:bg-primary/5 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-primary dark:hover:bg-slate-800"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
            {isAuthenticated ? getInitials(user?.name) : "P"}
          </div>

          <div className="hidden sm:flex flex-col items-start pr-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {isAuthenticated ? "Mon compte" : "Espace client"}
            </span>
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              {isAuthenticated ? user?.name || "Profile" : "Profile"}
            </span>
          </div>
        </button>
      </div>
    </header>
  );
}