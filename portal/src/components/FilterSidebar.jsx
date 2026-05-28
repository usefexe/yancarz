import React from 'react';
import { useTranslation } from 'react-i18next';

export default function FilterSidebar({
  totalCount,
  minPrice,
  maxPrice,
  fuelType,
  seats,
  minYear,
  maxYear,
  updateFilter
}) {
  const { t } = useTranslation();

  return (
    <aside className="hidden w-72 flex-shrink-0 lg:block">
      <div className="sticky top-24 space-y-8">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">{t("search.filters")}</h3>
            <button
              className="text-xs font-semibold text-primary"
              type="button"
              onClick={() => {
                // Potential reset functionality
              }}
            >
              {t("search.reset")}
            </button>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            {totalCount} {t("search.vehiclesAvailable")}
          </p>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t("search.pricePerDay")} ({t("currency.mad")})
          </h4>
          <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                value={minPrice}
                onChange={(e) => updateFilter("MinPricePerDay", e.target.value)}
                placeholder="Min"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary/40 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <span className="text-[10px] text-slate-400">{t("currency.mad")}</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                value={maxPrice}
                onChange={(e) => updateFilter("MaxPricePerDay", e.target.value)}
                placeholder="Max"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary/40 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <span className="text-[10px] text-slate-400">{t("currency.mad")}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              {t("search.fuel")}
            </h4>
            <div className="flex flex-wrap gap-2 text-xs">
              {[
                { label: "Diesel", value: "1" },
                { label: "Essence", value: "0" },
                { label: "Hybride / Électrique", value: "2" },
              ].map((f) => {
                const active = fuelType === f.value;
                return (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() =>
                      updateFilter("FuelType", active ? "" : f.value)
                    }
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 transition ${active
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-slate-200 bg-white text-slate-600 hover:border-primary/60 hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">
                      local_gas_station
                    </span>
                    <span>{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              {t("search.moreOptions")}
            </h4>
            <div className="space-y-3 text-xs text-slate-500 dark:text-slate-400">
              <div>
                <p className="mb-1 font-semibold text-slate-700 dark:text-slate-200">
                  {t("common.seats")}
                </p>
                <input
                  type="number"
                  min={1}
                  max={9}
                  value={seats}
                  onChange={(e) => updateFilter("NbrSeats", e.target.value)}
                  placeholder="4, 5, 7..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary/40 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="mb-1 font-semibold text-slate-700 dark:text-slate-200">
                    Min year
                  </p>
                  <input
                    type="number"
                    value={minYear}
                    onChange={(e) => updateFilter("MinYear", e.target.value)}
                    placeholder="2018"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary/40 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <p className="mb-1 font-semibold text-slate-700 dark:text-slate-200">
                    Max year
                  </p>
                  <input
                    type="number"
                    value={maxYear}
                    onChange={(e) => updateFilter("MaxYear", e.target.value)}
                    placeholder="2026"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary/40 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
