function identifiantSession() {
  try {
    let id = sessionStorage.getItem("session_id");
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem("session_id", id);
    }
    return id;
  } catch {
    return null;
  }
}

// N'envoie jamais de donnée personnelle : seulement un type et des détails anonymes
export function enregistrerEvenement(type, details = {}) {
  fetch("/api/enregistrer-evenement", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, session: identifiantSession(), details }),
    keepalive: true,
  }).catch(() => {});
}
