import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getCarById } from "../../data/cars";

export default function Summary() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [sp] = useSearchParams();
  const car = getCarById(id);

  const days = 3; // تقدر تحسبها من from/to لاحقاً
  const price = (car?.pricePerDay ?? 0) * days;
  const tva = Math.round(price * 0.2);
  const total = price + tva;

  const qs = useMemo(() => sp.toString(), [sp]);
  const [accept, setAccept] = useState(false);

  function goConfirm() {
    if (!accept) return;
    navigate(`/reservation/confirm/${id}?${qs}`);
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 md:px-10 py-10">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Étape 2 sur 3
            </span>
            <h2 className="text-xl font-bold">Récapitulatif</h2>
          </div>
          <span className="text-sm font-bold bg-primary/10 text-primary px-3 py-1 rounded-full">
            66% terminé
          </span>
        </div>
        <div className="h-3 w-full bg-primary/10 rounded-full overflow-hidden">
          <div className="h-full bg-primary w-2/3 rounded-full relative">
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          </div>
        </div>
        <div className="flex justify-between mt-4">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-sm">check_circle</span>
            <span className="text-xs font-bold uppercase">Client</span>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-sm">fact_check</span>
            <span className="text-xs font-bold uppercase">Récapitulatif</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <span className="material-symbols-outlined text-sm">verified</span>
            <span className="text-xs font-bold uppercase">Confirmation</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="rounded-xl bg-white dark:bg-slate-900 p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">directions_car</span>
              Véhicule sélectionné
            </h3>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-64 h-40 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                {car?.img ? (
                  <img src={car.img} alt={car.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-slate-400">
                    <span className="material-symbols-outlined text-6xl">directions_car</span>
                  </div>
                )}
              </div>

              <div className="flex-1">
                <p className="text-2xl font-black">{car?.name}</p>
                <p className="text-sm text-slate-500 mt-1">Agence: {car?.agency}</p>

                <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 dark:bg-slate-800 px-3 py-1">
                    <span className="material-symbols-outlined text-sm">settings</span> {car?.gearbox}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 dark:bg-slate-800 px-3 py-1">
                    <span className="material-symbols-outlined text-sm">person</span> {car?.seats} places
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 dark:bg-slate-800 px-3 py-1">
                    <span className="material-symbols-outlined text-sm">local_gas_station</span> {car?.fuel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Driver */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">person</span>
              Informations du conducteur
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 uppercase">Nom complet</p>
                <p className="font-medium">{sp.get("fullName")}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase">Téléphone</p>
                <p className="font-medium">{sp.get("phone")}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase">Email</p>
                <p className="font-medium">{sp.get("email")}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase">Permis</p>
                <p className="font-medium">{sp.get("license")}</p>
              </div>
            </div>
          </div>

          {/* Terms */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">gavel</span>
              Conditions de location
            </h3>

            <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              {[
                "Caution de 5,000 MAD requise à la prise en charge (remboursée sous 48h)",
                "Le conducteur doit avoir au moins 23 ans et 2 ans de permis",
                "Présentation du permis de conduire et de la CIN obligatoire",
                "Annulation gratuite jusqu'à 24h avant le départ",
              ].map((t) => (
                <div key={t} className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-primary text-sm mt-0.5">
                    check_circle
                  </span>
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* accept */}
          <div className="flex items-start gap-3 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
            <input
              id="acceptTerms"
              className="mt-1 rounded border-slate-300 text-primary focus:ring-primary"
              type="checkbox"
              checked={accept}
              onChange={(e) => setAccept(e.target.checked)}
            />
            <label htmlFor="acceptTerms" className="text-sm text-slate-600 dark:text-slate-400">
              J'accepte les{" "}
              <span className="text-primary font-medium">conditions générales de vente</span> et la{" "}
              <span className="text-primary font-medium">politique de confidentialité</span>.
            </label>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to={`/reservation/info/${id}?${qs}`}
              className="flex-1 px-6 py-4 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl font-medium text-center hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Retour
            </Link>

            <button
              onClick={goConfirm}
              className={`flex-1 px-6 py-4 bg-primary text-white rounded-xl font-bold text-center hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 ${
                accept ? "" : "opacity-50 pointer-events-none"
              }`}
            >
              Continuer
            </button>
          </div>
        </div>

        {/* Right summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 flex flex-col gap-4 rounded-xl bg-white dark:bg-slate-900 p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="text-slate-900 dark:text-white text-lg font-bold mb-2">Résumé des coûts</h3>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Prix par jour (x{days} jours)</span>
                <span className="font-medium text-slate-900 dark:text-white">{price} MAD</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">TVA (20%)</span>
                <span className="font-medium text-slate-900 dark:text-white">{tva} MAD</span>
              </div>
              <hr className="border-slate-100 dark:border-slate-800" />
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Total à payer</p>
                  <p className="text-3xl font-black text-primary tracking-tighter">{total} MAD</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5">calendar_today</span>
                  <div>
                    <p className="text-xs text-slate-500">Dates</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {sp.get("from")} {sp.get("fromTime")} – {sp.get("to")} {sp.get("toTime")}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5">near_me</span>
                  <div>
                    <p className="text-xs text-slate-500">Lieu</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Aéroport Mohammed V, Casablanca
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Link
              to={`/search?${qs}`}
              className="mt-2 text-center text-sm font-bold text-primary hover:underline"
            >
              Modifier la recherche
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}