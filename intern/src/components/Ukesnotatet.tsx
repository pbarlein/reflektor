import Link from "next/link";

import { UKESNOTAT } from "@/content/ukesnotat";
import { norskDato } from "@/lib/datoformat";

/**
 * Magnes ukesnotat, øverst på forsiden.
 *
 * Se `src/content/ukesnotat.ts` for hvorfor det står først og hvorfor det
 * er ÉN ting.
 *
 * ── TOMTILSTANDEN ER EN EKTE TILSTAND ─────────────────────────────────────
 *
 * Er det ingen notat, står det at det ikke er noe — det vises ikke et
 * gammelt. Et notat fra forrige måned som later som det er denne ukas, er
 * verre enn en tom plass: det lærer folk at datoen ikke betyr noe.
 */
export function Ukesnotatet() {
  if (!UKESNOTAT) {
    return (
      <section className="rounded-flate border border-dashed border-kant px-6 py-7 sm:px-8">
        <p className="font-sans text-[0.6875rem] font-semibold tracking-[0.12em] text-blekk-svak uppercase">
          Denne uka
        </p>
        <p className="mt-2.5 max-w-[62ch] text-[1rem] leading-relaxed text-pretty text-blekk-dempet">
          Ingen notat ennå. Her står én ting fra mandagsgjennomgangen — en ny
          oppskrift, en prompt som virket, noe som gikk galt.
        </p>
      </section>
    );
  }

  const n = UKESNOTAT;

  return (
    <section className="overflow-hidden rounded-flate bg-[color:var(--surface-inverse)]">
      <div className="grid gap-6 px-6 py-7 sm:px-9 sm:py-9 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-10">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span
              aria-hidden
              className="flex size-6 items-center justify-center rounded-full bg-aksent font-sans text-[0.625rem] font-bold text-white"
            >
              {n.fra.slice(0, 1)}
            </span>
            <span className="font-sans text-[0.6875rem] font-semibold tracking-[0.12em] text-[#B8AFA8] uppercase">
              Denne uka fra {n.fra} · {norskDato(n.dato)}
            </span>
          </div>

          <h2 className="display mt-4 max-w-[24ch] text-[clamp(1.5rem,3.2vw,2.125rem)] leading-[1.15] tracking-[-0.02em] text-white">
            {n.tittel}
          </h2>
          <p className="mt-3 max-w-[58ch] text-[1rem] leading-relaxed text-pretty text-[#C4BBB4]">
            {n.tekst}
          </p>

          {n.lenke && (
            <Link
              href={n.lenke.sti}
              className="mt-5 inline-flex items-center gap-2 rounded-interaktiv bg-aksent px-4 py-2.5 font-sans text-[0.875rem] font-medium text-[color:var(--text-on-accent)] transition-colors hover:bg-[color:var(--action-primary-hover)] motion-reduce:transition-none"
            >
              {n.lenke.tekst} <span aria-hidden>→</span>
            </Link>
          )}
        </div>

        {/*
          Tallet gjør notatet til mer enn en beskjed. Står det ikke der, er
          ingenting målt, og da skal spalten ikke finnes — ikke stå tom.
        */}
        {n.tall && (
          <div className="flex flex-col justify-center border-t border-[#3A302B] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className="font-sans text-[2.75rem] leading-none font-semibold text-aksent">
              {n.tall.for} <span aria-hidden>→</span> {n.tall.etter}
            </p>
            <p className="mt-2 text-[0.875rem] leading-snug text-[#C4BBB4]">
              {n.tall.hva}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
