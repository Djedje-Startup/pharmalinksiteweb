const testimonials = [
  {
    quote:
      "En pleine nuit, mon fils avait besoin de médicaments. PharmaLink m'a trouvé une pharmacie de garde ouverte en moins d'une minute.",
    name: "Nadia M.",
    role: "Bacongo, Brazzaville",
  },
  {
    quote:
      "Fini les allers-retours entre pharmacies. Je vérifie maintenant la disponibilité d'un produit avant même de sortir de chez moi.",
    name: "Fabrice O.",
    role: "Pointe-Noire",
  },
  {
    quote:
      "Une application simple, rapide, et vraiment adaptée à notre quotidien à Brazzaville. Je la recommande à toute ma famille.",
    name: "Grace K.",
    role: "Moungali, Brazzaville",
  },
];

export function Testimonials() {
  return (
    <section id="avis" className="bg-slate-50/60 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">Témoignages</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Ils font confiance à PharmaLink
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-2xl bg-white p-7 shadow-sm shadow-slate-100 ring-1 ring-slate-100"
            >
              <blockquote className="text-slate-700">
                <p>&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
