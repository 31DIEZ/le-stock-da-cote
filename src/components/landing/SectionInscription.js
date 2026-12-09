import Reveal from "@/components/motion/Reveal";
import FormulaireInscription from "./FormulaireInscription";

export default function SectionInscription() {
  return (
    <section id="inscription" className="bg-brand text-encre">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-5 py-28 md:grid-cols-2 md:items-center md:gap-20 md:px-10 md:py-36">
        <Reveal>
          <p className="mb-5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-encre/60">
            (05) — Liste d’attente
          </p>
          <h2 className="font-titre text-[clamp(2.3rem,5.5vw,5rem)] font-medium leading-[0.98] tracking-[-0.02em]">
            Premiers informés,
            <br />
            <span className="italic">premiers servis.</span>
          </h2>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-encre/75">
            Laissez votre e-mail professionnel pour être prévenu dès l’ouverture
            du service dans votre zone. Deux minutes, aucun engagement.
          </p>
        </Reveal>

        <Reveal delay={0.12} y={40}>
          <FormulaireInscription />
        </Reveal>
      </div>
    </section>
  );
}
