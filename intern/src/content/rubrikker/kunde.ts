import type { Rubrikk } from "../rubrikktype.ts";

/**
 * Kundeforholdet.
 *
 * Denne kategorien er den som ligger nærmest Reflektors to mål. Den er
 * skrevet mot et funn som går igjen i undersøkelser av hvorfor kunder
 * forlater byråer: det handler nesten aldri om pris, og nesten alltid om
 * at noen sluttet å være proaktiv.
 */
export const KUNDE: readonly Rubrikk[] = [
  {
    slug: "hvorfor-kunder-slutter",
    nr: 14,
    tittel: "Hvorfor kunder slutter — og hva som faktisk holder dem",
    sammendrag:
      "Pris er nesten aldri grunnen. Undersøkelser peker på det samme hver gang: manglende initiativ og dårlig kommunikasjon. Begge deler er innenfor vår kontroll.",
    kategori: "kunde",
    medie: {
      type: "video",
      fil: "reels/egon",
      alt: "Anrettede retter på et bord, sett ovenfra",
    },
    oppdatert: "2026-09-22",
    godkjent: false,
    ansvarlig: "Daglig leder",
    prioritet: 100,
    oppsummering: [
      { tekst: "Hva undersøkelsene peker på", anker: "funn" },
      { tekst: "Pris er ikke problemet", anker: "pris" },
      { tekst: "De tre varsellampene", anker: "varsel" },
      { tekst: "Hva det betyr for deg, konkret", anker: "deg" },
    ],
    innhold: [
      { type: "seksjon", id: "funn", tittel: "Hva undersøkelsene peker på" },
      {
        type: "avsnitt",
        tekst:
          "Bransjeundersøkelser av hvorfor kunder bytter byrå lander gjentatte ganger på de samme toppårsakene: manglende proaktiv rådgivning, dårlig kommunikasjon, og manglende evne til å vise verdien av det som leveres.",
      },
      {
        type: "avsnitt",
        tekst:
          "Legg merke til hva som IKKE står der. Ikke «for dårlig kvalitet på videoene». Ikke «for lite kreativt». De tre handler alle om hvordan kunden opplever å jobbe med oss mellom leveransene.",
      },
      {
        type: "avsnitt",
        tekst:
          "Innvendingen mot slike undersøkelser er rimelig: folk oppgir ikke alltid den virkelige grunnen til at de gikk. Derfor er det verdt å kjenne til ett forsøk som måler det motsatte veien. Retana, Forman og Wu fulgte 2 673 nye kunder hos en skytjenesteleverandør. 366 av dem ble plukket ut til å få uoppfordret hjelp i gang — ingen bedre produkt, bare kontakt de ikke hadde bedt om. Blant dem ble frafallet den første uken halvert.",
      },
      {
        type: "avsnitt",
        tekst:
          "Det er ikke vår bransje, og effekten avtok etter den første uken. Men det er et kontrollert forsøk, og det peker samme vei som undersøkelsene: initiativet fra leverandøren er i seg selv det som holder på folk.",
      },
      {
        type: "merknad",
        tekst:
          "Tallene i slike undersøkelser varierer mellom kilder og bør ikke siteres til kunder som fasit. Rangeringen er likevel påfallende stabil, og det er rangeringen som er poenget her.",
      },
      { type: "seksjon", id: "pris", tittel: "Pris er ikke problemet" },
      {
        type: "avsnitt",
        tekst:
          "Pris rangerer typisk langt nede på listen over hvorfor kunder går. Det har en praktisk konsekvens: å tilby rabatt til en kunde som vurderer å slutte, løser sjelden noe. Det bekrefter bare at prisen var temaet, og da er neste samtale også om pris.",
      },
      {
        type: "avsnitt",
        tekst:
          "Sier en kunde at det er for dyrt, er det verdt å spørre én gang til hva som ligger bak. Ofte er «for dyrt» en høflig måte å si «jeg ser ikke hva jeg får».",
      },
      { type: "seksjon", id: "varsel", tittel: "Tre varsellamper" },
      {
        type: "punkter",
        punkter: [
          "Kunden slutter å svare like raskt som før. Det er ikke fiendtlig, bare tregere, og det kommer nesten alltid først.",
          "Møtene blir korte og praktiske. Ingen spør om ideer lenger.",
          "De begynner å publisere ting selv, ved siden av det vi lager.",
        ],
      },
      {
        type: "avsnitt",
        tekst:
          "Alle tre er signaler om at kunden har begynt å tenke på oss som en leverandør i stedet for en partner. Det er reversibelt, men bare hvis noen oppdager det og gjør noe.",
      },
      { type: "seksjon", id: "deg", tittel: "Hva det betyr for deg" },
      {
        type: "avsnitt",
        tekst:
          "Det viktigste funnet er samtidig det mest oppmuntrende: årsakene er ting vi styrer selv. Ingen av dem krever større budsjett, bedre utstyr eller flere folk. De krever at noen tar initiativ, holder kunden informert, og viser hva som faktisk er levert.",
      },
      {
        type: "sitat",
        tekst: "Ved å alltid være proaktiv, godt forberedt og entusiastisk.",
        kilde: "Pål — om hvordan vi når begge målene",
      },
      {
        type: "avsnitt",
        tekst:
          "Det er ikke en plakat. Det er en ganske presis beskrivelse av de tre tingene undersøkelsene sier at kunder savner når de går.",
      },
    ],
    kilder: [
      {
        tittel:
          "ALM Corp: Why clients fire marketing agencies — common reasons and warning signs",
        url: "https://almcorp.com/blog/why-clients-fire-marketing-agencies-retention-scripts/",
        sjekket: "2026-09-21",
      },
      {
        tittel: "Focus Digital: Average marketing agency churn report",
        url: "https://focus-digital.co/average-marketing-agency-churn/",
        sjekket: "2026-09-21",
      },
      {
        tittel:
          "Retana, Forman & Wu (2016): Proactive Customer Education, Customer Retention, and Demand for Technology Support — Evidence from a Field Experiment. Manufacturing & Service Operations Management 18(1), 34–50",
        url: "https://doi.org/10.1287/msom.2015.0547",
        sjekket: "2026-09-22",
      },
    ],
  },

  {
    slug: "proaktiv-kundekontakt",
    nr: 15,
    tittel: "Proaktiv kontakt mellom produksjonsdagene",
    sammendrag:
      "Kunden ser oss én dag i måneden. De resterende tjuetre er det opp til oss om vi finnes. En rytme som gjør «proaktiv» til noe konkret.",
    kategori: "kunde",
    medie: {
      type: "bilde",
      fil: "arbeid/pa-vei",
      alt: "Person med bagasje på vei gjennom en parkeringskjeller",
    },
    oppdatert: "2026-09-22",
    godkjent: false,
    ansvarlig: "Kundeansvarlig",
    prioritet: 96,
    oppsummering: [
      { tekst: "Tjuetre dager uten oss", anker: "dager" },
      { tekst: "Fire kontaktpunkter i måneden", anker: "punkter" },
      { tekst: "Slik låser du leveringsdatoen", anker: "dato" },
      {
        tekst: "Retningen, ikke hyppigheten, gjør det proaktivt",
        anker: "retning",
      },
    ],
    innhold: [
      { type: "seksjon", id: "dager", tittel: "Tjuetre dager" },
      {
        type: "avsnitt",
        tekst:
          "En kunde på abonnement ser oss én dag i måneden. De resterende tjuetre virkedagene er det opp til oss om vi finnes. Blir vi tause mellom dagene, er det ikke kvaliteten på videoene som vurderes når fakturaen kommer — det er om det føltes som om noe skjedde.",
      },
      { type: "seksjon", id: "punkter", tittel: "Fire kontaktpunkter" },
      {
        type: "steg",
        steg: [
          {
            tittel: "Dagen etter produksjonsdagen",
            tekst:
              "Takk for dagen, og lås leveringsdatoen hvis den ikke allerede er låst. Ikke send materiale — det skaper bare merarbeid når dagen etter ikke er fristen uansett.",
          },
          {
            tittel: "Når første video er ute",
            tekst:
              "Si fra at den er publisert, og hvor. Kunden skal aldri oppdage sin egen publisering ved en tilfeldighet.",
          },
          {
            tittel: "Midt mellom to produksjonsdager",
            tekst:
              "Kom med ett konkret forslag, basert på noe du faktisk har sett: en ny rett, en sesong som kommer, eller et lokale som er pusset opp.",
          },
          {
            tittel: "Uken før neste dag",
            tekst:
              "Bekreft tid, sted og hvem som stiller. Dette er også siste frist for å melde behov for stillbilder, siden de deler kapasitet med video.",
          },
        ],
      },
      { type: "seksjon", id: "dato", tittel: "Slik låser du datoen" },
      {
        type: "avsnitt",
        tekst:
          "Leveringsdato skal helst avtales før eller under opptaket. Er den ikke det, avtales den dagen etter — og da er det du som sier datoen.",
      },
      {
        type: "punkter",
        punkter: [
          "Si ÉN dato. Ikke «i løpet av neste uke», ikke «rundt månedsskiftet». En uke er ikke en frist, det er et område kunden fyller med forventninger.",
          "Datoen er din, ikke kundens. Regn den ut fra hva du har i produksjon fra før og hvem som er tilgjengelig — ikke fra når det hadde vært hyggelig å levere.",
          "Si den som en opplysning, ikke et spørsmål. «Dere har materialet torsdag 9. oktober» gjør jobben. «Når trenger dere det?» flytter avgjørelsen til den som ikke vet hva den koster.",
          "Legg inn margin. En dato du holder er verdt mer enn en tidlig dato du sprekker på — og den du sprekker på, er den kunden husker.",
        ],
      },
      {
        type: "merknad",
        tekst:
          "Ber kunden om noe tidligere, er det en forhandling og ikke en ordre. Da sier du hva som må vike for å få det til, og lar dem velge. Det er forskjellen på å være imøtekommende og å love noe du ikke kan holde.",
      },
      { type: "seksjon", id: "retning", tittel: "Retningen" },
      {
        type: "avsnitt",
        tekst:
          "Det som gjør kontakten proaktiv er ikke hyppigheten. Det er retningen: vi kommer med noe, i stedet for å spørre om noe. Fire meldinger der alle fire ber kunden om noe, er reaktiv kontakt i fire porsjoner.",
      },
      {
        type: "merknad",
        tekst:
          "Et forslag trenger ikke være stort for å telle. Det må bare være ditt, og det må vise at du har sett på dem siden sist.",
      },
      {
        type: "avsnitt",
        tekst:
          "At retningen betyr noe i seg selv, er målt. I et feltforsøk hos en skytjenesteleverandør fikk 366 av 2 673 nye kunder uoppfordret hjelp i gang. De stilte 19,6 prosent færre spørsmål den første uken, brukte tjenesten 46,6 prosent mer i løpet av de neste åtte månedene, og frafallet den første uken ble halvert. Produktet var identisk. Det eneste som skilte gruppene, var hvem som tok kontakt først.",
      },
      {
        type: "avsnitt",
        tekst:
          "Legg merke til det andre tallet også: de spurte MINDRE. Proaktiv kontakt er ikke mer arbeid som legges oppå det du allerede gjør. Det flytter arbeidet til et tidspunkt du velger selv, fra et tidspunkt kunden velger.",
      },
    ],
    kilder: [
      {
        tittel:
          "Retana, Forman & Wu (2016): Proactive Customer Education, Customer Retention, and Demand for Technology Support — Evidence from a Field Experiment. Manufacturing & Service Operations Management 18(1), 34–50",
        url: "https://doi.org/10.1287/msom.2015.0547",
        sjekket: "2026-09-22",
      },
      {
        tittel:
          "ALM Corp: Why clients fire marketing agencies — common reasons and warning signs",
        url: "https://almcorp.com/blog/why-clients-fire-marketing-agencies-retention-scripts/",
        sjekket: "2026-09-21",
      },
    ],
  },





  {
    /*
     * FLYTTET FRA PLANLEGGINGSFASEN 28.09.2026.
     *
     * Den sto under planlegging fordi kundemøtet er der planen blir til.
     * Men seksjonene i rubrikken er «Fem sjekkpunkter», «Kom med noe» og
     * «Når du ikke kan tallet» — alle tre handler om møtet, ingen om
     * opptaksdagen. Kundeforholdet lister dessuten «Møter» i sin egen
     * beskrivelse, og malen «Oppsummering etter kundemøte» parer denne
     * med `proaktiv-kundekontakt`, som allerede ligger her.
     */
    slug: "forberedt-til-kundemote",
    nr: 33,
    tittel: "Godt forberedt til kundemøte",
    sammendrag:
      "«Godt forberedt» er det andre ordet i målet vårt. Her er hva det betyr konkret, i minuttene før du går inn.",
    kategori: "kunde",
    medie: {
      type: "bilde",
      fil: "arbeid/scene-vegg",
      alt: "Presentasjon foran storskjerm i en konferansesal",
    },
    oppdatert: "2026-09-22",
    godkjent: false,
    ansvarlig: "Kundeansvarlig",
    prioritet: 90,
    oppsummering: [
      { tekst: "Fem sjekkpunkter før du går inn", anker: "sjekk" },
      { tekst: "Kom med noe — ikke bare en agenda", anker: "kom" },
      { tekst: "Når du blir spurt om et tall du ikke kan", anker: "tall" },
    ],
    innhold: [
      {
        type: "avsnitt",
        tekst:
          "Kunden merker forberedelse på ett sekund, og fraværet av den på mindre. Forskjellen er sjelden hvor lang tid du brukte — det er om du har sett på dem i det hele tatt siden sist.",
      },
      { type: "seksjon", id: "sjekk", tittel: "Fem sjekkpunkter" },
      {
        type: "sjekkliste",
        tittel: "Før du går inn",
        punkter: [
          "Åpne kundens konto og se de siste postene. Vet du hvilken som gikk best?",
          "Har de publisert noe selv siden sist, utenom det vi lager?",
          "Hva ble lovet i forrige møte, og er det gjort?",
          "Har du ETT konkret forslag med deg?",
          "Vet du hvem som kommer, og hva de har ansvar for?",
        ],
      },
      { type: "seksjon", id: "kom", tittel: "Kom med noe" },
      {
        type: "avsnitt",
        tekst:
          "Det fjerde punktet er det som skiller et forberedt møte fra et pent møte. Et møte der vi bare spør hva kunden ønsker seg, flytter jobben vår over på dem — og det er nøyaktig den jobben de betaler for å slippe.",
      },
      {
        type: "avsnitt",
        tekst:
          "Forslaget trenger ikke være stort. «Dere har en ny rett på menyen fra mandag — vi filmer den først på neste produksjonsdag» er nok. Poenget er retningen: vi kommer med noe, i stedet for å be om noe.",
      },
      {
        type: "avsnitt",
        tekst:
          "Det er ikke bare god tone. Undersøkelser av hvorfor kunder bytter byrå lander gjentatte ganger på manglende proaktiv rådgivning som en av toppårsakene — altså nøyaktig det å møte opp uten å ha noe med seg. Og i et feltforsøk hos en skytjenesteleverandør ble frafallet den første uken halvert blant de kundene som fikk uoppfordret hjelp i gang, sammenlignet med dem som måtte spørre selv. Initiativet var hele forskjellen.",
      },
      { type: "seksjon", id: "tall", tittel: "Når du ikke kan tallet" },
      {
        type: "avsnitt",
        tekst:
          "Si at du sjekker og svarer samme dag. Et anslag som viser seg å være feil, koster mer enn en times venting — og det koster på et sted som er dyrt å reparere, nemlig om kunden kan stole på det du sier.",
      },
    ],
    kilder: [
      {
        tittel:
          "Retana, Forman & Wu (2016): Proactive Customer Education, Customer Retention, and Demand for Technology Support — Evidence from a Field Experiment. Manufacturing & Service Operations Management 18(1), 34–50",
        url: "https://doi.org/10.1287/msom.2015.0547",
        sjekket: "2026-09-22",
      },
      {
        tittel:
          "ALM Corp: Why clients fire marketing agencies — common reasons and warning signs",
        url: "https://almcorp.com/blog/why-clients-fire-marketing-agencies-retention-scripts/",
        sjekket: "2026-09-21",
      },
    ],
  },
];
