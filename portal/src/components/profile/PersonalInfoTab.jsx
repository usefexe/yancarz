import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/authSlice";

export default function PersonalInfoTab() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleLogout() {
    dispatch(logout());
    navigate("/login");
  }

  return (
    <div className="space-y-6">
      <h2 className="mb-4 text-xl font-bold">Mon profil</h2>

      <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <form className="space-y-6">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-6 dark:border-slate-800">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-xl font-bold text-white">
              MA
            </div>
            <div>
              <button
                type="button"
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                Changer la photo
              </button>
              <p className="mt-2 text-xs text-slate-500">JPG, PNG. Max 2 Mo.</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Prénom
              </label>
              <input
                type="text"
                defaultValue="Mohammed"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Nom
              </label>
              <input
                type="text"
                defaultValue="Alami"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Email
            </label>
            <input
              type="email"
              defaultValue="m.alami@email.com"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Téléphone
            </label>
            <input
              type="tel"
              defaultValue="+212 612-345678"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

                  <div className="flex gap-4 pt-4">
            <button
              type="button"
              className="px-6 py-3 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              Enregistrer
            </button>
                        <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap- rounded-xl border border-red-300 bg-white px-6 py-3 font-medium text-red-600 transition-colors ml-60 hover:bg-red-50 dark:border-red-800 dark:bg-transparent dark:text-red-400 dark:hover:bg-red-900/20"
            >
              <span className="material-symbols-outlined text-lg">logout</span>
              Déconnexion
            </button>

          </div>
        </form>
      </div>
    </div>
  );
}