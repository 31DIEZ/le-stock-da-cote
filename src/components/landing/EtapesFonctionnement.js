const etapes = [
  {
    num: "01",
    titre: "Publiez ou cherchez",
    texte:
      "Une entreprise publie ses chutes de bois ou de métaux bruts. Une autre trouve la matière dont elle a besoin, près de chez elle.",
  },
  {
    num: "02",
    titre: "Commandez en ligne",
    texte:
      "L’acheteur commande sur la plateforme. Les frais de livraison sont partagés à parts égales entre le vendeur et l’acheteur.",
  },
  {
    num: "03",
    titre: "Collecte & livraison directes",
    texte:
      "La marchandise est collectée chez le vendeur et livrée directement chez l’acheteur, sans passer par un entrepôt.",
  },
];

export default function EtapesFonctionnement() {
  return (
    <section id="fonctionnement" className="bg-encre text-creme">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <div data-reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Le parcours
          </p>
          <h2 className="mt-4 font-titre text-3xl font-bold tracking-tight sm:text-5xl">
            Trois étapes, zéro entrepôt
          </h2>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-lg bg-creme/10 md:grid-cols-3">
          {etapes.map((e, i) => (
            <div
              key={e.num}
              data-reveal
              style={{ transitionDelay: `${i * 100}ms` }}
              className="bg-encre p-8 md:p-10"
            >
              <span className="font-titre text-5xl font-bold text-brand">
                {e.num}
              </span>
              <h3 className="mt-6 font-titre text-xl font-semibold text-creme">
                {e.titre}
              </h3>
              <p className="mt-3 leading-relaxed text-creme/65">{e.texte}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
