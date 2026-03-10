import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function addDays(dateString, days) {
  const date = new Date(dateString);
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
}

export default function Home() {
  const [cities, setCities] = useState([]);
  const [loadingCities, setLoadingCities] = useState(true);

  const [fromDate, setFromDate] = useState("2026-03-12");
  const [toDate, setToDate] = useState("2026-03-15");
  const [fromTime, setFromTime] = useState("09:00");
  const [toTime, setToTime] = useState("18:00");

  const minReturnDate = addDays(fromDate, 3);

  useEffect(() => {
    if (toDate < minReturnDate) {
      setToDate(minReturnDate);
    }
  }, [fromDate, minReturnDate, toDate]);

  useEffect(() => {
    async function fetchCities() {
      try {
        const res = await fetch("https://yancarz-be.azurewebsites.net/api/shared/City");
        if (!res.ok) {
          throw new Error("Failed to fetch cities");
        }

        const data = await res.json();

        if (Array.isArray(data) && data.length > 0) {
          // ila array dyal strings
          if (typeof data[0] === "string") {
            setCities(data.map((city) => ({ id: city, name: city })));
            return;
          }

          // ila array dyal objects
          if (typeof data[0] === "object") {
            const mappedCities = data
              .map((item, index) => ({
                id: item.id || index,
                name: item.name || item.cityName || item.label,
              }))
              .filter((item) => item.name);

            if (mappedCities.length > 0) {
              setCities(mappedCities);
              return;
            }
          }
        }
      } catch (error) {
        console.error("Error fetching cities:", error);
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

                if (toDate < minReturnDate) {
                  alert("La date de retour doit être au moins 3 jours après la date de départ.");
                  return;
                }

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
                  defaultValue={cities[0]?.name || ""}
                  disabled={loadingCities}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-primary disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {loadingCities ? (
                    <option>Chargement...</option>
                  ) : (
                    cities.map((city) => (
                      <option key={city.id} value={city.name}>
                        {city.name}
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
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <select
                    name="fromTime"
                    value={fromTime}
                    onChange={(e) => setFromTime(e.target.value)}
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
                    value={toDate}
                    min={minReturnDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <select
                    name="toTime"
                    value={toTime}
                    onChange={(e) => setToTime(e.target.value)}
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
    </main>
  );
}