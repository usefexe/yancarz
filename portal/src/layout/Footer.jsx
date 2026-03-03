import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 text-primary mb-6">
              <span className="material-symbols-outlined text-2xl">
                directions_car
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                YaanCarz
              </h2>
            </Link>
            <p className="text-slate-500 max-w-xs text-sm">
              Le premier comparateur de location de voitures multi-agences au Maroc.
              Trouvez le meilleur prix en un clic.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-slate-900 dark:text-white">Liens rapides</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link className="hover:text-primary transition-colors" to="/">Accueil</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/search">Réserver</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/agences">Agences</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/profile">Mes Réservations</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-slate-900 dark:text-white">Légal</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a className="hover:text-primary transition-colors" href="#">À propos</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Conditions</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Politique de confidentialité</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-100 dark:border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© 2024 YaanCarz. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a className="hover:text-slate-600" href="#">Facebook</a>
            <a className="hover:text-slate-600" href="#">Instagram</a>
            <a className="hover:text-slate-600" href="#">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}