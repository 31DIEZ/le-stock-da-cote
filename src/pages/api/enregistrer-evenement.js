// SIMULÉ : au lieu de DepotEvenements (Supabase), on écrit en local via journalDemo.
import { ajouterLigne } from "@/data/journalDemo";
import { TYPES_EVENEMENTS } from "@/domain/Referentiel";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ erreur: "Méthode non autorisée." });
  }

  const { type, session, details } = req.body || {};

  if (!TYPES_EVENEMENTS.includes(type)) {
    return res.status(400).json({ erreur: "Type d’événement inconnu." });
  }

  const detailsSurs =
    details &&
    typeof details === "object" &&
    !Array.isArray(details) &&
    JSON.stringify(details).length < 1000
      ? details
      : {};

  try {
    await ajouterLigne("evenements-demo.json", {
      type,
      session_id: typeof session === "string" ? session.slice(0, 64) : null,
      details: detailsSurs,
    });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({ erreur: "Enregistrement impossible." });
  }
}
