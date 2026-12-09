const acceptees = [
  "Bois brut non traité — chutes, planches, tasseaux, poutres",
  "Métaux bruts — acier, aluminium, cuivre, inox (tôles, plaques, barres, profilés)",
];

const exclues =
  "Matières peintes, vernies, traitées, contaminées ou assemblées, produits finis, plastiques, papier, textiles.";

export default function ZoneEtMatieres() {
  return (
    <section id="zone" className="bg-brand text-encre">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-2 md:gap-16 md:py-28">
        <div data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-encre/60">
            Notre terrain
          </p>
          <h2 className="mt-4 font-titre text-3xl font-bold tracking-tight sm:text-5xl">
            Volontairement local
          </h2>
          <p className="mt-6 text-lg leading-relaxed">
            <strong>Essonne (91)</strong> dans son ensemble, et le sud de la{" "}
            <strong>Seine-et-Marne (77)</strong> dans un rayon de 30 km autour
            de Melun.
          </p>
          <p className="mt-4 leading-relaxed text-encre/75">
            Des trajets plus courts, un réseau d’entreprises voisines, et une
            matière qui reste sur le territoire.
          </p>
        </div>

        <div
          data-reveal
          style={{ transitionDelay: "100ms" }}
          className="rounded-lg bg-creme p-8 md:p-10"
        >
          <h3 className="font-titre text-xl font-bold text-anthracite">
            Quelles matières ?
          </h3>
          <ul className="mt-6 space-y-4">
            {acceptees.map((a) => (
              <li key={a} className="flex gap-3 text-anthracite/85">
                <span
                  aria-hidden="true"
                  className="mt-2 h-px w-5 shrink-0 bg-brand-dark"
                />
                <span>{a}</span>
              </li>
            ))}
          </ul>
          <p className="mt-7 border-t border-anthracite/10 pt-5 text-sm leading-relaxed text-anthracite/60">
            <span className="font-semibold text-anthracite/80">
              Non acceptées :
            </span>{" "}
            {exclues}
          </p>
        </div>
      </div>
    </section>
  );
}
