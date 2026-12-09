// Validation identique à la version Supabase de Yass.
// SIMULÉ : au lieu de DepotLeads (Supabase), on écrit en local via journalDemo.
// Pour le réel : remplace l'appel à ajouterLigne par `await DepotLeads.ajouter(...)`
// et ajoute les variables SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY.
import { ajouterLigne } from "@/data/journalDemo";
import { ROLES, SECTEURS } from "@/domain/Referentiel";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ erreur: "Méthode non autorisée." });
  }

  const { email, role, secteur, consentement, siteWeb } = req.body || {};

  // Champ piège invisible : seuls les robots le remplissent
  if (siteWeb) return res.status(200).json({ ok: true });

  const emailPropre = String(email || "").trim().toLowerCase();
  const emailValide =
    emailPropre.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailPropre);

  if (!emailValide) {
    return res.status(400).json({ erreur: "Adresse e-mail invalide." });
  }
  if (!ROLES.some((r) => r.valeur === role)) {
    return res.status(400).json({ erreur: "Merci de choisir votre profil." });
  }
  if (!SECTEURS.some((s) => s.valeur === secteur)) {
    return res.status(400).json({ erreur: "Merci de choisir votre secteur." });
  }
  if (consentement !== true) {
    return res.status(400).json({ erreur: "Le consentement est nécessaire." });
  }

  try {
    await ajouterLigne(
      "leads-demo.json",
      { email: emailPropre, role, secteur, consentement: true },
      "email"
    );
    // Même réponse si l'e-mail existait déjà : on ne révèle pas qui est inscrit
    return res.status(200).json({ ok: true });
  } catch {
    return res
      .status(500)
      .json({ erreur: "Inscription impossible pour le moment. Réessayez plus tard." });
  }
}
