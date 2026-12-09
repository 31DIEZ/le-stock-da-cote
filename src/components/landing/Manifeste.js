export default function Manifeste() {
  return (
    <section className="bg-fond">
      <div className="mx-auto max-w-5xl px-5 py-24 md:py-32">
        <p
          data-reveal
          className="font-titre text-3xl font-semibold leading-[1.15] tracking-tight text-anthracite sm:text-5xl"
        >
          Chaque jour, des ateliers paient pour jeter des chutes de bois et de
          métal que d’autres, à quelques kilomètres, rachètent neuves au prix
          fort.
        </p>
        <p
          data-reveal
          style={{ transitionDelay: "100ms" }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-anthracite/70"
        >
          Le Stock D’à Côté ferme cette boucle localement : ce qui est surplus
          pour l’un devient ressource pour l’autre, sans entrepôt, sans
          intermédiaire inutile, sans kilomètres superflus.
        </p>
      </div>
    </section>
  );
}
