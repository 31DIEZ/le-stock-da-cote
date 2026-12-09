import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Cadre à parallaxe verticale. L'enfant (typiquement une <img> en
 * object-cover) déborde volontairement du cadre et glisse au scroll ;
 * le cadre masque le débord, donc aucun vide n'apparaît.
 */
export default function Parallax({ children, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y }}
        className="absolute -inset-y-[12%] inset-x-0"
      >
        {children}
      </motion.div>
    </div>
  );
}
