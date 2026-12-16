import { Klipp } from "@/components/Klipp";
import { MALER } from "@/content/maler";
import { OPPSKRIFTER } from "@/content/oppskrifter";
import { PROMPTER } from "@/content/prompter";
import { RUBRIKKER } from "@/content/rubrikker";

/**
 * Forsidens hode.
 *
 * ── HVORFOR SIDEN FIKK ET HODE I DET HELE TATT ────────────────────────────
 *
 * Før 16.12.2026 åpnet forsiden med verdibåndet og gikk rett i en stiplet
 * boks med teksten «Ingen notat ennå». Det første man så på et internt
 * oppslagsverk for et videobyrå, var altså en tom ramme — og ikke ett
 * bilde eller klipp på hele siden.
 *
 * Bestillingen var en side som er visuelt fristende, med video og bilder,
 * og som ligner mer på reflektor.no uten å slutte å være internsiden.
 *
 * ── KOMPOSISJONEN ER SALGSSIDENS, INNHOLDET ER IKKE ───────────────────────
 *
 * Salgssidens hode er tekst til venstre, medie til høyre i en avrundet
 * ramme, med serif-overskrift der ett ord står i kursiv. Den formen er
 * husets, og den er gjenbrukt her nøyaktig.
 *
 * Det som IKKE er gjenbrukt, er at salgssidens hode selger. Dette hodet
 * har ingen knapp som vil noe. Leseren er allerede ansatt, allerede
 * innlogget, og har et spørsmål — søket står rett under, og fasene under
 * der igjen. Et hode som ba om noe ville stått i veien hver eneste dag.
 *
 * ── TEKSTEN SIER HVA SIDEN ER, OG HVA SOM GJELDER ─────────────────────────
 *
 * Ingressen lærer bort sidens eneste konvensjon: vedtatt har dato og eier,
 * resten er merket utkast. Det er den ene tingen en ny produsent må vite
 * for å bruke siden riktig, og den står derfor i det første avsnittet og
 * ikke i en fotnote.
 *
 * ── KLIPPET VISER OSS, IKKE LEVERANSEN ────────────────────────────────────
 *
 * `reels/produksjonsdag` er åtte sekunder fra en produksjonsdag: lys som
 * rigges, kamera på bom, en produsent med gimbal, mat som styles foran
 * kamera. Bak kulissene, ikke et ferdig kundeklipp — og det er nettopp
 * forskjellen mellom en internside og en forside.
 *
 * ALT-TEKSTEN BESKRIVER KLIPPET, IKKE PLAKATBILDET. Første utkast beskrev
 * bare første bildrute («et kamera rigget på en bom»), og det var feil på
 * en måte som er lett å gjøre: plakaten er det man ser i en kode-editor,
 * klippet er det man ser på skjermen. Alle åtte sekundene ble sett på før
 * teksten ble skrevet.
 *
 * ── TALLINJEN ER REGNET, IKKE SKREVET ─────────────────────────────────────
 *
 * Salgssidens hode har «30 000 kr/mnd · ingen bindingstid» under
 * overskriften. Denne linjen er den samme figuren med internt innhold: hva
 * som faktisk ligger her.
 *
 * Den gjør to jobber. Den sier til en ny produsent hvor mye som finnes, og
 * den gir venstre spalte nok tyngde til å møte klippet — uten den sto
 * teksten og fløt i et tomrom ved siden av en høy video.
 *
 * Og den TELLES. Et tall skrevet for hånd er riktig den dagen det settes
 * og feil fra neste gang noen legger til et oppslag.
 */
export function Forsidehode() {
  /*
   * Tomme kategorier utelates. «0 oppskrifter» er ikke informasjon — det
   * er en påminnelse om et hull, og hullet står tydeligere på fasesiden
   * der seksjonen faktisk er tom.
   */
  const tall = [
    RUBRIKKER.length && `${RUBRIKKER.length} oppslag`,
    MALER.length &&
      `${MALER.length} ${MALER.length === 1 ? "dokument" : "dokumenter"}`,
    PROMPTER.length &&
      `${PROMPTER.length} ${PROMPTER.length === 1 ? "prompt" : "prompter"}`,
    OPPSKRIFTER.length && `${OPPSKRIFTER.length} oppskrifter`,
  ].filter(Boolean) as string[];

  return (
    <section
      aria-labelledby="forsidehode-tittel"
      className="grid items-center gap-8 py-10 sm:py-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16 lg:py-14"
    >
      <div>
        <p className="flex items-center gap-2.5 font-sans text-[0.75rem] font-semibold tracking-[0.12em] text-blekk-dempet uppercase">
          <span aria-hidden className="block size-1.5 rounded-full bg-aksent" />
          Internt oppslagsverk
        </p>

        {/*
          KURSIVEN PÅ ETT ORD er salgssidens egen figur — «nesten på
          autopilot» står slik der. Den gjør to ting: den setter trykket på
          det ordet som faktisk bærer setningen, og den gjør at
          overskriften leses som husets og ikke som en systemtittel.

          «her» er ordet som bærer den. Det som står på denne siden er
          Reflektors måte, ikke bransjens.
        */}
        <h1
          id="forsidehode-tittel"
          className="display mt-5 text-[2.5rem] leading-[1.04] text-blekk sm:text-[3.25rem] lg:text-[3.75rem]"
        >
          Slik gjør vi det <em className="italic">her</em>.
        </h1>

        <p className="mt-5 max-w-[54ch] text-[1.0625rem] leading-relaxed text-pretty text-blekk-dempet sm:text-[1.125rem]">
          Fire faser, i den rekkefølgen de skjer, og kunden på tvers av alle
          fire. Står noe med dato og eier, er det vedtatt og gjelder. Står det
          merket som utkast, er det ikke avgjort ennå — og da er det verdt å si
          fra om det.
        </p>

        <p className="mt-6 border-t border-kant pt-4 font-sans text-[0.875rem] text-blekk-dempet">
          {tall.join(" · ")}
        </p>
      </div>

      {/*
        RAMMEN HAR EGEN HØYDE. Klipp er absolutt posisjonert, så et klipp
        uten ramme med fast format tar sin egen naturlige størrelse — se
        Klipp.tsx. Kilden er 540×960, altså stående 9:16.

        ── BREDDEN ER TAKET, OG DET ER MÅLT MOT SALGSSIDEN ────────────────

        Første utkast lot rammen fylle hele spalten. Containeren her er
        max-w-[88rem] — 1 408 px — mot salgssidens 1 180, så spalten ble
        rundt 550 px bred, og i 4:5 ble klippet 690 px høyt. Det dominerte
        hodet, teksten fløt i tomrom ved siden av, og alt annet havnet
        under folden.

        Salgssidens egen heromedie er rundt 435 × 490 px. Taket på 24 rem
        gir 384 × 480 — samme størrelsesorden, og hodet får samme ro.

        `bg-dempet` ligger under som en rolig flate mens klippet lastes.
        Uten den blinker en hvit firkant på beige før plakatbildet er nede.
      */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-medie bg-dempet sm:aspect-[3/2] lg:aspect-[4/5] lg:max-w-[24rem] lg:justify-self-end">
        <Klipp
          sti="/medier/reels/produksjonsdag"
          alt="Klipp fra en produksjonsdag: lys som rigges, kamera på bom, en produsent med gimbal, og mat som styles foran kamera"
        />
      </div>
    </section>
  );
}
