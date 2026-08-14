const steps = [
  {
    number: "01",
    title: "Ouvrez l'application",
    description: "Lancez PharmaLink et laissez la géolocalisation détecter votre position à Brazzaville, Pointe-Noire ou ailleurs.",
  },
  {
    number: "02",
    title: "Cherchez une pharmacie ou un produit",
    description: "Filtrez les pharmacies de garde autour de vous ou recherchez directement le médicament dont vous avez besoin.",
  },
  {
    number: "03",
    title: "Rendez-vous sur place",
    description: "Consultez la disponibilité, l'itinéraire et les horaires, puis rendez-vous en toute confiance à la pharmacie choisie.",
  },
];

export function HowItWorks() {
  return (
    <section id="comment-ca-marche" className="bg-emerald-50/50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-emerald-900/10 ring-1 ring-slate-900/5">
              <img
                src="https://images.unsplash.com/photo-1580281657702-257584239a55?auto=format&fit=crop&w=1000&q=80"
                alt="Intérieur d'une pharmacie moderne avec rayonnages"
                className="aspect-4/5 w-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">Comment ça marche</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Trois étapes simples pour trouver ce qu'il vous faut
            </h2>

            <div className="mt-10 space-y-8">
              {steps.map((step) => (
                <div key={step.number} className="flex gap-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
