import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useEffect, useMemo, useState } from "react";

function formatDateRange(from, to) {
  if (!from || !to) return "Du — au —";
  const [yf, mf, df] = from.split("-");
  const [yt, mt, dt] = to.split("-");
  return `Du ${df}/${mf}/${yf} au ${dt}/${mt}/${yt}`;
}

function toApiDateTime(date, time = "00:00") {
  if (!date) return "";
  return `${date}T${time}:00`;
}

function normalizeCars(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.results)) return data.results;
  return [];
}

export default function Search() {
  const { t } = useTranslation();
  const [sp] = useSearchParams();

  const pickupLocationId = sp.get("pickupLocationId") || "";
  const dropOffLocationId = sp.get("dropOffLocationId") || "";
  const pickupName = sp.get("pickupName") || "Location";
  const dropOffName = sp.get("dropOffName") || pickupName;

  const from = sp.get("from") || "2026-03-12";
  const to = sp.get("to") || "2026-03-15";
  const fromTime = sp.get("fromTime") || "09:00";
  const toTime = sp.get("toTime") || "18:00";

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [serverMessage, setServerMessage] = useState("");

  const dateRangeLabel = formatDateRange(from, to);

  const requestUrl = useMemo(() => {
    if (!pickupLocationId || !dropOffLocationId || !from || !to) return "";

    const params = new URLSearchParams({
      DepartureDate: toApiDateTime(from, fromTime),
      ReturnDate: toApiDateTime(to, toTime),
      PickupLocationId: pickupLocationId,
      DropOffLocationId: dropOffLocationId,
    });

    return `/api/portal/ResearchRequest?${params.toString()}`;
  }, [pickupLocationId, dropOffLocationId, from, to, fromTime, toTime]);

  useEffect(() => {
    if (!requestUrl) {
      setLoading(false);
      setError("Paramètres de recherche manquants.");
      return;
    }

    let ignore = false;

    async function fetchCars() {
      try {
        setLoading(true);
        setError("");
        setServerMessage("");

        const res = await fetch(requestUrl, {
          method: "GET",
          headers: {
            accept: "*/*",
          },
        });

        if (!res.ok && res.status !== 201) {
          throw new Error(`HTTP ${res.status}`);
        }

        const rawText = await res.text();
        const data = rawText ? JSON.parse(rawText) : null;

        if (ignore) return;

        if (!data) {
          setCars([]);
          setServerMessage("La recherche a réussi, mais le serveur n'a retourné aucun contenu.");
          return;
        }

        const normalized = normalizeCars(data);
        setCars(normalized);

        if (normalized.length === 0) {
          setServerMessage("Aucun véhicule trouvé.");
        }
      } catch (err) {
        if (!ignore) {
          console.error("Search error:", err);
          setCars([]);
          setError("Erreur lors du chargement des véhicules.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchCars();

    return () => {
      ignore = true;
    };
  }, [requestUrl]);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <aside className="hidden w-64 flex-shrink-0 lg:block">
        <div className="sticky top-24 space-y-8">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">{t("search.filters")}</h3>
              <button className="text-xs font-semibold text-primary" type="button">
                {t("search.reset")}
              </button>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              {cars.length} {t("search.vehiclesAvailable")}
            </p>
          </div>
        </div>
      </aside>

      <section className="flex-1">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {pickupName} : {cars.length} {t("search.vehiclesFound")}
            </h1>
            <p className="text-slate-500">
              {dateRangeLabel} ({fromTime} → {toTime})
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-500">
              {t("search.sortBy")}:
            </span>
            <select
              defaultValue="relevance"
              className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold shadow-sm dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="relevance">{t("search.relevance")}</option>
              <option value="price-low">{t("search.priceLow")}</option>
              <option value="price-high">{t("search.priceHigh")}</option>
              <option value="rating">{t("search.bestRating")}</option>
              <option value="popularity">{t("search.popular")}</option>
            </select>
          </div>
        </div>

        {loading && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
            Chargement des véhicules...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && serverMessage && (
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-700">
            {serverMessage}
          </div>
        )}

        {!loading && !error && cars.length === 0 && !serverMessage && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
            Aucun véhicule trouvé.
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {cars.map((car, index) => {
            const carId = car.id || car.vehicleId || index;
            const carName = car.name || car.vehicleName || "Vehicle";
            const carCategory = car.category || car.groupName || "-";
            const carFuel = car.fuel || car.fuelType || "-";
            const carImage =
              car.image ||
              car.imageUrl ||
              car.picture ||
              "https://placehold.co/600x400/e2e8f0/475569/png?text=Car";
            const agency = car.agency || car.providerName || "Agence";
            const agencyLogo =
              car.agencyLogo ||
              "https://placehold.co/32x32/0f172a/ffffff/png?text=A";
            const rating = car.rating || 4.5;
            const reviews = car.reviews || 0;
            const pricePerDay = car.pricePerDay || car.dailyPrice || car.price || 0;
            const total = car.total || car.totalPrice || pricePerDay || 0;
            const specs = Array.isArray(car.specs) ? car.specs : [];

            return (
              <article
                key={carId}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={carImage}
                    alt={carName}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-3 cursor-pointer rounded-full bg-white/90 p-1.5 text-slate-400 shadow-sm hover:text-primary dark:bg-slate-800/90"
                    aria-label="favorite"
                  >
                    <span className="material-symbols-outlined text-lg leading-none">favorite</span>
                  </button>
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                    <span className="material-symbols-outlined text-[12px] text-yellow-400">star</span>
                    {rating} ({reviews} avis)
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                          {carCategory}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-slate-300" />
                        <span className="text-[10px] font-bold text-slate-400">
                          {carFuel}
                        </span>
                      </div>
                      <h3 className="mt-1 text-lg font-bold">{carName}</h3>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2 py-1 dark:bg-slate-800">
                      <img alt="Agency Logo" className="h-4 w-4 rounded-sm" src={agencyLogo} />
                      <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">
                        {agency}
                      </span>
                    </div>
                  </div>

                  {specs.length > 0 ? (
                    <div className="mt-4 flex flex-wrap items-center gap-4 text-slate-500">
                      {specs.map((s, idx) => (
                        <div
                          key={`${carId}-${idx}`}
                          className={`flex items-center gap-1.5 ${s.highlight ? "text-primary" : ""}`}
                        >
                          <span className="material-symbols-outlined text-lg">
                            {s.icon || "check_circle"}
                          </span>
                          <span className={s.highlight ? "text-[10px] font-bold" : "text-xs"}>
                            {s.label || "-"}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  <div className="mt-auto pt-6">
                    <div className="flex items-end justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                      <div>
                        <p className="text-[10px] font-medium text-slate-400">
                          {t("search.from")}
                        </p>
                        <p className="text-xl font-bold text-primary">
                          {pricePerDay} {t("currency.mad")}
                          <span className="text-xs font-normal text-slate-400">/{t("currency.Day")}</span>
                        </p>
                        <p className="text-[11px] font-semibold text-slate-500">
                          {t("search.total")} : {total} {t("currency.mad")}
                        </p>
                      </div>

                      <Link
                        to={`/details/${carId}?pickupLocationId=${encodeURIComponent(
                          pickupLocationId
                        )}&dropOffLocationId=${encodeURIComponent(
                          dropOffLocationId
                        )}&from=${from}&fromTime=${fromTime}&to=${to}&toTime=${toTime}`}
                        className="rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-primary/90"
                      >
                        {t("search.viewDetails")}
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}