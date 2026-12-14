"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { company } from "@/data/products";
import { useLang } from "@/i18n/useLang";

const TOPICS = [
  ["prodajno-mjesto", "Gdje mogu kupiti — najbliže prodajno mjesto", "Where can I buy: the nearest shop"],
  ["ugostiteljstvo", "Hotel, restoran ili kafić", "Hotel, restaurant or café"],
  ["distribucija", "Distribucija i saradnja", "Distribution and partnership"],
  ["ostalo", "Ostalo", "Other"],
] as const;

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; reason: "invalid" | "failed" };

/** Posts to /api/kontakt. Success is shown only after the server confirmed delivery. */
export function ContactForm() {
  const params = useSearchParams();
  const { t } = useLang();
  const wanted = params.get("upit");
  const initial = TOPICS.some(([v]) => v === wanted) ? (wanted as string) : "ostalo";
  const [state, setState] = useState<State>({ kind: "idle" });

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (res.ok) {
        form.reset();
        setState({ kind: "sent" });
      } else setState({ kind: "error", reason: res.status === 400 ? "invalid" : "failed" });
    } catch {
      setState({ kind: "error", reason: "failed" });
    }
  };

  const field = "w-full border border-black/30 bg-white px-4 py-3 text-[17px] outline-none transition-colors placeholder:text-black/45 focus:border-ink";
  const label = "mb-1.5 block text-[15px] font-semibold";

  if (state.kind === "sent")
    return (
      <div role="status" className="border-l-4 border-leaf bg-white p-6">
        <p className="kp-statement">{t("Poruka je poslana.", "Your message has been sent.")}</p>
        <p className="kp-body mt-2">{t("Hvala vam. Javit ćemo vam se na e-mail koji ste ostavili.", "Thank you. We will reply to the e-mail address you gave.")}</p>
        <button type="button" onClick={() => setState({ kind: "idle" })} className="mt-4 font-semibold underline underline-offset-4">
          {t("Pošalji novu poruku", "Send another message")}
        </button>
      </div>
    );

  return (
    <form onSubmit={submit} className="grid gap-5" aria-label={t("Kontakt forma", "Contact form")} noValidate={false}>
      <label className="block">
        <span className={label}>{t("Vrsta upita", "Type of enquiry")}</span>
        <select name="tema" defaultValue={initial} className={field}>
          {TOPICS.map(([v, l, le]) => (
            <option key={v} value={v}>
              {t(l, le)}
            </option>
          ))}
        </select>
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={label}>{t("Ime i prezime", "Full name")}</span>
          <input name="ime" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className={label}>E-mail</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block">
        <span className={label}>{t("Telefon (nije obavezno)", "Phone (optional)")}</span>
        <input name="telefon" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="block">
        <span className={label}>{t("Poruka", "Message")}</span>
        <textarea name="poruka" required rows={5} className={`${field} resize-y`} />
      </label>
      {/* honeypot */}
      <input name="web" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state.kind === "sending"} className="h-14 min-w-[170px] bg-ink px-8 text-[17px] text-white transition-colors duration-300 hover:bg-ink/80 disabled:opacity-60">
          {state.kind === "sending" ? t("Šaljem…", "Sending…") : t("Pošalji poruku", "Send message")}
        </button>
      </div>
      {state.kind === "error" && (
        <div role="alert" className="border-l-4 border-brand bg-white p-4">
          <p className="font-semibold">{state.reason === "invalid" ? t("Provjerite unesene podatke.", "Please check the details you entered.") : t("Poruka nije poslana.", "Your message was not sent.")}</p>
          <p className="kp-body mt-1">
            {state.reason === "invalid"
              ? t("Ime, ispravan e-mail i poruka su obavezni.", "A name, a valid e-mail address and a message are required.")
              : t("Došlo je do greške na našoj strani. Pokušajte ponovo ili nam pišite direktno na ", "Something went wrong on our side. Please try again, or write to us directly at ")}
            {state.reason === "failed" && (
              <>
                <a className="font-semibold underline underline-offset-4" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
                {t(" ili nazovite ", " or call ")}
                <a className="font-semibold underline underline-offset-4" href={company.phoneHref}>
                  {company.phone}
                </a>
                .
              </>
            )}
          </p>
        </div>
      )}
    </form>
  );
}
