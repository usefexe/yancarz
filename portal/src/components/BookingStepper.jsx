import React from 'react';
import { useTranslation } from 'react-i18next';

export default function BookingStepper({ currentStep = 1 }) {
  const { t } = useTranslation();

  return (
    <div className="mb-10">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            {t("info.stepLabel")}
          </span>
          <h2 className="text-xl font-bold">{t("info.title")}</h2>
        </div>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
          {t("info.done")}
        </span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-primary/10">
        <div 
          className={`relative h-full rounded-full bg-primary transition-all duration-500`}
          style={{ width: `${(currentStep / 3) * 100}%` }}
        >
          <div className="absolute inset-0 animate-pulse bg-white/20"></div>
        </div>
      </div>
      <div className="mt-4 flex justify-between">
        <div className={`flex items-center gap-2 ${currentStep >= 1 ? 'text-primary' : 'text-slate-400'}`}>
          <span className="material-symbols-outlined text-sm">person</span>
          <span className="text-xs font-bold uppercase">{t("booking.client")}</span>
        </div>
        <div className={`flex items-center gap-2 ${currentStep >= 2 ? 'text-primary' : 'text-slate-400'}`}>
          <span className="material-symbols-outlined text-sm">fact_check</span>
          <span className="text-xs font-bold uppercase">{t("booking.summary")}</span>
        </div>
        <div className={`flex items-center gap-2 ${currentStep >= 3 ? 'text-primary' : 'text-slate-400'}`}>
          <span className="material-symbols-outlined text-sm">verified</span>
          <span className="text-xs font-bold uppercase">{t("booking.confirmation")}</span>
        </div>
      </div>
    </div>
  );
}
