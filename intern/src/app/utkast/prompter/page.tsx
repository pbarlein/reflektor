import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";

export const metadata: Metadata = { title: "Prompter — utkast" };

/* DESIGNUTKAST. Plassholderinnhold. */

const PROMPTER = [
  {
    naar: "Etter en produksjonsdag",
    tittel: "Bildetekster til åtte videoer",
    prompt:
      "Her er åtte videoer fra en produksjonsdag hos [KUNDE]. For hver: skriv en bildetekst på norsk, maks to setninger, uten emojier og uten spørsmål til slutt. Først setningen som får folk til å stoppe. Ingen priser.",
    ut: "Åtte bildetekster, klare til Plann",
  },
  {
    naar: "Kunden spør «virker det?»",
    tittel: "Svar på spørsmål om resultater",
    prompt:
      "Kunden spør hva de får igjen for abonnementet. Her er tallene for de siste tre månedene: [TALL]. Skriv et svar på fem–seks setninger som er ærlig om hva tallene viser og ikke viser, og som foreslår én ting vi endrer neste måned.",
    ut: "Et svar du kan sende etter én gjennomlesing",
  },
  {
    naar: "Før kundemøtet",
    tittel: "Hva har konkurrentene gjort",
    prompt:
      "Se på [KONKURRENT 1] og [KONKURRENT 2] på Instagram siste 90 dager. Hva publiserer de som vi ikke gjør, og hva har flest visninger? Tre punkter, ingen floskler.",
    ut: "Tre punkter å ta med inn i møtet",
  },
  {
    naar: "Når planen skal fylles",
    tittel: "Idéer ut fra det som allerede virker",
    prompt:
      "Her er de ti postene som gikk best for [KUNDE] i år: [LISTE]. Foreslå seks nye videoidéer som bygger på det som gikk, ikke på det vi liker best selv. Én setning per idé.",
    ut: "Seks idéer til publiseringsplanen",
  },
];

export default function Prompter() {
  return (
    <Container>
      <div className="pt-10 pb-20 sm:pt-14">
        <Link
          href="/utkast"
          className="inline-flex items-center gap-2 rounded-interaktiv text-[0.9375rem] text-blekk-dempet transition-colors hover:text-blekk motion-reduce:transition-none"
        >
          <span aria-hidden>←</span> Tilbake
        </Link>

        <div className="mt-7 max-w-[46rem]">
          <h1 className="display text-[clamp(1.75rem,3.4vw,2.5rem)] tracking-[-0.02em] text-blekk">
            Prompter
          </h1>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-pretty text-blekk-dempet">
            Kopier, bytt ut det som står i klammer, lim inn i Claude. Hver
            prompt sier når du bruker den og hva du får ut.
          </p>
        </div>

        <ul className="mt-9 flex flex-col gap-5">
          {PROMPTER.map((p) => (
            <li
              key={p.tittel}
              className="rounded-flate border border-kant bg-kort"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-kant px-6 py-4">
                <div>
                  <span className="font-sans text-[0.6875rem] font-semibold tracking-[0.12em] text-aksent-tekst uppercase">
                    {p.naar}
                  </span>
                  <h2 className="mt-1 text-[1.125rem] font-medium text-blekk">
                    {p.tittel}
                  </h2>
                </div>
                {/*
                  Kopiknappen er hele poenget. Den står øverst til høyre
                  der øyet lander, ikke under teksten der den må letes opp.
                */}
                <button
                  type="button"
                  className="shrink-0 rounded-interaktiv border border-aksent bg-aksent px-3.5 py-2 font-sans text-[0.8125rem] font-medium text-[color:var(--text-on-accent)]"
                >
                  Kopier
                </button>
              </div>

              <div className="px-6 py-5">
                {/*
                  Prompten står i monospace på dempet flate. Den skal se ut
                  som noe man limer inn, ikke som noe man leser.
                */}
                <p className="rounded-interaktiv bg-dempet px-4 py-3.5 font-mono text-[0.8125rem] leading-relaxed text-pretty text-blekk">
                  {p.prompt}
                </p>
                <p className="mt-3 font-sans text-[0.75rem] text-blekk-svak">
                  Du får: {p.ut}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
