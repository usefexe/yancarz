import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AgencyBadge from './AgencyBadge';

export default function CarCard({
  car,
  city,
  from,
  to,
  fromTime,
  toTime
}) {
  const { t } = useTranslation();

  if (!car) return null;

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src="/clio.jpg" // Using placeholder as in original code
          alt={car.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "/placeholder-car.jpg";
          }}
        />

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
          <span className="material-symbols-outlined text-lg leading-none">
            favorite
          </span>
        </button>

        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
          <span className="material-symbols-outlined text-[12px] text-yellow-400">
            star
          </span>
          {car.rating} ({car.reviews} avis)
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between">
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
            <h3 className="mt-1 text-lg font-bold">{car.name}</h3>
          </div>

          <AgencyBadge agency={car.agency} agencyLogo={car.agencyLogo} />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-slate-500">
          {car.specs.map((s, idx) => (
            <div
              key={`${car.id}-${idx}`}
              className={`flex items-center gap-1.5 ${s.highlight ? "text-primary" : ""
                }`}
            >
              <span className="material-symbols-outlined text-lg">
                {s.icon}
              </span>
              <span
                className={s.highlight ? "text-[10px] font-bold" : "text-xs"}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <div className="flex items-end justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
            <div>
              {car.promo?.oldPrice ? (
                <p className="text-[10px] font-medium text-slate-400 line-through">
                  {car.promo.oldPrice} {t("currency.mad")}
                </p>
              ) : (
                <p className="text-[10px] font-medium text-slate-400">
                  {t("search.from")}
                </p>
              )}

              <p className="text-xl font-bold text-primary">
                {car.pricePerDay} {t("currency.mad")}
                <span className="text-xs font-normal text-slate-400">
                  /{t("currency.Day")}
                </span>
              </p>

              <p className="text-[11px] font-semibold text-slate-500">
                {t("search.total")} : {car.total} {t("currency.mad")}
              </p>
            </div>

            <Link
              to={`/details/${car.id}?city=${encodeURIComponent(
                city
              )}&from=${from}&fromTime=${fromTime}&to=${to}&toTime=${toTime}`}
              state={{ car, city, from, to, fromTime, toTime }}
              className="rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-primary/90"
            >
              {t("search.viewDetails")}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
