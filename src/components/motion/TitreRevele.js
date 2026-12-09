import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Titre révélé ligne par ligne, chaque ligne montant derrière un masque.
 * `lignes` : tableau de contenus (string ou JSX), un par ligne.
 */
export default function TitreRevele({
  lignes,
  as = "h1",
  className = "",
  delay = 0,
}) {
  const Balise = motion[as] ?? motion.h1;
  return (
    <Balise
      className={className}
      initial="cache"
      animate="montre"
      aria-label={lignes.map((l) => (typeof l === "string" ? l : "")).join(" ")}
    >
      {lignes.map((ligne, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            variants={{
              cache: { y: "110%" },
              montre: { y: 0 },
            }}
            transition={{ duration: 0.95, ease: EASE, delay: delay + i * 0.12 }}
          >
            {ligne}
          </motion.span>
        </span>
      ))}
    </Balise>
  );
}
