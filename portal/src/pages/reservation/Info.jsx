import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getCarById } from "../../data/cars";

export default function Info() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [sp] = useSearchParams();
  const car = getCarById(id);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    license: "",
    cin: "",
    accept: false,
  });

  const qs = useMemo(() => sp.toString(), [sp]);

  function onChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!form.accept) return;

    const params = new URLSearchParams(sp);
    params.set("fullName", form.fullName);
    params.set("phone", form.phone);
    params.set("email", form.email);
    params.set("license", form.license);
    if (form.cin) params.set("cin", form.cin);

    navigate(`/reservation/summary/${id}?${params.toString()}`);
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 lg:px-20 py-8">
      {/* Progress */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Étape 1 sur 3
            </span>
            <h2 className="text-xl font-bold">Informations client</h2>
          </div>
          <span className="text-sm font-bold bg-primary/10 text-primary px-3 py-1 rounded-full">
            33% terminé
          </span>
        </div>
        <div className="h-3 w-full bg-primary/10 rounded-full overflow-hidden">
          <div className="h-full bg-primary w-1/3 rounded-full relative">
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          </div>
        </div>
        <div className="flex justify-between mt-4">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-sm">person</span>
            <span className="text-xs font-bold uppercase">Client</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <span className="material-symbols-outlined text-sm">fact_check</span>
            <span className="text-xs font-bold uppercase">Récapitulatif</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <span className="material-symbols-outlined text-sm">verified</span>
            <span className="text-xs font-bold uppercase">Confirmation</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Form */}
        <div className="lg:col-span-8 space-y-8">
          <section className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">
                badge
              </span>
              <h3 className="text-lg font-bold">Coordonnées personnelles</h3>
            </div>

            <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Nom complet <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  name="fullName"
                  value={form.fullName}
                  onChange={onChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-primary focus:ring-primary transition-all text-slate-900"
                  placeholder="Ex: Mohammed Alami"
                  type="text"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Téléphone <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-slate-400 font-medium">+212</span>
                  <input
                    required
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    className="w-full pl-14 pr-4 py-3 rounded-lg border-2 border-slate-200 focus:border-primary focus:ring-primary transition-all"
                    placeholder="6 12 34 56 78"
                    type="tel"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-primary focus:ring-primary transition-all"
                  placeholder="votre@email.com"
                  type="email"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Numéro de permis <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    required
                    name="license"
                    value={form.license}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-primary focus:ring-primary transition-all uppercase"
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
                  Numéro CIN <span className="text-slate-400 font-normal">(optionnel)</span>
                </label>
                <input
                  name="cin"
                  value={form.cin}
                  onChange={onChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-primary focus:ring-primary transition-all uppercase"
                  placeholder="AB123456"
                  type="text"
                />
              </div>

              <div className="md:col-span-2 flex flex-col gap-4 mt-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    name="accept"
                    checked={form.accept}
                    onChange={onChange}
                    required
                    className="mt-1 rounded border-slate-300 text-primary focus:ring-primary"
                    type="checkbox"
                  />
                  <span className="text-sm text-slate-600 dark:text-slate-400 leading-snug">
                    J'accepte que mes données soient utilisées pour le traitement de cette réservation
                    conformément à la politique de confidentialité.
                  </span>
                </label>
              </div>

              <div className="md:col-span-2 flex items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-700">
                <Link
                  to={`/details/${id}${qs ? `?${qs}` : ""}`}
                  className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-slate-600 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined">arrow_back</span>
                  Retour
                </Link>

                <button
                  type="submit"
                  className="flex items-center gap-2 px-10 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all"
                >
                  Continuer
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
              <div className="relative h-48 w-full bg-slate-100 dark:bg-slate-900">
                {car?.img ? (
                  <img src={car.img} alt={car.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-slate-400">
                    <span className="material-symbols-outlined text-6xl">directions_car</span>
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                  {car?.fuel || "Premium"}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xl font-black">{car?.name || "Véhicule"}</h4>
                  <div className="flex items-center gap-1 text-amber-500">
                    <span className="material-symbols-outlined text-sm fill-amber-500">star</span>
                    <span className="text-sm font-bold">{car?.rating ?? 4.8}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 px-2 py-1 mb-4 w-fit">
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">
                    {car?.agency || "AGENCE"}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3 mb-6">
                  <div className="flex items-center gap-1 text-slate-500 text-xs font-medium">
                    <span className="material-symbols-outlined text-sm">settings</span> {car?.gearbox || "Manuelle"}
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 text-xs font-medium">
                    <span className="material-symbols-outlined text-sm">person</span> {car?.seats || 5} Places
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 text-xs font-medium">
                    <span className="material-symbols-outlined text-sm">local_gas_station</span> {car?.fuel || "Diesel"}
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg mb-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    <span className="material-symbols-outlined text-[14px]">calendar_month</span>
                    Dates de location
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Prise en charge:</span>
                      <span className="font-medium">
                        {sp.get("from")} à {sp.get("fromTime")}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Restitution:</span>
                      <span className="font-medium">
                        {sp.get("to")} à {sp.get("toTime")}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                  <div className="flex justify-between items-end">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                        Prix / jour
                      </span>
                      <span className="text-2xl font-black text-primary">
                        {car?.pricePerDay ?? 0} MAD
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 italic">Caution: 5,000 MAD</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 rounded-xl p-4 border border-primary/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-primary">location_on</span>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-tighter">
                  Agence de retrait
                </p>
                <p className="text-sm font-bold text-slate-900">Aéroport Casablanca (CMN)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}