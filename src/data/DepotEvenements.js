import { supabaseServeur } from "./clientSupabaseServeur";

export class DepotEvenements {
  static async ajouter({ type, sessionId, details }) {
    const { error } = await supabaseServeur()
      .from("evenements")
      .insert({ type, session_id: sessionId, details });
    if (error) throw error;
  }
}
