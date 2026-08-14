export function CtaDownload() {
  return (
    <section id="telecharger" className="relative overflow-hidden bg-emerald-600 py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-emerald-500/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-24 size-96 rounded-full bg-emerald-700/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Ne cherchez plus une pharmacie à l'aveugle
        </h2>
        <p className="mt-4 text-lg text-emerald-50">
          Téléchargez PharmaLink dès aujourd'hui et gardez toujours une longueur d'avance
          sur vos besoins en santé, à Brazzaville comme à Pointe-Noire.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://expo.dev/accounts/djedje-ngapi/projects/pharmalink/builds/932e640f-6853-4410-acc4-74643c83177f"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-64 items-center justify-center gap-3 rounded-xl bg-slate-900 px-6 py-3.5 text-white transition-colors hover:bg-slate-800"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8.85-.16 1.66-.85 3.08-.72 1.71.14 2.98.85 3.83 2.13-3.35 2-2.63 6.36.63 7.63-.72 1.5-1.55 2.99-2.62 3.13ZM12.03 7.25c-.15-2.23 1.66-4.06 3.75-4.25.29 2.34-2.06 4.42-3.75 4.25Z" />
            </svg>
            <span className="text-left">
              <span className="block text-[11px] leading-none text-slate-300">Disponible sur</span>
              <span className="block text-base font-semibold leading-tight">App Store</span>
            </span>
          </a>

          <a
            href="https://expo.dev/accounts/djedje-ngapi/projects/pharmalink/builds/932e640f-6853-4410-acc4-74643c83177f"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-64 items-center justify-center gap-3 rounded-xl bg-slate-900 px-6 py-3.5 text-white transition-colors hover:bg-slate-800"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="currentColor">
              <path d="M3.6 2.4a1.5 1.5 0 0 0-.6 1.2v16.8a1.5 1.5 0 0 0 .6 1.2l9.4-9.6-9.4-9.6Zm11 9.6 2.5 2.5-11.6 6.5 9.1-9Zm3.8-3.8 2.9 1.7c.8.5.8 1.6 0 2.1l-2.9 1.7-2.7-2.7 2.7-2.8ZM4.4 2l11.6 6.5-2.5 2.5-9.1-9Z" />
            </svg>
            <span className="text-left">
              <span className="block text-[11px] leading-none text-slate-300">Disponible sur</span>
              <span className="block text-base font-semibold leading-tight">Google Play</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
