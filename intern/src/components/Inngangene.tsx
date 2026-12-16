import Link from "next/link";

import { OPPSKRIFTER } from "@/content/oppskrifter";
import { PROMPTER } from "@/content/prompter";
import { MALER } from "@/content/maler";

/**
 * De tre inngangene.
 *
 * ── HVER INNGANG SVARER PÅ ET SPØRSMÅL, IKKE PÅ ET NAVN ───────────────────
 *
 * «Oppskrifter» alene sier ingenting til den som er ny. «Hvordan slipper
 * jeg å gjøre dette manuelt?» sier hva man finner bak den. Navnet er
 * overskriften; spørsmålet er det som gjør at folk klikker riktig.
 *
 * ── TALLENE KOMMER FRA INNHOLDET, IKKE FRA EN KONSTANT ────────────────────
 *
 * «7 oppskrifter» ville vært en løgn i det øyeblikket noen la til den
 * åttende. De telles her, hver gang.
 */
export function Inngangene() {
  const INNGANGER = [
    {
      tittel: "Oppskrifter",
      sti: "/oppskrifter",
      svarer: "Hvordan slipper jeg å gjøre dette manuelt?",
      merke: "M",
      antall:
        OPPSKRIFTER.length === 1
          ? "1 oppskrift"
          : `${OPPSKRIFTER.length} oppskrifter`,
      /*
        Høyrekolonnen sier hva du gjør med inngangen, som på de to andre.
        Her sto «~14 t/mnd spart» til 16.12.2026 — se oppskrifter.ts for
        hvorfor tidstallet er borte.
      */
      hoyre: OPPSKRIFTER.length > 0 ? "Kjører for deg" : "Ingen bygget ennå",
    },
    {
      tittel: "Prompter",
      sti: "/prompter",
      svarer: "Hva skriver jeg til Claude?",
      merke: "C",
      antall: `${PROMPTER.length} prompter`,
      hoyre: "Kopier og lim inn",
    },
    {
      tittel: "Maler",
      sti: "/dokument",
      svarer: "Jeg trenger et dokument til kunden",
      merke: "D",
      antall: `${MALER.length} maler`,
      hoyre: "Fylles ut automatisk",
    },
  ];

  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {INNGANGER.map((i) => (
        <li key={i.tittel}>
          <Link
            href={i.sti}
            className="group flex h-full flex-col rounded-flate border border-kant bg-kort p-6 transition-colors hover:border-kant-sterk focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aksent motion-reduce:transition-none"
          >
            <span
              aria-hidden
              className="flex size-9 items-center justify-center rounded-interaktiv bg-[color:var(--surface-accent-soft)] font-sans text-[0.875rem] font-semibold text-aksent-tekst"
            >
              {i.merke}
            </span>
            <h2 className="mt-4 text-[1.25rem] font-medium text-blekk group-hover:text-aksent-tekst">
              {i.tittel}
            </h2>
            <p className="mt-1.5 flex-1 text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
              {i.svarer}
            </p>
            <p className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 border-t border-kant pt-3 font-sans text-[0.75rem] text-blekk-svak">
              <span>{i.antall}</span>
              <span className="text-aksent-tekst">{i.hoyre}</span>
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
