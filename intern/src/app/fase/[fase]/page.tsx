import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { Fasesti } from "@/components/Fasesti";
import { Medieflate } from "@/components/Medieflate";
import { Merkelapp } from "@/components/Merkelapp";
import { Standarden } from "@/components/Standarden";
import { Promptkort } from "@/components/Promptkort";
import { ALLE_SPOR, FASER, finnFase } from "@/content/faser";
import { NIVANAVN } from "@/content/oppskrifter";
import { standarden } from "@/content/standarder";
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
 * ── TOMTILSTANDEN FIKK ET UTKAST 16.12.2026 ───────────────────────────────
 *
 * Fram til da sa standardens tomtilstand kun hvem som fyller den og når.
 * Begrunnelsen var at en oppdiktet setning om hva standarden SKAL BLI,
 * leses som en beslutning ingen har tatt. Den begrunnelsen står fortsatt.
 *
 * Det som er lagt til, er noe annet: overskriftsforslag med et spørsmål
 * under hvert. De påstår ingenting om hva standarden blir — de sier hva
 * den kunne svare på. Forskjellen bæres av formen: forslagene står i halv
 * styrke, under merkelappen «utkast», og teksten ber uttrykkelig om at de
 * byttes ut. Se src/components/Standarden.tsx.
 *
 * Grunnen til at de kom: et blankt felt med «Magne fyller dette» er en
 * oppgave på størrelse med en kveld. «Hva må være på plass før første
 * tagning?» er fem minutter.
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

  const { maler, prompter, oppskrifter, oppslag } = faseinnhold(f);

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

        {/*
          ── HODET ER TO SPALTER, SOM PÅ FORSIDEN OG PÅ SALGSSIDEN ───────────

          Lagt om 16.12.2026, sammen med resten av bildearbeidet. Hodet var
          ren tekst i full bredde; nå står teksten til venstre og fasens
          eget bilde til høyre, i samme komposisjon som forsidehodet.

          Det er ikke bare pynt. Bildet er det SAMME som står på fasens rad
          på forsiden, og det er hele poenget: man klikker på en rad med et
          bilde, og lander på en side med samme bilde. Da vet man at man kom
          dit man trykket. Et annet bilde her ville brutt den kvitteringen.

          `lg:max-w-[22rem]` av samme grunn som på forsiden: containeren er
          88 rem bred, og uten tak blir mediet absurd stort på en 1440-skjerm.
        */}
        {/*
          ── FASESTIEN STÅR FØRST, OG ETIKETTEN ER BORTE ─────────────────────

          Her sto «Fase 2 av 4» som en versaletikett over overskriften.
          Stien sier det samme og mer: hvilke fire det er, hvilken vei man
          går, og den er klikkbar. To ting som sier det samme på samme skjerm
          er støy, og da er det setningen som skal vike for figuren — ikke
          omvendt.

          Den står OVER hodet og ikke under, fordi orientering kommer før
          innhold. På telefon er hodet høyt (bilde pluss tre avsnitt), og en
          sti under det ville ligget under folden på den siden som trenger
          den mest.
        */}
        <Fasesti naavaerende={f} />

        <header className="mt-8 grid gap-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div>
            <h1 className="display text-[clamp(1.875rem,4vw,2.75rem)] tracking-[-0.02em] text-blekk">
              {f.navn}
            </h1>
            <p className="mt-3 max-w-[54ch] text-[1.125rem] leading-snug text-pretty text-blekk">
              {f.svarer}
            </p>
            <p className="mt-3 max-w-[62ch] text-[1rem] leading-relaxed text-pretty text-blekk-dempet">
              {f.hva}
            </p>
          </div>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-flate bg-dempet sm:aspect-[21/9] lg:aspect-[4/3] lg:max-w-[22rem] lg:justify-self-end">
            <Medieflate
              medie={f.medie}
              prioritert
              sizes="(min-width: 1024px) 22rem, 92vw"
            />
          </div>
        </header>

        {/*
          ── STANDARDEN ──────────────────────────────────────────────────────

          Står først fordi det er det siden er til for: hva som er bestemt om
          hvordan vi gjør dette. Tom i alle fem i dag, og seksjonen viser da
          et utkast med overskriftsforslag — se src/components/Standarden.tsx
          for hvorfor forslagene står i halv styrke.
        */}
        <Standarden standard={standarden(f.id)} omraadet={omraadet} />

        {/*
          ── DOKUMENTENE ─────────────────────────────────────────────────────

          `naar` er malens egen tidsregel, skrevet da malen ble laget.
          «Før opptaket starter. Aldri etter.» ER standarden for den
          handlingen, og den trengs ikke skrives en gang til et annet sted.
        */}
        {maler.length > 0 && (
          <section className="mt-12">
            <Merkelapp som="h2">
              {maler.length === 1
                ? "Dokumentet du lager her"
                : "Dokumentene du lager her"}
            </Merkelapp>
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
          <Merkelapp som="h2">Det maskinen gjør</Merkelapp>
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
            <Merkelapp som="h2">Promptene du bruker her</Merkelapp>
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
            <Merkelapp som="h2">
              {f.nr ? "Oppslag om fasen" : "Oppslag om kundearbeidet"}
            </Merkelapp>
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
