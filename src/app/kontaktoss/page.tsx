import type { Metadata } from "next";
import { Logorad } from "@/components/Logorad";

import Image from "next/image";

import { Container } from "@/components/Container";
import { turnstileSiteKey } from "@/lib/turnstile";
import { Eyebrow, Merkelapp } from "@/components/Eyebrow";
import { Kontaktskjema } from "@/components/Kontaktskjema";
import { BrodsmuleSchema, KontaktSchema } from "@/components/Schema";
import { site, tilbud } from "@/content/site";
import { basisUrl } from "@/lib/miljo";

/**
 * /kontaktoss
 *
 * DENNE SIDEN HADDE IKKE SKJEMA. Funnet 21.09.2026 under sluttkontrollen:
 * tre ord i `main`, en overskrift og en e-postadresse. TODO-en i den gamle
 * fila sa det rett ut — «skjema. Innsending må utløse takk_page_view på
 * /takk – det er hendelsen GA4 og Google Ads måler leads på.»
 *
 * Det er den verste varianten av en mangel som finnes i dette prosjektet:
 * `/kontaktoss` er navngitt i AGENTS.md som en live side det annonseres
 * mot. Betalt trafikk landet på en side uten det ene elementet som gjør
 * den til noe annet enn en blindvei.
 *
 * SAMME SKJEMA, SAMME STRØM. `side`-propen registrerer hvor leadet kom
 * fra, og innsendingen går gjennom /api/skjema med 303 til /takk — den
 * verifiserte veien som bærer 107+ historiske konverteringer. Ingen ny
 * strøm er laget, og ingen sporing er rørt.
 */
export const metadata: Metadata = {
  /*
    UTEN «| Reflektor». Malen i layout.tsx legger på suffikset selv, så det
    sto to ganger: «Kontakt oss | Reflektor | Reflektor». Funnet 02.10.2026
    ved å lese ut title fra alle 31 rutene i den bygde siden.
  */
  title: "Kontakt oss",
  description:
    "Ta kontakt med Reflektor. Skriv kort om bedriften, så får dere et forslag tilbake innen tre virkedager. Uforpliktende.",
  alternates: { canonical: `${basisUrl()}/kontaktoss` },
};

export default function KontaktOss() {
  return (
    <>
      <KontaktSchema />
      <BrodsmuleSchema
        ledd={[{ navn: "Hjem", sti: "/" }, { navn: "Kontakt oss" }]}
      />

      <section id="kontakt" className="pt-16 pb-16 sm:pt-24 sm:pb-20">
        <Container>
          <Eyebrow>Kontakt</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-4xl text-balance sm:text-5xl lg:text-6xl">
            Fortell om bedriften, så lager vi et forslag
          </h1>
          <p className="mt-8 max-w-2xl border-l-2 border-aksent pl-6 text-lg leading-relaxed text-pretty sm:pl-8 sm:text-xl">
            Innen {tilbud.strategiforslagVirkedager} virkedager får dere et
            forslag til hvordan en måned med Reflektor kan se ut hos dere. Vi
            holder til i Oslo og filmer mest der og innenfor rundt en times
            kjøring, og i hele landet når dere trenger det.
          </p>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <Merkelapp som="h2">Reflektor AS</Merkelapp>
              <div className="mt-5 grid gap-1 text-blekk-dempet">
                <p>{site.kontakt.adresse}</p>
                <p className="mt-3">
                  <a
                    href={`mailto:${site.kontakt.epost}`}
                    className="inline-flex min-h-6 items-center underline underline-offset-2 hover:text-aksent-tekst"
                  >
                    {site.kontakt.epost}
                  </a>
                </p>
                <p>
                  <a
                    href={`tel:${site.kontakt.telefon.replace(/\s/g, "")}`}
                    className="inline-flex min-h-6 items-center underline underline-offset-2 hover:text-aksent-tekst"
                  >
                    {site.kontakt.telefon}
                  </a>
                </p>
                <p className="mt-3">
                  Åpningstider: {site.kontakt.apningstider.tekst.toLowerCase()}
                </p>
              </div>

              {/*
                ET BILDE PÅ EN SKJEMASIDE. Siden hadde ingen — og et
                videobyrå som ber om kontakt uten å vise noe av det de
                lager, ber om tillit uten å gi noen grunn til den.

                Motivet er hentet fra arbeidet, og alt-teksten er ordrett
                fra arbeid.ts. Ikke «pa-vei.jpg», som forsiden bruker: to
                sider med samme foto rett etter hverandre leser som at vi
                bare har ett.
              */}
              <figure className="relative mt-10 aspect-[3/2] overflow-hidden rounded-medie bg-flate-dempet">
                <Image
                  src="/arbeid/stallen-1600.jpg"
                  alt="Kokker på et kjøkken med en plakett"
                  fill
                  sizes="(min-width: 1024px) 34rem, 100vw"
                  className="object-cover"
                />
              </figure>

              <Merkelapp som="h2" className="mt-12 block">
                Hva skjer etterpå
              </Merkelapp>
              <ol className="mt-5 grid gap-4 text-blekk-dempet">
                <li className="flex gap-4">
                  <span
                    aria-hidden
                    className="mt-0.5 font-[family-name:var(--font-display-serif)] text-aksent-tekst"
                  >
                    1
                  </span>
                  <span className="leading-relaxed text-pretty">
                    Dere skriver kort om bedriften og hva dere vil oppnå.
                  </span>
                </li>
                <li className="flex gap-4">
                  <span
                    aria-hidden
                    className="mt-0.5 font-[family-name:var(--font-display-serif)] text-aksent-tekst"
                  >
                    2
                  </span>
                  <span className="leading-relaxed text-pretty">
                    Innen {tilbud.strategiforslagVirkedager} virkedager får dere
                    et konkret forslag, ikke en generisk presentasjon.
                  </span>
                </li>
                <li className="flex gap-4">
                  <span
                    aria-hidden
                    className="mt-0.5 font-[family-name:var(--font-display-serif)] text-aksent-tekst"
                  >
                    3
                  </span>
                  <span className="leading-relaxed text-pretty">
                    Så tar vi en uforpliktende prat om det. Dere bestemmer.
                  </span>
                </li>
              </ol>
            </div>

            <div className="rounded-flate bg-dyp p-6 sm:p-8">
              <div className="rounded-flate bg-flate p-6 text-blekk sm:p-8">
                <Kontaktskjema side="/kontaktoss" turnstileSiteKey={turnstileSiteKey()} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/*
        LOGORADEN OVER BUNNTEKSTEN. Lagt til 27.09.2026.

        Denne siden endte uten noen form for sosialt bevis — forsiden,
        tjenestesidene, /om-oss og /vart-arbeid har alle logoraden, disse tre
        hadde ingenting. Samtidig sto det 224 px tomrom rett over footeren,
        som Pål meldte om. Raden løser begge: den fyller luften med noe som
        gjør en jobb, på det siste punktet leseren ser før hun forlater siden.

        `dekorativ` fordi de samme elleve navnene ikke skal leses opp som et
        eget landemerke av en skjermleser når de ikke bærer ny informasjon.
        Ingen egen bunnmarg — bunnteksten har `mt-24`, og det er luften.
      */}
      <Logorad dekorativ />
    </>
  );
}
