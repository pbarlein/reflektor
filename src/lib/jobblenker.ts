/**
 * Lenkene i søknadsskjemaet: validering, normalisering og tillit.
 *
 * HVORFOR DENNE FILA FINNES. Et søknadsskjema ber om noe kontaktskjemaet
 * aldri gjør: adresser til innhold vi skal ÅPNE. Det er en helt annen
 * risiko enn et navn og et telefonnummer. En søknad er en invitasjon til å
 * klikke, og den som vil plante noe i innboksen til en daglig leder trenger
 * bare å finne et skjema som sender lenka videre uten å se på den.
 *
 * TRE LAG, OG DE GJØR HVER SIN JOBB:
 *
 * 1. FORM. Er dette i det hele tatt en nettadresse? `javascript:`, `data:`
 *    og `file:` er ikke det. Brukernavn og passord i adressen er ikke det.
 *    En IP-adresse er ikke en portefølje.
 * 2. TILLIT. Kjenner vi verten? Instagram, YouTube, Vimeo og Drive har hver
 *    sin kjente liste. Treffer adressen den, er den trygg å gjøre klikkbar.
 * 3. SKADE. Kortlenker skjuler hvor de går. Kjørbare filer har ingenting i
 *    en søknad å gjøre. Begge avvises uansett hvem som sendte dem.
 *
 * FILA ER REN. Ingen nettverk, ingen DOM, ingen klokke. Den brukes både i
 * nettleseren, til feilmelding ved feltet mens man skriver, og på serveren,
 * fordi en POST kan komme fra hva som helst — og en validering som bare
 * finnes i nettleseren er ingen validering.
 */

/** Maks lengde på en adresse. Romslig for et menneske, trangt for en maskin. */
export const MAKS_LENKE = 300;

/**
 * Plattformene skjemaet spør om.
 *
 * `portefolje` ER DEN ENE UTEN LISTE. En portefølje kan ligge hvor som
 * helst — eget domene, Squarespace, Behance, Notion — og en liste ville
 * avvist halvparten av gode søkere. Den får derfor alle de generelle
 * sjekkene, men ingen vertsliste, og den regnes aldri som `trygg`.
 */
export type Plattform =
  | "portefolje"
  | "instagram"
  | "youtube"
  | "vimeo"
  | "drive";

/**
 * Vertene vi kjenner igjen, per plattform.
 *
 * ET TREFF ER ENTEN VERTEN SELV ELLER ET UNDERDOMENE AV DEN. «vimeo.com» og
 * «player.vimeo.com» er begge Vimeo; «vimeo.com.angriper.net» er det ikke,
 * og skillet er punktumet foran.
 *
 * DRIVE ER GOOGLE DRIVE OG DROPBOX. Begge er mapper folk faktisk deler
 * arbeid fra. WeTransfer står bevisst IKKE her: lenkene utløper etter få
 * dager, så en søknad fra mars er en død lenke i mai — og en tjeneste som
 * leverer en nedlasting til hvem som helst med adressen er dessuten den
 * vanligste måten å få noen til å laste ned en fil de ikke ba om.
 */
export const TILLATTE_VERTER: Record<
  Exclude<Plattform, "portefolje">,
  readonly string[]
> = {
  instagram: ["instagram.com", "instagr.am"],
  youtube: ["youtube.com", "youtu.be", "m.youtube.com"],
  vimeo: ["vimeo.com", "player.vimeo.com"],
  drive: ["drive.google.com", "docs.google.com", "dropbox.com"],
} as const;

/**
 * Kortlenker. Avvises overalt, også i porteføljefeltet.
 *
 * GRUNNEN ER IKKE AT DE ER FARLIGE I SEG SELV, men at de gjør det umulig å
 * se hvor man havner før man er der. Hele poenget med vertssjekken under er
 * at Pål skal kunne lese adressen og vite hva han åpner. En kortlenke tar
 * den muligheten fra ham, og en søker som har noe å vise har ingen grunn
 * til å skjule hvor det ligger.
 */
const KORTLENKER = new Set([
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "goo.gl",
  "ow.ly",
  "is.gd",
  "buff.ly",
  "rebrand.ly",
  "cutt.ly",
  "shorturl.at",
  "rb.gy",
  "t.ly",
  "lnkd.in",
  "tiny.cc",
  "s.id",
  "short.io",
]);

/**
 * Filendelser som ikke hører hjemme i en søknad.
 *
 * En portefølje er en side eller en video. Den er aldri en kjørbar fil, et
 * arkiv eller et regneark med makroer. Lista er kort og dekker det som
 * faktisk brukes til å levere skadevare.
 */
const FARLIGE_ENDELSER = [
  ".exe",
  ".msi",
  ".bat",
  ".cmd",
  ".com",
  ".scr",
  ".pif",
  ".apk",
  ".dmg",
  ".pkg",
  ".jar",
  ".vbs",
  ".js",
  ".ps1",
  ".sh",
  ".zip",
  ".rar",
  ".7z",
  ".iso",
  ".docm",
  ".xlsm",
  ".pptm",
];

export type Lenkesvar =
  | { ok: true; url: string; vert: string; trygg: boolean }
  | { ok: false; feil: string };

/** Treffer verten denne listen, eller er den et underdomene av en av dem? */
function treffer(verter: readonly string[], vert: string): boolean {
  return verter.some((v) => vert === v || vert.endsWith(`.${v}`));
}

/**
 * Validerer og normaliserer én adresse fra skjemaet.
 *
 * TOM INN GIR `{ ok: false, feil: "" }`, som i `normaliserNettside`. Tomt er
 * ikke en feil — de fleste feltene er valgfrie — og en tom feilmelding er
 * måten den som kaller skiller «ikke utfylt» fra «utfylt feil».
 *
 * `trygg` ER IKKE DET SAMME SOM `ok`. `ok` betyr at adressen er en adresse
 * og ikke noe skadelig. `trygg` betyr at verten står på plattformens egen
 * liste, altså at vi vet hvor den går. Bare `trygg` blir klikkbar i
 * varselet til Pål — se `lenkerad` i lib/lead.ts.
 */
export function lesLenke(rå: string, plattform: Plattform): Lenkesvar {
  const r = (rå ?? "").trim();
  if (!r) return { ok: false, feil: "" };

  if (r.length > MAKS_LENKE) {
    return { ok: false, feil: "Adressen er for lang. Sjekk at den stemmer." };
  }

  /* Mellomrom inne i en adresse betyr at det er limt inn noe mer enn én. */
  if (/\s/.test(r)) {
    return { ok: false, feil: "Lim inn én adresse, uten mellomrom." };
  }

  /*
    PROTOKOLLEN SJEKKES FØR VI RØRER STRENGEN. `javascript:`, `data:` og
    `file:` er de tre som faktisk brukes, men regelen er motsatt vei: alt
    som ikke er http eller https avvises. En liste over farlige protokoller
    blir utdatert; en liste over de to vi godtar blir det ikke.
  */
  const protokoll = /^([a-z][a-z0-9+.-]*):/i.exec(r);
  if (protokoll && !/^https?$/i.test(protokoll[1]!)) {
    return { ok: false, feil: "Adressen må begynne med https://" };
  }

  const uten = r.replace(/^https?:\/\//i, "");
  if (!uten) return { ok: false, feil: "" };

  let u: URL;
  try {
    u = new URL(`https://${uten}`);
  } catch {
    return { ok: false, feil: "Sjekk adressen." };
  }

  /*
    BRUKERNAVN OG PASSORD I ADRESSEN. «https://instagram.com@angriper.net»
    ser ut som Instagram for et menneske og går til angriper.net. Dette er
    det eldste trikset i boka, og `new URL` tolker den riktig — altså er
    verten angriper.net, ikke instagram.com. Vi avviser likevel hele formen:
    ingen ekte portefølje har innlogging i adressen.
  */
  if (u.username || u.password) {
    return { ok: false, feil: "Sjekk adressen." };
  }

  /* En portefølje ligger ikke på en egen port. */
  if (u.port) return { ok: false, feil: "Sjekk adressen." };

  const vert = u.hostname.toLowerCase();

  /*
    PUNYCODE. `new URL` gjør om ikke-latinske tegn i verten til «xn--»-form,
    og det er nettopp der forvekslingsangrepene bor: en kyrillisk «а» ser ut
    som en latinsk «a». Vi kan ikke se forskjellen, og da skal vi ikke
    gjette.
  */
  if (vert.includes("xn--")) {
    return { ok: false, feil: "Sjekk adressen." };
  }

  /* Et punktum med noe på hver side, og bare tegn som hører til i et domene. */
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(vert)) {
    return { ok: false, feil: "Sjekk adressen." };
  }

  /* En ren IP-adresse er ikke en portefølje. */
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(vert)) {
    return { ok: false, feil: "Sjekk adressen." };
  }

  if (KORTLENKER.has(vert)) {
    return {
      ok: false,
      feil: "Kortlenker godtas ikke. Lim inn hele adressen.",
    };
  }

  const sti = u.pathname.toLowerCase();
  if (FARLIGE_ENDELSER.some((e) => sti.endsWith(e))) {
    return { ok: false, feil: "Lenk til en side eller en video, ikke en fil." };
  }

  if (plattform === "portefolje") {
    return { ok: true, url: ryddet(u), vert, trygg: false };
  }

  const verter = TILLATTE_VERTER[plattform];
  if (!treffer(verter, vert)) {
    return { ok: false, feil: `Dette må være en lenke til ${verter[0]}.` };
  }

  return { ok: true, url: ryddet(u), vert, trygg: true };
}

/** Adressen uten etterslepende skråstrek. Beholder sti, spørring og anker. */
function ryddet(u: URL): string {
  const s = u.toString();
  return s.endsWith("/") && u.pathname === "/" && !u.search && !u.hash
    ? s.slice(0, -1)
    : s;
}

/**
 * Fjerner alle adresser fra en fritekst.
 *
 * LENKER HØRER HJEMME I LENKEFELTENE, og bare der. Det er den enkleste og
 * mest fullstendige måten å stenge «skadelig lenke i meldingsfeltet» på:
 * feltet kan ikke bære en lenke i det hele tatt, så det finnes ingenting å
 * validere og ingenting som kan slippe gjennom.
 *
 * TEKSTEN BLIR IKKE AVVIST, bare vasket. En søker som skriver «se
 * portfolio.no» i fritekst har ikke gjort noe galt, og en feilmelding på
 * det ville vært en gåte. Adressen erstattes med «[lenke fjernet]», slik at
 * Pål ser at det sto noe der og kan spørre.
 */
export function utenLenker(tekst: string): string {
  return (tekst ?? "")
    .replace(/\b(?:https?:\/\/|www\.)\S+/gi, "[lenke fjernet]")
    .replace(
      /(?<![@\w.-])[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|net|org|no|io|co|me|tv|dev|app|link|xyz|site|online|shop|info|biz|ru|cn)\b(?:\/\S*)?/gi,
      "[lenke fjernet]",
    );
}
