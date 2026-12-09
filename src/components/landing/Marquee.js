const mots = [
  "Chêne",
  "Acier",
  "Hêtre",
  "Aluminium",
  "Inox",
  "Pin",
  "Cuivre",
  "Chutes",
  "Surplus",
  "Sciages",
  "Tôles",
  "Profilés",
];

function Piste() {
  return (
    <div className="flex shrink-0 items-center">
      {mots.map((m) => (
        <span key={m} className="flex items-center">
          <span className="px-6 font-titre text-2xl font-medium italic text-encre sm:text-3xl">
            {m}
          </span>
          <span className="text-brand-fort" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-encre/10 bg-brand py-5">
      <div className="flex w-max animate-[defile_42s_linear_infinite] motion-reduce:animate-none">
        <Piste />
        <Piste />
      </div>
    </div>
  );
}
