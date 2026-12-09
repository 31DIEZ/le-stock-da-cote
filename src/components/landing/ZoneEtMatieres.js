const acceptees = [
  "Bois brut non traité : chutes, planches, tasseaux, poutres",
  "Métaux bruts : acier, aluminium, cuivre, inox (tôles, plaques, barres, profilés)",
];
const exclues =
  "Matières peintes, vernies, traitées, contaminées ou assemblées, produits finis, plastiques, papier, textiles.";

export default function ZoneEtMatieres() {
  return (
    <section className="bg-brand">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2">
        <div>
          <h2 className="font-titre text-2xl font-bold">
            Où intervenons-nous ?
          </h2>
          <p className="mt-4">
            <strong>Essonne (91)</strong> dans son ensemble, et le sud de la{" "}
            <strong>Seine-et-Marne (77)</strong> dans un rayon de 30 km autour
            de Melun.
          </p>
          <p className="mt-3 text-sm">
            Nous restons volontairement locaux : des trajets plus courts et un
            réseau d’entreprises voisines.
          </p>
        </div>
        <div className="rounded-lg bg-white/60 p-6">
          <h2 className="font-titre text-2xl font-bold">Quelles matières ?</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {acceptees.map((a) => (
              <li key={a}>✓ {a}</li>
            ))}
          </ul>

          <p className="mt-4 text-sm">
            <strong>Non acceptées :</strong> {exclues}
          </p>
        </div>
      </div>
    </section>
  );
}
