// SIMULÉ — remplace temporairement Supabase (choix « e-mails simulés pour l'instant »).
// Écrit les lignes dans des fichiers JSON locaux sous database/.
// En local (npm run dev) : les données sont vraiment enregistrées et visibles.
// Sur Vercel : le système de fichiers est en lecture seule, l'écriture est ignorée
// sans casser le formulaire. Pour le réel, rebranche DepotLeads / DepotEvenements.
import { promises as fs } from "fs";
import path from "path";

const DOSSIER = path.join(process.cwd(), "database");

async function lire(fichier) {
  try {
    const brut = await fs.readFile(path.join(DOSSIER, fichier), "utf8");
    return JSON.parse(brut);
  } catch {
    return [];
  }
}

export async function ajouterLigne(fichier, objet, cleUnique) {
  try {
    const lignes = await lire(fichier);
    if (
      cleUnique &&
      lignes.some((l) => l[cleUnique] === objet[cleUnique])
    ) {
      return; // doublon ignoré (ex. e-mail déjà inscrit)
    }
    lignes.push({ ...objet, created_at: new Date().toISOString() });
    await fs.mkdir(DOSSIER, { recursive: true });
    await fs.writeFile(
      path.join(DOSSIER, fichier),
      JSON.stringify(lignes, null, 2),
      "utf8"
    );
  } catch {
    // FS en lecture seule (Vercel) : on ignore, le formulaire reste fonctionnel.
  }
}
