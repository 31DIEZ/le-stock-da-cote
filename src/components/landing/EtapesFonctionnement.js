const etapes = [
  {
    titre: "1. Publiez ou cherchez",
    texte:
      "Une entreprise publie ses chutes de bois ou de métaux bruts. Une autre trouve la matière dont elle a besoin, près de chez elle.",
  },
  {
    titre: "2. Commandez en ligne",
    texte:
      "L’acheteur commande sur la plateforme. Les frais de livraison sont partagés à parts égales entre le vendeur et l’acheteur.",
  },
  {
    titre: "3. Collecte et livraison directes",
    texte:
      "La marchandise est collectée chez le vendeur et livrée directement chez l’acheteur, sans passer par un entrepôt.",
  },
];

export default function EtapesFonctionnement() {
  return (
    <section id="fonctionnement" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="font-titre text-2xl font-bold sm:text-3xl">
        Comment ça marche
      </h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {etapes.map((e) => (
          <div key={e.titre} className="rounded-lg bg-white p-6 shadow-sm">
            <div className="mb-4 h-1.5 w-12 rounded bg-brand" />
            <h3 className="font-titre font-bold">{e.titre}</h3>
            <p className="mt-2 text-sm leading-relaxed">{e.texte}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
