import { site, tilbud } from "@/content/site";
import { basisUrl } from "@/lib/miljo";
import {
  artikkelMarkering,
  forfatterMarkering,
  nettstedRef,
  reflektorRef,
  type Artikkelmarkering,
} from "@/lib/artikkelmarkering";
import { googleProfil } from "@/content/anmeldelser";
import { omoss } from "@/content/omoss";

/**
 * JSON-LD (brief 8.3).
 *
 * NAP skal være identisk med det som står i eksterne kataloger –
 * krysskildekonsistens er et direkte signal for AI-siteringer, og behandles
 * som en teknisk oppgave, ikke en redaksjonell.
 *
 * ENTITETEN EIES AV FORSIDEN. Organization lå tidligere i layout.tsx, altså
 * på hver eneste side. Det gjør det uklart for en maskin hvilken URL som ER
 * Reflektor. Markeringen ligger nå kun på «/», og andre sider refererer til
 * den med @id i stedet for å gjenta den.
 *
 * Bakgrunnen er målt: «reflektor» (250 søk/mnd) rangerer på plass 5 – via
 * /kontaktoss, ikke forsiden. Forsiden bærer ikke merkevaren i dag.
 */
const ORG_ID = `${basisUrl()}/#organisasjon`;

/** Referansen til Reflektor. Én kilde, i lib/artikkelmarkering.ts. */
const REFLEKTOR = reflektorRef();
const NETTSTED = nettstedRef();

/**
 * Forfatteren. Lagt til 02.10.2026.
 *
 * HVORFOR EN PERSON OG IKKE BARE ORGANISASJONEN. Artiklene hadde
 * `author: REFLEKTOR` — altså «Reflektor AS skrev dette». Det er
 * formelt riktig og praktisk verdiløst: Googles retningslinjer for
 * innholdskvalitet ber om hvem som står bak teksten, og en språkmodell som
 * skal si hvem som mener noe om bransjen har ingenting å gripe fatt i når
 * svaret er et aksjeselskap.
 *
 * SELVE OBJEKTET LIGGER I lib/artikkelmarkering.ts, sammen med
 * Article-objektet. Grunnen står der: markering er data, og data skal kunne
 * testes uten å bygge nettstedet.
 */
export function ForfatterSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(forfatterMarkering()),
      }}
    />
  );
}

export function OrganisasjonSchema() {
  const base = basisUrl();
  const data = {
    "@context": "https://schema.org",
    // LocalBusiness fordi det er et fysisk kontor med besøksadresse i Oslo,
    // og fordi stedsangivelsen er en del av entiteten AI-svar siterer.
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    "@id": ORG_ID,
    name: site.navn,
    legalName: site.kontakt.firma,
    url: `${basisUrl()}/`,
    email: site.kontakt.epost,
    telephone: site.kontakt.telefon,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Tvetenveien 162",
      postalCode: "0671",
      addressLocality: site.kontakt.sted,
      addressCountry: "NO",
    },
    // Organisasjonsnummer som PropertyValue, ikke vatID: vatID er
    // MVA-nummeret (NO … MVA), som ikke er det samme som org.nr.
    identifier: {
      "@type": "PropertyValue",
      name: "Organisasjonsnummer",
      value: site.kontakt.orgnr.replace(/\s/g, ""),
    },
    areaServed: "NO",
    // Lagt til 01.12.2026. Tidene leses fra site.ts, som forklarer kilden.
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: site.kontakt.apningstider.opens,
        closes: site.kontakt.apningstider.closes,
      },
    ],
    /*
     * HVA REFLEKTOR KAN, som maskinlesbare emner.
     *
     * LAGT TIL 01.10.2026. Nettstedet har egne sider for hver av disse, men
     * `knowsAbout` knytter dem til ORGANISASJONEN og ikke bare til hver sin
     * URL. Det er forskjellen på at en språkmodell vet at Reflektor HAR en
     * side om reklamefilm, og at Reflektor LAGER reklamefilm.
     */
    knowsAbout: [
      "videoproduksjon",
      "reklamefilm",
      "eventfotografering",
      "eventvideo",
      "innholdsproduksjon",
      "sosiale medier",
    ],
    /*
     * TJENESTEKATALOGEN MED PRIS.
     *
     * LAGT TIL 01.10.2026. Kjøpsfaktaene — 30 000 kr/mnd for abonnementet,
     * fra 40 000 kr for et prosjekt — sto i brødtekst på fem sider og i
     * llms.txt, men ingen steder som struktur. En språkmodell som blir
     * spurt «hva koster videoproduksjon hos Reflektor» måtte lete dem opp
     * i prosa og gjette hvilken pris som hørte til hva.
     *
     * ABONNEMENTET BRUKER `UnitPriceSpecification` med `unitText: "MON"`,
     * fordi det ER en månedspris. Prosjektene bruker `minPrice` uten
     * `price`, fordi «fra 40 000» er et gulv og ikke en pris. Å skrive
     * 40 000 som `price` ville gjort et minstebeløp til et pristilbud.
     *
     * PRISENE LESES FRA `tilbud`, ikke skrevet inn her. Da kan de ikke komme
     * i utakt med det sidene selv viser.
     */
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tjenester fra Reflektor",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "SoMe-abonnement",
            url: `${base}/`,
          },
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: tilbud.prisPerManed,
            priceCurrency: "NOK",
            unitText: "MON",
          },
        },
        ...[
          ["Videoproduksjon i Oslo", "/videoproduksjon-i-oslo"],
          ["Reklamefilm", "/reklamefilm"],
          ["Eventfotograf og eventvideo", "/eventfotograf-eventvideo"],
          ["Employer branding-video", "/employer-branding-video-oslo"],
        ].map(([navn, sti]) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: navn, url: `${base}${sti}` },
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: tilbud.fraPrisProsjekt,
            priceCurrency: "NOK",
          },
        })),
      ],
    },
    // Verifisert 15.09.2026 mot dagens reflektor.no, ikke mot cache.
    // Legg aldri til en profil som ikke er bekreftet – en død sameAs-lenke
    // svekker entitetssignalet i stedet for å styrke det.
    sameAs: [
      "https://www.facebook.com/reflektor.no/",
      "https://www.instagram.com/reflektor.no/",
      "https://www.linkedin.com/company/reflektor-as",
      "https://ocast.com/no/reflektor",
      // Lagt til 08.10.2026. Google-bedriftsprofilen (verifisert, eid av
      // Reflektor AS, Tvetenveien 162) og Proff-profilen (org.nr.
      // 926 974 270, lenker tilbake til reflektor.no). Begge kontrollert i
      // nettleseren samme dag. Kart-ID-en er hentet fra profilen selv.
      "https://maps.google.com/?cid=11039054247036266792",
      "https://www.proff.no/selskap/reflektor-%7C-some-byr%C3%A5-oslo/oslo/fotografering/IFBW9XA00G3",
      // Lagt til 01.12.2026. Tre katalogprofiler Reflektor selv styrer, alle
      // åpnet i nettleseren samme dag og kontrollert: navn Reflektor, Oslo,
      // og samme pris og tjenester som her. Clutch og Sortlist var blant de
      // mest siterte domenene i AEO-målingen i november; bestpris.no siteres
      // av Perplexity. Slettes en profil, skal lenken ut herfra også.
      "https://clutch.co/profile/reflektor",
      "https://www.sortlist.com/agency/reflektor",
      "https://bestpris.no/beste-markedsforingsbyraa/oslo/reflektor-as",
    ],
    /*
     * AggregateRating — og la det være helt klart hva den kan og ikke kan.
     *
     * DEN GIR IKKE STJERNER I GOOGLE. Googles egen dokumentasjon for
     * Review snippet, lest 16.09.2026, sier det rett ut: «If the entity
     * that's being reviewed controls the reviews about itself, their pages
     * that use LocalBusiness or any other type of Organization structured
     * data are ineligible for star review feature.» Forsiden er Reflektors
     * egen side om Reflektor. Den blir aldri kvalifisert.
     *
     * A33 sa at slik markering også er et REGELBRUDD. Det var for sterkt,
     * og er rettet: Google sier «ineligible», ikke «disallowed». Sidene
     * beholder vanlig søkeplassering; de får bare ikke stjernene.
     *
     * HVORFOR DEN LIKEVEL STÅR HER: rich results er ikke den eneste
     * leseren av JSON-LD. Språkmodellene henter entitetsfakta herfra, de
     * kjører ikke JavaScript, og AGENTS.md lister entitetssignaler i
     * markup som ett av fire krav til synlighet. Tallet er sant, det er
     * hentet fra Googles egen oppføring, og det står ett sted i koden.
     * Kostnaden er null og risikoen er null. Da tar vi den lille sjansen
     * for at det gjør nytte et sted vi ikke måler.
     *
     * ratingValue må være et tall i JSON, ikke «5,0» med norsk komma.
     * ratingCount er alle tolv (11 fram til 01.12.2026); reviewCount er de
     * ni med tekst som er kontrollert. Begge
     * deler er presist, og forskjellen er ikke tilfeldig.
     *
     * TALLET MÅ ETTERSES. Se merknaden ved googleProfil.
     */
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 5,
      bestRating: 5,
      worstRating: 1,
      ratingCount: googleProfil.antall,
      reviewCount: googleProfil.medTekst,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Nettstedet som entitet. Lagt til 16.12.2026.
 *
 * HVORFOR DEN TRENGS. Sidene peker på nettstedet med `isPartOf`, og en
 * `@id` uten en node å peke på er en tom Thing — nøyaktig den feilen
 * Search Console meldte 08.10.2026 for Organization, og som
 * `scripts/markeringssjekk.ts` nå vokter mot. Pekerne står på egne bein
 * med `@type` og `name`, men den fulle noden skal finnes ett sted, og det
 * stedet er forsiden. Samme regel som for Organization.
 *
 * `publisher` BINDER DE TO SAMMEN: nettstedet er utgitt av selskapet. Det
 * er den koblingen som gjør at en språkmodell kan svare «reflektor.no er
 * nettstedet til Reflektor AS i Oslo» i stedet for å behandle domenet og
 * selskapet som to ting.
 *
 * INGEN `potentialAction` / SearchAction. Den markerer et søkefelt på
 * nettstedet, og vi har ikke noe søk. Å si at vi har det ville vært en
 * påstand for maskiner vi ikke kunne innfridd for mennesker.
 */
export function NettstedSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": NETTSTED["@id"],
    name: NETTSTED.name,
    url: NETTSTED.url,
    inLanguage: "nb-NO",
    publisher: REFLEKTOR,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Én Service per landingsside, koblet til Organization.
 *
 * `abonnementspris` ER VALGFRI, OG STANDARD ER AV — endret 21.09.2026.
 *
 * Komponenten hardkodet abonnementsprisen inn i `offers` for hver eneste
 * side som brukte den. Det var riktig så lenge den bare sto på forsiden.
 * Med fem tjenestesider blir det feil markering på fire av dem: en
 * reklamefilm er et prosjekt, ikke 30 000 kr i måneden, og en maskin som
 * leser JSON-LD har ingen måte å se at påstanden ikke gjelder.
 *
 * Feil pris i markeringen er verre enn ingen pris. Ingen pris er en
 * manglende opplysning; feil pris er en usann opplysning, og den forplanter
 * seg til det som siterer den.
 *
 * Prosjektsidene sender derfor ikke inn prisen. De får `offers` først når
 * Reflektor har en fra-pris å oppgi — se TBD-ene i src/content/tjenester.ts.
 *
 * `serviceType` er nytt og er anti-kannibalisering på maskinnivå: fem
 * Service-noder med identisk type og beskrivelse er fem sider som sier det
 * samme til det som leser markeringen. Se docs/sidearkitektur.md.
 */
export function TjenesteSchema({
  navn,
  beskrivelse,
  sti,
  tjenestetype,
  abonnementspris = false,
  fraPris = false,
}: {
  navn: string;
  beskrivelse: string;
  sti: string;
  tjenestetype?: string;
  abonnementspris?: boolean;
  /**
   * Oppgir `tilbud.fraPrisProsjekt` som en MINSTEPRIS, ikke som en pris.
   *
   * Forskjellen er ikke pedantisk. `price` betyr «dette koster det», og
   * det ville vært usant for et prosjekt som starter på 40 000 og kan
   * ende hvor som helst. `PriceSpecification.minPrice` er schema.orgs
   * måte å si «fra», og det er nøyaktig påstanden vi kan belegge.
   *
   * Grunnen til at det er verdt å markere opp i det hele tatt: AEO vekter
   * pristransparens tungt, og de fleste norske byråer oppgir ingenting.
   * Et tall en språkmodell kan lese er et tall den kan gjengi.
   */
  fraPris?: boolean;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: navn,
    description: beskrivelse,
    url: `${basisUrl()}${sti}`,
    ...(tjenestetype ? { serviceType: tjenestetype } : {}),
    provider: REFLEKTOR,
    areaServed: "NO",
    ...(!fraPris
      ? {}
      : {
          offers: {
            "@type": "Offer",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: tilbud.fraPrisProsjekt,
              priceCurrency: tilbud.valuta,
            },
            availability: "https://schema.org/InStock",
          },
        }),
    ...(!abonnementspris
      ? {}
      : {
          offers: {
            "@type": "Offer",
            price: tilbud.prisPerManed,
            priceCurrency: tilbud.valuta,
            // Prisen er per måned. Uten enheten leser en maskin 30 000 som
            // engangsbeløp, og da er markeringen verre enn ingen markering.
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: tilbud.prisPerManed,
              priceCurrency: tilbud.valuta,
              unitCode: "MON",
              billingIncrement: 1,
            },
            availability: "https://schema.org/InStock",
          },
          /*
           * Hva som inngår, som STRUKTUR og ikke bare som HTML.
           *
           * Punktene står allerede synlig på forsiden, men bare som en liste i
           * markupen. `hasOfferCatalog` er schema.orgs måte å si «dette er
           * delene tjenesten består av», og den koster ingenting: den leses av
           * det som leser JSON-LD, og ignoreres av alt annet.
           *
           * Ingen rich result kommer ut av dette — Google har ingen funksjon som
           * viser en tjenestes innhold. Grunnen er den samme som for
           * aggregateRating: språkmodellene henter entitetsfakta fra JSON-LD, de
           * kjører ikke JavaScript, og «hva inngår i abonnementet» er nettopp
           * spørsmålet noen stiller en svarmotor.
           *
           * Verdiene leses fra tilbud.inngar. Ingen ny tekst — det er de samme
           * setningene som står synlig, og de kan ikke gli fra hverandre.
           *
           * UNNTAKENE ER IKKE MARKERT OPP. Schema.org har ingen ærlig måte å si
           * «dette inngår ikke». Å presse dem inn i en description ville gjort
           * markeringen dårligere enn å la være.
           */
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Dette inngår",
            itemListElement: tilbud.inngar.map((punkt) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: punkt },
            })),
          },
        }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * FAQPage på alle sider med FAQ-seksjon.
 *
 * Tar kun med spørsmål som faktisk har godkjent tekst – schema med TBD-innhold
 * ville vært verre enn ingen schema.
 *
 * INGEN RICH RESULT KOMMER UT AV DETTE. Google sluttet å vise FAQ rich
 * results 7. mai 2026 og fjernet dokumentasjonssiden i juni; den svarer nå
 * 301 til changelogen. Allerede fra 2023 var funksjonen begrenset til
 * «well-known, authoritative government and health websites», så den har
 * uansett aldri vært innen rekkevidde for et videobyrå.
 *
 * Grunnen til at blokken står er en annen, og den er uendret: JSON-LD er
 * der språkmodeller henter entitetsfakta — de kjører ikke JavaScript — og
 * AGENTS.md lister entitetssignaler i markup som ett av fire krav til
 * synlighet. Se A41 i docs/vedlegg-a.md.
 */
export function FaqSchema({
  qa,
  sti,
  navn,
  beskrivelse,
}: {
  qa: { sporsmal: string; svar: string }[];
  /*
   * SIDEN SOM ENTITET, lagt til 09.11.2026 for /faq.
   *
   * FAQPage ER EN WebPage i schema.org — den arver fra den. Derfor er det
   * ikke en egen WebPage-node /faq trengte, men de feltene en WebPage
   * bærer: hvilken URL dette er, hvilket språk den er på, og hvem som har
   * publisert den. To sidenoder for samme URL ville vært to svar på samme
   * spørsmål.
   *
   * ORGANISASJONEN GJENTAS IKKE. Entiteten eies av forsiden — se hodet på
   * denne fila. Her står den som en @id-peker med `@type`, som alle andre
   * sider gjør det, og den formen går fri av markeringssjekken.
   *
   * Utelates dette, er markeringen som før. Forsidens FAQPage sender
   * ingenting av det: forsiden ER organisasjonen, og en peker fra en side
   * til seg selv sier ingenting.
   */
  sti?: string;
  navn?: string;
  beskrivelse?: string;
}) {
  if (qa.length === 0) return null;

  const base = basisUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(sti
      ? {
          "@id": `${base}${sti}`,
          url: `${base}${sti}`,
          inLanguage: "nb-NO",
          isPartOf: NETTSTED,
          publisher: REFLEKTOR,
          ...(navn ? { name: navn } : {}),
          ...(beskrivelse ? { description: beskrivelse } : {}),
        }
      : {}),
    mainEntity: qa.map((p) => ({
      "@type": "Question",
      name: p.sporsmal,
      acceptedAnswer: { "@type": "Answer", text: p.svar },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * BreadcrumbList.
 *
 * DETTE ER DEN ENE MARKERINGEN PÅ SIDEN SOM FAKTISK GIR ET RICH RESULT.
 * Google viser fortsatt brødsmuler i søkeresultatet — de erstatter den grå
 * URL-linja med en klikkbar sti. FAQ-funksjonen er død (se A41), men denne
 * lever, og den er dokumentert i Googles egen strukturerte data-oversikt.
 *
 * Den gjør to ting for et kundecase: den forteller Google at
 * `/vart-arbeid/egon` hører til `/vart-arbeid`, og den gir en språkmodell
 * hierarkiet uten å måtte gjette det ut av URL-en.
 *
 * `item` utelates på siste ledd. Det er Googles egen anbefaling — det siste
 * leddet ER den aktuelle siden, og en lenke til seg selv er støy.
 */
export function BrodsmuleSchema({
  ledd,
}: {
  ledd: { navn: string; sti?: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: ledd.map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: l.navn,
      ...(l.sti ? { item: `${basisUrl()}${l.sti}` } : {}),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Ett kundecase som Article.
 *
 * SCHEMA.ORG HAR INGEN «CaseStudy»-TYPE. Article er det nærmeste som
 * finnes og som faktisk blir lest. Alternativet — CreativeWork — er så
 * generisk at det ikke sier noe.
 *
 * `about` er kunden som egen Organization. Det er hele poenget for AEO:
 * spørsmålet en språkmodell får er «hvem lager innhold for Egon», ikke
 * «hva heter Reflektors caser». Uten `about` er kundenavnet bare et ord i
 * en overskrift; med den er det en entitet knyttet til vår.
 *
 * `author` og `publisher` peker på Reflektor via @id, så entiteten ikke
 * gjentas. Det er samme grep som TjenesteSchema bruker.
 *
 * INGEN aggregateRating, ingen oppdiktet dato. Vi vet når vi hentet
 * tallene, ikke når siden ble skrevet, og en `datePublished` vi ikke kan
 * belegge ville vært en påstand for maskiner vi ikke ville tort å skrive
 * for mennesker.
 *
 * SPØRSMÅLET ER STILT OG AVGJORT 16.12.2026. Ahrefs melder det som
 * «Article page missing machine-readable dates» på begge casene, og som
 * en Google-feil for rike resultater på /vart-arbeid/soulcake. Datoen
 * sidene gikk live finnes i prosjekthistorikken og kunne vært brukt.
 * Pål valgte å la feltet stå tomt. Legg den ikke inn fordi en rapport
 * ber om den — varselet er kjent og akseptert.
 */
export function KundecaseSchema({
  tittel,
  beskrivelse,
  sti,
  kunde,
}: {
  tittel: string;
  beskrivelse: string;
  sti: string;
  kunde: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: tittel,
    description: beskrivelse,
    url: `${basisUrl()}${sti}`,
    inLanguage: "nb-NO",
    author: REFLEKTOR,
    publisher: REFLEKTOR,
    about: { "@type": "Organization", name: kunde },
    isPartOf: {
      "@type": "CollectionPage",
      name: "Vårt arbeid",
      url: `${basisUrl()}/vart-arbeid`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Folkene, som `Person` knyttet til Reflektor.
 *
 * DETTE ER ET ENTITETSSIGNAL, ikke et rich result. Google viser ingen
 * ansattliste i søkeresultatet, og det er ikke poenget. Poenget er at
 * `employee` er den eneste maskinlesbare måten å si at disse fire menneskene
 * hører til dette selskapet — og «hvem jobber i Reflektor» er nøyaktig den
 * typen spørsmål en svarmotor får og besvarer fra JSON-LD, ikke fra HTML.
 *
 * `jobTitle` er rollene slik de står synlig på siden. Ingen e-post, ingen
 * bilder, ingen profilsider: markeringen skal ikke påstå mer enn siden viser.
 *
 * Markeringen henger på Organization via @id, så entiteten ikke gjentas.
 */
export function TeamSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${basisUrl()}/om-oss`,
    mainEntity: {
      ...REFLEKTOR,
      employee: omoss.team.ansatte.map((a) => ({
        "@type": "Person",
        name: a.navn,
        jobTitle: a.rolle,
        worksFor: REFLEKTOR,
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Article-markering for et blogginnlegg.
 *
 * `datePublished` er den EKTE datoen fra Squarespace. Ferskhet er en
 * siteringsfaktor — 83 % av AI-siteringer på kommersielle søk går til sider
 * oppdatert siste 12 måneder — men en dato vi flytter for å se ferskere ut
 * er en usann påstand for maskiner vi ikke ville tort å skrive for
 * mennesker. Samme regel som KundecaseSchema følger.
 *
 * Ingen `dateModified`. Vi vet når teksten ble publisert på Squarespace, og
 * vi vet når den ble flyttet hit — men en flytting er ikke en revisjon, og
 * å markere den som det ville vært å jukse med nettopp det signalet.
 */
export function ArtikkelSchema(props: Artikkelmarkering) {
  const data = artikkelMarkering(props);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Én film som VideoObject.
 *
 * LAGT TIL 27.09.2026. Sto som «implementeres først når thumbnail-filer
 * finnes (vedlegg A 11)» i hodet på denne fila. De finnes nå — hvert klipp
 * i public/ har sitt eget posterbilde, lagt inn da klippene ble hentet fra
 * Dropbox — så begrunnelsen for å utsette den er borte.
 *
 * HVORFOR DEN ER VERDT DET: nettstedet selger video, og en språkmodell som
 * leser siden uten denne markeringen ser en `<video>`-tagg uten å få vite at
 * filmen ER produktet. Med den er filmen en entitet med varighet, motiv og
 * produsent.
 *
 * TRE FILMER, IKKE TJUE. Bare filmer som betyr noe hver for seg: reklame-
 * filmen på /reklamefilm, og klippet i hvert kundecase. Klippene i
 * «Fra arbeidet»-rutenettene og i reel-veggen er kuraterte utsnitt uten
 * egen tittel — tjue VideoObject-er med alt-tekst som navn er støy, ikke
 * signal, og Google behandler det som det.
 *
 * uploadDate ER PÅKREVD FRA 08.10.2026. Her sto det at vi ikke visste når
 * filmene ble publisert, og at en dato vi ikke kan belegge ikke skrives.
 * Regelen står — det var kildene som manglet, ikke datoene. Atten
 * VideoObject på sju sider gikk uten feltet, og Search Console svarte med
 * «URL is on Google, but has issues»: uten `uploadDate` gir Google ingen
 * videoresultater i det hele tatt, og da er resten av markeringen uten
 * virkning i søk.
 *
 * HVER DATO ER BELAGT, ikke gjettet: enten står måneden i teksten på siden,
 * eller så er det første commit der filmfilen kom inn i repoet. Hvilken som
 * gjelder for hvilken film står i docs/videodatoer.md.
 *
 * `duration` er målt med ffmpeg på filene i public/, ikke gjettet.
 */
export function FilmSchema({
  navn,
  beskrivelse,
  sti,
  sekunder,
  sidesti,
  plakat,
  publisert,
  transkripsjon,
}: {
  navn: string;
  beskrivelse: string;
  /** Uten filendelse, slik Klipp tar den: «/reels/peppes-reklamefilm». */
  sti: string;
  sekunder: number;
  /**
   * Når filmen ble publisert første gang, ISO 8601 med tidssone.
   *
   * PÅKREVD FRA 08.10.2026, OG DET ER HELE POENGET MED TYPEN. Her sto
   * feltet som valgfritt, og atten VideoObject på sju sider havnet ute
   * uten det. Google krever `uploadDate` for videoresultater, så de atten
   * sto som «URL is on Google, but has issues» i Search Console og fikk
   * ingen videotreff. En valgfri dato er en dato noen glemmer.
   *
   * DATOEN SKAL KUNNE BELEGGES. Står det en måned i teksten, er det den
   * som gjelder. Ellers er det første commit der filmfilen kom inn i
   * repoet. Ingen gjetting — se docs/videodatoer.md.
   */
  publisert: string;
  /** Siden filmen står på. Gir språkmodellen veien tilbake til kontekst. */
  sidesti: string;
  /**
   * Plakatbildets sti, når det ikke heter det samme som filmen.
   * Omtalevideoen bruker `-poster.jpg`, resten bruker `.jpg`.
   */
  plakat?: string;
  /** Hele det som blir sagt. Gjør filmen søkbar som tekst. */
  transkripsjon?: string;
}) {
  const base = basisUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: navn,
    description: beskrivelse,
    thumbnailUrl: `${base}${plakat ?? `${sti}.jpg`}`,
    contentUrl: `${base}${sti}.mp4`,
    duration: `PT${sekunder}S`,
    inLanguage: "nb-NO",
    isFamilyFriendly: true,
    uploadDate: publisert,
    ...(transkripsjon ? { transcript: transkripsjon } : {}),
    creator: REFLEKTOR,
    productionCompany: REFLEKTOR,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${base}${sidesti}` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Kontaktsiden som ContactPage.
 *
 * LAGT TIL 01.10.2026 i SEO-gjennomgangen før lansering. Siden hadde bare
 * BreadcrumbList — altså visste en maskin hvor den lå, men ikke hva den er.
 *
 * `mainEntity` PEKER PÅ ORGANISASJONEN med samme `@id` som forsiden bruker.
 * Da er telefonnummeret og adressen på denne siden det samme ENTITETEN har,
 * og ikke en ny organisasjon med samme navn. NAP-konsistens er ett av de
 * fire punktene AGENTS.md sier synligheten faktisk krever, og dette er den
 * siden Google viser for «reflektor kontakt».
 */
export function KontaktSchema() {
  const base = basisUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${base}/kontaktoss`,
    name: "Kontakt Reflektor",
    inLanguage: "nb-NO",
    mainEntity: REFLEKTOR,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * En kundeomtale som Review.
 *
 * LAGT TIL 01.10.2026, sammen med omtalevideoen fra Soulcake.
 *
 * INGEN `reviewRating`. Ragnhild har ikke gitt en karakter, og et tall vi
 * finner på ville vært nettopp det markeringen er ment å hindre. Google
 * viser ikke stjerner uten rating — det er greit. Verdien her er at en
 * språkmodell som blir spurt «hva sier kundene om Reflektor» finner et
 * sitat med navn på, og ikke bare brødtekst.
 *
 * STÅR LØST, IKKE INNE I ORGANIZATION. Organisasjonsmarkeringen har ett
 * `@id` som gjelder hele nettstedet; omtalen hører til én side. `itemReviewed`
 * peker på organisasjonen med samme `@id`, så grafen henger sammen likevel.
 */
export function OmtaleSchema({
  tekst,
  forfatter,
}: {
  tekst: string;
  forfatter: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: REFLEKTOR,
    author: { "@type": "Person", name: forfatter },
    reviewBody: tekst,
    inLanguage: "nb-NO",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * En oversiktsside som CollectionPage med ItemList.
 *
 * LAGT TIL 27.09.2026. /vart-arbeid og /blogg hadde bare BreadcrumbList —
 * altså visste en maskin hvor sidene lå i hierarkiet, men ikke at de ER
 * lister, eller hva de lister. En språkmodell som blir spurt «hvilke kunder
 * har Reflektor jobbet for» måtte hente svaret fra lenketekster.
 *
 * `url` OG `name` PÅ HVERT LEDD, ikke bare url. Et ItemList med bare URL-er
 * tvinger en ny henting per ledd for å finne ut hva de er. Navnet gjør
 * listen selvforklarende i ett svar.
 *
 * REKKEFØLGEN ER DEN SIDEN VISER. `position` er ikke en rangering, den er
 * leserekkefølgen — og den skal stemme med det et menneske ser, ellers er
 * markeringen en annen side enn siden.
 */
export function OversiktSchema({
  navn,
  beskrivelse,
  sti,
  ledd,
}: {
  navn: string;
  beskrivelse: string;
  sti: string;
  ledd: { navn: string; sti: string }[];
}) {
  const base = basisUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${base}${sti}`,
    name: navn,
    description: beskrivelse,
    inLanguage: "nb-NO",
    isPartOf: NETTSTED,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: ledd.length,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: ledd.map((l, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: l.navn,
        url: `${base}${l.sti}`,
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * WebPage: selve siden som entitet, koblet til organisasjonen.
 *
 * LAGT TIL 29.09.2026 for /kjeder. De andre tjenestesidene har Service og
 * BreadcrumbList, men ingen WebPage, og det har holdt: Service sier hva vi
 * tilbyr, brødsmulene sier hvor siden ligger.
 *
 * Her er det verdt det likevel. /kjeder finnes fordi Google AI Mode ikke
 * hentet Reflektor da en kjede spurte. `about` og `mentions` gjør det
 * eksplisitt hvilke entiteter siden handler om — kjedene ved navn — i
 * stedet for å la det ligge i brødteksten. Det er hele grepet siden er
 * bygget for.
 *
 * `isPartOf` og `publisher` peker på Organization via @id. Entiteten
 * gjentas ikke — den eies av forsiden. Se hodet på denne fila.
 */
export function SideSchema({
  navn,
  beskrivelse,
  sti,
  handlerOm,
}: {
  navn: string;
  beskrivelse: string;
  sti: string;
  /** Entitetene siden handler om. Her: kjedene, ved navn. */
  handlerOm?: string[];
}) {
  const base = basisUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${base}${sti}`,
    url: `${base}${sti}`,
    name: navn,
    description: beskrivelse,
    inLanguage: "nb-NO",
    isPartOf: NETTSTED,
    publisher: REFLEKTOR,
    ...(handlerOm && handlerOm.length > 0
      ? {
          about: handlerOm.map((navn) => ({
            "@type": "Organization",
            name: navn,
          })),
        }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/* ────────────────── JOBPOSTING PÅ /jobb (30.11.2026) ─────────────────── */

/**
 * Stillingsannonsen som strukturerte data.
 *
 * HVORFOR DEN ER VERDT DET, når FAQPage ikke er det: JobPosting er en av de
 * få markeringene Google fortsatt gir et eget resultat for. Den kan løfte
 * annonsen inn i jobbkortene øverst i søket, og det er en helt annen
 * synlighet enn en blå lenke på side to. Reflektor ansetter rundt to i
 * året, og siden står åpen hele tiden — da er dette den rimeligste
 * rekrutteringskanalen som finnes.
 *
 * `datePosted` MÅ HOLDES FERSK. Google slutter å vise annonser som har
 * ligget lenge, og en annonse uten `validThrough` faller ut etter en stund
 * uansett. Datoen leses derfor fra `jobb.publisert` i innholdsfila, med en
 * kommentar der om at den skal flyttes når stillingen lyses ut på nytt.
 * Her sto det et øyeblikk `new Date()`, som ville gjort hver eneste
 * utrulling til en «ny» annonse — det er nøyaktig det Google kaller
 * misbruk.
 *
 * `directApply: true` FORDI SKJEMAET STÅR PÅ SIDEN. Google skiller på om
 * søkeren kan søke der hun lander, eller om hun sendes videre. Vi er det
 * første.
 *
 * INGEN LØNN. `baseSalary` er valgfritt, og vi har ikke tallet. Å gjette
 * ville vært å publisere en lønn Reflektor ikke har bestemt.
 */
export function JobbSchema({
  tittel,
  beskrivelse,
  sti,
  publisert,
}: {
  tittel: string;
  beskrivelse: string;
  sti: string;
  /** ISO-dato. Se `jobb.publisert`. */
  publisert: string;
}) {
  const base = basisUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "@id": `${base}${sti}#stilling`,
    title: tittel,
    description: beskrivelse,
    datePosted: publisert,
    employmentType: "FULL_TIME",
    directApply: true,
    url: `${base}${sti}`,
    /*
      INGEN `inLanguage` HER. Fjernet 16.12.2026 etter at Ahrefs meldte
      schema.org-feil på /jobb.

      JobPosting er en Intangible, ikke et CreativeWork, og `inLanguage`
      hører til CreativeWork. Egenskapen var altså ikke gyldig på dette
      objektet, og en validator som forkaster den, forkaster objektet den
      sto i. Språket står uansett i `html lang` og i `description`.
    */
    hiringOrganization: {
      "@type": "Organization",
      "@id": `${base}/#organisasjon`,
      name: site.navn,
      sameAs: base,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Tvetenveien 162",
        postalCode: "0671",
        addressLocality: site.kontakt.sted,
        addressCountry: "NO",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
