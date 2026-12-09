import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";

const profils = [
  {
    num: "01",
    cote: "Côté vendeur",
    titre: "Vous avez des chutes ou des surplus",
    image: "/img/bois.jpg",
    alt: "Sciages de bois brut empilés en atelier",
    points: [
      "Transformez des matières inutilisées en revenus",
      "Libérez de l’espace dans votre atelier",
      "Trouvez des acheteurs près de chez vous",
      "Ne vous occupez pas du transport",
    ],
  },
  {
    num: "02",
    cote: "Côté acheteur",
    titre: "Vous cherchez de la matière première",
    image: "/img/metal.jpg",
    alt: "Métaux bruts collectés pour réemploi",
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
      <div className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-36">
        <Reveal className="mb-20 max-w-2xl md:mb-28">
          <p className="mb-5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-brand-fort">
            (03) — Pour qui
          </p>
          <h2 className="font-titre text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-anthracite">
            Deux ateliers,
            <br />
            <span className="italic">un même flux de matière.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-anthracite/65">
            Menuiseries, charpenteries, chaudronneries, tôleries, ateliers
            d’usinage, artisans du bois et du métal.
          </p>
        </Reveal>

        <div className="space-y-24 md:space-y-36">
          {profils.map((p, i) => (
            <div
              key={p.num}
              className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16"
            >
              <Reveal
                y={40}
                className={i % 2 === 1 ? "md:order-2" : ""}
              >
                <Parallax className="h-[360px] w-full rounded-sm sm:h-[460px] md:h-[560px]">
                  <img
                    src={p.image}
                    alt={p.alt}
                    className="h-full w-full object-cover"
                  />
                </Parallax>
              </Reveal>

              <Reveal delay={0.1} className={i % 2 === 1 ? "md:order-1" : ""}>
                <div className="flex items-baseline gap-4">
                  <span className="chiffres font-titre text-4xl font-medium text-brand-fort">
                    {p.num}
                  </span>
                  <span className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-anthracite/50">
                    {p.cote}
                  </span>
                </div>
                <h3 className="mt-4 font-titre text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.01em] text-anthracite">
                  {p.titre}
                </h3>
                <ul className="mt-8 divide-y divide-anthracite/10 border-y border-anthracite/10">
                  {p.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-4 py-3.5 text-anthracite/80"
                    >
                      <span
                        aria-hidden="true"
                        className="h-px w-6 shrink-0 bg-brand-fort"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
