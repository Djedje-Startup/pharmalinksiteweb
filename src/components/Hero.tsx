import { ClockIcon, MapPinIcon, SearchIcon } from "./icons";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 size-[32rem] rounded-full bg-emerald-100 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-40 size-[28rem] rounded-full bg-emerald-50 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700">
            <span className="flex size-2 rounded-full bg-emerald-500" />
            Disponible à Brazzaville & Pointe-Noire
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Trouvez une pharmacie
            <span className="block text-emerald-600">de garde en quelques secondes</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            PharmaLink vous aide à localiser instantanément les pharmacies ouvertes près
            de vous et à vérifier la disponibilité de vos médicaments, partout au Congo.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://expo.dev/accounts/djedje-ngapi/projects/pharmalink/builds/932e640f-6853-4410-acc4-74643c83177f"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-600/25 transition-all hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/30"
            >
              Télécharger gratuitement
            </a>
            <a
              href="#comment-ca-marche"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 transition-colors hover:border-emerald-200 hover:text-emerald-700"
            >
              Voir comment ça marche
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <MapPinIcon className="size-4 text-emerald-600" />
              120+ pharmacies référencées
            </div>
            <div className="flex items-center gap-2">
              <ClockIcon className="size-4 text-emerald-600" />
              Gardes 24h/24
            </div>
            <div className="flex items-center gap-2">
              <SearchIcon className="size-4 text-emerald-600" />
              Recherche de produits
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2.5rem] shadow-2xl shadow-slate-300/50 ring-1 ring-slate-900/5">
            <img
              src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1000&q=80"
              alt="Étagères d'une pharmacie remplies de médicaments"
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
          </div>

          <div className="absolute -left-6 top-10 hidden w-56 rounded-2xl bg-white p-4 shadow-xl shadow-slate-300/40 ring-1 ring-slate-100 sm:block">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <MapPinIcon className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Pharmacie du Centre</p>
                <p className="text-xs text-emerald-600">● Ouverte · Garde ce soir</p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-4 w-52 rounded-2xl bg-white p-4 shadow-xl shadow-slate-300/40 ring-1 ring-slate-100 sm:right-2">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white">
                <SearchIcon className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Paracétamol 500mg</p>
                <p className="text-xs text-slate-500">Disponible · 3 pharmacies proches</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
