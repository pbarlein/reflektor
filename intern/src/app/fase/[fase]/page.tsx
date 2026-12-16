import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { Promptkort } from "@/components/Promptkort";
import { ALLE_SPOR, FASER, finnFase } from "@/content/faser";
import { NIVANAVN } from "@/content/oppskrifter";
import { faseinnhold } from "@/lib/fase";
import { lesetid } from "@/lib/lesetid";
import { krevBruker } from "@/lib/tilgang";

type Props = { params: Promise<{ fase: string }> };

/**
 * Én fase — fasiten for den delen av arbeidet.
 *
 * ── HVA SIDEN ER FOR ──────────────────────────────────────────────────────
 *
 * En produsent som står midt i etterarbeidet skal finne alt som gjelder
 * etterarbeidet på ett sted: hva som er bestemt, hvilket dokument som
 * lages her, hvilke prompter som hører til, hva maskinen allerede gjør, og
 * hvilke oppslag som dekker fasen.
 *
 * Rekkefølgen på seksjonene er handling først, lesestoff sist. Den som er
 * her midt i en arbeidsdag, skal ikke rulle forbi fem tekster for å finne
 * knappen.
 *
 * ── TOMME SEKSJONER STÅR, MEN DE LOVER IKKE NOE ───────────────────────────
 *
 * Standarden er tom i dag, og oppskriftene er tomme for alle fasene. Det
 * er fristende å skjule en tom seksjon, men da ser siden ferdig ut og
 * hullene blir usynlige — og hullene ER dagsordenen for månedstimene.
 *
 * Tomtilstanden sier hvem som fyller den og når, og ingenting mer. En
 * oppdiktet setning om hva standarden skal bli, leses som en beslutning
 * ingen har tatt.
 */
export function generateStaticParams() {
  return ALLE_SPOR.map((f) => ({ fase: f.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { fase } = await params;
  const f = finnFase(fase);
  if (!f) return { title: "Ikke funnet" };
  return { title: f.navn, description: f.svarer };
}

export default async function Faseside({ params }: Props) {
  await krevBruker();

  const { fase } = await params;
  const f = finnFase(fase);
  if (!f) notFound();

  const { maler, prompter, oppskrifter, oppslag, tilGjennomgang } =
    faseinnhold(f);

  /*
    FORRIGE OG NESTE GJELDER BARE DE FIRE.

    «Kunden» står på tvers og har ingen plass i rekkefølgen — derfor ingen
    piler der. Å gi den en ville antydet at kundearbeidet kommer etter
    publisering, som er det motsatte av poenget.
  */
  /*
    «KUNDEN» ER IKKE EN FASE, OG DA KAN TEKSTEN IKKE SI «DENNE FASEN».

    Overskriften på siden sier «på tvers av alle fire», og tre setninger
    lenger ned sto det «ingenting er vedtatt for denne fasen ennå». To
    steder på samme skjerm som sier hver sin ting, er verre enn ett sted som
    sier det upresist — og her er det lett å unngå begge deler.
  */
  const omraadet = f.nr ? "denne fasen" : "kundearbeidet";

  const iRekka = FASER.findIndex((x) => x.id === f.id);
  const forrige = iRekka > 0 ? FASER[iRekka - 1] : undefined;
  const neste =
    iRekka >= 0 && iRekka < FASER.length - 1 ? FASER[iRekka + 1] : undefined;

  return (
    <Container>
      <div className="pt-10 pb-20 sm:pt-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-interaktiv text-[0.9375rem] text-blekk-dempet transition-colors hover:text-blekk motion-reduce:transition-none"
        >
          <span aria-hidden>←</span> Tilbake
        </Link>

        <header className="mt-7 max-w-[52rem]">
          <p className="font-sans text-[0.6875rem] font-semibold tracking-[0.12em] text-blekk-svak uppercase">
            {f.nr ? `Fase ${f.nr} av ${FASER.length}` : "På tvers av alle fire"}
          </p>
          <h1 className="mt-2 display text-[clamp(1.875rem,4vw,2.75rem)] tracking-[-0.02em] text-blekk">
            {f.navn}
          </h1>
          <p className="mt-3 max-w-[54ch] text-[1.125rem] leading-snug text-pretty text-blekk">
            {f.svarer}
          </p>
          <p className="mt-3 max-w-[62ch] text-[1rem] leading-relaxed text-pretty text-blekk-dempet">
            {f.hva}
          </p>
        </header>

        {/*
          ── STANDARDEN ──────────────────────────────────────────────────────

          Står først fordi det er det siden er til for: hva som er bestemt
          om hvordan vi gjør dette. I dag er den tom i alle fem, og det er
          riktig gjengitt — ingenting er vedtatt ennå.
        */}
        <section className="mt-12">
          <h2 className="font-sans text-[0.75rem] font-semibold tracking-[0.12em] text-blekk uppercase">
            Standarden
          </h2>
          {/*
            BOKSEN GÅR I FULL BREDDE, TEKSTEN GJØR DET IKKE.

            Første utkast satte `max-w` på selve boksen. Da stoppet den
            stiplede rammen midt på siden mens radene over og under gikk helt
            ut, og den loddrette kanten leses som noe som er gått i stykker —
            ikke som en linjelengde. Målet er leselig linjelengde, og det er
            en egenskap ved teksten.
          */}
          <div className="mt-4 rounded-flate border border-dashed border-kant px-5 py-5">
            <p className="max-w-[62ch] text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
              Ingenting er vedtatt for {omraadet} ennå. Magne tar det i
              månedstimene — én time per produsent, der han ser på arbeidet mens
              det gjøres. Det som blir bestemt, havner her med dato og eier.
            </p>
          </div>
        </section>

        {/*
          ── DOKUMENTENE ─────────────────────────────────────────────────────

          `naar` er malens egen tidsregel, skrevet da malen ble laget.
          «Før opptaket starter. Aldri etter.» ER standarden for den
          handlingen, og den trengs ikke skrives en gang til et annet sted.
        */}
        {maler.length > 0 && (
          <section className="mt-12">
            <h2 className="font-sans text-[0.75rem] font-semibold tracking-[0.12em] text-blekk uppercase">
              {maler.length === 1
                ? "Dokumentet du lager her"
                : "Dokumentene du lager her"}
            </h2>
            <ul className="mt-4">
              {maler.map((m) => (
                <li key={m.slug} className="border-t border-kant">
                  <Link
                    href={`/dokument/${m.slug}`}
                    className="group grid gap-x-8 gap-y-2 py-5 transition-colors hover:bg-dempet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aksent lg:grid-cols-[minmax(0,1fr)_18rem]"
                  >
                    <div>
                      <h3 className="text-[1.125rem] font-medium text-blekk group-hover:text-aksent-tekst">
                        {m.navn}
                      </h3>
                      <p className="mt-1 max-w-[62ch] text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
                        {m.kort}
                      </p>
                    </div>
                    <p className="self-center font-sans text-[0.8125rem] leading-relaxed text-pretty text-blekk-svak">
                      {m.naar}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/*
          ── OPPSKRIFTENE ────────────────────────────────────────────────────

          Tom i dag for alle fem. Seksjonen står likevel: det er her
          automatiseringen skal havne, og en fase uten den ville sett ut som
          en fase der ingenting kan automatiseres.
        */}
        <section className="mt-12">
          <h2 className="font-sans text-[0.75rem] font-semibold tracking-[0.12em] text-blekk uppercase">
            Det maskinen gjør
          </h2>
          {oppskrifter.length === 0 ? (
            <div className="mt-4 rounded-flate border border-dashed border-kant px-5 py-5">
              <p className="max-w-[62ch] text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
                Ingen oppskrift bygget for {omraadet} ennå. Stopper noe her hver
                eneste uke, er det den neste som skal bygges — si fra i
                mandagsgjennomgangen.
              </p>
            </div>
          ) : (
            <ul className="mt-4">
              {oppskrifter.map((o) => (
                <li
                  key={o.slug}
                  className="grid gap-x-8 gap-y-2 border-t border-kant py-5 lg:grid-cols-[minmax(0,1fr)_14rem]"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-[1.125rem] font-medium text-blekk">
                        {o.tittel}
                      </h3>
                      <span className="font-sans text-[0.75rem] text-blekk-svak">
                        {o.verktoy}
                      </span>
                    </div>
                    <p className="mt-1 max-w-[62ch] text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
                      {o.kort}
                    </p>
                  </div>
                  <div className="self-center font-sans text-[0.8125rem] leading-relaxed">
                    <p className="text-aksent-tekst">{NIVANAVN[o.niva]}</p>
                    <p className="mt-0.5 text-blekk-svak">{o.fjerner}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {prompter.length > 0 && (
          <section className="mt-12">
            <h2 className="font-sans text-[0.75rem] font-semibold tracking-[0.12em] text-blekk uppercase">
              Promptene du bruker her
            </h2>
            <ul className="mt-4 flex flex-col gap-5">
              {prompter.map((p) => (
                <Promptkort key={p.slug} prompt={p} />
              ))}
            </ul>
          </section>
        )}

        {/*
          ── OPPSLAGENE ──────────────────────────────────────────────────────

          Sist, og som en liste og ikke som kort med bilde. Bildene hører
          hjemme på /oppslag, der man BLAR. Her er man på jakt etter én ting,
          og da er titler raskere enn miniatyrer.
        */}
        {oppslag.length > 0 && (
          <section className="mt-12">
            <h2 className="font-sans text-[0.75rem] font-semibold tracking-[0.12em] text-blekk uppercase">
              {f.nr ? "Oppslag om fasen" : "Oppslag om kundearbeidet"}
            </h2>
            <ul className="mt-4">
              {oppslag.map((r) => (
                <li key={r.slug} className="border-t border-kant">
                  <Link
                    href={`/rubrikk/${r.slug}`}
                    className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 transition-colors hover:bg-dempet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aksent"
                  >
                    <span className="max-w-[62ch] text-[1rem] leading-snug text-pretty text-blekk group-hover:text-aksent-tekst">
                      {r.tittel}
                      {!r.godkjent && (
                        <span className="sr-only">
                          {" "}
                          (fagutkast, ikke kvalitetssikret)
                        </span>
                      )}
                    </span>
                    <span className="font-sans text-[0.75rem] text-blekk-svak tabular-nums">
                      {lesetid(r)} min
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {tilGjennomgang > 0 && (
              /*
                Køen er Magnes, ikke en feil. En produsent som ser to tekster
                på en fase skal vite at det finnes flere som venter på noen —
                ikke tro at faget er tynt dekket.
              */
              <p className="mt-4 border-t border-kant-regel pt-3 text-[0.8125rem] leading-relaxed text-pretty text-blekk-svak">
                {tilGjennomgang}{" "}
                {tilGjennomgang === 1 ? "tekst til" : "tekster til"} om{" "}
                {omraadet} er skrevet, men ikke godkjent. De ligger til
                gjennomgang.
              </p>
            )}
          </section>
        )}

        {(forrige || neste) && (
          <nav
            aria-label="Fasene"
            className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-kant pt-5"
          >
            {forrige ? (
              <Link
                href={`/fase/${forrige.id}`}
                className="rounded-interaktiv text-[0.9375rem] text-blekk-dempet transition-colors hover:text-blekk motion-reduce:transition-none"
              >
                <span aria-hidden>←</span> {forrige.navn}
              </Link>
            ) : (
              <span />
            )}
            {neste && (
              <Link
                href={`/fase/${neste.id}`}
                className="rounded-interaktiv text-[0.9375rem] text-blekk-dempet transition-colors hover:text-blekk motion-reduce:transition-none"
              >
                {neste.navn} <span aria-hidden>→</span>
              </Link>
            )}
          </nav>
        )}
      </div>
    </Container>
  );
}
