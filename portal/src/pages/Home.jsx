import React from 'react';
import { useTranslation } from 'react-i18next';
import { usePlaces } from '../hooks/usePlaces';
import SearchForm from '../components/SearchForm';
import WhyChooseUs from '../components/WhyChooseUs';
import DestinationSection from '../components/DestinationSection';

export default function Home() {
  const { t } = useTranslation();
  const { places } = usePlaces();

  return (
    <main className="flex-1">
      <section className="relative bg-gradient-to-br from-primary/10 via-background-light to-primary/5 py-16 lg:py-24 dark:from-primary/5 dark:via-background-dark dark:to-primary/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-black tracking-tight text-slate-900 dark:text-white lg:text-5xl">
              {t("home.title1")}{" "}
              <span className="text-primary">{t("home.title2")}</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              {t("home.subtitle")}
            </p>
          </div>

          <SearchForm />
        </div>
      </section>

      <WhyChooseUs />

      <DestinationSection places={places} />
    </main>
  );
}