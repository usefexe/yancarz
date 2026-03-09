import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const FALLBACK_CITIES = [
  "Casablanca",
  "Rabat",
  "Marrakech",
  "Agadir",
  "Tanger",
  "Fès",
];

export default function Home() {
  const [cities, setCities] = useState(FALLBACK_CITIES);
  const [loadingCities, setLoadingCities] = useState(true);

  useEffect(() => {
    async function fetchCities() {
      try {
        const res = await fetch("https://yancarz-be.azurewebsites.net/api/Cities");
        if (!res.ok) {
          throw new Error("Failed to fetch cities");
        }

        const data = await res.json();

        // ila backend kayrj3 array d strings
        if (Array.isArray(data) && data.length > 0) {
          setCities(data);
          return;
        }

        // ila backend kayrj3 array d objects
        if (
          Array.isArray(data) &&
          data.length > 0 &&
          typeof data[0] === "object"
        ) {
          const mappedCities = data
            .map((item) => item.name || item.cityName || item.label)
            .filter(Boolean);

          if (mappedCities.length > 0) {
            setCities(mappedCities);
            return;
          }
        }

        // ila array khawya, khlli fallback
        setCities(FALLBACK_CITIES);
      } catch (error) {
        console.error("Error fetching cities:", error);
        setCities(FALLBACK_CITIES);
      } finally {
        setLoadingCities(false);
      }
    }

    fetchCities();
  }, []);

  return (
    <main className="flex-1">
      <section className="relative bg-gradient-to-br from-primary/10 via-background-light to-primary/5 dark:from-primary/5 dark:via-background-dark dark:to-primary/10 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-black tracking-tight text-slate-900 dark:text-white lg:text-5xl">
              Louez une voiture <span className="text-primary">en toute simplicité</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Comparez les offres des meilleures agences au Maroc et réservez votre véhicule idéal en quelques clics.
            </p>
          </div>

          <div className="mx-auto max-w-5xl rounded-2xl border border-slate-100 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900 lg:p-8">
            <form
              className="space-y-4 lg:grid lg:grid-cols-12 lg:items-end lg:gap-4 lg:space-y-0"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const params = new URLSearchParams();

                ["city", "from", "fromTime", "to", "toTime"].forEach((k) => {
                  const v = fd.get(k);
                  if (v) params.set(k, String(v));
                });

                window.location.href = `/search?${params.toString()}`;
              }}
            >
              {/* City */}
              <div className="lg:col-span-3">
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  <span className="material-symbols-outlined align-text-bottom text-lg text-primary">
                    location_on
                  </span>{" "}
                  Ville
                </label>

                <select
                  name="city"
                  defaultValue={cities[0] || "Casablanca"}
                  disabled={loadingCities}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-primary disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {loadingCities ? (
                    <option>Chargement...</option>
                  ) : (
                    cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))
                  )}
                </select>
              </div>

              {/* Pickup */}
             <div className="lg:col-span-3">
  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
    <span className="material-symbols-outlined align-text-bottom text-lg text-primary">
      calendar_today
    </span>{" "}
    Date de départ
  </label>
  <div className="flex gap-2">
    <input
      type="date"
      name="from"
      defaultValue="2026-03-12"
      className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white"
    />
    <select
      name="fromTime"
      defaultValue="09:00"
      className="w-24 rounded-xl border border-slate-200 bg-white px-2 py-3 text-sm text-slate-900 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white"
    >
      {[
        "08:00","09:00","10:00","11:00","12:00","13:00","14:00",
        "15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00",
      ].map((t) => (
        <option key={t} value={t}>
          {t}
        </option>
      ))}
    </select>
  </div>
</div>

              {/* Return */}
              <div className="lg:col-span-3 gap-3">
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  <span className="material-symbols-outlined align-text-bottom text-lg text-primary">
                    event
                  </span>{" "}
                  Date de retour
                </label>
                <div className="flex gap-2">
                  <input
                    type="date"
                    name="to"
                    defaultValue="2026-03-15"
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <select
                    name="toTime"
                    defaultValue="18:00"
                    className="w-24 rounded-xl border border-slate-200 bg-white px-2 py-3 text-sm text-slate-900 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    {[
                      "08:00","09:00","10:00","11:00","12:00","13:00","14:00",
                      "15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00",
                    ].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Button */}
              <div className="lg:col-span-3 lg:pl-3">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
                >
                  <span className="material-symbols-outlined">search</span>
                  <span>Rechercher</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white">
              Pourquoi choisir YaanCarz ?
            </h2>
            <p className="mx-auto max-w-2xl text-slate-600 dark:text-slate-400">
              La location de voiture simplifiée avec les meilleures agences du Maroc
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "payments", title: "Meilleurs prix", desc: "Comparez les tarifs de multiples agences en temps réel" },
              { icon: "security", title: "Réservation sécurisée", desc: "Paiement sécurisé et confirmation instantanée" },
              { icon: "event_busy", title: "Annulation gratuite", desc: "Annulez gratuitement jusqu'à 24h avant le départ" },
              { icon: "headset_mic", title: "Support 24/7", desc: "Assistance client disponible à tout moment" },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl bg-slate-50 p-6 text-center transition-shadow hover:shadow-lg dark:bg-slate-800"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <span className="material-symbols-outlined text-2xl text-primary">{f.icon}</span>
                </div>
                <h3 className="mb-2 font-bold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="bg-background-light py-16 dark:bg-background-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white">
              Destinations populaires
            </h2>
            <p className="mx-auto max-w-2xl text-slate-600 dark:text-slate-400">
              Louez une voiture dans les principales villes du Maroc
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { city: "Casablanca", price: "250", gradient: "/casablanca.jpg" },
              { city: "Marrakech", price: "280", gradient: "/marakech.jpg" },
              { city: "Agadir", price: "220", gradient: "/agadir.jpg" },
            ].map((c) => (
              <Link
                key={c.city}
                to={`/search?city=${encodeURIComponent(c.city)}&from=2026-03-12&fromTime=09:00&to=2026-03-15&toTime=18:00`}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
              >
                <div
                  className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${c.gradient})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{c.city}</h3>
                  <p className="text-sm text-slate-200">À partir de {c.price} MAD/jour</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}