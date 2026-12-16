import Link from "next/link";

import { OPPSKRIFTER } from "@/content/oppskrifter";
import { PROMPTER } from "@/content/prompter";
import { RUBRIKKER } from "@/content/rubrikker";

/**
 * Katalogene: de tre samlede listene, nederst på forsiden.
 *
 * ── HVORFOR DE ER NEDTONET ────────────────────────────────────────────────
 *
 * Alt som står her, står også under en fase — det er samme innhold sortert
 * på en annen måte. Katalogen er for den som vet hva hen leter etter og
 * vil se hele listen; fasene er for den som står i et arbeid.
 *
 * Den første er den vanligste, og derfor er det fasene som er store og
 * katalogene som er en rad med tre lenker.
 *
 * ── «LAG DOKUMENT» STÅR IKKE HER ──────────────────────────────────────────
 *
 * Den står i toppfeltet, på hver eneste side. En inngang til generatoren
 * her i tillegg ville vært en fjerde variant av samme knapp.
 *
 * ── EN TOM KATALOG SIER AT DEN ER TOM ─────────────────────────────────────
 *
 * Oppskriftene er null i dag. Lenken står likevel, men med «ingen ennå» i
 * stedet for et tall. Å skjule den ville skjult at automatiseringen ikke
 * har begynt, og det er det viktigste hullet som finnes på siden.
 */
export function Katalogene() {
  const utkast = PROMPTER.filter((p) => !p.godkjent).length;

  const KATALOGER = [
    {
      navn: "Oppslag",
      sti: "/oppslag",
      tall: `${RUBRIKKER.length} tekster`,
      om: "Faget, til å slå opp i når noe stopper.",
    },
    {
      navn: "Prompter",
      sti: "/prompter",
      tall: `${PROMPTER.length} stk.${utkast === PROMPTER.length ? " — alle utkast" : ""}`,
      om: "Kopier, bytt ut klammene, lim inn i Claude.",
    },
    {
      navn: "Oppskrifter",
      sti: "/oppskrifter",
      tall:
        OPPSKRIFTER.length > 0 ? `${OPPSKRIFTER.length} stk.` : "Ingen ennå",
      om: "Det maskinen gjør i stedet for deg.",
    },
  ];

  return (
    <section>
      <h2 className="font-sans text-[0.75rem] font-semibold tracking-[0.12em] text-blekk uppercase">
        Hele listene
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {KATALOGER.map((k) => (
          <li key={k.navn}>
            <Link
              href={k.sti}
              className="group flex h-full flex-col rounded-flate border border-kant px-5 py-4 transition-colors hover:border-kant-sterk hover:bg-kort focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aksent motion-reduce:transition-none"
            >
              <span className="text-[1rem] font-medium text-blekk group-hover:text-aksent-tekst">
                {k.navn}
              </span>
              <span className="mt-0.5 flex-1 text-[0.875rem] leading-snug text-pretty text-blekk-dempet">
                {k.om}
              </span>
              <span className="mt-3 font-sans text-[0.75rem] text-blekk-svak">
                {k.tall}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
