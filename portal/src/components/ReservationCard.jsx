import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AgencyBadge from './AgencyBadge';

export default function ReservationCard({
  car,
  city,
  from,
  to,
  fromTime,
  toTime,
  id,
  showBookingButton = false,
  showVehicleDetails = false,
  showAgencyInfo = false
}) {
  const { t } = useTranslation();

  if (!car) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {showVehicleDetails && (
        <div className="relative h-48 w-full bg-slate-100 dark:bg-slate-900">
          {car.image || car.img ? (
            <img src={car.image || car.img} alt={car.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-6xl">directions_car</span>
            </div>
          )}
          <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-primary shadow-sm backdrop-blur-sm">
            {car.fuel || "Premium"}
          </div>
        </div>
      )}

      <div className="p-6">
        {showVehicleDetails ? (
          <>
            <div className="mb-2 flex items-center justify-between">
              <h4 className="text-xl font-black">{car.name || t("details.vehicle")}</h4>
              <div className="flex items-center gap-1 text-amber-500">
                <span className="material-symbols-outlined text-sm fill-amber-500">star</span>
                <span className="text-sm font-bold">{car.rating ?? 4.8}</span>
              </div>
            </div>

            <div className="mb-4">
              <AgencyBadge agency={car.agency} agencyLogo={car.agencyLogo} />
            </div>

            <div className="mb-6 flex flex-wrap gap-3">
              <div className="flex items-center gap-1 text-xs font-medium text-slate-500">
                <span className="material-symbols-outlined text-sm">settings</span>
                {car.gearbox || "Manuelle"}
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-slate-500">
                <span className="material-symbols-outlined text-sm">person</span>
                {car.seats || 5} {t("common.seats")}
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-slate-500">
                <span className="material-symbols-outlined text-sm">local_gas_station</span>
                {car.fuel || "Diesel"}
              </div>
            </div>
          </>
        ) : (
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {t("details.summary")}
          </h3>
        )}

        <div className={`mt-4 space-y-3 text-sm ${showVehicleDetails ? 'rounded-lg bg-slate-50 p-4 dark:bg-slate-900' : ''}`}>
          {!showVehicleDetails && (
            <div className="flex items-center justify-between">
              <span className="text-slate-500">{t("details.city")}</span>
              <span className="font-bold text-slate-900 dark:text-white">
                {city}
              </span>
            </div>
          )}

          {showVehicleDetails && (
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              <span className="material-symbols-outlined text-[14px]">calendar_month</span>
              {t("info.rentalDates")}
            </div>
          )}

          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">{showVehicleDetails ? t("info.pickup") : t("details.datesHours")}:</span>
              <span className={showVehicleDetails ? "font-medium" : "text-right font-bold text-slate-900 dark:text-white"}>
                {from} {showVehicleDetails ? t("common.at") : ""} {fromTime}
                {!showVehicleDetails && <br />}
                {showVehicleDetails && <div className="flex justify-between text-sm mt-1">
                  <span className="text-slate-500">{t("info.return")}:</span>
                  <span className="font-medium">
                    {to} {t("common.at")} {toTime}
                  </span>
                </div>}
                {!showVehicleDetails && <span>{to} {toTime}</span>}
              </span>
            </div>
          </div>
        </div>

        {!showVehicleDetails && <div className="h-px my-4 bg-slate-100 dark:bg-slate-800" />}

        <div className={showVehicleDetails ? "border-t border-slate-100 pt-4 dark:border-slate-700 mt-4" : ""}>
          <div className="flex items-end justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                {showVehicleDetails ? t("summary.pricePerDay") : t("details.from")}
              </span>
              <span className="text-2xl font-black text-primary">
                {car.pricePerDay} {t("currency.mad")}
                {!showVehicleDetails && <span className="text-sm font-semibold text-slate-400">
                  /{t("currency.Day")}
                </span>}
              </span>
            </div>
            {showVehicleDetails ? (
              <span className="text-[10px] italic text-slate-400">
                {t("info.deposit")}: 5,000 {t("currency.mad")}
              </span>
            ) : (
              <p className="text-xs font-semibold text-slate-500">
                {t("details.estimatedTotal")} : {car.total || (car.pricePerDay * 3)}{t("currency.mad")}
              </p>
            )}
          </div>
        </div>

        {showBookingButton && (
          <>
            <Link
              to={`/reservation/info/${id}?city=${city}&from=${from}&fromTime=${fromTime}&to=${to}&toTime=${toTime}`}
              className="mt-4 block w-full rounded-xl bg-primary py-3 text-center font-bold text-white transition-all hover:bg-primary/90"
            >
              {t("details.bookNow")}
            </Link>

            <p className="mt-3 text-center text-[11px] text-slate-500">
              {t("details.securePayment")}
            </p>
          </>
        )}
      </div>

      {showAgencyInfo && (
        <div className="mx-6 mb-6 flex items-center gap-4 rounded-xl border border-primary/10 bg-primary/5 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white shadow-sm">
            <span className="material-symbols-outlined text-primary">location_on</span>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-tighter text-slate-500">
              {t("info.pickupAgency")}
            </p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {t("info.pickupAgencyPlace")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
