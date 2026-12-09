import { useEffect } from "react";
import Head from "next/head";
import HeroOffre from "@/components/landing/HeroOffre";
import Marquee from "@/components/landing/Marquee";
import Manifeste from "@/components/landing/Manifeste";
import EtapesFonctionnement from "@/components/landing/EtapesFonctionnement";
import PourQui from "@/components/landing/PourQui";
import BandeauCitation from "@/components/landing/BandeauCitation";
import ZoneEtMatieres from "@/components/landing/ZoneEtMatieres";
import SectionInscription from "@/components/landing/SectionInscription";
import { enregistrerEvenement } from "@/lib/suiviEvenements";

export default function Accueil() {
  useEffect(() => {
    enregistrerEvenement("landing_vue");
  }, []);

  return (
    <>
      <Head>
        <title>Le Stock D’à Côté : chutes de bois et de métaux entre professionnels</title>
        <meta
          name="description"
          content="Marketplace B2B pour vendre et acheter des chutes et surplus de bois et de métaux bruts en Essonne et dans le sud de la Seine-et-Marne. Rejoignez la liste d’attente."
        />
      </Head>
      <HeroOffre />
      <Marquee />
      <Manifeste />
      <EtapesFonctionnement />
      <PourQui />
      <BandeauCitation />
      <ZoneEtMatieres />
      <SectionInscription />
    </>
  );
}
