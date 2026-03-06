import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getCarById } from "../../data/cars";

function makeRef() {
  const n = Math.floor(10000 + Math.random() * 89999);
  return `YAAN-${n}`;
}

export default function Confirm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [sp] = useSearchParams();
  const car = getCarById(id);

  const days = 3;
  const price = (car?.pricePerDay ?? 0) * days;
  const tva = Math.round(price * 0.2);
  const total = price + tva;

  const qs = useMemo(() => sp.toString(), [sp]);
  const [accept, setAccept] = useState(false);

  const bookingRef = useMemo(() => sp.get("ref") || makeRef(), [sp]);

  function confirm() {
    if (!accept) return;
    navigate(`/reservation/success?ref=${bookingRef}`);
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 md:px-10 py-10">
      {/* Progress */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Étape 3 sur 3
            </span>
            <h2 className="text-xl font-bold">Confirmation</h2>
          </div>
          <span className="text-sm font-bold bg-primary/10 text-primary px-3 py-1 rounded-full">
            100% terminé
          </span>
        </div>
        <div className="h-3 w-full bg-primary/10 rounded-full overflow-hidden">
          <div className="h-full bg-primary w-full rounded-full relative">
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          </div>
        </div>
        <div className="flex justify-between mt-4">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-sm">check_circle</span>
            <span className="text-xs font-bold uppercase">Client</span>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-sm">check_circle</span>
            <span className="text-xs font-bold uppercase">Récapitulatif</span>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-sm">check_circle</span>
            <span className="text-xs font-bold uppercase">Confirmation</span>
          </div>
        </div>
      </div>

      {/* Booking ref */}
      <div className="bg-primary/10 rounded-2xl p-6 mb-8 border border-primary/20">
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Code à présenter à l'agence</p>
        <p className="text-4xl font-black text-primary tracking-wider">{bookingRef}</p>
        <p className="text-xs text-slate-500 mt-2">
          Gardez ce code. Vous le donnerez à l’agent pour récupérer le véhicule.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Car */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-6 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-64 h-44 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
              {car?.img ? (
                <img src={car.img} alt={car.name} className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-slate-400">
                  <span className="material-symbols-outlined text-6xl">directions_car</span>
                </div>
              )}
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Véhicule</p>
              <h3 className="text-2xl font-black">{car?.name}</h3>
              <p className="text-sm text-slate-500 mt-1">Agence: {car?.agency} — Casablanca</p>

              <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 dark:bg-slate-800 px-3 py-1">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  {sp.get("from")} {sp.get("fromTime")} → {sp.get("to")} {sp.get("toTime")}
                </span>
              </div>
            </div>
          </div>

          {/* Next steps */}
          <div className="rounded-xl bg-white dark:bg-slate-900 p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">checklist</span>
              Prochaines étapes
            </h3>

            <div className="space-y-4">
              {[
                { n: 1, title: "Allez à l'agence", desc: "Aéroport Mohammed V, Casablanca (CMN)" },
                { n: 2, title: "Présentez vos documents", desc: "Permis + CIN + email de réservation" },
                { n: 3, title: "Donnez le code", desc: `Code: ${bookingRef} (obligatoire)` },
                { n: 4, title: "Versez la caution", desc: "5,000 MAD (remboursable)" },
              ].map((s) => (
                <div key={s.n} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-black text-sm">{s.n}</span>
                  </div>
                  <div>
                    <p className="font-bold">{s.title}</p>
                    <p className="text-sm text-slate-500">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Accept */}
          <div className="flex items-start gap-3 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
            <input
              id="accept"
              className="mt-1 rounded border-slate-300 text-primary focus:ring-primary"
              type="checkbox"
              checked={accept}
              onChange={(e) => setAccept(e.target.checked)}
            />
            <label htmlFor="accept" className="text-sm text-slate-600 dark:text-slate-400">
              J'accepte les conditions générales de vente.
            </label>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to={`/reservation/summary/${id}?${qs}`}
              className="flex-1 px-6 py-4 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl font-medium text-center hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Retour
            </Link>

            <button
              onClick={confirm}
              className={`flex-1 px-6 py-4 bg-primary text-white rounded-xl font-bold text-center hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 ${
                accept ? "" : "opacity-50 pointer-events-none"
              }`}
            >
              Confirmer la réservation
            </button>
          </div>
        </div>

        {/* Right */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-xl bg-white dark:bg-slate-900 p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <h3 className="text-lg font-bold mb-4">Résumé des coûts</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Durée (x{days})</span>
                <span className="font-semibold">{price} MAD</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">TVA 20%</span>
                <span className="font-semibold">{tva} MAD</span>
              </div>
              <hr className="border-slate-100 dark:border-slate-800" />
              <div className="flex justify-between items-end">
                <span className="text-slate-500 font-bold">Total</span>
                <span className="text-2xl font-black text-primary">{total} MAD</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-primary/5 border border-primary/10 rounded-xl">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Important</p>
              <p className="text-sm mt-2 text-slate-600 dark:text-slate-400">
                À l’agence, : <b>Permis</b> + <b>CIN</b> + <b>Code</b>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}