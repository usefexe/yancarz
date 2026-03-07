export default function ReservationsTab() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold mb-4">Mes réservations</h2>

      {/* Active Reservation */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src="/dacia.jpg"
                alt="Dacia Duster"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                    Dacia Duster
                  </h3>

                  <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 px-2 py-1 mt-1 w-fit">
                    <img
                      alt="Agency Logo"
                      className="h-4 w-4 rounded-sm"
                      src="https://placehold.co/32x32/10a24b/ffffff/png?text=Y"
                    />
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">
                      YAAN EXPRESS
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-lg text-sm font-medium w-fit">
                  <span className="material-symbols-outlined text-sm">
                    check_circle
                  </span>
                  Confirmée
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary">
                    calendar_today
                  </span>
                  <span>12 Mars 2026 à 09:00</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary">
                    event
                  </span>
                  <span>15 Mars 2026 à 18:00</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-xs text-slate-500">Référence</span>
                  <p className="font-mono font-medium text-slate-900 dark:text-white">
                    YAAN-34821
                  </p>
                </div>

                <div>
                  <span className="text-xs text-slate-500">Total</span>
                  <p className="font-bold text-primary">1,620 MAD</p>
                </div>

                <div className="flex-1"></div>

                <div className="flex gap-2">
                  <button className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <span className="material-symbols-outlined align-middle text-sm mr-1">
                      download
                    </span>
                    Facture
                  </button>

                  <button className="px-4 py-2 border border-red-200 dark:border-red-800 text-red-500 rounded-lg text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                    <span className="material-symbols-outlined align-middle text-sm mr-1">
                      close
                    </span>
                    Annuler
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Past Reservation */}
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden opacity-80">
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src="/clio.jpg"
                alt="Renault Clio"
                className="h-full w-full object-cover grayscale"
              />
            </div>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                    Renault Clio 5
                  </h3>

                  <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 px-2 py-1 mt-1 w-fit">
                    <img
                      alt="Agency Logo"
                      className="h-4 w-4 rounded-sm"
                      src="https://placehold.co/32x32/2563eb/ffffff/png?text=B"
                    />
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">
                      BUDGET MAROC
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-sm font-medium w-fit">
                  <span className="material-symbols-outlined text-sm">check</span>
                  Terminée
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-xs text-slate-500">Référence</span>
                  <p className="font-mono font-medium text-slate-700 dark:text-slate-300">
                    YAAN-32451
                  </p>
                </div>

                <div>
                  <span className="text-xs text-slate-500">Total</span>
                  <p className="font-medium text-slate-700 dark:text-slate-300">
                    885 MAD
                  </p>
                </div>

                <div className="flex-1"></div>

                <div className="flex gap-2">
                  <button className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <span className="material-symbols-outlined align-middle text-sm mr-1">
                      download
                    </span>
                    Facture
                  </button>

                  <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                    <span className="material-symbols-outlined align-middle text-sm mr-1">
                      replay
                    </span>
                    Relouer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}