import Link from "next/link";

import { Medieflate } from "@/components/Medieflate";
import { KUNDEN } from "@/content/faser";
import { faseinnhold } from "@/lib/fase";

/**
 * Kunden, som forsidens eneste mørke blokk.
 *
 * ── HVORFOR DEN IKKE ER FASE FEM ──────────────────────────────────────────
 *
 * Den sto før som en rad til under de fire, med egen overskrift. Det
 * fungerte, men det måtte forklares med ord: «på tvers av alle fire».
 *
 * Et flatebytte sier det uten å si det. Du ser at samtalen skifter før du
 * har lest overskriften. Og det er riktig innhold å bryte på: målet med
 * hele omleggingen er mer tid til kundekontakt og kreativt arbeid —
 * kundearbeidet er det fasene frigjør tid TIL, ikke et steg mellom opptak
 * og publisering.
 *
 * ── KADENSEN: ÉN GANG PÅ SIDEN ────────────────────────────────────────────
 *
 * Den mørke flaten er bestilt som kapittelskille i overstyringer.css: «én
 * til to ganger på en lang side, aldri annenhver seksjon». Forsiden har
 * den her og ingen andre steder. Legges det til en til, mister begge
 * virkningen.
 *
 * ── FARGENE PÅ BRUN ER MÅLT, IKKE VALGT ───────────────────────────────────
 *
 * Merkevareoransjen #DE4826 gir 3,92 mot #2E1C14 og STRYKER AA. Den lysnede
 * varianten #F0704F gir 5,52 og holder. Derfor `aksent-pa-dyp` og ikke
 * `aksent` på hver eneste oransje flekk her inne.
 *
 * Teksten er bone #F5F0E8, ikke ren hvit. Vi gir fra oss 1,9 av 16
 * kontrastpoeng på det, og får en flate som leser varm i stedet for kald.
 * Se tabellen i overstyringer.css.
 */
export function Kundeblokken() {
  const { maler, prompter, oppskrifter, oppslag } = faseinnhold(KUNDEN);

  const deler = [
    maler.length &&
      `${maler.length} ${maler.length === 1 ? "dokument" : "dokumenter"}`,
    oppskrifter.length && `${oppskrifter.length} oppskrifter`,
    prompter.length &&
      `${prompter.length} ${prompter.length === 1 ? "prompt" : "prompter"}`,
    oppslag.length && `${oppslag.length} oppslag`,
  ].filter(Boolean) as string[];

  return (
    <section
      aria-labelledby="kunden-tittel"
      className="overflow-hidden rounded-flate bg-dyp"
    >
      <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center lg:gap-12 lg:p-12">
        <div>
          <p className="flex items-center gap-2.5 font-sans text-[0.75rem] font-semibold tracking-[0.12em] text-pa-dyp-dempet uppercase">
            <span
              aria-hidden
              className="block size-1.5 rounded-full bg-aksent-pa-dyp"
            />
            På tvers av alle fire
          </p>

          <h2
            id="kunden-tittel"
            className="display mt-4 text-[2rem] leading-[1.05] text-pa-dyp sm:text-[2.5rem]"
          >
            {KUNDEN.navn}
          </h2>

          <p className="mt-3 max-w-[48ch] text-[1.125rem] leading-snug text-pretty text-pa-dyp">
            {KUNDEN.svarer}
          </p>

          <p className="mt-4 max-w-[58ch] text-[1rem] leading-relaxed text-pretty text-pa-dyp-dempet">
            {KUNDEN.hva}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-kant-pa-dyp pt-5">
            <Link
              href={`/fase/${KUNDEN.id}`}
              /*
                KNAPPEN ER LYS PÅ MØRK FLATE, ikke oransje.
                Oransje på brun ville vært husets aksent brukt som flate —
                og `--text-on-accent` (#0D0D0D) er regnet mot beige
                bakgrunn, ikke mot brun. En bone knapp med mørk tekst er
                både tryggere og mer lik salgssidens egen bruk på mørkt.
              */
              className="rounded-interaktiv bg-pa-dyp px-5 py-2.5 font-sans text-[0.9375rem] font-medium text-dyp transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aksent-pa-dyp motion-reduce:transition-none"
            >
              Åpne Kunden
            </Link>
            <p className="font-sans text-[0.8125rem] text-pa-dyp-dempet">
              {deler.join(" · ")}
            </p>
          </div>
        </div>

        {/*
          BILDET.

          `relative` og fast format fordi Medieflate bruker `fill`. Se
          Klipp.tsx: et <video> uten ramme med egen høyde tar sin egen.

          Ingen hvit kant eller ramme rundt. På den mørke flaten gjør
          bildet jobben selv — en ramme ville lagt et element til i en
          blokk som allerede er et brudd.

          FORMATET FØLGER KILDEN. stallen-1600 er 1600×1067, altså 3:2
          liggende, og motivet er et lag mennesker på rekke. Et stående
          4:5-utsnitt — som var det første valget her — kutter folk på
          begge sider. 4:3 beskjærer så vidt, og laget blir stående helt.
        */}
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-interaktiv bg-kant-pa-dyp lg:aspect-[4/3] lg:rounded-flate">
          <Medieflate
            medie={KUNDEN.medie}
            sizes="(min-width: 1024px) 22rem, 92vw"
          />
        </div>
      </div>
    </section>
  );
}
