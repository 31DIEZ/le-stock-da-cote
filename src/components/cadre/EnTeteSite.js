import Link from "next/link";
import { NOM_SITE } from "@/lib/site";

export default function EnTeteSite() {
  return (
    <header className="border-b border-anthracite/10 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
        <Link href="/" className="flex items-center gap-2">
          {/* Wordmark provisoire. Quand tu as le logo de la charte, mets-le dans
              public/logo.png et remplace ce bloc par :
              <img src="/logo.png" alt={NOM_SITE} className="h-14 w-auto sm:h-20" /> */}
          <span className="inline-block h-9 w-9 rounded-md bg-brand sm:h-11 sm:w-11" aria-hidden="true" />
          <span className="font-titre text-base font-extrabold leading-tight text-anthracite sm:text-xl">
            {NOM_SITE}
          </span>
        </Link>
        <a
          href="/#inscription"
          className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-anthracite hover:brightness-95"
        >
          Rejoindre la liste
        </a>
      </div>
    </header>
  );
}
