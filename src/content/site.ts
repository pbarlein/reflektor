/**
 * Sentralisert innhold for reflektor.no.
 *
 * Teksten her er HENTET FRA DAGENS SIDE via Ahrefs Site Audit-crawl
 * (prosjekt 10162201, crawlet 2026-08-18), ikke skrevet på nytt. Se
 * docs/kontekst.md for full analyse av budskap og tone of voice.
 *
 * Skal teksten endres: behold stemmen. Den er påfallende konsistent og
 * uvanlig for bransjen – konkrete tall, åpen pris, og eksplisitt om hva som
 * IKKE inngår. Ikke bytt den mot generisk byråspråk.
 */

export const site = {
  navn: "Reflektor",
  domene: "https://www.reflektor.no",
  sprak: "nb-NO",

  // H1 på forsiden. Kursiveringen av «nesten» er bevisst – den signaliserer
  // ærlighet om at kunden fortsatt må stille med folk og lokasjon.
  overskrift: "Sosiale medier – nesten på autopilot.",
  taglineKort: "Sosiale medier på fast pris – Instagram og Facebook",

  ingress:
    "1 produksjonsdag → 4 uker med innhold. Et SoMe-byrå for bedrifter som " +
    "vil være synlige hele året – uten å bruke hverdagen på det. Vi tar " +
    "strategi, produksjon, redigering og publisering på Instagram og " +
    "Facebook. To poster i uka, hele året.",

  kontakt: {
    sted: "Oslo",
    // Alltid pal@, aldri info@. Fastsatt av Marketing 15.09.2026.
    epost: "pal@reflektor.no",
    telefon: "+47 47605070",
    orgnr: "926 974 270",
    adresse: "Tvetenveien 162, 0671 Oslo",
    /*
     * HVOR VI FILMER. Lagt til 02.01.2027.
     *
     * Står i kontaktblokken på forsiden, under gateadressen. Formuleringen
     * er Påls egen og gjentas med små variasjoner på ti andre steder —
     * «dere» her, «kunden» i site.omOss, «kjeden» på /kjeder. Derfor er
     * den ikke én delt konstant: ordene skal passe leseren på hvert sted.
     *
     * «Bedrifter i hele Norge» står fortsatt i metabeskrivelser og
     * innledninger, og `areaServed: "NO"` i markeringen. Begge deler er
     * sanne, og denne setningen sier hvor tyngdepunktet ligger.
     */
    dekning:
      "Vi filmer mest i Oslo og innenfor rundt en times kjøring, og i hele landet når dere trenger det.",
    firma: "Reflektor AS",
    /*
     * ÅPNINGSTIDER, lagt til 01.12.2026 (bestilt av Pål: «fiks alt» etter
     * gjennomgangen av ChatGPT-bedriftsprofilen).
     *
     * KILDEN ER GOOGLE-PROFILEN, lest 01.12.2026: mandag–fredag 08–16,
     * lørdag og søndag stengt. Samme tider er lagt inn i ChatGPT Business
     * Hub samme dag, og Bing Places viser «stenger 16:00». Nettsiden var
     * den eneste kilden som ikke sa noe, verken i tekst, schema eller
     * llms.txt. Krysskildekonsistens er grunnen til at de står her.
     *
     * ENDRES TIDENE, må Google-profilen, ChatGPT-profilen og dette feltet
     * følge hverandre. `tekst` vises i bunntekst, på /kontaktoss og i
     * llms.txt; `opens`/`closes` går i openingHoursSpecification.
     */
    apningstider: {
      tekst: "Mandag–fredag 08–16",
      opens: "08:00",
      closes: "16:00",
    },
  },

  // Brukes i Organization-schema. Gaselle-status er et konkret tillitssignal.
  omOss:
    "Reflektor holder til i Oslo og filmer mest der og innenfor rundt en " +
    "times kjøring, og i hele landet når kunden trenger det. " +
    "Bakgrunnen vår er foto- og " +
    "videoproduksjon, og produsentene som lager innholdet ditt har gjort " +
    "dette for noen av Norges mest kjente merkevarer. Reflektor ble kåret " +
    "til Gaselle-bedrift av Dagens Næringsliv i 2025.",
} as const;

/**
 * «Utenom abonnementet» på forsiden: fire kort ut til tjenestesidene.
 *
 * ERSTATTET «OGSÅ FRA REFLEKTOR» 01.10.2026. Den seksjonen var to kort —
 * kjeder og reklamefilm — og den løste problemet den ble bygget for: Google
 * AI Mode mente vi var for små for en kjede, fordi forsiden ikke nevnte
 * reklamefilm eller kjedearbeid i det hele tatt.
 *
 * HVORFOR DEN LIKEVEL BYTTES. Google rangerer tjenestesider for «videoproduksjon
 * oslo» og «eventfotograf», ikke forsider. Forsiden skal ikke prøve å rangere
 * selv; den skal sende både autoritet og besøkende videre. To kort pekte to
 * steder. Fire peker dit folk faktisk søker.
 *
 * LENKETEKSTENE ER SØKEORDENE, og de står ordrett slik Chat leverte dem:
 * «Videoproduksjon i Oslo», «Reklamefilm», «Eventfoto og eventvideo»,
 * «Innholdsproduksjon». Ikke skriv dem om til noe som leser bedre — de er
 * valgt etter søkevolum, og lenketeksten er signalet.
 *
 * TRE AV FIRE FLATER ER FILM, IKKE STILLBILDE. Chats medieinstruks ba om
 * stillbilder fra klippene. Det bryter regelen Pål satte 30.09.2026 om at
 * stillbilder ikke skal hentes fra video, og det var nettopp et slikt bilde
 * som sto på det gamle reklamefilm-kortet. Klippene selv løser begge deler:
 * de er riktig medium på en side som selger film, og ingen ramme utgir seg
 * for å være et fotografi. Eventkortet er et ekte fotografi, fra samme
 * kveld som eventprisguiden bruker.
 *
 * KVADRATISKE FLATER. Kildene er 9:16, 16:9 og 3:2. Kvadratet er den eneste
 * rammen som tar alle tre uten å skjære bort motivet i den ene eller
 * strekke den andre.
 */
export const utenomAbonnementet = {
  merkelapp: "Utenom abonnementet",
  overskrift: "Trenger dere én film, ikke en hel kalender?",
  ingress:
    "Vi tar også enkeltprosjekter: film til nettsiden, reklamefilm og " +
    "dekning av arrangementer. Samme folk og samme utstyr som i " +
    "abonnementet. Prosjekter starter på 40 000 kr.",
  kort: [
    {
      tittel: "Videoproduksjon i Oslo",
      tekst:
        "Bedriftsfilm, video til nettsiden og innhold til skjermer, fra idé til ferdig klipp.",
      pris: "Fra 40 000 kr",
      sti: "/videoproduksjon-i-oslo",
      medie: { slag: "film", sti: "/arbeid/bekkestua" },
      alt: "Vertikalt klipp fra et treningslokale",
    },
    {
      tittel: "Reklamefilm",
      tekst:
        "Film til TV, nett og sosiale medier. Vi har laget TV-reklame for Peppes Pizza og Vitusapotek.",
      pris: "Fra 40 000 kr",
      sti: "/reklamefilm",
      /*
        EGEN KOPI FOR KORTET, lagt til 04.10.2026. Kortflaten er et kvadrat
        på 272–390 px. Originalen er 1920×1080 på 4 Mbit/s og veier
        7,7 MB — den er en reklamefilm som skal kunne vises som film på
        /reklamefilm, og den filen er uendret. Her lastes en 960×540-kopi
        uten lydspor på 1,2 MB. Samme bilderute ved faktisk flatestørrelse
        er ikke til å skille fra originalen.
      */
      medie: { slag: "film", sti: "/reels/peppes-reklamefilm-kort" },
      alt: "Klipp fra en reklamefilm",
    },
    {
      tittel: "Eventfoto og eventvideo",
      tekst:
        "Foto og film fra konferanser, lanseringer og firmaarrangementer. Eventvideo, klipp til sosiale medier og 50+ bilder.",
      pris: "Fra 40 000 kr",
      sti: "/eventfotograf-eventvideo",
      medie: { slag: "foto", sti: "/arbeid/retail24-sandefjord-1.jpg" },
      alt: "Gjester samlet rundt buffeten i hagen under et firmaarrangement",
    },
    {
      tittel: "Innholdsproduksjon",
      tekst:
        "Oversikt over alt vi lager, og hvordan dere velger mellom prosjekt og abonnement.",
      pris: "Prosjekt eller fast månedspris",
      sti: "/innholdsproduksjon",
      medie: { slag: "film", sti: "/reels/soulcake" },
      alt: "Vertikalt klipp fra et bakeri",
    },
  ],
  kjedelinje: {
    /*
     * UTVIDET 02.01.2027. Linja sa bare «Jobber dere i en kjede?». Nå
     * navngir den hva vi faktisk gjør for en kjede, og Peppes er den
     * kunden som dekker hele spennet — fra TV-reklame til menybilder.
     */
    foran:
      "Jobber dere i en kjede? For Peppes Pizza lager vi også annonsevideoer, innhold til sosiale medier og menybilder til alle restaurantene.",
    sti: "/kjeder",
    tekst: "Foto, video og reklamefilm for kjeder",
  },
} as const;

/**
 * Tall med mellomrom som tusenskille, slik prisen skrives ellers på
 * nettstedet: «30 000 kr/mnd». Aldri med mva-notasjon — låst ramme i
 * AGENTS.md kapittel 0.3.
 *
 * FLYTTET HIT 29.09.2026. Den lå som en lokal `const` i tjenester.ts, og da
 * bloggen fikk sin første artikkel som oppgir prisen, sto valget mellom en
 * tredje kopi og ett sted. Prisen selv bor allerede her; formateringen av
 * den hører til samme sted. `nok()` i llms.txt er bevisst en annen — den
 * bruker vanlig mellomrom og ikke U+00A0, av grunner som står der.
 */
export const kr = (n: number) => new Intl.NumberFormat("nb-NO").format(n);

/** Prisen står åpent på dagens side. Det er et bevisst posisjoneringsvalg. */
export const tilbud = {
  prisPerManed: 30000,
  valuta: "NOK",
  produksjonsdagerPerManed: 1,
  videoerPerManed: "8–10",
  posterPerUke: 2,
  kanaler: ["Instagram", "Facebook"],
  strategiforslagVirkedager: 3,

  /*
   * FRA-PRIS PÅ ENKELTPROSJEKTER. Oppgitt av Pål 22.09.2026.
   *
   * «Alle faste samarbeid i henhold til hovedtjenesten er 30K per måned,
   * og enkeltjobber starter på 40K.»
   *
   * Tallet står HER og ikke på de fire tjenestesidene, selv om det er der
   * det vises. Fire kopier av samme pris er fire steder den kan gli fra
   * hverandre neste gang den endres — og en side som oppgir feil pris er
   * verre enn en som ikke oppgir noen.
   *
   * De to tallene hører sammen og skal leses sammen: 30 000 i måneden for
   * det løpende, fra 40 000 for et enkeltprosjekt. Det er hele prismodellen
   * i to setninger, og det er mer enn de fleste norske byråer oppgir.
   */
  fraPrisProsjekt: 40000,

  /*
   * Hva som faktisk avgjør prisen på et prosjekt. Påls ordlyd, strammet:
   * «omfang, antall produksjonsdager, kompleksitetsnivå i etterarbeid».
   */
  prisdrivere: [
    "Omfanget av det som skal lages",
    "Antall produksjonsdager",
    "Hvor mye etterarbeid filmen krever",
  ],
  /**
   * Pris for én produksjonsdag UTOVER den som inngår i abonnementet.
   *
   * PRESISERT 27.09.2026. Kommentaren sa bare «Ekstra produksjonsdag for
   * reklamefilm, produktfoto o.l.», og det var uklart om beløpet kom i
   * tillegg til månedsprisen eller erstattet dagen som allerede inngår.
   * Derfor sto tallet ubrukt: en side som oppgir feil pris er verre enn en
   * som ikke oppgir noen.
   *
   * Påls svar, ordrett: «30K er prisen på tjenesten vår, planlegging,
   * produksjon og publisering. Skal du ha en ekstra produksjonsdag må du
   * betale 30k til.» Det er altså i tillegg. Tallet står nå i FAQ-svaret om
   * å levere mer enn 8–10 videoer i måneden, som er der spørsmålet stilles.
   */
  ekstraProduksjonsdag: 30000,

  /**
   * STILLBILDER, lagt til 16.09.2026 på Påls instruks, ordrett gjengitt:
   * «stillbilder ved behov bør komme frem på forsiden, men ikke som en fast
   * leveranse. fokuset er video, som det burde være, men flere bedrifter har
   * behovet, og da dekker vi det. det betyr at kapasiteten tas noe fra video,
   * og derfor er 8-10 videoer et produksjonsmål og ikke en garanti.»
   *
   * Derfor står de IKKE i `inngar` som et sjuende punkt likt de andre — det
   * ville lest som fast leveranse. De ligger i `stillbilder` under, og
   * rendres som en egen, bredere merknad under de seks.
   *
   * Dette lukker samtidig avviket i A41: tre av FAQ-svarene sa at leveransen
   * inneholder stillbilder, mens `inngar` ikke nevnte dem. Nå sier begge det
   * samme, og begge sier det med forbeholdet.
   */
  inngar: [
    "Produksjon av SoMe-strategi og produksjonsplaner",
    "Én produksjonsdag per måned hos dere, hos oss eller ute på lokasjon",
    "Produksjonsmål: 8–10 videoer ferdig redigert per måned",
    "Publisering til Instagram 2 ganger per uke med krysspublisering til Facebook",
    /*
     * BYTTET UT 27.09.2026, BESTILT AV PÅL. Her sto «Teksting og
     * fargekorrigering». Det er fortsatt del av leveransen — punkt 3 sier
     * «ferdig redigert», og FAQ-svaret om teksting i tjenester.ts sier det
     * eksplisitt — men det er håndverk, ikke et salgsargument. De fem andre
     * punktene svarer på «hva får vi», og dette svarte på «hvordan ser det
     * ut når det er gjort».
     */
    "Resultatbasert optimalisering: vi ser hva som engasjerer, og justerer produksjonsplanene etter det",
    "Fri bruk av alt innhold – annonser, nettsider, skjermer, presentasjoner",
  ],

  /**
   * De samme seks punktene, kortet ned til én linje hver.
   *
   * HVORFOR TO LISTER. Pål, 02.10.2026: «finn en smart måte å komprimere og
   * forkorte betydelig, slik at hva som inngår og hva som ikke inngår kommer
   * frem med mye mindre tekst. husk at det er viktig å ivareta SEO og AEO.»
   *
   * De to kravene trekker hver sin vei, og dette er måten å få begge: den
   * KORTE listen er det mennesker ser, den LANGE er det maskiner leser.
   *
   * `inngar` er uendret og fortsatt kanonisk. Den ligger i JSON-LD-en på
   * forsiden som `hasOfferCatalog.itemListElement` — se Schema.tsx — så alle
   * detaljene som er strøket visuelt («hos dere, hos oss eller ute på
   * lokasjon», «med krysspublisering til Facebook», «annonser, nettsider,
   * skjermer, presentasjoner») står fortsatt i markeringen. Det er nettopp
   * den markeringen språkmodeller og søk leser for å svare på hva
   * abonnementet inneholder.
   *
   * REKKEFØLGEN OG ANTALLET MÅ FØLGE `inngar` 1:1. En test i
   * test/innhold.test.ts feiler hvis lengdene går fra hverandre.
   *
   * FORBEHOLDET I PUNKT 3 STÅR. «Produksjonsmål» er Påls eget ord og er
   * ikke et fyllord — det er forskjellen på et mål og en garanti, og
   * AGENTS.md sier uttrykkelig at det ikke skal mykes opp.
   */
  inngarKort: [
    "SoMe-strategi og produksjonsplaner",
    "Én produksjonsdag i måneden, hos dere eller på lokasjon",
    "Produksjonsmål: 8–10 ferdige videoer i måneden",
    "Publisering på Instagram og Facebook, to ganger i uken",
    "Vi justerer planen etter hva som engasjerer",
    "Fri bruk av alt innhold",
  ],

  /**
   * Hva kunden kan BRUKE videoene til. Ikke hvor vi publiserer.
   *
   * LAGT TIL 29.09.2026, og forskjellen er hele poenget. `inngar` sier at vi
   * publiserer på Instagram og Facebook — det står, og det er låst. Google
   * AI Mode leste den setningen som at innholdet ikke kan brukes på TikTok,
   * og strøk Reflektor fra svaret da en kjede spurte. Det er en feilslutning
   * vi selv la opp til ved å si hvor vi publiserer og aldri hva kunden kan
   * gjøre med filene.
   *
   * Formuleringen er Påls, bekreftet 29.09.2026.
   */
  bruksrett:
    "Videoene leveres stående i 9:16 og kan brukes fritt på TikTok, i " +
    "annonser og på nettsiden. Trenger dere mer, koster hver ekstra " +
    "produksjonsdag 30 000 kr.",

  /**
   * Betingelsen som knytter stillbilder til videotallet. Står som egen
   * merknad og ikke som et punkt i `inngar`, fordi «ved behov» og «fast
   * leveranse» er to ulike løfter.
   */
  stillbilder:
    "Stillbilder når dere trenger dem. Si fra i planleggingen, så dekkes det på samme produksjonsdag. Kapasiteten deles med video – derfor er 8–10 et produksjonsmål og ikke en garanti.",

  /**
   * Like viktig som hva som inngår. Dagens side er eksplisitt på dette, og
   * begrunner det: «Vi sier dette tydelig fordi SoMe-byrå betyr ulike ting
   * hos ulike leverandører.» Ikke fjern denne seksjonen for å virke mer
   * imøtekommende – ærligheten er selve salgsargumentet.
   */
  inngarIkke: [
    "Håndtering av kommentarfelt og meldinger",
    "Stories",
    "Betalt annonsering og annonsebudsjetter",
  ],

  vilkar: [
    "Ingen timepriser",
    "Ingen bindingstid utover ordinær oppsigelsesfrist",
    "Ingen etterfakturering eller tillegg for ekstra runder",
  ],
} as const;

/**
 * Arbeidsprosessen, slik den står på DAGENS side.
 *
 * RENDRES IKKE NOE STED PER 16.09.2026. Forsiden bruker slot-copyen
 * `front.how.steps[...]`, som er godkjent av Pål; dette er råmaterialet fra
 * crawlen av dagens reflektor.no. Sjekk før du tar den i bruk — teksten her
 * har ikke vært gjennom copy-protokollen.
 *
 * KADENSEN ER PRESISERT 16.09.2026. Her sto «publiserer to ganger i uka på
 * Instagram og Facebook», som kan leses som to ganger på HVER, altså fire
 * poster. Det er ikke det som leveres: `posterPerUke` er 2, og de går til
 * Instagram med krysspublisering til Facebook. Regnestykket bekrefter det —
 * 2 x 52 = 104 i året, altså 8,7 i måneden, som lander midt i «8-10 videoer
 * per måned». Én video er én post.
 *
 * Formuleringen er ikke funnet på: «med krysspublisering til Facebook» er
 * ordrett den samme som står i `tilbud.inngar`, og er allerede i bruk på
 * dagens side.
 *
 * Samme uklarhet finnes i `front.hero.sub` («8-10 videoer på Instagram og
 * Facebook, to ganger i uken»). DEN er godkjent copy og kan ikke rettes her
 * — den må tilbake til chat-prosjektet.
 */
export const prosess = [
  {
    navn: "Strategi",
    tekst:
      "Hvem dere skal nå, hva dere skal si, hvordan det skal se ut. " +
      "Strategien styrer alt vi produserer.",
  },
  {
    navn: "Produksjon",
    tekst:
      "Én dag i måneden kommer vi til dere med kamera, lys og kjøreplan. " +
      "Planen får dere i god tid – forberedelsene deres er små og tydelige.",
  },
  {
    navn: "Publisering",
    tekst:
      "Vi klipper, tekster og publiserer to ganger i uka på Instagram, med " +
      "krysspublisering til Facebook – hele året. Dere godkjenner før noe " +
      "går ut.",
  },
] as const;

/**
 * Prinsippene fra /om-oss. Kortformene er gode og bør beholdes.
 *
 * RENDRES HELLER IKKE PER 16.09.2026 — /om-oss er fortsatt en stubb som bare
 * viser `site.ingress`. Samme forbehold som for `prosess`: dette er
 * råmateriale fra dagens side, ikke copy som har vært gjennom protokollen.
 */
export const prinsipper = [
  {
    navn: "Rytme slår skippertak",
    tekst:
      "Én produksjonsdag i måneden. Publisering to ganger i uka, 52 uker i året.",
  },
  {
    navn: "Full åpenhet",
    tekst:
      "Fast pris – 30 000 kr/mnd. Ingen bindingstid utover oppsigelsesfrist. " +
      "Fri bruk av alt innhold som leveres.",
  },
  {
    navn: "Organisk som kompass",
    tekst:
      "Prestasjonen på organiske poster er en løpende A/B-test av hva som bør " +
      "prioriteres i deres betalte kanaler.",
  },
] as const;

/**
 * RENDRES IKKE NOE STED per 17.09.2026, og det er bevisst beholdt.
 *
 * `/om-oss` er fortsatt en stubb. Når den bygges, er dette dataene den
 * trenger, og de er hentet fra dagens side. Å slette dem for å få en
 * «ubrukt eksport»-teller ned ville betydd å hente dem inn igjen senere —
 * og da med risiko for at en rolle eller et navn blir feil.
 *
 * Samme forbehold som for `prosess` og `prinsipper`: dette er råmateriale
 * fra crawlen, ikke copy som har vært gjennom protokollen.
 */
export const team = [
  { navn: "Pål Barlein", rolle: "CEO" },
  { navn: "Magne Finseth da Fonseca", rolle: "Produsent & kundeansvarlig" },
  { navn: "Henrik Holthe", rolle: "Produsent & kundeansvarlig" },
  { navn: "Viktor Norén", rolle: "Produsent & kundeansvarlig" },
] as const;

export type Landingsside = {
  slug: string;
  navn: string;
  tittel: string;
  ingress: string;
  annonsegruppe?: string;
  status: "live" | "under-bygging";
};

/**
 * KRITISK: slugene ligger på rotnivå fordi det er URL-ene Google Ads og
 * Google Business Profile peker på. Ikke flytt dem (docs/kontekst.md).
 */
export const landingssider: Landingsside[] = [
  {
    slug: "sosiale-medier-byra",
    navn: "Pris",
    tittel: "Sosiale medier-byrå i Oslo med fast pris",
    ingress:
      "Reflektor tar hele jobben med bedriftens sosiale medier for " +
      "30 000 kr/mnd. Strategi, produksjon, redigering og publisering. " +
      "Ingen timepriser. Ingen bindingstid utover ordinær oppsigelsestid.",
    annonsegruppe: "SoMe-byrå",
    status: "live",
  },
  {
    slug: "innholdsproduksjon",
    navn: "Innholdsproduksjon",
    tittel: "Innholdsproduksjon og video for bedrifter",
    ingress: "Én dag hos dere. En måned med innhold.",
    annonsegruppe: "Innhold og video",
    status: "live",
  },
  {
    slug: "reklamefilm",
    navn: "Reklamefilm",
    tittel: "Reklamefilm til TV og nett",
    // UAVKLART – brødteksten er ikke hentet ut. H1 er verifisert.
    ingress: "Reklamefilm til TV og nett.",
    annonsegruppe: "Reklamefilm",
    status: "live",
  },
];

/**
 * Eldre landingssider som fortsatt svarer 200. Beholdes så de ikke blir 404.
 */
export const eldreLandingssider: Landingsside[] = [
  {
    slug: "videoproduksjon-i-oslo",
    navn: "Videoproduksjon i Oslo",
    tittel: "Videoproduksjon i Oslo",
    ingress: "Videoproduksjon på månedlig basis for bedrifter i Oslo-området.",
    status: "live",
  },
  {
    slug: "employer-branding-video-oslo",
    navn: "Employer branding-video",
    tittel: "Employer branding video i Oslo",
    ingress:
      "Operativ partner for HR. Video som forankrer verdier i praksis, og " +
      "onboarding som gir raskere tilhørighet.",
    status: "live",
  },
  {
    slug: "eventfotograf-eventvideo",
    navn: "Eventfotograf og -videograf",
    tittel: "Eventfotograf og -videograf",
    ingress: "Dekning av arrangementer – foto og video fra eventet ditt.",
    status: "live",
  },
];

export const alleLandingssider = [...landingssider, ...eldreLandingssider];

/*
 * KUNDECASENE LIGGER I src/content/caser.ts, ikke her.
 *
 * Listen som sto her var feil på begge oppføringene, og feilen var dyr:
 * den hadde `anton-sport`, som er en 404 på dagens side, og manglet
 * `soulcake`, som er live og står i dagens sitemap. Den nye siden var
 * altså i ferd med å slette en levende URL og publisere en oppdiktet.
 *
 * Ingressen var dessuten den samme setningen på begge — «Foto og video på
 * månedlig basis.» — der de levende sidene har hver sin. Se A45.
 */

/**
 * Bloggslugs. MÅ IKKE ENDRES.
 *
 * BEHOLDES FOR SØKESYNLIGHETEN. Artiklene rangerer på ord folk søker på —
 * aliaset /blogg/hvordan-markedsfore-bedrift har alene 41 279 visninger.
 * Innholdet er ordbok- og skoleoppgavestoff som ikke konverterer, og skal
 * ikke utvides.
 *
 * RETTET 02.10.2026: her sto «for lenkeverdien (~481 refererende
 * domener)». Tallet var domenets, ikke bloggens. Hele /blogg-stien har 3
 * levende refererende domener. Regelen står, begrunnelsen var feil. Se
 * AGENTS.md, regel 3.
 */
export const bloggSlugs = [
  "hvilke-virkemidler-er-mest-effektive-i-reklame-og-hvordan-brukes-de",
  "hva-innebaerer-digital-historiefortelling",
  "markedsforing-i-sosiale-medier-some",
  "hvordan-markedsfore-bedrift",
  "hva-er-holdningskampanje",
  "hva-er-reklame",
  "hva-er-innholdsmarkedsforing",
  "hva-er-inbound-marketing",
  "hva-er-employer-branding",
  "hva-er-innholdsproduksjon",
  "hva-er-personas",
  "hva-er-videomarkedsfring",
  "hva-gjr-en-innholdsprodusent",
  "hva-er-visuell-identitet",
  "hva-er-digital-markedsforing",
  "hvordan-ta-portrett-bilder",
  "hva-koster-et-some-byra",
] as const;

/**
 * Kunder vi har produsert innhold for, slik de vises i logorekken under heroen.
 *
 * BEKREFTET LISTE per 15.09.2026. Idun, Orkla, Selvaag, ASKO og Vitusapotek
 * er fjernet – de var ikke bekreftet. Legg aldri til et navn uten at Pål har
 * godkjent nettopp det navnet.
 *
 * Happis og Retail 24 er ABONNENTER og skal aldri stå som referanser.
 *
 * VIKTIG: dette er PRODUKSJONSKUNDER fra foto- og videovirksomheten. De skal
 * ikke fremstilles som SoMe-abonnementskunder – det ville vært en feilaktig
 * referanse, og det er en låst ramme i brief 0.3. Rekken viser
 * produksjonserfaring, ikke kundelisten for månedsavtalen.
 */
export const kundelogoer = [
  "Anton Sport",
  "The Well",
  "Peppes Pizza",
  "Egon",
  "Soulcake",
  "Baker Brun",
  "Premium PT",
] as const;

/*
 * `kontaktperson` ER FJERNET 29.09.2026, etter teknisk gjennomgang.
 *
 * Den holdt navn, rolle, e-post og telefon, med kommentaren «ikke i bruk
 * ennå, beholdt til /om-oss bygges». /om-oss er bygget, og ingenting brukte
 * den — verken der eller andre steder.
 *
 * Grunnen til at den ble slettet og ikke bare stående: den var en ANDRE kopi
 * av telefonnummeret og e-postadressen i `site.kontakt` over. NAP-konsistens
 * er ett av de fire kravene AGENTS.md stiller til synlighet, og bunntekst,
 * JSON-LD og eksterne kataloger må si nøyaktig det samme. To kopier i samme
 * fil er nettopp det som glir fra hverandre den dagen ett av dem endres.
 *
 * Trengs en kontaktperson senere, skal den lese `site.kontakt`.
 */

/**
 * Kutter en tekst ved siste hele setning som holder seg under grensen.
 *
 * HVORFOR DEN FINNES. `site.ingress` er 238 tegn og er godkjent copy — den
 * skal ikke skrives om. Men den er også standardbeskrivelsen i layout.tsx,
 * altså den enhver ny side arver uten egen `description`, og Google kutter
 * ved rundt 155. En avkuttet beskrivelse er det første en annonseklikker ser.
 *
 * Kutting ved setning og ikke ved tegn: en beskrivelse som ender midt i et
 * ord ser ødelagt ut. Finnes ingen setning som passer, returneres teksten
 * uendret — en for lang beskrivelse er bedre enn en meningsløs.
 *
 * Samme grep lå allerede inline i /sosiale-medier-byra. Det står nå ett sted.
 */
export function kortBeskrivelse(tekst: string, grense = 155): string {
  const setninger = tekst.split(/(?<=\.)\s+/);
  let ut = "";
  for (const s of setninger) {
    const neste = ut ? `${ut} ${s}` : s;
    if (neste.length > grense) break;
    ut = neste;
  }
  return ut || tekst;
}
