import type { Rubrikk } from "../rubrikktype.ts";

/** Planleggingsfasen. Her vinnes eller tapes en produksjonsdag. */
export const PLANLEGGING: readonly Rubrikk[] = [
  {
    slug: "produksjonsdag-som-gir-8-10",
    nr: 30,
    tittel: "Slik planlegges en dag som gir 8–10 videoer",
    sammendrag:
      "Én dag skal dekke en måned. Det går bare opp hvis dagen planlegges i oppsett, ikke som en liste med opptak.",
    kategori: "planlegging",
    medie: {
      type: "video",
      fil: "reels/produksjonsdag",
      alt: "Kamera rigget på stativ i en døråpning under en produksjonsdag",
    },
    oppdatert: "2026-09-22",
    godkjent: false,
    ansvarlig: "Produsent",
    prioritet: 100,
    oppsummering: [
      { tekst: "Regnestykket som må gå opp", anker: "regnestykke" },
      { tekst: "Planlegg etter oppsett, ikke etter video", anker: "oppsett" },
      {
        tekst: "Hvorfor hver omstilling koster mer enn den ser ut",
        anker: "bytte",
      },
      { tekst: "Fem steg fra liste til dagsplan", anker: "steg" },
      { tekst: "Luken du alltid skal legge inn", anker: "luke" },
      { tekst: "Det som oftest velter en dag", anker: "velter" },
    ],
    innhold: [
      { type: "seksjon", id: "regnestykke", tittel: "Regnestykket" },
      {
        type: "avsnitt",
        tekst:
          "Leveransen er 8–10 ferdig redigerte videoer per måned, fra én produksjonsdag. Med rigg, flytting og pauser er det rundt én video per arbeidstime. Det går ikke opp hvis dagen planlegges som en rekke enkeltopptak, fordi hver flytting koster mer enn selve opptaket.",
      },
      { type: "seksjon", id: "oppsett", tittel: "Planlegg etter oppsett" },
      {
        type: "avsnitt",
        tekst:
          "Grepet er å slutte å tenke i videoer og begynne å tenke i oppsett. Alt som deler lokasjon, lys og medvirkende filmes samlet — uansett hvilken video det ender i. Rekkefølgen i den ferdige videoen bestemmes i redigeringen, ikke på lokasjon.",
      },
      {
        type: "avsnitt",
        tekst:
          "Typisk lander 8–10 videoer på tre til fem oppsett. Er det flere enn fem, er dagen for spredt, og da mister du tid du trodde du hadde.",
      },
      { type: "seksjon", id: "bytte", tittel: "Hvorfor omstilling koster" },
      {
        type: "avsnitt",
        tekst:
          "Det er lett å tro at kostnaden ved å hoppe mellom oppgaver er tiden du bruker på å flytte stativet. Den er større enn som så. Rubinstein, Meyer og Evans viste i fire eksperimenter at selve omstillingen mellom to oppgaver koster tid i seg selv, og at kostnaden vokser jo mer sammensatte reglene for oppgavene er.",
      },
      {
        type: "avsnitt",
        tekst:
          "En produksjonsdag er nettopp sammensatte regler: lys, lyd, utsnitt, hvem som er med og hva videoen skal si. Bytter du oppsett åtte ganger fordi listen din er sortert etter video, betaler du den kostnaden åtte ganger — og du betaler den i konsentrasjon, ikke bare i minutter. Det er derfor en dag med fire oppsett og ti videoer er roligere enn en dag med ti oppsett og ti videoer, selv om opptakene er like mange.",
      },
      {
        type: "merknad",
        tekst:
          "Forskningen er gjort i laboratorium, på enklere oppgaver enn en produksjonsdag. Retningen er godt dokumentert, men ikke bruk den som et tall — bruk den som en grunn til å gruppere.",
      },
      {
        type: "eksempel",
        data: {
          url: "https://www.instagram.com/reel/DbY7ZH7j-pL/",
          konto: "caterpillarinc",
          hvem: "Caterpillar — amerikansk produsent av anleggsmaskiner. Selger gravemaskiner, dozere og motorer til entreprenører og industri.",
          folgere: 1091197,
          visninger: 121998,
          likes: 2209,
          hentet: "2026-09-21",
          seEtter:
            "Videoen er én arbeidsdag, delt i fire tidsstempler på skjermen: «7 am», «10 am», «1 pm» og «4 pm». Det er ikke en fortelling, det er en produksjonsplan gjort synlig. Fire oppsett, fire lyssituasjoner og fire steder på samme anlegg er klippet sammen til én video. Se på den som en kvittering for hvordan dagen ble planlagt: noen bestemte oppsettene før de dro, ikke underveis.",
        },
      },
      { type: "seksjon", id: "steg", tittel: "Fem steg" },
      {
        type: "steg",
        steg: [
          {
            tittel: "1 — Skriv ned de 8–10 videoene først",
            tekst:
              "Gi hver video én linje: hva den handler om, og hva som må være i bildet. Det skal ikke være et manus. Uten denne listen planlegger du en dag uten å vite hva den skal produsere.",
          },
          {
            tittel: "2 — Grupper dem i oppsett",
            tekst:
              "Hvilke deler samme sted, samme lys og samme person? Skriv oppsettnummer på hver video.",
          },
          {
            tittel: "3 — Legg oppsettene etter lyset",
            tekst:
              "Det som trenger dagslys, legges når lyset er der. Det som er uavhengig av lys, fyller resten. Rekkefølgen på listen din er irrelevant.",
          },
          {
            tittel: "4 — Bekreft folk, ikke bare tid",
            tekst:
              "Krever et oppsett en bestemt person, må personen vite at hen skal være med, når det skjer, og omtrent hvor lenge det tar.",
          },
          {
            tittel: "5 — Få planen ned på én side",
            tekst:
              "En plan som må scrolles på en telefon i en trapp mellom to etasjer, blir ikke lest.",
          },
        ],
      },
      { type: "seksjon", id: "luke", tittel: "Den tomme luken" },
      {
        type: "avsnitt",
        tekst:
          "Legg alltid inn ett oppsett uten innhold. Noe kommer opp på dagen som er bedre enn det som sto i planen — en rett som ser fantastisk ut, en kunde som sier noe godt, et lys som treffer. Uten en luke forsvinner det, eller så spiser det av noe annet.",
      },
      { type: "seksjon", id: "velter", tittel: "Det som velter en dag" },
      {
        type: "punkter",
        punkter: [
          "Folk som ikke visste at de skulle være med. Dette er den klart vanligste grunnen.",
          "Stillbilder som dukker opp som ønske på selve dagen. Kapasiteten deles med video — da ryker noe annet.",
          "Lokalet er i drift på en annen måte enn antatt, og vi kan ikke stå der vi planla.",
          "Tomt batteri eller fullt minnekort. Det er kjedelig, og det stopper alt når det først skjer.",
        ],
      },
      {
        type: "merknad",
        tekst:
          "Skal kunden ha stillbilder, må det avklares i planleggingen. Si det som et spørsmål hver gang, ikke vent på at de skal komme på det.",
      },
    ],
    kilder: [
      {
        tittel:
          "Rubinstein, Meyer & Evans (2001): Executive control of cognitive processes in task switching. Journal of Experimental Psychology: Human Perception and Performance 27(4), 763–797",
        url: "https://doi.org/10.1037/0096-1523.27.4.763",
        sjekket: "2026-09-22",
      },
      {
        tittel:
          "Reflektor: leveransen slik den står på nettsiden — én produksjonsdag i måneden, 8–10 videoer",
        url: "https://www.reflektor.no/sosiale-medier-byra",
        sjekket: "2026-09-22",
      },
    ],
  },



];
