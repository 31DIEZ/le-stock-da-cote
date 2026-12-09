export default function HeroOffre() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide">
            Économie circulaire locale · bois et métaux
          </p>
          <h1 className="mt-3 font-titre text-3xl font-extrabold leading-tight sm:text-5xl">
            Les chutes d’une entreprise deviennent les ressources d’une autre.
          </h1>
          <p className="mt-5 text-lg">
            Le Stock D’à Côté est une marketplace B2B qui met en relation les
            entreprises du bois et de la métallurgie pour vendre et acheter des
            chutes et surplus de matières brutes, avec collecte et livraison
            directes, sans entrepôt intermédiaire.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#inscription"
              className="rounded-md bg-brand px-6 py-3 font-semibold text-anthracite hover:brightness-95"
            >
              Rejoindre la liste d’attente
            </a>
            <a
              href="#fonctionnement"
              className="rounded-md border-2 border-anthracite px-6 py-3 font-semibold hover:bg-anthracite hover:text-white"
            >
              Comment ça marche
            </a>
          </div>
          <p className="mt-4 text-sm">
            Service en cours de lancement en Essonne et dans le sud de la
            Seine-et-Marne.
          </p>
        </div>
        <div>
          {/* Photo libre de droits (Pexels). Remplaçable par un visuel de la charte. */}
          <img
            src="/img/hero.jpg"
            alt="Matières premières brutes stockées en atelier, prêtes à être réemployées"
            className="h-72 w-full rounded-xl object-cover shadow-sm sm:h-96 lg:h-[32rem]"
          />
        </div>
      </div>
    </section>
  );
}
