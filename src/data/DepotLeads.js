import { supabaseServeur } from "./clientSupabaseServeur";

export class DepotLeads {
  static async ajouter({ email, role, secteur, consentement }) {
    const { error } = await supabaseServeur()
      .from("leads")
      .insert({ email, role, secteur, consentement });

    // 23505 = e-mail déjà inscrit : on ne le traite pas comme une erreur
    if (error && error.code !== "23505") throw error;
  }
}
