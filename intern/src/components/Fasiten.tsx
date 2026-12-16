import Link from "next/link";

import { Medieflate } from "@/components/Medieflate";
import { Merkelapp } from "@/components/Merkelapp";
import { FASER, type Fase } from "@/content/faser";
import { faseinnhold } from "@/lib/fase";

/**
 * Fasiten: de fire fasene, som forsidens ryggrad.
 *
 * ── HVORFOR DETTE ERSTATTET DE TRE INNGANGENE ─────────────────────────────
 *
 * Til 16.12.2026 sto det tre like kort her: Oppskrifter, Prompter, Maler.
 * To problemer med det, og begge var alvorlige.
 *
 * Det første: kortene var sortert etter HVA TINGEN ER, ikke etter når man
 * trenger den. Ingen produsent har noen gang tenkt «jeg er i
 * prompt-modus». Man er i etterarbeidet, eller på vei til en befaring.
 *
 * Det andre: «Oppskrifter — 0» var en inngang til ingenting. Et kort som
 * lover «Hvordan slipper jeg å gjøre dette manuelt?» og fører til en tom
 * side, er nøyaktig feilmodusen researchen navngir — 66 % av undersøkte
 * bedriftswikier var ubrukt siste halvår. Man åpner den tomme siden én
 * gang, og så åpner man den aldri igjen.
 *
 * Nå er raden fasene, og de fire tingene henger under hver fase. Da er
 * ingen rad tom: hver fase har minst et dokument og noen oppslag fra dag
 * én, og oppskriftene fyller seg etter hvert uten at noen måtte love dem
 * først.
 *
 * ── TALLENE REGNES, DE SKRIVES IKKE ───────────────────────────────────────
 *
 * Samme regel som overalt ellers her: et tall som står for hånd, er riktig
 * den dagen det settes og feil fra neste gang innholdet røres.
 *
 * ── RAD OG IKKE RUTENETT ──────────────────────────────────────────────────
 *
 * Fasene har en rekkefølge — det er hele poenget med dem. Fire kort i et
 * rutenett kan leses i hvilken som helst retning; fire rader under
 * hverandre, med nummer, kan bare leses én vei.
 *
 * ── BILDENE KOM 16.12.2026, OG RADEN BESTO ────────────────────────────────
 *
 * Bestillingen var en side med bilder og video. Den nærliggende løsningen
 * var fire store kort i et rutenett, og den ville ha brutt avsnittet over:
 * et rutenett har ingen retning å lese i.
 *
 * Bildet ligger derfor I raden, ikke i stedet for den. Nummeret bærer
 * fortsatt rekkefølgen, og bildet gjør at man kjenner igjen fasen sin uten
 * å lese — det er raskere enn å lese fire titler, og det er hele grunnen
 * til at bildet er der.
 *
 * ── «KUNDEN» FLYTTET UT AV DENNE KOMPONENTEN ──────────────────────────────
 *
 * Den sto før under en egen overskrift nederst her. Nå er den sin egen
 * mørke blokk på forsiden — se Kundeblokken.tsx. Grunnen er den samme som
 * før, bare tydeligere uttrykt: den er ikke fase fem. Et flatebytte sier
 * det på en måte en overskrift ikke klarer.
 */
export function Fasiten() {
  return (
    <section aria-labelledby="fasiten-tittel">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-kant-regel pb-3">
        <Merkelapp som="h2" id="fasiten-tittel">
          Slik jobber vi
        </Merkelapp>
        <p className="text-[0.875rem] text-blekk-dempet">
          Fire faser, i den rekkefølgen de skjer.
        </p>
      </div>

      <ol>
        {FASER.map((f, i) => (
          <Faserad key={f.id} fase={f} prioritert={i === 0} />
        ))}
      </ol>
    </section>
  );
}

/**
 * Én fase som en rad.
 *
 * ── MÅLENE PÅ BILDET ──────────────────────────────────────────────────────
 *
 * Fire bilder under hverandre blir en lang side på telefon. Rammen er
 * derfor liggende og lav på smal skjerm, og vokser til en miniatyr i selve
 * raden fra sm. Den er aldri så stor at den tar oppmerksomheten fra
 * tittelen — den skal gjøre raden gjenkjennelig, ikke bli innholdet.
 *
 * `sizes` følger de faktiske målene. Se Medieflate.tsx: arver den
 * kortverdien, henter Next et bilde dobbelt så bredt som rammen.
 */
export function Faserad({
  fase,
  prioritert = false,
}: {
  fase: Fase;
  /** Kun øverste rad. Resten ligger under folden. */
  prioritert?: boolean;
}) {
  const { maler, prompter, oppskrifter, oppslag } = faseinnhold(fase);

  /*
    HVA SOM TELLES, OG HVA SOM UTELATES.

    En tom kategori nevnes ikke. «0 oppskrifter» er støy på en rad som
    ellers har tre ting — den sier ingenting annet enn at noe mangler, og
    det står tydeligere på fasesiden der seksjonen faktisk er tom.
  */
  const deler = [
    maler.length &&
      `${maler.length} ${maler.length === 1 ? "dokument" : "dokumenter"}`,
    oppskrifter.length && `${oppskrifter.length} oppskrifter`,
    prompter.length &&
      `${prompter.length} ${prompter.length === 1 ? "prompt" : "prompter"}`,
    oppslag.length && `${oppslag.length} oppslag`,
  ].filter(Boolean) as string[];

  return (
    /*
      INGEN AVDEKKING PÅ DISSE RADENE — PRØVD OG FORKASTET 16.12.2026.

      `.rad-inn` lå i globals.css og tonet inn et element når det kom i
      synsfeltet. Den ble satt på her, fordi fire rader som kommer inn én
      etter én sier det samme som nummeret gjør: at dette skjer i en orden.

      Den ble tatt av igjen så snart siden ble sett på. Regelen bruker
      `animation-fill-mode: both`, så raden er `opacity: 0` HELT TIL
      tidslinjen når området sitt — og disse fire radene er hele
      navigasjonen på siden. I et fullsides skjermbilde sto det et tomt felt
      der de fire fasene skulle vært.

      Det kan forsvares som en egenskap ved skjermbildet. Det som ikke kan
      forsvares, er innsatsen: gevinsten er dekorativ, og nedsiden er at
      sidens viktigste element kan være usynlig. Et oppslagsverk man åpner
      midt i en arbeidsdag, skal vise innholdet sitt uten å måtte rulles
      først.

      Bevegelsen på denne siden er derfor bare den som svarer på noe:
      flatebyttet og innzoomingen under, kvitteringen på kopiknappen, og
      lesestripen på en lang tekst.
    */
    <li className="border-b border-kant">
      <Link
        href={`/fase/${fase.id}`}
        className="group grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 py-4 transition-colors hover:bg-dempet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aksent motion-reduce:transition-none sm:grid-cols-[3rem_9rem_minmax(0,1fr)] sm:gap-x-6 sm:py-5 lg:grid-cols-[3.5rem_13rem_minmax(0,1fr)_16rem] lg:gap-x-8 lg:py-6"
      >
        {/*
          NUMMERET ER DISPLAY-SERIF OG STORT. Det er den eneste måten en
          rekkefølge leses uten at noen skriver «først» og «deretter».
        */}
        <span
          aria-hidden
          className="display text-[1.5rem] leading-none text-blekk-svak tabular-nums lg:text-[1.75rem]"
        >
          {String(fase.nr).padStart(2, "0")}
        </span>

        {/*
          BILDET.

          `relative` og et fast format er påkrevd: Medieflate bruker `fill`,
          og et klipp uten ramme med egen høyde tar sin egen naturlige
          størrelse. Se Klipp.tsx.

          På telefon ligger det under nummeret og over tittelen, i full
          bredde av tekstkolonnen. `col-start-2` holder det i flukt med
          teksten i stedet for under nummeret.
        */}
        <div className="relative col-start-2 aspect-[16/7] w-full overflow-hidden rounded-interaktiv bg-dempet sm:col-start-auto sm:aspect-[4/3] lg:rounded-flate">
          {/*
            BILDET SKALERES SVAKT PÅ HOVER — 4 %, samme verdi som kortene
            på /oppslag, så raden og kortet oppfører seg likt.

            Det er ikke pynt: Nielsen Norman beskriver innzooming som
            metaforen for å gå DYPERE inn i et hierarki, og det er presis
            hva raden gjør. Sammen med flatebyttet sier den at raden er en
            dør og ikke en overskrift.

            `transform` alene, og laget skalerer INNI rammen — rammen selv
            står stille. Skalerte vi rammen, ville radens høyde endret seg
            og dratt hele siden med seg.
          */}
          <div className="absolute inset-0 transition-transform duration-[var(--duration-slow)] group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none">
            <Medieflate
              medie={fase.medie}
              prioritert={prioritert}
              sizes="(min-width: 1024px) 13rem, (min-width: 640px) 9rem, 92vw"
            />
          </div>
        </div>

        <div className="col-start-2 sm:col-start-auto">
          <h3 className="text-[1.25rem] font-medium text-blekk group-hover:text-aksent-tekst lg:text-[1.375rem]">
            {fase.navn}
          </h3>
          <p className="mt-1 max-w-[56ch] text-[1rem] leading-snug text-pretty text-blekk-dempet">
            {fase.svarer}
          </p>

          {/*
            TELLINGEN FØLGER TEKSTEN UNDER lg, og har egen spalte over.
            Den er sekundær informasjon: på smal skjerm skal den ikke ha en
            egen rad som konkurrerer med spørsmålet fasen svarer på.
          */}
          <p className="mt-2 font-sans text-[0.8125rem] leading-relaxed text-blekk-svak lg:hidden">
            {deler.join(" · ")}
          </p>
        </div>

        <p className="hidden self-center font-sans text-[0.8125rem] leading-relaxed text-pretty text-blekk-svak lg:block">
          {deler.join(" · ")}
        </p>
      </Link>
    </li>
  );
}
