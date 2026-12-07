import type { Metadata } from "next";
import Link from "next/link";

import { Casekort } from "@/components/Casekort";
import { Container } from "@/components/Container";
import { Eyebrow, Merkelapp } from "@/components/Eyebrow";
import { Knappelenke } from "@/components/Knapp";
import { Logorad } from "@/components/Logorad";
import { ReelVegg } from "@/components/ReelVegg";
import { BrodsmuleSchema, OversiktSchema } from "@/components/Schema";
import { kundecaser } from "@/content/caser";
import { eiker } from "@/content/tjenester";
import { reels } from "@/content/reels";
import { basisUrl } from "@/lib/miljo";

/**
 * /vart-arbeid — oversikten.
 *
 * NAVNET. Siden het «Kundecaser» i tittelfeltet og «Vårt arbeid» i
 * overskriften, både på dagens side og i stubben her. Det er ikke en feil
 * som skal rettes ved å velge ett av dem — de betyr forskjellige ting, og
 * forskjellen er poenget:
 *
 *   ARBEID er alt vi har laget. Klipp, bilder, kunder, bransjer.
 *   ET KUNDECASE er ett dokumentert samarbeid, med tall og kilde.
 *
 * Reflektor har mye av det første og to av det andre. Å kalle hele siden
 * «Kundecaser» ville lovet dokumentasjon for alt som vises. Å kalle den
 * «Vårt arbeid» og lenke til «kundecaser» inni, er presist.
 *
 * Målingen støtter det. Ingen leter etter siden på navnet: «kundecase» har
 * 70 søk/mnd i Norge og er folk som slår opp hva ordet betyr, «kundecaser»
 * har null, og hele /vart-arbeid* rangerer i dag på null søkeord. Blant
 * norske byråer heter punktet «Arbeider» hos TRY, POL, Nucleus,
 * Morgenstern og Tibe. Ingen av dem kaller det «Kundecaser». Se
 * docs/research-arbeidsside.md.
 *
 * URL-EN LIGGER FAST UANSETT. /vart-arbeid, /vart-arbeid/egon og
 * /vart-arbeid/soulcake er live og står i dagens sitemap. Regel én i
 * AGENTS.md: levende URL-er flyttes ikke.
 *
 * SIDEN VISER TRE TING I SYNKENDE BEVISKRAFT, og rekkefølgen er argumentet:
 *
 *   1. To dokumenterte kundecaser — navn, tall, kilde, egen side
 *   2. Utvalgt arbeid — klipp som viser håndverket, uten å påstå resultater
 *   3. Logorekka — produksjonskunder, som produksjonskunder
 *
 * Det tredje punktet er en felle prosjektet har vært nær å gå i før:
 * logorekka er PRODUKSJONSKUNDER, ikke SoMe-abonnenter, og skal aldri
 * fremstilles som det. Derfor står den nederst, med egen merkelapp, og ikke
 * blandet inn i casene.
 */

export const metadata: Metadata = {
  title: "Vårt arbeid – foto, video og sosiale medier",
  description:
    "Dokumenterte kundecaser fra Reflektor: Soulcake og Egon, begge med fast produksjonsdag hver måned siden 2022. Se tall, arbeidsmåte og utvalgte klipp.",
  alternates: { canonical: `${basisUrl()}/vart-arbeid` },
};

export default function VartArbeid() {
  return (
    <>
      <BrodsmuleSchema
        ledd={[{ navn: "Hjem", sti: "/" }, { navn: "Vårt arbeid" }]}
      />
      {/*
        Oversikten er en LISTE, og det sto ingensteds. Se OversiktSchema.
        Navnene er kundenavnene, ikke sidetitlene — spørsmålet en språkmodell
        får er «hvem lager innhold for Egon», og da må «Egon» stå i listen.
      */}
      <OversiktSchema
        navn="Vårt arbeid"
        beskrivelse="Kundecaser fra Reflektor innen foto, video og sosiale medier."
        sti="/vart-arbeid"
        ledd={kundecaser.map((c) => ({
          navn: c.kunde,
          sti: `/vart-arbeid/${c.slug}`,
        }))}
      />

      {/* ── Overskrift ───────────────────────────────────────────── */}
      <section className="pt-16 pb-14 sm:pt-24 sm:pb-20">
        <Container>
          <h1 className="max-w-4xl text-4xl text-balance sm:text-5xl lg:text-6xl">
            Vårt arbeid
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-blekk-dempet">
            Reflektor jobber tett med selskaper innen restaurant og mat, eiendom
            og finans, retail og teknologi. Her er et utvalg av prosjekter innen
            foto, video og sosiale medier.
          </p>
        </Container>
      </section>

      {/* ── De dokumenterte casene ───────────────────────────────── */}
      <section className="pb-20">
        <Container>
          <Eyebrow>Kundecaser</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-3xl text-balance sm:text-4xl">
            To samarbeid, dokumentert med tall
          </h2>

          {/*
            KORTENE ER STORE OG FÅ. To caser i to kolonner, ikke et rutenett
            med plass til seks. Et rutenett bygget for flere enn man har,
            ser ut som et rutenett med hull i.

            Hvert kort bærer det samme som casen selv, i miniatyr: klipp,
            metadata, ingress og ÉTT tall. Tallet er det som gjør kortet til
            et bevis i stedet for en lenke — og det står med kildeforbehold
            på selve casesiden, dit kortet går.
          */}
          <ul className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-10">
            {kundecaser.map((k) => (
              <li key={k.slug}>
                <Casekort sak={k} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Utvalgt arbeid ───────────────────────────────────────── */}
      <section className="pb-20">
        <Container>
          <Eyebrow>Utvalgt arbeid</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-3xl text-balance sm:text-4xl">
            Klipp fra flere bransjer
          </h2>
          {/*
            DENNE SEKSJONEN PÅSTÅR INGENTING OM RESULTATER, og formuleringen
            er valgt for det. Klippene viser håndverk og bredde. Et tall her
            ville krevd en kilde vi ikke har for hver enkelt kunde, og et
            tall uten kilde er verre enn ingen — særlig rett under to caser
            som har kilde.
          */}
          <p className="mt-4 max-w-2xl leading-relaxed text-pretty text-blekk-dempet">
            Produsert på faste produksjonsdager hos kundene. Utvalget viser
            bredden i bransjer og formater, ikke enkeltresultater.
          </p>
        </Container>

        <div className="mt-10">
          <ReelVegg reels={reels} />
        </div>
      </section>

      {/* ── Produksjonskunder ────────────────────────────────────── */}
      <section className="pb-20">
        <Container>
          <Merkelapp som="h2">Produksjonskunder</Merkelapp>
          {/*
            DEN VIKTIGSTE SETNINGEN PÅ SIDEN, og den ser ut som en
            bisetning. Logorekka er kunder Reflektor har produsert FOR — den
            er ikke en liste over SoMe-abonnenter, og den skal aldri kunne
            leses som det. AGENTS.md: produksjonskunder navngis aldri som
            SoMe-abonnenter.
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

      {/* ── Hva vi kan lage ──────────────────────────────────────── */}
      <section className="pb-20">
        <Container>
          {/*
            LAGT TIL 21.09.2026, og grunnen er intern lenking.

            Tjenestesidene ble bygget samme dag. Før dette lenket ingenting
            til dem utenom bunnteksten — og en bunntekstlenke er sitewide,
            altså den svakeste formen for intern lenking som finnes.

            Denne siden er det riktige stedet. Jobben dens er å vise
            bredden i arbeidet, og CTA-en under spør «skal vi lage det
            samme for dere?». Uten denne blokken er «det samme» udefinert;
            med den er det fire konkrete valg.

            Ankerteksten sier hva hver side ER. Se docs/sidearkitektur.md,
            mekanisme 4.
          */}
          <Merkelapp som="h2">Hva vi kan lage for dere</Merkelapp>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-flate bg-kant sm:grid-cols-2">
            {eiker.map((e) => (
              <li key={e.sti} className="bg-flate">
                <Link
                  href={e.sti}
                  className="group flex h-full flex-col p-7 transition-colors hover:bg-flate-dempet motion-reduce:transition-none sm:p-8"
                >
                  <p className="font-sans text-xs font-medium tracking-[0.08em] text-blekk-dempet uppercase">
                    {e.flate}
                  </p>
                  <h3 className="display mt-3 text-xl sm:text-2xl">
                    <span className="underline decoration-transparent decoration-1 underline-offset-[0.25em] transition-colors group-hover:decoration-aksent motion-reduce:transition-none">
                      {e.navn}
                    </span>
                  </h3>
                  <p className="mt-3 grow text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
                    {e.beskrivelse}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      {/*
        INGEN BUNNPADDING. Bunnteksten har `mt-24`, og det er luften mot
        footeren. Med `pb-24 sm:pb-32` i tillegg ble tomrommet 224 px.
      */}
      <section>
        <Container>
          <div className="rounded-flate border border-kant px-6 py-12 sm:px-14 sm:py-14">
            <h2 className="max-w-2xl text-3xl text-balance sm:text-4xl">
              Skal vi lage det samme for dere?
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-pretty text-blekk-dempet">
              Fortell oss om bedriften, så lager vi et komplett strategiforslag
              til sosiale medier.
            </p>
            <Knappelenke href="/#kontakt" className="mt-8">
              Få et strategiforslag
            </Knappelenke>
          </div>
        </Container>
      </section>
    </>
  );
}
