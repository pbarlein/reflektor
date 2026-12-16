import type { Rubrikk } from "../rubrikktype.ts";

/** Publiseringsfasen. To poster i uka, hele året. */
export const PUBLISERING: readonly Rubrikk[] = [
  {
    slug: "rytmen-to-i-uka",
    nr: 35,
    tittel: "Rytmen er hele produktet",
    sammendrag:
      "Kunden kjøper ikke 8–10 videoer. De kjøper at kontoen aldri står stille. Slik fordeles en måneds materiale så rytmen tåler at noe går galt.",
    kategori: "publisering",
    medie: {
      type: "video",
      fil: "reels/soulcake",
      alt: "To personer med kaffe foran en rosa vegg",
    },
    oppdatert: "2026-09-22",
    godkjent: false,
    ansvarlig: "Kundeansvarlig",
    prioritet: 100,
    oppsummering: [
      { tekst: "Regnestykket bak to i uka", anker: "regnestykke" },
      {
        tekst: "Forspranget er viktigere enn den perfekte posten",
        anker: "forsprang",
      },
      { tekst: "Fire steg for å legge måneden", anker: "steg" },
      { tekst: "Juli og romjulen er vår beste tid", anker: "ferie" },
    ],
    innhold: [
      { type: "seksjon", id: "regnestykke", tittel: "Regnestykket" },
      {
        type: "avsnitt",
        tekst:
          "2 poster i uken. En måned har fire eller fem publiseringsuker, altså åtte eller ti poster — det er derfor produksjonsmålet er 8–10. Én video er én post, og de to postene går til Instagram med krysspublisering til Facebook — ikke to på hver.",
      },
      { type: "seksjon", id: "forsprang", tittel: "Forspranget" },
      {
        type: "avsnitt",
        tekst:
          "Ligger det alltid to uker med ferdig innhold i kø, overlever rytmen sykdom, en utsatt produksjonsdag og en ferie. Gjør den ikke det, er den ett uhell unna et hull kunden ser.",
      },
      {
        type: "merknad",
        tekst:
          "Derfor er et forsprang viktigere enn en perfekt post. En litt svakere video som går ut i tide, er bedre enn en veldig god video som kommer etter et hull.",
      },
      { type: "seksjon", id: "steg", tittel: "Fire steg" },
      {
        type: "steg",
        steg: [
          {
            tittel: "1 — Sorter etter tidsavhengighet",
            tekst:
              "Det som er knyttet til en dato eller en sesong, låses først. Resten kan flyttes fritt, og det er den delen som redder rytmen.",
          },
          {
            tittel: "2 — Sett to faste ukedager",
            tekst:
              "Samme to dager hver uke. Faste dager gjør hull synlige for oss før de blir synlige for kunden.",
          },
          {
            tittel: "3 — Legg i kø med en gang",
            tekst:
              "Innhold som venter på «riktig øyeblikk» blir liggende. Riktig øyeblikk er som regel neste faste dag.",
          },
          {
            tittel: "4 — Sikre rytmen før du finner ny dato",
            tekst:
              "Blir en produksjonsdag utsatt, er første oppgave å fylle køen, ikke å finne ny dato. Kunden merker et hull i feeden lenge før de merker at en dag ble flyttet.",
          },
        ],
      },
      { type: "seksjon", id: "ferie", tittel: "Juli og romjulen" },
      {
        type: "avsnitt",
        tekst:
          "Det er ukene der nesten alle andre slutter å publisere. Det er også ukene der kontinuitet er lettest å merke — i vår favør. En konto som går som vanlig i fellesferien, ser ut som en bedrift som har orden på seg.",
      },
      {
        type: "avsnitt",
        tekst:
          "Grunnen til at rytmen behandles som selve produktet, er ikke at plattformen straffer hull. Det vet vi ikke. Grunnen er kunden: undersøkelser av hvorfor kunder bytter byrå peker gjentatte ganger på manglende kommunikasjon og at byrået ikke får vist hva som faktisk leveres. Et hull i feeden er det mest synlige beviset et abonnement kan gi på at ingenting skjer — og det er synlig for kunden hver eneste dag det varer.",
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
        tittel:
          "Reflektor: leveransen slik den står på nettsiden — publisering to ganger i uken med krysspublisering",
        url: "https://www.reflektor.no/sosiale-medier-byra",
        sjekket: "2026-09-22",
      },
    ],
  },

  {
    slug: "hva-tallene-betyr",
    nr: 36,
    tittel: "Hva tallene betyr, og hva de ikke betyr",
    sammendrag:
      "Visninger er det minst nyttige tallet på skjermen. Her er hva du faktisk skal se på, og hvordan du snakker om det med en kunde uten å love noe.",
    kategori: "publisering",
    medie: {
      type: "bilde",
      fil: "arbeid/kontor",
      alt: "Nærbilde av en person i strikkegenser, filmet i dempet lys",
    },
    oppdatert: "2026-09-22",
    godkjent: false,
    ansvarlig: "Kundeansvarlig",
    prioritet: 94,
    oppsummering: [
      {
        tekst: "Hvorfor visninger er nesten ubrukelig alene",
        anker: "visninger",
      },
      { tekst: "De fire tallene som faktisk sier noe", anker: "fire" },
      { tekst: "Én post sier ingenting. Ti sier noe", anker: "ti" },
      { tekst: "Slik snakker du om tall uten å love noe", anker: "snakk" },
    ],
    innhold: [
      { type: "seksjon", id: "visninger", tittel: "Visninger alene" },
      {
        type: "avsnitt",
        tekst:
          "Visninger forteller hvor mange som fikk se noe, ikke hvor mange som fikk noe ut av det. En video kan få mange visninger fordi den ble vist bredt og deretter droppet raskt. Det er ikke en suksess — det er en åpning som lovet noe innholdet ikke holdt.",
      },
      { type: "seksjon", id: "fire", tittel: "Fire tall som sier noe" },
      {
        type: "tabell",
        kolonner: ["Tall", "Hva det sier", "Hva du gjør med det"],
        rader: [
          [
            "Hvor mange som blir forbi de første sekundene",
            "Om åpningen holder det den lover",
            "Svakt tall: bytt åpning, ikke hele videoen",
          ],
          [
            "Hvor stor andel som ser til slutten",
            "Om lengden passer innholdet",
            "Faller det tidlig: kort ned, eller flytt poenget fram",
          ],
          [
            "Lagringer og delinger",
            "Om innholdet var nyttig nok til å tas vare på",
            "Deling står først blant signalene Instagram selv oppgir. Lag mer av det som lagres og deles",
          ],
          [
            "Profilbesøk etter en post",
            "Om noen ble nysgjerrige på bedriften",
            "Et sterkere tegn på interesse enn en like, og verdt mer oppmerksomhet enn visningstallet",
          ],
        ],
      },
      { type: "seksjon", id: "ti", tittel: "Én post sier ingenting" },
      {
        type: "avsnitt",
        tekst:
          "Enkeltposter svinger voldsomt, av grunner ingen kontrollerer. Se på ti poster, ikke én. Det du leter etter er mønstre: hvilken type innhold som gjentatte ganger gjør det bedre enn snittet på samme konto.",
      },
      {
        type: "avsnitt",
        tekst:
          "Feilen har et navn. Tversky og Kahneman kalte den troen på loven om små tall: vi behandler et lite utvalg som om det var representativt for helheten. De fant den hos yrkesforskere som burde visst bedre — så du skal ikke regne med at du er immun fordi du er oppmerksom på den.",
      },
      {
        type: "avsnitt",
        tekst:
          "Praktisk betyr det at «den videoen gikk dårlig, vi slutter med den typen» er en konklusjon du ikke har dekning for etter én post. Etter ti poster av samme type, har du det.",
      },
      {
        type: "merknad",
        tekst:
          "Sammenlign alltid en konto med seg selv, aldri med en annen. Følgertall, bransje og historikk gjør sammenligning på tvers av kontoer meningsløs.",
      },
      {
        type: "eksempel",
        data: {
          url: "https://www.instagram.com/reel/DbVpuvrthtg/",
          konto: "theordinary",
          hvem: "The Ordinary — kanadisk hudpleiemerke. Selger virkestoffbaserte serum til lav pris, i egne butikker og på nett.",
          folgere: 3098837,
          visninger: 9643855,
          likes: 2682,
          hentet: "2026-09-21",
          seEtter:
            "Posten har 9 643 855 visninger og 2 682 likes. Det er 0,03 prosent, altså under én like per tre tusen visninger. Vi vet ikke sikkert hvorfor, men et så skjevt forhold peker mot at visningene er kjøpt frem til folk som ikke følger kontoen. Det er verken juks eller feil bruk av penger. Men det er ikke det samme som at innholdet traff, og det er ikke et tall du skal legge fram for en kunde som bevis på at noe fungerte.",
        },
      },
      {
        type: "eksempel",
        data: {
          url: "https://www.instagram.com/reel/DbnwggJt_rQ/",
          konto: "theordinary",
          hvem: "The Ordinary — kanadisk hudpleiemerke. Selger virkestoffbaserte serum til lav pris, i egne butikker og på nett.",
          folgere: 3098837,
          visninger: 1863446,
          likes: 77616,
          hentet: "2026-09-21",
          seEtter:
            "Dette er samme konto og samme måned, med en femdel av visningene — og 77 616 likes. Det er 4,2 prosent, altså over hundre ganger høyere responsrate enn posten ved siden av. Her er poenget med hele rubrikken samlet på ett sted: den «dårligere» videoen er den som traff. Når du leser tall for en kunde, se alltid på forholdet mellom visninger og respons, aldri på visningene alene.",
        },
      },
      { type: "seksjon", id: "snakk", tittel: "Hvordan du snakker om det" },
      {
        type: "avsnitt",
        tekst:
          "Si hva vi ser, hva vi tror det betyr, og hva vi gjør med det neste måned. Det holder med tre setninger. Ikke lov et tall. Vi har ingen kontroll over rekkevidde, og et tall kunden husker, må vi svare for neste måned.",
      },
      {
        type: "sitat",
        tekst:
          "Vi ser at de to videoene der noen forklarer noe, ble lagret mest. Vi tror folk bruker dem som oppslag. Neste måned lager vi tre av den typen.",
        kilde: "Eksempel på hvordan det kan sies",
      },
    ],
    kilder: [
      {
        tittel:
          "Instagram: Instagram Ranking Explained — How Our Algorithm Works",
        url: "https://about.instagram.com/blog/announcements/instagram-ranking-explained",
        sjekket: "2026-09-22",
      },
      {
        tittel:
          "Tversky & Kahneman (1971): Belief in the law of small numbers. Psychological Bulletin 76(2), 105–110",
        url: "https://doi.org/10.1037/h0031322",
        sjekket: "2026-09-22",
      },
    ],
  },



];
