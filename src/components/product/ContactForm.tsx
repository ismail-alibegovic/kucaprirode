"use client";

import { useState, type FormEvent } from "react";
import { company } from "@/data/products";

/** No backend yet: composes a pre-filled e-mail to the official address. */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Upit — ${d.get("ime") || "web"}`);
    const body = encodeURIComponent(`${d.get("poruka") || ""}\n\n${d.get("ime") || ""}\n${d.get("email") || ""}`);
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  const field = "w-full border-0 border-b border-ink/30 bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-ink/40 focus:border-ink";
  return (
    <form onSubmit={submit} className="grid gap-4" aria-label="Kontakt forma">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Ime</span>
          <input name="ime" required autoComplete="name" placeholder="Ime" className={field} />
        </label>
        <label className="block">
          <span className="sr-only">Vaš e-mail</span>
          <input name="email" type="email" required autoComplete="email" placeholder="Vaš e-mail" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="sr-only">Poruka</span>
        <textarea name="poruka" required rows={3} placeholder="Poruka" className={`${field} resize-none`} />
      </label>
      <div className="flex items-center gap-4">
        <button type="submit" className="h-14 min-w-[150px] bg-ink px-8 text-[17px] text-white transition-colors duration-300 hover:bg-ink/80">
          Pošalji
        </button>
        {sent && <span className="text-sm text-ink/60">Otvaramo vaš e-mail klijent…</span>}
      </div>
    </form>
  );
}
