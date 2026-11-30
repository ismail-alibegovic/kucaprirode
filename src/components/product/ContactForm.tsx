"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { company } from "@/data/products";

const TOPICS = [
  ["prodajno-mjesto", "Gdje mogu kupiti — najbliže prodajno mjesto"],
  ["ugostiteljstvo", "Hotel, restoran ili kafić"],
  ["distribucija", "Distribucija i saradnja"],
  ["ostalo", "Ostalo"],
] as const;

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; reason: "invalid" | "failed" };

/** Posts to /api/kontakt. Success is shown only after the server confirmed delivery. */
export function ContactForm() {
  const params = useSearchParams();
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
        <p className="kp-statement">Poruka je poslana.</p>
        <p className="kp-body mt-2">Hvala vam. Javit ćemo vam se na e-mail koji ste ostavili.</p>
        <button type="button" onClick={() => setState({ kind: "idle" })} className="mt-4 font-semibold underline underline-offset-4">
          Pošalji novu poruku
        </button>
      </div>
    );

  return (
    <form onSubmit={submit} className="grid gap-5" aria-label="Kontakt forma" noValidate={false}>
      <label className="block">
        <span className={label}>Vrsta upita</span>
        <select name="tema" defaultValue={initial} className={field}>
          {TOPICS.map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Ime i prezime</span>
          <input name="ime" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className={label}>E-mail</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block">
        <span className={label}>Telefon (nije obavezno)</span>
        <input name="telefon" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="block">
        <span className={label}>Poruka</span>
        <textarea name="poruka" required rows={5} className={`${field} resize-y`} />
      </label>
      {/* honeypot */}
      <input name="web" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state.kind === "sending"} className="h-14 min-w-[170px] bg-ink px-8 text-[17px] text-white transition-colors duration-300 hover:bg-ink/80 disabled:opacity-60">
          {state.kind === "sending" ? "Šaljem…" : "Pošalji poruku"}
        </button>
      </div>
      {state.kind === "error" && (
        <div role="alert" className="border-l-4 border-brand bg-white p-4">
          <p className="font-semibold">{state.reason === "invalid" ? "Provjerite unesene podatke." : "Poruka nije poslana."}</p>
          <p className="kp-body mt-1">
            {state.reason === "invalid"
              ? "Ime, ispravan e-mail i poruka su obavezni."
              : "Došlo je do greške na našoj strani. Pokušajte ponovo ili nam pišite direktno na "}
            {state.reason === "failed" && (
              <>
                <a className="font-semibold underline underline-offset-4" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
                {" ili nazovite "}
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
