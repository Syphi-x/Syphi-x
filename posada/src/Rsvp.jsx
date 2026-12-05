import { useState } from "react";
import { Holly } from "./Decor.jsx";

const btn =
  "inline-block cursor-pointer rounded-full border-0 bg-pine px-7 py-[15px] font-cinzel text-[15px] tracking-wide text-cream disabled:opacity-60";
const field =
  "w-full rounded-[10px] border border-[#d8c3b8] bg-cream p-3 font-cinzel text-base text-pine";
const label = "mb-1.5 mt-3.5 block text-xs tracking-wide";

export default function Rsvp() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | ok | error
  const [form, setForm] = useState({ name: "", guests: 1, comments: "", website: "" });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      setOpen(false);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="relative bg-deep px-[30px] py-16 text-center text-cream">
      <span className="corner-tl" style={{ "--corner": "#d8c3b8" }} />
      <span className="corner-br" style={{ "--corner": "#d8c3b8" }} />
      <Holly />
      <p className="mb-[26px] font-vibes text-[31px] leading-tight">
        Esperamos contar con tu asistencia, confirma antes del 16 de diciembre
      </p>

      {status !== "ok" && !open && (
        <button type="button" className={btn} onClick={() => setOpen(true)}>
          Confirmar asistencia
        </button>
      )}

      {open && (
        <form onSubmit={submit} autoComplete="off" className="mt-[26px] text-left">
          <label htmlFor="n" className={label}>TU NOMBRE</label>
          <input id="n" required maxLength={80} value={form.name} onChange={set("name")} className={field} />

          <label htmlFor="g" className={label}>NÚMERO DE ASISTENTES</label>
          <input id="g" type="number" min={1} max={10} value={form.guests} onChange={set("guests")} className={field} />

          <label htmlFor="c" className={label}>COMENTARIOS (OPCIONAL)</label>
          <textarea id="c" rows={2} maxLength={300} value={form.comments} onChange={set("comments")} className={field} />

          {/* Campo trampa anti-spam: las personas no lo ven */}
          <input
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={form.website}
            onChange={set("website")}
            className="absolute -left-[9999px]"
          />

          <p className="mt-[22px] text-center">
            <button type="submit" className={btn} disabled={status === "sending"}>
              {status === "sending" ? "Enviando…" : "Enviar confirmación"}
            </button>
          </p>
          {status === "error" && (
            <p className="mt-3 text-center text-xs">
              No se pudo enviar. Intenta de nuevo en un momento.
            </p>
          )}
        </form>
      )}

      {status === "ok" && (
        <p className="mt-[22px] font-vibes text-[28px]">¡Gracias! Tu confirmación fue enviada. Te esperamos.</p>
      )}
    </section>
  );
}
