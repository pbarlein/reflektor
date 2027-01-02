/**
 * /om-oss.
 *
 * TEKSTEN ER MIGRERT ORDRETT fra www.reflektor.no/om-oss, hentet 17.09.2026.
 * Den nye siden var en overskrift, ingressen fra site.ts og en TODO som sa
 * «avventer tekst fra Reflektor». Teksten ventet ikke — den sto publisert.
 *
 * ÉN ENESTE ENDRING er gjort i ordlyden: «30 000 kr/ mnd» er satt til
 * «30 000 kr/mnd». Mellomrommet er en skrivefeil, og AGENTS.md fastsetter
 * skrivemåten.
 *
 * HVA EN «OM OSS» FAKTISK GJØR PÅ EN SIDE SOM SELGER ET ABONNEMENT:
 * den svarer på «hvem står bak, og blir de her neste år». Det er derfor
 * folkene har navn og roller, og derfor historien om hvorfor selskapet ble
 * spisset står med — den forklarer hvorfor produktet ser ut som det gjør.
 * En verdiliste ville ikke gjort noen av delene.
 *
 * TEAMET ER FIRE NAVN MED ROLLER, og det er et entitetssignal like mye som
 * et tillitssignal: `Person` knyttet til `Organization` er noe en
 * språkmodell kan gjengi. Dagens personsider hadde alle tittelen
 * «Contact 1» — se kontekst.md — så her finnes det ingenting å migrere
 * utover navn og rolle.
 */

export type Ansatt = {
  navn: string;
  rolle: string;
  /**
   * Portrett i public/bilder/team/.
   *
   * LAGT TIL 27.09.2026. Siden sto med navn og rolle alene, og kommentaren i
   * page.tsx forklarte hvorfor: det fantes ingen godkjente portretter, og et
   * grått plassholderhode er verre enn ingenting på nettopp den siden som
   * skal bygge tillit. Pål delte fire studioportretter fra Dropbox, og da
   * faller den begrunnelsen bort.
   *
   * Filene er skalert til 900x1200 og strippet for metadata. Originalene var
   * 10–18 MB rett fra kamera og hadde GPS-posisjon i EXIF, som ikke skal
   * ligge på en nettside.
   *
   * To av dem lå allerede i repoet fra 15.09, ubrukte og på 2000x3000 — rundt
   * 1 MB hver, altså ti ganger disse. Samme opptak, samme personer.
   * Erstattet, så det finnes ett sett og ikke to.
   */
  bilde: string;
};

export const omoss = {
  /*
   * «SoMe-byrået» ER TATT UT 04.10.2026. Ordet eies av forsiden alene — se
   * søkeordkartet i docs/sidearkitektur.md. Siden handler om folkene, og
   * det er det tittelen sier nå.
   */
  metaTittel: "Om oss – folkene bak Reflektor i Oslo",
  metaBeskrivelse:
    "Reflektor er et SoMe-byrå i Oslo. Én produksjonsdag i måneden, publisering to ganger i uka på Instagram og Facebook – innhold som kan brukes på alle flater.",

  h1: "Folkene som sørger for at det faktisk blir produsert og postet.",
  ingress:
    "Reflektor er et SoMe-byrå i Oslo. Vi holder bedrifter synlige på Instagram og Facebook gjennom et fast månedlig samarbeid: én produksjonsdag, to poster i uka. Alt vi produserer er on-brand og med høy produksjonskvalitet – og kan derfor brukes på tvers av betalte og organiske kanaler, nettsider, skjermer og plakater.",

  prinsipper: {
    tittel: "Slik jobber vi",
    punkter: [
      {
        tittel: "Rytme slår skippertak",
        tekst:
          "Én produksjonsdag i måneden. Publisering to ganger i uka, 52 uker i året.",
      },
      {
        tittel: "Full åpenhet",
        tekst:
          "Fast pris – 30 000 kr/mnd. Ingen bindingstid utover oppsigelsesfrist. Fri bruk av alt innhold som leveres.",
      },
      {
        /*
         * SETNING TO LAGT TIL 01.01.2027, ordrett fra Pål. Den er hele
         * koblingen mellom dette prinsippet og /annonsevideo: prinsippet
         * sier at organisk er kompasset for det betalte, og den nye
         * setningen sier hva vi faktisk gjør med det.
         *
         * Lenketeksten må stå ORDRETT i `tekst`. `delAvsnitt` finner den
         * der, og en test vokter at den finnes — samme mønster som FAQ-en
         * og CTA-en lenger nede på siden bruker.
         */
        tittel: "Organisk som kompass",
        tekst:
          "Prestasjonen på organiske poster er en løpende A/B-test av hva som bør prioriteres i deres betalte kanaler. Vi vet også hva som skal til for å skalere betalt annonsering på Google og Meta. Derfor lager vi innhold som annonsebyrået eller markedsteamet deres kan bruke videre.",
        lenker: [
          {
            tekst:
              "innhold som annonsebyrået eller markedsteamet deres kan bruke",
            sti: "/annonsevideo",
          },
        ],
      },
    ],
  },

  historie: {
    tittel: "Hvorfor vi jobber slik",
    avsnitt: [
      "Reflektor startet som produksjonsselskap. Gjennom årene har vi levert foto, video og kampanjer for alt fra restauranter til sportskjeder. Erfaringen fra de årene er at jevn publisering gir mer igjen over tid enn enkeltproduksjoner, uansett hvor gode de er.",
      "Derfor la vi om hele selskapet rundt det. I dag produserer vi film og bilder til faste kunder hver måned, i deres eget uttrykk.",
    ],
  },

  team: {
    tittel: "Team Reflektor",
    /*
     * REKKEFØLGEN ER DAGENS SIDES, ikke alfabetisk og ikke etter rang.
     * De tre produsentene står først og CEO sist. Det er et valg noen har
     * tatt, og det sier noe: dette er folkene kunden faktisk møter.
     */
    ansatte: [
      {
        navn: "Magne Finseth da Fonseca",
        rolle: "Produsent og kundeansvarlig",
        bilde: "magne-finseth-da-fonseca",
      },
      {
        navn: "Henrik Holthe",
        rolle: "Produsent og kundeansvarlig",
        bilde: "henrik-holthe",
      },
      {
        navn: "Viktor Norén",
        rolle: "Produsent og kundeansvarlig",
        bilde: "viktor-noren",
      },
      { navn: "Pål Barlein", rolle: "CEO", bilde: "pal-barlein" },
    ] satisfies Ansatt[],
  },

  cta: {
    tittel:
      "Vi lager komplett strategiforslag til SoMe i løpet av 3 virkedager",
    tekst:
      "Lyst til å møte oss? Book en uforpliktende prat. Vi holder til i Oslo og filmer mest der og innenfor rundt en times kjøring, og i hele landet når dere trenger det. Fortell oss om bedriften din, og vi lager et komplett strategiforslag til SoMe i løpet av 3 virkedager. Sammen planlegger vi første shoot og kommer i gang på kort tid!",

    /**
     * «Book en uforpliktende prat» var ren tekst fram til 07.12.2026.
     * Setningen ber om en handling, og det fantes ingen vei til den herfra.
     *
     * /book er bookingkalenderen. Den er en Bulk Redirect i Vercel og ikke
     * en rute i dette repoet — se kommentaren over /booking i
     * next.config.ts, og unntaket i scripts/lenkesjekk.ts.
     *
     * KNAPPEN ER BORTE, og det er grunnen til at feltet `knapp` er fjernet.
     * Her sto «Få et strategiforslag» med lenke til /#kontakt. Skjemaet
     * står nå i samme boks, så knappen pekte forbi det den ba om.
     */
    lenker: [{ tekst: "Book en uforpliktende prat", sti: "/book" }],
  },
};
