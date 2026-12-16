import Link from "next/link";

import { FASER, KUNDEN, type Fase } from "@/content/faser";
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
 */
export function Fasiten() {
  return (
    <section>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="font-sans text-[0.75rem] font-semibold tracking-[0.12em] text-blekk uppercase">
          Slik jobber vi
        </h2>
        <p className="text-[0.875rem] text-blekk-dempet">
          Fire faser, i den rekkefølgen de skjer.
        </p>
      </div>

      <ol className="mt-4">
        {FASER.map((f) => (
          <Faserad key={f.id} fase={f} />
        ))}
      </ol>

      {/*
        KUNDEN STÅR UNDER STREKEN, IKKE SOM FASE FEM.

        Den har egen overskrift og litt luft over, slik at det er tydelig
        at den ikke er et steg etter publisering. Kundearbeidet er det
        fasene frigjør tid TIL — se src/content/faser.ts.
      */}
      <div className="mt-10">
        <h2 className="font-sans text-[0.75rem] font-semibold tracking-[0.12em] text-blekk uppercase">
          På tvers av alle fire
        </h2>
        <ol className="mt-4">
          <Faserad fase={KUNDEN} />
        </ol>
      </div>
    </section>
  );
}

function Faserad({ fase }: { fase: Fase }) {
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
    <li className="border-t border-kant last:border-b">
      <Link
        href={`/fase/${fase.id}`}
        className="group grid gap-x-8 gap-y-2 py-5 transition-colors hover:bg-dempet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aksent motion-reduce:transition-none sm:py-6 lg:grid-cols-[3.5rem_minmax(0,1fr)_18rem]"
      >
        {/*
          NUMMERET ER DISPLAY-SERIF OG STORT. Det er den eneste måten en
          rekkefølge leses uten at noen skriver «først» og «deretter».

          «KUNDEN» FÅR INGENTING HER, IKKE EN STREK. Første utkast satte en
          tankestrek i stedet for tallet. På bred skjerm leses den som «ingen
          plass i rekkefølgen», men på telefon faller kolonnen bort og
          streken ble stående alene over tittelen som et tegn uten mening.
          Spalten står igjen tom, og det er med vilje: `empty:hidden` ville
          fjernet grid-cellen, og da hadde hele Kunden-raden skjøvet seg en
          kolonne til venstre i forhold til de fire over.
        */}
        <span
          aria-hidden
          className="display text-[1.5rem] leading-none text-blekk-svak tabular-nums"
        >
          {fase.nr ? String(fase.nr).padStart(2, "0") : ""}
        </span>

        <div>
          <h3 className="text-[1.25rem] font-medium text-blekk group-hover:text-aksent-tekst">
            {fase.navn}
          </h3>
          <p className="mt-1 max-w-[56ch] text-[1rem] leading-snug text-pretty text-blekk-dempet">
            {fase.svarer}
          </p>
        </div>

        <p className="self-center font-sans text-[0.8125rem] leading-relaxed text-pretty text-blekk-svak">
          {deler.join(" · ")}
        </p>
      </Link>
    </li>
  );
}
