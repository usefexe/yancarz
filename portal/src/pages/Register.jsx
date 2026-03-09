import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    // Demo mode
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: "Mohammed Alami",
        email: "m.alami@email.com",
      })
    );

    navigate("/profile");
  }

  return (
    <main className="relative flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden bg-background-light px-4 py-12 dark:bg-background-dark">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-80px] top-[-80px] h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-[-100px] right-[-60px] h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative w-full max-w-2xl">
        <div className="rounded-[28px] border border-slate-200/70 bg-white/95 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 sm:p-10">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <span className="material-symbols-outlined text-4xl text-primary">
                person_add
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Créer un compte
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-slate-500 dark:text-slate-400">
              Rejoignez{" "}
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                YaanCarz
              </span>{" "}
              et gérez vos réservations facilement
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Prénom
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    person
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Mohammed"
                    className="h-14 w-full rounded-full border border-slate-200 bg-slate-50 pl-12 pr-4 text-base text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Nom
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    badge
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Alami"
                    className="h-14 w-full rounded-full border border-slate-200 bg-slate-50 pl-12 pr-4 text-base text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Adresse email
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  mail
                </span>
                <input
                  type="email"
                  required
                  placeholder="votre@email.com"
                  className="h-14 w-full rounded-full border border-slate-200 bg-slate-50 pl-12 pr-4 text-base text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Téléphone
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  call
                </span>
                <input
                  type="tel"
                  required
                  placeholder="+212 6 12 34 56 78"
                  className="h-14 w-full rounded-full border border-slate-200 bg-slate-50 pl-12 pr-4 text-base text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Mot de passe
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    lock
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="h-14 w-full rounded-full border border-slate-200 bg-slate-50 pl-12 pr-4 text-base text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Confirmer le mot de passe
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    lock_reset
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="h-14 w-full rounded-full border border-slate-200 bg-slate-50 pl-12 pr-4 text-base text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-3 pt-1">
              <input
                type="checkbox"
                required
                className="mt-1 h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
              />
              <span className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                J&apos;accepte les{" "}
                <button
                  type="button"
                  className="font-medium text-primary hover:underline"
                >
                  conditions générales
                </button>{" "}
                et la{" "}
                <button
                  type="button"
                  className="font-medium text-primary hover:underline"
                >
                  politique de confidentialité
                </button>
                .
              </span>
            </label>

            <button
              type="submit"
              className="h-14 w-full rounded-full bg-primary text-lg font-bold text-white shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90 active:translate-y-0"
            >
              Créer mon compte
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-7">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-700" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-sm text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                Ou continuer avec
              </span>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-3">
            <button
              type="button"
              className="flex h-13 w-full items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-4 font-medium text-slate-700 transition-all hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="h-5 w-5"
              />
              Continuer avec Google
            </button>

            <button
              type="button"
              className="flex h-13 w-full items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-4 font-medium text-slate-700 transition-all hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <span className="material-symbols-outlined text-blue-600">
                facebook
              </span>
              Continuer avec Facebook
            </button>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Vous avez déjà un compte ?{" "}
              <Link
                to="/login"
                className="font-semibold text-primary hover:underline"
              >
                Se connecter
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-5 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            <span className="material-symbols-outlined mr-1 align-middle text-base text-primary">
              info
            </span>
            Mode démo : cliquez sur{" "}
            <span className="font-semibold text-primary">Créer mon compte</span>
          </p>
        </div>
      </div>
    </main>
  );
}