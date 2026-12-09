import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import TitreRevele from "@/components/motion/TitreRevele";

export default function HeroOffre() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-noir text-creme">
      {/* Méta haut de page */}
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 pt-24 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-creme/45 md:px-10 md:pt-28">
        <span className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-brand" />
          Prototype de démonstration
        </span>
        <span className="hidden sm:inline">Essonne &amp; Sud 77 — Bois &amp; Métal</span>
      </div>

      {/* Corps */}
      <div className="mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-10 px-5 py-14 md:grid-cols-12 md:gap-8 md:px-10">
        <div className="md:col-span-7 lg:col-span-7">
          <TitreRevele
            lignes={[
              "La matière",
              "ne se jette pas.",
              <span key="i" className="italic text-brand">
                Elle change d’atelier.
              </span>,
            ]}
            className="font-titre text-[clamp(2.7rem,7vw,6.4rem)] font-medium leading-[0.95] tracking-[-0.02em]"
          />

          <Reveal
            delay={0.5}
            className="mt-8 max-w-xl text-lg leading-relaxed text-creme/70"
          >
            Place de marché B2B entre professionnels du bois et de la
            métallurgie : vos chutes et surplus bruts trouvent preneur à
            quelques kilomètres. Collecte et livraison directes, sans entrepôt.
          </Reveal>

          <Reveal
            delay={0.65}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="/#inscription"
              className="group rounded-full bg-brand px-8 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-encre transition-[transform,filter] duration-[var(--dur-base)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:brightness-105"
            >
              Rejoindre la liste
            </a>
            <a
              href="/#fonctionnement"
              className="lien-nav text-sm font-semibold uppercase tracking-[0.08em] text-creme/80"
            >
              Voir comment ça marche
            </a>
          </Reveal>
        </div>

        {/* Slab image à parallaxe */}
        <div className="md:col-span-5 lg:col-span-5">
          <Reveal delay={0.3} y={40}>
            <div className="relative">
              <span className="absolute left-0 top-0 z-10 -translate-y-full pb-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-creme/50">
                N° 01 — Bois en circulation
              </span>
              <div className="h-px w-full bg-brand" />
              <Parallax className="mt-0 h-[340px] w-full sm:h-[460px] md:h-[560px]">
                <img
                  src="/img/hero-bois.jpg"
                  alt="Chutes et sciages de bois empilés dans un atelier"
                  className="h-full w-full object-cover"
                />
              </Parallax>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Pied du hero */}
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 pb-8 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-creme/40 md:px-10">
        <span>Économie circulaire locale</span>
        <span className="flex items-center gap-2">
          Défiler
          <span className="inline-block h-4 w-px animate-bounce bg-creme/40" />
        </span>
      </div>
    </section>
  );
}
