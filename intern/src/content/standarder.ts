import type { Spor } from "./faser.ts";

/**
 * Standardene: det som er bestemt om hvordan vi jobber.
 *
 * ── DETTE ER DEN ENESTE SEKSJONEN SOM ER HELE POENGET ─────────────────────
 *
 * Siden skal være fasiten på hvordan en innholdsprodusent i Reflektor
 * jobber. Alt annet — oppslagene, promptene, oppskriftene, malene — er
 * hjelpemidler. Standarden er selve svaret. I dag er den tom i alle fem
 * spor, og det er riktig gjengitt: ingenting er vedtatt ennå.
 *
 * ── HVORFOR UTKASTET LIGGER I SAMME FIL SOM SVARET ────────────────────────
 *
 * `utkast` er forslag til overskrifter med et spørsmål under hver. Det er
 * ikke pynt på en tom side: det er der for å fjerne det blanke arket. Å
 * svare på «hva må være avklart før vi setter dato?» er en annen og mye
 * mindre oppgave enn å «skrive standarden for planlegging».
 *
 * Utkastet står i SAMME objekt som `avsnitt`, rett over der teksten skal
 * inn. Den som åpner filen for å skrive, har spørsmålet foran seg mens han
 * svarer, og slipper å lete i en annen fil etter hva seksjonen var ment å
 * dekke.
 *
 * ── UTKASTET ER IKKE ET VEDTAK, OG MÅ IKKE KUNNE LESES SOM ETT ────────────
 *
 * Overskriftene er eksempler. De er skrevet for å være lette å si nei til.
 * Sletter Magne alle fem og skriver andre, har malverket gjort jobben sin —
 * det var aldri meningen at de skulle overleve, bare at de skulle få noen
 * til å begynne. Derfor er de merket som utkast i grensesnittet, og derfor
 * sier ingen av dem hva standarden BLIR.
 *
 * ── PROVENIENS ER PÅKREVD NÅR DET FØRST STÅR NOE ──────────────────────────
 *
 * Har et spor `avsnitt`, må det også ha `vedtatt` og `eier`. En regel uten
 * dato og eier er en regel ingen kan utfordre: man vet ikke om den er fra i
 * fjor, og man vet ikke hvem man skal spørre. Testen håndhever det.
 */

/** Ett punkt i utkastet: en overskrift, og hva avsnittet under skal svare på. */
export type Utkastpunkt = {
  /** Konkret eksempel på en overskrift. Ment å byttes ut. */
  overskrift: string;
  /** Spørsmålet teksten skal svare på, eller en kort instruks om hvordan. */
  hjelp: string;
};

/** Et ferdig avsnitt i en vedtatt standard. */
export type Avsnitt = {
  overskrift: string;
  /** Teksten. Skriv i du-form, og skriv det du faktisk gjør. */
  tekst: string;
};

export type Standard = {
  spor: Spor;
  /** Vises så lenge `avsnitt` er tom. Forsvinner av seg selv. */
  utkast: readonly Utkastpunkt[];
  /** Den vedtatte standarden. Tom til noen har skrevet den. */
  avsnitt: readonly Avsnitt[];
  /** ISO-dato. Påkrevd så snart `avsnitt` ikke er tom. */
  vedtatt?: string;
  /** Hvem som eier den og svarer på spørsmål om den. */
  eier?: string;
};

/**
 * Ett oppslag per spor. `Record` og ikke en liste, slik at et nytt spor i
 * faser.ts ikke kompilerer før det har fått en standard her.
 */
export const STANDARDER: Record<Spor, Standard> = {
  planlegging: {
    spor: "planlegging",
    avsnitt: [],
    utkast: [
      {
        overskrift: "Dette må være avklart før vi setter dato",
        hjelp: "Skriv listen over det som faktisk har stoppet et opptak før — tilgang, nøkler, en kontaktperson som er til stede, produkter som er pakket ut. Da kan den sendes som den er.",
      },
      {
        overskrift: "Hvor mange idéer vi møter opp med",
        hjelp: "Hva er nok til at en dag ikke stopper opp? Og hvor mye planlegging viser seg uansett å bli endret på stedet?",
      },
      {
        overskrift: "Hva vi sier i oppstartsmøtet",
        hjelp: "Hva kunden skal sitte igjen med etter det første møtet. Ta med det vi ikke lover — den delen sparer en vanskelig samtale i mars.",
      },
      {
        overskrift: "Når befaring er nødvendig, og når den ikke er det",
        hjelp: "Beskriv de to situasjonene du selv kjenner igjen. Ett eksempel på hver er mer verdt enn en regel.",
      },
    ],
  },

  opptak: {
    spor: "opptak",
    avsnitt: [],
    utkast: [
      {
        overskrift: "Det vi alltid filmer, uansett kunde",
        hjelp: "Minimumslisten — den som gjør at en dag aldri ender med for lite å klippe på.",
      },
      {
        overskrift: "Lyd",
        hjelp: "Hva som må være på plass før første tagning. Lyd er det som sjeldnest lar seg redde i etterkant; skriv det du skulle ønske noen hadde sagt til deg første gang.",
      },
      {
        overskrift: "Når du ringer kundeansvarlig fra stedet",
        hjelp: "Hvilke situasjoner er verdt et avbrudd, og hvilke avgjør du selv? Si det som to korte lister.",
      },
      {
        overskrift: "Stillbilder",
        hjelp: "Hvilke stillbilder produsenten velger, er et kreativt valg. Si hva som likevel bør være med når dagen er over, og hvorfor.",
      },
    ],
  },

  etterarbeid: {
    spor: "etterarbeid",
    avsnitt: [],
    utkast: [
      {
        overskrift: "Slik ligger materialet i Dropbox",
        hjelp: "Mappestrukturen og hva hver mappe heter. Målet er at en ny ansatt finner fram uten å spørre noen.",
      },
      {
        overskrift: "Det som skal være likt i alle klipp for samme kunde",
        hjelp: "Tekstplate, farger, lyd, lengde. Hva er bestemt én gang for alle, og hva velger produsenten hver gang?",
      },
      {
        overskrift: "Hva som eksporteres, og i hvilke formater",
        hjelp: "Skriv listen slik den er i dag, selv om den er rotete. Det er denne listen den første oppskriften skal ta over.",
      },
      {
        overskrift: "Når noe er ferdig",
        hjelp: "Hva skal være gjort før du legger det fra deg? En leveranse som er nesten ferdig, kommer tilbake på et dårligere tidspunkt.",
      },
    ],
  },

  publisering: {
    spor: "publisering",
    avsnitt: [],
    utkast: [
      {
        overskrift: "Rytmen gjennom måneden",
        hjelp: "To poster i uka, hele året. Hvordan fordeles de, og hva skjer i uker med ferie, helligdager eller en kampanje?",
      },
      {
        overskrift: "Hva en bildetekst skal gjøre",
        hjelp: "Vis én god og én dårlig. To eksempler sitter bedre enn fem regler.",
      },
      {
        overskrift: "Hvem som ser på det før det går ut",
        hjelp: "Hvem godkjenner, og hva ser de etter? Ta med hva som går ut uten at noen godkjenner det.",
      },
      {
        overskrift: "Hva som går hvor",
        hjelp: "Samme klipp på flere kanaler: hva endres på veien, og hva skal være likt?",
      },
    ],
  },

  kunden: {
    spor: "kunden",
    avsnitt: [],
    utkast: [
      {
        overskrift: "Når kunden spør om det virker",
        hjelp: "Skriv svaret du faktisk ville sendt. Ta med hva tallene ikke viser — det er den delen som gjør svaret verdt å stole på.",
      },
      {
        overskrift: "Det vi aldri lover",
        hjelp: "Setningene som skaper en forventning vi ikke kan innfri. Det er billigere å si det i første møte enn i det tredje.",
      },
      {
        overskrift: "De vanskelige beskjedene",
        hjelp: "Forsinkelse, et opptak som ikke ble bra, en idé vi ikke vil gjennomføre. Hvordan sier du det, og hvor tidlig?",
      },
      {
        overskrift: "Hvor ofte kunden hører fra oss mellom opptakene",
        hjelp: "Hva er nok, og hva er for mye? Si det som et intervall, ikke som en holdning.",
      },
    ],
  },
};

/** Standarden for ett spor. */
export function standarden(spor: Spor): Standard {
  return STANDARDER[spor];
}
