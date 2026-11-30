import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { Knappelenke } from "@/components/Knapp";
import { jobb } from "@/content/jobb";

/**
 * /jobb/sendt — kvitteringen etter en søknad.
 *
 * DETTE ER IKKE `/takk`, OG DET ER HELE POENGET. `/takk` bærer GA4-hendelsen
 * `takk_page_view` og Ads-konverteringen; 107+ historiske konverteringer
 * henger på den URL-en. En søker som landet der ville blitt talt som et
 * skjemalead, og Reflektors eneste KPI ville begynt å måle noe annet enn det
 * den måler.
 *
 * Siden har derfor ingen hendelse, ingen konvertering og ingenting å måle.
 * Den sier takk og peker tilbake.
 */

export const metadata: Metadata = {
  title: jobb.kvittering.tittel,
  /* Står her bare fordi metasjekken krever en beskrivelse på hver side. */
  description: "Kvittering på innsendt søknad til Reflektor.",
  robots: { index: false, follow: false },
};

export default function Sendt() {
  return (
    <section className="pt-16 pb-16 sm:pt-28 sm:pb-24">
      <Container>
        <div className="max-w-2xl">
          <h1 className="text-4xl text-balance sm:text-5xl">
            {jobb.kvittering.tittel}
          </h1>
          {jobb.kvittering.avsnitt.map((a) => (
            <p
              key={a.slice(0, 24)}
              className="mt-5 leading-relaxed text-pretty text-blekk-dempet"
            >
              {a}
            </p>
          ))}
          <Knappelenke href="/" vekt="sekundar" className="mt-10">
            Til forsiden
          </Knappelenke>
        </div>
      </Container>
    </section>
  );
}
