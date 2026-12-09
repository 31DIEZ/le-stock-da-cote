import { Montserrat, Poppins } from "next/font/google";
import "@/styles/globals.css";
import BandeauPrototype from "@/components/cadre/BandeauPrototype";
import EnTeteSite from "@/components/cadre/EnTeteSite";
import PiedDePageSite from "@/components/cadre/PiedDePageSite";

// Polices provisoires, proches de Lemon Milk (titres) et Century Gothic (texte)
const titre = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--police-titre",
});
const texte = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--police-texte",
});

export default function App({ Component, pageProps }) {
  return (
    <div
      className={`${titre.variable} ${texte.variable} flex min-h-screen flex-col bg-fond font-texte text-anthracite antialiased`}
    >
      <BandeauPrototype />
      <EnTeteSite />
      <main className="flex-1">
        <Component {...pageProps} />
      </main>
      <PiedDePageSite />
    </div>
  );
}
