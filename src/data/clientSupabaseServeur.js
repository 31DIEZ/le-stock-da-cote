import { createClient } from "@supabase/supabase-js";

let client = null;

// Client avec la clé secrète : à n'utiliser que côté serveur
export function supabaseServeur() {
  if (!client) {
    const url = process.env.SUPABASE_URL;
    const cle = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !cle) {
      throw new Error(
        "Variables SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY manquantes."
      );
    }
    client = createClient(url, cle, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}
