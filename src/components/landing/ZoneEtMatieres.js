import Reveal from "@/components/motion/Reveal";

const acceptees = [
  "Bois brut non traité — chutes, planches, tasseaux, poutres",
  "Métaux bruts — acier, aluminium, cuivre, inox",
  "Formats : tôles, plaques, barres, profilés, sciages",
];

const exclues =
  "Matières peintes, vernies, traitées, contaminées ou assemblées, produits finis, plastiques, papier, textiles.";

export default function ZoneEtMatieres() {
  return (
    <section id="zone" className="bg-noir text-creme">
      <div className="mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-36">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-10">
          {/* Zone */}
          <div className="md:col-span-6">
            <Reveal>
              <p className="mb-5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-brand">
                (04) — Notre terrain
              </p>
              <h2 className="font-titre text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[1] tracking-[-0.02em]">
                Volontairement
                <br />
                <span className="italic">local.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 max-w-md">
              <p className="text-lg leading-relaxed text-creme/75">
                <strong className="font-semibold text-creme">
                  Essonne (91)
                </strong>{" "}
                dans son ensemble, et le sud de la{" "}
                <strong className="font-semibold text-creme">
                  Seine-et-Marne (77)
                </strong>{" "}
                dans un rayon de 30 km autour de Melun.
              </p>
              <p className="mt-4 leading-relaxed text-creme/55">
                Des trajets plus courts, un réseau d’entreprises voisines, et
                une matière qui reste sur le territoire.
              </p>
            </Reveal>
          </div>

          {/* Matières */}
          <div className="md:col-span-6">
            <Reveal
              delay={0.15}
              y={40}
              className="rounded-sm border border-creme/12 bg-creme p-8 text-anthracite md:p-10"
            >
              <h3 className="font-titre text-2xl font-medium">
                Quelles matières ?
              </h3>
              <ul className="mt-7 divide-y divide-anthracite/10 border-y border-anthracite/10">
                {acceptees.map((a) => (
                  <li key={a} className="flex items-center gap-4 py-4">
                    <span
                      aria-hidden="true"
                      className="h-px w-6 shrink-0 bg-brand-fort"
                    />
                    <span className="text-anthracite/85">{a}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-sm leading-relaxed text-anthracite/55">
                <span className="font-semibold uppercase tracking-[0.12em] text-anthracite/70">
                  Non acceptées —
                </span>{" "}
                {exclues}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
