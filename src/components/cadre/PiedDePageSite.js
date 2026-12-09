import { NOM_SITE, EMAIL_CONTACT } from "@/lib/site";

export default function PiedDePageSite() {
  return (
    <footer className="bg-anthracite text-sm text-white/80">
      <div className="mx-auto max-w-6xl space-y-1 px-4 py-6">
        <img src="/logo-blanc.webp" alt={NOM_SITE} className="h-14 w-auto" />
        <p>
          Projet scolaire réalisé dans le cadre du Challenge Lean Startup de
          MyDigitalSchool. Prototype : aucune transaction réelle.
        </p>
        {EMAIL_CONTACT && <p>Contact : {EMAIL_CONTACT}</p>}
      </div>
    </footer>
  );
}
