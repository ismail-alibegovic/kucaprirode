"use client";

import { useId, useState } from "react";
import { getDetoxPrograms } from "@/data/catalog";
import { useLang } from "@/i18n/useLang";

/** The three detox programmes from the current site, as tabs: rules first, then the ruled food lists. */
export function DetoxPrograms({ accent }: { accent: string }) {
  const [active, setActive] = useState(0);
  const { lang, t } = useLang();
  const detoxPrograms = getDetoxPrograms(lang);
  const id = useId();
  const p = detoxPrograms[active];
  return (
    <section aria-labelledby={`${id}-title`} className="kp-container kp-section border-t border-black/20">
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <h2 id={`${id}-title`} data-reveal className="kp-section-title md:col-span-7">
          <span className="block">Detox</span>
          <span className="block">{t("programi", "programmes")}</span>
        </h2>
        <p data-reveal className="kp-small max-w-[34ch] md:col-span-4 md:col-start-9">
          {t("Tri načina korištenja DETOX sokova, kako ih Kuća prirode preporučuje.", "Three ways to use DETOX juices, as Kuća prirode recommends them.")}
        </p>
      </div>

      <div role="tablist" aria-label={t("Detox programi", "Detox programmes")} className="mt-10 flex flex-wrap gap-2 md:mt-14">
        {detoxPrograms.map((x, i) => (
          <button
            key={x.slug}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            onClick={() => setActive(i)}
            className={`kp-press h-12 px-5 text-[15px] font-semibold transition-colors duration-300 ${i === active ? "bg-ink text-white" : "bg-black/[.05] hover:bg-black/10"}`}
          >
            {x.name}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className="mt-10 grid gap-12 md:mt-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          {p.headline && <p className="kp-caps max-w-[30ch] text-balance">{p.headline}</p>}
          <ol className={`space-y-4 ${p.headline ? "mt-6" : ""}`}>
            {p.rules.map((r, i) => (
              <li key={r} className="grid grid-cols-[2.2em_1fr] text-[15px] leading-[23px]">
                <span className="font-semibold tabular-nums" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{r}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid gap-10 md:col-span-6 md:col-start-7">
          {p.blocks.map((b) => (
            <div key={b.title}>
              <h3 className="kp-caps">{b.title}</h3>
              <ul className="mt-4 border-t border-ink">
                {b.items.map((it) => (
                  <li key={it} className="border-b border-black/15 py-2.5 text-[15px] leading-[22px]">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
