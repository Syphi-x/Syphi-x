// Función serverless de Vercel: recibe la confirmación y la envía por correo con Resend.
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { name, guests, comments, website } = req.body || {};

  // Campo trampa: si un bot lo llenó, fingimos éxito y no enviamos nada.
  if (website) return res.status(200).json({ ok: true });

  const cleanName = String(name || "").trim().slice(0, 80);
  const n = Math.min(Math.max(parseInt(guests, 10) || 1, 1), 10);
  const note = String(comments || "").trim().slice(0, 300);
  if (!cleanName) return res.status(400).json({ error: "Falta el nombre" });

  const { RESEND_API_KEY, RSVP_TO } = process.env;
  if (!RESEND_API_KEY || !RSVP_TO) return res.status(500).json({ error: "Servidor sin configurar" });

  const text = `Nueva confirmación de asistencia\n\nNombre: ${cleanName}\nAsistentes: ${n}${note ? `\nComentarios: ${note}` : ""}`;
  const html = `<h2>Nueva confirmación – Posada SPACONALEP</h2>
<p><b>Nombre:</b> ${esc(cleanName)}<br><b>Asistentes:</b> ${n}${note ? `<br><b>Comentarios:</b> ${esc(note)}` : ""}</p>`;

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Posada SPACONALEP <onboarding@resend.dev>",
      to: [RSVP_TO],
      subject: `Confirmación: ${cleanName} (${n})`,
      text,
      html,
    }),
  });

  if (!r.ok) {
    console.error("Resend error", r.status, await r.text());
    return res.status(502).json({ error: "No se pudo enviar el correo" });
  }
  return res.status(200).json({ ok: true });
}
