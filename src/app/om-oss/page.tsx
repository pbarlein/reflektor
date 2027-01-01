import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Casekort } from "@/components/Casekort";
import { Container } from "@/components/Container";
import { Eyebrow, Merkelapp } from "@/components/Eyebrow";
import { Klipp } from "@/components/Klipp";
import { Kontaktskjema } from "@/components/Kontaktskjema";
import { Logorad } from "@/components/Logorad";
import { BrodsmuleSchema, TeamSchema } from "@/components/Schema";
import { kundecaser } from "@/content/caser";
import { delAvsnitt } from "@/content/faq";
import { omoss } from "@/content/omoss";
import { basisUrl } from "@/lib/miljo";
import { turnstileSiteKey } from "@/lib/turnstile";

/**
 * /om-oss.
 *
 * SIDEN HAR ÉN JOBB på et nettsted som selger et abonnement: å svare på
 * «hvem står bak, og blir de her neste år». Alt annet er pynt.
 *
 * Derfor er rekkefølgen: hva vi er → hvordan vi jobber → hvorfor vi jobber
 * slik → hvem vi er → hvem vi har jobbet for → ta kontakt. Historien står
 * ikke øverst, slik «om oss»-sider pleier, fordi ingen leser en firmahistorie
 * før de vet hva firmaet gjør.
 *
 * FOLKENE STÅR MED PORTRETT, NAVN OG ROLLE. Fram til 27.09.2026 sto de med
 * navn og rolle alene, fordi det ikke fantes godkjente portretter i repoet —
 * og et grått plassholderhode er verre enn ingenting på nettopp den siden
 * som skal bygge tillit. Pål delte fire studioportretter, så nå står de der.
 * Navn og rolle er fortsatt det `Person`-markeringen leser.
 *
 * INGEN OPPDIKTEDE VERDIER. «Vi brenner for kvalitet» og liknende er den
 * vanligste utfyllingen på en om-oss-side og det svakeste innholdet som
 * finnes: det er ikke etterprøvbart, det skiller ikke selskapet fra noen,
 * og det er ikke noe en språkmodell kan sitere. De tre prinsippene som står
 * her er konkrete og kan motbevises — rytme, pris, målemetode.
 */

export const metadata: Metadata = {
  title: omoss.metaTittel,
  description: omoss.metaBeskrivelse,
  alternates: { canonical: `${basisUrl()}/om-oss` },
};

export default function OmOss() {
  return (
    <>
      <TeamSchema />
      <BrodsmuleSchema
        ledd={[{ navn: "Hjem", sti: "/" }, { navn: "Om oss" }]}
      />

      {/* ── Hvem vi er ───────────────────────────────────────────── */}
      <section className="pt-16 pb-16 sm:pt-24 sm:pb-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_18rem] lg:items-start lg:gap-16">
            <div>
              <h1 className="max-w-3xl text-4xl text-balance sm:text-5xl lg:text-6xl">
                {omoss.h1}
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-blekk-dempet">
                {omoss.ingress}
              </p>
            </div>

            {/*
              Klippet fra en produksjonsdag, ikke et kontorbilde. Siden
              handler om folk som produserer; da skal bildet vise
              produksjon.

              HER STO OGSÅ at dette er «det eneste motivet i arkivet som
              viser Reflektor selv og ikke en kundes produkt». Det stemmer
              ikke: klippet viser kakene til Baker Brun. Det som gjør det
              riktig her, er at man ser produksjonen pågå — ikke at
              kunden er borte fra bildet.
            */}
            <figure className="lg:pt-2">
              <div className="relative aspect-[9/16] overflow-hidden rounded-medie bg-flate-dempet">
                <Klipp sti="/reels/produksjonsdag" ivrig />
              </div>
              {/*
                RETTET 26.10.2026, meldt av Pål: her sto «Fra en
                produksjonsdag hos en kunde», og begge delene var feil.
                Opptaket er gjort i studio hos oss, ikke hos kunden, og
                kunden er Baker Brun — kildefila heter `BakerBrun_BTS_V1`
                (docs/media.md). Samme klipp har bildeteksten «Baker Brun.
                Bak kulissene fra en produksjonsdag.» på /reels-produksjon,
                så navnet er ikke nytt her.

                «I STUDIO» ER IKKE ET FORBEHOLD. Abonnementet sier
                uttrykkelig «hos dere, hos oss eller ute på lokasjon», så
                studio er ett av tre normale steder en produksjonsdag skjer
                — ikke et unntak som må forklares.
              */}
              <figcaption className="mt-3 text-sm text-blekk-dempet">
                Baker Brun. Fra en produksjonsdag i studio.
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* ── Slik jobber vi ───────────────────────────────────────── */}
      <section className="pb-20">
        <Container>
          <div className="rounded-flate bg-dyp px-6 py-12 text-pa-dyp sm:px-14 sm:py-14">
            <Eyebrow variant="dyp" som="h2">
              {omoss.prinsipper.tittel}
            </Eyebrow>

            {/*
              Tre prinsipper med loddrette hårstreker mellom seg, samme
              språk som prisarket og som stegene på forsiden. Skillene sier
              «tre sidestilte påstander», i motsetning til tidslinja, som
              sier «tre trinn i rekkefølge». Forskjellen er reell her:
              disse tre gjelder samtidig.
            */}
            <ul className="mt-10 grid sm:grid-cols-3">
              {omoss.prinsipper.punkter.map((p, i, alle) => (
                <li
                  key={p.tittel}
                  className={`border-t border-[color:var(--kant-pa-dyp)] pt-6 pb-8 last:pb-0 sm:border-t-0 sm:pb-0 sm:px-8 ${
                    i === 0 ? "sm:pl-0" : ""
                  } ${
                    i === alle.length - 1
                      ? "sm:pr-0"
                      : "sm:border-r sm:border-[color:var(--kant-pa-dyp)]"
                  } ${i === 0 ? "border-t-0 pt-0" : ""}`}
                >
                  <h3 className="text-lg font-medium">{p.tittel}</h3>
                  <p className="mt-3 leading-relaxed text-pretty text-pa-dyp-dempet">
                    {delAvsnitt(p.tekst, p.lenker).map((del) =>
                      typeof del === "string" ? (
                        del
                      ) : (
                        /*
                          `aksent-pa-dyp` og ikke `aksent-tekst`: dette er
                          den brune flaten, og merkevareoransjen stryker AA
                          der. Se tokens/overstyringer.css.
                        */
                        <Link
                          key={del.sti}
                          href={del.sti}
                          className="underline underline-offset-4 hover:text-aksent-pa-dyp"
                        >
                          {del.tekst}
                        </Link>
                      ),
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ── Hvorfor vi jobber slik ───────────────────────────────── */}
      <section className="pb-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[18rem_1fr] lg:items-start lg:gap-16">
            <Eyebrow som="h2">{omoss.historie.tittel}</Eyebrow>
            {/*
              `max-w-2xl` på løpende tekst. Dette er sidens eneste virkelige
              avsnittstekst, og den skal ha samme linjelengde som resten av
              siden bruker — rundt 70 tegn.
            */}
            <div className="max-w-2xl">
              {omoss.historie.avsnitt.map((a, i) => (
                <p
                  key={a}
                  className={`leading-relaxed text-pretty ${
                    i === 0
                      ? "text-xl text-blekk sm:text-2xl"
                      : "mt-5 text-blekk-dempet"
                  }`}
                >
                  {a}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Folkene ──────────────────────────────────────────────── */}
      <section className="pb-20">
        <Container>
          <Eyebrow som="h2">{omoss.team.tittel}</Eyebrow>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-flate border border-kant bg-kant sm:grid-cols-2 lg:grid-cols-4">
            {omoss.team.ansatte.map((a) => (
              /*
                `flex flex-col` med `mt-auto` på rollen. Uten det henger
                rollen rett under navnet, og «Magne Finseth da Fonseca»
                brekker til to linjer mens de tre andre ikke gjør det — da
                står fire roller på tre ulike høyder. Nå flukter de.
              */
              /*
                ANKERET PÅ PÅLS KORT, lagt til 02.10.2026. Bylinen og
                forfatterboksen i hver artikkel lenker til
                /om-oss#pal-barlein, og `Person`-markeringen bruker samme
                adresse som `@id`. Uten ankeret peker begge på toppen av
                siden, og lenken lover noe den ikke holder.

                Slugen er utledet fra navnet og ikke skrevet inn, så den
                kan ikke komme i utakt med lista.
              */
              <li
                key={a.navn}
                id={a.navn
                  .toLowerCase()
                  .replace(/[æ]/g, "ae")
                  .replace(/[ø]/g, "o")
                  .replace(/[å]/g, "a")
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/^-|-$/g, "")}
                className="flex scroll-mt-24 flex-col bg-flate"
              >
                {/*
                  Portrettene er skutt i samme oppsett mot samme mørke
                  bakgrunn, så de tåler å stå kant i kant uten ramme. 3:4 er
                  det formatet alle fire er beskåret til.
                */}
                <div className="relative aspect-[3/4] overflow-hidden bg-flate-dempet">
                  <Image
                    src={`/bilder/team/${a.bilde}.jpg`}
                    alt={`${a.navn}, ${a.rolle.toLowerCase()} i Reflektor`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 24vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col px-6 py-6">
                  <p className="text-lg font-medium text-balance">{a.navn}</p>
                  <p className="mt-auto pt-1.5 text-[0.9375rem] text-pretty text-blekk-dempet">
                    {a.rolle}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Dokumenterte samarbeid ───────────────────────────────── */}
      {/*
        CASENE STÅR HER, lagt til 07.12.2026. Siden hadde ingen vei til
        /vart-arbeid i det hele tatt: den svarte på «hvem står bak» og
        «hvem har de jobbet for» — logoraden under — men viste ikke én
        gang hva samarbeidene har gitt.

        ETTER FOLKENE, FØR LOGORADEN. Rekkefølgen er et argument som
        bygges: dette er menneskene, dette er hva to av dem har levert
        over tre år, og dette er resten av kundelisten. Casene foran
        teamet ville gjort /om-oss til en kopi av /vart-arbeid.

        KORTENE ER DE SAMME som på /vart-arbeid — se Casekort.tsx. Ett
        kort, ett sted i koden.

        ANKERTEKSTEN BÆRER INGEN SØKEORD. «Se alt arbeidet» og ikke «se
        videoproduksjon i Oslo»: /vart-arbeid eier ikke et søkeord i
        kartet, og en internlenke med et annet sides søkeord i teksten er
        nøyaktig den kannibaliseringen docs/sidearkitektur.md advarer mot.
      */}
      <section className="pb-20">
        <Container>
          <Merkelapp som="h2">Dokumenterte samarbeid</Merkelapp>
          <p className="mt-3 max-w-2xl leading-relaxed text-pretty text-blekk-dempet">
            To kunder vi har produsert for hver måned siden 2022. Begge casene
            står med tall og med forbeholdene som hører til dem.
          </p>

          <ul className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-10">
            {kundecaser.map((k) => (
              <li key={k.slug}>
                <Casekort sak={k} />
              </li>
            ))}
          </ul>

          <p className="mt-8">
            <Link
              href="/vart-arbeid"
              className="underline underline-offset-4 hover:text-aksent-tekst"
            >
              Se alt arbeidet
            </Link>
          </p>
        </Container>
      </section>

      {/* ── Hvem vi har jobbet for ───────────────────────────────── */}
      <section className="pb-20">
        <Container>
          <Merkelapp som="h2">Produksjonskunder</Merkelapp>
          {/*
            Samme forbehold som på /vart-arbeid, og det er ikke en gjentakelse
            man kan spare inn: en logorekke uten denne setningen leser som en
            kundeliste for abonnementet. AGENTS.md er eksplisitt — produksjons-
            kunder navngis aldri som SoMe-abonnenter.
          */}
          <p className="mt-3 max-w-2xl leading-relaxed text-pretty text-blekk-dempet">
            Selskaper Reflektor har produsert foto og video for. Ikke alle er
            abonnementskunder.
          </p>
        </Container>
        <div className="mt-8">
          <Logorad dekorativ />
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      {/*
        INGEN BUNNPADDING HER. Bunnteksten har `mt-24`, og det er den
        gjennomgående luften mot footeren — se Bunnlogoer.tsx, der
        avstanden er begrunnet. Med `pb-24 sm:pb-32` i tillegg ble
        tomrommet 224 px, altså dobbelt, og Pål meldte at det så tomt ut
        rett over footeren. Målt 27.09.2026.
      */}
      <section>
        <Container>
          {/*
            SKJEMAET STÅR HER, lagt til 07.12.2026. Her sto en knapp til
            /#kontakt. Den var et ekstra steg: leseren var ferdig med siden,
            klar til å ta kontakt, og ble sendt til toppen av en annen side
            for å finne skjemaet selv. Kontaktskjema → /takk er eneste
            inbound-strøm vi har, og den skal ikke ha en mellomlanding.

            SAMME KOMPONENT SOM PÅ /kontaktoss, med `side="/om-oss"` slik at
            varselet til Pål sier hvor henvendelsen kom fra. Feltet er det
            eneste som skiller de to.

            «Book en uforpliktende prat» ER NÅ EN LENKE til /book —
            bookingkalenderen. Setningen har stått som ren tekst og lovet en
            handling det ikke fantes en vei til.
          */}
          <div className="grid gap-10 rounded-flate border border-kant px-6 py-12 sm:px-14 sm:py-14 lg:grid-cols-[1fr_28rem] lg:gap-14">
            <div>
              <h2 className="max-w-2xl text-3xl text-balance sm:text-4xl">
                {omoss.cta.tittel}
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-pretty text-blekk-dempet">
                {delAvsnitt(omoss.cta.tekst, omoss.cta.lenker).map((del) =>
                  typeof del === "string" ? (
                    del
                  ) : (
                    <Link
                      key={del.sti}
                      href={del.sti}
                      className="underline underline-offset-4 hover:text-aksent-tekst"
                    >
                      {del.tekst}
                    </Link>
                  ),
                )}
              </p>
            </div>

            <div className="rounded-flate bg-flate p-6 sm:p-8">
              <Kontaktskjema
                side="/om-oss"
                turnstileSiteKey={turnstileSiteKey()}
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
