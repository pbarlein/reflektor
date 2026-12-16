import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { Godkjentbanner } from "@/components/Godkjenning";
import { Innhold, Kildeliste } from "@/components/Innhold";
import { Lesesporing } from "@/components/Lesesporing";
import { Merkelapp } from "@/components/Merkelapp";
import { Oppsummering } from "@/components/Oppsummering";
import { Rubrikkort } from "@/components/Rubrikkort";
import { finnKategori } from "@/content/kategorier";
import {
  RUBRIKKER,
  finnRubrikk,
  rubrikkerIKategori,
} from "@/content/rubrikker";
import { fasenTil } from "@/lib/fase";
import { lesetilstander } from "@/lib/lesing";
import { lestAvBrukeren } from "@/lib/lesing-server";
import { krevBruker } from "@/lib/tilgang";
import { lesetid } from "@/lib/lesetid";

type Props = { params: Promise<{ slug: string }> };

/**
 * Rutene er kjente ved bygg. Sidene rendres fortsatt per forespørsel —
 * `krevBruker()` leser cookies, som er en request-time-API og slår av
 * prerendering. Det er riktig: en forhåndsrendret intern side er en side
 * som kan serveres uten at noen har logget inn.
 *
 * Verdien ligger i at en feilstavet slug fanges ved bygg i stedet for som
 * en 404 i bruk.
 */
export async function generateStaticParams() {
  return RUBRIKKER.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const rubrikk = finnRubrikk(slug);
  if (!rubrikk) return { title: "Ikke funnet" };
  return { title: rubrikk.tittel, description: rubrikk.sammendrag };
}

export default async function Rubrikkside({ params }: Props) {
  await krevBruker();

  const { slug } = await params;
  const rubrikk = finnRubrikk(slug);
  if (!rubrikk) notFound();

  const lest = await lestAvBrukeren();
  const kategori = finnKategori(rubrikk.kategori);
  const fase = fasenTil(rubrikk.kategori);
  const beslektede = rubrikkerIKategori(rubrikk.kategori)
    .filter((r) => r.slug !== rubrikk.slug)
    .slice(0, 4);

  /*
   * Kortene nederst skal vise samme lesestatus som på forsiden. Regnes mot
   * HELE samlingen, ikke mot de fire — NY-grensa er en egenskap ved huben,
   * ikke ved den enkelte raden.
   */
  const tilstander = lesetilstander(RUBRIKKER, lest, new Date());

  const dato = new Date(rubrikk.oppdatert).toLocaleDateString("nb-NO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Container>
      {/* Se .lesestripe i globals.css. Ren CSS, ingen rullelytter. */}
      <div aria-hidden className="lesestripe" />
      <div className="py-8 sm:py-10">
        {/*
          TILBAKELENKE OG IKKE BRØDSMULER. Hierarkiet er to nivåer dypt. En
          brødsmulesti for to nivåer er en komponent som sier «denne siden
          er komplisert» om en side som ikke er det.

          ── LENKEN HOLDT IKKE DET DEN LOVTE (rettet 16.12.2026) ────────────

          Den sa «Alle rubrikker» og gikk til «/», altså forsiden. Forsiden
          er fasene — den er ikke alle oppslagene. Lista ligger på /oppslag.

          To feil i én lenke, og begge er av den typen Nielsen Norman kaller
          brutt informasjonslukt: en etikett som lover noe den ikke leverer,
          koster tillit hos den som trykket. Og «rubrikk» var husets interne
          ord. Alt annet på siden — katalogen, fasesidene, søket — sier
          «oppslag». Ett sted som sier noe annet, er ett sted leseren må
          regne ut at det betyr det samme.
        */}
        <Link
          href="/oppslag"
          className="inline-flex items-center gap-2 rounded-interaktiv text-[0.9375rem] text-blekk-dempet transition-colors hover:text-blekk motion-reduce:transition-none"
        >
          <span aria-hidden>←</span> Alle oppslag
        </Link>

        {/*
          TO SPALTER FRA lg: teksten til venstre, oppsummeringen klistret til
          høyre. Oppsummeringen er et navigasjonsverktøy — den er mest verdt
          mens man leser, ikke bare før man begynner.

          Under lg ligger den over teksten, der den leses én gang og blir
          liggende. Det er riktig der: en klistret boks på en telefon spiser
          en tredjedel av skjermen.
        */}
        {/*
          TRE GRIDBARN, IKKE TO SPALTER MED HVER SIN STABEL.

          Første versjon rendret oppsummeringen to ganger — én `lg:hidden`
          for telefon og én `hidden lg:block` for desktop. Det ga TO
          <nav>-landemerker med samme navn i DOM-en, og to sett lenker til
          de samme ankrene. En skjermleser annonserte navigasjonen to
          ganger, og et automatisk klikk traff den skjulte først.

          Nå finnes den én gang. På telefon faller den naturlig mellom
          bildet og teksten, fordi det er der den står i DOM-en. Fra lg
          flyttes den til høyre spalte med `lg:col-start-2` og blir
          klistret. Ingen duplisering, og rekkefølgen for hjelpemidler er
          den samme som den visuelle.
        */}
        <article className="mt-7 lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-10">
          <header className="min-w-0 lg:col-start-1">
            {/*
              ── FASEN STÅR IKKE HER, OG DET ER PRØVD ───────────────────────

              Fasen ble lagt inn i denne linjen 16.12.2026 som
              «02 Planleggingsfasen / Planlegging». Den ble tatt ut igjen i
              samme runde, så snart linjen ble sett på i nettleseren.

              Kategorinavnene ER fasenavnene med «-fasen» bak: tre av åtte
              kategorier ga «Planleggingsfasen / Planlegging»,
              «Opptaksfasen / Opptak», «Publiseringsfasen / Publisering».
              To nesten like ord med en skråstrek mellom leses ikke som en
              sti. Det leses som en feil.

              Behovet var ekte — den som kommer fra søket har ingen fase å
              huske, og sto uten vei inn til den. Det er løst der det gjør
              mest nytte uansett: nederst, etter teksten, der spørsmålet
              ikke er «hvor er jeg» men «hvor går jeg nå».
            */}
            <Merkelapp
              familie="tekst"
              tone="dempet"
              className="flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              {kategori.nr ? (
                <span aria-hidden className="tabular-nums text-aksent-tekst">
                  {String(kategori.nr).padStart(2, "0")}
                </span>
              ) : (
                <span aria-hidden className="size-1.5 rounded-full bg-aksent" />
              )}
              {kategori.navn}
            </Merkelapp>

            <h1 className="display mt-4 text-[2.25rem] leading-[1.02] tracking-[-0.03em] text-pretty text-blekk sm:text-[3rem]">
              {rubrikk.tittel}
            </h1>

            <p className="mt-4 max-w-[46rem] text-[1.125rem] leading-relaxed text-pretty text-blekk-dempet">
              {rubrikk.sammendrag}
            </p>

            {/*
              `<time>` med maskinlesbar `dateTime`. Datoen vises på norsk;
              attributtet er ISO, så den er entydig for det som leser
              markeringen i stedet for pikslene.
            */}
            <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem] text-blekk-svak">
              <time dateTime={rubrikk.oppdatert}>Oppdatert {dato}</time>
              <span aria-hidden>·</span>
              <span>{lesetid(rubrikk)} min</span>
              <span aria-hidden>·</span>
              <span>Eier: {rubrikk.ansvarlig}</span>
            </p>

            {/*
              INGEN TOPPBILDE HER. Det sto en 21:9-flate på dette stedet.
              Den er fjernet, av to grunner som begge er målbare:

              1. DEN VAR USKARP, og måtte være det. Kildene i /medier er
                 stående reels på 540 × 960. En 21:9-flate i full
                 spaltebredde er rundt 1200 px bred. 540 piksler strukket
                 til 1200 er uskarpt uansett hvor god originalen er.

              2. DEN DYTTET TEKSTEN NED. Rubrikkene er oppslagsverk. Den
                 som åpner «De første tre sekundene» skal lese, ikke se på
                 et bilde som illustrerer at vi lager film.

              Media hører fortsatt hjemme på KORTENE. Der er flaten liten
              nok til at 540 px holder, og der gjør bildene jobben sin: de
              viser hva vi leverer. Inne i en fagartikkel gjør de det ikke.

              `rubrikk.medie` brukes derfor fortsatt — bare av Rubrikkort.
            */}
          </header>

          <div className="mt-8 lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:mt-0">
            <Oppsummering punkter={rubrikk.oppsummering} />
          </div>

          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <div className="mt-8">
              <Godkjentbanner rubrikk={rubrikk} />
            </div>

            <div className="mt-10">
              <Innhold blokker={rubrikk.innhold} />
            </div>

            {rubrikk.kilder && rubrikk.kilder.length > 0 && (
              <Kildeliste kilder={rubrikk.kilder} />
            )}

            {/*
              LESESPORINGEN STÅR NEDERST I TEKSTEN, ikke som et flytende
              element. Den er både merket og målepunktet: at den er synlig,
              ER beviset på at leseren kom til bunnen.
            */}
            <Lesesporing nr={rubrikk.nr} alleredeLest={lest.has(rubrikk.nr)} />
          </div>
        </article>

        {/*
          ── VEIEN VIDERE ───────────────────────────────────────────────────

          Lagt til 16.12.2026. Her sluttet siden med beslektede kort, eller
          med ingenting hvis kategorien bare hadde ett oppslag. Den som kom
          fra søket — og det er den vanligste veien hit, fordi søket går på
          tvers av alt — hadde da bare toppfeltet og nettleserens tilbakepil.

          Fasen er det riktige neste steget, ikke forsiden: har du lest om
          shotlisten, er det resten av planleggingen du trenger, ikke hele
          huset. Lenken står ETTER teksten, fordi det er der spørsmålet
          oppstår.

          Den står utenfor <article> med vilje. Dette er navigasjon ut av
          teksten, ikke en del av den.
        */}
        {fase && (
          <nav aria-label="Videre" className="mt-14 border-t border-kant pt-6">
            <Link
              href={`/fase/${fase.id}`}
              className="group inline-flex max-w-full flex-wrap items-baseline gap-x-3 gap-y-1 rounded-interaktiv focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aksent"
            >
              <Merkelapp som="span" grad="liten" tone="svak">
                Videre
              </Merkelapp>
              <span className="text-[1.125rem] text-blekk transition-colors group-hover:text-aksent-tekst motion-reduce:transition-none">
                Alt om {fase.navn.toLowerCase()} <span aria-hidden>&rarr;</span>
              </span>
            </Link>
          </nav>
        )}

        {beslektede.length > 0 && (
          <section
            aria-labelledby="beslektet"
            className="mt-20 border-t border-kant-regel pt-10"
          >
            <Merkelapp som="h2" id="beslektet" familie="tekst" tone="dempet">
              Mer fra {kategori.navn.toLowerCase()}
            </Merkelapp>
            <div className="mt-6 grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(17rem,1fr))]">
              {beslektede.map((r) => (
                <Rubrikkort
                  key={r.slug}
                  rubrikk={r}
                  tilstand={tilstander.get(r.slug) ?? "ulest"}
                  fyll
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </Container>
  );
}
