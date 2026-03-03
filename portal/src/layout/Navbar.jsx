import { NavLink } from "react-router-dom";

const linkBase =
  "text-sm font-medium hover:text-primary transition-colors";

const navLink = ({ isActive }) =>
  isActive ? "text-sm font-medium text-primary" : linkBase;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-2 text-primary" >
          <span className="material-symbols-outlined text-3xl font-bold">
            directions_car
          </span>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            YaanCarz
          </h2>
        </NavLink>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={navLink} >Accueil</NavLink>
          <NavLink to="/search" className={navLink}>Réserver</NavLink>
          <NavLink to="/agences" className={navLink}>Agences</NavLink>
          <NavLink to="/profile" className={navLink}>Mes Réservations</NavLink>
        </nav>

        <div className="flex items-center gap-4">
          <NavLink
            to="/login"
            className="flex items-center justify-center rounded-xl bg-primary px-5 py-2 text-sm font-bold text-white hover:bg-primary/90 transition-all"
          >
            Connexion
          </NavLink>
        </div>
      </div>
    </header>
  );
}