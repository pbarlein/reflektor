import Link from "next/link";

import { Container } from "@/components/Container";
import { Merkelapp } from "@/components/Merkelapp";

/**
 * 404.
 *
 * ── TEKSTEN VAR FOR SMAL (rettet 16.12.2026) ──────────────────────────────
 *
 * Her sto «Denne rubrikken finnes ikke». Men denne siden fanger ALLE
 * ukjente adresser: /fase/noe-rart, /dokument/feilstavet, /prompter/x.
 * Den som klikket en gammel lenke til et dokument, fikk beskjed om at en
 * rubrikk ikke finnes — og måtte selv regne ut at det var samme sak.
 *
 * «Rubrikk» var dessuten husets interne ord for det siden ellers kaller
 * oppslag. Se tilbakelenken på rubrikksiden, som hadde samme feil.
 *
 * ── TO UTGANGER, IKKE ÉN ──────────────────────────────────────────────────
 *
 * Det sto bare «Til forsiden». Men den som lander her, lette etter noe
 * BESTEMT. Forsiden er fasene; den som vet hva hen lette etter, skal til
 * søket. Begge veier står nå, og den første knappen er den som løser flest
 * tilfeller: søket.
 */
export default function IkkeFunnet() {
  return (
    <Container>
      <div className="py-24 sm:py-32">
        <Merkelapp grad="liten" tone="dempet">
          404
        </Merkelapp>
        <h1 className="display mt-5 text-[2.5rem] leading-[1.02] tracking-[-0.03em] text-blekk sm:text-[3.5rem]">
          Denne siden finnes ikke
        </h1>
        <p className="mt-5 max-w-[42rem] text-[1.0625rem] leading-relaxed text-pretty text-blekk-dempet">
          Lenken kan være gammel, eller adressen kan ha endret seg. Søket går
          gjennom hele brødteksten i alle oppslagene — leter du etter en setning
          du har lest før, er det raskeste veien dit.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-interaktiv bg-aksent px-6 py-3.5 font-medium text-[color:var(--text-on-accent)] transition-colors hover:bg-[color:var(--action-primary-hover)] motion-reduce:transition-none"
          >
            Til forsiden og søket
          </Link>
          <Link
            href="/oppslag"
            className="inline-flex items-center justify-center rounded-interaktiv border border-kant px-6 py-3.5 font-medium text-blekk-dempet transition-colors hover:border-kant-sterk hover:text-blekk motion-reduce:transition-none"
          >
            Alle oppslag
          </Link>
        </div>
      </div>
    </Container>
  );
}
