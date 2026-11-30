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
 * SIDEN SIER FORTSATT INGENTING OM LØNN, OPPSTART ELLER ANTALL ANSATTE. De
 * tallene finnes ikke noe sted jeg kan lese dem, og en stillingsannonse som
 * gjetter på lønn er verre enn en som tier.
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

  tittel: "Søk jobb i Reflektor",
  beskrivelse:
    "Vi ser etter en innholdsprodusent på fulltid i Oslo. Fast jobb, store " +
    "merkevarer, og ingen tid brukt på salg eller fakturaer.",

  /**
   * Ingressen. Starter med hvorfor faget betyr noe, ikke med hvem vi er.
   *
   * REKKEFØLGEN ER BESTILT AV PÅL 30.11.2026: innholdsproduksjonens verdi
   * først, Reflektor etterpå. En stillingsannonse som åpner med «vi er et
   * byrå i Oslo» ber om oppmerksomhet; en som åpner med hva arbeidet gjør
   * for kundene, gir den.
   */
  ingress: [
    "Innhold er det som bygger tillit. Merkevarer vokser fordi folk kjenner " +
      "dem igjen og tror på dem — og god historiefortelling slår et " +
      "annonsebudsjett hver eneste dag, i enhver markedsstrategi.",
    "Reflektor er et SoMe-byrå i Oslo med store merkevarer på kundelisten. " +
      "Vi ble kåret til Gaselle-bedrift av Dagens Næringsliv i 2025, og vi " +
      "ser nå etter en innholdsprodusent på fulltid.",
  ],

  /**
   * «Derfor Reflektor» — hele grunnen til at en god frilanser skulle ønske
   * seg fast jobb.
   *
   * PÅLS EGNE ORD, 30.11.2026: målet er å være det beste stedet å jobbe for
   * kreative folk som ikke ønsker å bruke tid på salg, økonomi og andre
   * tidstyver i en frilansers hverdag. Det er ikke et frynsegode — det er
   * forskjellen på å ha faget sitt som jobb og å ha det som en tredjedel av
   * jobben.
   */
  hvorfor: {
    tittel: "Derfor Reflektor",
    ingress:
      "Målet vårt er å være det beste stedet i Norge å jobbe for kreative " +
      "folk. Ikke det største — det beste.",
    punkter: [
      "Ingen salg. Du skal ikke skrive tilbud, jage oppdrag eller sitte i " +
        "møter for å selge deg selv.",
      "Ingen økonomi. Ingen fakturaer, ingen purringer, ingen måneder der " +
        "du ikke vet hva du tjener.",
      "En kundeliste som allerede er der, med merkevarer folk kjenner.",
      "Fast jobb i et selskap som vokser, med kolleger som kan faget.",
    ],
    etterord:
      "Alt det som spiser opp uka til en frilanser, er borte. Det som er " +
      "igjen, er å lage ting.",
  },

  /** «Dette er jobben» — hva dagen faktisk består av. */
  jobben: {
    tittel: "Dette er jobben",
    /*
      LAGET OM 30.11.2026. Punktene sa «du kjører ut og gjennomfører
      produksjonsdagen SELV», og leste som om stillingen var ensom. Den er
      det ikke: dagene planlegges sammen, og det er teamet som står bak
      kjøreplanen den enkelte kjører ut med. Ordet «selv» er byttet mot det
      som faktisk er sant — at dagen er din.

      UTSTYRET ER TATT HELT UT, bestilt samme dag. Her sto «du trenger ikke
      eget utstyr». Setningen svarte på et spørsmål ingen hadde stilt, og
      antydet at det ikke var en selvfølge at vi har det vi trenger. Det er
      det. Da skal det ikke nevnes.
    */
    punkter: [
      "Du planlegger produksjonsdagene sammen med resten av teamet, og det " +
        "er du som styrer dagen når vi er ute hos kunden.",
      "Du filmer og fotograferer — og du klipper og fargekorrigerer det du " +
        "har laget.",
      "Du publiserer til Instagram og Facebook, to ganger i uka.",
      "Du er med på de større prosjektene: reklamefilm, bedriftsfilm, " +
        "employer branding og dekning av arrangementer.",
    ],
    etterord:
      "Du jobber selvstendig, men aldri alene. Vi legger planene sammen, ser " +
      "på hverandres klipp og deler det vi lærer.",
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
      "Dette er det kundene våre skal huske oss for, og det er det vi ser " +
      "etter hos deg.",
    punkter: [
      {
        navn: "Proaktivitet",
        tekst:
          "Du ser hva som trengs før noen ber om det, og sier ifra når noe " +
          "kan bli bedre.",
      },
      {
        navn: "Gode forberedelser",
        tekst:
          "Dagen er planlagt før vi går ut døra. Det er der forskjellen på " +
          "et greit og et godt opptak ligger.",
      },
      {
        navn: "Entusiasme",
        tekst:
          "Folk merker om den som filmer dem har lyst til å være der. Det " +
          "er den enkleste måten å få noen til å slappe av foran et kamera.",
      },
    ],
  },

  /** Kravene. De samme fem som skjemaet spør om, i samme rekkefølge. */
  krav: {
    tittel: "Dette ser vi etter",
    punkter: [
      "Du snakker og skriver norsk flytende. Produksjonsdagene foregår hos " +
        "kunden, på norsk.",
      "Du behersker engelsk i arbeid.",
      "Du har førerkort klasse B, siden vi reiser ut til kundene.",
      "Du har erfaring som frilanser.",
      "Du har erfaring fra innholdsbyrå eller produksjonsselskap.",
    ],
  },

  /** Over skjemaet. Forklarer hvorfor vi ber om lenker og ikke om CV. */
  skjema: {
    tittel: "Søk her",
    ingress:
      "Vi ber ikke om CV, og vi tar ikke imot vedlegg. Vi vil se hva du har " +
      "laget. Legg ved minst én lenke — resten er korte valg, og det tar " +
      "fem minutter. Vi leser alt, og vi svarer.",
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
