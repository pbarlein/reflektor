import type { Rubrikk } from "../rubrikktype.ts";

/** Opptaksfasen. Håndverket, og feilene som ikke lar seg rette etterpå. */
export const OPPTAK: readonly Rubrikk[] = [
  {
    slug: "lyd-kan-ikke-reddes",
    nr: 24,
    tittel: "Lyd er det eneste du ikke kan redde etterpå",
    sammendrag:
      "Dårlig lys kan løftes, skjevt bilde kan beskjæres, og feil farge kan rettes. Dårlig lyd er borte for godt. Her er sjekken som må gå før første opptak.",
    kategori: "opptak",
    medie: {
      type: "video",
      fil: "reels/thewell",
      alt: "Behandling ved en flislagt vegg i dempet lys",
    },
    oppdatert: "2026-09-22",
    godkjent: false,
    ansvarlig: "Produsent",
    prioritet: 100,
    oppsummering: [
      { tekst: "Hvorfor lyd er i en egen klasse", anker: "klasse" },
      { tekst: "Sjekken på hver nye lokasjon", anker: "sjekk" },
      { tekst: "Avstand slår alt annet utstyr", anker: "avstand" },
      {
        tekst: "Romtone: tretti sekunder som redder klippingen",
        anker: "romtone",
      },
      { tekst: "Hør mens det filmes, ikke bare før", anker: "hor" },
    ],
    innhold: [
      { type: "seksjon", id: "klasse", tittel: "Hvorfor lyd er annerledes" },
      {
        type: "avsnitt",
        tekst:
          "Alt annet i et opptak har en vei tilbake. Undereksponert bilde kan løftes. Skjev horisont kan rettes. Feil hvitbalanse er en glidebryter. Lyd med romklang, brumming fra en kjøledisk eller vind i mikrofonen har ingen vei tilbake.",
      },
      {
        type: "avsnitt",
        tekst:
          "Og det oppdages typisk først når materialet åpnes i redigering, dagen etter, når alle har gått hjem. Det er derfor dette er den dyreste enkeltfeilen på en produksjonsdag — ikke fordi lyd er viktigst, men fordi det er den eneste feilen som krever at man filmer på nytt.",
      },
      {
        type: "merknad",
        tekst:
          "Selv på videoer folk ser uten lyd: teksting lages fra lyden. Er lyden ubrukelig, blir tekstingen feil, og da er videoen ubrukelig for begge grupper.",
      },
      { type: "seksjon", id: "sjekk", tittel: "Før første opptak" },
      {
        type: "sjekkliste",
        tittel: "På hver nye lokasjon",
        punkter: [
          "Ta opp ti sekunder stillhet og HØR PÅ DEM med hodetelefoner. Ikke se på nivåmåleren — hør.",
          "Ventilasjon, kjøledisk, kaffemaskin, bakgrunnsmusikk: kan noe slås av? Spør, ikke anta.",
          "Er mikrofonen på personen, ikke på kameraet? Avstand er den største enkeltfaktoren.",
          "Vindbeskyttelse på, også innendørs hvis det er trekk eller vifte.",
          "Nivå: toppene rundt −12 til −6 dB. Klipper det, er det ødelagt.",
          "Batteri i senderen, og et reservebatteri i lomma.",
        ],
      },
      {
        type: "eksempel",
        data: {
          url: "https://www.instagram.com/reel/DbKAm_kJrGq/",
          konto: "saltandstraw",
          hvem: "Salt & Straw — amerikansk iskremkjede fra Portland. Selger iskrem over disk i egne butikker og på nett.",
          folgere: 511400,
          visninger: 259880,
          likes: 6743,
          hentet: "2026-09-21",
          seEtter:
            "Se etter myggen på t-skjorta hans. Den sitter høyt på brystet, omtrent en håndsbredd under haka, og den er fullt synlig i bildet — de har ikke forsøkt å skjule den. Stedet er en iskrembutikk, med kjøleanlegg, folk og disk. En kameramikrofon hadde tatt hele rommet og bare litt av ham. Mygg på hovedpersonen er ikke en oppgradering, det er minstekravet så snart noen skal si noe i et lokale som er i drift.",
        },
      },
      {
        type: "eksempel",
        data: {
          url: "https://www.instagram.com/reel/DaK24mKOlqP/",
          konto: "marriottbonvoy",
          hvem: "Marriott Bonvoy — lojalitetsprogrammet til hotellkjeden Marriott. Selger opphold og medlemsfordeler på tvers av kjedens hotellmerker.",
          folgere: 2463084,
          visninger: 722530,
          likes: 24086,
          hentet: "2026-09-21",
          seEtter:
            "Her er samme grep brukt utendørs, og grunnen er en annen: vind. En mygg på kragen, tett på munnen, gir lyd som tåler luft i bevegelse. Legg også merke til at lyset er jevnt og kommer forfra, uten harde skygger i ansiktet. De har valgt sted for lyd og lys i samme vurdering, ikke først det ene og så det andre.",
        },
      },
      { type: "seksjon", id: "avstand", tittel: "Avstand slår utstyr" },
      {
        type: "avsnitt",
        tekst:
          "Det tredje punktet på lista er det viktigste, og det er fysikk og ikke smak. Lydstyrke faller med kvadratet av avstanden: dobler du avstanden fra munnen til mikrofonen, får du omtrent en fjerdedel av lydenergien inn. Rommet — ventilasjonen, kjøledisken, folkene i bakgrunnen — står derimot omtrent like sterkt uansett hvor mikrofonen er.",
      },
      {
        type: "avsnitt",
        tekst:
          "Konsekvensen er at avstand ikke bare gjør stemmen svakere. Den gjør forholdet mellom stemme og rom dårligere, og det forholdet er det du ikke kan reparere etterpå. En rimelig mygg tjue centimeter fra munnen slår en dyr mikrofon to meter unna, hver gang. Det er derfor svaret på «lyden ble dårlig» nesten aldri er bedre utstyr, men kortere avstand.",
      },
      {
        type: "avsnitt",
        tekst:
          "En ting til, som går motsatt vei av magefølelsen: du skal ikke spille inn høyt for at det skal bli «høyt nok». Kringkasting og strømmetjenester normaliserer lydstyrke på leveransen — den europeiske anbefalingen EBU R 128 setter for eksempel et felles målnivå for hele programmet — og det samme gjør plattformene vi publiserer på. Et opptak som klipper i toppene, er ødelagt for godt. Et opptak som er litt lavt, men rent, løftes på et sekund.",
      },
      { type: "seksjon", id: "romtone", tittel: "Romtone" },
      {
        type: "avsnitt",
        tekst:
          "Ta alltid opp tretti sekunder romtone på hver lokasjon: bare rommet, uten folk og uten bevegelse. Det tar et halvt minutt, og det redder klippovergangene der to opptak med ulik bakgrunnsstøy møtes.",
      },
      {
        type: "avsnitt",
        tekst:
          "Uten romtone hører man hvert klipp som et hopp, fordi stillheten skifter karakter. Med romtone under merkes ikke overgangene.",
      },
      { type: "seksjon", id: "hor", tittel: "Hør underveis" },
      {
        type: "avsnitt",
        tekst:
          "Hør på lyden mens det filmes, ikke bare før. En mikrofon som løsner midt i en tagning, hører du med en gang og ser aldri. Det samme gjelder en jakke som skraper, et armbånd som klirrer og en telefon i lomma som gir interferens.",
      },
    ],
    kilder: [
      {
        tittel:
          "Point Source Audio: 4 methods of lav mic placement — hvorfor avstand til munnen er avgjørende",
        url: "https://www.point-sourceaudio.com/best-place-to-put-a-lavalier/",
        sjekket: "2026-09-22",
      },
      {
        tittel:
          "Sweetwater inSync: Inverse Square Law — lydnivå faller 6 dB per dobling av avstand",
        url: "https://www.sweetwater.com/insync/inverse-square-law/",
        sjekket: "2026-09-22",
      },
      {
        tittel:
          "EBU R 128 (v5.0, november 2023): Loudness normalisation and permitted maximum level of audio signals",
        url: "https://tech.ebu.ch/publications/r128",
        sjekket: "2026-09-22",
      },
    ],
  },



  {
    slug: "filme-folk-som-ikke-vil",
    nr: 27,
    tittel: "Å filme folk som helst slipper",
    sammendrag:
      "De fleste vi filmer er ikke skuespillere, og mange gruer seg. Hvordan du får noe ekte ut av en som er ukomfortabel — på fem minutter.",
    kategori: "opptak",
    medie: {
      type: "bilde",
      fil: "arbeid/portrett-vegg",
      alt: "Portrett av en person utendørs i dagslys",
    },
    oppdatert: "2026-09-22",
    godkjent: false,
    ansvarlig: "Produsent",
    prioritet: 94,
    oppsummering: [
      {
        tekst: "Nervøsitet er normalt, og det syns på kamera",
        anker: "nervos",
      },
      { tekst: "Fem grep som virker nesten alltid", anker: "grep" },
      { tekst: "Aldri be noen «være naturlig»", anker: "naturlig" },
      { tekst: "Når du skal gi deg", anker: "gi-deg" },
      { tekst: "Samtykke: hva som faktisk kreves", anker: "samtykke" },
    ],
    innhold: [
      { type: "seksjon", id: "nervos", tittel: "Nervøsitet syns" },
      {
        type: "avsnitt",
        tekst:
          "De aller fleste vi filmer har aldri gjort det før. De vet ikke hva de skal gjøre med hendene, de hører sin egen stemme for første gang, og de er redde for å se dumme ut foran kolleger. Alt dette syns på kamera, og det er ikke deres feil — det er vår jobb å løse det.",
      },
      {
        type: "avsnitt",
        tekst:
          "Det er også en kundeleveranse. En ansatt som fikk en dårlig opplevelse foran kamera, sier nei neste gang. Da har vi gjort neste produksjonsdag vanskeligere.",
      },
      {
        type: "avsnitt",
        tekst:
          "Én ting er verdt å vite, fordi du kan si den høyt: folk overvurderer systematisk hvor mye andre legger merke til dem. Gilovich, Medvec og Savitsky kalte det rampelyseffekten og målte den i flere forsøk — deltakerne trodde langt flere ville huske hva de hadde på seg eller hva de sa, enn det som faktisk var tilfelle. Vi tar utgangspunkt i vår egen opplevelse av situasjonen og justerer for lite for at andre ikke sitter inni den.",
      },
      {
        type: "avsnitt",
        tekst:
          "Praktisk: «ingen kommer til å se på håret ditt, de ser på det du gjør» er ikke en høflighet. Det er dokumentert, og det er verdt å si det som om du vet det.",
      },
      { type: "seksjon", id: "grep", tittel: "Fem grep" },
      {
        type: "steg",
        steg: [
          {
            tittel: "1 — Start opptaket før dere er i gang",
            tekst:
              "Det beste taket er nesten alltid det første, før personen har rukket å spenne seg. Sett kameraet i gang mens dere fortsatt snakker om noe annet, og still det første spørsmålet der. Du trenger ikke skjule at det går — det er ikke opptaket som gjør folk nervøse, det er «nå gjelder det».",
          },
          {
            tittel: "2 — Still spørsmål om noe de kan",
            tekst:
              "Be dem forklare noe de gjør hver dag. Fagkunnskap gjør folk trygge; å snakke om seg selv gjør dem ikke det.",
          },
          {
            tittel: "3 — Gi dem noe å gjøre med hendene",
            tekst:
              "La dem jobbe mens de snakker. Å skjære, pakke, montere eller skjenke fjerner halve problemet uten at du sier noe.",
          },
          {
            tittel: "4 — Si når det er bra",
            tekst:
              "Et «den var fin» etter første tak endrer hele kroppsspråket. Ikke spar det til slutt.",
          },
          {
            tittel: "5 — Ta det igjen, men ikke mange ganger",
            tekst:
              "Ta to eller tre tak. Etter det blir folk dårligere og ikke bedre, fordi de begynner å høre på seg selv.",
          },
        ],
      },
      {
        type: "eksempel",
        data: {
          url: "https://www.instagram.com/reel/Dc3INy_MIA7/",
          konto: "nandosuk",
          hvem: "Nando's UK & Ireland — restaurantkjede med portugisisk-afrikansk grillkylling. Selger mat over disk i egne restauranter.",
          folgere: 456776,
          visninger: 1207671,
          likes: 84465,
          hentet: "2026-09-21",
          seEtter:
            "Vi ser en person i vernevest på et lager, med en flaske i hendene. Han har en oppgave — han holder noe, og han gjør noe — og det er derfor han ser rolig ut. Ingen står stille og «er seg selv». Dette er den mest sette videoen på kontoen de siste tre månedene, foran alt det som åpenbart har kostet mer. Grepet du kan kopiere, er å gi personen den jobben de gjør til daglig, og så filme den.",
        },
      },
      {
        type: "eksempel",
        data: {
          url: "https://www.instagram.com/reel/Dc6VZ86x4mH/",
          konto: "shakeshack",
          hvem: "Shake Shack — amerikansk burgerkjede. Selger burgere og milkshake over disk i egne restauranter.",
          folgere: 911636,
          visninger: 276351,
          likes: 8580,
          hentet: "2026-09-21",
          seEtter:
            "Her er samme prinsipp, på et kjøkken. Han står bak sin egen disk, i sine egne klær, og rekker noe mot kameraet. Hendene er opptatt, kroppen er på hjemmebane, og blikket går til kameraet bare et øyeblikk. Sammenlign med hvordan det hadde sett ut om han var bedt om å stille seg foran disken og fortelle om stedet.",
        },
      },
      { type: "seksjon", id: "naturlig", tittel: "Ikke si «vær naturlig»" },
      {
        type: "avsnitt",
        tekst:
          "Det er den vanligste regien, og den virker ikke. Den gir personen en oppgave hen ikke kan løse, og bekrefter samtidig at hen ikke er naturlig nå. Gi en konkret handling i stedet: «se på meg, ikke i kameraet», «fortell det til meg som om jeg aldri har vært her».",
      },
      {
        type: "avsnitt",
        tekst:
          "Det er ikke bare klønete — det virker motsatt vei. Wegners teori om ironiske prosesser beskriver hvorfor: for å kontrollere at du ikke virker anspent, må du hele tiden lete etter tegn på at du er det. Kontrollen krever altså at du overvåker nøyaktig det du prøver å unngå, og under press og tidsnød tar overvåkningen over. Å be noen slutte å virke nervøs, er å be dem tenke på nervøsiteten sin.",
      },
      {
        type: "avsnitt",
        tekst:
          "Derfor virker en handling bedre enn en instruks om å føle noe. «Skjær opp den ene til» gir noe å gjøre. «Slapp av» gir noe å passe på.",
      },
      { type: "seksjon", id: "gi-deg", tittel: "Når du skal gi deg" },
      {
        type: "avsnitt",
        tekst:
          "Noen kommer ikke til å bli komfortable, og det er greit. Da filmer du hendene, arbeidet og resultatet i stedet, og bruker stemmen til noen andre. En video uten ansiktet deres er mye bedre enn en video der de ser ulykkelige ut.",
      },
      { type: "seksjon", id: "samtykke", tittel: "Samtykke" },
      {
        type: "avsnitt",
        tekst:
          "Datatilsynet skiller mellom portrettbilder, der én eller flere bestemte personer er hovedmotivet, og situasjonsbilder, der ingen enkeltperson er i fokus. Hovedregelen er at arbeidsgiver alltid bør spørre om samtykke før bilder eller film der ansatte kan gjenkjennes, publiseres. Alt vi lager for en kunde er i praksis portrett: vi filmer bestemte mennesker, tett på, for å publisere det.",
      },
      {
        type: "avsnitt",
        tekst:
          "I praksis betyr det tre ting. Spør før du filmer, ikke etter. Si hvor det skal publiseres — «Instagram og Facebook for arbeidsgiveren din» er konkret nok. Og godta et nei uten å forhandle: et samtykke som ble gitt fordi sjefen sto i rommet, er ikke verdt papiret.",
      },
      {
        type: "merknad",
        tekst:
          "Ansvaret for samtykke ligger hos kunden som arbeidsgiver, ikke hos oss. Men det er vi som står der med kameraet, og det er vi som oppdager at ingen har spurt. Spør, og si fra til kundeansvarlig hvis svaret er uklart.",
      },
    ],
    kilder: [
      {
        tittel:
          "Datatilsynet: Bilder av ansatte på nett — portrettbilder, situasjonsbilder og samtykke",
        url: "https://www.datatilsynet.no/personvern-pa-ulike-omrader/personvern-pa-arbeidsplassen/bilder-ansatte_nett/",
        sjekket: "2026-09-22",
      },
      {
        tittel:
          "Gilovich, Medvec & Savitsky (2000): The spotlight effect in social judgment. Journal of Personality and Social Psychology 78(2), 211–222",
        url: "https://doi.org/10.1037/0022-3514.78.2.211",
        sjekket: "2026-09-22",
      },
      {
        tittel:
          "Wegner (1994): Ironic processes of mental control. Psychological Review 101(1), 34–52",
        url: "https://doi.org/10.1037/0033-295X.101.1.34",
        sjekket: "2026-09-22",
      },
    ],
  },


];
