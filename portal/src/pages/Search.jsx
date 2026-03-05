import { Link, useSearchParams } from "react-router-dom";

const CARS = [
  {
    id: 1,
    category: "SUV",
    fuel: "Diesel",
    name: "Dacia Duster",
    agency: "YaanExpress",
    agencyLogo: "https://placehold.co/32x32/10a24b/ffffff/png?text=Y",
    rating: 4.6,
    reviews: 128,
    pricePerDay: 450,
    total: 1350,
    promo: null,
    imageGradient: "from-slate-300 to-slate-400",
    specs: [
      { icon: "group", label: "5" },
      { icon: "settings", label: "Manu." },
      { icon: "luggage", label: "2" },
      { icon: "ac_unit", label: "Oui" },
    ],
  },
  {
    id: 2,
    category: "CITADINE",
    fuel: "Diesel",
    name: "Renault Clio 5",
    agency: "Budget Maroc",
    agencyLogo: "https://placehold.co/32x32/2563eb/ffffff/png?text=B",
    rating: 4.8,
    reviews: 85,
    pricePerDay: 295,
    total: 885,
    promo: { label: "PROMO -15%", oldPrice: 350 },
    imageGradient: "from-blue-300 to-blue-400",
    specs: [
      { icon: "group", label: "5" },
      { icon: "settings", label: "Manu." },
      { icon: "luggage", label: "1" },
      { icon: "verified", label: "Annulation Gratuite", highlight: true },
    ],
  },
  {
    id: 3,
    category: "PREMIUM SUV",
    fuel: "Diesel",
    name: "VW Tiguan R-Line",
    agency: "Hertz Morocco",
    agencyLogo: "https://placehold.co/32x32/dc2626/ffffff/png?text=H",
    rating: 4.9,
    reviews: 42,
    pricePerDay: 850,
    total: 2550,
    promo: null,
    imageGradient: "from-gray-400 to-gray-500",
    specs: [
      { icon: "group", label: "5" },
      { icon: "settings_input_component", label: "Auto.", highlight: true },
      { icon: "luggage", label: "3" },
      { icon: "no_food", label: "Hybride" },
    ],
  },
  {
    id: 4,
    category: "CITADINE",
    fuel: "Essence",
    name: "Hyundai i10",
    agency: "Roc-a-Car",
    agencyLogo: "https://placehold.co/32x32/f59e0b/ffffff/png?text=R",
    rating: 4.5,
    reviews: 210,
    pricePerDay: 250,
    total: 750,
    promo: null,
    imageGradient: "from-red-300 to-pink-400",
    specs: [
      { icon: "group", label: "4" },
      { icon: "settings", label: "Manu." },
      { icon: "luggage", label: "1" },
      { icon: "ac_unit", label: "Oui" },
    ],
  },
];

function formatDateRange(from, to) {
  if (!from || !to) return "Du — au —";
  const [yf, mf, df] = from.split("-");
  const [yt, mt, dt] = to.split("-");
  return `Du ${df}/${mf}/${yf} au ${dt}/${mt}/${yt}`;
}

export default function Search() {
  const [sp] = useSearchParams();

  const city = sp.get("city") || "Casablanca";
  const from = sp.get("from") || "2026-03-12";
  const to = sp.get("to") || "2026-03-15";
  const fromTime = sp.get("fromTime") || "09:00";
  const toTime = sp.get("toTime") || "18:00";

  const dateRangeLabel = formatDateRange(from, to);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Sidebar Filters */}
      <aside className="hidden w-64 flex-shrink-0 lg:block">
        <div className="sticky top-24 space-y-8">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Filtres</h3>
              <button className="text-xs font-semibold text-primary" type="button">
                Réinitialiser
              </button>
            </div>
            <p className="mt-1 text-sm text-slate-500">{CARS.length} véhicules disponibles</p>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Prix par jour (MAD)
            </h4>
            <div className="px-2">
              <div className="relative h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="absolute inset-y-0 left-1/4 right-1/4 rounded-full bg-primary"></div>
                <div className="absolute left-1/4 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-2 border-primary bg-white shadow-sm"></div>
                <div className="absolute left-3/4 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-2 border-primary bg-white shadow-sm"></div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs font-medium">
                <span>250 MAD</span>
                <span>1500 MAD</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Transmission</h4>
              <div className="space-y-2">
                <label className="group flex cursor-pointer items-center gap-3">
                  <input className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-sm transition-colors group-hover:text-primary">Automatique</span>
                </label>
                <label className="group flex cursor-pointer items-center gap-3">
                  <input defaultChecked className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-sm transition-colors group-hover:text-primary">Manuelle</span>
                </label>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Carburant</h4>
              <div className="space-y-2">
                <label className="flex cursor-pointer items-center gap-3">
                  <input defaultChecked className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-sm">Diesel</span>
                </label>
                <label className="flex cursor-pointer items-center gap-3">
                  <input className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-sm">Essence</span>
                </label>
                <label className="flex cursor-pointer items-center gap-3">
                  <input className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary" type="checkbox" />
                  <span className="text-sm">Hybride / Électrique</span>
                </label>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Catégorie</h4>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" className="flex flex-col items-center justify-center rounded-lg border border-slate-200 p-2 transition-colors hover:border-primary dark:border-slate-800">
                  <span className="material-symbols-outlined text-xl">directions_car</span>
                  <span className="mt-1 text-[10px]">Citadine</span>
                </button>
                <button type="button" className="flex flex-col items-center justify-center rounded-lg border-2 border-primary bg-primary/5 p-2 transition-colors dark:border-primary/50">
                  <span className="material-symbols-outlined text-xl text-primary">minor_crash</span>
                  <span className="mt-1 text-[10px] font-bold text-primary">SUV</span>
                </button>
                <button type="button" className="flex flex-col items-center justify-center rounded-lg border border-slate-200 p-2 transition-colors hover:border-primary dark:border-slate-800">
                  <span className="material-symbols-outlined text-xl">airport_shuttle</span>
                  <span className="mt-1 text-[10px]">Utilitaire</span>
                </button>
                <button type="button" className="flex flex-col items-center justify-center rounded-lg border border-slate-200 p-2 transition-colors hover:border-primary dark:border-slate-800">
                  <span className="material-symbols-outlined text-xl">sports_motorsports</span>
                  <span className="mt-1 text-[10px]">Luxe</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Plus d'options</h4>
              <label className="flex cursor-pointer items-center gap-3">
                <div className="relative inline-flex cursor-pointer items-center">
                  <input defaultChecked className="peer sr-only" type="checkbox" />
                  <div className="h-6 w-11 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white dark:bg-slate-700"></div>
                </div>
                <span className="text-sm">Annulation gratuite</span>
              </label>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <section className="flex-1">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {city} : {CARS.length} véhicules trouvés
            </h1>
            <p className="text-slate-500">
              {dateRangeLabel} ({fromTime} → {toTime})
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-500">Trier par:</span>
            <select
              defaultValue="relevance"
              className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold shadow-sm dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="relevance">Pertinence</option>
              <option value="price-low">Prix : Bas à Haut</option>
              <option value="price-high">Prix : Haut à Bas</option>
              <option value="rating">Meilleure Note</option>
              <option value="popularity">Populaire</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CARS.map((car) => (
            <article
              key={car.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <div className={`h-full w-full bg-gradient-to-br ${car.imageGradient} transition-transform duration-500 group-hover:scale-105`} />
                {car.promo?.label ? (
                  <div className="absolute left-3 top-3 rounded-md bg-primary px-2 py-1 text-[10px] font-bold text-white shadow-sm">
                    {car.promo.label}
                  </div>
                ) : null}
                <button
                  type="button"
                  className="absolute right-3 top-3 cursor-pointer rounded-full bg-white/90 p-1.5 text-slate-400 shadow-sm hover:text-primary dark:bg-slate-800/90"
                  aria-label="favorite"
                >
                  <span className="material-symbols-outlined text-lg leading-none">favorite</span>
                </button>
                <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                  <span className="material-symbols-outlined text-[12px] text-yellow-400">star</span>
                  {car.rating} ({car.reviews} avis)
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{car.category}</span>
                      <span className="h-1 w-1 rounded-full bg-slate-300" />
                      <span className="text-[10px] font-bold text-slate-400">{car.fuel}</span>
                    </div>
                    <h3 className="mt-1 text-lg font-bold">{car.name}</h3>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2 py-1 dark:bg-slate-800">
                    <img alt="Agency Logo" className="h-4 w-4 rounded-sm" src={car.agencyLogo} />
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">{car.agency}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-slate-500">
                  {car.specs.map((s, idx) => (
                    <div key={`${car.id}-${idx}`} className={`flex items-center gap-1.5 ${s.highlight ? "text-primary" : ""}`}>
                      <span className="material-symbols-outlined text-lg">{s.icon}</span>
                      <span className={s.highlight ? "text-[10px] font-bold" : "text-xs"}>{s.label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <div className="flex items-end justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                    <div>
                      {car.promo?.oldPrice ? (
                        <p className="text-[10px] font-medium text-slate-400 line-through">{car.promo.oldPrice} MAD</p>
                      ) : (
                        <p className="text-[10px] font-medium text-slate-400">À partir de</p>
                      )}
                      <p className="text-xl font-bold text-primary">
                        {car.pricePerDay} MAD
                        <span className="text-xs font-normal text-slate-400">/jour</span>
                      </p>
                      <p className="text-[11px] font-semibold text-slate-500">Total : {car.total} MAD</p>
                    </div>

                    {/* IMPORTANT: match your route => details/:id */}
                    <Link
                      to={`/details/${car.id}?city=${encodeURIComponent(city)}&from=${from}&fromTime=${fromTime}&to=${to}&toTime=${toTime}`}
                      className="rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-primary/90"
                    >
                      Voir détails
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-2">
          <button type="button" className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white transition-all hover:border-primary dark:border-slate-700 dark:bg-slate-800">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button type="button" className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-bold text-white">
            1
          </button>
          <button type="button" className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white transition-all hover:border-primary dark:border-slate-700 dark:bg-slate-800">
            2
          </button>
          <button type="button" className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white transition-all hover:border-primary dark:border-slate-700 dark:bg-slate-800">
            3
          </button>
          <span className="px-2">...</span>
          <button type="button" className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white transition-all hover:border-primary dark:border-slate-700 dark:bg-slate-800">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </section>
    </main>
  );
}