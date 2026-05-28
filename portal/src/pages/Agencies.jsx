import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { 
  fetchAgencies, 
  nextPage, 
  setCurrentPage 
} from "../features/agencies/agenciesSlice";
import AgencyCard from "../components/AgencyCard";
import Pagination from "../components/Pagination";

function getAgencyLetter(name) {
  return name?.charAt(0)?.toUpperCase() || "A";
}

function getAgencyBadgeClass(index) {
  const classes = [
    "bg-primary/10 text-primary",
    "bg-blue-100 text-blue-600",
    "bg-red-100 text-red-600",
    "bg-amber-100 text-amber-600",
    "bg-purple-100 text-purple-600",
    "bg-cyan-100 text-cyan-600",
  ];

  return classes[index % classes.length];
}

function normalizeAgency(agency, index, t) {
  return {
    id: agency.id,
    name: agency.name || t("agencies.unnamed", "Agence sans nom"),
    letter: getAgencyLetter(agency.name),
    badgeClass: getAgencyBadgeClass(index),
    rating: "4.7",
    reviews: t("agencies.reviews", "Avis client"),
    address: agency.address?.trim()
      ? agency.address
      : t("agencies.defaultAddress", "Maroc"),
    query: agency.name || "Agency",
  };
}

export default function Agencies() {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const { agencies, loading, error, currentPage, itemsPerPage } = useSelector(
    (state) => state.agencies
  );

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    dispatch(fetchAgencies());
  }, [dispatch]);

  const normalizedAgencies = agencies.map((agency, index) =>
    normalizeAgency(agency, index, t)
  );

  const totalPages = Math.ceil(normalizedAgencies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentAgencies = normalizedAgencies.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageChange = (page) => {
    dispatch(setCurrentPage(page));
    scrollToTop();
  };

  const handleNextPage = () => {
    dispatch(nextPage());
    scrollToTop();
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      dispatch(setCurrentPage(currentPage - 1));
      scrollToTop();
    }
  };

  return (
    <main className="flex-1">
      <section className="bg-gradient-to-br from-primary/10 via-background-light to-primary/5 py-12 dark:from-primary/5 dark:via-background-dark dark:to-primary/10 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-4 text-3xl font-black tracking-tight text-slate-900 dark:text-white lg:text-4xl">
            {t("agencies.title1")}{" "}
            <span className="text-primary">{t("agencies.title2")}</span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            {t("agencies.subtitle")}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading && (
            <div className="py-10 text-center text-slate-500 dark:text-slate-400">
              {t("agencies.loading")}
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center text-red-600 dark:border-red-800 dark:bg-red-950/30 dark:text-red-400">
              {error}
            </div>
          )}

          {!loading && !error && currentAgencies.length > 0 && (
            <>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {currentAgencies.map((a) => (
                  <AgencyCard key={a.id} agency={a} />
                ))}
              </div>

              <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                onNextPage={handleNextPage}
                onPrevPage={handlePrevPage}
              />
            </>
          )}

          {!loading && !error && normalizedAgencies.length === 0 && (
            <div className="py-10 text-center text-slate-500 dark:text-slate-400">
              {t("agencies.empty")}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}