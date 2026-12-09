import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Révèle son contenu à l'entrée dans le viewport (une seule fois).
 * Respecte prefers-reduced-motion via <MotionConfig reducedMotion="user">.
 */
export default function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 28,
  duration = 0.9,
  className,
  ...props
}) {
  const Balise = motion[as] ?? motion.div;
  return (
    <Balise
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration, ease: EASE, delay }}
      className={className}
      {...props}
    >
      {children}
    </Balise>
  );
}
