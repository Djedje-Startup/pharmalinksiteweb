import { CrossLogoIcon } from "./icons";

export function Footer() {
  return (
    <footer className="bg-slate-900 py-14 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-10 sm:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <CrossLogoIcon className="size-5" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Pharma<span className="text-emerald-500">Link</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              L'application qui simplifie l'accès aux pharmacies de garde et aux
              médicaments partout au Congo Brazzaville.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h4 className="text-sm font-semibold text-white">Produit</h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li><a href="#fonctionnalites" className="hover:text-emerald-400">Fonctionnalités</a></li>
                <li><a href="#comment-ca-marche" className="hover:text-emerald-400">Comment ça marche</a></li>
                <li><a href="#faq" className="hover:text-emerald-400">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Entreprise</h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li><a href="#" className="hover:text-emerald-400">À propos</a></li>
                <li><a href="#" className="hover:text-emerald-400">Pharmacies partenaires</a></li>
                <li><a href="#" className="hover:text-emerald-400">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Légal</h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li><a href="#" className="hover:text-emerald-400">Confidentialité</a></li>
                <li><a href="#" className="hover:text-emerald-400">Conditions d'utilisation</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} PharmaLink. Tous droits réservés.</p>
          <p>Fait avec soin pour le Congo Brazzaville</p>
        </div>
      </div>
    </footer>
  );
}
