export default function ProfileSidebar({ activeTab, setActiveTab }) {
  const tabs = [
    {
      key: "reservations",
      label: "Mes réservations",
      icon: "calendar_month",
    },
    {
      key: "profile",
      label: "Mon profil",
      icon: "person",
    },
    {
      key: "documents",
      label: "Mes documents",
      icon: "description",
    },
    {
      key: "preferences",
      label: "Préférences",
      icon: "settings",
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden sticky top-24">
      {/* User Info */}
      <div className="p-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold">
            MA
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white">
              Mohammed Alami
            </p>
            <p className="text-sm text-slate-500">m.alami@email.com</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors mt-1 ${
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              <span className="material-symbols-outlined">{tab.icon}</span>
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}