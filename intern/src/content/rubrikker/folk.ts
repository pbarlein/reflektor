import type { Rubrikk } from "../rubrikktype.ts";

/**
 * Folk og fag.
 *
 * Denne kategorien handler om hvordan man blir god her, hvordan man hjelper
 * andre å bli det, og hva som holder folk gående over tid. Den er skrevet
 * mot etablert forskning der den finnes — særlig på onboarding og på
 * motivasjon — fordi det er et felt med usedvanlig mye synsing i omløp.
 */
export const FOLK: readonly Rubrikk[] = [




  {
    slug: "stolthet-og-standard",
    nr: 5,
    tittel: "Stolthet og standard",
    sammendrag:
      "Hva som skiller noe som er godt nok fra noe vi vil sette navnet vårt på — og hvorfor den forskjellen er verdt tiden den koster.",
    kategori: "standard",
    medie: {
      type: "bilde",
      fil: "arbeid/mat1-1600",
      alt: "Fire personer i arbeidstøy samlet i et produksjonslokale",
    },
    oppdatert: "2026-09-22",
    godkjent: false,
    ansvarlig: "Daglig leder",
    prioritet: 72,
    oppsummering: [
      {
        tekst: "Standarden er den dårligste vi slipper gjennom",
        anker: "standard",
      },
      { tekst: "Fem ting som aldri går ut", anker: "aldri" },
      { tekst: "Når godt nok faktisk er godt nok", anker: "godt-nok" },
    ],
    innhold: [
      {
        type: "seksjon",
        id: "standard",
        tittel: "Standarden er den dårligste",
      },
      {
        type: "avsnitt",
        tekst:
          "En bedrifts kvalitetsnivå er ikke det beste den har levert. Det er det dårligste den har sluppet gjennom. Kunden husker ikke snittet — de husker den ene videoen som var uskarp, og de lurer på om neste blir sånn.",
      },
      {
        type: "avsnitt",
        tekst:
          "Dette er ikke bare et ordtak. Baumeister og kollegene gikk i 2001 gjennom forskningen på tvers av hverdagshendelser, relasjoner, inntrykk av andre mennesker og læring, og fant det samme overalt: negative hendelser veier tyngre enn positive av samme størrelse. Negative inntrykk dannes raskere, huskes bedre og er vanskeligere å endre enn positive.",
      },
      {
        type: "avsnitt",
        tekst:
          "Regnestykket for oss blir ubehagelig enkelt. Ni gode videoer og én dårlig er ikke ni minus én. Den dårlige teller mer, den sitter lenger, og den er det kunden nevner når noen spør hvordan det går med byrået deres.",
      },
      { type: "seksjon", id: "aldri", tittel: "Fem ting som aldri går ut" },
      {
        type: "sjekkliste",
        tittel: "Uansett tidspress",
        punkter: [
          "Uskarpt hovedmotiv",
          "Lyd med romklang eller støy som kunne vært unngått",
          "Feilstavet tekst eller feil navn",
          "Video som er beskåret feil så noe viktig er borte",
          "Innhold som viser noe kunden ikke ville vist — rot, tomme lokaler, ansatte som ikke vet de er med",
        ],
      },
      { type: "seksjon", id: "godt-nok", tittel: "Når godt nok er godt nok" },
      {
        type: "avsnitt",
        tekst:
          "Det finnes også en motsatt felle. Å bruke to timer ekstra på en video ingen ser forskjell på, mens køen tømmes og rytmen ryker, er ikke høy standard — det er dårlig prioritering.",
      },
      {
        type: "avsnitt",
        tekst:
          "Skillet er enkelt: kvalitet som seeren merker, er verdt tid. Kvalitet bare vi merker, er verdt lite. Listen over er det seeren merker.",
      },
      {
        type: "sitat",
        tekst:
          "Det som gjør at en kunde blir, er sjelden den beste videoen. Det er at det aldri kommer en dårlig en.",
        kilde: "Utkast — til diskusjon",
      },
    ],
    kilder: [
      {
        tittel:
          "Baumeister, Bratslavsky, Finkenauer & Vohs (2001): Bad is stronger than good. Review of General Psychology 5(4), 323–370",
        url: "https://doi.org/10.1037/1089-2680.5.4.323",
        sjekket: "2026-09-22",
      },
    ],
  },

  {
    slug: "naar-du-star-fast",
    nr: 6,
    tittel: "Når du står fast",
    sammendrag:
      "Alle står fast. Det som skiller folk er hvor lenge de blir stående før de spør. Her er når og hvordan.",
    kategori: "standard",
    medie: {
      type: "bilde",
      fil: "arbeid/kafe2-vegg",
      alt: "Person i rosa hettegenser utendørs med armene hevet",
    },
    oppdatert: "2026-09-22",
    godkjent: false,
    ansvarlig: "Produsent",
    prioritet: 64,
    oppsummering: [
      { tekst: "Tjue minutter, så spør", anker: "tjue" },
      { tekst: "Slik spør du så du får et svar", anker: "hvordan" },
      { tekst: "Er du på lokasjon: ring", anker: "lokasjon" },
      { tekst: "Hvorfor terskelen for å spørre er for høy", anker: "terskel" },
    ],
    innhold: [
      { type: "seksjon", id: "tjue", tittel: "Tjue minutter" },
      {
        type: "avsnitt",
        tekst:
          "En brukbar regel: prøv selv i tjue minutter, så spør. Kortere, og du lærer ingenting. Lenger, og du bruker en time på noe en kollega løser på to minutter.",
      },
      { type: "seksjon", id: "hvordan", tittel: "Hvordan du spør" },
      {
        type: "avsnitt",
        tekst:
          "Si hva du prøver å oppnå, hva du har prøvd, og hva som skjedde. Det holder med tre setninger. «Får ikke til lyden» krever tre spørsmål tilbake før noen kan hjelpe, mens «prøver å få ren lyd i et lokale med ventilasjon, har flyttet mikrofonen nærmere, fortsatt brumming» kan besvares med en gang.",
      },
      { type: "seksjon", id: "lokasjon", tittel: "På lokasjon: ring" },
      {
        type: "avsnitt",
        tekst:
          "Står du hos en kunde og noe er galt, ring. Ikke send melding og vent. Tiden er dyrere der enn noe annet sted, og en kunde som ser at du løser det raskt, opplever det som kompetanse — ikke som et problem.",
      },
      {
        type: "merknad",
        tekst:
          "Det er alltid greit å ringe. Ingen her kommer til å synes at du forstyrret.",
      },
      {
        type: "seksjon",
        id: "terskel",
        tittel: "Hvorfor terskelen er for høy",
      },
      {
        type: "avsnitt",
        tekst:
          "Grunnen til at folk venter for lenge, er sjelden at de er sta. Den er at de tror de er til bry. Flynn og Bohns målte dette direkte: folk undervurderte med opptil femti prosent hvor sannsynlig det var at andre ville si ja til en direkte forespørsel om hjelp.",
      },
      {
        type: "avsnitt",
        tekst:
          "Forklaringen de fant, er verdt å kjenne. Den som spør, tenker på hva det koster den andre å si ja — tid, avbrudd, bry. Den som blir spurt, kjenner mest på hva det koster å si nei. Derfor sier folk ja langt oftere enn vi regner med, og derfor er kollegaen din mindre irritert enn du frykter.",
      },
      {
        type: "avsnitt",
        tekst:
          "Det har en konsekvens som går begge veier. Du skal spørre tidligere enn det føles naturlig. Og når noen spør deg, skal du huske at de brukte mer mot på det enn du tror.",
      },
    ],
    kilder: [
      {
        tittel:
          "Flynn & Lake (2008): If you need help, just ask — underestimating compliance with direct requests for help. Journal of Personality and Social Psychology 95(1), 128–143",
        url: "https://doi.org/10.1037/0022-3514.95.1.128",
        sjekket: "2026-09-22",
      },
    ],
  },
];
