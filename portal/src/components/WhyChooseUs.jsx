import React from 'react';
import { useTranslation } from 'react-i18next';

export default function WhyChooseUs() {
  const { t } = useTranslation();

  const features = [
    {
      icon: "payments",
      title: t("home.features.bestPrices.title"),
      desc: t("home.features.bestPrices.desc"),
    },
    {
      icon: "security",
      title: t("home.features.secureBooking.title"),
      desc: t("home.features.secureBooking.desc"),
    },
    {
      icon: "event_busy",
      title: t("home.features.freeCancellation.title"),
      desc: t("home.features.freeCancellation.desc"),
    },
    {
      icon: "headset_mic",
      title: t("home.features.support.title"),
      desc: t("home.features.support.desc"),
    },
  ];

  return (
    <section className="bg-white py-16 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white">
            {t("home.whyTitle")}
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600 dark:text-slate-400">
            {t("home.whySubtitle")}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl bg-slate-50 p-6 text-center transition-shadow hover:shadow-lg dark:bg-slate-800"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <span className="material-symbols-outlined text-2xl text-primary">
                  {f.icon}
                </span>
              </div>
              <h3 className="mb-2 font-bold text-slate-900 dark:text-white">
                {f.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
