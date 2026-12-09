import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/motion/Reveal";

const etapes = [
  {
    num: "01",
    titre: "Publiez ou cherchez",
    texte:
      "Une entreprise met en ligne ses chutes de bois ou de métaux bruts. Une autre trouve la matière dont elle a besoin, près de chez elle.",
  },
  {
    num: "02",
    titre: "Commandez en ligne",
    texte:
      "L’acheteur commande sur la plateforme. Les frais de livraison sont partagés à parts égales entre vendeur et acheteur.",
  },
  {
    num: "03",
    titre: "Collecte & livraison directes",
    texte:
      "La marchandise est collectée chez le vendeur et livrée directement chez l’acheteur. Aucun entrepôt, aucun détour.",
  },
];

export default function EtapesFonctionnement() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 65%"],
  });
  const echelle = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="fonctionnement" className="bg-encre text-creme">
      <div className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-36">
        <div className="mb-16 flex flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="mb-5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-brand">
              (02) — Le parcours
            </p>
            <h2 className="font-titre text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[1] tracking-[-0.02em]">
              Trois étapes,
              <br />
              <span className="italic">zéro entrepôt.</span>
            </h2>
          </Reveal>
          <Reveal
            delay={0.1}
            className="max-w-xs text-creme/60"
          >
            Un circuit court pensé pour les pros : de l’annonce à la livraison,
            la matière ne quitte jamais le territoire.
          </Reveal>
        </div>

        <div ref={ref} className="relative pl-10 md:pl-16">
          {/* Rail */}
          <div className="absolute left-0 top-2 bottom-2 w-px bg-creme/15">
            <motion.div
              style={{ scaleY: echelle }}
              className="absolute inset-0 origin-top bg-brand"
            />
          </div>

          <div className="flex flex-col gap-16 md:gap-24">
            {etapes.map((e) => (
              <Reveal
                key={e.num}
                className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-8"
              >
                <span className="chiffres font-titre text-5xl font-medium leading-none text-brand md:col-span-2 md:text-6xl">
                  {e.num}
                </span>
                <h3 className="font-titre text-2xl font-medium md:col-span-4 md:text-3xl">
                  {e.titre}
                </h3>
                <p className="max-w-md leading-relaxed text-creme/65 md:col-span-6">
                  {e.texte}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
