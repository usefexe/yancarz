export default function DocumentsTab() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold mb-4">Mes documents</h2>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border dark:border-slate-700 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">id_card</span>
              </div>
              <div>
                <h3 className="font-medium">Permis de conduire</h3>
                <p className="text-sm text-slate-500">
                  N° 12/345678 · Valide jusqu'au 15/05/2028
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-lg text-sm">
              <span className="material-symbols-outlined text-sm">
                check_circle
              </span>
              Vérifié
            </span>
          </div>

          <div className="flex items-center justify-between p-4 border dark:border-slate-700 rounded-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">badge</span>
              </div>
              <div>
                <h3 className="font-medium">Carte d'identité</h3>
                <p className="text-sm text-slate-500">N° AB123456</p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-lg text-sm">
              <span className="material-symbols-outlined text-sm">
                check_circle
              </span>
              Vérifié
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}