import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function AgencyCard({ agency }) {
  const { t } = useTranslation();

  if (!agency) return null;

  return (
    <article
      className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
    >
      <div className="mb-4 flex items-start gap-4">
        <div
          className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${agency.badgeClass}`}
        >
          <span className="text-2xl font-black">{agency.letter}</span>
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-xl font-extrabold text-slate-900 dark:text-white">
            {agency.name}
          </h3>

          <div className="mt-1 flex items-center gap-1">
            <span className="material-symbols-outlined text-[20px] text-amber-400">
              star
            </span>
            <span className="text-base font-bold text-slate-800 dark:text-slate-200">
              {agency.rating}
            </span>
            <span className="text-sm text-slate-500">
              ({agency.reviews})
            </span>
          </div>
        </div>
      </div>

      <div className="mb-6 flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
        <span className="material-symbols-outlined text-xl text-primary">
          location_on
        </span>
        <span>{agency.address}</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Link
          to={`/agences/${agency.id}`}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-bold text-slate-700 transition-all hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-primary dark:hover:text-primary"
        >
          {t("agencies.details", "Agence details")}
        </Link>

        <Link
          to={`/search?agency=${encodeURIComponent(agency.query)}`}
          className="rounded-xl bg-primary px-4 py-3 text-center text-sm font-bold text-white transition-all hover:bg-primary/90"
        >
          {t("agencies.viewVehicles")}
        </Link>
      </div>
    </article>
  );
}
