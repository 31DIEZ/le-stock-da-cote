import { useEffect } from "react";
import { Space_Grotesk, Hanken_Grotesk } from "next/font/google";
import "@/styles/globals.css";
import BandeauPrototype from "@/components/cadre/BandeauPrototype";
import EnTeteSite from "@/components/cadre/EnTeteSite";
import PiedDePageSite from "@/components/cadre/PiedDePageSite";

// Titres : grotesque géométrique anguleux, en écho au « S » isométrique du logo.
const titre = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--police-titre",
});
// Texte : grotesque sobre et lisible.
const texte = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--police-texte",
});

export default function App({ Component, pageProps }) {
  // Reveal au scroll : un seul observer pour tout le site.
  useEffect(() => {
    const cibles = document.querySelectorAll("[data-reveal]");
    if (!cibles.length) return;
    const obs = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("est-visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    cibles.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <div
      className={`${titre.variable} ${texte.variable} flex min-h-screen flex-col bg-fond font-texte text-anthracite antialiased`}
    >
      <BandeauPrototype />
      <EnTeteSite />
      <main className="flex-1">
        <Component {...pageProps} />
      </main>
      <PiedDePageSite />
    </div>
  );
}
