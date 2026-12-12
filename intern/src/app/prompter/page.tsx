import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/Container";
import { Promptkort } from "@/components/Promptkort";
import { PROMPTER } from "@/content/prompter";
import { krevBruker } from "@/lib/tilgang";

export const metadata: Metadata = { title: "Prompter" };

export default async function Prompter() {
  await krevBruker();
  const utkast = PROMPTER.filter((p) => !p.godkjent).length;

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
            Prompter
          </h1>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-pretty text-blekk-dempet">
            Kopier, bytt ut det som står i klammer, lim inn i Claude. Hver
            prompt sier når du bruker den og hva du får ut.
          </p>
        </div>

        <ul className="mt-9 flex flex-col gap-5">
          {PROMPTER.map((p) => (
            <Promptkort key={p.slug} prompt={p} />
          ))}
        </ul>

        {utkast > 0 && (
          /*
            Samme mekanisme som rubrikkene: en prompt som ikke er prøvd på
            ekte arbeid, er et forslag. Den vises, men den er merket.
          */
          <p className="mt-8 border-t border-kant pt-4 text-[0.8125rem] leading-relaxed text-pretty text-blekk-svak">
            {utkast} av {PROMPTER.length} er utkast som ikke er prøvd på ekte
            arbeid ennå. Virker en av dem, si fra til Magne, så mister den
            merket.
          </p>
        )}
      </div>
    </Container>
  );
}
