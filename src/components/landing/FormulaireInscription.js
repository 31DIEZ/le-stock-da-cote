import { useState } from "react";
import { ROLES, SECTEURS } from "@/domain/Referentiel";
import { EMAIL_CONTACT } from "@/lib/site";
import { enregistrerEvenement } from "@/lib/suiviEvenements";

const champ =
  "w-full rounded-md border border-anthracite/20 bg-white px-3 py-2 text-sm";

export default function FormulaireInscription() {
  const [f, setF] = useState({
    email: "",
    role: "",
    secteur: "",
    siteWeb: "",
  });
  const [consentement, setConsentement] = useState(false);
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const [termine, setTermine] = useState(false);

  const maj = (e) => setF({ ...f, [e.target.name]: e.target.value });

  async function soumettre(e) {
    e.preventDefault();
    setErreur("");
    setEnvoi(true);
    try {
      const rep = await fetch("/api/inscrire-liste", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, consentement }),
      });

      const data = await rep.json();
      if (!rep.ok) throw new Error(data.erreur || "Inscription impossible.");
      enregistrerEvenement("inscription_liste", {
        role: f.role,
        secteur: f.secteur,
      });
      setTermine(true);
    } catch (err) {
      setErreur(err.message);
    } finally {
      setEnvoi(false);
    }
  }

  if (termine) {
    return (
      <div role="status" className="rounded-lg bg-white p-6 text-center shadow-sm">
        <p className="font-titre text-xl font-bold">Merci, c’est noté !</p>
        <p className="mt-2 text-sm">
          Vous êtes sur la liste d’attente. Nous vous contacterons à
          l’ouverture du service dans votre zone.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={soumettre}
      className="space-y-4 rounded-lg bg-white p-6 shadow-sm"
    >
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          Adresse e-mail professionnelle
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={f.email}
          onChange={maj}
          className={champ}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="role" className="mb-1 block text-sm font-medium">
            Votre profil
          </label>
          <select
            id="role"
            name="role"
            required
            value={f.role}
            onChange={maj}
            className={champ}
          >
            <option value="">Choisir…</option>
            {ROLES.map((r) => (
              <option key={r.valeur} value={r.valeur}>
                {r.libelle}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="secteur" className="mb-1 block text-sm font-medium">
            Votre secteur
          </label>
          <select
            id="secteur"
            name="secteur"
            required
            value={f.secteur}
            onChange={maj}
            className={champ}
          >
            <option value="">Choisir…</option>
            {SECTEURS.map((s) => (
              <option key={s.valeur} value={s.valeur}>
                {s.libelle}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Champ piège anti-robot, invisible pour les humains */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="siteWeb">Ne pas remplir</label>
        <input
          id="siteWeb"
          name="siteWeb"
          tabIndex={-1}
          autoComplete="off"
          value={f.siteWeb}
          onChange={maj}
        />
      </div>

      <label className="flex items-start gap-3 text-xs">
        <input
          type="checkbox"
          checked={consentement}
          onChange={(e) => setConsentement(e.target.checked)}
          required
          className="mt-0.5"
        />
        <span>
          J’accepte que mon adresse e-mail soit utilisée pour me tenir informé
          du lancement de ce projet scolaire. Elle ne sert que pour ce test et
          peut être supprimée sur simple demande
          {EMAIL_CONTACT ? ` (${EMAIL_CONTACT})` : ""}.
        </span>
      </label>

      {erreur && (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-800">
          {erreur}
        </p>
      )}

      <button
        type="submit"
        disabled={envoi}
        className="w-full rounded-md bg-brand px-6 py-3 font-semibold text-anthracite hover:brightness-95 disabled:opacity-60"
      >
        {envoi ? "Envoi en cours…" : "Rejoindre la liste d’attente"}
      </button>
    </form>
  );
}
