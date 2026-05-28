import React from 'react';
import { useTranslation } from 'react-i18next';

export default function SortHeader({
  city,
  totalCount,
  dateRangeLabel,
  fromTime,
  toTime,
  sortBy,
  setSortBy
}) {
  const { t } = useTranslation();

  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {city} : {totalCount} {t("search.vehiclesFound")}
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
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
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
  );
}
