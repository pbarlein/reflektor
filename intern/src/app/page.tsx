import { Container } from "@/components/Container";
import { Fasiten } from "@/components/Fasiten";
import { Forsidehode } from "@/components/Forsidehode";
import { Katalogene } from "@/components/Katalogene";
import { Kundeblokken } from "@/components/Kundeblokken";
import { Sok } from "@/components/Sok";
import { Ukesnotatet } from "@/components/Ukesnotatet";
import { Veggen } from "@/components/Veggen";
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
 *   1. VERDIENE      hvem vi er. Tre ord, ingen handling.
 *   2. FORSIDEHODET  hva siden er, og hva som gjelder. Med klipp.
 *   3. UKESNOTATET   én ting fra mandagsgjennomgangen.
 *   4. SØKET         for den som vet hva hen leter etter.
 *   5. FASITEN       de fire fasene. Ryggraden.
 *   6. KUNDEBLOKKEN  det fasene frigjør tid til. Sidens ene mørke flate.
 *   7. VEGGEN        spennvidden i jobben, som bilder og klipp.
 *   8. KATALOGENE    de samme tingene som hele lister, nedtonet.
 *
 * ── OMLAGT IGJEN 16.12.2026, SAMME DAG: SIDEN FIKK BILDER ─────────────────
 *
 * Bestillingen: en visuelt fristende side med video og bilder, som ligner
 * mer på reflektor.no uten å slutte å være internsiden.
 *
 * Utgangspunktet var verdt å si høyt: forsiden hadde IKKE ETT bilde eller
 * klipp. På et internt oppslagsverk for et videobyrå åpnet siden med en
 * stiplet ramme og teksten «Ingen notat ennå».
 *
 * Fire grep, og ingen av dem rev noe som virket:
 *
 *   - Hodet er salgssidens komposisjon: serif-overskrift med ett ord i
 *     kursiv, tekst til venstre, klipp i avrundet ramme til høyre.
 *   - Fasene beholdt radformen — rekkefølgen er hele poenget med dem — og
 *     fikk et bilde hver INNE i raden. Se Fasiten.tsx.
 *   - Kunden flyttet ut av Fasiten og ble sidens ene mørke blokk.
 *   - Veggen er ny, og viser spennvidden i jobben uten å navngi noen.
 *
 * Paletten og fontene var allerede salgssidens — begge prosjektene
 * importerer de samme tokenfilene og kjører Poppins og Instrument Serif.
 * Det som manglet var ikke farger, det var komposisjon og bilder.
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
        {/*
          VERDIENE STÅR ALLER ØVERST, OVER HODET.

          Det er bestilt med de ordene: «la det stå helt øverst på en pen
          måte». Båndet er tynt og rolig, og over en serif-overskrift leser
          det som en strek over en tittel — ikke som en seksjon til.
        */}
        <Verdiene />

        <Forsidehode />

        <div className="mt-2">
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

        <div className="mt-14">
          <Fasiten />
        </div>

        {/*
          DEN ENESTE MØRKE BLOKKEN PÅ SIDEN.

          Kunden er ikke fase fem, og et flatebytte sier det uten ord. Se
          Kundeblokken.tsx — og merk kadensregelen i overstyringer.css:
          én til to ganger på en lang side. Legges det til en blokk til,
          mister begge virkningen.
        */}
        <div className="mt-14">
          <Kundeblokken />
        </div>

        <div className="mt-16">
          <Veggen />
        </div>

        <div className="mt-16">
          <Katalogene />
        </div>
      </div>
    </Container>
  );
}
