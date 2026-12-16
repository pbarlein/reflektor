import { list } from "@vercel/blob";
import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";
import { krevBruker } from "@/lib/tilgang";

export const metadata: Metadata = { title: "Opprydding" };

/*
 * MIDLERTIDIG SIDE. Slettes sammen med /api/opprydding når mappa er tom.
 * Se route-filen for hvorfor dette ikke kunne gjøres utenfra.
 */
export const dynamic = "force-dynamic";

const PREFIKS = "rapport/";

type Props = { searchParams: Promise<{ slettet?: string }> };

function lesbar(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} kB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function Opprydding({ searchParams }: Props) {
  await krevBruker();
  const { slettet } = await searchParams;

  const { blobs } = await list({ prefix: PREFIKS, limit: 1000 });
  const sum = blobs.reduce((n, b) => n + b.size, 0);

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
            Opprydding
          </h1>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-pretty text-blekk-dempet">
            Rapportsenteret ble slettet fra koden 10. desember. Filene det
            skrev ligger igjen i blob-lageret, under <code>rapport/</code>.
            Denne siden finnes for å fjerne dem, og forsvinner etterpå.
          </p>
        </div>

        {slettet !== undefined && (
          <p className="mt-8 max-w-[46rem] rounded-flate border border-kant bg-kort px-5 py-4 text-[0.9375rem] text-blekk">
            {slettet === "0"
              ? "Ingenting å slette — mappa var allerede tom."
              : `Slettet ${slettet} ${Number(slettet) === 1 ? "fil" : "filer"}.`}
          </p>
        )}

        <div className="mt-10 max-w-[52rem]">
          <h2 className="text-[0.8125rem] font-medium tracking-[0.08em] text-blekk-dempet uppercase">
            Under <code>rapport/</code>
          </h2>

          {blobs.length === 0 ? (
            <p className="mt-4 rounded-flate border border-dashed border-kant-regel px-5 py-6 text-[0.9375rem] text-blekk-dempet">
              Tom. Da er jobben gjort, og både denne siden og{" "}
              <code>/api/opprydding</code> kan fjernes fra repoet.
            </p>
          ) : (
            <>
              <ul className="mt-4 divide-y divide-kant rounded-flate border border-kant bg-kort">
                {blobs.map((b) => (
                  <li
                    key={b.pathname}
                    className="flex items-baseline justify-between gap-4 px-5 py-3"
                  >
                    <span className="min-w-0 truncate font-mono text-[0.875rem] text-blekk">
                      {b.pathname}
                    </span>
                    <span className="shrink-0 text-[0.8125rem] tabular-nums text-blekk-svak">
                      {lesbar(b.size)}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-3 text-[0.875rem] text-blekk-dempet">
                {blobs.length}{" "}
                {blobs.length === 1 ? "fil" : "filer"}, {lesbar(sum)} til
                sammen. <strong className="font-medium text-blekk">
                  Sletting kan ikke angres.
                </strong>{" "}
                <code>lesing/</code>, <code>kunde/</code> og{" "}
                <code>laerdom/</code> i samme lager røres ikke.
              </p>

              <form action="/api/opprydding" method="post" className="mt-6">
                <button
                  type="submit"
                  className="rounded-interaktiv border border-kant-sterk bg-dempet px-5 py-2.5 text-[0.9375rem] font-medium text-blekk transition-colors hover:bg-kort motion-reduce:transition-none"
                >
                  Slett {blobs.length} {blobs.length === 1 ? "fil" : "filer"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </Container>
  );
}
