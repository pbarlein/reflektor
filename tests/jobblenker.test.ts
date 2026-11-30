import assert from "node:assert/strict";
import test from "node:test";

import {
  lesLenke,
  MAKS_LENKE,
  TILLATTE_VERTER,
  utenLenker,
} from "@/lib/jobblenker";

/**
 * Lenkene i søknadsskjemaet.
 *
 * DETTE ER DEN ENE FILA I SØKNADSFLYTEN DER EN FEIL KOSTER NOE ANNET ENN EN
 * DÅRLIG SØKNAD. Skjemaet ber fremmede om adresser vi skal åpne, og sender
 * dem til innboksen til daglig leder. Testene under er skrevet som angrep,
 * ikke som eksempler: hvert tilfelle er en kjent måte å få en adresse til å
 * se ut som noe den ikke er.
 */

/* ───────────────────────── DET SOM SKAL SLIPPE INN ──────────────────────── */

test("vanlige adresser godtas og normaliseres til https", () => {
  const p = lesLenke("dittnavn.no", "portefolje");
  assert.equal(p.ok, true);
  assert.equal(p.ok && p.url, "https://dittnavn.no");
  assert.equal(p.ok && p.vert, "dittnavn.no");

  /* http oppgraderes. Vi lenker ikke til ukryptert fra en e-post. */
  const h = lesLenke("http://dittnavn.no/arbeid", "portefolje");
  assert.equal(h.ok && h.url, "https://dittnavn.no/arbeid");
});

test("sti, spørring og anker beholdes", () => {
  const v = lesLenke("https://vimeo.com/showcase/12345?h=abc#del2", "vimeo");
  assert.equal(v.ok, true);
  assert.equal(v.ok && v.url, "https://vimeo.com/showcase/12345?h=abc#del2");
});

test("underdomener av en kjent vert godtas", () => {
  assert.equal(lesLenke("player.vimeo.com/video/9", "vimeo").ok, true);
  assert.equal(lesLenke("m.youtube.com/watch?v=abc", "youtube").ok, true);
  assert.equal(lesLenke("https://youtu.be/abc", "youtube").ok, true);
});

test("tomt felt er ikke en feil", () => {
  const t = lesLenke("", "instagram");
  assert.equal(t.ok, false);
  assert.equal(t.ok === false && t.feil, "");
  assert.equal(lesLenke("   ", "portefolje").ok === false, true);
});

/* ─────────────────────── `trygg` STYRER KLIKKBARHETEN ───────────────────── */

/**
 * `ok` OG `trygg` ER IKKE DET SAMME. Porteføljefeltet godtar alle verter,
 * og en vert vi ikke kjenner skal leses før den åpnes — den rendres derfor
 * som ren tekst i varselet. Se `lenkerad` i lib/lead.ts.
 */
test("bare kjente verter er trygge", () => {
  const p = lesLenke("https://noensinbehance.net/meg", "portefolje");
  assert.equal(p.ok && p.trygg, false);

  for (const [plattform, verter] of Object.entries(TILLATTE_VERTER)) {
    const svar = lesLenke(
      `https://${verter[0]}/noe`,
      plattform as keyof typeof TILLATTE_VERTER,
    );
    assert.equal(svar.ok, true, `${plattform} avviste sin egen vert`);
    assert.equal(svar.ok && svar.trygg, true, `${plattform} ble ikke trygg`);
  }
});

test("feil plattform i et plattformfelt avvises", () => {
  const i = lesLenke("https://facebook.com/meg", "instagram");
  assert.equal(i.ok, false);
  assert.match(i.ok === false ? i.feil : "", /instagram\.com/);

  assert.equal(lesLenke("https://vimeo.com/1", "youtube").ok, false);
  assert.equal(lesLenke("https://dittnavn.no", "drive").ok, false);
});

/* ──────────────────────────── ANGREPENE ─────────────────────────────────── */

/**
 * `javascript:` OG `data:` ER DE TO SOM FAKTISK BRUKES. Regelen er likevel
 * motsatt vei: alt som ikke er http eller https avvises. En liste over
 * farlige protokoller blir utdatert; en liste over de to vi godtar blir det
 * ikke.
 */
test("andre protokoller enn http og https avvises", () => {
  for (const rå of [
    "javascript:alert(1)",
    "JavaScript:alert(1)",
    "data:text/html;base64,PHNjcmlwdD4=",
    "file:///etc/passwd",
    "ftp://dittnavn.no",
    "vbscript:msgbox(1)",
  ]) {
    const svar = lesLenke(rå, "portefolje");
    assert.equal(svar.ok, false, `${rå} slapp gjennom`);
    assert.notEqual(svar.ok === false && svar.feil, "", `${rå} ga tom feil`);
  }
});

/**
 * BRUKERNAVN I ADRESSEN. «https://instagram.com@angriper.net» leses av
 * nettleseren som angriper.net med brukernavnet «instagram.com», og ser ut
 * som Instagram for et menneske. Dette er det eldste trikset i boka.
 */
test("brukernavn og passord i adressen avvises", () => {
  for (const rå of [
    "https://instagram.com@angriper.net/profil",
    "https://bruker:passord@dittnavn.no",
    "instagram.com@angriper.net",
  ]) {
    assert.equal(lesLenke(rå, "portefolje").ok, false, `${rå} slapp gjennom`);
  }

  /* Og den slipper heller ikke gjennom plattformsjekken bakveien. */
  assert.equal(
    lesLenke("https://instagram.com@angriper.net", "instagram").ok,
    false,
  );
});

/**
 * PUNYCODE. En kyrillisk «а» ser ut som en latinsk «a». `new URL` gjør
 * verten om til «xn--»-form, og der kan vi se det — men vi kan ikke se
 * forskjellen på de to bokstavene, og da skal vi ikke gjette.
 */
test("punycode og ikke-latinske verter avvises", () => {
  const kyrillisk = "https://vіmeo.com/123"; // «і» er U+0456
  assert.equal(lesLenke(kyrillisk, "vimeo").ok, false);
  assert.equal(lesLenke("https://xn--vmeo-0qa.com", "portefolje").ok, false);
});

test("IP-adresser, porter og verter uten punktum avvises", () => {
  assert.equal(lesLenke("https://192.168.0.1/meg", "portefolje").ok, false);
  assert.equal(lesLenke("https://dittnavn.no:8080", "portefolje").ok, false);
  assert.equal(lesLenke("https://localhost", "portefolje").ok, false);
  assert.equal(lesLenke("https://intranett/meg", "portefolje").ok, false);
});

/**
 * KORTLENKER AVVISES OVERALT. Ikke fordi de er farlige i seg selv, men
 * fordi hele poenget med vertssjekken er at Pål skal kunne lese adressen og
 * vite hva han åpner.
 */
test("kortlenker avvises, med en forklaring", () => {
  for (const vert of ["bit.ly", "tinyurl.com", "t.co", "lnkd.in", "rb.gy"]) {
    const svar = lesLenke(`https://${vert}/abc`, "portefolje");
    assert.equal(svar.ok, false, `${vert} slapp gjennom`);
    assert.match(svar.ok === false ? svar.feil : "", /[Kk]ortlenker/);
  }
});

test("kjørbare filer og arkiver avvises", () => {
  for (const sti of [
    "/portefolje.exe",
    "/arbeid.zip",
    "/CV.docm",
    "/app.apk",
    "/skript.sh",
  ]) {
    const svar = lesLenke(`https://dittnavn.no${sti}`, "portefolje");
    assert.equal(svar.ok, false, `${sti} slapp gjennom`);
  }

  /* En PDF er ikke på lista. En portefølje kan være en PDF. */
  assert.equal(
    lesLenke("https://dittnavn.no/portefolje.pdf", "portefolje").ok,
    true,
  );
});

test("mellomrom og altfor lange adresser avvises", () => {
  assert.equal(lesLenke("https://a.no https://b.no", "portefolje").ok, false);
  const lang = `https://dittnavn.no/${"a".repeat(MAKS_LENKE)}`;
  assert.equal(lesLenke(lang, "portefolje").ok, false);
});

/**
 * VERTEN SOM BARE SER UT SOM EN KJENT VERT. Skillet er punktumet foran:
 * «player.vimeo.com» er Vimeo, «vimeo.com.angriper.net» er det ikke.
 */
test("en vert som bare inneholder navnet er ikke et treff", () => {
  assert.equal(lesLenke("https://vimeo.com.angriper.net/1", "vimeo").ok, false);
  assert.equal(lesLenke("https://notinstagram.com/meg", "instagram").ok, false);
  assert.equal(lesLenke("https://instagram.com.co/meg", "instagram").ok, false);
});

/* ───────────────────────── FRITEKST UTEN LENKER ─────────────────────────── */

/**
 * LENKER HØRER HJEMME I LENKEFELTENE. Å vaske fritekstfeltet helt er den
 * enkleste og mest fullstendige måten å stenge «skadelig lenke i meldingen»:
 * feltet kan ikke bære en adresse, så det finnes ingenting som kan slippe
 * gjennom.
 */
test("adresser fjernes fra fritekst", () => {
  assert.equal(
    utenLenker("Se https://angriper.net/last-ned nå"),
    "Se [lenke fjernet] nå",
  );
  assert.equal(utenLenker("www.angriper.net er fin"), "[lenke fjernet] er fin");
  assert.equal(
    utenLenker("Jeg laget kampanjen for egon.no i fjor"),
    "Jeg laget kampanjen for [lenke fjernet] i fjor",
  );
});

test("vanlig tekst røres ikke, og e-postadresser overlever", () => {
  const tekst =
    "Jeg klippet en serie på 12 filmer. Rollen min var regi, foto og klipp.";
  assert.equal(utenLenker(tekst), tekst);

  /*
    E-POSTADRESSEN SKAL IKKE BLI «[lenke fjernet]». Den er ikke en lenke,
    og en søker som skriver adressen sin i fritekst skal ikke få den
    slettet.
  */
  assert.equal(
    utenLenker("Nå meg på ola@gmail.com"),
    "Nå meg på ola@gmail.com",
  );
});

test("tom og manglende tekst tåles", () => {
  assert.equal(utenLenker(""), "");
  assert.equal(utenLenker(undefined as unknown as string), "");
});
