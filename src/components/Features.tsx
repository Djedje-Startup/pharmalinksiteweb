import { BellIcon, ClockIcon, MapPinIcon, PillIcon, SearchIcon, ShieldIcon } from "./icons";

const features = [
  {
    icon: ClockIcon,
    title: "Pharmacies de garde en direct",
    description:
      "Consultez à tout moment la liste des pharmacies de garde ouvertes près de chez vous, mise à jour en temps réel.",
  },
  {
    icon: SearchIcon,
    title: "Recherche de médicaments",
    description:
      "Cherchez un médicament précis et découvrez instantanément quelles pharmacies l'ont en stock autour de vous.",
  },
  {
    icon: MapPinIcon,
    title: "Localisation & itinéraire",
    description:
      "Géolocalisez la pharmacie la plus proche et obtenez l'itinéraire le plus rapide pour vous y rendre.",
  },
  {
    icon: BellIcon,
    title: "Alertes de disponibilité",
    description:
      "Soyez notifié dès qu'un produit en rupture redevient disponible dans une pharmacie proche de vous.",
  },
  {
    icon: PillIcon,
    title: "Catalogue de produits",
    description:
      "Parcourez un large catalogue de médicaments et de produits parapharmaceutiques référencés localement.",
  },
  {
    icon: ShieldIcon,
    title: "Informations fiables",
    description:
      "Des données vérifiées et actualisées avec les pharmacies partenaires pour des résultats dignes de confiance.",
  },
];

export function Features() {
  return (
    <section id="fonctionnalites" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">Fonctionnalités</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Tout ce qu'il faut pour ne jamais rester sans médicament
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Une seule application pour trouver rapidement une pharmacie ouverte et le
            produit dont vous avez besoin, où que vous soyez au Congo.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-slate-100 bg-white p-7 shadow-sm shadow-slate-100 transition-all hover:-translate-y-1 hover:border-emerald-100 hover:shadow-lg hover:shadow-emerald-100/50"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                <f.icon className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
