import Reveal from "@/components/motion/Reveal";

export default function Manifeste() {
  return (
    <section className="bg-fond">
      <div className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-40">
        <Reveal
          as="p"
          className="mb-10 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-brand-fort"
        >
          (01) — Le constat
        </Reveal>

        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-10">
          <Reveal
            as="h2"
            className="font-titre text-[clamp(1.9rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.015em] text-anthracite md:col-span-8"
          >
            Chaque jour, des ateliers paient pour jeter des chutes que d’autres,
            à quelques kilomètres,{" "}
            <span className="italic text-brand-fort">rachètent neuves</span> au
            prix fort.
          </Reveal>

          <Reveal
            delay={0.15}
            className="self-end text-lg leading-relaxed text-anthracite/65 md:col-span-4"
          >
            <p>
              Le Stock D’à Côté ferme cette boucle localement : ce qui est
              surplus pour l’un devient ressource pour l’autre. Sans entrepôt,
              sans intermédiaire inutile, sans kilomètres superflus.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
