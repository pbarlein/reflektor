import { VERDIER } from "@/content/verdier";

/**
 * Verdibåndet øverst på forsiden.
 *
 * ── TRE ELEMENTER, IKKE ÉN SETNING ────────────────────────────────────────
 *
 * Bestilt som «Proaktiv, godt forberedt og alltid entusiastisk». Satt som
 * løpende tekst leses det som en tagline; som tre likeverdige ting leses
 * det som verdier, og hver enkelt kan feste seg.
 *
 * ── ROLIG, FORDI DET SKAL STÅ DER HVER DAG ────────────────────────────────
 *
 * Ingen boks, ingen bakgrunnsflate, ingen ikoner. Den oransje streken er
 * den samme som står over dokumenttypen i arkhodet, så båndet er husets
 * eget formspråk og ikke et element til. Et verdibånd man ser hver eneste
 * dag blir tapet hvis det roper.
 *
 * ── ÉN PER LINJE PÅ TELEFON ───────────────────────────────────────────────
 *
 * Med `flex-wrap` brakk raden 2+1 på 390 px — to verdier oppe og én alene
 * under. En ujevn rest leses som en feil, ikke som en liste. Tre like
 * spalter fra sm gjør at de også møter bredden på innholdet under i stedet
 * for å klumpe seg i venstre tredjedel.
 */
export function Verdiene() {
  return (
    <section
      aria-label="Våre verdier"
      className="border-b border-kant py-7 sm:py-8"
    >
      <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-3">
        {VERDIER.map((v) => (
          <li key={v} className="flex items-center gap-3.5">
            <span
              aria-hidden
              className="block h-[2px] w-7 shrink-0 rounded-full bg-aksent"
            />
            <span className="display text-[1.1875rem] leading-none tracking-[-0.01em] text-blekk">
              {v}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
