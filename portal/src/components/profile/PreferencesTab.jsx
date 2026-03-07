export default function PreferencesTab() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold mb-4">Préférences</h2>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
        <div className="space-y-6">
          <div>
            <h3 className="font-medium mb-4">Notifications</h3>

            <div className="space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-slate-700 dark:text-slate-300">
                  Emails de confirmation
                </span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded border-slate-300 text-primary focus:ring-primary"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-slate-700 dark:text-slate-300">
                  Rappels de location
                </span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded border-slate-300 text-primary focus:ring-primary"
                />
              </label>

              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-slate-700 dark:text-slate-300">
                  Offres promotionnelles
                </span>
                <input
                  type="checkbox"
                  className="rounded border-slate-300 text-primary focus:ring-primary"
                />
              </label>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
            <h3 className="font-medium mb-4">Langue et région</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-500 mb-2">Langue</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
                  <option value="fr">Français</option>
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-slate-500 mb-2">Devise</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
                  <option value="mad">MAD (Dirham marocain)</option>
                  <option value="eur">EUR (Euro)</option>
                  <option value="usd">USD (Dollar)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
            <button className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors">
              Enregistrer les préférences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}