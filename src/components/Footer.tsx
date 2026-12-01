import Link from "next/link";
import { Merkelapp } from "./Eyebrow";
import { Samtykkelenke } from "./Samtykke";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { site } from "@/content/site";
import { bunnmeny } from "@/content/navigasjon";

/**
 * Bunnteksten.
 *
 * NAP-blokken står, og skal stå. Den må være identisk med det som ligger i
 * eksterne kataloger – krysskildekonsistens er et teknisk signal for
 * AI-siteringer, ikke en redaksjonell detalj. Ikke omformuler den.
 *
 * VERIFISERT 16.09.2026 mot Googles egen oppføring (Reflektor AS,
 * place-ID ChIJv6K0bydvQUYRKCndqlmZMpk): Tvetenveien 162, 0671 Oslo,
 * +47 47 60 50 70, reflektor.no. Alt stemmer med site.ts og med
 * PostalAddress i Schema.tsx. Endres noe her, må alle tre følge etter.
 *
 * NAVIGASJONEN ER NY. Headeren har fire punkter og bærer ikke tjenestesidene
 * — begrunnelsen står i src/content/navigasjon.ts. Da må de ligge her, ellers
 * har fem live sider null sidevise interne lenker. Hver spalte er sitt eget
 * `<nav>`, navngitt etter spaltetittelen — flere navigasjonslandemerker på
 * samme side må ha hvert sitt navn, ellers er de umulige å skille for en
 * skjermleser.
 */
export function Footer() {
  return (
    <footer className="mt-24 border-t border-kant py-14">
      <Container>
        <div className="flex flex-col gap-12 sm:flex-row sm:justify-between sm:gap-16">
          <div>
            <Link href="/" aria-label="Reflektor – til forsiden">
              <Logo variant="merke" className="h-8 text-base" />
            </Link>
            <address className="mt-6 text-sm leading-relaxed text-blekk-dempet not-italic">
              {site.kontakt.firma}
              <br />
              {site.kontakt.adresse}
              <br />
              Org.nr. {site.kontakt.orgnr}
              <br />
              <a
                href={`mailto:${site.kontakt.epost}`}
                className="hover:text-blekk"
              >
                {site.kontakt.epost}
              </a>
              <br />
              <a
                href={`tel:${site.kontakt.telefon.replace(/\s/g, "")}`}
                className="hover:text-blekk"
              >
                {site.kontakt.telefon}
              </a>
              <br />
              Åpningstider: {site.kontakt.apningstider.tekst.toLowerCase()}
            </address>
          </div>

          {/*
            SPALTETITLENE ER IKKE OVERSKRIFTER, 01.10.2026.

            De sto som <h2>. Det ga «Tjenester» og «Selskap» som to ekstra
            h2-er på hver eneste av de 33 sidene — to generiske ledd nederst
            i enhver overskriftsdisposisjon, uten noe med sidens emne å
            gjøre. På en artikkel med fem egne h2-er ble to av syv bunntekst.

            Skjermleseren mister ingenting. Hver spalte er nå sitt eget
            navigasjonslandemerke med spaltetittelen som navn, via
            `aria-labelledby`, og listene nås med landemerkenavigasjon i
            stedet for overskriftsnavigasjon. Det er den vanlige måten å
            gruppere lenkelister i en bunntekst på.

            Utseendet er uendret — `Merkelapp` rendrer som <p> uten `som`.
          */}
          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            {bunnmeny.map((spalte) => (
              <nav
                key={spalte.tittel}
                aria-labelledby={`bunnmeny-${spalte.tittel.toLowerCase()}`}
              >
                <Merkelapp>
                  <span id={`bunnmeny-${spalte.tittel.toLowerCase()}`}>
                    {spalte.tittel}
                  </span>
                </Merkelapp>
                <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                  {spalte.lenker.map((l) => (
                    <li key={l.sti}>
                      <Link href={l.sti} className="hover:text-aksent-tekst">
                        {l.navn}
                      </Link>
                    </li>
                  ))}
                  {/*
                    Samtykkelenka henger på den siste spalta, ikke i en egen
                    rad. Den hører hjemme sammen med Personvern — det er der
                    folk leter etter den — og en egen rad for én knapp ville
                    gitt den mer vekt enn den skal ha.
                  */}
                  {spalte === bunnmeny[bunnmeny.length - 1] && (
                    <li>
                      <Samtykkelenke />
                    </li>
                  )}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
