/**
 * /jobb — teksten på søknadssiden.
 *
 * INNHOLDET ER BESTILT AV PÅL 30.11.2026, og substansen er hans: målet om
 * å være det beste stedet å jobbe for kreative folk, tidstyvene i en
 * frilansers hverdag, den trygge arbeidsplassen med store merkevarer, og de
 * tre verdiene. Resten er bygget av fakta som allerede står på nettstedet —
 * Gaselle-statusen fra `site.omOss`, produksjonsdagen og kanalene fra
 * tilbudet.
 *
 * SIDEN STÅR ÅPEN HELE ÅRET (bestilt 30.11.2026). Reflektor ansetter rundt
 * to innholdsprodusenter i året, og siden er skrevet for å være sann også i
 * månedene mellom. Derfor står det ingen søknadsfrist her, ingen «ledig
 * stilling», og ingenting som blir feil den dagen den siste er ansatt. Det
 * er et krav til hver setning som legges til senere.
 *
 * SIDEN SIER FORTSATT INGENTING OM LØNN ELLER OPPSTART. De tallene finnes
 * ikke noe sted jeg kan lese dem, og en stillingsannonse som gjetter på
 * lønn er verre enn en som tier.
 *
 * INGENTING OM UTSTYR. Bestilt 30.11.2026: «ikke nevn det i det hele tatt».
 * Her sto «du trenger ikke eget utstyr» — en setning som svarte på et
 * spørsmål ingen hadde stilt, og som dermed gjorde det til et spørsmål.
 *
 * SIDEN ER `noindex` OG STÅR IKKE I SITEMAPET. «Anonymt i footeren» var
 * bestillingen: lenka står der den som leter finner den, men siden blir
 * ikke en Google-treff for «jobb i Reflektor», og den dukker ikke opp i
 * AI-svar om hva Reflektor er. Se src/app/jobb/page.tsx for bryteren.
 */

export const jobb = {
  sti: "/jobb",
  lenketekst: "Søk jobb i Reflektor",

  /**
   * Stikktittelen over h1.
   *
   * STO «LEDIG STILLING» TIL 30.11.2026. Siden skal være åpen hele året —
   * Reflektor ansetter rundt to innholdsprodusenter i året — og «ledig
   * stilling» er sant bare i ukene rundt en ansettelse. En stikktittel som
   * er usann halve året er verre enn ingen.
   */
  stikktittel: "Jobb i Reflektor",

  tittel: "Søk jobb i Reflektor",
  beskrivelse:
    "Vi ansetter innholdsprodusenter på fulltid i Oslo og tar imot " +
    "søknader hele året. Fast jobb, store merkevarer, og ingen tid brukt " +
    "på salg og fakturaer.",

  /**
   * Ingressen. Starter med hvorfor faget betyr noe, ikke med hvem vi er.
   *
   * REKKEFØLGEN ER BESTILT AV PÅL 30.11.2026: innholdsproduksjonens verdi
   * først, Reflektor etterpå. En stillingsannonse som åpner med «vi er et
   * byrå i Oslo» ber om oppmerksomhet. En som åpner med hva arbeidet gjør
   * for kundene, gir den.
   */
  ingress: [
    "Folk kjøper fra dem de kjenner og stoler på. Den tilliten bygges med " +
      "innhold, og en historie som treffer gjør mer for en bedrift enn et " +
      "stort annonsebudsjett gjør.",
    "Reflektor er et SoMe-byrå i Oslo. Vi har store merkevarer på " +
      "kundelisten, og vi ble kåret til Gaselle-bedrift av Dagens " +
      "Næringsliv i 2025.",
    "Vi ansetter rundt to innholdsprodusenter i året. Skjemaet under står " +
      "åpent hele året, også i periodene der vi ikke har lyst ut noen " +
      "stilling, for vi vil gjerne vite om deg før vi trenger deg.",
  ],

  /**
   * «Hvorfor jobbe hos oss» — hele grunnen til at en god frilanser skulle
   * ønske seg fast jobb.
   *
   * PÅLS EGNE ORD, 30.11.2026: målet er å være det beste stedet å jobbe for
   * kreative folk som ikke ønsker å bruke tid på salg, økonomi og andre
   * tidstyver i en frilansers hverdag.
   */
  hvorfor: {
    tittel: "Hvorfor jobbe hos oss",
    ingress:
      "Vi har et mål om å være det beste stedet i Norge å jobbe for folk som " +
      "lever av å lage ting. En stor del av det er å ta bort alt som ellers " +
      "stjeler tid fra faget.",
    punkter: [
      "Du slipper å selge. Vi har kundene fra før, og du bruker dagene dine " +
        "på å lage innhold til dem i stedet for å jakte på neste oppdrag.",
      "Du slipper fakturaer, purringer og måneder der du ikke vet hva du " +
        "kommer til å tjene. Lønna kommer på samme dato hver måned.",
      "Du jobber med merkevarer folk kjenner igjen allerede fra første uke.",
      "Du får kolleger som kan det samme som deg. Vi ser på hverandres " +
        "klipp, sier hva vi mener, og blir bedre av det.",
      "Du kommer til å lære mye. Vi produserer hver eneste uke, for mange " +
        "slags kunder, og det er den raskeste måten å vokse i faget på.",
    ],
    etterord:
      "Vi tror folk gjør sitt beste arbeid når de får konsentrere seg om det " +
      "de er gode til. Derfor har vi lagt opp jobben slik.",
  },

  /** «Dette er jobben» — hva dagen faktisk består av. */
  jobben: {
    tittel: "Dette er jobben",
    /*
      LAGET OM 30.11.2026. Punktene sa «du kjører ut og gjennomfører
      produksjonsdagen SELV», og leste som om stillingen var ensom. Den er
      det ikke: dagene planlegges sammen, og det er teamet som står bak
      kjøreplanen den enkelte kjører ut med.

      UTSTYRET ER TATT HELT UT, bestilt samme dag. Her sto «du trenger ikke
      eget utstyr». Setningen svarte på et spørsmål ingen hadde stilt, og
      antydet at det ikke var en selvfølge at vi har det vi trenger. Det er
      det. Da skal det ikke nevnes.
    */
    punkter: [
      "Du planlegger produksjonsdagene sammen med resten av teamet, og når " +
        "vi er ute hos kunden, er det du som styrer dagen.",
      "Du filmer og fotograferer, og du klipper og fargekorrigerer det du " +
        "har laget.",
      "Du publiserer til Instagram og Facebook to ganger i uka.",
      "Du er med på de større prosjektene våre: reklamefilm, bedriftsfilm, " +
        "employer branding og dekning av arrangementer.",
    ],
    etterord:
      "Du jobber selvstendig, men du står aldri alene med noe. Vi legger " +
      "planene sammen, og vi ser på arbeidet til hverandre før det går ut " +
      "til kunden.",
  },

  /**
   * Verdiene. Påls ordlyd 30.11.2026, og rekkefølgen er hans.
   *
   * DE STÅR PÅ JOBBSIDEN OG IKKE PÅ KUNDESIDENE, med vilje: verdier som
   * står i et salgsargument er pynt, verdier som står i en stillingsannonse
   * er et løfte om hva man blir målt på.
   */
  verdier: {
    tittel: "Tre ting vi måles på",
    ingress:
      "Dette er de tre tingene vi vil at kundene skal huske oss for, og det " +
      "er de samme tre vi ser etter hos deg.",
    punkter: [
      {
        navn: "Proaktivitet",
        tekst:
          "Du ser hva som trengs før noen rekker å be om det, og du sier " +
          "ifra når du mener noe kan bli bedre.",
      },
      {
        navn: "Gode forberedelser",
        tekst:
          "Vi planlegger dagen før vi drar ut. Det er som regel " +
          "forberedelsene som avgjør om opptaket blir bra.",
      },
      {
        navn: "Entusiasme",
        tekst:
          "Folk merker med en gang om den som filmer dem har lyst til å " +
          "være der. Det er det som får dem til å slappe av foran kamera.",
      },
    ],
  },

  /** Kravene. De samme fem som skjemaet spør om, i samme rekkefølge. */
  krav: {
    tittel: "Dette ser vi etter",
    punkter: [
      "Du snakker og skriver norsk flytende, siden produksjonsdagene foregår " +
        "ute hos kunden og på norsk.",
      "Du kan jobbe på engelsk når det trengs.",
      "Du har førerkort klasse B, for vi reiser ut til kundene.",
      "Du har jobbet som frilanser.",
      "Du har jobbet i et innholdsbyrå eller et produksjonsselskap.",
    ],
  },

  /** Over skjemaet. Forklarer hvorfor vi ber om lenker og ikke om CV. */
  skjema: {
    tittel: "Søk her",
    ingress:
      "Vi ber ikke om CV, og du trenger ikke skrive en søknad. Vi vil heller " +
      "se hva du har laget. Legg ved minst én lenke til arbeid, så er resten " +
      "korte spørsmål du svarer på med noen klikk. Det tar fem minutter.",
  },

  /**
   * Personvern, rett over send-knappen.
   *
   * STÅR HER OG IKKE BARE I PERSONVERNERKLÆRINGEN. Erklæringen er migrert
   * ordrett fra dagens side og handler om kunder og leads; søkere er en ny
   * behandling. Den korte versjonen hører uansett hjemme ved knappen, for
   * det er der spørsmålet stilles.
   *
   * SEKS MÅNEDER ER ET LØFTE. Det følger lagringsbegrensningen i GDPR, og
   * det er Reflektor som må holde det. Endres praksis, endres denne
   * setningen.
   */
  personvern:
    "Søknaden din går rett til Pål Barlein på e-post. Vi legger den ikke inn " +
    "i noe system, og vi deler den ikke med andre. Vi tar vare på den i " +
    "seks måneder, slik at den er med når vi ansetter neste gang, og så " +
    "sletter vi den. Vil du at vi sletter den før det, er det bare å sende " +
    "en e-post til pal@reflektor.no.",

  /** Kvitteringssiden. */
  kvittering: {
    tittel: "Takk for at du søkte",
    avsnitt: [
      "Søknaden din ligger nå hos Pål, og han leser alle som kommer inn. Du " +
        "hører fra oss uansett hva vi lander på.",
      "Vi ansetter noen ganger i året, så det kan gå litt tid før det " +
        "passer. Søknaden din er med i vurderingen de neste seks månedene.",
      "Kom du på noe du glemte, eller vil du vise oss mer? Send en e-post " +
        "til pal@reflektor.no.",
    ],
  },
} as const;
