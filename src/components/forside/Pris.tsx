import { Enkeltklipp } from "@/components/Arbeidsbilder";
import { Merkelapp } from "@/components/Eyebrow";
import { knappeklasser } from "@/components/Knapp";
import { Container } from "@/components/Container";

import { TbdMarkor, hentTekst } from "@/components/Slot";

import { front } from "@/content/sider/front";
import { tilbud } from "@/content/site";
import { SEKSJONSLUFT } from "./rytme";

/**
 * Prisen: ett tilbudskort, og ett ord.
 *
 * BYGGET HELT OM 19.09.2026. Påls bestilling, ordrett: «jeg vil heller at
 * prisseksjonen skal designes helt om, men beholde tallene og videoen.
 * tellene kan stå på en linje. under kan det med stor font stå kontinuitet.
 * som om alle disse faktorene skaper kontinuitet på sosiale medier, hvilket
 * er hovedproblemet vi løser. ikke lag det så fysisk stort på siden. mindre
 * skrolling er bedre.»
 *
 * HVA SOM BLE FORKASTET, OG HVORFOR HAN HAR RETT.
 *
 * Forrige versjon endte med en graf som viste arkivet vokse til «rundt
 * hundre filmer» etter ett år. Pål: «jeg er usikker på om 100 videoer i et
 * arkiv er et godt salgsargument. det høres for mange ut som om man har
 * betalt for for mange videoer.»
 *
 * Det er en skarp observasjon. Stort volum er selgerens argument, ikke
 * kjøperens. Hundre filer i en mappe er en kostnad man har pådratt seg.
 * Det leseren vil ha, er at kontoen ikke står stille — og det er noe helt
 * annet enn å eie mye.
 *
 * GREPET: FAKTORENE ER ET REGNESTYKKE SOM GÅR OPP I ETT ORD.
 *
 * De fire tallene står på én linje. Under dem en strek. Under streken står
 * svaret, og svaret er verken en pris eller et arkiv — det er KONTINUITET.
 * Formen er en sum, men det som summeres er ikke kroner: det er problemet
 * abonnementet faktisk løser.
 *
 * Prisen står under igjen, i én rolig linje. Fortsatt tydelig —
 * prisåpenhet er Reflektors ene dokumenterte posisjonering — men ikke
 * lenger seksjonens største element. Måletallene står i
 * docs/research-arbeidsside.md.
 *
 * ALT I ÉN BLOKK, og det er kompaktheten. Tilbudet, ordet, prisen og hva
 * som inngår lå før i to store deler med luft imellom: 2 508 px på desktop,
 * 3 463 på mobil — en fjerdedel av hele forsiden for én seksjon. Nå er det
 * ett kort. Slik gjør Basecamp og Designjoy det også: pris og innhold i
 * samme blokk, ikke som to kapitler.
 *
 * «DETTE INNGÅR» ER FLYTTET UT 02.10.2026, bestilt av Pål. Avsnittet over
 * står som historikk, men det gjelder ikke lenger for denne fila: de seks
 * punktene, de to merknadene og «inngår ikke»/«vilkår» ligger nå i
 * DetteInngar.tsx, sammen med de tre stegene fra den nedlagte seksjonen
 * «Slik jobber vi».
 *
 * GRUNNEN ER IKKE PLASS, MEN GJENTAKELSE. De tre stegene — vi planlegger,
 * vi filmer én dag, vi klipper og publiserer — er de samme seks punktene
 * fortalt som prosess. De sto som to seksjoner med 575 px mellom seg og sa
 * det samme to ganger. Slått sammen sier de det én gang, i rekkefølge, og
 * seksjonen «Slik jobber vi» finnes ikke lenger.
 *
 * Det dette kortet sitter igjen med er kvalifiseringen: fire tall, ordet,
 * prisen og klippet. Kortet er dermed kort nok til å stå høyt på siden, der
 * det nå gjør — se page.tsx.
 *
 * GLASSFLATEN ER VALGT, ikke arvet. Den er merkevarens egen flate — se
 * .glassflate i globals.css — og gjør to ting her: gir det store ordet noe
 * å gløde mot, og samler seksjonen til én gjenstand i stedet for en stabel.
 */

/**
 * Faktorene som legges sammen. Verdiene leses fra `tilbud`, aldri skrevet
 * inn her — prisen og leveransen står flere steder og skal ikke gli fra
 * hverandre.
 *
 * «52 uker i året» er ikke et nytt løfte: det står i FAQ-svaret om ferier og
 * i prinsippene på /om-oss. Her er det faktoren som gjør de tre andre til
 * noe som varer.
 *
 * MYKE BINDESTREKER (U+00AD) i de to lange ordene. På en 390 px skjerm er
 * spalten 80 px og «produksjonsdag» måler 89. Delepunktene er
 * deterministiske; `hyphens: auto` krever en ordbok nettleseren ikke alltid
 * har, og de er usynlige når ordet får plass.
 */
const FAKTORER = [
  [tilbud.produksjonsdagerPerManed, "pro­duk­sjons­dag", "i måneden"],
  [tilbud.videoerPerManed, "videoer", "hver måned"],
  [tilbud.posterPerUke, "pu­bli­se­rin­ger", "i uken"],
  [52, "uker", "i året"],
] as const;

export function Pris() {
  return (
    /* id="pris" er målet for menypunktet «Pris». Se navigasjon.ts for
       hvorfor det peker hit og ikke på /sosiale-medier-byra. */
    /* LUFTA UNDER ER 80 PX, ikke 96/128 som før. Endret 02.10.2026 sammen
       med flyttingen: under kortet ligger nå bilderutenettet, og det er
       nøyaktig den overgangen — mørkt kort mot bilderutenett — som ble målt
       19.09.2026 og satt til `pb-20` på begge sider. Rutenettet skal lese
       som ett pusterom mellom to kort, og det krever lik luft over og
       under. */
    <section id="pris" className={`scroll-mt-4 ${SEKSJONSLUFT}`}>
      <Container>
        <div className="glassflate rounded-medie px-6 py-10 text-pa-dyp sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <Merkelapp variant="dyp" som="h2">
            {hentTekst(front, "front.price.eyebrow") ?? "Pris"}
          </Merkelapp>

          {/*
            KLIPPET SPENNER HELE TILBUDET, ikke bare båndet under streken.

            Et forsøk la det i raden under sumstreken. Et 9:16-klipp i en
            14 rem spalte er 394 px høyt, mens teksten ved siden av er rundt
            220 — og da sto 175 px tomt midt i kortet. Det er samme feil som
            kostet en runde i forrige versjon av seksjonen.

            Nå setter VENSTRE SPALTE høyden: faktorer, strek, svar og pris
            til sammen. Klippet fyller den med `h-full` og lander av seg
            selv tett opp mot 9:16. Dødplass kan ikke oppstå, uansett hvor
            lang copyen blir.
          */}
          <div className="lg:grid lg:grid-cols-[1fr_15rem] lg:items-stretch lg:gap-14">
            <div>
              {/*
                FAKTORENE PÅ ÉN LINJE. Fire på rad fra sm, to og to under.

                MARKERINGEN ER SNUDD 19.09.2026. Før lå etiketten inne i
                <dd>, og <dt> var en sr-only kopi av den samme etiketten —
                fire ganger fire ord som sto to ganger i DOM-en uten å gjøre
                noe for noen. Skjermleseren leste dem dobbelt, og
                språkmodeller, som leser HTML og ikke piksler, gjorde det
                samme.

                Nå står etiketten i <dt> og tallet i <dd>, som er det
                <dl> faktisk betyr. `flex-col-reverse` gir den visuelle
                rekkefølgen tilbake — tallet øverst, etiketten under — uten
                å røre DOM-rekkefølgen, som er den hjelpemidler leser.
              */}
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7 sm:mt-10 sm:grid-cols-4 sm:gap-x-10">
                {FAKTORER.map(([tall, ord, nar]) => (
                  <div key={ord} className="flex flex-col-reverse">
                    <dt className="mt-2.5 hyphens-auto text-[0.8125rem] leading-snug tracking-[0.02em] text-pa-dyp-dempet sm:text-sm">
                      {ord}
                      <br />
                      {nar}
                    </dt>
                    <dd className="display text-[2.5rem] leading-none tabular-nums sm:text-[3rem] lg:text-[3.5rem]">
                      {tall}
                    </dd>
                  </div>
                ))}
              </dl>

              {/*
                STREKEN ER SUMSTREKEN. Alt over er faktorer, alt under er
                svaret. Vanlig hårstrek og ikke tykkere: en tykk strek ville
                lest som en seksjonsdeler i stedet for et regnetegn.
              */}
              <div className="mt-9 border-t border-[color:var(--kant-pa-dyp)] pt-9 sm:mt-10 sm:pt-10">
                {/*
                  SVARET. Ett ord, satt så stort som flaten tåler.

                  `leading-[0.85]` fordi Instrument Serif har rikelig luft
                  innebygd; i display-grad blir standard linjeavstand til et
                  hull over underteksten.

                  Gradene er valgt så ordet fyller spalten uten å brekke på
                  noen skjerm — målt på 320, 360, 390, 414 og 1440.
                */}
                <p className="display text-[2.75rem] leading-[0.85] tracking-[-0.035em] sm:text-[4.25rem] lg:text-[6.5rem]">
                  Kontinuitet
                </p>
                <p className="mt-3 text-[1.0625rem] text-pretty text-pa-dyp-dempet sm:mt-4 sm:text-xl">
                  i sosiale medier – hver uke, hele året.
                </p>

                {/*
                  PRISEN, i én rolig linje. Fortsatt tydelig: 30 000 står i
                  display-grad, og prisåpenhet er den ene posisjoneringen
                  Reflektor har dokumentert. Men den er ikke lenger
                  seksjonens største element, og det er hele rettelsen.
                */}
                {/*
                  PRISLINJA ER SELV KLIKKFLATEN, lagt til 07.12.2026.
                  «Hva inngår» sto 6,5 skjermer lenger ned på 390 px — den
                  som nettopp har lest prisen, må kunne se hva den dekker
                  uten å rulle dit og tilbake.

                  <details> OG IKKE JAVASCRIPT. Utvideren virker uten
                  hydrering, altså også på den første rendringen og for den
                  som blokkerer skript. Samme begrunnelse som i FAQ-
                  seksjonen, der mønsteret står forklart.

                  HELE LINJA ER DEL AV <summary>, ikke bare lenketeksten.
                  Prisen er det blikket står på, og en liten lenke under
                  den er et mindre treffpunkt enn flaten som allerede har
                  oppmerksomheten.

                  ALT INNE I <summary> ER FRASEINNHOLD — `span`, ikke `p`.
                  Et avsnitt inne i summary er ugyldig markering, og
                  markering:check er ikke stedet å oppdage det.

                  LISTA ER `tilbud.inngarKort`, samme kilde som seksjonen
                  «Dette inngår» lenger ned og som FAQ-svaret om hva
                  abonnementet dekker. Den LANGE `tilbud.inngar` ligger
                  fortsatt i JSON-LD-en og er kanonisk — se site.ts. Ingen
                  ny påstand står her.

                  `data-cta` ER ET MÅLEPUNKT FOR CLARITY, satt opp der av
                  Cowork — samme mønster som `cta-pris` under. Ingen
                  sporing er lagt inn i koden eller i GTM.
                */}
                <details className="group mt-8 border-t border-[color:var(--kant-pa-dyp)] pt-6 sm:mt-10 sm:pt-7">
                  <summary
                    data-cta="pris-inkludert"
                    className="cursor-pointer list-none [&::-webkit-details-marker]:hidden"
                  >
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="display text-[2rem] leading-none tabular-nums sm:text-[2.5rem]">
                        {tilbud.prisPerManed.toLocaleString("nb-NO")}
                      </span>
                      <span className="text-[0.9375rem] tracking-[0.02em] text-pa-dyp-dempet">
                        kr/mnd
                      </span>
                      <span
                        aria-hidden
                        className="px-1 text-pa-dyp-dempet/60 select-none"
                      >
                        ·
                      </span>
                      <span className="text-[1.0625rem] text-pretty">
                        {hentTekst(front, "front.price.h2") ?? (
                          <TbdMarkor id="front.price.h2" />
                        )}
                      </span>
                    </span>

                    <span className="mt-4 flex items-center gap-2.5 text-[0.9375rem] text-pa-dyp-dempet transition-colors group-hover:text-pa-dyp motion-reduce:transition-none">
                      <span className="underline underline-offset-4">
                        Se hva som er inkludert
                      </span>
                      {/*
                        PLUSS SOM BLIR MINUS, samme tegn som i FAQ-
                        seksjonen. To `span` med bakgrunn og ikke et
                        ikonbibliotek: det er to piksler strek, og de
                        trenger ingen fil.
                      */}
                      <span
                        aria-hidden
                        className="relative block size-3 shrink-0"
                      >
                        <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-current" />
                        <span className="absolute top-0 left-1/2 h-3 w-px -translate-x-1/2 bg-current transition-transform duration-200 group-open:scale-y-0 motion-reduce:transition-none" />
                      </span>
                    </span>
                  </summary>

                  <ul className="mt-5 grid gap-2.5 border-t border-[color:var(--kant-pa-dyp)] pt-5">
                    {tilbud.inngarKort.map((punkt) => (
                      <li
                        key={punkt}
                        className="flex gap-3 text-[0.9375rem] leading-relaxed text-pretty text-pa-dyp-dempet"
                      >
                        <span
                          aria-hidden
                          className="mt-2.5 h-px w-3.5 shrink-0 bg-[color:var(--kant-pa-dyp)]"
                        />
                        <span>{punkt}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            </div>

            {/*
              Klippet er beholdt etter bestilling, og står som et loddrett
              anker i høyrespalten gjennom hele tilbudet.

              Under lg ligger det OVER teksten i et bredt, roligere format.
              Der har det ingen høyde å matche, og et stående klipp ville
              dyttet ordet langt ned på skjermen.
            */}
            <Enkeltklipp
              sti="/reels"
              medie={{
                type: "video",
                fil: "egon",
                alt: "Klipp fra Reflektor x Egon: servering og gjester",
              }}
              className="relative order-first mt-8 aspect-[16/9] overflow-hidden rounded-flate bg-[rgba(245,240,232,0.06)] sm:aspect-[21/9] lg:order-none lg:mt-0 lg:aspect-auto lg:h-full"
            />
          </div>

          {/*
            HANDLINGEN UNDER PRISEN, lagt til 28.10.2026 etter at hullet ble
            målt: forsiden er 16,6 skjermer på 390 px, og mellom knappen
            under referansene og skjemaet nederst gikk det 13,2 skjermer
            uten én eneste oppfordring. Prisboksen er det første stedet i
            det hullet, og det sterkeste: leseren har nettopp sett prisen.

            UTENFOR RUTENETTET, ikke inne i venstre spalte. Det er ikke
            smak. Klippet i høyre spalte har `lg:h-full` og henter høyden
            sin fra venstre spalte — det står i kommentaren over. En knapp
            inne i spalten ville strukket klippet forbi 9:16 og gitt
            tilbake nøyaktig den dødplassen som kostet en runde i forrige
            versjon av seksjonen. Her legger den seg under begge spaltene
            og rører ingen høyder.

            `data-cta` OG `id` ER MÅLEPUNKTER FOR CLARITY, satt opp der av
            Cowork — samme mønster som `cta-referanser`. Ingen sporing er
            lagt inn i koden eller i GTM.
          */}
          <div className="mt-9 border-t border-[color:var(--kant-pa-dyp)] pt-8 sm:mt-10">
            <a
              href="#kontakt"
              id="cta-pris"
              data-cta="pris"
              className={knappeklasser("primar", "stor", "w-full sm:w-auto")}
            >
              Få et strategiforslag
            </a>
            {/*
              SAMME SETNING SOM UNDER REFERANSEKNAPPEN, og tallet kommer fra
              samme kilde som der og som under skjemaet. Ingen ny påstand.
            */}
            <p className="mt-4 max-w-md text-sm text-pa-dyp-dempet">
              Svar innen {tilbud.strategiforslagVirkedager} virkedager – et
              konkret forslag, ikke en generisk presentasjon.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
