import { useEffect, useState } from "react";
import Link from "next/link";
import { NOM_SITE } from "@/lib/site";

const liens = [
  { href: "/#fonctionnement", libelle: "Le parcours" },
  { href: "/#pour-qui", libelle: "Pour qui" },
  { href: "/#zone", libelle: "Zone & matières" },
];

export default function EnTeteSite() {
  const [solide, setSolide] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolide(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-[var(--dur-base)] ${
        solide
          ? "border-b border-anthracite/10 bg-fond/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-3.5 md:px-10">
        <Link href="/" className="shrink-0" aria-label={NOM_SITE}>
          <img
            src={solide ? "/logo.webp" : "/logo-blanc.webp"}
            alt={NOM_SITE}
            className="h-10 w-auto sm:h-11"
          />
        </Link>

        <nav
          className={`hidden items-center gap-9 md:flex ${
            solide ? "text-anthracite/70" : "text-creme/80"
          }`}
        >
          {liens.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="lien-nav text-[0.8rem] font-medium uppercase tracking-[0.12em]"
            >
              {l.libelle}
            </a>
          ))}
        </nav>

        <a
          href="/#inscription"
          className={`shrink-0 rounded-full px-5 py-2.5 text-[0.8rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-[var(--dur-base)] ${
            solide
              ? "bg-encre text-creme hover:bg-anthracite"
              : "bg-brand text-encre hover:brightness-105"
          }`}
        >
          Liste d’attente
        </a>
      </div>
    </header>
  );
}
