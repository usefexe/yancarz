
// src/pages/Agencies.jsx
import { Link } from "react-router-dom";

const agencies = [
  {
    name: "Yaan Express",
    letter: "Y",
    badgeClass: "bg-primary/10 text-primary",
    rating: "4.9",
    reviews: "324 avis",
    desc: "Leader de la location premium au Maroc. Flotte neuve et service conciergerie dédié pour une expérience sans faille.",
    cities: "Casablanca, Rabat, Marrakech, Tanger",
    query: "YaanExpress",
  },
  {
    name: "Budget Maroc",
    letter: "B",
    badgeClass: "bg-blue-100 text-blue-600",
    rating: "4.7",
    reviews: "256 avis",
    desc: "La solution économique sans compromis sur la qualité. Prix compétitifs et transparence totale sur tous les frais.",
    cities: "Casablanca, Agadir, Fès, Oujda",
    query: "BudgetMaroc",
  },
  {
    name: "Hertz Morocco",
    letter: "H",
    badgeClass: "bg-red-100 text-red-600",
    rating: "4.8",
    reviews: "189 avis",
    desc: "Standard international d'excellence. Programme de fidélité avantageux et assistance routière 24h/24.",
    cities: "Casablanca, Marrakech, Tanger, Rabat",
    query: "HertzMorocco",
  },
  {
    name: "Roc-a-Car",
    letter: "R",
    badgeClass: "bg-amber-100 text-amber-600",
    rating: "4.6",
    reviews: "412 avis",
    desc: "Spécialiste du sud marocain. Véhicules tout-terrain parfaitement entretenus pour l'aventure et les routes désertiques.",
    cities: "Agadir, Marrakech, Laâyoune, Dakhla",
    query: "RocACar",
  },
  {
    name: "Atlas Rent",
    letter: "A",
    badgeClass: "bg-purple-100 text-purple-600",
    rating: "4.5",
    reviews: "178 avis",
    desc: "Agence familiale avec service personnalisé. Conseils d'itinéraire et équipements bébé disponibles sur demande.",
    cities: "Marrakech, Fès, Meknès, Ifrane",
    query: "AtlasRent",
  },
  {
    name: "City Drive",
    letter: "C",
    badgeClass: "bg-cyan-100 text-cyan-600",
    rating: "4.7",
    reviews: "203 avis",
    desc: "Location courte durée et utilitaires professionnels. Livraison à domicile et reprise dans toute la ville.",
    cities: "Casablanca, Rabat, Tanger, Tétouan",
    query: "CityDrive",
  },
];

export default function Agencies() {
  return (
    <main className="flex-1">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary/10 via-background-light to-primary/5 py-12 dark:from-primary/5 dark:via-background-dark dark:to-primary/10 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-4 text-3xl font-black tracking-tight text-slate-900 dark:text-white lg:text-4xl">
            Nos agences <span className="text-primary">partenaires</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            Découvrez notre réseau d'agences de confiance à travers le Maroc. Des professionnels sélectionnés pour vous offrir le meilleur service de location.
          </p>
        </div>
      </section>

      {/* Agencies Grid */}
      <section className="bg-white py-16 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {agencies.map((a) => (
              <article
                key={a.name}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-6 transition-all hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-xl ${a.badgeClass}`}>
                    <span className="text-2xl font-black">{a.letter}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{a.name}</h3>
                    <div className="flex items-center gap-1 text-amber-400">
                      <span className="material-symbols-outlined text-sm">star</span>
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{a.rating}</span>
                      <span className="text-xs text-slate-500">({a.reviews})</span>
                    </div>
                  </div>
                </div>

                <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">{a.desc}</p>

                <div className="mb-4 flex items-center gap-2 text-sm text-slate-500">
                  <span className="material-symbols-outlined text-lg text-primary">location_on</span>
                  <span>{a.cities}</span>
                </div>

                <Link
                  to={`/search?agency=${encodeURIComponent(a.query)}`}
                  className="block w-full rounded-xl bg-primary py-3 text-center font-bold text-white transition-all hover:bg-primary/90"
                >
                  Voir véhicules
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-background-light py-16 dark:bg-background-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-primary p-8 text-center text-white lg:p-12">
            <h2 className="mb-4 text-2xl font-bold lg:text-3xl">Vous êtes une agence de location ?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-white/90">
              Rejoignez notre réseau de partenaires et augmentez votre visibilité auprès de milliers de clients potentiels.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-primary transition-all hover:bg-slate-100"
            >
              <span className="material-symbols-outlined">business</span>
              Devenir partenaire
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}