/**
 * /jobb — teksten på søknadssiden.
 *
 * ALT HER ER BYGGET AV FAKTA SOM ALLEREDE STÅR PÅ NETTSTEDET: site.ts,
 * tilbudet, FAQ-svarene om utstyr og produksjonsdagen, og Gaselle-statusen
 * fra `site.omOss`. Ingenting er funnet på. Det betyr samtidig at siden
 * IKKE sier noe om lønn, oppstart, antall ansatte eller betingelser — de
 * tallene finnes ikke noe sted jeg kan lese dem, og en stillingsannonse som
 * gjetter på lønn er verre enn en som tier.
 *
 * SIDEN ER `noindex` OG STÅR IKKE I SITEMAPET. «Anonymt i footeren» var
 * bestillingen: lenka står der den som leter finner den, men siden blir
 * ikke en Google-treff for «jobb i Reflektor», og den dukker ikke opp i
 * AI-svar om hva Reflektor er. Se src/app/jobb/page.tsx for bryteren.
 */

export const jobb = {
  sti: "/jobb",
  lenketekst: "Søk jobb i Reflektor",

  tittel: "Søk jobb i Reflektor",
  beskrivelse:
    "Vi ser etter en innholdsprodusent på fulltid i Oslo. Send inn arbeid " +
    "du har laget, så ser vi på det.",

  /** Står rett under h1. To avsnitt, ikke mer. */
  ingress: [
    "Reflektor er et SoMe-byrå i Oslo. Vi reiser ut til kundene, filmer en " +
      "produksjonsdag i måneden, og klipper og publiserer innholdet selv. " +
      "Bakgrunnen vår er foto- og videoproduksjon, og vi ble kåret til " +
      "Gaselle-bedrift av Dagens Næringsliv i 2025.",
    "Vi ser etter en innholdsprodusent på fulltid. Skjemaet under tar fem " +
      "minutter. Vi leser alt, og vi svarer.",
  ],

  /** «Dette er jobben» — hva dagen faktisk består av. */
  jobben: {
    tittel: "Dette er jobben",
    punkter: [
      "Du kjører ut til kunden og gjennomfører produksjonsdagen selv: " +
        "kjøreplan, foto, video og lyd.",
      "Du klipper og fargekorrigerer det du har filmet.",
      "Du publiserer til Instagram og Facebook, to ganger i uka.",
      "Du er med på enkeltprosjekter: reklamefilm, bedriftsfilm, employer " +
        "branding og dekning av arrangementer.",
    ],
    /*
      UTSTYRET STÅR HER FORDI DET ER ET SVAR PÅ ET SPØRSMÅL ALLE STILLER.
      FAQ-en sier det samme til kundene: «Vi stiller med alt: kamera,
      objektiver, lys, lyd, stativ og kjøreplan.» Da skal ikke en søker
      måtte lure på om hun må ha eget kamera — og skjemaet spør derfor
      heller ikke om det.
    */
    etterord:
      "Du trenger ikke eget utstyr. Vi stiller med kamera, objektiver, lys, " +
      "lyd og stativ.",
  },

  /** Kravene. De samme fem som skjemaet spør om, i samme rekkefølge. */
  krav: {
    tittel: "Krav til stillingen",
    punkter: [
      "Du snakker og skriver norsk flytende. Produksjonsdagene foregår hos " +
        "kunden, på norsk.",
      "Du behersker engelsk i arbeid.",
      "Du har førerkort klasse B. Utstyret skal fraktes ut til kunden.",
      "Du har erfaring som frilanser.",
      "Du har erfaring fra innholdsbyrå eller produksjonsselskap.",
    ],
  },

  /** Over skjemaet. Forklarer hvorfor vi ber om lenker og ikke om CV. */
  skjema: {
    tittel: "Søk her",
    ingress:
      "Vi ber ikke om CV og vi tar ikke imot vedlegg. Vi vil se arbeid. " +
      "Legg ved minst én lenke til noe du har laget — resten av skjemaet " +
      "er korte valg.",
  },

  /**
   * Personvern, rett over send-knappen.
   *
   * STÅR HER OG IKKE BARE I PERSONVERNERKLÆRINGEN. Erklæringen er migrert
   * ordrett fra dagens side og handler om kunder og leads; søkere er en ny
   * behandling. Den korte versjonen hører uansett hjemme ved knappen — det
   * er der spørsmålet stilles.
   *
   * SEKS MÅNEDER ER ET LØFTE. Det følger lagringsbegrensningen i GDPR, og
   * det er Reflektor som må holde det. Endres praksis, endres denne
   * setningen.
   */
  personvern:
    "Søknaden sendes som e-post til Pål Barlein. Vi lagrer den ikke i noe " +
    "annet system, og vi deler den ikke. Søknader vi ikke går videre med, " +
    "slettes senest etter seks måneder. Vil du at vi sletter den før det, " +
    "send en e-post til pal@reflektor.no.",

  /** Kvitteringssiden. */
  kvittering: {
    tittel: "Søknaden er sendt",
    avsnitt: [
      "Takk. Den ligger nå i innboksen til Pål, og vi leser alle søknader.",
      "Har du glemt noe, eller vil du legge ved mer arbeid, send en e-post " +
        "til pal@reflektor.no.",
    ],
  },
} as const;
