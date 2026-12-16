/**
 * Merkelappen: versaletiketten, ett sted.
 *
 * ── HVORFOR DEN BLE EN KOMPONENT 16.12.2026 ───────────────────────────────
 *
 * Oppskriften — `font-sans`, liten grad, `font-semibold`, versaler og
 * `tracking-[0.12em]` — sto skrevet ut TJUEÉN ganger i fjorten filer. Fem
 * ganger i fasesiden alene.
 *
 * Det er samme problem salgssiden løste med `Eyebrow.tsx`, og den filen
 * sier hvorfor med ord som gjelder her også: «Åtte kopier av en typografisk
 * regel er åtte steder å glemme den på.» Vi hadde tjueén.
 *
 * Og de var ALLEREDE ulike. Ni sto i 0,75 rem, tre i 0,6875 rem, to i
 * Tailwinds `text-xs` med `font-medium` i stedet for `font-semibold`. Ingen
 * av forskjellene betydde noe — de var bare det som skjer når en regel
 * skrives på frihånd fjorten ganger.
 *
 * ── `font-sans` STÅR EKSPLISITT, OG DET ER IKKE OVERFLØDIG ────────────────
 *
 * `overstyringer.css` gir h1, h2 og h3 display-serifen direkte. Brukes
 * merkelappen som `som="h2"` — og det skal den, der den ER seksjonens
 * overskrift — rendres en 12 px versaletikett i Instrument Serif uten
 * denne klassen. Riktig for en overskrift, feil for en etikett.
 *
 * ── SPORINGEN SNUR FORTEGN ────────────────────────────────────────────────
 *
 * Positiv sporing på små grader, negativ på display. Null sporing overalt
 * er en av de tydeligste markørene for at typografien ikke er satt.
 * 0,12em er husets verdi for intranettet; salgssiden bruker 0,08em på sine.
 * De er ikke samme element og skal ikke tvinges like.
 */

/** Hvilken flate lappen står på. Bestemmer hvilke toner som er lovlige. */
type Tone =
  | "blekk"
  | "dempet"
  | "svak"
  | "aksent"
  /* Kun på bg-dyp. Se parreglene i globals.css. */
  | "pa-dyp"
  | "pa-dyp-dempet";

const TONE: Record<Tone, string> = {
  blekk: "text-blekk",
  dempet: "text-blekk-dempet",
  /*
   * «Svak» (#7A6A60) stryker AA på den dempede flaten med 4,29 — se
   * tabellen i globals.css. Den er grei på bone og hvitt, og det er der
   * disse lappene står.
   */
  svak: "text-blekk-svak",
  /*
   * `aksent-tekst` (#C03A1C), ikke merkevareoransjen. Oransjen gir 3,78 og
   * kan ikke bære småtekst på lys flate noe sted.
   */
  aksent: "text-aksent-tekst",
  "pa-dyp": "text-pa-dyp",
  "pa-dyp-dempet": "text-pa-dyp-dempet",
};

/** Prikken følger flaten: merkeoransje på lyst, lysnet oransje på dypt. */
const PRIKK: Record<"lys" | "dyp", string> = {
  lys: "bg-aksent",
  /* #DE4826 gir 3,92 mot #2E1C14 og stryker. #F0704F gir 5,52. */
  dyp: "bg-aksent-pa-dyp",
};

export function Merkelapp({
  children,
  som: Som = "p",
  grad = "seksjon",
  familie = "ramme",
  tone = "blekk",
  prikk = false,
  id,
  className = "",
}: {
  children: React.ReactNode;
  /**
   * `som="h2"` når lappen ER seksjonens overskrift og ikke bare en etikett
   * over en. Utseendet er identisk — dette er semantikk, ikke typografi.
   * En overskriftsrekke med hull er vanskelig å navigere med skjermleser.
   */
  som?: "p" | "h2" | "h3" | "span";
  /**
   * `seksjon` (12 px) over en seksjon. `liten` (11 px) inne i et kort eller
   * over en enkelt rad, der 12 px ville konkurrert med radens egen tittel.
   */
  grad?: "seksjon" | "liten";
  /**
   * HVA LAPPEN MERKER, ikke hvor stor den er.
   *
   * `ramme` (0,12em, semifet): den navngir en SEKSJON. Den står over en
   * liste, en rad eller en blokk, og den sier hvor man er i dokumentet.
   *
   * `tekst` (0,08em, halvfet): den navngir noe INNE i løpende tekst —
   * oppsummeringsboksen, et eksempel, en kildeliste. Den skal ikke
   * konkurrere med seksjonene rundt, og derfor er den lettere og tettere.
   *
   * De to fantes fra før, men uten navn og uten en skrevet regel. Da ble
   * valget mellom dem tatt på øyemål hver gang, og resultatet var åtte
   * steder med den ene og tjueén med den andre uten at noen kunne si
   * hvorfor. Nå er regelen den over, og den står ett sted.
   */
  familie?: "ramme" | "tekst";
  tone?: Tone;
  /**
   * Prikken innleder. Den hører til der noe NYTT begynner — forsidehodet,
   * den mørke blokken — og ikke over hver seksjon på en lang side. Settes
   * den overalt, slutter den å innlede noe.
   */
  prikk?: boolean | "dyp";
  /** Til `aria-labelledby`. */
  id?: string;
  /** Kun posisjonering — `mt-`, `mb-`, `flex-1`. Aldri typografi. */
  className?: string;
}) {
  const str = grad === "seksjon" ? "text-[0.75rem]" : "text-[0.6875rem]";
  const vekt =
    familie === "ramme"
      ? "font-semibold tracking-[0.12em]"
      : "font-medium tracking-[0.08em]";
  const grunn = `font-sans ${str} ${vekt} uppercase`;

  if (!prikk) {
    return (
      <Som id={id} className={`${grunn} ${TONE[tone]} ${className}`.trimEnd()}>
        {children}
      </Som>
    );
  }

  return (
    <Som
      id={id}
      className={`flex items-center gap-2.5 ${grunn} ${TONE[tone]} ${className}`.trimEnd()}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 shrink-0 rounded-full ${PRIKK[prikk === "dyp" ? "dyp" : "lys"]}`}
      />
      {children}
    </Som>
  );
}
