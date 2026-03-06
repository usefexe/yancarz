import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 md:px-10 py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full mb-6">
          <span className="material-symbols-outlined text-green-500 text-6xl">check_circle</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-4">
          Réservation confirmée !
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Votre réservation a été enregistrée avec succès.
        </p>
      </div>

      <div className="bg-primary/10 rounded-2xl p-8 mb-10 text-center border border-primary/20">
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Référence de réservation</p>
        <p className="text-4xl md:text-5xl font-black text-primary tracking-wider">YAAN-34821</p>
        <p className="text-sm text-slate-500 mt-3">Conservez cette référence</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          to="/profile"
          className="flex-1 px-6 py-4 bg-primary text-white rounded-xl font-bold text-center hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
        >
          <span className="material-symbols-outlined align-middle mr-2">list</span>
          Voir mes réservations
        </Link>

        <Link
          to="/"
          className="flex-1 px-6 py-4 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-medium text-center hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <span className="material-symbols-outlined align-middle mr-2">home</span>
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}