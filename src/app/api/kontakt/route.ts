import { company } from "@/data/products";

export const runtime = "nodejs";

const TOPICS = ["prodajno-mjesto", "ugostiteljstvo", "distribucija", "ostalo"] as const;
const TOPIC_LABEL: Record<(typeof TOPICS)[number], string> = {
  "prodajno-mjesto": "Najbliže prodajno mjesto",
  ugostiteljstvo: "Hotel, restoran ili kafić",
  distribucija: "Distribucija i saradnja",
  ostalo: "Ostalo",
};

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/**
 * Contact form endpoint. The message is delivered through the Resend e-mail API.
 * Configure on the host:
 *   RESEND_API_KEY      API key (required)
 *   CONTACT_FROM_EMAIL  verified sender, e.g. "Kuća prirode <web@kucaprirode.ba>" (required)
 *   CONTACT_TO_EMAIL    recipient (optional, defaults to the company address)
 * Without configuration it answers 503 and the form shows an error — it never reports success it cannot guarantee.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.web, 200)) return Response.json({ ok: true });

  const name = clean(body.ime, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.telefon, 60);
  const message = clean(body.poruka, 4000);
  const topic = TOPICS.includes(body.tema as never) ? (body.tema as (typeof TOPICS)[number]) : "ostalo";
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: "invalid" }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) return Response.json({ error: "not_configured" }, { status: 503 });

  const subject = `Upit s weba — ${TOPIC_LABEL[topic]} (${name})`;
  const text = `${TOPIC_LABEL[topic]}\n\nIme: ${name}\nE-mail: ${email}\nTelefon: ${phone || "—"}\n\n${message}`;
  const html = `<p><strong>${esc(TOPIC_LABEL[topic])}</strong></p><p>Ime: ${esc(name)}<br>E-mail: ${esc(email)}<br>Telefon: ${esc(phone || "—")}</p><p style="white-space:pre-wrap">${esc(message)}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [process.env.CONTACT_TO_EMAIL || company.email], reply_to: email, subject, text, html }),
    });
    if (!res.ok) return Response.json({ error: "delivery_failed" }, { status: 502 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "delivery_failed" }, { status: 502 });
  }
}
