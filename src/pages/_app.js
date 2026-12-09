import { useEffect } from "react";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import "@/styles/globals.css";
import EnTeteSite from "@/components/cadre/EnTeteSite";
import PiedDePageSite from "@/components/cadre/PiedDePageSite";

// Titres : serif à fort contraste, caractère éditorial/craft.
const titre = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--police-titre",
});
// Texte : grotesque net et neutre.
const texte = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--police-texte",
});

export default function App({ Component, pageProps }) {
  useEffect(() => {
    const reduit = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis;
    let raf;
    if (!reduit) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
      const boucle = (t) => {
        lenis.raf(t);
        raf = requestAnimationFrame(boucle);
      };
      raf = requestAnimationFrame(boucle);
    }

    // Ancres internes : défilement doux avec décalage sous l'en-tête.
    const onClick = (e) => {
      const a = e.target.closest('a[href*="#"]');
      if (!a) return;
      const href = a.getAttribute("href");
      const id = href.split("#")[1];
      if (!id) return;
      const cible = document.getElementById(id);
      if (!cible) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(cible, { offset: -72, duration: 1.1 });
      else cible.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      if (raf) cancelAnimationFrame(raf);
      if (lenis) lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`${titre.variable} ${texte.variable} flex min-h-screen flex-col bg-fond font-texte text-anthracite`}
      >
        <div className="grain" aria-hidden="true" />
        <EnTeteSite />
        <main className="flex-1">
          <Component {...pageProps} />
        </main>
        <PiedDePageSite />
      </div>
    </MotionConfig>
  );
}
