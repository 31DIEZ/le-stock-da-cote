import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";

export default function BandeauCitation() {
  return (
    <section className="relative flex min-h-[72svh] items-center justify-center overflow-hidden bg-noir text-creme">
      <Parallax className="absolute inset-0">
        <img
          src="/img/plasma.jpg"
          alt="Transformation du métal à l’atelier"
          className="h-full w-full object-cover opacity-55"
        />
      </Parallax>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-noir/70 via-noir/40 to-noir/80"
      />

      <Reveal className="relative mx-auto max-w-4xl px-6 text-center">
        <p className="font-titre text-[clamp(1.8rem,4.2vw,3.6rem)] font-medium leading-[1.12] tracking-[-0.01em]">
          Rien ne se perd. Tout se transforme —{" "}
          <span className="italic text-brand">à l’atelier d’à côté.</span>
        </p>
      </Reveal>
    </section>
  );
}
