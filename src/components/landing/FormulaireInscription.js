import { useState } from "react";
import { ROLES, SECTEURS } from "@/domain/Referentiel";
import { EMAIL_CONTACT } from "@/lib/site";
import { enregistrerEvenement } from "@/lib/suiviEvenements";

const champ =
  "w-full rounded-md border border-anthracite/15 bg-white px-3.5 py-2.5 text-sm text-anthracite outline-none transition-[border-color,box-shadow] duration-[var(--dur-fast)] focus:border-brand-dark focus:ring-2 focus:ring-brand/40";

const label = "mb-1.5 block text-sm font-medium text-anthracite";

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
      <div
        role="status"
        className="rounded-xl bg-creme p-8 text-center text-anthracite shadow-xl"
      >
        <span className="font-titre text-5xl font-bold text-brand-dark">✓</span>
        <p className="mt-4 font-titre text-2xl font-bold">Merci, c’est noté !</p>
        <p className="mt-3 leading-relaxed text-anthracite/70">
          Vous êtes sur la liste d’attente. Nous vous contacterons à l’ouverture
          du service dans votre zone.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={soumettre}
      className="space-y-5 rounded-xl bg-creme p-6 shadow-xl sm:p-8"
    >
      <div>
        <label htmlFor="email" className={label}>
          Adresse e-mail professionnelle
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="nom@entreprise.fr"
          value={f.email}
          onChange={maj}
          className={champ}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="role" className={label}>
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
          <label htmlFor="secteur" className={label}>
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
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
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

      <label className="flex items-start gap-3 text-xs leading-relaxed text-anthracite/70">
        <input
          type="checkbox"
          checked={consentement}
          onChange={(e) => setConsentement(e.target.checked)}
          required
          className="mt-0.5 accent-brand-dark"
        />
        <span>
          J’accepte que mon adresse e-mail soit utilisée pour me tenir informé
          du lancement de ce projet scolaire. Elle ne sert que pour ce test et
          peut être supprimée sur simple demande
          {EMAIL_CONTACT ? ` (${EMAIL_CONTACT})` : ""}.
        </span>
      </label>

      {erreur && (
        <p
          role="alert"
          className="rounded-md border-l-2 border-anthracite bg-anthracite/5 px-3 py-2.5 text-sm text-anthracite"
        >
          {erreur}
        </p>
      )}

      <button
        type="submit"
        disabled={envoi}
        className="w-full rounded-full bg-brand px-6 py-3.5 font-semibold text-encre transition-[filter,transform] duration-[var(--dur-base)] ease-[var(--ease-out)] hover:brightness-105 hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60"
      >
        {envoi ? "Envoi en cours…" : "Rejoindre la liste d’attente"}
      </button>
    </form>
  );
}
