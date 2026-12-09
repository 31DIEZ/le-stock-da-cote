import FormulaireInscription from "./FormulaireInscription";

export default function SectionInscription() {
  return (
    <section id="inscription" className="mx-auto max-w-2xl px-4 py-14">
      <h2 className="text-center font-titre text-2xl font-bold sm:text-3xl">
        Rejoignez la liste d’attente
      </h2>
      <p className="mb-8 mt-3 text-center">
        Soyez parmi les premiers professionnels informés de l’ouverture du
        service dans votre zone.
      </p>
      <FormulaireInscription />
    </section>
  );
}
