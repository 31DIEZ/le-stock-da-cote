const profils = [
  {
    titre: "Vous vendez des chutes ou des surplus",
    image: "/img/bois.jpg",
    alt: "Planches de bois brut empilées en atelier",
    points: [
      "Transformez des matières inutilisées en revenus",
      "Libérez de l’espace dans votre atelier",
      "Trouvez des acheteurs près de chez vous",
      "Ne vous occupez pas du transport",
    ],
  },
  {
    titre: "Vous achetez des matières premières",
    image: "/img/metal.jpg",
    alt: "Tôles et plaques de métal stockées en entrepôt",
    points: [
      "Accédez à des matières potentiellement moins chères que le neuf",
      "Trouvez de nouveaux fournisseurs locaux",
      "Consultez des fiches détaillées avec photos",
      "Recevez la marchandise directement chez vous",
    ],
  },
];

export default function PourQui() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-titre text-2xl font-bold sm:text-3xl">
          Pour qui ?
        </h2>
        <p className="mt-2">
          Les professionnels du bois et de la métallurgie : menuiseries,
          charpenteries, chaudronneries, tôleries, ateliers d’usinage, artisans…
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {profils.map((p) => (
            <div key={p.titre} className="overflow-hidden rounded-lg bg-fond">
              <img
                src={p.image}
                alt={p.alt}
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
              <h3 className="font-titre text-lg font-bold">{p.titre}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />
                    {pt}
                  </li>
                ))}
              </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
