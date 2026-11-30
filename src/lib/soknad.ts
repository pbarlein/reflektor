/**
 * Søknadsskjemaet: feltene, valgene og reglene.
 *
 * ÉN KILDE FOR SKJEMA OG SERVER. Samme fil definerer hva skjemaet viser og
 * hva ruta godtar. Står de to i hver sin fil, glir de fra hverandre — og da
 * er det ruta som vinner, stille, mens søkeren tror hun svarte.
 *
 * ───────────────────────── HVA SKJEMAET IKKE SPØR OM ─────────────────────
 *
 * Likestillings- og diskrimineringsloven § 30 forbyr arbeidsgiver å innhente
 * opplysninger om graviditet, adopsjon og planer om barn, om etnisitet,
 * religion og livssyn, om seksuell orientering, kjønnsidentitet og
 * kjønnsuttrykk, og om politisk syn og fagforeningsmedlemskap. Forbudet
 * gjelder også å finne det ut «på annen måte» — et nettsøk teller.
 * Helseopplysninger er i tillegg regulert av arbeidsmiljøloven § 9-3.
 *
 * DERFOR FINNES DET INGEN FELTER FOR FØDSELSDATO, ALDER, KJØNN, BILDE,
 * SIVILSTATUS, HELSE ELLER STATSBORGERSKAP her, og de skal ikke legges til
 * uten at noen har sjekket loven først. Et felt som er ulovlig å spørre om
 * er ulovlig også når det er valgfritt.
 *
 * Det vi spør om, er knyttet til arbeidet: språk fordi produksjonsdagene
 * foregår hos kunden på norsk, førerkort fordi utstyret skal fraktes dit,
 * og erfaring fordi det er stillingens innhold.
 *
 * ──────────────────────────── HVA SOM LAGRES ─────────────────────────────
 *
 * Ingenting. Søknaden blir én e-post til Pål. Den går ikke til HubSpot, og
 * det er et bevisst valg: en søker i HubSpot ville blitt plukket opp av
 * lead-jobben og fått salgs-e-postene våre. Se `/api/soknad`.
 */

import { lesLenke, utenLenker, type Plattform } from "./jobblenker";

/* ─────────────────────────── VALGENE I SKJEMAET ────────────────────────── */

export type Valg = { verdi: string; etikett: string };

/**
 * Erfaringsskalaen. Brukes to steder — frilans og byrå — og er den samme
 * begge, så de kan sammenlignes.
 *
 * ÅR, IKKE JA/NEI. Et avkryssingsfelt skiller ikke den som tok ett oppdrag
 * i fjor fra den som har levd av det i seks år. Ett klikk koster det samme
 * og gir et helt annet svar.
 */
export const ERFARING: readonly Valg[] = [
  { verdi: "ingen", etikett: "Ingen" },
  { verdi: "under1", etikett: "Under 1 år" },
  { verdi: "1-3", etikett: "1–3 år" },
  { verdi: "3-5", etikett: "3–5 år" },
  { verdi: "over5", etikett: "Over 5 år" },
] as const;

/** Ja/nei på kravene. Egen liste så etikettene kan stå på norsk. */
export const JANEI: readonly Valg[] = [
  { verdi: "ja", etikett: "Ja" },
  { verdi: "nei", etikett: "Nei" },
] as const;

/**
 * Hva søkeren gjør selv.
 *
 * DETTE ER STILLINGEN. En innholdsprodusent hos Reflektor er alene på
 * produksjonsdagen, og rekkevidden i denne lista er forskjellen mellom en
 * som kan dekke en dag og en som trenger et team. Flervalg.
 */
export const FAGFELT: readonly Valg[] = [
  { verdi: "ide", etikett: "Idé og konsept" },
  { verdi: "regi", etikett: "Regi og kjøreplan" },
  { verdi: "foto", etikett: "Foto" },
  { verdi: "video", etikett: "Video" },
  { verdi: "lyd", etikett: "Lyd" },
  { verdi: "klipp", etikett: "Klipp" },
  { verdi: "farge", etikett: "Fargekorrigering" },
  { verdi: "motion", etikett: "Motion og grafikk" },
  { verdi: "tekst", etikett: "Manus og tekst" },
  { verdi: "publisering", etikett: "Publisering i sosiale medier" },
] as const;

/** Programvare. Kort liste; «annet» fanger resten. */
export const PROGRAMVARE: readonly Valg[] = [
  { verdi: "premiere", etikett: "Premiere Pro" },
  { verdi: "davinci", etikett: "DaVinci Resolve" },
  { verdi: "finalcut", etikett: "Final Cut Pro" },
  { verdi: "aftereffects", etikett: "After Effects" },
  { verdi: "photoshop", etikett: "Photoshop" },
  { verdi: "lightroom", etikett: "Lightroom" },
  { verdi: "capcut", etikett: "CapCut" },
  { verdi: "annet", etikett: "Annet" },
] as const;

/** Når kan du begynne? */
export const OPPSTART: readonly Valg[] = [
  { verdi: "straks", etikett: "Med én gang" },
  { verdi: "1mnd", etikett: "Innen én måned" },
  { verdi: "2mnd", etikett: "Innen to måneder" },
  { verdi: "3mnd", etikett: "Innen tre måneder" },
  { verdi: "senere", etikett: "Senere" },
] as const;

/* ───────────────────────────── LENKEFELTENE ────────────────────────────── */

/**
 * De fem lenkefeltene, i den rekkefølgen de står i skjemaet.
 *
 * MINST ÉN MÅ FYLLES UT. Det er den eneste harde regelen i blokka, og den
 * er den viktigste i hele skjemaet: en søknad til en produsentstilling uten
 * noe å se på er ikke en søknad. Arbeidsprøver er dessuten det enkeltsignalet
 * som predikerer jobbutførelse best i rekrutteringsforskningen, langt foran
 * et CV-punkt.
 *
 * KRAVET ER «ÉN AV FEM», IKKE «PORTEFØLJE». Noen har en nettside, noen har
 * bare en Instagram-konto, noen har en Drive-mappe. Å kreve én bestemt av
 * dem ville sortert bort folk på format i stedet for på arbeid.
 */
export const LENKEFELT: readonly {
  navn: string;
  plattform: Plattform;
  etikett: string;
  hjelp: string;
}[] = [
  {
    navn: "portefolje",
    plattform: "portefolje",
    etikett: "Portefølje eller nettside",
    hjelp: "Egen side, Behance, Notion, eller noe helt annet som viser arbeid.",
  },
  {
    navn: "instagram",
    plattform: "instagram",
    etikett: "Instagram",
    hjelp: "Profilen din, eller en konto du har laget innhold for.",
  },
  {
    navn: "youtube",
    plattform: "youtube",
    etikett: "YouTube",
    hjelp: "En kanal, en spilleliste eller én enkelt video.",
  },
  { navn: "vimeo", plattform: "vimeo", etikett: "Vimeo", hjelp: "" },
  {
    navn: "drive",
    plattform: "drive",
    etikett: "Google Drive eller Dropbox",
    hjelp: "Husk å gi tilgang til alle som har lenken.",
  },
] as const;

/* ──────────────────────────── FELTGRENSER ──────────────────────────────── */

export const SOKNADSGRENSER = {
  navn: 120,
  epost: 254,
  telefon: 40,
  bosted: 80,
  lonn: 60,
  tekst: 1800,
} as const;

/* ───────────────────────────── SØKNADEN ────────────────────────────────── */

export type Soknadslenke = {
  felt: string;
  etikett: string;
  url: string;
  vert: string;
  /** Står verten på plattformens egen liste? Styrer om den blir klikkbar. */
  trygg: boolean;
};

export type Soknad = {
  navn: string;
  epost: string;
  telefon: string;
  bosted: string;
  norsk: string;
  engelsk: string;
  forerkort: string;
  frilans: string;
  byra: string;
  fagfelt: string[];
  programvare: string[];
  oppstart: string;
  lonn: string;
  tekst: string;
  lenker: Soknadslenke[];
  /** Adresser som ble avvist, med grunn. Står nederst i varselet. */
  avvisteLenker: { etikett: string; grunn: string }[];
};

/** Ett felt som mangler, slik det skal stå i feilmeldingen. */
export type Mangel = { felt: string; feil: string };

export type Lesesvar =
  | { ok: true; soknad: Soknad }
  | { ok: false; mangler: Mangel[] };

/** Renser én linje: kontrolltegn ut, kuttet til grensen. */
function enLinje(rå: unknown, grense: number): string {
  const t = typeof rå === "string" ? rå : "";
  const renset = t.replace(/\p{Cc}/gu, "").trim();
  return renset.length > grense ? renset.slice(0, grense) : renset;
}

/** Renser fritekst: linjeskift beholdes, alt annet kontrolltegn ut. */
function fritekst(rå: unknown, grense: number): string {
  const t = typeof rå === "string" ? rå : "";
  const renset = t.replace(/[^\P{Cc}\n]/gu, "").trim();
  return renset.length > grense
    ? `${renset.slice(0, grense)} […kuttet]`
    : renset;
}

/** Bare verdier som finnes i lista slipper gjennom. Alt annet blir tomt. */
function fraListe(rå: unknown, liste: readonly Valg[]): string {
  const t = enLinje(rå, 40);
  return liste.some((v) => v.verdi === t) ? t : "";
}

/** Flervalg: bare kjente verdier, uten duplikater, i listas rekkefølge. */
function flerFraListe(rå: unknown[], liste: readonly Valg[]): string[] {
  const valgt = new Set(rå.map((r) => enLinje(r, 40)));
  return liste.filter((v) => valgt.has(v.verdi)).map((v) => v.verdi);
}

/** Etiketten som hører til en verdi, eller tom streng. */
export function etikett(verdi: string, liste: readonly Valg[]): string {
  return liste.find((v) => v.verdi === verdi)?.etikett ?? "";
}

/**
 * Leser en innsending.
 *
 * ALT SOM IKKE STÅR I LISTENE BLIR TOMT, og et tomt påkrevd felt blir en
 * mangel. En POST kan komme fra hva som helst; «required» i HTML er en
 * hjelp til mennesket, ikke en garanti.
 *
 * E-POSTSJEKKEN ER BEVISST GROV, som i skjemavern.ts: å validere e-post
 * strengt avviser gyldige adresser oftere enn det stopper ugyldige. Her
 * skal den bare holde til å svare på.
 */
export function lesSoknad(hent: {
  tekst: (navn: string) => unknown;
  flere: (navn: string) => unknown[];
}): Lesesvar {
  const mangler: Mangel[] = [];
  const krev = (verdi: string, felt: string, feil: string) => {
    if (!verdi) mangler.push({ felt, feil });
    return verdi;
  };

  const navn = krev(
    enLinje(hent.tekst("navn"), SOKNADSGRENSER.navn),
    "navn",
    "Skriv navnet ditt.",
  );

  const råEpost = enLinje(hent.tekst("epost"), SOKNADSGRENSER.epost);
  const epost = /^[^\s@]+@[^\s@.]+\.[^\s@]+$/.test(råEpost) ? råEpost : "";
  krev(epost, "epost", "Skriv en e-postadresse vi kan svare på.");

  const telefon = krev(
    enLinje(hent.tekst("telefon"), SOKNADSGRENSER.telefon),
    "telefon",
    "Skriv mobilnummeret ditt.",
  );
  const bosted = krev(
    enLinje(hent.tekst("bosted"), SOKNADSGRENSER.bosted),
    "bosted",
    "Skriv hvor du bor.",
  );

  const norsk = krev(
    fraListe(hent.tekst("norsk"), JANEI),
    "norsk",
    "Svar på norskkravet.",
  );
  const engelsk = krev(
    fraListe(hent.tekst("engelsk"), JANEI),
    "engelsk",
    "Svar på engelskkravet.",
  );
  const forerkort = krev(
    fraListe(hent.tekst("forerkort"), JANEI),
    "forerkort",
    "Svar på førerkortkravet.",
  );
  const frilans = krev(
    fraListe(hent.tekst("frilans"), ERFARING),
    "frilans",
    "Velg hvor lenge du har jobbet som frilanser.",
  );
  const byra = krev(
    fraListe(hent.tekst("byra"), ERFARING),
    "byra",
    "Velg hvor lenge du har jobbet i byrå eller produksjonsselskap.",
  );

  const fagfelt = flerFraListe(hent.flere("fagfelt"), FAGFELT);
  if (fagfelt.length === 0) {
    mangler.push({ felt: "fagfelt", feil: "Kryss av for det du gjør selv." });
  }
  const programvare = flerFraListe(hent.flere("programvare"), PROGRAMVARE);

  const oppstart = krev(
    fraListe(hent.tekst("oppstart"), OPPSTART),
    "oppstart",
    "Velg når du kan begynne.",
  );
  const lonn = enLinje(hent.tekst("lonn"), SOKNADSGRENSER.lonn);

  /*
    FRITEKSTEN VASKES FOR LENKER FØR DEN LAGRES NOE STED. Se `utenLenker` i
    jobblenker.ts: feltet kan ikke bære en adresse i det hele tatt, og da
    finnes det ingenting å validere og ingenting som kan slippe gjennom.
  */
  const tekst = krev(
    utenLenker(fritekst(hent.tekst("tekst"), SOKNADSGRENSER.tekst)),
    "tekst",
    "Skriv noen linjer om arbeidet ditt.",
  );

  const lenker: Soknadslenke[] = [];
  const avvisteLenker: { etikett: string; grunn: string }[] = [];

  for (const felt of LENKEFELT) {
    const svar = lesLenke(enLinje(hent.tekst(felt.navn), 400), felt.plattform);
    if (svar.ok) {
      lenker.push({
        felt: felt.navn,
        etikett: felt.etikett,
        url: svar.url,
        vert: svar.vert,
        trygg: svar.trygg,
      });
    } else if (svar.feil) {
      mangler.push({ felt: felt.navn, feil: svar.feil });
      avvisteLenker.push({ etikett: felt.etikett, grunn: svar.feil });
    }
  }

  /*
    MINST ÉN LENKE. Meldingen nevner alle fem, fordi en søker som leser
    «legg ved en lenke» under porteføljefeltet tror det er det ene feltet
    som mangler.
  */
  if (lenker.length === 0) {
    mangler.push({
      felt: "portefolje",
      feil:
        "Legg ved minst én lenke til arbeid. Det kan være portefølje, " +
        "Instagram, YouTube, Vimeo eller en delt mappe.",
    });
  }

  if (mangler.length > 0) return { ok: false, mangler };

  return {
    ok: true,
    soknad: {
      navn,
      epost,
      telefon,
      bosted,
      norsk,
      engelsk,
      forerkort,
      frilans,
      byra,
      fagfelt,
      programvare,
      oppstart,
      lonn,
      tekst,
      lenker,
      avvisteLenker,
    },
  };
}

/**
 * Møter søkeren kravene som er absolutte?
 *
 * BRUKES BARE TIL EN LINJE I VARSELET, aldri til å avvise. Skjemaet sender
 * søknaden uansett hva som krysses av, og det er med vilje: den som svarer
 * «nei» på førerkort og har seks år fra byrå er en Pål skal få se, ikke en
 * maskinen skal kaste. Linja er en lesehjelp i innboksen.
 */
export function moterKravene(s: Soknad): boolean {
  return s.norsk === "ja" && s.engelsk === "ja" && s.forerkort === "ja";
}
