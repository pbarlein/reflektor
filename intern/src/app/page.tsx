import { Container } from "@/components/Container";
import { Inngangene } from "@/components/Inngangene";
import { Sok } from "@/components/Sok";
import { Ukesnotatet } from "@/components/Ukesnotatet";
import { Verdiene } from "@/components/Verdiene";
import { I_DRIFT } from "@/content/rubrikker";
import Link from "next/link";
import { krevBruker } from "@/lib/tilgang";

/**
 * Forsiden.
 *
 * ── OMLAGT 12.12.2026: FRA BIBLIOTEK TIL PRAKTISK KILDE ───────────────────
 *
 * Til da var forsiden bygget rundt Å LESE: seksten rubrikker, lesestatus,
 * søk. Bestilt om: siden skal være «den praktiske kilden til alt en
 * innholdsprodusent i Reflektor trenger».
 *
 * Rekkefølgen er hvem siden er for, i den rekkefølgen de trenger det:
 *
 *   1. VERDIENE      hvem vi er. Tre ord, ingen handling.
 *   2. UKESNOTATET   én ting fra mandagsgjennomgangen.
 *   3. SØKET         for den som vet hva hen leter etter.
 *   4. INNGANGENE    oppskrifter, prompter, maler.
 *   5. OPPSLAGENE    de femti tekstene, bak de tre.
 *
 * ── HVORFOR UKESNOTATET STÅR SÅ HØYT ──────────────────────────────────────
 *
 * Se docs/internsiden-retning.md. Kort: en sjekkliste alle krysser av uten
 * at noen ser på den, endrer ingenting — Ontario-studien, 101 sykehus,
 * 215 000 inngrep, null effekt ved 99–100 % etterlevelse. Kadensen er den
 * aktive ingrediensen, og notatet er kadensen gjort synlig.
 *
 * ── LESESTATUSEN ER BORTE ─────────────────────────────────────────────────
 *
 * «3 av 16 lest» målte hvem som hadde lest hva. På et fagmiljø med tre
 * produsenter er det en statistikk ingen trenger og et signal ingen vil ha.
 * Oppslagene er et oppslagsverk, ikke pensum.
 */
export default async function Forside() {
  await krevBruker();

  return (
    <Container>
      <div className="pb-20">
        <Verdiene />

        <div className="mt-8">
          <Ukesnotatet />
        </div>

        {/*
          SØKET STÅR FØR INNGANGENE, IKKE ETTER.

          Den som vet hva hen leter etter, skal ikke måtte velge inngang
          først. Søket går på tvers av alle fire.
        */}
        <div className="mt-8">
          <Sok rubrikker={I_DRIFT} />
        </div>

        <div className="mt-10">
          <Inngangene />
        </div>

        {/*
          OPPSLAGENE ER BEVISST NEDTONET.

          Stiplet ramme, nederst, ingen teller. De femti tekstene er verdt
          å ha, men de er ikke det man kom for.
        */}
        <section className="mt-12 rounded-flate border border-dashed border-kant px-6 py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
            <div>
              <h2 className="font-sans text-xs font-medium tracking-[0.12em] text-blekk-dempet uppercase">
                Oppslag
              </h2>
              <p className="mt-1.5 max-w-[62ch] text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
                {I_DRIFT.length} tekster om faget — lyd, lys, teksting,
                kundemøter, prising. Til å slå opp i når noe stopper, ikke til å
                lese gjennom.
              </p>
            </div>
            <Link
              href="/oppslag"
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
