import Link from "next/link";

import { Merkelapp } from "@/components/Merkelapp";
import { FASER, KUNDEN, type Fase } from "@/content/faser";

/**
 * Fasestien: hvor i rekkefølgen du står, som en strek og ikke som en setning.
 *
 * ── HVORFOR DEN KOM 16.12.2026 ────────────────────────────────────────────
 *
 * Fasesiden sa «Fase 2 av 4» med bokstaver. Det er riktig informasjon,
 * men det er informasjon man må LESE. Fire segmenter der ett er fylt, er
 * informasjon man ser.
 *
 * Den gjør tre ting en setning ikke gjør:
 *
 *   1. Den viser at det finnes fire, og hvilke fire de er. «Fase 2 av 4»
 *      sier at det finnes to til, men ikke hva de heter.
 *   2. Den er NAVIGASJON. Før lå bare forrige og neste, og de lå nederst
 *      etter en lang side. Herfra når man alle fire med ett trykk, fra
 *      toppen.
 *   3. Den sier at rekkefølgen er en rekkefølge og ikke en meny.
 *
 * Nielsen Norman kaller det informasjonslukt: en lenke skal si hva som
 * ligger bak, og den som er ny i faget sliter dobbelt — først med ordet,
 * så med hvor ordet er arkivert. Fire navngitte segmenter løser begge.
 *
 * ── INGEN SVG ─────────────────────────────────────────────────────────────
 *
 * Figurene i `Figur.tsx` er tegninger av SPESIFIKASJONER — trygg sone,
 * utsnitt — og der er SVG riktig. Dette er navigasjon, og navigasjon skal
 * være lenker med tekst. En SVG med klikkflater ville vært det samme på
 * skjermen og dårligere for alt annet.
 *
 * ── «KUNDEN» HAR INGEN PLASS I STIEN ──────────────────────────────────────
 *
 * Den står på tvers. Å gi den et femte segment ville sagt at kundearbeidet
 * kommer etter publisering, som er det motsatte av poenget. På kundesiden
 * vises derfor alle fire som ETT sammenhengende felt med en egen etikett —
 * samme komponent, annen påstand.
 *
 * ── TILGJENGELIGHET ───────────────────────────────────────────────────────
 *
 * `aria-current="step"` på den man står i. Det er den attributten som gjør
 * at en skjermleser sier «gjeldende steg» i stedet for bare å lese fire
 * lenker. Streken selv er `aria-hidden`: fargen bærer ingen informasjon som
 * ikke står i teksten under den.
 */
export function Fasesti({ naavaerende }: { naavaerende: Fase }) {
  const paaTvers = !naavaerende.nr;

  return (
    <nav
      aria-label="Fasene"
      className="mt-8 border-y border-kant py-3.5 sm:py-4"
    >
      <ol className="grid grid-cols-4 gap-x-2 sm:gap-x-3">
        {FASER.map((f) => {
          const her = f.id === naavaerende.id;
          /*
            FØR, HER, ETTER — tre tilstander, ikke to.

            En sti der alt utenom gjeldende er likt, sier ikke hvilken vei
            man går. De passerte er samme oransje i 30 %, de kommende er
            hårstrek. Rampen går altså svak-oransje → full oransje →
            hårstrek, og øyet lander på den fulle.

            DE PASSERTE STO FØRST I `bg-kant-sterk`, og det var feil vei.
            Den streken er nesten svart og veide TYNGRE enn den oransje:
            på et skjermbilde av en side om Opptak var det Planlegging
            blikket gikk til. En tilstandsfarge som overdøver gjeldende
            tilstand, forteller feil historie om hvor man er.
          */
          const passert =
            !paaTvers && !!naavaerende.nr && f.nr! < naavaerende.nr;

          return (
            <li key={f.id}>
              <Link
                href={`/fase/${f.id}`}
                aria-current={her ? "step" : undefined}
                className="group block rounded-interaktiv focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aksent"
              >
                <span
                  aria-hidden
                  className={`block h-[3px] rounded-full transition-colors motion-reduce:transition-none ${
                    paaTvers
                      ? "bg-aksent/45"
                      : her
                        ? "bg-aksent"
                        : passert
                          ? "bg-aksent/30"
                          : "bg-kant group-hover:bg-kant-sterk"
                  }`}
                />
                {/*
                  ── PÅ TELEFON STÅR BARE TALLET ─────────────────────────────

                  Første versjon satte navnet under hvert segment i alle
                  bredder. På 390 px har hver fjerdedel rundt 81 piksler å
                  gå på, og «PLANLEGGING» i versaler med åpen sporing er
                  rundt 95. Resultatet var at «PLANLEGGING OPPTAK» rant
                  sammen til ett ord og «PUBLISERING» ble klippet av
                  skjermkanten. Det ble funnet i skjermbildet, ikke i koden.

                  Fire navn får ikke plass på én linje på en telefon, og det
                  er ikke noe å forhandle om. Alternativene var å bryte dem i
                  to linjer — som gir fire segmenter med ulik høyde — eller å
                  droppe navnene der. Tallet er valgt, av to grunner:

                    1. Det er allerede husets måte å vise rekkefølge på. Det
                       står slik på forsidens faserad.
                    2. Overskriften rett under sier hva fasen heter. Navnet
                       under den oransje streken ville sagt det samme én
                       gang til, på den skjermen som har minst plass.

                  Navnet ligger som `sr-only`, så en skjermleser leser fire
                  navngitte lenker uansett bredde. Det er bare pikslene som
                  mangler plass, ikke informasjonen.
                */}
                {/*
                  ETIKETTEN UNDER SEGMENTET BRUKER IKKE `Merkelapp`, og det
                  er ikke en forglemmelse. Den skifter farge med
                  hover-tilstanden på lenken rundt, altså med `group-hover`,
                  og den må kunne ha tre ulike farger avhengig av om du står
                  her. En komponent som tok imot både tone og
                  tilstandsklasser ville vært en komponent med to jobber.
                  Oppskriften — 0,12em, semifet, versaler — er den samme.
                */}
                <span
                  className={`mt-2 block font-sans text-[0.6875rem] font-semibold tracking-[0.12em] uppercase transition-colors motion-reduce:transition-none sm:text-[0.75rem] ${
                    her
                      ? "text-blekk"
                      : "text-blekk-svak group-hover:text-blekk-dempet"
                  }`}
                >
                  <span className="tabular-nums">
                    {String(f.nr).padStart(2, "0")}
                  </span>
                  <span className="sr-only sm:not-sr-only"> {f.navn}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      {/*
        PÅ KUNDESIDEN sier stien noe annet enn hvor man er: at dette ligger
        over alle fire. Da er alle fire segmentene like, og etiketten under
        bærer påstanden.
      */}
      {paaTvers && (
        <Merkelapp grad="liten" familie="tekst" tone="aksent" className="mt-3">
          {KUNDEN.navn} ligger over alle fire
        </Merkelapp>
      )}
    </nav>
  );
}
