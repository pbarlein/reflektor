import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { Eyebrow } from "@/components/Eyebrow";
import { Jobbband, Jobbgalleri } from "@/components/Jobbgalleri";
import { Klipp } from "@/components/Klipp";
import { Logovegg } from "@/components/Logovegg";
import { BrodsmuleSchema, JobbSchema } from "@/components/Schema";
import { Soknadsskjema } from "@/components/Soknadsskjema";
import { jobb } from "@/content/jobb";
import { basisUrl } from "@/lib/miljo";

/**
 * /jobb — søknadssiden.
 *
 * ────────────────────────── SIDEN SKAL FINNES I SØK ──────────────────────
 *
 * Den var `noindex` fram til 30.11.2026, fordi bestillingen sa «anonymt i
 * footer». Den regnet med én ansettelse. Målet er to i året med skjemaet
 * åpent hele tiden, og da er en bunntekstlenke altfor tynn inngang: den som
 * leter etter denne jobben skriver «innholdsprodusent jobb oslo» i Google.
 *
 * TRE TING GJØR AT DEN KAN FINNES: sperren er borte, siden står i
 * sitemap.ts, og JobPosting-markeringen under kan løfte den inn i Googles
 * jobbkort. Tittel og H1 bærer søkeordet — se src/content/jobb.ts.
 *
 * MER SYNLIGHET ER OGSÅ MER SØPPEL inn i skjemaet. Det er lib/jobblenker.ts
 * som tar imot det, og den var bygget for dette fra starten.
 *
 * ──────────────────────── OG DEN RØRER IKKE MÅLINGEN ─────────────────────
 *
 * Kvitteringen er `/jobb/sendt`, ikke `/takk`. `/takk` bærer GA4-hendelsen
 * og Ads-konverteringen som måler Reflektors eneste KPI. En søknad som
 * telles som et skjemalead ville gjort det tallet usant.
 */

export const metadata: Metadata = {
  title: jobb.tittel,
  description: jobb.beskrivelse,
  alternates: { canonical: `${basisUrl()}${jobb.sti}` },
};

export default function Jobb() {
  return (
    <>
      <JobbSchema
        tittel={jobb.tittel}
        beskrivelse={jobb.beskrivelse}
        sti={jobb.sti}
        publisert={jobb.publisert}
      />
      <BrodsmuleSchema ledd={[{ navn: "Hjem", sti: "/" }, { navn: "Jobb" }]} />
      <section className="pt-16 pb-16 sm:pt-24 sm:pb-20">
        <Container>
          {/*
            ────────────────────── KLIPPET VED SIDEN AV H1 ──────────────────

            LAGT TIL 09.12.2026. Siden var ren tekst, og leseren er en
            innholdsprodusent: den eneste som leser en stillingsannonse i
            ren tekst fra en visuell arbeidsgiver, og ikke merker det.

            STÅENDE OG IKKE LIGGENDE, fordi det er formatet jobben
            handler om — og fordi et 9:16-klipp ved siden av tekst arver
            høyden fra tekstspalten uten å dytte noe. Samme grep som i
            prisseksjonen på forsiden, der begrunnelsen står utførlig.

            `ivrig` FORDI DET STÅR OVER FOLDEN. Det finnes ingen «kommer i
            synsfeltet»-hendelse å vente på for et element som er der fra
            første sekund — se Klipp.tsx.

            UNDER lg LIGGER DET ETTER TEKSTEN, ikke før. H1 og de tre
            avsnittene er det som avgjør om noen leser videre; et klipp
            først ville dyttet dem under folden på telefon.
          */}
          <div className="grid gap-10 lg:grid-cols-[7fr_4fr] lg:items-start lg:gap-14">
            <div className="max-w-3xl">
              <Eyebrow>{jobb.stikktittel}</Eyebrow>
              <h1 className="mt-4 text-4xl text-balance sm:text-5xl lg:text-6xl">
                {jobb.h1}
              </h1>

              {jobb.ingress.map((a) => (
                <p
                  key={a.slice(0, 24)}
                  className="mt-5 leading-relaxed text-pretty text-blekk-dempet"
                >
                  {a}
                </p>
              ))}
            </div>

            {/*
              FORMATET BEHOLDES PÅ SKJERM. Første utgave lot klippet arve
              høyden fra tekstspalten med `h-full` — grepet fra
              prisseksjonen, der det er riktig. Her ble det feil: tre
              avsnitt er kort tekst, og et 9:16-klipp presset ned i den
              høyden ble beskåret til nesten 4:3. En side om stående
              innholdsproduksjon som viser et stående klipp i liggende
              utsnitt, motsier seg selv.

              Under sm står det i 4:5 og ikke 9:16: på telefon ville et
              fullt stående klipp dyttet hele ingressen under folden.
            */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-medie bg-flate-dempet sm:aspect-[16/10] lg:aspect-[3/4]">
              <Klipp sti={`/jobb/${jobb.media.hero.fil}`} ivrig />
            </div>
          </div>

          {/*
            ────────────────────────── LOGOVEGGEN ──────────────────────────

            RETT UNDER INGRESSEN, og plasseringen er hele poenget.
            Avsnittet over sier «vi har store merkevarer på kundelisten».
            Veggen er det eneste stedet på siden den setningen kan
            etterprøves, og den står rett under den — ikke ti skjermer
            lenger ned, der ingen kobler de to.

            Fire luker som bytter logo på hver sin takt: elleve merkevarer
            på fire logobredder. Begrunnelsen står i Logovegg.tsx.
          */}
          <Logovegg />

          {/* ── GALLERIET ────────────────────────────────────────── */}
          <div className="mt-16 sm:mt-20">
            <h2 className="text-2xl text-balance sm:text-3xl">
              {jobb.media.galleri.tittel}
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-pretty text-blekk-dempet">
              {jobb.media.galleri.ingress}
            </p>
            <Jobbgalleri />
          </div>

          <div className="max-w-3xl">
            {/* ── DERFOR REFLEKTOR ─────────────────────────────────── */}
            <h2 className="mt-16 text-2xl text-balance sm:text-3xl">
              {jobb.hvorfor.tittel}
            </h2>
            <p className="mt-4 leading-relaxed text-pretty text-blekk-dempet">
              {jobb.hvorfor.ingress}
            </p>
            <ul className="mt-6 grid gap-3">
              {jobb.hvorfor.punkter.map((p) => (
                <Punkt key={p.slice(0, 24)}>{p}</Punkt>
              ))}
            </ul>
            <p className="mt-5 leading-relaxed text-pretty text-blekk-dempet">
              {jobb.hvorfor.etterord}
            </p>

            {/* ── DETTE ER JOBBEN ──────────────────────────────────── */}
            <h2 className="mt-14 text-2xl text-balance sm:text-3xl">
              {jobb.jobben.tittel}
            </h2>
            <ul className="mt-6 grid gap-3">
              {jobb.jobben.punkter.map((p) => (
                <Punkt key={p.slice(0, 24)}>{p}</Punkt>
              ))}
            </ul>
            <p className="mt-5 leading-relaxed text-pretty text-blekk-dempet">
              {jobb.jobben.etterord}
            </p>
          </div>

          {/*
            DET LIGGENDE KLIPPET, som eget bånd i full containerbredde.
            Over står fem strekpunkter om jobben, under tre verdikort — to
            lange lister på rad. Båndet er pusterommet mellom dem, og det
            er samtidig det eneste 16:9-formatet i materialet.
          */}
          <div className="mt-16">
            <Jobbband />
          </div>

          <div className="max-w-3xl">
            {/* ── VERDIENE ─────────────────────────────────────────── */}
            <h2 className="mt-16 text-2xl text-balance sm:text-3xl">
              {jobb.verdier.tittel}
            </h2>
            <p className="mt-4 leading-relaxed text-pretty text-blekk-dempet">
              {jobb.verdier.ingress}
            </p>
            {/*
            TRE KORT, IKKE TRE KULEPUNKTER. Verdiene er det eneste på siden
            som skal stoppe øyet — de er svaret på «hvem passer her», og de
            ville forsvunnet i den fjerde strekpunktlista på rad.
          */}
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {jobb.verdier.punkter.map((v) => (
                <li
                  key={v.navn}
                  className="rounded-flate border border-kant px-5 py-6"
                >
                  <h3 className="text-lg">{v.navn}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
                    {v.tekst}
                  </p>
                </li>
              ))}
            </ul>

            {/* ── DETTE SER VI ETTER ───────────────────────────────── */}
            <h2 className="mt-14 text-2xl text-balance sm:text-3xl">
              {jobb.krav.tittel}
            </h2>
            <ul className="mt-6 grid gap-3">
              {jobb.krav.punkter.map((p) => (
                <Punkt key={p.slice(0, 24)}>{p}</Punkt>
              ))}
            </ul>

            {/* ── SKJEMAET ─────────────────────────────────────────── */}
            <div
              id="soknad"
              /* `scroll-mt` fordi headeren er klistret. Se globals.css. */
              className="mt-16 scroll-mt-28 rounded-flate border border-kant px-6 py-10 sm:px-10"
            >
              <h2 className="text-2xl text-balance sm:text-3xl">
                {jobb.skjema.tittel}
              </h2>
              <p className="mt-3 max-w-prose leading-relaxed text-pretty text-blekk-dempet">
                {jobb.skjema.ingress}
              </p>
              <div className="mt-10">
                <Soknadsskjema />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

/**
 * Ett punkt i en liste.
 *
 * STREKEN ER ET `<span aria-hidden>`, ikke en punktmarkør fra nettleseren.
 * `list-style` kan ikke farges eller settes på avstand uten at det ser ulikt
 * ut i hver nettleser, og en skjermleser leser uansett «liste, fem punkter»
 * fra `<ul>`-en selv.
 */
function Punkt({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 leading-relaxed text-pretty text-blekk-dempet">
      <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-kant-sterk" />
      <span>{children}</span>
    </li>
  );
}
