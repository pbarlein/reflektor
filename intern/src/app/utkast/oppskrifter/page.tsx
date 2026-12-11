import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";

export const metadata: Metadata = { title: "Oppskrifter — utkast" };

/* DESIGNUTKAST. Plassholderinnhold. */

const OPPSKRIFTER = [
  {
    tittel: "Eksporter alle fire formater fra Resolve",
    verktoy: "DaVinci Resolve",
    fjerner: "38 manuelle eksporter per produksjonsdag",
    tid: "~3 t",
    niva: "Kjører selv",
    beskrivelse:
      "Et Python-skript køer 1080×1920, 1920×1080, 4:5 og 1:1 for hver timeline i prosjektet, rendrer dem og legger dem i riktig kundemappe.",
  },
  {
    tittel: "Pakk leveransen til Dropbox",
    verktoy: "Dropbox",
    fjerner: "Mappeopprettelse og navngiving for hånd",
    tid: "~2 t",
    niva: "Kjører selv",
    beskrivelse:
      "Lager månedsmappen, døper filene etter standarden og legger en leveranseoversikt øverst.",
  },
  {
    tittel: "Batch-retusj av produktbilder",
    verktoy: "Photoshop",
    fjerner: "Samme fire handlinger på 40 bilder",
    tid: "~1,5 t",
    niva: "Du starter, maskinen fullfører",
    beskrivelse:
      "Du spiller inn handlingen én gang. Skriptet kjører den på hele mappen.",
  },
  {
    tittel: "Still-eksport til Plann",
    verktoy: "Capture One → Plann",
    fjerner: "Eksport og opplasting ett bilde om gangen",
    tid: "~1 t",
    niva: "Du starter, maskinen fullfører",
    beskrivelse: "Watch folder eksporterer i riktig format og størrelse.",
  },
];

export default function Oppskrifter() {
  return (
    <Container>
      <div className="pt-10 pb-20 sm:pt-14">
        <Link
          href="/utkast"
          className="inline-flex items-center gap-2 rounded-interaktiv text-[0.9375rem] text-blekk-dempet transition-colors hover:text-blekk motion-reduce:transition-none"
        >
          <span aria-hidden>←</span> Tilbake
        </Link>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div className="max-w-[46rem]">
            <h1 className="display text-[clamp(1.75rem,3.4vw,2.5rem)] tracking-[-0.02em] text-blekk">
              Oppskrifter
            </h1>
            <p className="mt-3 text-[1.0625rem] leading-relaxed text-pretty text-blekk-dempet">
              Ting maskinen gjør i stedet for deg. Hver oppskrift sier hva den
              fjerner og hvor mye tid den tar bort — ikke hvordan den virker
              under panseret.
            </p>
          </div>
          {/* Summen er poenget med hele seksjonen, så den står stort. */}
          <div className="shrink-0 rounded-flate bg-[color:var(--surface-accent-soft)] px-5 py-4">
            <p className="font-sans text-[2rem] leading-none font-semibold text-aksent-tekst">
              ~14 t
            </p>
            <p className="mt-1 text-[0.8125rem] text-blekk-dempet">
              spart per produsent i måneden
            </p>
          </div>
        </div>

        <ul className="mt-10 flex flex-col">
          {OPPSKRIFTER.map((o) => (
            <li key={o.tittel}>
              <Link
                href="/utkast/oppskrift"
                className="group grid gap-x-8 gap-y-3 border-t border-kant py-6 transition-colors hover:bg-dempet lg:grid-cols-[minmax(0,1fr)_11rem_7rem] motion-reduce:transition-none"
              >
                <div>
                  <h2 className="text-[1.125rem] font-medium text-pretty text-blekk group-hover:text-aksent-tekst">
                    {o.tittel}
                  </h2>
                  <p className="mt-1.5 max-w-[64ch] text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
                    {o.beskrivelse}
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
                      o.niva === "Kjører selv"
                        ? "text-aksent-tekst"
                        : "text-blekk-dempet"
                    }`}
                  >
                    {o.niva}
                  </span>
                </div>

                <p className="self-center font-sans text-[1.25rem] font-semibold text-blekk tabular-nums lg:text-right">
                  {o.tid}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-8 border-t border-kant pt-4 text-[0.8125rem] leading-relaxed text-pretty text-blekk-svak">
          «Kjører selv» betyr at du starter den og går fra maskinen. «Du
          starter, maskinen fullfører» betyr at et menneske må ta ett valg først
          — en handling spilt inn, en look valgt.
        </p>
      </div>
    </Container>
  );
}
