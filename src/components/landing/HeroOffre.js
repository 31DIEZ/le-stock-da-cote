const chips = [
  "Bois & métal bruts",
  "Essonne & Sud 77",
  "Collecte & livraison incluses",
];

export default function HeroOffre() {
  return (
    <section className="relative overflow-hidden bg-encre text-creme">
      {/* Trame isométrique discrète en écho au logo (blocs empilés) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(60deg, #fff 0 1px, transparent 1px 64px), repeating-linear-gradient(-60deg, #fff 0 1px, transparent 1px 64px)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-28">
        <div data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Économie circulaire locale — Bois &amp; Métal
          </p>

          <h1 className="mt-6 font-titre text-[2.6rem] font-bold leading-[1.02] tracking-tight sm:text-6xl">
            La matière ne se jette pas.
            <br />
            Elle <span className="text-brand">change d’atelier</span>.
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-creme/75">
            Place de marché B2B qui met en relation les entreprises du bois et
            de la métallurgie pour vendre et acheter leurs chutes et surplus
            bruts — collecte et livraison directes, sans entrepôt
            intermédiaire.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="/#inscription"
              className="rounded-full bg-brand px-7 py-3.5 font-semibold text-encre transition-[filter,transform] duration-[var(--dur-base)] ease-[var(--ease-out)] hover:brightness-105 hover:-translate-y-0.5"
            >
              Rejoindre la liste d’attente
            </a>
            <a
              href="/#fonctionnement"
              className="rounded-full border border-creme/25 px-7 py-3.5 font-semibold text-creme transition-colors duration-[var(--dur-base)] hover:border-creme/60"
            >
              Comment ça marche
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-creme/60">
            {chips.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div
          data-reveal
          style={{ transitionDelay: "120ms" }}
          className="relative"
        >
          <div className="absolute -left-4 -top-4 hidden h-24 w-24 border-l-2 border-t-2 border-brand md:block" />
          <img
            src="/img/hero.jpg"
            alt="Matières premières brutes stockées en atelier, prêtes à être réemployées"
            className="relative h-72 w-full rounded-lg object-cover shadow-2xl sm:h-96 md:aspect-[4/5] md:h-auto"
          />
          <div className="absolute -bottom-4 -right-4 hidden h-24 w-24 border-b-2 border-r-2 border-brand md:block" />
        </div>
      </div>
    </section>
  );
}
