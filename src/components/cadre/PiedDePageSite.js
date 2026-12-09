import { NOM_SITE, EMAIL_CONTACT } from "@/lib/site";

const liens = [
  { href: "/#fonctionnement", libelle: "Le parcours" },
  { href: "/#pour-qui", libelle: "Pour qui" },
  { href: "/#zone", libelle: "Zone & matières" },
  { href: "/#inscription", libelle: "Liste d’attente" },
];

export default function PiedDePageSite() {
  return (
    <footer className="bg-noir text-creme/70">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-10 md:py-20">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <img
              src="/logo-blanc.webp"
              alt={NOM_SITE}
              className="h-16 w-auto"
            />
            <p className="mt-6 leading-relaxed text-creme/60">
              Place de marché B2B pour la revalorisation des chutes de bois et
              de métaux bruts entre professionnels.
            </p>
          </div>

          <nav className="grid gap-3">
            {liens.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="lien-nav w-fit text-sm font-medium uppercase tracking-[0.1em] text-creme/70 hover:text-creme"
              >
                {l.libelle}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-creme/12 pt-7 text-xs leading-relaxed text-creme/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Projet scolaire — Challenge Lean Startup, MyDigitalSchool. Prototype,
            aucune transaction réelle.
            {EMAIL_CONTACT ? ` Contact : ${EMAIL_CONTACT}.` : ""}
          </p>
          <p className="chiffres">© {new Date().getFullYear()} {NOM_SITE}</p>
        </div>
      </div>
    </footer>
  );
}
