import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";

export const metadata: Metadata = { title: "Utkast — ny internside" };

/*
 * DESIGNUTKAST. Ikke koblet til data. Slettes eller videreutvikles når
 * retningen er godkjent. Alt innhold her er plassholdere.
 */

/*
 * ── VERDIENE STÅR ØVERST, OG DE ER TRE TING, IKKE EN SETNING ─────────────
 *
 * Bestilt som «Proaktiv, godt forberedt og alltid entusiastisk». Satt som
 * tre like elementer og ikke som én linje med «og» i: tre verdier skal
 * kunne leses hver for seg, og en setning leses som en slagord-tagline.
 *
 * Formen er husets egen — den oransje streken fra arkhodet, i tre
 * eksemplarer. Ingen boks, ingen flate, ingen ikoner. Et verdibånd man ser
 * hver dag blir tapet hvis det roper; det overlever hvis det er rolig nok
 * til å tåle å stå der.
 */
const VERDIER = ["Proaktiv", "Godt forberedt", "Alltid entusiastisk"];

const INNGANGER = [
  {
    tittel: "Oppskrifter",
    sti: "/utkast/oppskrifter",
    svarer: "Hvordan slipper jeg å gjøre dette manuelt?",
    antall: "7 oppskrifter",
    spart: "~14 t/mnd spart",
    merke: "M",
  },
  {
    tittel: "Prompter",
    sti: "/utkast/prompter",
    svarer: "Hva skriver jeg til Claude?",
    antall: "12 prompter",
    spart: "Kopier og lim inn",
    merke: "C",
  },
  {
    tittel: "Maler",
    sti: "/dokument",
    svarer: "Jeg trenger et dokument til kunden",
    antall: "6 maler",
    spart: "Fylles ut automatisk",
    merke: "D",
  },
];

export default function Utkast() {
  return (
    <Container>
      <div className="pb-20">
        {/* ── VERDIENE ──────────────────────────────────────────────── */}
        <section
          aria-label="Våre verdier"
          className="border-b border-kant py-7 sm:py-8"
        >
          {/*
            Én per linje på telefon, tre like spalter fra sm.

            Som `flex-wrap` brakk raden 2+1 på 390 px — to verdier oppe og
            én alene under, og en ujevn rest leses som en feil, ikke som en
            liste. Tre spalter gjør at de også møter bredden på innholdet
            under i stedet for å klumpe seg i venstre tredjedel.
          */}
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

        <p className="mt-8 font-sans text-[0.6875rem] font-semibold tracking-[0.14em] text-aksent-tekst uppercase">
          Designutkast · ikke i drift
        </p>

        {/* ── UKESNOTATET ───────────────────────────────────────────────
            Kadensen gjort synlig. Én ting fra mandagsmøtet, med ansikt og
            dato. Det er den delen evidensen sier faktisk virker, så den
            står øverst — ikke i en seksjon man må lete etter. */}
        <section className="mt-5 overflow-hidden rounded-flate bg-[color:var(--surface-inverse)]">
          <div className="grid gap-6 px-6 py-7 sm:px-9 sm:py-9 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-10">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="flex size-6 items-center justify-center rounded-full bg-aksent font-sans text-[0.625rem] font-bold text-white">
                  M
                </span>
                <span className="font-sans text-[0.6875rem] font-semibold tracking-[0.12em] text-[#B8AFA8] uppercase">
                  Denne uka fra Magne · mandag 8. desember
                </span>
              </div>
              <h1 className="display mt-4 max-w-[22ch] text-[clamp(1.5rem,3.2vw,2.125rem)] leading-[1.15] tracking-[-0.02em] text-white">
                Eksport av alle fire formater er automatisert
              </h1>
              <p className="mt-3 max-w-[58ch] text-[1rem] leading-relaxed text-pretty text-[#C4BBB4]">
                Skriptet køer 1080×1920, 1920×1080, 4:5 og 1:1 for hver timeline
                i prosjektet og rendrer dem mens du gjør noe annet. Én
                produksjonsdag gikk fra 38 manuelle eksporter til null.
              </p>
              <Link
                href="/utkast/oppskrifter"
                className="mt-5 inline-flex items-center gap-2 rounded-interaktiv bg-aksent px-4 py-2.5 font-sans text-[0.875rem] font-medium text-[color:var(--text-on-accent)] transition-colors hover:bg-[color:var(--action-primary-hover)] motion-reduce:transition-none"
              >
                Se oppskriften <span aria-hidden>→</span>
              </Link>
            </div>

            {/* Tallet som gjør notatet til mer enn en beskjed. */}
            <div className="flex flex-col justify-center border-t border-[#3A302B] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="font-sans text-[2.75rem] leading-none font-semibold text-aksent">
                38 → 0
              </p>
              <p className="mt-2 text-[0.875rem] leading-snug text-[#C4BBB4]">
                manuelle eksporter per produksjonsdag
              </p>
            </div>
          </div>
        </section>

        {/* ── SØKET ─────────────────────────────────────────────────────
            Står mellom notatet og inngangene, fordi den som vet hva hen
            leter etter, ikke skal måtte velge inngang først. */}
        <div className="relative mt-8 max-w-[40rem]">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-blekk-svak"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <input
            type="search"
            placeholder="Søk i oppskrifter, prompter, maler og oppslag"
            className="w-full appearance-none rounded-flate border border-kant bg-kort py-4 pr-5 pl-13 text-[1.0625rem] text-blekk shadow-[0_1px_2px_rgba(20,20,20,0.04)] placeholder:text-blekk-svak hover:border-kant-sterk focus:border-kant-sterk focus:ring-2 focus:ring-aksent/35 focus:outline-none"
          />
        </div>

        {/* ── DE TRE INNGANGENE ─────────────────────────────────────── */}
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {INNGANGER.map((i) => (
            <li key={i.tittel}>
              <Link
                href={i.sti}
                className="group flex h-full flex-col rounded-flate border border-kant bg-kort p-6 transition-colors hover:border-kant-sterk motion-reduce:transition-none"
              >
                <span
                  aria-hidden
                  className="flex size-9 items-center justify-center rounded-interaktiv bg-[color:var(--surface-accent-soft)] font-sans text-[0.875rem] font-semibold text-aksent-tekst"
                >
                  {i.merke}
                </span>
                <h2 className="mt-4 text-[1.25rem] font-medium text-blekk group-hover:text-aksent-tekst">
                  {i.tittel}
                </h2>
                <p className="mt-1.5 flex-1 text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
                  {i.svarer}
                </p>
                <p className="mt-5 flex items-baseline justify-between border-t border-kant pt-3 font-sans text-[0.75rem] text-blekk-svak">
                  <span>{i.antall}</span>
                  <span className="text-aksent-tekst">{i.spart}</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>

        {/* ── OPPSLAG, BEVISST NEDTONET ─────────────────────────────────
            De 50 tekstene. Bak de tre, ikke foran dem. Ingen lesestatus:
            et fagmiljø på tre personer trenger ikke en framdriftsmåler. */}
        <section className="mt-12 rounded-flate border border-dashed border-kant px-6 py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <div>
              <h2 className="font-sans text-xs font-medium tracking-[0.12em] text-blekk-dempet uppercase">
                Oppslag
              </h2>
              <p className="mt-1.5 max-w-[62ch] text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
                50 tekster om faget — lyd, lys, teksting, kundemøter, prising.
                Til å slå opp i når noe stopper, ikke til å lese gjennom.
              </p>
            </div>
            <Link
              href="/utkast/oppslag"
              className="shrink-0 rounded-interaktiv border border-kant bg-kort px-3.5 py-2 font-sans text-[0.8125rem] font-medium text-blekk-dempet transition-colors hover:border-kant-sterk hover:text-blekk motion-reduce:transition-none"
            >
              Bla i oppslagene
            </Link>
          </div>
        </section>
      </div>
    </Container>
  );
}
