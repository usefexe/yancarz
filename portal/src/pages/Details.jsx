import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCarById } from "../hooks/useCarById";
import AgencyBadge from "../components/AgencyBadge";
import CarSpecs from "../components/CarSpecs";
import CarHighlights from "../components/CarHighlights";
import ReservationCard from "../components/ReservationCard";

const DEFAULT_HIGHLIGHTS = [
  "Annulation gratuite selon conditions",
  "Assistance 24/7",
  "Paiement sécurisé",
];

export default function Details() {
  const { t } = useTranslation();
  const { id } = useParams();
  const location = useLocation();
  const [sp] = useSearchParams();

  const city = sp.get("city") || "Casablanca";
  const from = sp.get("from") || "2026-03-12";
  const to = sp.get("to") || "2026-03-15";
  const fromTime = sp.get("fromTime") || "09:00";
  const toTime = sp.get("toTime") || "18:00";

  const passedCar = location.state?.car;
  const {
    car: fetchedCar,
    loading: carLoading,
    error: carError,
  } = useCarById(id);

  const car = fetchedCar || passedCar || null;

  if (!car && !carLoading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-slate-500">
        <span className="material-symbols-outlined text-4xl">error</span>
        <p>{carError || "Véhicule non trouvé"}</p>
        <Link to="/search" className="text-primary hover:underline">{t("details.back")}</Link>
      </div>
    );
  }

  return (
    <main className="bg-background-light dark:bg-background-dark">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/search?city=${encodeURIComponent(city)}&from=${from}&fromTime=${fromTime}&to=${to}&toTime=${toTime}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary dark:text-slate-300"
          >
            <span className="material-symbols-outlined text-lg">arrow_back</span>
            {t("details.back")}
          </Link>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <span className="material-symbols-outlined mr-1 align-text-bottom text-lg text-primary">
              location_on
            </span>
            {city} —{" "}
            <span className="text-slate-500">
              {from} {fromTime} → {to} {toTime}
            </span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <section className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              {carLoading && (
                <div className="p-6 text-sm text-slate-500">
                  {t("common.loading") || "Chargement du véhicule..."}
                </div>
              )}
              {carError && !car && (
                <div className="p-6 text-sm text-red-500">
                  {carError}
                </div>
              )}
              {car && (
                <>
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder-car.jpg";
                      }}
                    />

                    <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                      <span className="material-symbols-outlined text-[14px] text-yellow-400">
                        star
                      </span>
                      {car.rating} ({car.reviews} avis)
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                            {car.category}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-slate-300" />
                          <span className="text-[10px] font-bold text-slate-400">
                            {car.fuel}
                          </span>
                        </div>
                        <h1 className="mt-2 text-2xl font-black text-slate-900 dark:text-white">
                          {car.name}
                        </h1>
                      </div>

                      <AgencyBadge agency={car.agency} agencyLogo={car.agencyLogo} />
                    </div>

                    <div className="mt-6">
                      <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                        {t("details.mainFeatures")}
                      </h2>
                      <CarSpecs specs={car.specs} carId={car.id} />
                    </div>

                    <CarHighlights
                      title={t("details.highlights")}
                      highlights={DEFAULT_HIGHLIGHTS}
                    />
                  </div>
                </>
              )}
            </div>
          </section>

          <aside className="lg:col-span-4">
            <div className="sticky top-24">
              <ReservationCard
                car={car}
                city={city}
                from={from}
                to={to}
                fromTime={fromTime}
                toTime={toTime}
                id={id}
                showBookingButton={true}
              />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
