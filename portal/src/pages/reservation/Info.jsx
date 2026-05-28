import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCarById } from "../../hooks/useCarById";
import { apiUrl } from "../../config/api";
import BookingStepper from "../../components/BookingStepper";
import ReservationCard from "../../components/ReservationCard";

export default function Info() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const [sp] = useSearchParams();
  const { car, loading: carLoading, error: carError } = useCarById(id);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    license: "",
    cin: "",
    accept: false,
  });

  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const qs = useMemo(() => sp.toString(), [sp]);

  function onChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!form.accept) return;

    setLoading(true);
    setSubmitError(null);

    try {
      const nameParts = form.fullName.trim().split(" ");
      const firstName = nameParts[0] || "";
      const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : firstName;

      const from = sp.get("from");
      const fromTime = sp.get("fromTime");
      const to = sp.get("to");
      const toTime = sp.get("toTime");

      const startDate = from && fromTime ? `${from}T${fromTime}` : null;
      const endDate = to && toTime ? `${to}T${toTime}` : null;

      const payload = {
        lastName,
        firstName,
        nbrPhone: form.phone,
        eMail: form.email,
        agencyCarId: id,
        startDate,
        endDate,
        pickupPlaceId: sp.get("pickupLocationId"),
        returnPlaceId: sp.get("dropOffLocationId"),
        pricePerDay: car?.pricePerDay,
        deviseId: sp.get("deviseId") || car?.deviseId
      };

      const res = await fetch(apiUrl("/api/Booking"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Erreur API: ${res.status} - ${errText}`);
      }

      const params = new URLSearchParams(sp);
      params.set("fullName", form.fullName);
      params.set("phone", form.phone);
      params.set("email", form.email);
      params.set("license", form.license);
      if (form.cin) params.set("cin", form.cin);

      navigate(`/reservation/summary/${id}?${params.toString()}`);
    } catch (error) {
      console.error(error);
      setSubmitError(
        error.message || "Une erreur est survenue lors de la vérification de l'API."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-20">
      <BookingStepper currentStep={1} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <section className="rounded-xl border border-slate-100 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-8 flex items-center gap-3">
              <span className="material-symbols-outlined rounded-lg bg-primary/10 p-2 text-primary">
                badge
              </span>
              <h3 className="text-lg font-bold">{t("info.personalDetails")}</h3>
            </div>

            <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {t("info.fullName")} <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  name="fullName"
                  value={form.fullName}
                  onChange={onChange}
                  className="w-full rounded-lg border-2 border-slate-200 px-4 py-3 text-slate-900 transition-all focus:border-primary focus:ring-primary"
                  placeholder={t("info.fullNamePlaceholder")}
                  type="text"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {t("info.phone")} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 font-medium text-slate-400">
                    +212
                  </span>
                  <input
                    required
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    className="w-full rounded-lg border-2 border-slate-200 py-3 pl-14 pr-4 transition-all focus:border-primary focus:ring-primary"
                    placeholder="6 12 34 56 78"
                    type="tel"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {t("login.email")} <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  className="w-full rounded-lg border-2 border-slate-200 px-4 py-3 transition-all focus:border-primary focus:ring-primary"
                  placeholder="votre@email.com"
                  type="email"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {t("info.license")} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    required
                    name="license"
                    value={form.license}
                    onChange={onChange}
                    className="w-full rounded-lg border-2 border-slate-200 px-4 py-3 uppercase transition-all focus:border-primary focus:ring-primary"
                    placeholder="12/345678"
                    type="text"
                  />
                  <span className="material-symbols-outlined absolute right-3 top-3 text-slate-400">
                    id_card
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {t("info.cin")}{" "}
                  <span className="font-normal text-slate-400">
                    ({t("common.optional")})
                  </span>
                </label>
                <input
                  name="cin"
                  value={form.cin}
                  onChange={onChange}
                  className="w-full rounded-lg border-2 border-slate-200 px-4 py-3 uppercase transition-all focus:border-primary focus:ring-primary"
                  placeholder="AB123456"
                  type="text"
                />
              </div>

              <div className="mt-4 flex flex-col gap-4 md:col-span-2">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    name="accept"
                    checked={form.accept}
                    onChange={onChange}
                    required
                    className="mt-1 rounded border-slate-300 text-primary focus:ring-primary"
                    type="checkbox"
                  />
                  <span className="text-sm leading-snug text-slate-600 dark:text-slate-400">
                    {t("info.acceptPrivacy")}
                  </span>
                </label>
              </div>

              {submitError && (
                <div className="md:col-span-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-500 dark:border-red-800 dark:bg-red-900/10">
                  {submitError}
                </div>
              )}

              <div className="flex items-center justify-between border-t border-slate-200 pt-6 md:col-span-2 dark:border-slate-700">
                <Link
                  to={`/details/${id}${qs ? `?${qs}` : ""}`}
                  className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-slate-600 transition-colors hover:text-primary"
                >
                  <span className="material-symbols-outlined">arrow_back</span>
                  {t("common.back")}
                </Link>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-2 rounded-xl bg-primary px-10 py-3 font-bold text-white shadow-xl shadow-primary/20 transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin">progress_activity</span>
                      {t("common.loading", "Chargement...")}
                    </>
                  ) : (
                    <>
                      {t("common.continue")}
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        </div>

        <div className="lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            <ReservationCard
              car={car}
              city={sp.get("pickupName") || sp.get("city")}
              from={sp.get("from")}
              to={sp.get("to")}
              fromTime={sp.get("fromTime")}
              toTime={sp.get("toTime")}
              id={id}
              showVehicleDetails={true}
              showAgencyInfo={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
}