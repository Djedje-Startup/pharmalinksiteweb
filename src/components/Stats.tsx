const stats = [
  { value: "120+", label: "Pharmacies partenaires" },
  { value: "8", label: "Villes couvertes" },
  { value: "24/7", label: "Gardes en temps réel" },
  { value: "1 500+", label: "Produits référencés" },
];

export function Stats() {
  return (
    <section className="border-y border-slate-100 bg-slate-50/60">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 sm:grid-cols-4 lg:px-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-3xl font-extrabold text-emerald-600 sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
