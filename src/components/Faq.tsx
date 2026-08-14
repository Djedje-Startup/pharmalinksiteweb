import { useState } from "react";

const faqs = [
  {
    question: "PharmaLink est-elle gratuite ?",
    answer:
      "Oui, l'application est entièrement gratuite pour les utilisateurs qui cherchent une pharmacie ou un médicament.",
  },
  {
    question: "Dans quelles villes PharmaLink est-elle disponible ?",
    answer:
      "PharmaLink est actuellement disponible à Brazzaville et Pointe-Noire, avec une extension progressive vers d'autres villes du Congo.",
  },
  {
    question: "Comment les pharmacies de garde sont-elles mises à jour ?",
    answer:
      "Les plannings de garde sont synchronisés directement avec nos pharmacies partenaires et actualisés en temps réel.",
  },
  {
    question: "Puis-je réserver un produit avant de me déplacer ?",
    answer:
      "Vous pouvez vérifier la disponibilité d'un produit dans les pharmacies proches avant de vous déplacer, pour gagner du temps.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">FAQ</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Questions fréquentes
          </h2>
        </div>

        <div className="mt-12 divide-y divide-slate-100 rounded-2xl border border-slate-100">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-slate-900">{item.question}</span>
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="size-4" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">{item.answer}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
