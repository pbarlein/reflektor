import { Container } from "@/components/Container";
import { Fasiten } from "@/components/Fasiten";
import { Katalogene } from "@/components/Katalogene";
import { Sok } from "@/components/Sok";
import { Ukesnotatet } from "@/components/Ukesnotatet";
import { Verdiene } from "@/components/Verdiene";
import { RUBRIKKER } from "@/content/rubrikker";
import { krevBruker } from "@/lib/tilgang";

/**
 * Forsiden.
 *
 * ── OMLAGT 16.12.2026: FRA TRE INNGANGER TIL FIRE FASER ───────────────────
 *
 * Bestillingen, ordrett: siden skal være «fasiten på hvordan
 * innholdsprodusenter best mulig jobber med planlegging, produksjon og
 * publisering», og målet er at hver produsent skal ha åtte faste kunder
 * «uten for mye stress og uferdige oppgaver».
 *
 * Til da var forsiden sortert etter HVA TINGEN ER — oppskrifter, prompter,
 * maler. Nå er den sortert etter NÅR MAN TRENGER DEN. Se Fasiten.tsx for
 * de to grunnene, hvorav den ene var at «Oppskrifter — 0» var en inngang
 * til en tom side.
 *
 * Rekkefølgen er hvem siden er for, i den rekkefølgen de trenger det:
 *
 *   1. VERDIENE     hvem vi er. Tre ord, ingen handling.
 *   2. UKESNOTATET  én ting fra mandagsgjennomgangen.
 *   3. SØKET        for den som vet hva hen leter etter.
 *   4. FASITEN      de fire fasene, og kunden på tvers. Ryggraden.
 *   5. KATALOGENE   de samme tingene som hele lister, nedtonet.
 *
 * ── HVORFOR UKESNOTATET STÅR SÅ HØYT ──────────────────────────────────────
 *
 * Se docs/internsiden-retning.md. Kort: en sjekkliste alle krysser av uten
 * at noen ser på den, endrer ingenting — Ontario-studien, 101 sykehus,
 * 215 000 inngrep, null effekt ved 99–100 % etterlevelse. Kadensen er den
 * aktive ingrediensen, og notatet er kadensen gjort synlig for dem som
 * ikke var i rommet.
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
          SØKET STÅR FØR FASENE, IKKE ETTER.

          Den som vet hva hen leter etter, skal ikke måtte velge fase
          først. Søket går på tvers av alt.
        */}
        <div className="mt-8">
          <Sok rubrikker={RUBRIKKER} />
        </div>

        <div className="mt-12">
          <Fasiten />
        </div>

        <div className="mt-14">
          <Katalogene />
        </div>
      </div>
    </Container>
  );
}
