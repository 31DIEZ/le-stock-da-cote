import { NOM_SITE, EMAIL_CONTACT } from "@/lib/site";

const liens = [
  { href: "/#fonctionnement", libelle: "Comment ça marche" },
  { href: "/#pour-qui", libelle: "Pour qui" },
  { href: "/#zone", libelle: "Zone & matières" },
  { href: "/#inscription", libelle: "Liste d’attente" },
];

export default function PiedDePageSite() {
  return (
    <footer className="bg-encre text-creme/70">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <img
              src="/logo-blanc.webp"
              alt={NOM_SITE}
              className="h-14 w-auto"
            />
            <p className="mt-5 text-sm leading-relaxed">
              Place de marché B2B pour la revalorisation des chutes de bois et
              de métaux bruts entre professionnels.
            </p>
          </div>

          <nav className="grid gap-3">
            {liens.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm transition-colors duration-[var(--dur-fast)] hover:text-creme"
              >
                {l.libelle}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 border-t border-creme/15 pt-6 text-xs leading-relaxed text-creme/50">
          <p>
            Projet scolaire réalisé dans le cadre du Challenge Lean Startup de
            MyDigitalSchool. Prototype — aucune transaction réelle.
            {EMAIL_CONTACT ? ` Contact : ${EMAIL_CONTACT}.` : ""}
          </p>
        </div>
      </div>
    </footer>
  );
}
