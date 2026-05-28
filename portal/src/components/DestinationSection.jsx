import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function DestinationSection({ places }) {
  const { t } = useTranslation();

  const destinations = [
    { city: "Casablanca", price: "250", gradient: "/casablanca.jpg" },
    { city: "Marrakech", price: "280", gradient: "/marakech.jpg" },
    { city: "Agadir", price: "220", gradient: "/agadir.jpg" },
  ];

  const defaultPlaceId = places?.[0]?.id || "";
  const todayStr = new Date().toISOString().split("T")[0];
  const fromDate = todayStr;
  const toDate = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const fromTime = "09:00";
  const toTime = "18:00";

  return (
    <section className="bg-background-light py-16 dark:bg-background-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white">
            {t("home.destinationsTitle")}
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600 dark:text-slate-400">
            {t("home.destinationsSubtitle")}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((c) => {
            const placeId =
              places?.find(
                (p) =>
                  p.name &&
                  p.name.toLowerCase().includes(c.city.toLowerCase())
              )?.id || defaultPlaceId;
            return (
              <Link
                key={c.city}
                to={`/search?pickupLocationId=${encodeURIComponent(placeId)}&dropOffLocationId=${encodeURIComponent(placeId)}&pickupName=${encodeURIComponent(c.city)}&dropOffName=${encodeURIComponent(c.city)}&from=${fromDate}&fromTime=${fromTime}&to=${toDate}&toTime=${toTime}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
              >
                <div
                  className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${c.gradient})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{c.city}</h3>
                  <p className="text-sm text-slate-200">
                    {t("home.from")} {c.price} MAD/jour
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
