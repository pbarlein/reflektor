import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";
import { Medieflate } from "@/components/Medieflate";
import { BOLKER, type Bolk } from "@/content/kategorier";
import { kategorierMedInnhold } from "@/content/rubrikker";
import { lesetid } from "@/lib/lesetid";
import { krevBruker } from "@/lib/tilgang";

export const metadata: Metadata = { title: "Oppslag" };

const BOLKER_I_ORDEN: Bolk[] = ["handverk", "kunde", "oss"];

/**
 * Oppslagene: de femti tekstene om faget.
 *
 * ── ET OPPSLAGSVERK, IKKE ET PENSUM ───────────────────────────────────────
 *
 * Ingen lesestatus, ingen teller, ingen «start her». Siden ble flyttet hit
 * fra forsiden 12.12.2026 nettopp fordi den ikke er det man kommer for —
 * den er det man slår opp i når noe stopper.
 *
 * Formen er den samme som forsiden hadde: én rad per kategori, rutene til
 * høyre. Se historikken i `Oversikt` for hvorfor det ble rader og ikke
 * kolonner — kort sagt at et rutenett med to elementer i hver kolonne kan
 * leses begge veier.
 */
export default async function Oppslag() {
  await krevBruker();
  const grupper = kategorierMedInnhold();
  const alle = grupper.flatMap((g) => g.rubrikker);
  const utkast = alle.filter((r) => !r.godkjent).length;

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
            Oppslag
          </h1>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-pretty text-blekk-dempet">
            {alle.length} tekster om faget. Til å slå opp i når noe stopper —
            ikke til å lese gjennom.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-10 sm:gap-12">
          {BOLKER_I_ORDEN.map((bolk) => {
            const iBolk = grupper.filter((g) => g.kategori.bolk === bolk);
            if (!iBolk.length) return null;
            const b = BOLKER[bolk];

            return (
              <div key={bolk}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <h2 className="font-sans text-[0.75rem] font-semibold tracking-[0.12em] text-blekk uppercase">
                    {b.navn}
                  </h2>
                  <p className="text-[0.875rem] text-blekk-dempet">
                    {b.ingress}
                  </p>
                </div>

                <ol className="mt-4">
                  {iBolk.map(({ kategori, rubrikker }) => (
                    <li
                      key={kategori.id}
                      className="grid gap-x-8 gap-y-3 border-t border-kant py-5 lg:grid-cols-[12rem_auto]"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-2.5 lg:block">
                        {kategori.nr && (
                          <span
                            aria-hidden
                            className="display text-[1.25rem] text-blekk-svak tabular-nums lg:block"
                          >
                            {String(kategori.nr).padStart(2, "0")}
                          </span>
                        )}
                        <h3 className="text-[1rem] font-medium text-balance text-blekk lg:mt-0.5">
                          {kategori.navn}
                        </h3>
                      </div>

                      <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-[repeat(3,18rem)]">
                        {rubrikker.map((r, i) => (
                          <li key={r.slug}>
                            <Link
                              href={`/rubrikk/${r.slug}`}
                              className="group block rounded-flate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aksent"
                            >
                              <div className="relative aspect-[16/10] overflow-hidden rounded-flate bg-dempet">
                                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none">
                                  <Medieflate
                                    medie={r.medie}
                                    prioritert={kategori.nr === 1 && i < 2}
                                  />
                                </div>
                              </div>
                              <p className="mt-1.5 text-[0.875rem] leading-snug text-pretty text-blekk transition-colors group-hover:text-aksent-tekst motion-reduce:transition-none">
                                {r.tittel}
                                {!r.godkjent && (
                                  <span className="sr-only">
                                    {" "}
                                    (fagutkast, ikke kvalitetssikret)
                                  </span>
                                )}
                              </p>
                              <p className="mt-0.5 font-sans text-[0.6875rem] text-blekk-svak tabular-nums">
                                {lesetid(r)} min
                              </p>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>

        {utkast > 0 && (
          <p className="mt-10 border-t border-kant-regel pt-3 text-[0.8125rem] text-blekk-svak">
            {utkast} av {alle.length} er fagutkast som ikke er kvalitetssikret
            ennå. Det står på hver enkelt rubrikk.
          </p>
        )}
      </div>
    </Container>
  );
}
