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

  /**
   * Datoen stillingen ble lyst ut. Går inn i JobPosting-markeringen.
   *
   * FLYTT DEN NÅR DERE LYSER UT PÅ NYTT, og ikke ellers. Google slutter å
   * vise annonser som har ligget lenge, så en gammel dato koster
   * synlighet — men en dato som flytter seg ved hver utrulling er det
   * Google kaller misbruk, og det koster hele annonsen.
   */
  publisert: "2026-11-30",

  /**
   * TITTEL OG H1 BÆRER SØKEORDET fra 30.11.2026, da siden ble sluppet inn i
   * Google. Folk som leter etter denne jobben skriver «innholdsprodusent
   * jobb oslo», ikke «søk jobb i reflektor» — og et firmanavn i tittelen
   * finner bare den som allerede kjenner oss.
   *
   * INGEN KONFLIKT MED SØKEORDKARTET. /innholdsproduksjon eier
   * «innholdsproduksjon» og «innholdsbyrå», altså en som vil KJØPE.
   * «Jobb som innholdsprodusent» er en annen intensjon og en annen leser.
   */
  tittel: "Jobb som innholdsprodusent i Oslo",
  h1: "Jobb som innholdsprodusent i Oslo",
  beskrivelse:
    "Reflektor søker innholdsprodusenter til fast jobb i Oslo. Du filmer, " +
    "klipper og publiserer for store merkevarer. Vi tar imot søknader hele " +
    "året.",

  /**
   * Ingressen. Åpner med verdiene og et spørsmål til leseren.
   *
   * PÅLS EGEN COPY, 30.11.2026, og den er nesten ordrett. Her sto et
   * avsnitt om at innhold bygger tillit og at historiefortelling slår
   * annonsebudsjett. Det var også bestilt av Pål, men da han så det på
   * siden: «litt random og ikke gir så mye slik det står». Han har rett —
   * det var en påstand om bransjen, ikke en invitasjon til en som vurderer
   * å bytte jobb.
   *
   * ENDRET FRA HANS UTKAST: «Dette er hva kundene skal huske» →
   * «Det er dette kundene skal huske» (naturlig ordstilling på norsk), og
   * «innholdsprodusenter i Reflektor» → «innholdsprodusentene i Reflektor»
   * (bestemt form, siden det er våre vi snakker om). Utropstegnet er hans
   * og står. Det er det eneste på hele siden.
   *
   * REKKEFØLGEN NÅ: hvem vi ser etter, hvem vi er, hvordan vi ansetter.
   */
  ingress: [
    "Proaktiv, godt forberedt og alltid entusiastisk! Det er dette kundene " +
      "skal huske når de tenker på innholdsprodusentene i Reflektor. " +
      "Kjenner du deg igjen i våre verdier? Da vil vi høre fra deg.",
    "Reflektor er et SoMe-byrå i Oslo. Vi har store merkevarer på " +
      "kundelisten, og i 2025 ble vi kåret til Gaselle-bedrift av Dagens " +
      "Næringsliv.",
    "Vi ansetter rundt to innholdsprodusenter i året. Skjemaet står åpent " +
      "hele året, også når ingen stilling er lyst ut.",
  ],

  /**
   * «Hvorfor jobbe hos oss».
   *
   * SKREVET OM 01.12.2026. Første versjon var bygget som en rømningsvei fra
   * frilanslivet: «Du slipper å selge», «Du slipper fakturaer», «Mye av det
   * handler om å fjerne tidstyvene». Påls dom: «litt for konsulent-vibe i
   * forkledning». Han har rett i begge deler — formen var en
   * smertepunktsliste, og innholdet tok for gitt at leseren er en sliten
   * frilanser.
   *
   * DET ER FEIL PUBLIKUM Å SKRIVE FOR ALENE. Reflektor ansetter også folk
   * som sitter godt i et annet byrå, og en tekst som beskriver dagens jobb
   * deres som noe man rømmer fra, skremmer dem bort. Ingressen sier derfor
   * eksplisitt at begge veier inn er like gode, og etterordet gjentar det.
   *
   * DET STERKESTE ARGUMENTET OVERFOR EN BYRÅPERSON STÅR NÅ FØRST: du følger
   * en kunde hele veien og er ikke bare den som filmer eller bare den som
   * klipper. I et større hus er man som regel ett ledd. Tidstyvene er
   * fortsatt nevnt, men som ett punkt av fem, ikke som ryggraden.
   *
   * PÅLS EGET MÅL STÅR UENDRET: det beste stedet i Norge for kreative folk
   * å jobbe.
   */
  hvorfor: {
    tittel: "Hvorfor jobbe hos oss",
    ingress:
      "Målet vårt er å være den beste arbeidsplassen i Norge for kreative " +
      "folk. Enten du er frilanser i dag eller sitter godt i et annet " +
      "byrå, er det noen ting vi tror du vil merke her.",
    punkter: [
      "Du gjør hele jobben: idé, opptak, klipp og publisering. Mange " +
        "steder er man bare ett av de leddene.",
      "Kundene er der allerede. Dagene går med til å lage innhold, ikke " +
        "til å skaffe oppdrag eller skrive tilbud.",
      "Lønna kommer på samme dato hver måned, og du har ingen fakturaer " +
        "som må purres.",
      "Du får kolleger som kan faget. De er der når du vil diskutere en " +
        "idé, og de lar deg være i fred når du ikke vil.",
      /*
        «DEN RASKESTE MÅTEN Å BLI BEDRE PÅ» ER STRØKET 10.12.2026. Det er
        en bastant påstand vi ikke kan vise til noe for, og AGENTS.md er
        eksplisitt på at slike ikke skal stå. Det som ER sant, er hvor
        mange ulike oppdrag man rekker — og det er uansett et sterkere
        argument for en som vil bli bedre.
      */
      "Vi produserer hver uke, for mange slags kunder. Du får prøve deg " +
        "på mye forskjellig på kort tid.",
    ],
    etterord:
      "Det spiller ingen rolle om du kommer fra frilanstilværelsen eller " +
      "fra en fast jobb et annet sted. Vi ser på arbeidet.",
  },

  /**
   * «Dette er jobben».
   *
   * ANSVARET ER INDIVIDUELT, og det er rettet 30.11.2026 etter at første
   * versjon bommet to ganger i hver sin retning. Den første leste som om
   * stillingen var ensom. Den andre overkorrigerte til at alt gjøres
   * sammen, og det er heller ikke sant: produsentene har egne kunder og
   * egne prosjekter, de jobber ikke sammen på alt, og det finnes ingen
   * felles gjennomgang før kunden får tilsendt noe.
   *
   * DET ER ET SALGSARGUMENT, IKKE ET FORBEHOLD. En god frilanser vil ha
   * eierskap. Poenget er at ansvaret følger med, ikke at man er overlatt
   * til seg selv.
   *
   * UTSTYRET ER IKKE NEVNT, bestilt samme dag. Her sto «du trenger ikke
   * eget utstyr» — en setning som svarte på et spørsmål ingen hadde stilt,
   * og dermed gjorde det til et spørsmål.
   */
  jobben: {
    tittel: "Dette er jobben",
    punkter: [
      "Du har dine egne kunder og dine egne prosjekter.",
      "Du planlegger produksjonsdagen, og du styrer den når du er ute hos " +
        "kunden.",
      "Du filmer og fotograferer. Du klipper og fargekorrigerer selv.",
      "Du publiserer til Instagram og Facebook to ganger i uka.",
      "Du er med på de større prosjektene: reklamefilm, bedriftsfilm, " +
        "employer branding og arrangementer.",
    ],
    etterord:
      "Ansvaret for en kunde er ditt, fra idé til publisering. Vi har ingen " +
      "godkjenningsrunde der alt skal innom noen andre først. Vil du ha et " +
      "blikk på noe, er kollegene der.",
  },

  /**
   * Verdiene. Påls ordlyd 30.11.2026, og rekkefølgen er hans.
   *
   * DE STÅR PÅ JOBBSIDEN OG IKKE PÅ KUNDESIDENE, med vilje: verdier i et
   * salgsargument er pynt, verdier i en stillingsannonse er et løfte om hva
   * man blir målt på.
   */
  verdier: {
    tittel: "Tre ting vi måles på",
    /*
      INGRESSEN ER FJERNET 10.12.2026, under gjennomgangen Pål bestilte av
      «slike ai-setninger». Den sa «Her er hva vi legger i dem.» — en
      setning som bare peker videre på de tre kortene under, og som er
      borte uten at noe mangler. Overskriften sier allerede hva seksjonen
      er.

      Den var allerede kortet ned 30.11.2026, fra «dette vil vi at kundene
      skal huske oss for», som sto ordrett i åpningen av siden fra før.
      To runder med å gjøre en setning kortere er som regel svaret på at
      den ikke skulle vært der.
    */
    punkter: [
      {
        navn: "Proaktivitet",
        /*
          SAMME RETTELSE SOM UNDER, 10.12.2026. «Du ser hva som trengs før
          noen ber om det» er ordboka si forklaring på proaktiv. Det
          konkrete er at produsenten kommer med forslaget selv — og det
          er dekket: abonnementet inneholder produksjonsplaner og
          løpende justering etter hva som engasjerer, se tilbud.inngar.
        */
        tekst:
          "Du kommer med forslaget til neste måned selv, og sier fra med " +
          "en gang hvis noe i planen ikke kommer til å funke.",
      },
      {
        navn: "Gode forberedelser",
        /*
          SKREVET OM 10.12.2026, meldt av Pål: «altfor åpenbart». Her sto
          «Dagen planlegges før vi drar ut. Forberedelsene avgjør som
          regel om opptaket blir bra.» Det er definisjonen på gode
          forberedelser, ikke en beskrivelse av hvordan vi jobber — og en
          verdi som bare gjentar sitt eget navn, sier ingenting til den
          som vurderer å søke.

          DET KONKRETE ER DET SOM SKILLER. Kjøreplanen er Reflektors eget
          ord, og den står allerede som fagfelt i søknadsskjemaet.
        */
        tekst:
          "Du har kjøreplanen klar før du ringer på hos kunden: hva som " +
          "skal filmes, i hvilken rekkefølge, og hva du trenger fra dem.",
      },
      {
        navn: "Entusiasme",
        /*
          ANDRE SETNING SKREVET OM 10.12.2026. Den sa «Det er det som får
          dem til å slappe av» — en peker tilbake på forrige setning i
          stedet for et innhold, og nok en setning som forklarer at den
          forrige betydde noe.
        */
        tekst:
          "Folk merker med en gang om den som filmer har lyst til å være " +
          "der. Da slapper de av foran kamera.",
      },
    ],
  },

  /** Kravene. De samme fem som skjemaet spør om, i samme rekkefølge. */
  krav: {
    tittel: "Dette ser vi etter",
    punkter: [
      "Du snakker og skriver norsk flytende. Produksjonsdagene foregår på " +
        "norsk, ute hos kunden.",
      "Du kan jobbe på engelsk når det trengs.",
      "Du har førerkort klasse B. Vi reiser ut til kundene.",
      "Du har jobbet som frilanser.",
      "Du har jobbet i et innholdsbyrå eller et produksjonsselskap.",
    ],
  },

  /**
   * ────────────────────────── ARBEIDET SOM VISES ──────────────────────────
   *
   * LAGT TIL 09.12.2026, bestilt av Pål: «sett mye større preg på
   * jobbsøknadssiden med videoeksempler og bilder».
   *
   * HVORFOR DET ER RIKTIG PÅ AKKURAT DENNE SIDEN. Leseren er en
   * innholdsprodusent. Hun vurderer ikke et abonnement, hun vurderer
   * hvilket materiale hun kommer til å ha i mappa si om to år. En
   * stillingsannonse i ren tekst ber en visuell person om å ta vårt ord
   * for at arbeidet er bra.
   *
   * INGEN KUNDENAVN STÅR SKREVET HER, og det er en regel og ikke en
   * forglemmelse. `kunde: null` i reels.ts betyr «ikke godkjent for
   * navngiving», og samme regel gjelder her: Pål godkjenner hvert navn
   * eksplisitt, og et navn kan ikke gjettes. Merker som er synlige i
   * bildene, er synlige — det er noe annet enn å skrive en kundeliste.
   *
   * FORMATENE ER POENGET, ikke en tilfeldighet i utvalget. Stående,
   * kvadratisk og liggende side om side sier hva jobben faktisk er: samme
   * produksjonsdag leverer til flere flater.
   *
   * KILDEFILENE ligger i Dropbox under «Nye eksempler» og skal ikke inn i
   * repoet. Klippene er komprimert til 720 px H.264 uten lyd og kuttet til
   * 12 sekunder, bildene til 1600 px. Se docs/media.md.
   */
  media: {
    /**
     * Klippet ved siden av H1. Spiller med en gang — det står over folden,
     * og det finnes ingen «kommer i synsfeltet»-hendelse å vente på.
     */
    hero: {
      fil: "hotellrom",
      alt:
        "Stående klipp fra et hotellrom: en gjest trekker fra gardinen " +
        "mot utsikten",
    },

    galleri: {
      tittel: "Dette lager vi",
      /*
        RETTET 10.12.2026, meldt av Pål: «en veldig rar setning etter
        første punktum». Her sto «Foto og film fra samme oppdrag, i
        formatene kundene faktisk publiserer i.» — en setning uten verb,
        altså ikke en setning.
      */
      ingress:
        "Dette er noe av det vi har laget. Hver rute bytter innhold mens " +
        "du leser, så det du ser er et utvalg og ikke alt.",

      /*
        ──────────────────── LUKENE, OMBYGD 10.12.2026 ──────────────────

        Bestilt av Pål: «veksle gjevnt mellom flere medier fra både mappen
        med gamle eksempler og nye, og vekt video noe mer. bruk samme
        effekt som med logoene der du bytter ut mediene tilfeldig i hver
        enkelt rute.»

        TI RUTER, OG HVER RUTE BYTTER MELLOM SINE EGNE MEDIER. Samme
        mekanikk som logoveggen: hvert medium hører til nøyaktig én luke,
        så det samme klippet kan aldri stå to steder samtidig, og
        rekkefølgen er bestemt og ikke trukket. For den som ser på, ser
        det tilfeldig ut; for koden finnes det ingen tilstand å miste.

        SEKS VIDEOLUKER OG FIRE BILDELUKER, og typen ligger fast per luke.
        Det er ikke smak. Et spillende <video> koster dekoder, strøm og
        båndbredde, og nettlesere — Safari særlig — har tak på hvor mange
        som kan spille samtidig. Med fast type spiller det ALDRI mer enn
        seks om gangen, uansett hvor lenge siden står åpen. Blandet
        tilfeldig kunne det blitt ti.

        «Vekt video noe mer» er dermed seks av ti synlige mot tre av ti
        før, og fjorten klipp i omløp mot tre.

        GAMMELT OG NYTT OM HVERANDRE. De nye ligger i /jobb og er hentet
        fra «Nye eksempler». De gamle er allerede komprimert og ligger i
        /reels og /arbeid — det er de samme produksjonene som ligger i
        «Eldre eksempler» i Dropbox, bare ferdig behandlet. Å laste dem
        ned på nytt ville lagt 5,8 GB kildefiler og flere megabyte i
        repoet for et resultat som allerede står der.

        VEKTEN: klippene hentes først når de blir aktive i sin luke, og
        de er på 0,2–1,6 MB. Plakatbildene er på rundt 25 kB og lastes
        for alle. Se Jobbgalleri.tsx for hvordan det er bundet opp.
      */
      luker: [
        {
          type: "klipp" as const,
          medier: [
            { sti: "/jobb/dessert", alt: "Sjokoladekrem sprøytes på en cupcake" },
            { sti: "/reels/soulcake", alt: "Vertikalt klipp fra bakeri" },
            { sti: "/reels/freia-popup", alt: "Vertikalt klipp fra en popup-butikk" },
          ],
        },
        {
          type: "klipp" as const,
          medier: [
            { sti: "/jobb/vinter-by", alt: "Kvinne i vinterklær på et fortau i byen" },
            { sti: "/reels/goretex", alt: "Vertikalt klipp av friluftsprodukt i Gore-Tex" },
            { sti: "/reels/antonsport", alt: "Vertikalt klipp fra sportsbutikk" },
          ],
        },
        {
          type: "klipp" as const,
          medier: [
            { sti: "/reels/thewell", alt: "Vertikalt klipp fra behandling med leire på mosaikkflis" },
            { sti: "/jobb/vinter-sko", alt: "Nærbilde av en vinterstøvel med snørebånd i snø" },
          ],
        },
        {
          type: "klipp" as const,
          medier: [
            { sti: "/reels/egon", alt: "Vertikalt klipp fra restaurant" },
            { sti: "/reels/gekko", alt: "Vertikalt klipp av elsykkel" },
          ],
        },
        {
          type: "klipp" as const,
          medier: [
            { sti: "/reels/zeroh", alt: "Vertikalt klipp av drikkevare" },
            { sti: "/reels/battery", alt: "Vertikalt klipp fra industri" },
          ],
        },
        {
          type: "klipp" as const,
          medier: [
            { sti: "/arbeid/bekkestua", alt: "Vertikalt klipp fra butikklokale" },
            { sti: "/arbeid/spa", alt: "Vertikalt klipp fra spaavdeling" },
          ],
        },
        {
          type: "bilde" as const,
          medier: [
            {
              sti: "/bilder/jobb/pizza-neon",
              alt: "Gjest spiser en skive pizza foran et neonskilt i en restaurant",
            },
            {
              sti: "/arbeid/kafe1-1600",
              alt: "Vegg av flasker i en butikkhylle",
            },
            {
              sti: "/bilder/jobb/pizzaesker",
              alt: "Ansatt bærer en høy stabel med pizzaesker gjennom en restaurant",
            },
          ],
        },
        {
          type: "bilde" as const,
          medier: [
            {
              sti: "/bilder/jobb/hotell-frokost",
              alt: "To personer i hvite badekåper ligger i en seng med et frokostbrett mellom seg",
            },
            {
              sti: "/bilder/jobb/hotell-seng",
              alt: "Et par i hvite badekåper sitter oppe i en hotellseng",
            },
          ],
        },
        {
          type: "bilde" as const,
          medier: [
            {
              sti: "/bilder/jobb/perrong-plattform",
              alt: "Kvinne med veske står på en holdeplass merket Bjørvika",
            },
            {
              sti: "/arbeid/mat1-1600",
              alt: "Ansatte i et produksjonslokale",
            },
          ],
        },
        {
          type: "bilde" as const,
          medier: [
            {
              sti: "/bilder/jobb/julekonfekt",
              alt: "Beger med iskrem og kakedeig i julepakning på rosa bakgrunn",
            },
            {
              sti: "/bilder/jobb/perrong-trapp",
              alt: "Kvinne med veske går ned trappa til en togperrong",
            },
          ],
        },
      ],
    },

    /**
     * Det liggende klippet, som eget bånd mellom «Dette er jobben» og
     * verdiene. Det står alene fordi det er det eneste 16:9-formatet i
     * materialet, og fordi teksten over og under er to lange lister som
     * trenger noe å puste mot.
     */
    band: {
      fil: "restaurant",
      alt: "Liggende klipp fra en restaurant: gjester rundt et bord med pizza",
    },
  },

  /** Over skjemaet. Forklarer hvorfor vi ber om lenker og ikke om CV. */
  skjema: {
    tittel: "Søk her",
    ingress:
      "Vi ber ikke om CV, og du trenger ikke skrive en søknad. Vi vil se hva " +
      "du har laget. Legg ved minst én lenke, så er resten korte spørsmål. " +
      "Det tar fem minutter.",
  },

  /**
   * Personvern, rett over send-knappen.
   *
   * SEKS MÅNEDER ER ET LØFTE, og lengden er valgt fordi den dekker omtrent
   * avstanden mellom to ansettelser. Endres praksis, endres setningen.
   */
  personvern:
    "Søknaden går rett til Pål Barlein på e-post. Vi legger den ikke inn i " +
    "noe system, og vi deler den ikke med andre. Vi tar vare på den i seks " +
    "måneder, så den er med neste gang vi ansetter, og så sletter vi den. " +
    "Vil du at vi sletter den før det, send en e-post til pal@reflektor.no.",

  /** Kvitteringssiden. */
  kvittering: {
    tittel: "Takk for at du søkte",
    avsnitt: [
      "Søknaden ligger nå hos Pål. Han leser alle som kommer inn, og du " +
        "hører fra oss uansett.",
      "Vi ansetter noen ganger i året, så det kan gå litt tid. Søknaden din " +
        "er med i vurderingen de neste seks månedene.",
      "Kom du på noe du glemte? Send en e-post til pal@reflektor.no.",
    ],
  },
} as const;
