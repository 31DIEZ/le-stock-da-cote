import FormulaireInscription from "./FormulaireInscription";

export default function SectionInscription() {
  return (
    <section id="inscription" className="bg-encre text-creme">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-2 md:items-center md:gap-16 md:py-28">
        <div data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Liste d’attente
          </p>
          <h2 className="mt-4 font-titre text-3xl font-bold tracking-tight sm:text-5xl">
            Premiers informés,
            <br />
            premiers servis
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-creme/70">
            Laissez votre e-mail professionnel pour être prévenu dès
            l’ouverture du service dans votre zone. Deux minutes, aucun
            engagement.
          </p>
        </div>

        <div data-reveal style={{ transitionDelay: "100ms" }}>
          <FormulaireInscription />
        </div>
      </div>
    </section>
  );
}
