import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";
import { NIVANAVN, OPPSKRIFTER } from "@/content/oppskrifter";
import { krevBruker } from "@/lib/tilgang";

export const metadata: Metadata = { title: "Oppskrifter" };

/**
 * Oppskriftene: det maskinen gjør i stedet for deg.
 *
 * Tallkolonnen helt til høyre er spart tid. Den står der for å tvinge fram
 * riktig spørsmål når noe skal legges til: hva fjerner denne? En oppskrift
 * uten et tall er en forklaring, og forklaringer hører hjemme i oppslagene.
 */
export default async function Oppskrifter() {
  await krevBruker();

  return (
    <Container>
      <div className="pt-10 pb-20 sm:pt-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-interaktiv text-[0.9375rem] text-blekk-dempet transition-colors hover:text-blekk motion-reduce:transition-none"
        >
          <span aria-hidden>←</span> Tilbake
        </Link>

        <div className="mt-7 max-w-[46rem]">
          <h1 className="display text-[clamp(1.75rem,3.4vw,2.5rem)] tracking-[-0.02em] text-blekk">
            Oppskrifter
          </h1>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-pretty text-blekk-dempet">
            Ting maskinen gjør i stedet for deg. Hver oppskrift sier hva den
            fjerner — slik at tiden går til det kreative og til kundene i
            stedet.
          </p>
        </div>

        {OPPSKRIFTER.length === 0 ? (
          /*
            TOMTILSTANDEN SIER HVA SOM KOMMER FØRST, OG HVORFOR.

            En tom liste med «ingenting her ennå» er en blindvei. Denne sier
            hva som står for tur, og hvem som bestemmer det.
          */
          <div className="mt-10 rounded-flate border border-dashed border-kant px-6 py-9 sm:px-9">
            <p className="font-sans text-[0.6875rem] font-semibold tracking-[0.12em] text-aksent-tekst uppercase">
              Ingen bygget ennå
            </p>
            <h2 className="mt-3 max-w-[30ch] text-[1.375rem] leading-snug font-medium text-pretty text-blekk">
              Først ut: eksport av flere formater fra Resolve
            </h2>
            <p className="mt-3 max-w-[64ch] text-[1rem] leading-relaxed text-pretty text-blekk-dempet">
              Hver video skal ut i flere formater, og det er repeterende arbeid
              uten et eneste skjønnsvalg. Resolve kan skriptes til å køe og
              rendre dem mens du gjør noe annet.
            </p>
            <p className="mt-4 max-w-[64ch] text-[0.875rem] leading-relaxed text-pretty text-blekk-svak">
              Magne bestemmer hva som står først. Det han ser i månedstimen —
              hvor det faktisk stopper — er grunnlaget, ikke en måling.
            </p>
          </div>
        ) : (
          <>
            <ul className="mt-10 flex flex-col">
              {OPPSKRIFTER.map((o) => (
                <li key={o.slug}>
                  <div className="grid gap-x-8 gap-y-3 border-t border-kant py-6 lg:grid-cols-[minmax(0,1fr)_14rem]">
                    <div>
                      <h2 className="text-[1.125rem] font-medium text-pretty text-blekk">
                        {o.tittel}
                      </h2>
                      <p className="mt-1.5 max-w-[64ch] text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
                        {o.kort}
                      </p>
                      <p className="mt-2.5 font-sans text-[0.75rem] text-blekk-svak">
                        Fjerner: {o.fjerner}
                      </p>
                    </div>
                    <div className="self-center">
                      <span className="font-sans text-[0.6875rem] tracking-[0.08em] text-blekk-svak uppercase">
                        {o.verktoy}
                      </span>
                      <span
                        className={`mt-1.5 block font-sans text-[0.75rem] ${
                          o.niva === "selv"
                            ? "text-aksent-tekst"
                            : "text-blekk-dempet"
                        }`}
                      >
                        {NIVANAVN[o.niva]}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-8 border-t border-kant pt-4 text-[0.8125rem] leading-relaxed text-pretty text-blekk-svak">
              «{NIVANAVN.selv}» betyr at du starter den og går fra maskinen. «
              {NIVANAVN.delvis}» betyr at et menneske må ta ett valg først — en
              handling spilt inn, en look valgt.
            </p>
          </>
        )}
      </div>
    </Container>
  );
}
