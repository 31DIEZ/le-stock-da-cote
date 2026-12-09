import Link from "next/link";
import { NOM_SITE } from "@/lib/site";

const liens = [
  { href: "/#fonctionnement", libelle: "Comment ça marche" },
  { href: "/#pour-qui", libelle: "Pour qui" },
  { href: "/#zone", libelle: "Zone & matières" },
];

export default function EnTeteSite() {
  return (
    <header className="sticky top-0 z-50 border-b border-anthracite/10 bg-fond/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3">
        <Link href="/" className="shrink-0" aria-label={NOM_SITE}>
          <img src="/logo.webp" alt={NOM_SITE} className="h-11 w-auto sm:h-12" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {liens.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-anthracite/70 transition-colors duration-[var(--dur-fast)] hover:text-anthracite"
            >
              {l.libelle}
            </a>
          ))}
        </nav>

        <a
          href="/#inscription"
          className="shrink-0 rounded-full bg-encre px-5 py-2.5 text-sm font-semibold text-creme transition-[filter,transform] duration-[var(--dur-base)] ease-[var(--ease-out)] hover:brightness-110"
        >
          Rejoindre la liste
        </a>
      </div>
    </header>
  );
}
