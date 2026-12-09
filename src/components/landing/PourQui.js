const profils = [
  {
    cote: "Côté vendeur",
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
    cote: "Côté acheteur",
    titre: "Vous achetez des matières premières",
    image: "/img/metal.jpg",
    alt: "Tôles et plaques de métal stockées en entrepôt",
    points: [
      "Accédez à des matières souvent moins chères que le neuf",
      "Trouvez de nouveaux fournisseurs locaux",
      "Consultez des fiches détaillées avec photos",
      "Recevez la marchandise directement chez vous",
    ],
  },
];

export default function PourQui() {
  return (
    <section id="pour-qui" className="bg-fond">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <div data-reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-dark">
            Pour qui
          </p>
          <h2 className="mt-4 font-titre text-3xl font-bold tracking-tight text-anthracite sm:text-5xl">
            Deux ateliers, un même flux de matière
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-anthracite/70">
            Menuiseries, charpenteries, chaudronneries, tôleries, ateliers
            d’usinage, artisans du bois et du métal.
          </p>
        </div>

        <div className="mt-16 space-y-16 md:space-y-24">
          {profils.map((p, i) => (
            <div
              key={p.titre}
              data-reveal
              className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="overflow-hidden rounded-lg">
                <img
                  src={p.image}
                  alt={p.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out)] hover:scale-[1.03]"
                />
              </div>

              <div>
                <p className="font-titre text-sm font-semibold uppercase tracking-[0.15em] text-brand-dark">
                  {p.cote}
                </p>
                <h3 className="mt-3 font-titre text-2xl font-bold text-anthracite sm:text-3xl">
                  {p.titre}
                </h3>
                <ul className="mt-6 space-y-3">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-anthracite/80">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-px w-5 shrink-0 bg-brand-dark"
                      />
                      <span>{pt}</span>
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
