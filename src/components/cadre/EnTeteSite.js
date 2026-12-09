import Link from "next/link";
import { NOM_SITE } from "@/lib/site";

export default function EnTeteSite() {
  return (
    <header className="border-b border-anthracite/10 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
        <Link href="/" className="flex items-center">
          <img src="/logo.webp" alt={NOM_SITE} className="h-12 w-auto sm:h-14" />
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
