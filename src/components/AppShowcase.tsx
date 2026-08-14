import { ChevronRightIcon } from "./icons";

const bullets = [
  "Carte interactive des pharmacies ouvertes et de garde",
  "Recherche instantanée par nom de médicament ou de pharmacie",
  "Notifications de disponibilité en temps réel",
  "Interface simple, rapide et pensée pour le Congo",
];

export function AppShowcase() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">L'application</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Votre pharmacie la plus proche, toujours à portée de main
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Conçue pour les réalités du terrain à Brazzaville et Pointe-Noire, PharmaLink
              fonctionne même avec une connexion limitée pour vous garantir un accès rapide
              à l'information qui compte.
            </p>

            <ul className="mt-8 space-y-4">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <ChevronRightIcon className="size-4" />
                  </span>
                  <span className="text-slate-700">{b}</span>
                </li>
              ))}
            </ul>

            <a
              href="#telecharger"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-slate-900 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Essayer PharmaLink
              <ChevronRightIcon className="size-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=80"
              alt="Pharmacien conseillant un client"
              className="aspect-3/4 w-full translate-y-8 rounded-2xl object-cover shadow-lg shadow-slate-300/40"
            />
            <img
              src="https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&w=700&q=80"
              alt="Boîtes de médicaments rangées"
              className="aspect-3/4 w-full rounded-2xl object-cover shadow-lg shadow-slate-300/40"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
