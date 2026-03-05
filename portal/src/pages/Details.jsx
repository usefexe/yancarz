import { Link, useParams, useSearchParams } from "react-router-dom";

const CARS = [
  {
    id: 1,
    name: "Dacia Duster",
    category: "SUV",
    fuel: "Diesel",
    agency: "YaanExpress",
    agencyLogo: "https://placehold.co/32x32/10a24b/ffffff/png?text=Y",
    rating: 4.6,
    reviews: 128,
    pricePerDay: 450,
    total: 1350,
    imageGradient: "from-slate-300 to-slate-400",
    characteristics: [
      { label: "Transmission", value: "Manuelle", icon: "settings" },
      { label: "Carburant", value: "Diesel", icon: "local_gas_station" },
      { label: "Places", value: "5", icon: "group" },
      { label: "Climatisation", value: "Oui", icon: "ac_unit" },
      { label: "Kilométrage", value: "Illimité", icon: "route" },
    ],
    highlights: [
      "Annulation gratuite jusqu’à 24h avant le départ",
      "Assistance 24/7 incluse",
      "Paiement sécurisé",
    ],
  },
  {
    id: 2,
    name: "Renault Clio 5",
    category: "CITADINE",
    fuel: "Diesel",
    agency: "Budget Maroc",
    agencyLogo: "https://placehold.co/32x32/2563eb/ffffff/png?text=B",
    rating: 4.8,
    reviews: 85,
    pricePerDay: 295,
    total: 885,
    imageGradient: "from-blue-300 to-blue-400",
    characteristics: [
      { label: "Transmission", value: "Manuelle", icon: "settings" },
      { label: "Carburant", value: "Diesel", icon: "local_gas_station" },
      { label: "Places", value: "5", icon: "group" },
      { label: "Climatisation", value: "Oui", icon: "ac_unit" },
      { label: "Kilométrage", value: "200 km/jour", icon: "speed" },
    ],
    highlights: ["Offre promo -15%", "Annulation gratuite", "Service rapide en agence"],
  },
];

export default function Details() {
  const { id } = useParams();
  const [sp] = useSearchParams();

  const city = sp.get("city") || "Casablanca";
  const from = sp.get("from") || "2026-03-12";
  const to = sp.get("to") || "2026-03-15";
  const fromTime = sp.get("fromTime") || "09:00";
  const toTime = sp.get("toTime") || "18:00";

  const car = CARS.find((c) => String(c.id) === String(id)) || CARS[0];

  return (
    <main className="bg-background-light dark:bg-background-dark">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/search?city=${encodeURIComponent(city)}&from=${from}&fromTime=${fromTime}&to=${to}&toTime=${toTime}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary dark:text-slate-300"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            Retour aux résultats
          </Link>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="material-symbols-outlined mr-1 align-text-bottom text-lg text-primary">location_on</span>
            {city} — <span className="text-slate-500">{from} {fromTime} → {to} {toTime}</span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <section className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <div className={`h-full w-full bg-gradient-to-br ${car.imageGradient}`} />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                  <span className="material-symbols-outlined text-[14px] text-yellow-400">star</span>
                  {car.rating} ({car.reviews} avis)
                </div>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{car.category}</span>
                      <span className="h-1 w-1 rounded-full bg-slate-300" />
                      <span className="text-[10px] font-bold text-slate-400">{car.fuel}</span>
                    </div>
                    <h1 className="mt-2 text-2xl font-black text-slate-900 dark:text-white">{car.name}</h1>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2 py-1 dark:bg-slate-800">
                    <img alt="Agency Logo" className="h-4 w-4 rounded-sm" src={car.agencyLogo} />
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">{car.agency}</span>
                  </div>
                </div>

                <div className="mt-6">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">Caractéristiques principales</h2>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {car.characteristics.map((it) => (
                      <div
                        key={it.label}
                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800"
                      >
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary">{it.icon}</span>
                          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{it.label}</span>
                        </div>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{it.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">Points forts</h2>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {car.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="material-symbols-outlined mt-[1px] text-primary">check_circle</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-4">
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Récapitulatif</h3>

                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Ville</span>
                    <span className="font-bold text-slate-900 dark:text-white">{city}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Dates & heures</span>
                    <span className="text-right font-bold text-slate-900 dark:text-white">
                      {from} {fromTime}
                      <br />
                      {to} {toTime}
                    </span>
                  </div>

                  <div className="h-px bg-slate-100 dark:bg-slate-800" />

                  <div>
                    <p className="text-[10px] font-medium text-slate-400">À partir de</p>
                    <p className="text-2xl font-black text-primary">
                      {car.pricePerDay} MAD
                      <span className="text-sm font-semibold text-slate-400">/jour</span>
                    </p>
                    <p className="text-xs font-semibold text-slate-500">Total estimé : {car.total} MAD</p>
                  </div>
                </div>

                {/* CTA (for now just placeholder) */}
                <Link
                  to={`/profile`}
                  className="mt-4 block w-full rounded-xl bg-primary py-3 text-center font-bold text-white transition-all hover:bg-primary/90"
                >
                  Réserver maintenant
                </Link>

                <p className="mt-3 text-center text-[11px] text-slate-500">
                  Paiement sécurisé • Confirmation instantanée
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
